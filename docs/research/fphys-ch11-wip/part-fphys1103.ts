import type { Lesson } from '../../../src/data/library/types'

// Seat 11.3 · 'Jablonski Read' · helper family S (f11S / g11S / fphys11S / *11s)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.2 owns f11R…/t11r…, 11.4 owns f11T…/t11t…, 11.5 owns f11U…/t11u…),
//   per the chapter contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.

const f11S = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11S = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11S = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11s = (x: number, y: number, s: string, size = 13, color = f11S.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11S}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11sp = (x: number, y: number, s: string, size = 13, color = f11S.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11S}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11s = (x1: number, y1: number, x2: number, y2: number, color = f11S.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11s = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11s = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11s = (x1: number, y1: number, x2: number, y2: number, color = f11S.ink, w = 1.8, dash = ''): string =>
  l11s(x1, y1, x2, y2, color, w, dash) + c11s(x2, y2, 3.5, color)
export const d11s = (cx: number, cy: number, fill = f11S.orange, r = 4.5): string => c11s(cx, cy, r, fill)

/* Figure 1 geometry — THE JABLONSKI DIAGRAM: an energy axis on the left, the
 * S0 baseline low, the S1 plateau high, the T1 triplet shelf between them, an
 * up arrow for absorption at 10⁻¹⁵ s, a short squiggle for vibrational
 * relaxation, a straight down arrow for fluorescence at the 10⁻⁸ s canon, the
 * ISC door dropping from S1 to T1, and a lazy squiggle from T1 down for
 * phosphorescence — every arrow labelled with its Unicode timescale. */

/* Figure 2 geometry — the timescale log ladder: five process bars on a decade
 * axis running 10⁻¹⁵ s to 10⁰ s (30.7 units per decade from x=140), each bar
 * spanning its pinned range, process names on the left, decade ticks below,
 * and a verdict strip carrying the 10⁷ decay-count ratio. */

/* Figure 3 geometry — the sodium glow walk as a ledger: three stacked boxes
 * (589 nm measured → the photon price 203 kJ mol⁻¹ → the 10⁻⁸ s glow canon)
 * linked by arrows, ending in a teal verdict box. */

/* Figure 4 geometry — the two-register verdict: two side-by-side panels, the
 * left showing a lamp bar and a glow bar of the same length (fluorescence
 * stops with the lamp), the right showing a lamp bar and a long fading tail
 * (phosphorescence outlives the lamp). */

/* Solution figure S1 geometry — the decay-count walk ledger: three boxes
 * (one phosphorescence lifetime 10⁻¹ s, one fluorescent lifetime 10⁻⁸ s, the
 * division 10⁻¹ ÷ 10⁻⁸ = 10⁷) feeding a teal verdict. */

/* Solution figure S2 geometry — the triplet door diagram: the S1 shelf, the
 * ISC arrow dropping to the T1 shelf, the slow squiggle down to S0, with the
 * 10⁻⁸–10⁻³ s door label and the 10⁻⁴–10⁻¹ s glow label. */

export const lessonFphys1103: Lesson = {
  id: 'pchem-jablonski-read',
  number: '11.3',
  title: 'Jablonski Read',
  concepts: [
    'the energy staircase: S₀ the ground singlet, S₁ the first excited singlet, T₁ the triplet with spins flipped — the three landings a excited molecule can stand on',
    'absorption: the climb from S₀ to S₁ in about 10⁻¹⁵ s, the fastest event in the whole register',
    'fluorescence: the spin-allowed fast glow, canon lifetime 10⁻⁸ s — the glow that stops when the lamp stops',
    'intersystem crossing: the spin-flip door from S₁ to T₁, taking 10⁻⁸ to 10⁻³ s',
    'phosphorescence: the spin-forbidden slow glow from T₁, 10⁻⁴ to 10⁻¹ s — the glow-in-the-dark register',
    'the decay-count walk: one phosphorescence lifetime (10⁻¹ s) holds about 10⁷ fluorescent lifetimes (10⁻⁸ s)',
    'Kasha’s rule: emission always speaks from the lowest excited singlet S₁, because higher singlets relax by internal conversion first',
  ],
  objectives: [
    'Name the three landings of the Jablonski staircase — S₀, S₁ and T₁ — and say what makes the triplet different: its spins are flipped.',
    'Read every arrow of the Jablonski diagram with its timescale: absorption 10⁻¹⁵ s, vibrational relaxation 10⁻¹⁴ to 10⁻¹¹ s, fluorescence 10⁻⁸ s canon, ISC 10⁻⁸ to 10⁻³ s, phosphorescence 10⁻⁴ to 10⁻¹ s.',
    'Tell fluorescence and phosphorescence apart by speed and by spin: the fast spin-allowed glow against the slow spin-forbidden afterglow.',
    'Run the decay-count walk: divide one phosphorescence lifetime 10⁻¹ s by one fluorescent lifetime 10⁻⁸ s and land the 10⁷ ratio.',
    'State Kasha’s rule and use it to explain why a molecule that absorbed high still glows from S₁ — the lowest excited singlet speaks.',
  ],
  prerequisites: ['pchem-quantum-yield-ledger'],
  sources: ['libretexts-jablonski', 'libretexts-fluor-phos', 'libretexts-pc-relax'],
  blocks: [
    { kind: 'para', text: 'Wait for a truly dark night. Switch off the bedroom lamp. The ceiling does not go black at once. Little plastic stars stuck there keep shining, soft and green, long after the light that filled them is gone. Now drop a bouncy ball on the floor. It thuds, bounces once, and settles in a blink. Two events, two speeds. The ball is done almost before you see it start. The stars linger like slow candles. Molecules play the same two games with light, and this lesson teaches you to read their speeds off one famous diagram. The diagram has a name you will meet everywhere: the Jablonski diagram. Think of it as a staircase with landings, and every landing has a clock.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-3-glowstairs.webp', alt: 'plastic glow-in-the-dark stars and a crescent moon fixed to a child’s bedroom ceiling, glowing soft green in a dark room after the lamp was switched off', caption: 'glow stars on a bedroom ceiling — the slow afterglow that keeps shining after the lamp is gone, the everyday face of phosphorescence.' },
    { kind: 'para', text: 'The photograph holds the whole lesson in one frame. Those stars were charged by the room lamp. When you switched it off, the lamp’s light was gone in an instant. Yet the stars kept glowing. Something inside them stored the light and let it go slowly. A bouncing ball would never do that. It gives its energy back at once, in one thud. So the picture asks the question this lesson answers. Why do some glowing things stop the moment you switch them off, while others shine on in the dark? The answer lives on a staircase of energy, and the staircase has a name.' },
    { kind: 'heading', text: 'The Staircase of Light: Three Landings' },
    { kind: 'para', text: 'Imagine a staircase in a quiet house. The floor is where everyone usually stands. That is the molecule’s normal state, its resting state, the place it lives when no light is shining. Chemists call the resting state S₀, and the name is simpler than it looks. The S stands for singlet. A singlet is a state where the electrons’ spins are paired — two little magnets pointing opposite ways, cancelling each other neatly. The subscript zero just means the bottom step. So S₀ is the ground singlet: the floor of the staircase, the state with the least energy.' },
    { kind: 'para', text: 'Now shine light on the molecule. A photon arrives, and if the molecule drinks it, the molecule climbs. It jumps from the floor S₀ up to a higher landing called S₁ — the first excited singlet. Excited simply means it now carries extra energy, like a child who just ate a sweet and cannot sit still. The climb is astonishingly fast. Light lifts the molecule in about 10⁻¹⁵ seconds, a femtosecond, a thousandth of a trillionth of a second. Nothing in the molecule even has time to move during the jump. The electron simply arrives upstairs, and the atoms are still standing where they were.' },
    { kind: 'para', text: 'There is one more landing on our staircase, and it is the strange one. It sits between the floor and the first landing, a sort of mezzanine shelf. It is called T₁, the triplet. Here the two spins that were neatly paired have flipped: both point the same way now, like two magnets forced to agree. That flip changes everything, because the molecule can no longer simply fall back down the way it came. The door it came through has, in effect, locked behind it. To get home it must wait for a different, slower door. That wait is exactly why glow stars glow for so long.' },
    { kind: 'callout', tone: 'definition', title: 'The states and the staircase, defined', text: 'The JABLONSKI DIAGRAM is the energy-level map of a molecule that has absorbed light: the ground state S₀ (a singlet, spins paired), the first excited singlet S₁, and the triplet T₁ (spins flipped, both pointing the same way), with every possible move between them drawn as an arrow and labelled with its timescale. Absorption climbs from S₀ to S₁ in about 10⁻¹⁵ s. In five-year-old words: it is a picture of a staircase with three landings, and next to every stair it says how long that stair takes to climb or slide down.' },
    { kind: 'heading', text: 'The Fast Glow: Fluorescence' },
    { kind: 'para', text: 'Set the staircase moving. The molecule stands on S₁ with extra energy in its pockets. What can it do? The quickest honest exit is to breathe out a photon and drop straight back to the floor S₀. That breath of light is called fluorescence. Say it slowly: floor-ess-ence. The word means glowing because of light, and the glow is fast. A typical fluorescent molecule waits only about 10⁻⁸ seconds — ten nanoseconds — before it lets its photon go. That is the canon, the standard number the whole register uses. Ten nanoseconds is unbelievably quick. A single blink of your eye lasts about a third of a second, and that blink holds thirty million of these glows end to end.' },
    { kind: 'figure', caption: 'the Jablonski diagram: an energy staircase with the S₀ floor, the S₁ landing and the T₁ shelf between them, every arrow labelled with the time its move takes', svg: fphys11S(680, 440, 'The Jablonski diagram: an energy axis on the left, the S0 ground singlet as a low baseline, the S1 first excited singlet as a high plateau, the T1 triplet shelf between them, an upward arrow for absorption labelled 10 to the minus 15 seconds, a short squiggle for vibrational relaxation, a straight downward arrow for fluorescence labelled 10 to the minus 8 seconds, a downward arrow from S1 to T1 for intersystem crossing, and a lazy squiggle from T1 down to S0 for phosphorescence labelled 10 to the minus 4 to 10 to the minus 1 seconds', [
      t11s(340, 24, 'the Jablonski staircase — three landings, five timed moves', 15, f11S.ink, 'middle', '700'),
      l11s(70, 372, 70, 66, f11S.ink, 1.8),
      c11s(70, 66, 3.5, f11S.ink),
      t11s(70, 52, 'energy', 11.5, f11S.ink, 'middle'),
      l11s(100, 340, 430, 340, f11S.ink, 2.4),
      t11s(105, 362, 'S₀ — the ground singlet (the floor)', 12, f11S.ink, 'start', '700'),
      l11s(100, 150, 430, 150, f11S.ink, 2.4),
      t11s(105, 136, 'S₁ — the first excited singlet', 12, f11S.ink, 'start', '700'),
      l11s(140, 250, 430, 250, f11S.tealInk, 2.4),
      t11s(145, 234, 'T₁ — the triplet (spins flipped)', 12, f11S.tealInk, 'start', '700'),
      a11s(150, 340, 150, 152, f11S.amber, 2.2),
      t11s(158, 252, 'absorption', 11.5, f11S.amber, 'start', '700'),
      t11s(158, 268, '10⁻¹⁵ s', 11, f11S.amber, 'start'),
      `<path d="M 212 152 q 7 12 0 24 q -7 12 0 24 q 7 12 0 24" stroke="${f11S.orange}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
      t11s(226, 186, 'vibrational relaxation', 11, f11S.orange, 'start', '700'),
      t11s(226, 202, '10⁻¹⁴–10⁻¹¹ s', 10.5, f11S.orange, 'start'),
      a11s(290, 152, 290, 338, f11S.red, 2.2),
      t11s(298, 226, 'fluorescence', 11.5, f11S.red, 'start', '700'),
      t11s(298, 242, '10⁻⁸ s canon', 11, f11S.red, 'start'),
      a11s(360, 152, 360, 248, f11S.tealInk, 2.2),
      t11s(368, 196, 'ISC — the spin-flip door', 11, f11S.tealInk, 'start', '700'),
      t11s(368, 212, '10⁻⁸–10⁻³ s', 10.5, f11S.tealInk, 'start'),
      `<path d="M 396 252 q 8 11 0 22 q -8 11 0 22 q 8 11 0 22" stroke="${f11S.teal}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
      t11s(410, 286, 'phosphorescence', 11.5, f11S.teal, 'start', '700'),
      t11s(410, 302, '10⁻⁴–10⁻¹ s', 11, f11S.teal, 'start'),
      b11s(40, 388, 600, 42, f11S.panel, f11S.teal, 8),
      t11s(340, 406, 'read the clocks: the climb is instant, the fast glow waits 10⁻⁸ s, the slow glow waits up to 10⁻¹ s', 12, f11S.ink, 'middle', '700'),
      t11s(340, 424, 'every arrow on the staircase carries its own timescale — that is the whole diagram', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the diagram slowly, because it is the lesson’s main map. Start at the bottom left. The floor line is S₀, the resting state. The high plateau is S₁, where the molecule arrives after the climb. The upward arrow on the left is absorption, and its label reads 10⁻¹⁵ s — the fastest event on the whole staircase. Now follow the right side. The straight red arrow dropping from S₁ back to S₀ is fluorescence, and its label reads 10⁻⁸ s canon. The teal arrow that slants from S₁ down to the middle shelf is intersystem crossing, the spin-flip door. And the lazy squiggle from that middle shelf down to the floor is phosphorescence, the slow glow. One diagram, five moves, five clocks. Once you can read those clocks, you can predict how any glowing thing will behave.' },
    { kind: 'para', text: 'One small squiggle deserves its own sentence. When the molecule lands on S₁, it usually arrives with a little extra shiver — its atoms are vibrating, as if the landing itself jolted them. Before anything else happens, that shiver leaks away into the surroundings as tiny amounts of heat. Chemists call this vibrational relaxation, and it takes 10⁻¹⁴ to 10⁻¹¹ seconds. Notice something lovely: even this leak is slower than the climb itself. The electron jumps in 10⁻¹⁵ s, then the atoms settle for a few trillionths of a second, and only then does the molecule decide what to do next. The order of events on the staircase is the order of their clocks.' },
    { kind: 'callout', tone: 'definition', title: 'Fluorescence, defined', text: 'FLUORESCENCE is the emission of light that occurs when an excited molecule returns from the first excited singlet S₁ to the ground state S₀, a spin-allowed transition with a typical lifetime of 10⁻⁹ to 10⁻⁷ seconds, canon 10⁻⁸ s. In five-year-old words: fluorescence is the quick glow — the light a molecule breathes out right after it drinks a photon, gone in ten tiny billionths of a second.' },
    { kind: 'para', text: 'You have met fluorescence in ordinary life whether you knew it or not. Squeeze a drop of laundry brightener under an ultraviolet lamp in a dark room and it flashes a startling blue-white — that is fluorescence, live. The brightener drinks the ultraviolet coins your eye cannot see and pays them back as visible ones, and the trick stops the instant the lamp leaves. The same quick glow hides in highlighter ink, in the security strip of some banknotes, and in the mysterious shine of tonic water under a blacklight. In every case the glow obeys the same rule: it lives only while the pump is on, because the waiting crowd on S₁ empties in ten nanoseconds.' },
    { kind: 'para', text: 'It helps to say what the diagram’s axes mean. Up is energy — higher landings are richer states. Sideways is nothing at all; the horizontal direction only separates the arrows so your eye can follow them. The diagram is therefore not a picture of space. It is a picture of possibilities, a map of where a molecule can stand and which staircases connect the landings. Once you read it that way, the strange shape stops being strange: S₀ is the floor because it is lowest, T₁ sits below S₁ because the triplet is lower in energy than the excited singlet, and every arrow is a legal move with its own honest clock.' },
    { kind: 'heading', text: 'The Spin Door: Intersystem Crossing' },
    { kind: 'para', text: 'But the molecule on S₁ has another choice, and it is the strange one. Instead of dropping straight back, it can flip its spins. Both electrons that were pointing opposite ways now point the same way. The molecule has stepped sideways off the singlet staircase onto the triplet shelf, T₁. This move is called intersystem crossing, shortened to ISC. Inter means between, system refers to the spin family, and crossing is exactly what it sounds like — the molecule crosses from one family to the other. The crossing is not instant and not slow. It takes somewhere between 10⁻⁸ and 10⁻³ seconds, which on our staircase is a medium walk.' },
    { kind: 'para', text: 'Why does the flip matter so much? Because of a rule nature never breaks. A transition between states of different spin — triplet down to singlet — is forbidden. Forbidden does not mean impossible. It means wildly unlikely, so unlikely that the molecule must wait a very long time for it. On the triplet shelf T₁, the molecule is stuck. It cannot take the fast elevator home. It must wait for the slow door, and the wait is enormous. The triplet lives about 10⁴ times longer than the singlet — ten thousand times longer. A singlet waits ten nanoseconds; a triplet can wait a tenth of a second. That waiting is not a flaw. It is exactly what makes glow-in-the-dark toys possible.' },
    { kind: 'callout', tone: 'warn', title: 'A slow glow is not a poor glow', text: 'Do not confuse the clock with the coin. The energy of an emitted photon is set by the gap between the two landings it jumps between, never by how long the molecule waited before jumping. A phosphorescent photon released after a patient 10⁻¹ s can be just as rich as a fluorescent photon released in 10⁻⁸ s — the wait changes the pace of the glow, not the price of each piece of light. When you hear that phosphorescence is slow, keep the two ideas apart in your head: the triplet’s clock runs slowly, but its coins are honest coins, priced by the same landing gap as any other jump.' },
    { kind: 'para', text: 'How would you measure such patience yourself? The method is beautifully simple. Give the sample a short, sharp pulse of light — a flash — and then watch what happens in the dark that follows. A fluorescent sample lights up and dies within nanoseconds, faster than any stopwatch could catch, so fast that to your eye it seems to glow only while the lamp is on. A phosphorescent sample lights up too, but then it keeps fading, second by second, and a slow camera can record the whole decline. Plot the brightness against time and you get a decay curve — a falling line whose steepness tells you the lifetime. Every lifetime in this lesson’s table was read off a curve of exactly that shape.' },
    { kind: 'figure', caption: 'the timescale ladder: five processes laid on a decade axis from 10⁻¹⁵ s to one second, each bar spanning its pinned range', svg: fphys11S(680, 400, 'The timescale log ladder: five horizontal process bars on a decade axis running from 10 to the minus 15 seconds to one second, absorption as a short bar at the far left labelled 10 to the minus 15 seconds, vibrational relaxation spanning 10 to the minus 14 to 10 to the minus 11 seconds, fluorescence spanning 10 to the minus 9 to 10 to the minus 7 seconds, intersystem crossing spanning 10 to the minus 8 to 10 to the minus 3 seconds, phosphorescence spanning 10 to the minus 4 to 10 to the minus 1 seconds, with decade tick labels below and a verdict strip carrying the 10 to the 7 decay-count ratio', [
      t11s(340, 26, 'the timescale ladder — five clocks on one ruler', 15, f11S.ink, 'middle', '700'),
      t11s(130, 84, 'absorption', 12, f11S.ink, 'end', '700'),
      b11s(140, 72, 14, 18, f11S.amber, f11S.amber, 4),
      t11s(162, 86, '10⁻¹⁵ s', 11, f11S.amber, 'start', '700'),
      t11s(130, 134, 'vibrational relaxation', 12, f11S.ink, 'end', '700'),
      b11s(171, 122, 92, 18, f11S.orange, f11S.orange, 4),
      t11s(271, 136, '10⁻¹⁴–10⁻¹¹ s', 11, f11S.orange, 'start', '700'),
      t11s(130, 184, 'fluorescence', 12, f11S.ink, 'end', '700'),
      b11s(325, 172, 61, 18, f11S.red, f11S.red, 4),
      t11s(394, 186, '10⁻⁹–10⁻⁷ s', 11, f11S.red, 'start', '700'),
      t11s(130, 234, 'intersystem crossing', 12, f11S.ink, 'end', '700'),
      b11s(355, 222, 154, 18, f11S.tealInk, f11S.tealInk, 4),
      t11s(517, 236, '10⁻⁸–10⁻³ s', 11, f11S.tealInk, 'start', '700'),
      t11s(130, 284, 'phosphorescence', 12, f11S.ink, 'end', '700'),
      b11s(478, 272, 93, 18, f11S.teal, f11S.teal, 4),
      t11s(579, 286, '10⁻⁴–10⁻¹ s', 11, f11S.teal, 'start', '700'),
      l11s(140, 306, 600, 306, f11S.ink, 1.4),
      t11s(140, 322, '10⁻¹⁵', 10.5, f11S.ink, 'middle'), t11s(232, 322, '10⁻¹²', 10.5, f11S.ink, 'middle'), t11s(325, 322, '10⁻⁹', 10.5, f11S.ink, 'middle'), t11s(417, 322, '10⁻⁶', 10.5, f11S.ink, 'middle'), t11s(509, 322, '10⁻³', 10.5, f11S.ink, 'middle'), t11s(600, 322, '10⁰', 10.5, f11S.ink, 'middle'),
      t11s(370, 336, 'seconds — each tick is a thousand times the one before', 10.5, f11S.mid, 'middle'),
      b11s(40, 348, 600, 42, f11S.panel, f11S.teal, 8),
      t11s(340, 366, 'the slow glow outlives the fast glow by ~10⁷× — one phosphorescence lifetime holds ten million fluorescent ones', 11.5, f11S.ink, 'middle', '700'),
      t11s(340, 384, 'the ladder is the whole chapter’s clock collection in one picture', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The ladder turns the diagram’s clocks into a single picture. Each bar is a process, and each bar sits where its timescale lives on a ruler of seconds. Look at the far left: absorption is a stub, a single instant at 10⁻¹⁵ s. Next to it, vibrational relaxation is a short bar. Then fluorescence, then the long bar of intersystem crossing, and finally phosphorescence stretching toward the right-hand end. The ruler itself is a wonder: every tick is a thousand times the tick before it. That is why the picture is called a log ladder — it squeezes fifteen powers of ten into one line so your eyes can compare them. When a friend asks why glow stars outlast a fluorescent highlighter, you can point at this picture and give the whole answer without saying a word.' },
    { kind: 'heading', text: 'The Slow Glow: Phosphorescence' },
    { kind: 'para', text: 'Now the slow glow gets its name. When the triplet T₁ finally finds its forbidden door and drops back to the ground state S₀, the photon it releases is called phosphorescence. Say it with the stress on the second syllable: fos-fore-ess-ence. The word shares a family with phosphorus, the element that glows in the dark, though the glow of our plastic stars has nothing to do with that element — the name simply borrowed its fame. Phosphorescence is the afterglow. It is the light that keeps coming after the lamp is gone, because the molecules that make it are stuck on the triplet shelf, waiting for a door that almost never opens.' },
    { kind: 'para', text: 'And how long do they wait? The register says 10⁻⁴ to 10⁻¹ seconds — from a tenth of a thousandth of a second up to a full tenth of a second. Compare that with fluorescence at 10⁻⁸ s. The triplet’s wait is ten thousand to ten million times longer. That is why the two glows feel so different to your eyes. A fluorescent highlighter under a ultraviolet lamp glows only while the lamp is on. Switch the lamp off and the glow dies before your eye can finish blinking. The glow stars keep their green light for seconds, fading gently like a slow breath. Same physics of light, two utterly different clocks.' },
    { kind: 'para', text: 'Notice one more honesty about the afterglow: it fades. The glow star does not switch off sharply the way the lamp does. It dims gradually, second after second, because the waiting triplets do not all find their door at the same instant. Each molecule waits its own patient time, and the crowd of waiters thins out as the seconds pass. Watch a glow star closely and you are watching statistics happen — a population of excited molecules declining together, each member leaving on its own schedule. That smooth fade is the visible signature of a lifetime, and it is exactly what a decay curve records when the light is too dim for your eye to time.' },
    { kind: 'para', text: 'The fade also explains a small disappointment of childhood. Glow stars that shone brightly at bedtime look pale by morning, not because the plastic wore out, but because the triplet crowd has mostly gone home. Leave the lamp on longer before lights-out and the stars charge fuller; the same material simply starts the night with more waiters in the queue. Nothing magical, nothing mysterious — just the staircase doing its patient arithmetic, one forbidden jump at a time.' },
    { kind: 'callout', tone: 'definition', title: 'Phosphorescence, defined', text: 'PHOSPHORESCENCE is the emission of light that occurs when an excited molecule returns from the triplet state T₁ to the ground state S₀ — a spin-forbidden transition, so slow that its lifetime runs from 10⁻⁴ to 10⁻¹ seconds, roughly 10⁴ times longer than fluorescence. In five-year-old words: phosphorescence is the patient glow — the light that waits and waits and only then leaves, which is why glow stars keep shining after the lamp goes out.' },
    { kind: 'figure', caption: 'the sodium glow walk: 589 nm priced at 203 kJ mol⁻¹ per mole of photons, and the 10⁻⁸ s fluorescence canon it feeds', svg: fphys11S(680, 330, 'The sodium glow walk ledger: three stacked boxes reading 589 nanometres measured, the photon price 203 kilojoules per mole, and the fluorescence canon 10 to the minus 8 seconds, linked by arrows, ending in a teal verdict box', [
      t11s(340, 24, 'the sodium glow walk — one yellow photon, priced and timed', 14.5, f11S.ink, 'middle', '700'),
      b11s(40, 44, 600, 46, f11S.white, f11S.sep, 6),
      t11s(340, 64, 'the colour: λ = 589 nm — sodium’s stubborn yellow line', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 81, 'one wavelength, one colour, one coin', 11, f11S.tealInk, 'middle'),
      a11s(340, 92, 340, 106, f11S.amber, 2),
      b11s(40, 108, 600, 46, f11S.white, f11S.sep, 6),
      t11s(340, 128, 'the price: 203 kJ mol⁻¹ per mole of these photons', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 145, 'the streetlight anchor from chapter 10, revisited', 11, f11S.tealInk, 'middle'),
      a11s(340, 156, 340, 170, f11S.amber, 2),
      b11s(40, 172, 600, 46, f11S.white, f11S.sep, 6),
      t11s(340, 192, 'the clock: a fluorescent glow speaks after ~10⁻⁸ s', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 209, 'the canon lifetime of the fast register', 11, f11S.tealInk, 'middle'),
      a11s(340, 220, 340, 234, f11S.amber, 2),
      b11s(40, 236, 600, 48, f11S.panel, f11S.teal, 6),
      t11s(340, 256, 'verdict: priced at 203 kJ mol⁻¹, timed at 10⁻⁸ s — the fast glow', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 274, 'the same lamp that lit chapter 10 now sets the speed of chapter 11', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The sodium walk ties this lesson back to the streetlight you already priced. A sodium photon has a wavelength of 589 nm, and a mole of those photons carries 203 kJ mol⁻¹. When sodium’s excited atoms give that light back, they do it in the fast register: about 10⁻⁸ seconds after absorbing. So the yellow lamp above your head is a fluorescence-class machine. It glows while the electricity feeds it, and it stops the instant the feed stops. There is no afterglow in a sodium lamp. The walk in the figure shows the two numbers side by side — the price and the clock — because a full description of any glow needs both. How rich is the coin, and how long does the molecule hold it before spending it?' },
    { kind: 'heading', text: 'Kasha’s Rule: The Lowest State Speaks' },
    { kind: 'para', text: 'One more law completes the staircase, and it is beautifully simple. Suppose a molecule absorbs a very rich photon and climbs higher than S₁ — to S₂ or S₃, landings above our diagram’s first floor. What happens next? You might guess it could glow straight down from that high landing, releasing a richer photon. Almost never. The molecule tumbles down the small steps between the higher singlets in a process called internal conversion, arriving at S₁ in a few trillionths of a second. Only then does it glow. The observation that emission always happens from the lowest excited singlet is called Kasha’s rule, named after the spectroscopist Michael Kasha.' },
    { kind: 'para', text: 'Kasha’s rule explains a quiet surprise. The colour of a molecule’s fluorescence does not depend on the colour of the light you shone on it. Shine rich ultraviolet on a dye, or gentler blue — either way the molecule slides down to S₁ first and speaks from there. The extra energy of the richer photon is simply lost as heat during the tumble. The rule is the reason fluorescent dyes have one dependable colour. It is also the reason the Jablonski diagram only needs to draw S₁ as the speaking landing: every higher floor funnels down to it before a single photon is emitted.' },
    { kind: 'callout', tone: 'insight', title: 'Why the rule buys the chemist simplicity', text: 'Kasha’s rule is a gift to anyone who uses glowing molecules as tools. Because emission always leaves from S₁, the glow colour is a fixed property of the molecule — the gap between S₁ and S₀ — and not a report on whatever lamp happened to excite it. A dye glows the same colour in a test tube, in a beaker, or inside a living cell, as long as its structure is unchanged. That constancy is what makes fluorescent dyes trustworthy labels: the colour you see identifies the molecule you attached them to, whatever the illumination.' },
    { kind: 'para', text: 'Pause on the fork for a moment, because it is the most practical idea on the whole staircase. A molecule standing on S₁ has two honest exits: the straight drop that fluoresces, and the sideways step through the ISC door that leads to the triplet’s patience. Which exit wins is not decided by luck alone. It depends on the molecule’s shape, on the atoms hanging off its frame, on the temperature, and on the company it keeps in solution. Two molecules that look almost identical can behave like different creatures — one flashes, one glows. That is why chemists who design glowing materials spend their effort exactly at this fork, nudging molecules toward the fast door or the slow one on purpose.' },
    { kind: 'figure', caption: 'the two registers side by side: the fast glow that stops with the lamp against the slow afterglow that keeps going', svg: fphys11S(680, 340, 'The two-register verdict: a left panel titled fluorescence the fast glow showing a lamp bar and a glow bar of the same length with the note that the glow stops when the lamp stops, and a right panel titled phosphorescence the slow afterglow showing a lamp bar and a long fading tail with the note that the glow outlives the lamp', [
      t11s(340, 24, 'two registers of glow — set them side by side', 14.5, f11S.ink, 'middle', '700'),
      b11s(40, 44, 295, 236, f11S.white, f11S.sep, 8),
      t11s(187, 68, 'fluorescence — the fast glow', 12.5, f11S.red, 'middle', '700'),
      t11s(187, 88, 'lamp on', 11, f11S.ink, 'start'),
      b11s(70, 96, 130, 16, f11S.panel2, f11S.amber, 4),
      t11s(187, 118, 'glow', 11, f11S.ink, 'start'),
      b11s(70, 126, 130, 16, f11S.panel, f11S.red, 4),
      t11s(187, 158, 'the glow bar matches the lamp bar —', 11, f11S.ink, 'middle'),
      t11s(187, 174, 'switch the lamp off and the glow is gone', 11, f11S.ink, 'middle'),
      b11s(60, 196, 255, 60, f11S.panel, f11S.red, 6),
      t11s(187, 218, 'verdict: a 10⁻⁸ s glow dies with its lamp', 11.5, f11S.ink, 'middle', '700'),
      t11s(187, 236, 'no afterglow, no patience, no glow stars', 10.5, f11S.tealInk, 'middle'),
      b11s(345, 44, 295, 236, f11S.white, f11S.sep, 8),
      t11s(492, 68, 'phosphorescence — the slow afterglow', 12.5, f11S.tealInk, 'middle', '700'),
      t11s(492, 88, 'lamp on', 11, f11S.ink, 'start'),
      b11s(375, 96, 130, 16, f11S.panel2, f11S.amber, 4),
      t11s(492, 118, 'glow', 11, f11S.ink, 'start'),
      b11s(375, 126, 130, 16, f11S.panel, f11S.teal, 4),
      b11s(505, 126, 60, 16, f11S.faint, f11S.teal, 4),
      b11s(565, 126, 60, 16, '#d1fae5', f11S.teal, 4),
      t11s(492, 158, 'the glow bar runs on after the lamp —', 11, f11S.ink, 'middle'),
      t11s(492, 174, 'a fading tail the eye can watch', 11, f11S.ink, 'middle'),
      b11s(365, 196, 255, 60, f11S.panel, f11S.teal, 6),
      t11s(492, 218, 'verdict: a 10⁻⁴–10⁻¹ s glow outlives its lamp', 11.5, f11S.ink, 'middle', '700'),
      t11s(492, 236, 'the patience of the triplet shelf at work', 10.5, f11S.tealInk, 'middle'),
      b11s(40, 292, 600, 42, f11S.panel, f11S.amber, 8),
      t11s(340, 310, 'one staircase, two exits: the spin-allowed door is fast, the spin-forbidden door is slow', 12, f11S.ink, 'middle', '700'),
      t11s(340, 328, 'every glow you will ever meet picks one of these two registers', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The verdict figure is the takeaway you should carry out of this lesson. Two panels, two bars each. On the left, the fluorescent register: the lamp bar and the glow bar have exactly the same length, because the glow lives only while the pump is on. On the right, the phosphorescent register: the lamp bar is short, but the glow bar stretches past it in a fading tail, because the triplet shelf keeps handing out photons long after the energy supply has stopped. When you meet a glowing object anywhere — a highlighter, a glow star, a watch dial, a protein tag in a biology lab — your first question can now be a very good one. Which register is this? Does it die with the lamp, or does it outlive it?' },
    { kind: 'para', text: 'Take that question into the toy drawer. The glow stars on the ceiling are phosphors — materials built to trap energy in long-lived excited states and release it as visible light over seconds. The plastic around them is rigid, and that rigidity matters: a triplet that is held still cannot leak its energy through motion, so it must wait for the slow photon door. Warm the room or let the plastic soften, and the afterglow shortens. Nothing about the chemistry changes — the staircase stays the same — only the patience of the waiting crowd changes. You now know enough to predict which way a material will behave before you switch off the lamp.' },
    { kind: 'para', text: 'And take the question into the street too. The sodium lamp above the road is the opposite machine: a fast-register light source with no afterglow at all. When the power fails, the street goes dark in the same instant, because sodium’s excited atoms speak from a singlet landing with a canon wait of 10⁻⁸ seconds. A glow star and a streetlight therefore make a perfect contrasting pair for your memory. Both convert electricity or stored light into photons. Both obey the same Jablonski diagram. Yet one answers the question with a straight drop and the other with a patient detour through the triplet — and that single difference in path is everything you can see.' },
    { kind: 'heading', text: 'The Decay-Count Walk: Ten Million in One' },
    { kind: 'para', text: 'Time for the arithmetic that makes the ratio vivid. Take one phosphorescence lifetime at its longest, 10⁻¹ seconds — a tenth of a second, the patience of a glow star. Now take one fluorescent lifetime at the canon, 10⁻⁸ seconds. How many fluorescent lifetimes fit inside that single phosphorescent wait? Divide: 10⁻¹ ÷ 10⁻⁸ = 10⁷. Ten million. In the time one triplet molecule spends waiting for its forbidden door, a singlet molecule could absorb, glow, rest, and glow again ten million times. The two registers are not neighbours on the clock. They live in different countries.' },
    { kind: 'para', text: 'Let the walk sink in with a picture. Imagine a fluorescent molecule as a child on a swing, pushed once every ten nanoseconds — an impossibly fast rhythm, ten million swings to the triplet’s single slow step. Now imagine the triplet as the same child stuck at the top of the slide, waiting for a turn that comes once in a tenth of a second. The playground has two speeds, and both are honest. The next table gathers every clock the lesson has named, so you can see the whole register at once before you work the exercises.' },
    { kind: 'para', text: 'Count the playground out loud once, because the number deserves it. In one tenth of a second — a single tick of the triplet’s slow clock — a singlet molecule on its swing would have been pushed ten million times. If each swing were one second long instead, the singlet would need about four months to fit all ten million pushes into the triplet’s one tick. That is the size of the gap between the two registers. It is not a difference of degree, like walking versus jogging. It is a difference of kind, like a hummingbird’s wing beside a drifting cloud.' },
    { kind: 'para', text: 'Here is a three-question checklist you can carry to any glowing object. First, does the glow stop when the lamp stops? If yes, it is speaking from the fast register, and its molecules never reach the triplet. Second, if the glow lingers, how long? A fade over seconds means a triplet crowd is slowly emptying, and the material contains something that traps spins. Third, what colour is the glow compared with the lamp? If the glow is redder than the light that charged it, some energy was lost on the staircase before emission — exactly what the vibrational relaxation squiggle predicts. Three questions, one diagram, and the whole glowing world becomes readable.' },
    { kind: 'table', caption: 'the Jablonski register — every move on the staircase with its pinned timescale', head: ['move on the staircase', 'timescale', 'what the molecule is doing'], rows: [
      ['absorption', '10⁻¹⁵ s', 'climbing from S₀ to S₁ — the fastest event in the register'],
      ['vibrational relaxation', '10⁻¹⁴ to 10⁻¹¹ s', 'shedding the landing shiver as tiny heat'],
      ['fluorescence', '10⁻⁹ to 10⁻⁷ s (canon 10⁻⁸ s)', 'the spin-allowed fast glow, S₁ straight down to S₀'],
      ['intersystem crossing (ISC)', '10⁻⁸ to 10⁻³ s', 'the spin-flip door, stepping from S₁ across to T₁'],
      ['phosphorescence', '10⁻⁴ to 10⁻¹ s', 'the spin-forbidden slow glow, T₁ down to S₀ — the afterglow'],
    ] },
    { kind: 'para', text: 'Read the table as five sentences. The climb is instant. The settling shiver is quick. The fast glow waits ten nanoseconds. The door to the triplet is a medium walk. The slow glow can wait a tenth of a second. Notice the honest overlaps in the middle rows: intersystem crossing begins around the same time fluorescence would have spoken, which is exactly the fork in the molecule’s road. On S₁ the molecule stands at a fork. One path drops straight down in a fast glow. The other flips a spin and walks into patience. Which path wins depends on the molecule — its structure, its surroundings, its temperature — and that is what the exercises let you explore.' },
    { kind: 'para', text: 'Keep the five rows in your pocket as a tool, not a poem. When an exam question hands you a glowing substance and asks what kind of glow it is, you now have a full procedure. Ask when the glow stops. Ask what charged it. Ask how its colour compares with the charger. Then place the substance on the staircase: a straight dropper lives in the fast rows, a patient glower lives in the slow rows, and a substance that does both is simply a mixture of two crowds. The table is not there to be memorised. It is there to be used, question by question, glow by glow.' },
    { kind: 'terms', items: [
      { term: 'Jablonski diagram', def: 'the energy-level map of an excited molecule — S₀, S₁ and T₁ with every move drawn as an arrow labelled with its timescale.' },
      { term: 'singlet state (S₀, S₁)', def: 'a state with paired electron spins; S₀ is the ground floor, S₁ the first excited landing where absorption leaves the molecule.' },
      { term: 'triplet state (T₁)', def: 'a state with flipped spins, both pointing the same way; it sits between S₀ and S₁ and lives about 10⁴ times longer than the singlet.' },
      { term: 'fluorescence', def: 'the spin-allowed fast glow from S₁ to S₀, lifetime 10⁻⁹ to 10⁻⁷ s with the 10⁻⁸ s canon — the glow that stops when the lamp stops.' },
      { term: 'phosphorescence', def: 'the spin-forbidden slow glow from T₁ to S₀, lifetime 10⁻⁴ to 10⁻¹ s — the afterglow that keeps shining in the dark.' },
      { term: 'intersystem crossing (ISC)', def: 'the spin-flip move from S₁ to T₁ taking 10⁻⁸ to 10⁻³ s — the door into the triplet’s patience.' },
      { term: 'vibrational relaxation', def: 'the quick leak of the landing shiver into heat, 10⁻¹⁴ to 10⁻¹¹ s, before any glow speaks.' },
      { term: 'Kasha’s rule', def: 'the observation that emission always speaks from the lowest excited singlet S₁, because higher singlets tumble down by internal conversion first.' },
    ] },
    { kind: 'exercises', title: 'Climb the staircase', sets: [
      { level: 'L3', questions: [
        { q: 'A plastic glow star on a ceiling fades over about 10⁻¹ s — the phosphorescence register. A fluorescent dye in a highlighter glows for about 10⁻⁸ s after each photon arrives — the canon register. How many fluorescent lifetimes fit inside one phosphorescence lifetime? Show the division and say what the answer tells you about the two clocks.',
          solution: 'Sol. Write both clocks as powers of ten: the slow glow waits 10⁻¹ s and the fast glow waits 10⁻⁸ s. Now, divide the slow wait by the fast wait: 10⁻¹ ÷ 10⁻⁸ = 10⁻¹⁻⁽⁻⁸⁾ = 10⁷. So, read the ratio in plain words: ten million fast glows fit into one slow wait. Hence, in the time one triplet molecule waits for its forbidden door, a singlet molecule could glow ten million times — the registers are not neighbours on the clock.',
          answer: '10⁻¹ ÷ 10⁻⁸ = 10⁷ — one phosphorescence lifetime holds about ten million fluorescent lifetimes',
          figures: [{ caption: 'the decay-count walk: one phosphorescence lifetime divided by one fluorescent lifetime lands the 10⁷ ratio.', svg: fphys11S(640, 310, 'The decay-count walk ledger: a box for one phosphorescence lifetime 10 to the minus 1 seconds, a box for one fluorescent lifetime 10 to the minus 8 seconds, a division box reading 10 to the minus 1 divided by 10 to the minus 8 equals 10 to the 7, and a teal verdict that the slow register outlives the fast one ten million times over', [
            t11s(320, 24, 'the decay-count walk — two clocks, one ratio', 14.5, f11S.ink, 'middle', '700'),
            b11s(40, 44, 560, 44, f11S.white, f11S.sep, 6),
            t11s(320, 64, 'the slow clock: one phosphorescence lifetime = 10⁻¹ s', 12, f11S.ink, 'middle', '700'),
            t11s(320, 80, 'the patience of the triplet shelf', 11, f11S.tealInk, 'middle'),
            a11s(320, 90, 320, 104, f11S.amber, 2),
            b11s(40, 106, 560, 44, f11S.white, f11S.sep, 6),
            t11s(320, 126, 'the fast clock: one fluorescent lifetime = 10⁻⁸ s', 12, f11S.ink, 'middle', '700'),
            t11s(320, 142, 'the canon of the singlet register', 11, f11S.tealInk, 'middle'),
            a11s(320, 152, 320, 166, f11S.amber, 2),
            b11s(40, 168, 560, 44, f11S.white, f11S.sep, 6),
            t11s(320, 188, 'the division: 10⁻¹ ÷ 10⁻⁸ = 10⁷', 12, f11S.ink, 'middle', '700'),
            t11s(320, 204, 'subtract the exponents: −1 − (−8) = 7', 11, f11S.tealInk, 'middle'),
            a11s(320, 214, 320, 228, f11S.amber, 2),
            b11s(40, 230, 560, 48, f11S.panel, f11S.teal, 6),
            t11s(320, 250, 'verdict: ten million fast glows inside one slow wait', 12, f11S.ink, 'middle', '700'),
            t11s(320, 268, 'the registers live in different countries of the clock', 11, f11S.tealInk, 'middle'),
          ]) }] },
        { q: 'Order the five moves of the Jablonski staircase by when they start, fastest first: absorption, vibrational relaxation, fluorescence, intersystem crossing and phosphorescence. Use the timescales to justify your order, and name the one pair whose windows overlap.',
          solution: 'Sol. Set out the five windows: absorption 10⁻¹⁵ s, vibrational relaxation 10⁻¹⁴ to 10⁻¹¹ s, fluorescence 10⁻⁹ to 10⁻⁷ s, intersystem crossing 10⁻⁸ to 10⁻³ s, phosphorescence 10⁻⁴ to 10⁻¹ s. Now, order them by their opening times: absorption first at 10⁻¹⁵, then vibrational relaxation opening at 10⁻¹⁴, then fluorescence opening at 10⁻⁹, then intersystem crossing opening at 10⁻⁸, then phosphorescence opening at 10⁻⁴. So, spot the overlap: the ISC window (10⁻⁸ to 10⁻³) opens inside the fluorescence window (10⁻⁹ to 10⁻⁷) — the two processes compete for the same molecule at the same moment. Hence, the order is absorption, vibrational relaxation, fluorescence, ISC, phosphorescence, with fluorescence and ISC racing each other on S₁.',
          answer: 'absorption (10⁻¹⁵ s) → vibrational relaxation (10⁻¹⁴ s) → fluorescence (10⁻⁹ s) → ISC (10⁻⁸ s) → phosphorescence (10⁻⁴ s); the fluorescence and ISC windows overlap — the S₁ fork' },
        { q: 'The triplet state T₁ lives about 10⁴ times longer than the excited singlet S₁. A singlet waits about 10⁻⁸ s before it fluoresces. How long does a triplet wait before it phosphoresces, and where does that wait sit inside the phosphorescence band of 10⁻⁴ to 10⁻¹ s?',
          solution: 'Sol. Take the singlet’s wait as the base: 10⁻⁸ s. Now, apply the lifetime ratio: the triplet waits 10⁴ times longer, so 10⁻⁸ × 10⁴ = 10⁻⁴ s. So, place the answer on the band: the phosphorescence register runs from 10⁻⁴ to 10⁻¹ s, and 10⁻⁴ s is exactly its short edge — the fastest a phosphorescent glow can honestly speak. Hence, a triplet that waits the singlet’s 10⁻⁸ s stretched ten thousand times lands at the quick end of the afterglow band, about a tenth of a thousandth of a second.',
          answer: '10⁻⁸ × 10⁴ = 10⁻⁴ s — the short edge of the 10⁻⁴ to 10⁻¹ s phosphorescence band' },
      ] },
      { level: 'L4', questions: [
        { q: 'A dye molecule absorbs a photon and lands on a high singlet above S₁. Explain, using Kasha’s rule, why the colour it glows does not depend on how rich the absorbed photon was — and say what happens to the extra energy of a richer photon.',
          solution: 'Sol. State the rule first: Kasha’s rule says emission always speaks from the lowest excited singlet S₁, because higher singlets tumble down to S₁ by internal conversion before anything else can happen. Now, apply it to the rich photon: a molecule lifted to S₂ or S₃ does not glow from there; it slides down the small steps to S₁ in a few trillionths of a second. So, follow the energy: the extra energy of the richer photon — the gap between the high landing and S₁ — is shed as heat during the tumble. Hence, the glow colour is fixed by the S₁-to-S₀ gap no matter what lifted the molecule, which is why fluorescent dyes keep one dependable colour under any lamp.',
          answer: 'Kasha’s rule funnels every higher singlet down to S₁ before emission; the extra energy of a richer photon is lost as heat, so the glow colour is set by the S₁ → S₀ gap alone',
          figures: [{ caption: 'the triplet door: the S₁ shelf, the ISC spin-flip step down to T₁, and the slow forbidden squiggle home.', svg: fphys11S(640, 330, 'The triplet door diagram: the S1 first excited singlet shelf drawn as a high horizontal line, an arrow labelled intersystem crossing dropping to the T1 triplet shelf below it, a lazy squiggle arrow from T1 down to the S0 baseline labelled phosphorescence, with the door time 10 to the minus 8 to 10 to the minus 3 seconds and the glow time 10 to the minus 4 to 10 to the minus 1 seconds written beside their arrows', [
            t11s(320, 24, 'the triplet door — patience in three moves', 14, f11S.ink, 'middle', '700'),
            l11s(120, 90, 520, 90, f11S.ink, 2.4),
            t11s(126, 76, 'S₁ — the excited singlet', 12, f11S.ink, 'start', '700'),
            l11s(180, 190, 520, 190, f11S.tealInk, 2.4),
            t11s(186, 176, 'T₁ — the triplet shelf', 12, f11S.tealInk, 'start', '700'),
            l11s(120, 290, 520, 290, f11S.ink, 2.4),
            t11s(126, 276, 'S₀ — the ground floor', 12, f11S.ink, 'start', '700'),
            a11s(300, 94, 300, 186, f11S.tealInk, 2.2),
            t11s(310, 138, 'ISC — the spin-flip door', 11.5, f11S.tealInk, 'start', '700'),
            t11s(310, 154, '10⁻⁸–10⁻³ s', 11, f11S.tealInk, 'start'),
            `<path d="M 420 194 q 9 12 0 24 q -9 12 0 24 q 9 12 0 24 q -9 12 0 24" stroke="${f11S.teal}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
            t11s(436, 246, 'phosphorescence — the slow way home', 11.5, f11S.teal, 'start', '700'),
            t11s(436, 262, '10⁻⁴–10⁻¹ s', 11, f11S.teal, 'start'),
            b11s(40, 302, 560, 0.1, f11S.panel, f11S.panel, 0),
            t11s(320, 322, 'the door opens sideways, the glow leaves slowly — that is the whole triplet story', 11.5, f11S.tealInk, 'middle', '700'),
          ]) }] },
        { q: 'In one full second, how many times could one fluorescent molecule complete its absorb-and-glow cycle at the 10⁻⁸ s canon? How many phosphorescent cycles at 10⁻¹ s fit in the same second? Give both counts and the factor between them.',
          solution: 'Sol. Count the fast cycles first: one second holds 1 ÷ 10⁻⁸ = 10⁸ fluorescent cycles — a hundred million absorb-and-glow repeats. Now, count the slow ones: one second holds 1 ÷ 10⁻¹ = 10 phosphorescent cycles — ten patient repeats. So, take the factor between the counts: 10⁸ ÷ 10 = 10⁷, the same ten-million ratio the decay-count walk gave. Hence, in one second a singlet could glow a hundred million times while a triplet manages ten — the clock’s two countries, counted out loud.',
          answer: '10⁸ fluorescent cycles against 10 phosphorescent cycles in one second — a factor of 10⁷' },
        { q: 'The climb from S₀ to S₁ takes 10⁻¹⁵ s. The fluorescence canon glow speaks at 10⁻⁸ s. By what factor is the climb faster than the glow, and why does the molecule’s atoms-barely-move picture of absorption follow from that factor?',
          solution: 'Sol. Write both clocks: the climb 10⁻¹⁵ s and the glow 10⁻⁸ s. Now, divide the glow’s wait by the climb’s: 10⁻⁸ ÷ 10⁻¹⁵ = 10⁷. So, read the factor in plain words: the electron arrives upstairs ten million times sooner than the glow leaves. Hence, during the climb the atoms have no time to shift — the nucleus is a heavy thing that moves on the glow’s clock, not the electron’s — which is exactly why absorption is drawn as a pure vertical jump on the Jablonski diagram.',
          answer: '10⁻⁸ ÷ 10⁻¹⁵ = 10⁷ — the climb is ten million times faster than the glow, so the atoms stand still while the electron jumps' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Which move on the Jablonski staircase is the fastest of all?',
        options: ['absorption, at about 10⁻¹⁵ s', 'fluorescence, at about 10⁻⁸ s', 'intersystem crossing, at about 10⁻⁸ to 10⁻³ s', 'vibrational relaxation, at about 10⁻¹⁴ to 10⁻¹¹ s', 'phosphorescence, at about 10⁻⁴ to 10⁻¹ s'],
        answer: 0,
        explain: 'The register pins absorption at 10⁻¹⁵ s — a femtosecond, the fastest event in the whole chapter, option A. Option B is the fluorescence canon, ten million times slower. Option C is the spin-flip door, a medium walk. Option D is the settling shiver, quick but still ten to a thousand times slower than the climb. Option E is the slow afterglow, the most patient move of all — the glow stars’ register, not the lift.' },
      { q: 'The canon lifetime of fluorescence — the number the whole register uses — is',
        options: ['10⁻¹⁵ s', '10⁻⁴ s', '10⁻⁸ s', '10⁻¹ s', '10⁻³ s'],
        answer: 2,
        explain: 'The canon is 10⁻⁸ s, ten nanoseconds, option C — the wait a singlet typically takes before breathing out its photon. Option A is the absorption climb, not a glow. Option B sits inside the phosphorescence band, the triplet’s patience. Option D is the slowest edge of the afterglow register. Option E is the top of the ISC window, the door’s timing rather than any glow’s.' },
      { q: 'Why is phosphorescence so much slower than fluorescence?',
        options: ['the triplet sits higher in energy than S₁, so the photon is richer', 'phosphorescence needs two photons to happen', 'the triplet has no energy to give away', 'the glow must travel through the plastic of the glow star', 'the T₁ → S₀ jump is spin-forbidden, so the molecule must wait for a rare door — 10⁻⁴ to 10⁻¹ s'],
        answer: 4,
        explain: 'The honest reason is option E: the triplet’s return to the singlet ground state flips a spin back, and spin-forbidden transitions are wildly unlikely — the molecule waits 10⁻⁴ to 10⁻¹ s for the rare door. Option A invents a higher landing; T₁ actually sits below S₁. Option B invents a two-photon law that belongs to no register here. Option C is backwards — the triplet carries plenty of energy, it simply cannot spend it quickly. Option D blames the toy’s plastic, but the patience lives in the molecule, not the material around it.' },
      { q: 'Kasha’s rule says that a molecule glowing from a high singlet will',
        options: ['emit a richer photon than the one it absorbed', 'glow in a colour that depends on the lamp used', 'never glow at all from a high singlet', 'first tumble down to S₁ by internal conversion, then glow from there', 'store the extra energy permanently as heat'],
        answer: 4,
        explain: 'Kasha’s rule is option D: higher singlets relax by internal conversion to S₁ within trillionths of a second, and every photon is emitted from that lowest excited singlet — the extra energy is shed as heat on the way down. Option A denies the rule outright. Option B contradicts the rule’s best-known consequence: the glow colour is fixed by the S₁ → S₀ gap whatever the lamp. Option C overstates the case — the molecule does glow, just never from the high landing. Option E says permanently, but the heat is simply lost to the surroundings, not stored.' },
      { q: 'In one phosphorescence lifetime (10⁻¹ s), how many fluorescent lifetimes (10⁻⁸ s) fit?',
        options: ['about one hundred', 'about one thousand', 'about ten thousand', 'about ten million', 'about one hundred billion'],
        answer: 3,
        explain: 'Divide the waits: 10⁻¹ ÷ 10⁻⁸ = 10⁷, ten million, option D — the decay-count walk of this lesson. Option A and option B underestimate the ratio by four and three powers of ten. Option C lands on the triplet-to-singlet lifetime ratio 10⁴, a different pinned number — that one compares the two states, not the two full lifetimes. Option E overshoots into the absorption-scale ratios; ten million is the honest count.' },
    ] },
  ],
}
