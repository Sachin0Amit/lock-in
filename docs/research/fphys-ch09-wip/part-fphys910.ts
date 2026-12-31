import type { Lesson } from '../../../src/data/library/types'

// Seat 9.10 · 'Maxwell's Distribution of Speeds' · helper family 9J
// (f9J / g9J / fphys9J / *9j) — names disjoint from every sibling seat's family (9.1 owns *9a,
//   9.2 owns *9b, 9.3 owns *9c, 9.4 owns *9d, 9.5 owns *9e, 9.6 owns *9f, 9.7 owns *9g, 9.8 owns
//   *9h, 9.9 owns *9i), per the chapter contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.

export const f9J = { ink: '#1e3a8a', blue: '#2563eb', sky: '#0ea5e9', skyInk: '#0369a1', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', amberInk: '#b45309', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#dbeafe', panel2: '#e0f2fe', sep: '#93c5fd', faint: '#bfdbfe', ice: '#cffafe', white: '#ffffff', paper: '#fffdf5' }
export const g9J = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9J = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9j = (x: number, y: number, s: string, size = 13, color = f9J.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9J}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9j = (x1: number, y1: number, x2: number, y2: number, color = f9J.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9j = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9j = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const d9j = (cx: number, cy: number, fill = f9J.orange, r = 4.5): string => c9j(cx, cy, r, fill)
export const a9j = (x1: number, y1: number, x2: number, y2: number, color = f9J.ink, w = 1.8, dash = ''): string =>
  l9j(x1, y1, x2, y2, color, w, dash) + c9j(x2, y2, 3.5, color)

/* Local curve builders — the true Maxwell–Boltzmann shape g(s) = s²·exp(1 − s²), peak 1 at s = 1,
 * drawn as polyline/polygon in pixel space (s = (x − x0)/(xpk − x0), clamped). Not exported. */
const gS = (s: number): number => s * s * Math.exp(1 - s * s)
const bell9j = (x0: number, ybase: number, xpk: number, ypk: number, xA: number, xB: number, color: string, w = 3): string => {
  const amp = ybase - ypk
  const sc = xpk - x0
  const N = 48
  const pts: string[] = []
  for (let i = 0; i <= N; i++) {
    const x = xA + ((xB - xA) * i) / N
    const s = Math.min(3.6, Math.max(0, (x - x0) / sc))
    pts.push(`${x.toFixed(1)},${(ybase - amp * gS(s)).toFixed(1)}`)
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
}
const bellArea9j = (x0: number, ybase: number, xpk: number, ypk: number, xA: number, xB: number, fill: string, op = 0.16): string => {
  const amp = ybase - ypk
  const sc = xpk - x0
  const N = 48
  const pts: string[] = []
  for (let i = 0; i <= N; i++) {
    const x = xA + ((xB - xA) * i) / N
    const s = Math.min(3.6, Math.max(0, (x - x0) / sc))
    pts.push(`${x.toFixed(1)},${(ybase - amp * gS(s)).toFixed(1)}`)
  }
  return `<polygon points="${pts.join(' ')} ${xB.toFixed(1)},${ybase} ${xA.toFixed(1)},${ybase}" fill="${fill}" opacity="${op}"/>`
}
const strip9j = (x0: number, ybase: number, xpk: number, ypk: number, xa: number, xb: number, fill: string): string => {
  const amp = ybase - ypk
  const sc = xpk - x0
  const yTop = Math.max(...[0, 0.25, 0.5, 0.75, 1].map((f) => ybase - amp * gS(Math.min(3.6, Math.max(0, (xa + (xb - xa) * f - x0) / sc)))))
  return `<rect x="${xa}" y="${yTop.toFixed(1)}" width="${(xb - xa).toFixed(1)}" height="${(ybase - yTop).toFixed(1)}" fill="${fill}" stroke="${f9J.sep}" stroke-width="1"/>`
}

/* Figure 1 geometry — the bell anatomy: the true asymmetric bell on axes (rise from zero, peak at
 * uₘₚ, long high-speed tail with a shaded strip), dashed mark lines at uₘₚ / uₐᵥ / uᵣₘₛ, a top-right
 * legend box naming the three marks in the ratio 1 : 1.128 : 1.224, and a two-line area footer. */

/* Figure 2 geometry — the two-temperature mirror: the 300 K bell (tall, narrow, left) against the
 * 600 K bell (lower, broader, right) on one shared axis, a dashed ladder showing the peak falling
 * as it slides right, below-axis peak labels, an area-equal note top-right and a √2 footer. */

/* Figure 3 geometry — the area strips: the bell sliced into ten vertical strips, dashed separators
 * cutting it into 'slow few / crowded middle / long fast tail', arrows dropping to a re-sorted
 * census bar of three bins, and a footer on the whole area equalling 1, conserved. */

/* Figure 4 geometry — the two-mass mirror: heavy gas bell lower-left (left, taller peak) against a
 * light gas bell higher-right (right, lower peak) at the same temperature, dashed peak marks with
 * below-axis labels, an area-equal note and a footer on the √2 rule running in reverse. */

/* Solution figure S1 geometry — the ordering zoom: a small main bell with three lettered dots near
 * its shoulder, a leader line to a magnified zoom box where the marks spread wide, a mapping band
 * and a footer on the fixed order 1 : 1.128 : 1.224. */

/* Solution figure S2 geometry — the 300 K → 600 K walk for oxygen: two bells on a m s⁻¹ axis with
 * dashed uₘₚ marks and labelled uᵣₘₛ dots at 483.5 and 683.9, temperature swatches and a ×1.4142
 * footer. */

export const lessonFphys910: Lesson = {
  id: 'pchem-maxwell-speeds',
  number: '9.10',
  title: 'Maxwell\u2019s Distribution of Speeds',
  concepts: [
    'the Maxwell\u2013Boltzmann distribution: a gas\u2019s speed census — how the count of molecules spreads across speeds',
    'the bell shape: rises from zero, peaks at the most probable speed, and grows a long high-speed tail',
    'the three marks u\u2098\u209a : u\u2090\u1d65 : u\u1d63\u2098\u209b = 1 : 1.128 : 1.224 — rms leads, average follows, peak trails',
    'area under the bell = 1: the census is conserved — heating redistributes molecules, never loses them',
    'higher temperature: peak slides right, the bell broadens and flattens; heavier molecules: bell lower-left',
    'the tail\u2019s door: evaporation\u2019s escapers, reaction rates and diffusion all lean on the few fastest',
    'history: Maxwell derived the speed census in 1860; Boltzmann framed the energy law beneath it',
  ],
  objectives: [
    'Sketch the Maxwell\u2013Boltzmann bell from memory and label its rise from zero, its peak, its long tail and its conserved unit area.',
    'Place the three marks — most probable, average and rms speed — in the fixed order 1 : 1.128 : 1.224 and explain why each sits where it does.',
    'Predict how the bell moves and reshapes when the kelvin temperature rises (peak right, broader, flatter, area 1) or the molecules are made heavier (lower-left).',
    'Use the tail to explain evaporation\u2019s escapers, the steep climb of reaction rates past the chemistry door, and diffusion.',
    'Tell the story of Maxwell\u2019s 1860 derivation and Boltzmann\u2019s energy law, and connect the bell to the speed formulas of lesson 9.4.',
  ],
  prerequisites: ['pchem-kinetic-molecular-speeds'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Picture sports day at your school. The whistle blows for the hundred-metre race. Twelve runners sprint down their lanes. Do they cross the line together? Never. One runner flies ahead. A few trail behind, laughing. The rest crowd the middle seconds. Now look at the finish-time list on the notice board. It is not one time. It is a spread. A gas is a sports day with more runners than you could ever count. Every molecule of it runs, collides, turns and runs again, billions of times a second. And every gas keeps a list of speeds — never one speed, always a spread. This lesson is about that list. Chemists call it the Maxwell\u2013Boltzmann distribution — the gas\u2019s speed census. The name is long. The idea is just the finish-time board. Your speeds lesson (9.4) handed you three famous speeds for a gas. Here you meet the whole crowd those three numbers summarise. You will see why the census draws a bell, why the bell keeps its area, and how heat and mass move it. You will meet the tail — the few fast runners — and learn why evaporation, reaction rates and diffusion all lean on them. The photograph below shows a human crowd spilling across a plaza. Some people dawdle. Most stroll at mid-pace. A few hurry far ahead. Read that crowd as your first bell.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-10-crowd.webp', alt: 'a wide plaza crowded with people moving at many different paces, a few standing nearly still at the edges, a dense crowd strolling through the middle, and a few fast walkers streaming far ahead — a human picture of a speed distribution', caption: 'the crowd is the bell — a few slow, a crowded middle, a few fast, and every person counted once' },
    { kind: 'para', text: 'Here is the road ahead. First, the bell idea: how a gas\u2019s speed census takes shape and why it looks like a hill. Second, the three marks: most probable, average and rms speed, seated on one curve in a fixed order. Third, the conserved area: why the space under the bell equals one whole census, no matter what. Fourth, heat: how warming slides the peak right and flattens the hill. Fifth, mass: how heavier molecules pull the bell lower-left. Sixth, the tail\u2019s door: evaporation, reaction rates and diffusion, all run by the few fastest. Seventh, the history: Maxwell\u2019s brilliant 1860 guess made rigorous, and Boltzmann\u2019s energy law beneath it. After the tour you will find the formal definitions boxed, a shelf of terms, a temperature census table and four pictures that pin the story. Then come worked exercises and a final quiz. Keep the sports-day board in your head the whole way. Every section pays it back.' },
    { kind: 'heading', text: 'The Bell of Speeds' },
    { kind: 'para', text: 'Start with a sealed jar of plain air on your desk. Inside it, molecules swarm. They collide about a billion times per second, each collision swapping speeds around like cards in a shuffle. One instant a molecule races; the next it strolls. Watch any single molecule and you see pure chaos. But step back and count, and something calm appears. At every instant, the share of molecules moving at each speed settles into the same steady pattern. The individual runners change places constantly. The pattern itself does not budge. That steady pattern is the star of this lesson. Chemists call it a DISTRIBUTION — the word for how a count spreads itself across a set of values. The gas distributes its molecules over speeds. Your census board lists how many molecules sit near each speed.' },
    { kind: 'para', text: 'Now draw the census. Put speed along the bottom axis. Put the count of molecules up the side. Near speed zero the census reads zero — no molecule stands perfectly still, because a molecule at rest would be a sitting target for the very next nudge. Rising from that zero, the count climbs steeply. It climbs to a rounded summit, then slides down a long, gentle slope toward high speeds. The slope runs out flat, hugging the axis, but it never quite touches zero — some molecule, somewhere, is always extremely fast. The curve you have just pictured is the DISTRIBUTION CURVE. It looks like a bell, so everyone simply calls it the BELL. Remember its three regions: a steep left wall, a rounded peak, a long right slope. Almost every question in this lesson is a question about one of those three regions.' },
    { kind: 'para', text: 'Why a bell, and not some other shape? Think about the shuffle. Each collision deals out speed the way cards deal out hands. Most deals land middling — a middling hand is easy to get, because many combinations make one. Extreme deals are rare — an all-aces hand needs a freak alignment, and so does a speed near zero or a speed far above the crowd. So the middle of the census crowds full, and both extremes thin out. The summit of the bell sits on the MOST PROBABLE SPEED — the speed owned by the largest share of molecules at that instant. Chemists give it the symbol $u_{\\text{mp}}$, said out loud as u-m-p. Under the peak, more molecules live than under any other slice of the same width. That single sentence is the anchor for everything that follows.' },
    { kind: 'heading', text: 'Three Marks on One Bell' },
    { kind: 'para', text: 'One number cannot carry a whole spread, so chemists mark three speeds on the same bell. Mark one: the most probable speed, $u_{\\text{mp}}$ — the peak itself, the speed under the summit. Mark two: the AVERAGE SPEED, $u_{\\text{av}}$ — add up every molecule\u2019s speed and divide by the count; the plain everyday mean. Mark three: the ROOT-MEAN-SQUARE SPEED, $u_{\\text{rms}}$ — square every speed first, average those squares, then take the square root at the end. Root-mean-square sounds fearsome, but your speeds lesson already put it to work: $u_{\\text{rms}} = \\sqrt{3RT/M}$, with $u_{\\text{av}} = \\sqrt{8RT/(\\pi M)}$ and $u_{\\text{mp}} = \\sqrt{2RT/M}$ beside it. Three formulas, three marks — and each mark lands on a different spot of the same bell.' },
    { kind: 'para', text: 'Where does each mark land? The three formulas fix a ratio that never changes as long as the gas is ideal: $u_{\\text{mp}} : u_{\\text{av}} : u_{\\text{rms}} = 1 : 1.128 : 1.224$. Read it slowly. The most probable speed is the shortest of the three. The average speed runs about thirteen per cent further out. The rms speed runs about twenty-two per cent further out, and it is always the longest. So on the graph the marks march outward in a fixed order: peak first, average next, rms last. Chemists compress that order into one line — rms > av > mp — and examiners quote it constantly. Why does the rms lead? Squaring before averaging gives the fast runners extra weight, because a big number squared swells much more than a small one. The tail\u2019s few sprinters tug the rms mark furthest right.' },
    { kind: 'para', text: 'Notice how close the three marks really sit: within twenty-two per cent of one another, all on the bell\u2019s right shoulder. On a drawing they bunch together — which is exactly why the anatomy figure in the gallery below zooms in and pins all three with dashed lines. Do not let the bunching fool you into thinking the marks are interchangeable. Each answers a different question. The peak answers: which speed is most common? The average answers: how far does a molecule travel in a given time, on mean? The rms answers: how much kinetic energy does the gas carry, on mean — because energy grows with the square of speed, the rms is the speed tied to temperature itself. Three marks, three questions, one bell. Keep the trio straight and half of this lesson is already yours.' },
    { kind: 'heading', text: 'The Conserved Area' },
    { kind: 'para', text: 'Now ask the question the picture begs: what does the space under the curve mean? Slice the bell into thin vertical strips. Each strip spans a narrow band of speeds. The strip\u2019s area counts the molecules whose speeds fall in that band. Wide strip, wide band. Tall strip, many molecules. So area is not decoration — area is census. Every molecule contributes to exactly one strip. Add up all the strips and you have counted every molecule in the gas. Chemists normalise the drawing so that the whole area equals exactly 1. Area 1 means: the whole census, everyone accounted for, nobody missed and nobody counted twice.' },
    { kind: 'para', text: 'That little number — area equals 1 — is a promise with big consequences. Heat the gas, and the bell reshapes: the summit slides right and dips down. Freeze the gas, and the bell huddles left and sharpens. In both cases the area stays exactly 1, because warming and cooling merely shuffle molecules between speeds. They never create molecules out of energy, and they never delete one. The census is CONSERVED — kept whole through every change. Whenever a picture in this lesson seems to have lost height, look for the height\u2019s new address: it will be hiding in extra width.' },
    { kind: 'para', text: 'Here is a homely way to hold the idea. Picture the census as a jug of water. You can pour the water into a tall narrow glass or a wide shallow dish. The shape changes completely. The volume does not. The bell is the same water in different glasses. The strips figure in the gallery below makes it literal: the same bell, cut into strips, re-sorted into three bins — a thin slow band, a crowded middle, a long fast tail. The bins look nothing like the hill. Their total still comes to exactly 1. Say it once more, because exams love it: heating redistributes the census; it never shrinks it.' },
    { kind: 'heading', text: 'Heat Broadens the Bell' },
    { kind: 'para', text: 'Warm the gas and watch the marks. Every speed mark grows with the square root of the kelvin temperature — that is what the three formulas of lesson 9.4 say. Double the kelvin temperature and every mark is multiplied by the square root of 2, which is 1.4142. The peak slides right by that factor. So does the average mark, and so does the rms mark. Nothing about the ratio 1 : 1.128 : 1.224 changes; the whole constellation of marks simply marches right along the speed axis. Hotter means faster, and the bell says so in one picture.' },
    { kind: 'para', text: 'But a picture has two directions, and the second one delivers the surprise. If the peak moves right and the area must stay 1, the summit cannot keep its height. The bell widens, so it must flatten. The hot gas\u2019s bell is a broad, low hill; the cold gas\u2019s bell is a tall, narrow spike. Same census, two glasses — the water poured wider sits lower. The two-temperature mirror in the gallery below draws both bells on one axis so you can see the trade at a glance: the 600 K hill is lower and wider than the 300 K hill, yet both fence off exactly the same area.' },
    { kind: 'para', text: 'The flattening has a flip side worth circling in your notes: heat fattens the tail. As the whole bell spreads right, the share of molecules out on the far slope grows steeply — far faster than the modest creep of the average speed. A hot gas holds many more genuinely fast molecules than a warm one, even though its typical speed has barely moved. That single fact runs half of chemistry: faster evaporation from hot liquids, faster reactions in hot mixtures, faster spreading of hot perfumes through a room. Keep it in your pocket for the tail\u2019s door, two sections from now.' },
    { kind: 'heading', text: 'Mass Shifts the Bell' },
    { kind: 'para', text: 'Hold the temperature fixed and swap the gas for a heavier one. The formulas go to work again: every mark carries the molar mass $M$ under its square root, so heavier means slower. Double the mass and every mark shrinks by the square root of 2 — the heat rule running in reverse. The heavy gas\u2019s bell sits lower-left: lower speeds, further left on the axis. The light gas\u2019s bell sits further right. Nothing about the temperature changed; only the runners\u2019 build did. Heavy runners amble, light runners fly, at one and the same track temperature.' },
    { kind: 'para', text: 'And the peak height answers the mass shift too. The heavy gas packs its whole census into a narrower band of speeds — a narrower glass — so its bell stands taller at the peak. The light gas spreads its census over a wide range — a wider glass — so its peak squats lower. The two-mass mirror in the gallery shows the pair: the heavy bell hugs the left and stands tall; the light bell reaches right and crouches. Both enclose area 1, always. Mass moves the bell sideways and trades height for narrowness, exactly as heat does — but in the opposite direction.' },
    { kind: 'para', text: 'This is why the lightest gases behave so strangely in daily life. Hydrogen and helium molecules are featherweights, so at room temperature their bells sit far to the right of oxygen\u2019s and nitrogen\u2019s — their typical runners are much faster. Fast runners explore. They wander further between collisions, they leak through tiny cracks faster, they escape a planet\u2019s gravity more easily. Earth holds its nitrogen and oxygen comfortably, but it has long since lost most of its primordial hydrogen to space. One bell rule — mass pulls the census lower-left — explains a planet\u2019s lost air, a balloon\u2019s slow deflation, and why a whiff of perfume crosses a room long before its heavier neighbours do.' },
    { kind: 'heading', text: 'The Tail\u2019s Door' },
    { kind: 'para', text: 'Now walk to the bell\u2019s far right edge — the TAIL, the long thin slope of unusually fast molecules. How thin is it? At the scale of three times the most probable speed, the tail\u2019s exponential factor is about e to the minus 4.5, and e to the minus 4.5 is 0.0111 — roughly 1.11 per cent at that scale. Call it one runner in about ninety, out at that mark. Thin, but mighty. Everything dramatic a gas does — the chemistry as well as the physics — is contracted out to that thin crowd. The middle of the bell does the counting. The tail does the doing.' },
    { kind: 'para', text: 'Watch the tail run evaporation first. A molecule leaves a liquid\u2019s surface only if its speed carries enough energy to break the grip of its neighbours — call that grip the door. The vast middle of the census runs at the door and bounces back. Only tail members clear it. Every molecule that escapes a puddle, a wet shirt or a cup of tea came from the tail\u2019s escapers. And each departure steals one of the fastest runners the liquid owns, so the census left behind shifts left and the liquid cools — the everyday miracle of evaporative cooling, from sweating skin to panting dogs, is the tail being picked over.' },
    { kind: 'para', text: 'The same door governs chemistry. Most reactions need a collision energetic enough to cross an energy line — chemists call the line the activation hurdle, and you can picture it as the chemistry door. The molecules able to force that door are tail members, and the tail is steep: a small rise in temperature shifts the whole bell right only a little, yet the share of molecules past the door multiplies many times over. That is why a modest warm-up can make a reaction race. And diffusion — the slow spreading of one gas through another, perfume through still air — rides the speed spread too: the fastest carriers wander furthest and mix the room first. Evaporation, reaction rates, diffusion. One thin tail, three enormous consequences.' },
    { kind: 'heading', text: 'How the Bell Was Found' },
    { kind: 'para', text: 'Close the tour with the people behind the curve. In 1860, James Clerk Maxwell — a Scottish physicist with a taste for seeing mathematics inside everyday chaos — asked a question nobody could yet answer: can you compute the spread of speeds in a gas without tracking a single molecule? He reasoned from chance and collision alone, the way you might reason about dice without rolling them, and out of the argument came the bell. He derived the census shape on paper before any instrument could see it. ELI5: Maxwell found the finish-time board\u2019s shape without ever watching a race. The distribution still carries his name proudly.' },
    { kind: 'para', text: 'One piece was missing, and Ludwig Boltzmann supplied it. Boltzmann showed the deeper law underneath: the share of molecules holding any given energy falls off exponentially — high-energy members are always rare, by a fixed ratio per step of energy. That exponential falloff is the BOLTZMANN ENERGY LAW, and you have already met its signature: the tail factor e to the minus something is Boltzmann\u2019s handwriting. Maxwell built the bell; Boltzmann explained why the right slope must fall the way it falls. Chemistry honours both by naming the whole census the Maxwell\u2013Boltzmann distribution.' },
    { kind: 'para', text: 'Their bell turned out to be one of science\u2019s great quiet workhorses. It sets how fast engines burn fuel, how refrigerators move heat, how medicines spread through tissue, how planets keep or lose their atmospheres. Every one of those is the same three-line story you now own: a conserved census, marks in a fixed ratio, a thin tail holding the door. Two people, one curve, and a century and a half of payoff. Not bad for a question about invisible runners.' },
    { kind: 'heading', text: 'The Formal Definitions' },
    { kind: 'para', text: 'The tour is complete. Now let the formal definitions arrive — the boxed kind your syllabus quotes. Three belong in boxes: the distribution itself, the three characteristic speeds, and the tail that runs the gas\u2019s important business. Each box carries its five-year-old translation right after the formal sentence. Read the formal words first, then the small ones.' },
    { kind: 'callout', tone: 'definition', title: 'Maxwell\u2013Boltzmann distribution of speeds', text: 'The Maxwell\u2013Boltzmann distribution of molecular speeds is the rule that states what fraction of the molecules of a gas possess each speed at a given temperature. Plotted against speed $u$, it gives the distribution curve: zero at $u = 0$, a steep rise to a peak at the most probable speed, and a long high-speed tail that approaches the axis without touching it. The total area under the curve equals 1 — the whole census of molecules, each counted exactly once — so the area between two speeds gives the fraction of molecules whose speeds lie in that interval. In five-year-old words: it is the finish-time board of the gas\u2019s endless sports day. A few runners dawdle, most crowd the middle, a few sprint far ahead — and every runner is listed exactly once.' },
    { kind: 'callout', tone: 'definition', title: 'The three characteristic speeds', text: 'Three speeds summarise the distribution, in a fixed order that never changes for an ideal gas: the most probable speed $u_{\\text{mp}} = \\sqrt{2RT/M}$, at the curve\u2019s peak; the average speed $u_{\\text{av}} = \\sqrt{8RT/(\\pi M)}$, the plain mean of all the speeds; and the root-mean-square speed $u_{\\text{rms}} = \\sqrt{3RT/M}$, built by squaring the speeds, averaging the squares and taking the square root. Their ratio is fixed: $u_{\\text{mp}} : u_{\\text{av}} : u_{\\text{rms}} = 1 : 1.128 : 1.224$ — in words, rms > av > mp. Every mark grows as the square root of the kelvin temperature and shrinks as the square root of the molar mass. In five-year-old words: three ways to summarise the class\u2019s sprint times — the most common time, the ordinary average, and the strict version that gives the fast kids extra credit.' },
    { kind: 'callout', tone: 'definition', title: 'The high-speed tail', text: 'The high-speed tail is the thin right-hand end of the distribution curve — the small fraction of molecules moving far faster than the typical speed. The tail is exponentially scarce: at the scale of three times the most probable speed, its factor is about e to the minus 4.5, roughly 1.11 per cent at that scale. Because only tail members carry the energy to cross high thresholds, the tail supplies the escapers in evaporation, the molecules that clear the activation hurdle in reactions, and the fastest carriers in diffusion. In five-year-old words: the tail is the tiny group of super-fast kids. They are almost never the majority — but they are the only ones strong enough to open the heavy door, so whatever needs the door opened waits for them.' },
    { kind: 'terms', items: [
      { term: 'Maxwell\u2013Boltzmann distribution', def: 'the rule giving the fraction of a gas\u2019s molecules at each speed at a given temperature — the speed census drawn as a bell.' },
      { term: 'distribution', def: 'how a count spreads across values: here, how many molecules move at each speed.' },
      { term: 'distribution curve (the bell)', def: 'the graph of the census: zero at speed zero, a peak at the most probable speed, a long high-speed tail, total area 1.' },
      { term: 'most probable speed, uₘₚ', def: 'the speed under the bell\u2019s peak, owned by the largest share of molecules; $u_{\\text{mp}} = \\sqrt{2RT/M}$.' },
      { term: 'average speed, u\u2090\u1d65', def: 'the plain mean of all molecular speeds; sits just right of the peak — $u_{\\text{av}} = \\sqrt{8RT/(\\pi M)}$.' },
      { term: 'root-mean-square speed, u\u1d63\u2098\u209b', def: 'square, average, then square-root; the energy-bearing speed tied to temperature — $u_{\\text{rms}} = \\sqrt{3RT/M}$; always the rightmost mark.' },
      { term: 'the fixed ratio', def: 'uₘₚ : uₐᵥ : uᵣₘₛ = 1 : 1.128 : 1.224 at every temperature for an ideal gas — peak, then average, then rms.' },
      { term: 'conserved census (area = 1)', def: 'the whole area under the bell equals 1; heating reshapes the bell but never loses or invents a molecule.' },
      { term: 'broadening', def: 'what warming does: the bell widens and flattens while its peak slides right — height traded for width, area kept.' },
      { term: 'mass shift', def: 'what heavier molecules do: every mark shrinks by the √2 rule in reverse, so the bell sits lower-left with a taller peak.' },
      { term: 'high-speed tail', def: 'the thin far-right slope of unusually fast molecules — about 1.11 per cent of the census at the 3 × uₘₚ scale.' },
      { term: 'escapers', def: 'the tail molecules fast enough to break free of a liquid\u2019s surface; evaporation is the tail being picked, and the liquid cools as it loses them.' },
      { term: 'the chemistry door (activation hurdle)', def: 'the energy line a collision must clear for reaction; only tail members force it, which is why small warm-ups speed reactions steeply.' },
      { term: 'diffusion', def: 'the spreading of one gas through another; the speed spread sets the pace, and the fastest carriers lead the mixing.' },
      { term: 'Boltzmann energy law', def: 'the exponential rule beneath the bell: the share of molecules holding high energy falls off by a fixed ratio per energy step.' },
    ] },
    { kind: 'table', caption: 'the temperature census for oxygen: each doubling of the kelvin temperature multiplies every mark by √2 = 1.4142, widening and flattening the bell — values rounded to 0.1 m s⁻¹', head: ['temperature', 'uₘₚ (m s⁻¹)', 'uₐᵥ (m s⁻¹)', 'uᵣₘₛ (m s⁻¹)', 'what the bell does'], rows: [
      ['150 K', '279.2', '315.0', '341.9', 'tall, narrow, hugging the left'],
      ['300 K (room temperature)', '394.8', '445.5', '483.5', 'the reference bell of lesson 9.4'],
      ['600 K', '558.4', '630.0', '683.9', 'peak slid right — lower and wider'],
      ['1200 K', '789.7', '891.0', '967.1', 'broad and flat, spread far right'],
    ] },
    { kind: 'heading', text: 'Four Pictures That Pin the Bell' },
    { kind: 'para', text: 'Words done. Now four pictures, one per big idea, in the order you learned them. Read each caption, then read the drawing, then return to the section that names it. Pictures are not decoration here; they are the census drawn to the scale of understanding.' },
    { kind: 'para', text: 'First, the anatomy. The anatomy figure below draws one bell with its full cast: the steep rise from zero, the peak seated on the most probable speed, the two shoulder marks for average and rms speed, the shaded tail strip, and the legend carrying the ratio 1 : 1.128 : 1.224. Match each dashed mark line to the sentences you read in the three-marks section. When an exam says \u2018mark the three speeds on the curve\u2019, this is the picture to rebuild from memory.' },
    { kind: 'figure', caption: 'the bell\u2019s anatomy: rise from zero, peak at the most probable speed, the average and rms marks on the right shoulder, the long tail, and the fixed ratio 1 : 1.128 : 1.224', svg: fphys9J(680, 420, 'The anatomy of the Maxwell-Boltzmann bell: axes with count of molecules against speed, the curve rising from zero to a peak at the most probable speed, dashed mark lines on the right shoulder for the average and rms speeds, a shaded high-speed tail strip with an arrow label, a legend box giving the three marks in the ratio 1 to 1.128 to 1.224, and a footer saying the area under the whole bell equals one with the marks marching peak, average, rms', [
      t9j(340, 24, 'the bell of speeds — one gas, every speed, counted', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'rises from zero, peaks at uₘₚ, long high-speed tail', 11, f9J.skyInk),
      l9j(60, 330, 640, 330, f9J.ink, 2.2),
      l9j(60, 330, 60, 70, f9J.ink, 2.2),
      t9j(66, 84, 'rises from zero —', 10.5, f9J.skyInk, 'start'),
      t9j(66, 102, 'no molecule stands still', 10.5, f9J.skyInk, 'start'),
      bellArea9j(60, 330, 260, 110, 460, 640, f9J.amber, 0.18),
      bell9j(60, 330, 260, 110, 60, 640, f9J.blue, 3),
      a9j(540, 252, 540, 316, f9J.amberInk, 1.6, '4 3'),
      t9j(540, 244, 'the tail — few but fast', 10.5, f9J.amberInk),
      l9j(260, 110, 260, 330, f9J.teal, 1.6, '5 4'),
      l9j(286, 117, 286, 330, f9J.sky, 1.6, '5 4'),
      l9j(305, 130, 305, 330, f9J.orange, 1.6, '5 4'),
      d9j(260, 110, f9J.teal, 4),
      d9j(286, 117, f9J.sky, 4),
      d9j(305, 130, f9J.orange, 4),
      t9j(260, 346, 'uₘₚ', 10.5, f9J.tealInk),
      t9j(636, 346, 'speed u →', 10.5, f9J.ink, 'end'),
      b9j(424, 62, 210, 100, f9J.panel2, f9J.sky, 6),
      t9j(529, 82, 'the three marks', 12, f9J.ink, 'middle', '700'),
      c9j(440, 100, 4, f9J.teal),
      t9j(452, 104, 'uₘₚ · most probable — the peak', 10.5, f9J.ink, 'start'),
      c9j(440, 120, 4, f9J.sky),
      t9j(452, 124, 'uₐᵥ · average — 1.128 × uₘₚ', 10.5, f9J.ink, 'start'),
      c9j(440, 140, 4, f9J.orange),
      t9j(452, 144, 'uᵣₘₛ · rms — 1.224 × uₘₚ', 10.5, f9J.ink, 'start'),
      b9j(40, 368, 600, 44, f9J.panel, f9J.sky, 6),
      t9j(340, 386, 'area under the whole bell = 1 — every molecule counted exactly once', 11, f9J.ink),
      t9j(340, 402, 'the marks march outward in a fixed order: peak, then average, then rms', 10.5, f9J.skyInk),
    ]) },
    { kind: 'para', text: 'Second, the heat mirror. The two-temperature figure below stands the 300 K bell beside the 600 K bell on one shared axis. Follow the dashed ladder: the hot peak has slid right and stepped down, exactly as the conserved-area rule demands. Check the labels — every mark of the hot bell is 1.4142 times its cold counterpart, and the footer says where the lost height went.' },
    { kind: 'figure', caption: 'the two-temperature mirror: the 300 K bell tall and narrow against the 600 K bell lower and broader — same census, same area, marks slid right by the √2 rule', svg: fphys9J(680, 420, 'The two-temperature mirror for one gas: the 300 K bell drawn tall and narrow with its peak mark on the left, the 600 K bell drawn lower and broader with its peak slid right, a dashed ladder from the cold peak down to the hot peak labelled peak falls, below-axis labels for the 300 K and 600 K peaks, a note that both bells enclose the same area of one, and a footer on the same gas and same area with every speed mark growing by the square root of two when the kelvin temperature doubles', [
      t9j(340, 24, 'two temperatures, one census', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'heat pushes the peak right and flattens the bell — the area never changes', 11, f9J.skyInk),
      l9j(60, 320, 640, 320, f9J.ink, 2.2),
      l9j(60, 320, 60, 70, f9J.ink, 2.2),
      t9j(68, 64, 'count ↑', 10.5, f9J.ink, 'start'),
      bell9j(60, 320, 230, 120, 60, 640, f9J.blue, 3),
      bell9j(60, 320, 300, 179, 60, 640, f9J.orange, 3),
      t9j(70, 84, '300 K — tall and narrow', 11, f9J.skyInk, 'start'),
      t9j(450, 108, '600 K — lower and broader', 11, f9J.orange, 'start'),
      l9j(230, 120, 230, 320, f9J.blue, 1.6, '5 4'),
      l9j(300, 179, 300, 320, f9J.orange, 1.6, '5 4'),
      d9j(230, 120, f9J.blue, 4),
      d9j(300, 179, f9J.orange, 4),
      l9j(234, 120, 296, 120, f9J.ink, 1.4, '4 3'),
      a9j(300, 124, 300, 170, f9J.ink, 1.6),
      t9j(312, 146, 'peak falls', 10.5, f9J.ink, 'start'),
      t9j(230, 338, '300 K peak', 10.5, f9J.skyInk),
      t9j(300, 338, '600 K peak', 10.5, f9J.orange),
      t9j(636, 338, 'speed u →', 10.5, f9J.ink, 'end'),
      t9j(556, 140, 'both bells enclose', 10.5, f9J.ink),
      t9j(556, 158, 'the same area — 1', 10.5, f9J.ink),
      b9j(40, 366, 600, 42, f9J.panel, f9J.sky, 6),
      t9j(340, 384, 'same gas, same area = 1 — heating only spreads the census over more speeds', 11, f9J.ink),
      t9j(340, 400, 'double the kelvin temperature and every speed mark grows × 1.4142 (√2)', 10.5, f9J.skyInk),
    ]) },
    { kind: 'para', text: 'Third, the strips. The area-strips figure below cuts one bell into ten equal-width strips and then re-sorts them into three bins under the axis: a thin slow band, the crowded middle, and the long fast tail. The bins do not look like the hill at all — and that is the whole lesson of the conserved area. Count the bins and you count the census, exactly 1, no matter how you re-sort it.' },
    { kind: 'figure', caption: 'the conserved area as strips: the bell sliced into equal-width strips and re-sorted into the slow few, the crowded middle and the long fast tail — all bins together equal 1', svg: fphys9J(680, 400, 'The conserved-area strips figure: a bell curve sliced by ten vertical strips of equal width, dashed separator lines cutting it into three labelled regions called the slow few, the crowded middle and the long fast tail, three arrows dropping from the regions to a re-sorted census bar of three matching bins, and a footer stating that all the strips together hold the whole census with area equal to one and nothing lost when heating moves molecules between strips', [
      t9j(340, 24, 'the census, sliced and re-sorted', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'same strips, any arrangement — the total never budges from 1', 11, f9J.skyInk),
      strip9j(60, 240, 280, 100, 60, 118, f9J.panel),
      strip9j(60, 240, 280, 100, 118, 176, f9J.ice),
      strip9j(60, 240, 280, 100, 176, 234, f9J.panel),
      strip9j(60, 240, 280, 100, 234, 292, f9J.ice),
      strip9j(60, 240, 280, 100, 292, 350, f9J.panel),
      strip9j(60, 240, 280, 100, 350, 408, f9J.ice),
      strip9j(60, 240, 280, 100, 408, 466, f9J.panel),
      strip9j(60, 240, 280, 100, 466, 524, f9J.ice),
      strip9j(60, 240, 280, 100, 524, 582, f9J.panel),
      strip9j(60, 240, 280, 100, 582, 640, f9J.ice),
      l9j(190, 95, 190, 240, f9J.ink, 1.4, '5 4'),
      l9j(430, 95, 430, 240, f9J.ink, 1.4, '5 4'),
      bell9j(60, 240, 280, 100, 60, 640, f9J.blue, 3),
      t9j(125, 120, 'the slow few', 10.5, f9J.skyInk),
      t9j(310, 84, 'the crowded middle', 10.5, f9J.skyInk),
      t9j(540, 130, 'the long fast tail', 10.5, f9J.amberInk),
      l9j(60, 240, 640, 240, f9J.ink, 2.2),
      t9j(66, 96, 'count of molecules ↑', 10, f9J.ink, 'start'),
      t9j(636, 258, 'speed u →', 10.5, f9J.ink, 'end'),
      a9j(125, 246, 125, 288, f9J.skyInk, 1.6),
      a9j(310, 246, 310, 288, f9J.blue, 1.6),
      a9j(540, 246, 540, 288, f9J.amberInk, 1.6),
      b9j(60, 292, 130, 30, f9J.ice, f9J.sky),
      t9j(125, 311, 'slow few', 10.5, f9J.ink),
      b9j(190, 292, 240, 30, f9J.panel, f9J.blue),
      t9j(310, 311, 'the big middle — most molecules', 10.5, f9J.ink),
      b9j(430, 292, 210, 30, f9J.panel2, f9J.orange),
      t9j(535, 311, 'the fast tail — few but special', 10.5, f9J.ink),
      b9j(40, 336, 600, 48, f9J.panel, f9J.sky, 6),
      t9j(340, 356, 'all the strips together hold the whole census — area = 1, nothing lost', 11, f9J.ink),
      t9j(340, 374, 'heating only moves molecules between strips — the total never changes', 10.5, f9J.skyInk),
    ]) },
    { kind: 'para', text: 'Fourth, the mass mirror. The two-mass figure below sets a heavier gas against a lighter one at the same temperature. The heavy bell hugs the left with a taller peak; the light bell reaches right and crouches lower. Find the two dashed peak marks and read the footer: the √2 rule runs in reverse when mass grows, and both bells still fence off area 1.' },
    { kind: 'figure', caption: 'the two-mass mirror at one temperature: the heavier gas\u2019s bell lower-left with a taller peak, the lighter gas\u2019s bell further right and lower — both enclosing area 1', svg: fphys9J(680, 420, 'The two-mass mirror at the same temperature: the heavier gas bell sitting lower-left on the speed axis with a taller peak and a dashed mark at its peak labelled heavier peak, the lighter gas bell sitting further right with a lower peak and a dashed mark labelled lighter peak, name labels for both gases, a note that both bells enclose the same area of one, and a footer on the same temperature and same area with the square-root-two rule running in reverse for heavier molecules', [
      t9j(340, 24, 'two masses, one temperature', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'heavier molecules slow down — their bell hugs the left and stands taller', 11, f9J.skyInk),
      l9j(60, 320, 640, 320, f9J.ink, 2.2),
      l9j(60, 320, 60, 70, f9J.ink, 2.2),
      t9j(68, 64, 'count ↑', 10.5, f9J.ink, 'start'),
      bell9j(60, 320, 244, 115, 60, 640, f9J.amber, 3),
      bell9j(60, 320, 320, 180, 60, 640, f9J.teal, 3),
      t9j(76, 92, 'the heavier gas', 11, f9J.amberInk, 'start', '700'),
      t9j(76, 110, 'slower marks, taller peak', 10.5, f9J.amberInk, 'start'),
      t9j(430, 96, 'the lighter gas', 11, f9J.tealInk, 'start', '700'),
      t9j(430, 114, 'faster marks, lower peak', 10.5, f9J.tealInk, 'start'),
      l9j(244, 115, 244, 320, f9J.amberInk, 1.6, '5 4'),
      l9j(320, 180, 320, 320, f9J.tealInk, 1.6, '5 4'),
      d9j(244, 115, f9J.amberInk, 4),
      d9j(320, 180, f9J.tealInk, 4),
      t9j(244, 340, 'heavier uₘₚ', 10.5, f9J.amberInk),
      t9j(320, 340, 'lighter uₘₚ', 10.5, f9J.tealInk),
      t9j(636, 340, 'speed u →', 10.5, f9J.ink, 'end'),
      t9j(556, 140, 'both bells enclose', 10.5, f9J.ink),
      t9j(556, 158, 'the same area — 1', 10.5, f9J.ink),
      b9j(40, 366, 600, 42, f9J.panel, f9J.sky, 6),
      t9j(340, 384, 'same temperature, same area = 1 — mass moves the bell along the speed axis', 11, f9J.ink),
      t9j(340, 400, 'heavier marks sit at lower speeds — every mark falls by the √2 rule in reverse', 10.5, f9J.skyInk),
    ]) },
    { kind: 'exercises', title: 'Worked Exercises', sets: [
      { level: 'L3', questions: [
        { q: 'You have drawn the bell of a gas at some temperature. Your friend asks where the three famous speeds go: most probable, average, root-mean-square. Place all three marks on the bell, give the fixed ratio that spaces them, and explain why the rms mark always finishes last.',
          solution: [
            'Set out the cast before placing anyone: three marks, one bell, and a ratio the ideal gas never breaks.',
            'Now, place the peak. The most probable speed $u_{\\text{mp}}$ sits exactly under the summit — it is the speed with the biggest share of molecules, and that is what the peak means.',
            'Now, place the average. $u_{\\text{av}}$ lands just right of the peak, at 1.128 times $u_{\\text{mp}}$ — the tail pulls any plain average toward the fast side.',
            'Now, place the rms. $u_{\\text{rms}}$ lands furthest right, at 1.224 times $u_{\\text{mp}}$ — squaring before averaging gives the fast runners extra weight.',
            'So, the spacing is fixed: $u_{\\text{mp}} : u_{\\text{av}} : u_{\\text{rms}} = 1 : 1.128 : 1.224$, in the order peak, then average, then rms — rms > av > mp.',
            'Check the picture against the zoom figure below: the shoulder marks bunch on the real bell, and the magnified box spreads them so the order is visible.',
            'Hence, the marks go peak first, average second, rms third — 1 : 1.128 : 1.224 — and the rms leads because squaring rewards speed.',
          ],
          answer: 'uₘₚ under the peak, uₐᵥ at 1.128 × uₘₚ, uᵣₘₛ at 1.224 × uₘₚ — order 1 : 1.128 : 1.224, rms last because squaring gives fast runners extra weight',
          figures: [{ caption: 'the three marks, zoomed: the bunched shoulder dots on the bell spread wide in the magnified box — peak, average, rms in the fixed ratio 1 : 1.128 : 1.224', svg: fphys9J(640, 300, 'The ordering zoom figure: a small bell curve with three bunched lettered dots A, B and C on its right shoulder and dashed drop lines, a dashed leader from the shoulder to a magnified zoom box where the same three marks spread wide with labels u mp, u av and u rms beneath them, a mapping band assigning A to u mp, B to u av and C to u rms with the ratio 1 to 1.128 to 1.224, and a footer on the fixed order peak then average then rms because squaring gives fast runners extra weight', [
            t9j(320, 24, 'the three marks on one shoulder — zoomed to be seen', 13.5, f9J.ink, 'middle', '700'),
            l9j(40, 200, 340, 200, f9J.ink, 2),
            l9j(40, 200, 40, 60, f9J.ink, 2),
            bell9j(40, 200, 170, 100, 40, 340, f9J.blue, 3),
            l9j(170, 100, 170, 200, f9J.teal, 1.5, '4 3'),
            l9j(187, 103, 187, 200, f9J.sky, 1.5, '4 3'),
            l9j(199, 109, 199, 200, f9J.orange, 1.5, '4 3'),
            d9j(170, 100, f9J.teal, 4),
            d9j(187, 103, f9J.sky, 4),
            d9j(199, 109, f9J.orange, 4),
            t9j(170, 218, 'A', 11, f9J.tealInk, 'middle', '700'),
            t9j(187, 218, 'B', 11, f9J.skyInk, 'middle', '700'),
            t9j(199, 218, 'C', 11, f9J.orange, 'middle', '700'),
            t9j(336, 218, 'speed →', 10.5, f9J.ink, 'end'),
            l9j(205, 96, 368, 104, f9J.ink, 1.3, '5 4'),
            b9j(370, 46, 240, 130, f9J.panel2, f9J.sky, 6),
            l9j(385, 152, 595, 152, f9J.ink, 1.8),
            bell9j(410, 152, 455, 76, 410, 590, f9J.blue, 2.4),
            l9j(455, 76, 455, 152, f9J.teal, 1.4, '4 3'),
            l9j(493, 78, 493, 152, f9J.sky, 1.4, '4 3'),
            l9j(522, 88, 522, 152, f9J.orange, 1.4, '4 3'),
            d9j(455, 76, f9J.teal, 3.5),
            d9j(493, 78, f9J.sky, 3.5),
            d9j(522, 88, f9J.orange, 3.5),
            t9j(455, 170, 'uₘₚ', 10.5, f9J.tealInk),
            t9j(493, 170, 'uₐᵥ', 10.5, f9J.skyInk),
            t9j(522, 170, 'uᵣₘₛ', 10.5, f9J.orange),
            b9j(370, 186, 240, 56, f9J.panel, f9J.sky, 6),
            t9j(490, 206, 'A = uₘₚ · B = uₐᵥ · C = uᵣₘₛ', 11, f9J.ink),
            t9j(490, 228, 'uₘₚ : uₐᵥ : uᵣₘₛ = 1 : 1.128 : 1.224', 10.5, f9J.skyInk),
            b9j(40, 252, 560, 40, f9J.panel, f9J.sky, 6),
            t9j(320, 270, 'the order never changes: peak, average, rms — 1 : 1.128 : 1.224', 11, f9J.ink),
            t9j(320, 286, 'squaring before averaging gives the fast runners extra weight, so uᵣₘₛ leads', 10.5, f9J.skyInk),
          ]) }] },
        { q: 'A puddle on the playground quietly shrinks on a cool, dry day — and the playground air feels cooler where the puddle was. Use the bell and its tail to explain both facts: who is allowed to leave the water, and what their leaving does to the water left behind.',
          solution: [
            'Start at the surface. A water molecule escapes only if its speed carries enough energy to break the grip of the neighbours around it — picture that grip as a door.',
            'Now, consult the census. The bell\u2019s crowded middle runs at the door and bounces back; it does not have the energy to leave.',
            'Now, walk to the tail. The tail is thin — about 1.11 per cent of the census at the 3 × uₘₚ scale — but its members are the only ones past the door. Every escaper is a tail member.',
            'So, follow the leavers. Each departure removes one of the water\u2019s very fastest molecules. The census left behind shifts toward lower speeds — the bell of the remaining water slides left.',
            'Now, read the temperature. Speed marks set the temperature of the water, so a left-shifted bell is cooler water. That is the cool air you felt over the empty puddle.',
            'Hence, evaporation is the tail\u2019s door at work: the rare fast molecules escape, and the water they abandon is left slower — and so cooler — than before.',
          ],
          answer: 'only the rare fast molecules in the high-speed tail clear the escape door; losing its fastest members shifts the remaining census left, so the water left behind cools' },
        { q: 'A bottle of oxygen sits at 300 K, and your speeds lesson pinned its rms speed at 483.5 m s⁻¹. The bottle is warmed to 600 K. Using the doubling rule × √2 = 1.4142, state what happens to every speed mark on the bell, check the rms value, and describe the bell\u2019s new shape.',
          solution: [
            'Quote the rule first: every speed mark grows as the square root of the kelvin temperature, so doubling T multiplies each mark by √2 = 1.4142.',
            'Now, apply it to the marks. Each of $u_{\\text{mp}}$, $u_{\\text{av}}$ and $u_{\\text{rms}}$ at 600 K is exactly 1.4142 times its 300 K value — the ratio 1 : 1.128 : 1.224 is untouched.',
            'Now, check the anchor from your speeds lesson: oxygen\u2019s rms speed at 300 K is 483.5 m s⁻¹, so at 600 K it grows by × 1.4142 to 683.9 m s⁻¹.',
            'So, follow the shape. The marks slid right, the peak slid right with them — and because the area must stay 1, the taller-looking peak must step down: the bell is now lower and broader.',
            'Check the trade in one line: height was spent buying width, and the census — area 1 — came through whole.',
            'Hence, at 600 K every oxygen mark is × 1.4142 of its 300 K value, the rms speed reads 683.9 m s⁻¹, and the bell is wider and flatter with its area still exactly 1.',
          ],
          answer: 'every mark grows × 1.4142; oxygen\u2019s rms speed goes 483.5 → 683.9 m s⁻¹, the peak slides right and the bell broadens and flattens with area still 1',
          figures: [{ caption: 'oxygen\u2019s walk from 300 K to 600 K: both bells on one axis, marks at × 1.4142, the rms speed 483.5 → 683.9 m s⁻¹, the peak lower and the census whole', svg: fphys9J(640, 340, 'The oxygen temperature walk: two Maxwell-Boltzmann bells for oxygen on one speed axis in metres per second, the 300 K bell tall and narrow in blue with a dashed peak mark labelled u mp 394.8 and a labelled rms dot at 483.5, the 600 K bell lower and broader in orange with a dashed peak mark labelled u mp 558.4 and a labelled rms dot at 683.9, temperature swatch labels, and a footer stating that doubling the kelvin temperature multiplies every mark by 1.4142 so 483.5 becomes 683.9 with the bell wider, the peak lower and the area still one', [
            t9j(320, 24, 'oxygen from 300 K to 600 K — the same census, spread wider', 13.5, f9J.ink, 'middle', '700'),
            t9j(320, 44, 'every speed mark × 1.4142; the peak height falls by the same factor', 11, f9J.skyInk),
            l9j(40, 250, 600, 250, f9J.ink, 2.2),
            l9j(40, 250, 40, 66, f9J.ink, 2.2),
            t9j(90, 92, '300 K', 11, f9J.skyInk, 'start', '700'),
            t9j(150, 110, '600 K', 11, f9J.orange, 'start', '700'),
            bell9j(40, 250, 261, 110, 40, 600, f9J.blue, 3),
            bell9j(40, 250, 353, 151, 40, 600, f9J.orange, 3),
            l9j(261, 110, 261, 250, f9J.blue, 1.6, '5 4'),
            l9j(353, 151, 353, 250, f9J.orange, 1.6, '5 4'),
            d9j(261, 110, f9J.blue, 4),
            d9j(353, 151, f9J.orange, 4),
            d9j(311, 123, f9J.blue, 4),
            d9j(423, 160, f9J.orange, 4),
            t9j(311, 102, 'uᵣₘₛ 483.5', 10.5, f9J.skyInk),
            t9j(423, 138, 'uᵣₘₛ 683.9', 10.5, f9J.orange),
            t9j(261, 268, 'uₘₚ 394.8', 10.5, f9J.skyInk),
            t9j(353, 268, 'uₘₚ 558.4', 10.5, f9J.orange),
            t9j(596, 268, 'speed (m s⁻¹) →', 10.5, f9J.ink, 'end'),
            b9j(40, 296, 560, 36, f9J.panel, f9J.sky, 6),
            t9j(320, 312, 'double the kelvin temperature and every mark grows × 1.4142 (√2)', 11, f9J.ink),
            t9j(320, 327, '483.5 m s⁻¹ becomes 683.9 m s⁻¹ — the bell widens, the peak lowers, area stays 1', 10.5, f9J.skyInk),
          ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A chemist warms a reaction mixture by a modest amount — a small rise in kelvin temperature. The average speed of its molecules creeps up only slightly, yet the reaction rate leaps. Explain the leap with the bell: which part of the census runs the chemistry, and why does a small rightward shift change it so steeply?',
          solution: [
            'Frame the door first. A reaction needs a collision energetic enough to cross an energy line — the activation hurdle, the chemistry door.',
            'Now, ask who can force that door. The bell\u2019s crowded middle falls short of the line and bounces. Only the thin high-speed tail stands past it — the tail is the reacting few.',
            'Now, warm the gas gently. Every mark grows as the square root of T, so the whole bell shifts right only a little — the average barely moves.',
            'Now, watch the tail instead. The tail is the bell\u2019s steep exponential edge — its share grows by fixed factors per step, the way e to the minus 4.5 shrinks them at the 3 × uₘₚ scale. A small shift of the whole curve multiplies the tail\u2019s share many times over.',
            'So, the door\u2019s traffic climbs steeply even though the typical speed hardly changed: rate follows the tail, not the average.',
            'Hence, the modest warm-up speeds the reaction steeply because the thin tail past the chemistry door grows steeply — the reacting few multiply while the average creeps.',
          ],
          answer: 'the reacting few are the tail molecules past the activation hurdle; a small rightward shift of the whole bell multiplies that thin tail steeply, so the rate leaps while the average barely moves' },
        { q: 'Two flasks sit side by side in the same room, so both gases share one temperature. Flask one holds a gas whose molecules are twice as heavy as the molecules in flask two. Sketch where each bell peaks, say which peak stands taller, and name the one thing about the two bells that stays exactly equal.',
          solution: [
            'Quote the mass rule: every speed mark carries the molar mass under a square root, so heavier molecules mean smaller marks at the same temperature.',
            'Now, the heavy flask. Twice the mass shrinks every mark by the √2 rule in reverse, so its bell sits lower-left — peak further left, and squeezed into a narrower band of speeds.',
            'Now, the light flask. Its marks run larger, so its bell reaches further right, spread over a wider band of speeds.',
            'So, read the peak heights. A narrower glass holds the same census taller: the heavy gas\u2019s peak stands higher; the light gas\u2019s wider bell crouches lower.',
            'Now, name what never changes. Each flask holds its own full census — the area under each bell is exactly 1, whatever the mass.',
            'Hence, same temperature, two bells: the heavy gas lower-left with a taller peak, the light gas further right with a lower peak — and both areas exactly 1.',
          ],
          answer: 'the heavier gas\u2019s bell sits lower-left (every mark shrunk by the √2 rule in reverse) with a taller, narrower peak; the lighter gas\u2019s bell reaches further right and lower — and both enclose area 1' },
        { q: 'Your friend studies the two-temperature figure and protests: \u201CThe hot gas\u2019s bell is shorter than the cold one — you have lost molecules!\u201D Set the friend right. Say what the area under each bell counts, where the missing height went, and why nothing was created or destroyed by the heating.',
          solution: [
            'Agree with the observation before correcting the reading: yes, the hot bell is shorter at the peak. The friend has read the height and stopped one step early.',
            'Now, define the measurement. The area under a bell counts the whole census — every molecule, once. That area is normalised to exactly 1 for any gas at any temperature.',
            'Now, follow the height. Heating slides every mark right by the √2 factor, so the bell spreads over a wider band of speeds. The height lost at the peak reappears as extra width — the same water poured into a wider glass.',
            'So, measure the hot bell\u2019s whole footprint. Wider at every mark, lower at the summit — and its area still closes at exactly 1, the same as the cold bell\u2019s.',
            'Now, the conservation itself. Warming shuffles energy between molecules; it creates no new ones and deletes none. Redistribution cannot change the total count.',
            'Hence, no molecules are lost: the hot bell\u2019s missing height returns as extra width, and both bells enclose the same area, 1 — the census is conserved.',
          ],
          answer: 'the area under each bell counts the whole census and stays exactly 1; the hot bell\u2019s lost height reappears as extra width, so heating redistributed the molecules and lost none' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'A gas is heated from 300 K to 600 K. What does the Maxwell\u2013Boltzmann bell do?',
        options: [
          'the peak slides right, the bell broadens and flattens, and the area stays exactly 1',
          'the peak slides left and the bell sharpens into a tall spike',
          'the whole bell lifts upward so the enclosed area grows larger than 1',
          'the peak stays exactly where it was while only the tail grows longer',
          'the bell flips over, so most molecules become the slowest ones',
        ],
        answer: 0,
        explain: 'Option A is the pinned picture: every mark grows × 1.4142 when the kelvin temperature doubles, the peak slides right, and the conserved area forces the summit down — broader, flatter, area still 1. Option B describes cooling, not heating: cold bells huddle left and sharpen. Option C breaks conservation — warming redistributes the census and can never enlarge the total area beyond 1. Option D is half-true used wrongly: the tail does fatten, but the peak itself slides right; it cannot hold still. Option E invents a flip — heating shifts all marks right, so the fast share grows; the slow share shrinks instead of dominating.' },
      { q: 'Which line states the fixed spacing of the three characteristic speeds?',
        options: [
          '1 : 1.224 : 1.128, with the rms speed leading from the left',
          '1 : 2 : 3, with the three marks equally spaced along the axis',
          '1.224 : 1.128 : 1, placing the most probable speed furthest right',
          'all three speeds are equal at every temperature for an ideal gas',
          '1 : 1.128 : 1.224, in the order peak, then average, then rms',
        ],
        answer: 4,
        explain: 'Option E is the pinned ratio: uₘₚ : uₐᵥ : uᵣₘₛ = 1 : 1.128 : 1.224, so the order is peak, average, rms — rms > av > mp. Option A swaps the last two ratios and still claims rms leads from the left, which contradicts itself. Option B invents equal spacing the formulas never give. Option C reverses the whole march — the most probable speed is the shortest mark, never the longest. Option D erases the spread the bell exists to describe; the three speeds differ because the tail weighs on the averages differently.' },
      { q: 'The area under the whole Maxwell\u2013Boltzmann bell equals exactly 1. What does that tell you?',
        options: [
          'it counts only the fast molecules that live in the tail',
          'it is the whole census: every molecule counted once, so heating redistributes but never loses',
          'it equals the rms speed of the gas at that temperature',
          'it grows when the gas is heated and shrinks when the gas is cooled',
          'it is a drawing convention with no physical meaning at all',
        ],
        answer: 1,
        explain: 'Option B is the conserved-census law: the enclosed area is normalised to 1 because every molecule contributes to exactly one strip, so heating can only move molecules between speeds. Option A shrinks the census to the tail — the tail is a thin slice of the area, not the whole. Option C confuses an area with a speed; no area can equal a velocity. Option D is the classic trap: heating trades height for width and the area holds at 1 through every temperature. Option D and C both fail the same conservation test, and Option E is simply defeatist — area is the census; it is the most meaningful thing on the page.' },
      { q: 'Why do the rare molecules in the high-speed tail matter so much for evaporation?',
        options: [
          'because the tail molecules are the most numerous ones in the gas',
          'because tail molecules stay behind and warm the remaining liquid',
          'because the tail makes the liquid\u2019s surface tension stronger',
          'because only the rare fast molecules in the tail can break free of the surface — the tail supplies the escapers',
          'because the slowest molecules evaporate first, leaving the fast ones behind',
        ],
        answer: 3,
        explain: 'Option D is the tail\u2019s door: escaping the liquid\u2019s grip needs energy that only the thin fast tail owns, so every escaper is a tail member. Option A is backwards — the tail holds about 1.11 per cent of the census at the 3 × uₘₚ scale; the middle holds the crowd. Option B inverts the cooling: losing the fastest members shifts the remaining census left, so the liquid cools instead of warming. Option C invents a surface-tension boost no census can supply. Option E picks the wrong runners entirely — slow molecules are the first to bounce back from the escape door, never the first through it.' },
      { q: 'Which sentence tells the history of the speed distribution correctly?',
        options: [
          'Maxwell measured oxygen\u2019s rms speed in 1860, and Boltzmann used it to build the first thermometer',
          'Maxwell proved that molecules never collide, and Boltzmann merely named the tail after himself',
          'Boltzmann discovered the bell in 1860, and Maxwell spent forty years trying to deny it',
          'Maxwell derived the speed distribution in 1860, and Boltzmann framed the exponential energy law beneath it',
          'the bell came from telescope surveys of star speeds, not from gases at all',
        ],
        answer: 3,
        explain: 'Option D is the pinned history: Maxwell reasoned from chance and collisions in 1860 and derived the whole distribution on paper; Boltzmann later supplied the exponential energy law that forces the tail\u2019s falloff — hence the joint name. Option A invents a measurement and a thermometer no register records. Option B denies the very collisions the derivation is built on and slanders Boltzmann\u2019s real contribution. Option C swaps the roles and invents a forty-year feud. Option E relocates the bell to astronomy; the distribution belongs to the molecules of a gas, though the mathematics travels widely.' },
    ] },
  ],
}