import type { Lesson } from '../../../src/data/library/types'

// Seat 9.8 · 'Vapour Pressure, Surface Tension and Viscosity of Liquids' ·
// helper family H (f9H / g9H / fphys9H / *9h) — names disjoint from every
// sibling seat's family (9.7 owns f9G…/t9g…, 9.9 owns f9I…/t9i…), per the
// chapter contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.
// DIRECT-WRITTEN by the orchestrator in CHEMISTRY RUN 27 (2027-01-01, the
// 05:35 IST fire) on its banked spec, after the four empty gateway deaths of
// RUN 26 — the orchestrator-direct-write law binds (protocol v9.1).
// Engine truth: pin_check_fphys9.py 92/92 ALL GREEN. Every number quoted in
// this lesson lives in that engine's 9.8 register (gamma 7.28e-2 N/m, vapour
// pressure 2.33e3 Pa at 20 C, capillary walks 29.7 mm at r 0.5 mm and
// 59.4 mm at r 0.25 mm, 1 Pa.s = 10 poise, Poiseuille flow ∝ r⁴) or is a
// trivial derivation from it.

const f9H = { ink: '#14532d', mid: '#16a34a', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#15803d', panel: '#f0fdf4', panel2: '#fefce8', sep: '#fde68a', sky: '#e0f2fe', skyInk: '#075985', ice: '#ecfeff', white: '#ffffff', paper: '#fffdf5' }
const g9H = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9H = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9h = (x: number, y: number, s: string, size = 13, color = f9H.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9H}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9h = (x1: number, y1: number, x2: number, y2: number, color = f9H.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9h = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9h = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9h = (x1: number, y1: number, x2: number, y2: number, color = f9H.ink, w = 1.8, dash = ''): string =>
  l9h(x1, y1, x2, y2, color, w, dash) + c9h(x2, y2, 3.5, color)
export const d9h = (cx: number, cy: number, fill = f9H.orange, r = 4.5): string => c9h(cx, cy, r, fill)

/* Figure 1 geometry — the escape meter, open versus sealed: panel A an open
 * dish with one-way up arrows and dashed escapees (the puddle dries), panel
 * B a sealed jar with matched up and down arrows (exit rate = return rate),
 * a teal census strip naming dynamic equilibrium and the 2.33 × 10³ Pa
 * register at 20 °C. */

/* Figure 2 geometry — the boiling ceiling walk: a pressure axis running up,
 * a temperature axis running right, the vapour-pressure curve climbing, the
 * dashed 1 atm ceiling at 1.013 × 10⁵ Pa, the pinned 20 °C point at
 * 2.33 × 10³ Pa, and the meeting point labelled boiling; a verdict strip
 * states the ceiling law. */

/* Figure 3 geometry — the stretched skin: panel A a bulk molecule tugged
 * evenly from every side (net pull zero), panel B a surface molecule missing
 * its upward neighbours with a bold net-inward arrow (the skin tightens), a
 * beaded droplet carrying the γ = 7.28 × 10⁻² N m⁻¹ register, and a verdict
 * strip on cohesion building the skin. */

/* Figure 4 geometry — the two-panel walk: panel A the capillary ledger, two
 * tubes of r 0.5 mm and r 0.25 mm rising 29.7 mm and 59.4 mm with the
 * formula h = 2γ cos θ / (ρ g r) and the halve-r-double-h law strip; panel
 * B the viscosity layers, a channel of sliding layers, the Poiseuille
 * flow ∝ r⁴ law with the double-r ×16 census, and the 1 Pa·s = 10 poise
 * unit pill. */

/* Solution figure S1 geometry — the capillary ladder: three tubes with
 * r 0.5, 0.25 and 0.125 mm riding bars of h 29.7, 59.4 and 118.7 mm, and a
 * strip stating the inverse law r ÷ 2 → h × 2. */

/* Solution figure S2 geometry — the Poiseuille ledger: three pipes with
 * radius ×1, ×2 and ×½ carrying flow ×1, ×16 and ×1/16, and a strip
 * stating the r⁴ census. */

export const lessonFphys908: Lesson = {
  id: 'pchem-vapour-surface-viscosity',
  number: '9.8',
  title: 'Vapour Pressure, Surface Tension and Viscosity of Liquids',
  concepts: [
    'vapour pressure: the escape crowd\u2019s steady push at dynamic equilibrium — water holds 2.33 × 10³ Pa at 20 °C',
    'dynamic equilibrium: escape and return running at the same rate, both crossings never stopping',
    'the boiling ceiling law: a pot boils when its vapour pressure reaches the pressure pressing on it',
    'surface tension γ: the surface\u2019s stretched skin — water holds 7.28 × 10⁻² N m⁻¹ at 20 °C',
    'capillary rise h = 2γcosθ/(ρgr): halve the radius, double the climb — 29.7 mm at r 0.5 mm, 59.4 mm at r 0.25 mm',
    'viscosity η: the layers\u2019 drag — Poiseuille flow rides r⁴, and 1 Pa·s = 10 poise',
    'heat turns all three dials: vapour pressure climbs, surface tension and viscosity fall',
  ],
  objectives: [
    'Define vapour pressure through dynamic equilibrium and quote water\u2019s 2.33 × 10³ Pa register at 20 °C.',
    'State the boiling ceiling law and explain why a mountaineer\u2019s pot boils cooler while a pressure cooker\u2019s boils hotter.',
    'Explain surface tension as the surface\u2019s inward pull and quote water\u2019s 7.28 × 10⁻² N m⁻¹ register at 20 °C.',
    'Compute capillary rise with h = 2γcosθ/(ρgr) and run the halve-the-radius-double-the-climb law through the 29.7 mm and 59.4 mm walks.',
    'Read viscosity as the layers\u2019 drag, apply Poiseuille\u2019s r⁴ law, convert with 1 Pa·s = 10 poise, and predict what heat does to all three properties.',
  ],
  prerequisites: ['pchem-intermolecular-forces-liquid-state'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'The rain has just stopped. Walk to the window. Round beads of water sit on the glass, holding their perfect shapes. A fat one lets go and slides down — slowly, lazily, leaving a wet trail. A smaller one races past it. In the kitchen, a pot of water has begun to sing, and soon it will boil. Stop and ask the child\u2019s questions. Why is every drop ROUND? Why do the drops slide like honey instead of flying like gravel? Why does the pot boil at all, and why does the puddle by the door dry up without ever boiling? Your last lesson gave you the tugs — the intermolecular forces holding every liquid crowd together. It ended with a promise: the next lesson would price that truce in real numbers. This lesson keeps the promise.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-8-raindrops.webp', alt: 'large round raindrops resting on a dark window glass with a blurred grey rainy street beyond, each drop bulging like a tiny lens and holding its round shape against gravity while a few merge into sliding streaks', caption: 'round raindrops on dark glass — the stretched skin holding each bead, the slow sliding layers, and the escape crowd beyond them, all in one window' },
    { kind: 'para', text: 'Here is the road. Section one and two watch molecules escape a liquid\u2019s surface and meet the census called dynamic equilibrium — the balance behind VAPOUR PRESSURE. Section three turns that balance into the boiling ceiling law, the reason a pot boils at a fixed temperature. Section four zooms into the surface itself and finds why it acts like a stretched skin — SURFACE TENSION. Section five hangs a tube in water and watches the liquid CLIMB, then prices the climb with one small formula. Section six measures the drag between sliding layers — VISCOSITY — and meets the r⁴ law that runs your taps and your blood. Section seven watches heat turn all three dials at once. Then come the boxed definitions, a shelf of terms, a census table, and four pictures that pin the numbers. Six worked exercises follow, and a final quiz. Keep the raindrop in your pocket the whole way — every section will pay it back.' },
    { kind: 'heading', text: 'The Escape Meter: Vapour Pressure' },
    { kind: 'para', text: 'Start with a puddle on the playground. Where does it go? No one boiled it. No one carried it away. Yet by afternoon the grey patch on the asphalt is gone. The explanation lives at the puddle\u2019s surface. Molecules in a liquid jostle constantly — your last lesson called thermal energy the shaker that slides neighbours past each other. Some surface molecules get a lucky shake, one strong enough to tear them free of their neighbours\u2019 tugs. They leap into the air above the puddle. Chemists call that crossing EVAPORATION — molecules leaving the liquid\u2019s surface for the air. Do the same at home: a wet handshake dries; a wiped bench dries; the puddle dries. Escape is always running, whenever liquid meets air.' },
    { kind: 'para', text: 'Now seal the escape route. Pour some water into a jar and screw the lid tight. Escape keeps running — the lucky molecules still leap. But now the leapers have nowhere to go. They crowd the air gap above the water, wander, dive back, and rejoin the liquid. Chemists call that crossing CONDENSATION — molecules from the vapour returning to the liquid. So inside the sealed jar two crowds move in opposite directions at once: leaps out, dives back. At first the leaps outnumber the dives, because the air gap holds few molecules. But every minute the gap crowd grows, and the dives grow with it. Soon the two rates meet — the same number of molecules leave the surface each second as rejoin it. The gap crowd stops growing. Nothing stops moving; the two crossings simply run even. Chemists call that steady state DYNAMIC EQUILIBRIUM — an equilibrium where both crossings continue at equal rates. Dynamic, because the traffic never stops.' },
    { kind: 'callout', tone: 'insight', title: 'Equilibrium is a census, not a ceasefire', text: 'The word equilibrium fools many readers into picturing stillness. Nothing is still in that jar. Thousands of molecules escape every second; thousands return every second. Equilibrium means the two CROWDS hold steady, not the two molecules. Picture a market with one open gate in and one open gate out: if as many people enter each minute as leave, the crowd inside stays the same size while everyone keeps walking. That is the whole picture. The census stays level because the two rates tie.' },
    { kind: 'para', text: 'Now put a number on that trapped crowd. The escaped molecules wander the air gap, bumping the walls and the water surface exactly like any gas — pressure is just bump-force spread over area. The pressure those escaped molecules exert, once the two crossings run even, is called the VAPOUR PRESSURE of the liquid. Every liquid owns one at every temperature. Water, at 20 °C, holds a vapour pressure of 2.33 × 10³ Pa. Say it slowly: two point three three kilopascals. The air pressing on the same window carries about 1.013 × 10⁵ Pa — a hundred kilopascals. So the escape crowd pushes roughly forty-three times lighter than the whole atmosphere. It is a small crowd. But it is a real one, it has a measured push, and it runs every clothesline and every drying puddle you have ever met.' },
    { kind: 'para', text: 'Two honest checks. First, the jar\u2019s size does not matter. Make the air gap twice as big and the pressure still settles at 2.33 × 10³ Pa — a bigger gap just holds more escaped molecules, spread thinner, until the same push returns. Second, the amount of liquid does not matter either, as long as some liquid remains. A teaspoon and a litre in sealed jars at 20 °C both settle at the same vapour pressure. The equilibrium is set by the temperature and the liquid itself — never by the jar\u2019s furniture. Keep both checks; exams love them.' },
    { kind: 'heading', text: 'The Boiling Ceiling Law' },
    { kind: 'para', text: 'Warm the jar and the census changes. Heat feeds the shaker. More surface molecules earn a lucky shake strong enough to tear free, so the escape rate climbs. The dives need a moment to catch up, then the equilibrium re-settles — with a BIGGER vapour crowd and a bigger push. Vapour pressure grows with temperature, every liquid, every time. Give it a number walk: water\u2019s vapour pressure at 20 °C is 2.33 × 10³ Pa; keep heating and the push climbs — thousands, then tens of thousands of pascals — until, at 100 °C, it reaches about 1.013 × 10⁵ Pa. At that moment the escape crowd pushes as hard as the atmosphere pressing down on the pot. Nothing can hold the liquid together any more. Bubbles of pure vapour can now survive inside the bulk of the liquid — and that survival is exactly what your eyes call boiling.' },
    { kind: 'para', text: 'So here is the law, and it is worth memorising word for word. A liquid boils at the temperature where its vapour pressure equals the pressure pressing on it. Chemists call that outside push the EXTERNAL PRESSURE — at sea level it is the atmosphere\u2019s 1.013 × 10⁵ Pa. The law explains the mountain and the pressure cooker in one breath. Climb a mountain and the air thins: the ceiling drops below 1.013 × 10⁵ Pa, so the climbing vapour curve reaches it sooner — water boils cooler up there, around 70 °C on a high pass, and eggs cook slowly. Seal a pressure cooker and the steam raises the ceiling above 1.013 × 10⁵ Pa, so the curve must climb further — water boils hotter, near 120 °C, and dinner speeds up. The pot never chose 100 °C. The ceiling chose it.' },
    { kind: 'callout', tone: 'warn', title: 'The “hotter means boiling” trap', text: 'Many students believe boiling is a temperature-thing: heat water to 100 °C and it must boil. The trap snaps shut on a mountain. Water there boils at a much lower temperature while still hot — because the ceiling fell, not because the water turned cold. The boiling point is a MEETING POINT between two pressures, the climbing vapour curve and the pressing atmosphere. Change either one and the meeting moves. Quote the law: vapour pressure equals external pressure. Never quote a bare number without naming the ceiling that number assumed.' },
    { kind: 'heading', text: 'The Stretched Skin: Surface Tension' },
    { kind: 'para', text: 'Return to the window and stare at one round raindrop. Why round? Zoom into the liquid at three places. Deep inside the drop, one molecule sits surrounded by neighbours on every side — left, right, above, below. All the tugs cancel; the molecule is pulled evenly and feels nothing. Now look at the surface. A molecule sitting IN the surface has neighbours beside it and below — but above it there is only air, and air offers no tugs worth counting. So the pulls no longer cancel. The surface molecule feels a net tug INWARD, back into the crowd. Every surface molecule carries that inward bias, all the time, around the whole boundary. The cheapest way for the surface to shrink that biased zone is to curl into the shape with the least skin for its volume: a sphere. That is why raindrops bead, why dew rounds, why a tap\u2019s trickle necks into drops. Big falling drops flatten a little under the air\u2019s push, but the beading instinct is surface tension at work.' },
    { kind: 'para', text: 'The inward pull makes the surface behave like a stretched elastic skin. Poke a needle sideways at water and the skin resists. Rest a clean paper clip flat on water and the skin carries it — steel is denser than water, but the skin holds if you do not tear it. Water-striders skate on ponds the same way, their feet dimpling the skin without breaking it. Chemists measure the skin\u2019s strength as force per unit length and call it SURFACE TENSION, written with the Greek letter γ (gamma). Water\u2019s surface tension at 20 °C is 7.28 × 10⁻² N m⁻¹ — read it as seven point two eight times ten to the minus two newtons per metre. Quote it, never guess it.' },
    { kind: 'para', text: 'Where does the skin come from? From the tugs of your last lesson. COHESION is the name-and-gloss word for tugs between LIKED molecules — water gripping water. ADHESION is the word for tugs between DIFFERENT molecules — water gripping glass. The stretched skin is cohesion at the boundary: surface molecules gripped inward by their like neighbours. Different liquids run different skins. Honey grips itself far harder than water does, so honey\u2019s surface tension beats water\u2019s. And soap\u2019s whole magic — your 9.6 lesson\u2019s two-faced molecules — is that it crashes into water\u2019s surface, wedges between the gripped neighbours, and loosens the skin. That is exactly why soapy water spreads flat and wets dishes while plain water beads off greasy plates. Lower the skin, and the water stops beading and starts cleaning.' },
    { kind: 'heading', text: 'The Climbing Tube: Capillary Rise' },
    { kind: 'para', text: 'Now dip the edge of a paper towel into water and watch a small miracle. The water CLIMBS. It walks up the towel against gravity, wetting it higher and higher, until it stops at some height. Plants run this trick in every stem, soil feeds roots with it, and your last drop of juice climbs the tilted straw. The climbing has a name — CAPILLARY RISE, capillary from the Latin for hair, because it lives in the thinnest tubes — and it is a tug-of-war you already own the tools to read. Adhesion, the water-glass tug, grabs the water at the tube\u2019s wall and pulls the edge up the glass. Cohesion, the water-water tug, holds the crowd together in a curved surface — a meniscus — across the tube. Surface tension then pulls along that curved edge, and the pull lifts the column. Gravity pulls the column down. The climbing stops where the two balance.' },
    { kind: 'para', text: 'Balance the two forces with care and one small formula falls out. The climb height h is $h = \\dfrac{2\\gamma\\cos\\theta}{\\rho g r}$ — surface tension γ, the contact angle θ, the liquid\u2019s density ρ, gravity g, and the tube\u2019s radius r. The CONTACT ANGLE θ is the name-and-gloss word for how the surface meets the wall: water wets clean glass, its surface tips UP to hug the wall, θ sits near zero, and cos θ stays positive — so water climbs. Mercury refuses to wet glass; its surface domes DOWN, cos θ runs negative, and mercury actually SINKS below the outside level in a glass tube. Every term earns its place. Now run the formula with water\u2019s pinned register — γ = 7.28 × 10⁻² N m⁻¹, θ near zero, ρ = 1,000 kg m⁻³, g = 9.81 m s⁻² — through two tubes.' },
    { kind: 'para', text: 'Tube one: radius 0.5 mm — half a millimetre, a thin straw. Push the numbers through and the column climbs h = 2 × 7.28 × 10⁻² / (1,000 × 9.81 × 0.0005) = 0.0297 m — 29.7 mm, nearly three centimetres of lift from a few millimetres of tube. Tube two: radius 0.25 mm — HALF the radius. Watch what the formula does. r sits in the denominator, and it is the only thing that changed: the whole fraction doubles. The climb doubles too: 59.4 mm. That is the law to carry: halve the radius, double the climb. And it keeps running — a 0.125 mm tube climbs 118.7 mm, a capillary as fine as a hair lifts water almost twelve centimetres. The thinner the tube, the higher the walk. Paper towels wick because their fibres are hair-thin tubes in the thousands; soil drinks because the gaps between grains are tiny tubes; tall trees pull sap through micro-capillaries no wider than a hair. The r in the denominator is the whole engineering trick.' },
    { kind: 'callout', tone: 'insight', title: 'Why the climb is a tug-of-war census', text: 'Keep the physical picture beside the formula, and the formula stops being magic. Adhesion starts the climb — the wall grips the edge. Surface tension transmits it — the curved meniscus pulls the whole column along the rim. Gravity collects the bill — the taller the column, the heavier it hangs. The climb height is simply the height where surface tension\u2019s lift exactly pays gravity\u2019s bill. Halve the tube and the rim\u2019s pull-per-weight improves by exactly two; the balanced column doubles. That is all h = 2γcosθ/(ρgr) says, written once so you never need to re-derive it under an exam clock.' },
    { kind: 'heading', text: 'The Layer Drag: Viscosity' },
    { kind: 'para', text: 'Pour honey and water side by side and watch the race. Water empties the cup in a second or two. Honey takes its time — a slow, thick ribbon. Your last lesson explained liquids as held-but-sliding crowds: cohesion holds the crowd while thermal energy lets neighbours swap seats. VISCOSITY, written with the Greek letter η (eta), measures how much the tugs tax that sliding. Picture the liquid in layers, like a stack of blankets pulled sideways. The layer touching the wall barely moves — the wall\u2019s adhesion grips it. Layers further out slide faster, each riding on the one below. η prices the friction BETWEEN those layers: big η means layers grip each other hard and slide grudgingly; small η means they skate. Honey\u2019s long, tangling molecules grip their neighbours on every side, so honey\u2019s η dwarfs water\u2019s. Tar and cold grease climb higher still.' },
    { kind: 'para', text: 'Give the drag its unit. Chemists measure viscosity in pascal-seconds (Pa·s) — pressure multiplied by time, the honest unit of a drag that builds with pushed area and sliding speed. The older register uses the poise, named for the physicist Jean Poiseuille. The conversion is pinned and simple: 1 Pa·s = 10 poise. So water\u2019s viscosity near room temperature, about 10⁻³ Pa·s, reads as 10⁻² poise — one centipoise, the reference every viscosity table quotes. Honey sits near 10 Pa·s — ten thousand times water’s drag. Compare with the pip: liquid helium, cooled almost to absolute zero, slides with nearly ZERO viscosity and crawls up walls — the strangest demonstration that viscosity is just the tugs taxing the slide.' },
    { kind: 'para', text: 'Now the law that runs your plumbing. Push liquid through a tube and the flow rate depends violently on the tube\u2019s radius. Poiseuille measured it: flow rides the FOURTH power of the radius. Double the radius — flow multiplies by 2⁴ = 16. Halve it — flow drops to one sixteenth. The reason hides in the layered picture: widening the tube both makes the fastest lane wider AND gives the wall drag less say. The r⁴ law is why wide arteries matter and narrow ones are dangerous; why a garden hose kinked to half radius drops to a trickle; why engineers would rather widen a pipe than lengthen it. Quote it as flow ∝ r⁴, and let the sixteen-fold census make it unforgettable.' },
    { kind: 'heading', text: 'Heat Turns All Three Dials' },
    { kind: 'para', text: 'One last sweep, and it ties this lesson to the truce of your last lesson. Raise the temperature and all three instruments move at once — in opposite directions. The escape meter climbs: more lucky shakes mean more leapers, so vapour pressure rises with T, which is the whole boiling story. The skin softens: hotter molecules wobble harder, hold the surface grid more loosely, so surface tension falls with T — hot water spreads and wets better, which is why warm soapy water washes dishes best. The drag thins: hotter layers slide past each other more freely, so viscosity falls too — cold engine oil crawls, hot oil flows, and honey stirred into hot tea loosens immediately. One battle, three dials: thermal energy gaining on the tugs. Read any row of the table below and you can predict its neighbours.' },
    { kind: 'para', text: 'Keep the three instruments in one pocket. Vapour pressure meters the ESCAPE — how hard the leaving crowd pushes once it settles. Surface tension meters the SURFACE — how hard the boundary pulls inward to shrink itself. Viscosity meters the SLIDE — how hard the layers tax each other. Escape, surface, slide: every liquid behaviour you will meet in this book — drying, boiling, beading, climbing, flowing — prices out through one of the three. The formal boxes below say each one the grown-up way, then hand you the five-year-old words.' },
    { kind: 'callout', tone: 'definition', title: 'Vapour pressure', text: 'A liquid\u2019s vapour pressure is the pressure exerted by its vapour when the liquid and its vapour stand in dynamic equilibrium — molecules escaping the surface at exactly the rate molecules return. It depends only on the liquid and its temperature, never on the jar\u2019s size or the liquid\u2019s amount; it grows with temperature; and a liquid boils when its vapour pressure reaches the external pressure pressing on it (water: 2.33 × 10³ Pa at 20 °C, reaching the 1.013 × 10⁵ Pa sea-level ceiling at 373 K). In five-year-old words: leave the gate open in both directions and the crowd evens out — as many dogs run out of the yard each minute as run back in. Once the yard\u2019s population stops changing, the pushing on the fence has a steady size. That steady push is the vapour pressure.' },
    { kind: 'callout', tone: 'definition', title: 'Surface tension', text: 'Surface tension (γ) is the force per unit length along a liquid\u2019s surface, born because surface molecules lack upward neighbours and feel a net inward tug — the surface tightens like a stretched skin and pulls into the least-skin shape, a sphere. Water carries γ = 7.28 × 10⁻² N m⁻¹ at 20 °C; it falls as temperature rises and falls sharply when a surfactant wedges into the surface. In five-year-old words: the top of the water is a trampoline stretched tight by tugs from below. The dancers underneath pull the cover down; the cover squeezes back and holds round beads, carries a paper clip, and lets an insect skate.' },
    { kind: 'callout', tone: 'definition', title: 'Viscosity', text: 'Viscosity (η) is a liquid\u2019s internal friction — the drag between layers sliding past each other, measured in pascal-seconds (1 Pa·s = 10 poise). It grows with the strength of intermolecular tugs and with molecular tangling, falls as temperature rises, and throttles flow through tubes by Poiseuille\u2019s law: flow rate ∝ r⁴. In five-year-old words: pouring the liquid is sliding a stack of blankets. Gooey blankets stick together and move grudgingly — that is honey. Slick blankets slip freely — that is water. The stickiness between the blankets is viscosity.' },
    { kind: 'terms', items: [
      { term: 'evaporation', def: 'molecules leaving a liquid\u2019s surface for the air; it runs at any temperature, from the surface only.' },
      { term: 'condensation', def: 'vapour molecules returning to the liquid; the backward crossing that grows as the vapour crowd grows.' },
      { term: 'dynamic equilibrium', def: 'the steady state where escape and return run at the SAME rate — both crossings continue, the crowds hold level.' },
      { term: 'vapour pressure', def: 'the push of a liquid\u2019s trapped vapour at dynamic equilibrium — water 2.33 × 10³ Pa at 20 °C; grows with temperature.' },
      { term: 'boiling point', def: 'the temperature where vapour pressure equals the external pressure; the meeting point of the climbing curve and the pressing ceiling.' },
      { term: 'surface tension (γ)', def: 'force per unit length along the surface — the stretched-skin strength; water 7.28 × 10⁻² N m⁻¹ at 20 °C.' },
      { term: 'cohesion', def: 'the tugs between LIKE molecules — water gripping water; the skin\u2019s engine.' },
      { term: 'adhesion', def: 'the tugs between DIFFERENT molecules — water gripping glass; the capillary\u2019s starter.' },
      { term: 'capillary rise', def: 'a liquid\u2019s climb up a thin tube, height h = 2γcosθ/(ρgr) — halve r, double h.' },
      { term: 'contact angle (θ)', def: 'the angle a surface makes at the wall; near 0° for wetting water on glass (climb), past 90° for non-wetting mercury (dip).' },
      { term: 'viscosity (η)', def: 'the drag between sliding layers, in Pa·s — 1 Pa·s = 10 poise; water ≈ 10⁻³ Pa·s at room temperature.' },
      { term: 'Poiseuille\u2019s law', def: 'flow through a tube ∝ r⁴ — double the radius, sixteen times the flow.' },
    ] },
    { kind: 'table', caption: 'the three-instrument register: what each property meters, water\u2019s pinned value at 20 °C, its unit family, and which way heat pushes it', head: ['the instrument', 'what it meters', 'water at 20 °C', 'its units', 'heat does this'], rows: [
      ['vapour pressure', 'the escape crowd\u2019s steady push at dynamic equilibrium', '2.33 × 10³ Pa', 'pascals (Pa)', 'raises it — boiling waits where it meets the ceiling'],
      ['surface tension γ', 'the surface\u2019s inward pull — the stretched skin', '7.28 × 10⁻² N m⁻¹', 'newtons per metre (N m⁻¹)', 'lowers it — hot water wets and spreads better'],
      ['viscosity η', 'the drag between sliding layers', '≈ 10⁻³ Pa·s', 'Pa·s or poise (1 Pa·s = 10 poise)', 'lowers it — cold oil crawls, hot oil flows'],
    ] },
    { kind: 'heading', text: 'Four Pictures That Pin the Register' },
    { kind: 'para', text: 'Words done. Now four pictures, one per big idea, in the order you learned them. Read each caption, then read the drawing, then return to the text that names it. Pictures are not decoration here; they are the register drawn to the scale of understanding.' },
    { kind: 'para', text: 'First, the escape meter itself. The open-versus-sealed figure below sets the two crossings side by side. In the open dish the escape runs one way forever, and the puddle pays for it. In the sealed jar the return traffic arrives, the two rates meet, and the census settles at 2.33 × 10³ Pa. Find the equal-rate crossing in panel B — that crossing IS dynamic equilibrium.' },
    { kind: 'figure', caption: 'the escape meter, open versus sealed: one-way escape dries the puddle; matched crossings settle the sealed jar at 2.33 × 10³ Pa', svg: fphys9H(680, 420, 'Escape meter open versus sealed: panel A shows an open dish where molecules leap out and never return so the puddle dries, panel B shows a sealed jar where exit and return arrows run at the same rate and the trapped vapour holds a pressure of 2.33 times ten to the third pascal at 20 degrees Celsius', [
      t9h(340, 26, 'the escape meter — open dish versus sealed jar', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'the same escape always runs; only the return crossing changes', 11, f9H.skyInk),
      b9h(24, 58, 304, 300, f9H.white, f9H.sep),
      t9h(176, 80, 'panel A — the open dish', 12.5, f9H.amber),
      t9h(176, 120, 'escapes — and never return', 11, f9H.ink),
      a9h(100, 280, 100, 232, f9H.mid, 2), a9h(176, 280, 176, 232, f9H.mid, 2), a9h(252, 280, 252, 232, f9H.mid, 2),
      a9h(100, 226, 88, 196, f9H.ink, 1.6, '4 4'), a9h(176, 226, 176, 190, f9H.ink, 1.6, '4 4'), a9h(252, 226, 264, 196, f9H.ink, 1.6, '4 4'),
      b9h(60, 286, 232, 30, f9H.sky, f9H.tealInk, 4),
      d9h(96, 300, f9H.tealInk, 3.5), d9h(140, 306, f9H.tealInk, 3.5), d9h(184, 298, f9H.tealInk, 3.5), d9h(228, 306, f9H.tealInk, 3.5), d9h(268, 300, f9H.tealInk, 3.5),
      t9h(176, 340, 'the puddle dries', 11.5, f9H.skyInk),
      b9h(352, 58, 304, 300, f9H.panel, f9H.teal),
      t9h(504, 80, 'panel B — the sealed jar', 12.5, f9H.tealInk),
      b9h(392, 88, 224, 26, f9H.ice, f9H.tealInk, 13),
      t9h(504, 105, 'vp at 20 °C: 2.33 × 10³ Pa', 12, f9H.tealInk),
      b9h(392, 130, 224, 186, f9H.white, f9H.ink, 6),
      b9h(392, 118, 224, 14, f9H.sep, f9H.ink, 4),
      a9h(452, 266, 452, 228, f9H.mid, 2), a9h(528, 266, 528, 228, f9H.mid, 2),
      a9h(490, 228, 490, 266, f9H.tealInk, 2), a9h(430, 228, 430, 262, f9H.tealInk, 2),
      c9h(468, 168, 4, f9H.amber), c9h(500, 152, 4, f9H.amber), c9h(540, 170, 4, f9H.amber), c9h(574, 158, 4, f9H.amber), c9h(520, 196, 4, f9H.amber), c9h(566, 196, 4, f9H.amber),
      t9h(504, 340, 'exit rate = return rate — the census settles', 11.5, f9H.tealInk),
      b9h(392, 270, 224, 46, f9H.sky, f9H.tealInk, 4),
      d9h(420, 292, f9H.tealInk, 3.5), d9h(460, 298, f9H.tealInk, 3.5), d9h(500, 290, f9H.tealInk, 3.5), d9h(540, 298, f9H.tealInk, 3.5), d9h(580, 292, f9H.tealInk, 3.5),
      b9h(24, 368, 632, 42, f9H.panel, f9H.teal, 6),
      t9h(340, 386, 'dynamic equilibrium: the escape and the return never stop — they run even', 12.5, f9H.ink),
      t9h(340, 402, 'the trapped vapour pushes 2.33 × 10³ Pa at 20 °C — water\u2019s pinned register', 11, f9H.tealInk),
    ]) },
    { kind: 'para', text: 'Second, the ceiling walk. The boiling figure below draws the climbing vapour-pressure curve against the dashed ceiling of the outside air. Two pinned points anchor it: water\u2019s 2.33 × 10³ Pa at 20 °C, and the meeting with the 1.013 × 10⁵ Pa sea-level ceiling at 373 K. Everything between is the same story, told warmer.' },
    { kind: 'figure', caption: 'the boiling ceiling walk: the vapour-pressure curve climbs with temperature and boiling waits where it meets the 1.013 × 10⁵ Pa ceiling', svg: fphys9H(680, 440, 'Boiling ceiling walk: a curve of vapour pressure climbs with temperature on axes, a dashed ceiling line marks the one atmosphere ceiling of 1.013 times ten to the fifth pascal, the pinned point at 20 degrees Celsius reads 2.33 times ten to the third pascal, and the curve meets the ceiling at 373 kelvin where boiling begins', [
      t9h(340, 26, 'the boiling ceiling walk — vapour pressure climbs toward the ceiling', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'water\u2019s curve: 2.33 × 10³ Pa at 20 °C, meeting the sea-level ceiling at 373 K', 11, f9H.skyInk),
      t9h(96, 66, 'vapour pressure →', 11.5, f9H.ink, 'start'),
      l9h(90, 70, 90, 360, f9H.ink, 1.8), l9h(90, 360, 620, 360, f9H.ink, 1.8),
      l9h(90, 90, 620, 90, f9H.red, 2, '6 5'),
      t9h(96, 82, 'the 1 atm ceiling — 1.013 × 10⁵ Pa', 11, f9H.red, 'start'),
      `<polyline points="90,340 200,318 300,285 400,240 480,185 540,130 585,90" fill="none" stroke="#d97706" stroke-width="3"/>`,
      d9h(150, 326, f9H.tealInk, 5.5),
      t9h(150, 308, '20 °C — 2.33 × 10³ Pa', 11, f9H.tealInk),
      l9h(150, 312, 150, 320, f9H.tealInk, 1.2),
      t9h(600, 66, '373 K — boiling', 12, f9H.red, 'end'),
      l9h(585, 70, 585, 84, f9H.red, 1.4),
      t9h(355, 382, 'temperature → (20 °C … 100 °C)', 11.5, f9H.ink),
      b9h(24, 392, 632, 42, f9H.panel2, f9H.amber, 6),
      t9h(340, 410, 'the pot boils when the escape crowd reaches the ceiling pressing on it', 12.5, f9H.ink),
      t9h(340, 426, 'mountain: lower ceiling → cooler boil · pressure cooker: higher ceiling → hotter boil', 11, f9H.amber),
    ]) },
    { kind: 'para', text: 'Third, the stretched skin. The surface-tension figure below sets a bulk molecule beside a surface molecule. Count the arrows: the bulk molecule is tugged evenly from every side and cancels to zero; the surface molecule misses its upward tugs and carries a bold net pull inward. That inward bias, summed over the whole boundary, is the skin — and water\u2019s skin strength is the pinned 7.28 × 10⁻² N m⁻¹.' },
    { kind: 'figure', caption: 'the stretched skin: a bulk molecule\u2019s tugs cancel, a surface molecule is pulled inward, and the boundary tightens into beads', svg: fphys9H(680, 430, 'Stretched skin anatomy: panel A shows a bulk molecule pulled evenly by six neighbours so all tugs cancel, panel B shows a surface molecule missing its upward tugs and carrying a bold net pull inward below a dashed surface line, then a round bead and the register pill gamma equals 7.28 times ten to the minus two newtons per metre at 20 degrees Celsius', [
      t9h(340, 26, 'the stretched skin — why the surface pulls inward', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'bulk molecules are tugged evenly; surface molecules miss their upward tugs', 11, f9H.skyInk),
      b9h(24, 58, 304, 240, f9H.white, f9H.sep),
      t9h(176, 80, 'a bulk molecule — even tugs', 12, f9H.tealInk),
      a9h(120, 180, 156, 180, f9H.ink, 1.6), a9h(232, 180, 196, 180, f9H.ink, 1.6),
      a9h(136, 140, 162, 166, f9H.ink, 1.6), a9h(216, 140, 190, 166, f9H.ink, 1.6),
      a9h(136, 220, 162, 194, f9H.ink, 1.6), a9h(216, 220, 190, 194, f9H.ink, 1.6),
      c9h(120, 180, 12, f9H.sky, f9H.tealInk, 1.5), c9h(232, 180, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(136, 140, 12, f9H.sky, f9H.tealInk, 1.5), c9h(216, 140, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(136, 220, 12, f9H.sky, f9H.tealInk, 1.5), c9h(216, 220, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(176, 180, 16, f9H.mid),
      t9h(176, 185, 'M', 13, f9H.white, 'middle', '700'),
      t9h(176, 280, 'tugs cancel — net pull zero', 11, f9H.ink),
      b9h(352, 58, 304, 240, f9H.panel, f9H.teal),
      t9h(504, 80, 'a surface molecule — inward bias', 12, f9H.tealInk),
      l9h(376, 140, 632, 140, f9H.tealInk, 2, '6 4'),
      t9h(624, 132, 'the surface', 10.5, f9H.tealInk, 'end'),
      t9h(504, 108, 'no tugs from above', 10.5, f9H.red),
      l9h(494, 172, 494, 158, f9H.red, 1.6, '3 3'), l9h(504, 172, 504, 158, f9H.red, 1.6, '3 3'), l9h(514, 172, 514, 158, f9H.red, 1.6, '3 3'),
      a9h(448, 190, 484, 190, f9H.ink, 1.6), a9h(560, 190, 524, 190, f9H.ink, 1.6),
      a9h(464, 230, 490, 204, f9H.ink, 1.6), a9h(544, 230, 518, 204, f9H.ink, 1.6),
      c9h(448, 190, 12, f9H.sky, f9H.tealInk, 1.5), c9h(560, 190, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(464, 230, 12, f9H.sky, f9H.tealInk, 1.5), c9h(544, 230, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(504, 190, 16, f9H.orange),
      t9h(504, 195, 'M', 13, f9H.white, 'middle', '700'),
      a9h(504, 214, 504, 252, f9H.red, 2.4),
      t9h(504, 272, 'net pull inward', 11, f9H.red),
      c9h(120, 342, 26, f9H.sky, f9H.tealInk, 2),
      t9h(158, 338, 'a bead: least skin for its volume', 11.5, f9H.ink, 'start'),
      b9h(360, 324, 296, 30, f9H.ice, f9H.tealInk, 15),
      t9h(508, 343, 'water: γ = 7.28 × 10⁻² N m⁻¹ at 20 °C', 12, f9H.tealInk),
      b9h(24, 376, 632, 44, f9H.panel, f9H.teal, 6),
      t9h(340, 394, 'cohesion builds the skin: surface molecules gripped inward by their like neighbours', 12.5, f9H.ink),
      t9h(340, 411, 'soap loosens the skin — that is why soapy water spreads and wets', 11, f9H.tealInk),
    ]) },
    { kind: 'para', text: 'Fourth, the climb and the drag together. The capillary panel draws the two pinned tubes — r 0.5 mm climbing 29.7 mm, r 0.25 mm climbing 59.4 mm — with the balance formula riding beneath. The viscosity panel draws the sliding layers and the r⁴ ledger: radius ×1 flows ×1, radius ×2 flows ×16, radius ×½ flows ×1/16, with the pinned unit pill 1 Pa·s = 10 poise closing the row.' },
    { kind: 'figure', caption: 'the climb and the drag: capillary rise doubles when the radius halves, and Poiseuille flow rides the fourth power of the radius', svg: fphys9H(680, 450, 'Climb and drag: panel A shows two capillary tubes where radius 0.5 millimetre climbs 29.7 millimetres and radius 0.25 millimetre climbs 59.4 millimetres with the balance formula h equals 2 gamma cos theta over rho g r, panel B shows sliding viscosity layers and the Poiseuille ledger where radius times one flows times one, radius times two flows times sixteen and radius times one half flows times one sixteenth with the pill 1 Pa second equals 10 poise', [
      t9h(340, 26, 'the climb and the drag — capillary rise and the r⁴ law', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'halve the tube, double the climb; double the radius, sixteen times the flow', 11, f9H.skyInk),
      b9h(24, 58, 304, 320, f9H.panel, f9H.teal),
      t9h(176, 80, 'capillary climb', 12.5, f9H.tealInk),
      b9h(70, 120, 16, 180, f9H.white, f9H.ink, 4),
      b9h(200, 120, 10, 180, f9H.white, f9H.ink, 4),
      b9h(70, 235, 16, 65, f9H.sky, f9H.tealInk, 2),
      b9h(200, 169, 10, 131, f9H.sky, f9H.tealInk, 2),
      t9h(96, 238, 'h 29.7 mm', 10.5, f9H.tealInk, 'start'),
      t9h(220, 166, 'h 59.4 mm', 10.5, f9H.tealInk, 'start'),
      l9h(50, 300, 300, 300, f9H.ink, 1.8),
      t9h(78, 318, 'r 0.5 mm', 10.5, f9H.ink), t9h(205, 318, 'r 0.25 mm', 10.5, f9H.ink),
      b9h(44, 336, 264, 28, f9H.white, f9H.tealInk, 13),
      t9h(176, 354, 'h = 2γ cos θ / (ρ g r)', 12, f9H.tealInk),
      b9h(352, 58, 304, 320, f9H.white, f9H.sep),
      t9h(504, 80, 'viscous flow — the r⁴ law', 12.5, f9H.amber),
      b9h(380, 110, 248, 90, f9H.white, f9H.ink, 4),
      l9h(384, 137, 624, 137, f9H.skyInk, 1), l9h(384, 164, 624, 164, f9H.skyInk, 1), l9h(384, 178, 624, 178, f9H.skyInk, 1),
      a9h(400, 124, 470, 124, f9H.mid, 2), a9h(400, 150, 520, 150, f9H.mid, 2.4), a9h(400, 172, 560, 172, f9H.orange, 2.8), a9h(400, 194, 456, 194, f9H.mid, 1.8),
      t9h(504, 218, 'the wall grips — the slowest layer', 10.5, f9H.skyInk),
      b9h(380, 250, 60, 18, f9H.white, f9H.ink, 4), t9h(452, 263, 'r ×1 → flow ×1', 10.5, f9H.ink, 'start'),
      b9h(380, 280, 120, 26, f9H.white, f9H.orange, 4), t9h(512, 297, 'r ×2 → flow ×16', 10.5, f9H.orange, 'start'),
      b9h(380, 314, 30, 12, f9H.white, f9H.ink, 4), t9h(422, 324, 'r ×½ → flow ×1/16', 10.5, f9H.skyInk, 'start'),
      b9h(380, 336, 248, 28, f9H.ice, f9H.tealInk, 13),
      t9h(504, 354, '1 Pa·s = 10 poise', 12, f9H.tealInk),
      b9h(24, 388, 632, 44, f9H.panel, f9H.teal, 6),
      t9h(340, 406, 'the r in the denominator doubles the climb; the r⁴ in the flow law squares the stakes twice', 12.5, f9H.ink),
      t9h(340, 423, 'h ∝ 1/r — halve r, double h · flow ∝ r⁴ — halve r, flow ÷ 16', 11, f9H.tealInk),
    ]) },
    { kind: 'para', text: 'That closes the gallery. Four figures, four anchors: the escape meter pins the equilibrium, the ceiling walk pins the boiling law, the skin anatomy pins the beading instinct, and the climb-and-drag panel pins both radius laws. Now practise until the register is yours. The exercises below walk the three classic moves — reading the escape meter, running the capillary law, converting viscosity units — then push into the ceiling law and the r⁴ census.' },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'You pour 50 mL of water into a sealed jar, hold it at 20 °C, and wait until the crossings run even. (a) What push does the trapped vapour exert? (b) You swap the water into a jar with twice the air gap, same temperature. Does the push change?',
          solution: [
            'Quote the register first: water\u2019s vapour pressure at 20 °C is 2.33 × 10³ Pa. Once escape and return run even, the trapped crowd pushes exactly that hard — that is what the words vapour pressure mean.',
            'Now, swap the jar. A bigger air gap at the SAME temperature holds the same kind of escape-and-return balance. At the old push, the bigger gap would hold fewer molecules per litre, so more would leap out than dive back — and the crowd would grow until the push returned to 2.33 × 10³ Pa.',
            'So, the equilibrium is set by the liquid and its temperature, never by the jar\u2019s furniture. The 50 mL amount does not matter either, as long as some liquid remains.',
            'Hence, (a) the trapped vapour pushes 2.33 × 10³ Pa, and (b) the push stays 2.33 × 10³ Pa in the bigger jar — same liquid, same temperature, same equilibrium.',
          ],
          answer: '(a) 2.33 × 10³ Pa — water\u2019s pinned register at 20 °C; (b) unchanged, 2.33 × 10³ Pa — the equilibrium cares about the liquid and its temperature, never the jar' },
        { q: 'A student hangs two glass capillary tubes in water. The first has radius 0.5 mm, the second has radius 0.25 mm. Predict each climb, and state the law that connects them.',
          solution: [
            'Quote the register and the formula: h = 2γcosθ/(ρgr) with water\u2019s γ = 7.28 × 10⁻² N m⁻¹, θ near zero, ρ = 1,000 kg m⁻³, g = 9.81 m s⁻².',
            'Now, tube one. Push r = 0.5 mm through: h = 2 × 7.28 × 10⁻² / (1,000 × 9.81 × 0.0005) = 0.0297 m — a climb of 29.7 mm.',
            'Now, tube two. Halve the radius: r = 0.25 mm. r sits alone in the denominator, so the whole fraction doubles — the climb doubles to 59.4 mm.',
            'So, run the law once more for the taste of it: r = 0.125 mm doubles again to 118.7 mm — a hair-thin tube lifting water almost twelve centimetres.',
            'Hence, the climbs are 29.7 mm and 59.4 mm, and the law is halve the radius, double the climb — h ∝ 1/r.',
          ],
          answer: 'r 0.5 mm → 29.7 mm; r 0.25 mm → 59.4 mm; halve the radius, double the climb (h ∝ 1/r — a 0.125 mm tube would reach 118.7 mm)',
          figures: [{ caption: 'the capillary ladder: r ÷ 2 → h × 2 — 29.7 mm, 59.4 mm, 118.7 mm', svg: fphys9H(640, 330, 'Capillary ladder: three tubes with radius 0.5, 0.25 and 0.125 millimetres ride climbing bars of 29.7, 59.4 and 118.7 millimetres, each halving of the radius doubling the climb, with a side panel naming the inverse law', [
            t9h(320, 24, 'the capillary ladder — halve the radius, double the climb', 14, f9H.ink, 'middle', '700'),
            b9h(90, 207, 18, 53, f9H.sky, f9H.tealInk, 3),
            t9h(99, 199, '29.7 mm', 11, f9H.tealInk), t9h(99, 278, 'r 0.5 mm', 10.5, f9H.ink),
            b9h(210, 153, 18, 107, f9H.sky, f9H.tealInk, 3),
            t9h(219, 145, '59.4 mm', 11, f9H.tealInk), t9h(219, 278, 'r 0.25 mm', 10.5, f9H.ink),
            b9h(330, 46, 18, 214, f9H.sky, f9H.tealInk, 3),
            t9h(339, 38, '118.7 mm', 11, f9H.tealInk), t9h(339, 278, 'r 0.125 mm', 10.5, f9H.ink),
            l9h(60, 260, 420, 260, f9H.ink, 1.5),
            b9h(430, 60, 180, 180, f9H.panel, f9H.teal, 6),
            t9h(520, 86, 'the inverse law', 12.5, f9H.ink, 'middle', '700'),
            t9h(520, 110, 'r ÷ 2 → h × 2', 12, f9H.tealInk, 'middle', '700'),
            t9h(520, 136, 'each halving of the', 10.5, f9H.ink), t9h(520, 152, 'radius doubles the', 10.5, f9H.ink), t9h(520, 168, 'balanced column —', 10.5, f9H.ink),
            t9h(520, 192, 'that is why towels', 10.5, f9H.skyInk), t9h(520, 208, 'wick and soil drinks', 10.5, f9H.skyInk),
            b9h(24, 296, 592, 26, f9H.ice, f9H.tealInk, 4),
            t9h(320, 313, 'r ÷ 2 → h × 2 — 29.7 → 59.4 → 118.7 mm', 11.5, f9H.tealInk),
          ]) }] },
        { q: 'An engine oil carries a viscosity of 0.25 Pa·s. Convert it to poise. Then place water\u2019s 10⁻³ Pa·s on the same poise ladder, and say which of the two flows more easily — and why.',
          solution: [
            'Quote the pinned conversion: 1 Pa·s = 10 poise. That one line does all the work.',
            'Now, the oil. 0.25 Pa·s × 10 = 2.5 poise — the oil reads two and a half poise on the older register.',
            'Now, the water. 10⁻³ Pa·s × 10 = 10⁻² poise — one centipoise, the reference every viscosity table quotes.',
            'So, compare the two: water carries 0.01 poise against the oil\u2019s 2.5 poise — the oil drags 250 times harder between its layers.',
            'Hence, water flows more easily: its small η means its layers skate past each other, while the oil\u2019s long molecules grip their neighbours and slide grudgingly.',
          ],
          answer: 'oil: 0.25 Pa·s = 2.5 poise; water: 10⁻³ Pa·s = 10⁻² poise (1 centipoise); water flows easier — smaller η means less drag between layers' },
      ] },
      { level: 'L4', questions: [
        { q: 'Hang two tubes in two liquids. Water climbs a clean glass tube; mercury in the same glass tube DIPS below the outside level. Explain both behaviours with the contact angle and the sign of cos θ.',
          solution: [
            'Write the formula once: h = 2γcosθ/(ρgr). Everything hangs on the sign of cos θ.',
            'Now, water on glass. Water WETS clean glass — adhesion grips the wall, the surface tips up to hug it, and the contact angle θ sits near zero. cos θ is positive, so h is positive: the column climbs, 29.7 mm at r 0.5 mm by the pinned register.',
            'Now, mercury on glass. Mercury refuses to wet glass — cohesion inside the liquid beats adhesion to the wall, the surface domes DOWN, and θ lands past 90°. cos θ is negative, so h comes out negative: the column sinks below the outside level.',
            'So, the same formula runs both shows. The climb and the dip are the wetting sign flipped, nothing more.',
            'Hence, water climbs because it wets glass (θ ≈ 0°, cos θ > 0); mercury dips because it does not (θ > 90°, cos θ < 0).',
          ],
          answer: 'water: wets glass, θ ≈ 0°, cos θ > 0 → climbs (29.7 mm at r 0.5 mm); mercury: non-wetting, θ > 90°, cos θ < 0 → dips below the outside level' },
        { q: 'A gardener pinches a hose to half its inner radius. A plumber swaps a narrow pipe for one of double the radius. Predict what each move does to the flow, and name the law that prices both.',
          solution: [
            'Quote the law first: Poiseuille\u2019s rule — flow ∝ r⁴. The fourth power is the whole surprise.',
            'Now, the gardener. Halve the radius: the flow rides (½)⁴ = 1/16 of its old value. The hose turns from a stream into a trickle — sixteen times less water each second.',
            'Now, the plumber. Double the radius: the flow rides (2)⁴ = 16 times its old value. One size-step buys a sixteen-fold jump.',
            'So, the pinch and the upgrade are the same law running both ways — and the reason is layered: widening the tube both widens the fast lanes and lets the wall\u2019s drag lose its say.',
            'Hence, the pinched hose drops to one sixteenth of its flow; the doubled pipe carries sixteen times the flow — flow ∝ r⁴ prices both.',
          ],
          answer: 'hose at half radius: flow ×1/16 — the trickle; pipe at double radius: flow ×16 — the sixteen-fold jump; Poiseuille\u2019s flow ∝ r⁴ prices both',
          figures: [{ caption: 'the Poiseuille ledger: r ×2 → ×16, r ×½ → ×1/16 — the fourth power prices every pipe', svg: fphys9H(640, 330, 'Poiseuille ledger: three pipes drawn with radius times one flowing times one, radius times two flowing times sixteen and radius times one half flowing times one sixteenth, with a side panel explaining the fourth power and the strip flow proportional to r to the fourth', [
            t9h(320, 24, 'the Poiseuille ledger — flow rides r⁴', 14, f9H.ink, 'middle', '700'),
            b9h(60, 70, 120, 20, f9H.white, f9H.ink, 4), a9h(70, 80, 170, 80, f9H.mid, 2),
            t9h(196, 84, 'r ×1 → flow ×1', 11.5, f9H.ink, 'start'),
            b9h(60, 120, 240, 28, f9H.white, f9H.orange, 4), a9h(70, 134, 290, 134, f9H.orange, 2.6),
            t9h(316, 138, 'r ×2 → flow ×16 — the sixteen-fold jump', 11.5, f9H.orange, 'start'),
            b9h(60, 180, 60, 14, f9H.white, f9H.ink, 4), a9h(70, 187, 112, 187, f9H.mid, 1.6),
            t9h(136, 190, 'r ×½ → flow ×1/16 — the trickle', 11.5, f9H.skyInk, 'start'),
            b9h(420, 60, 190, 160, f9H.panel2, f9H.amber, 6),
            t9h(515, 86, 'why r⁴?', 12.5, f9H.ink, 'middle', '700'),
            t9h(515, 110, 'wider lane = faster', 10.5, f9H.ink), t9h(515, 126, 'top speed AND more', 10.5, f9H.ink), t9h(515, 142, 'room for fast lanes —', 10.5, f9H.ink), t9h(515, 158, 'the wall\u2019s drag loses', 10.5, f9H.ink), t9h(515, 174, 'its say.', 10.5, f9H.ink),
            t9h(515, 198, 'hence ×2 radius =', 10.5, f9H.orange), t9h(515, 214, '2 × 2 × 2 × 2 = 16', 11.5, f9H.orange, 'middle', '700'),
            b9h(24, 240, 592, 64, f9H.panel, f9H.teal, 6),
            t9h(320, 262, 'flow ∝ r⁴ — quote the fourth power before any tap, hose or artery question', 12, f9H.ink),
            t9h(320, 284, 'double r → ×16 · halve r → ×1/16 · the census never lies', 11.5, f9H.tealInk),
          ]) }] },
        { q: 'A mountaineer cooks at a high pass where the air presses far lighter than at sea level. Explain why her pot boils — hot but early — around 70 °C, and why a pressure cooker\u2019s sealed lid pushes the boil the other way.',
          solution: [
            'Quote the ceiling law: a liquid boils when its vapour pressure reaches the pressure pressing on it. At sea level that ceiling is 1.013 × 10⁵ Pa, and water\u2019s curve meets it at 373 K.',
            'Now, the mountain. Thin air means a LOWER ceiling — well below 1.013 × 10⁵ Pa. The climbing vapour curve reaches a lower line sooner, so the meeting happens at a cooler temperature — around 70 °C on a high pass.',
            'Now, the cooker. The sealed lid traps steam above the food and RAISES the ceiling beyond 1.013 × 10⁵ Pa. The curve must climb further before it meets the line, so the boil lands hotter — near 120 °C — and dinner speeds up.',
            'So, neither the mountain nor the cooker touched the water. Both moved the CEILING, and the ceiling picks the boiling point.',
            'Hence, the mountaineer\u2019s pot boils early and cool (ceiling down), the cooker\u2019s boils late and hot (ceiling up) — vapour pressure equals external pressure, every time.',
          ],
          answer: 'the ceiling moved, not the water: thin air drops the ceiling below 1.013 × 10⁵ Pa so the boil lands cool (~70 °C); the cooker\u2019s trapped steam raises it so the boil lands hot (~120 °C)' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'You seal some water in a jar and hold it at 20 °C until the crossings run even. What push does the trapped vapour exert?',
        options: [
          '2.33 × 10³ Pa — the escape crowd\u2019s steady push once escape and return run even',
          '7.28 × 10⁻² N m⁻¹ — the number belongs to the stretched skin, not the jar',
          '1.013 × 10⁵ Pa — that is the atmosphere pressing on the lid, not the vapour inside',
          'zero Pa — a settled equilibrium means nothing pushes any more',
          '2.33 × 10⁵ Pa — a hundred-fold inflation of the pinned register',
        ],
        answer: 0,
        explain: 'Option A is the pinned register: water\u2019s vapour pressure at 20 °C is 2.33 × 10³ Pa, the push of the trapped crowd at dynamic equilibrium. Option B quotes the surface-tension value — a different instrument measured in different units. Option C names the external ceiling, not the liquid\u2019s own vapour push. Option D confuses steady with silent — equilibrium means the rates tie, while the crowd keeps pushing. Option E inflates the register a hundred-fold with no law behind it.' },
      { q: 'Inside the sealed jar, what exactly does DYNAMIC equilibrium mean?',
        options: [
          'the escaping has stopped, so the vapour crowd freezes in place',
          'the returning has stopped, so no molecule dives back any more',
          'every molecule has escaped, leaving the liquid empty',
          'the vapour pressure keeps climbing forever, never settling',
          'escape and return run at the SAME rate — both crossings continue while the crowds hold level',
        ],
        answer: 4,
        explain: 'Option E is the pinned census: thousands of molecules leave and thousands return each second, at equal rates — dynamic, because the traffic never stops. Option A kills the escape; option B kills the return; either would end the exchange the word describes. Option C describes a fully evaporated sample, which needs an open jar and patience, not equilibrium. Option D denies the settling that defines equilibrium — the push holds steady at 2.33 × 10³ Pa at 20 °C.' },
      { q: 'Which line states water\u2019s surface tension correctly?',
        options: [
          'γ = 7.28 × 10⁻² N m⁻¹ at 20 °C — force per unit length along the stretched skin',
          'γ = 2.33 × 10³ Pa — pressure units meter escape, not skin',
          'γ = 1.013 × 10⁵ N m⁻¹ — a full-atmosphere skin, a million times too strong',
          'γ = 10 poise — the poise prices viscosity, a different instrument entirely',
          'γ = 7.28 × 10² N m⁻¹ — ten thousand times the pinned register',
        ],
        answer: 0,
        explain: 'Option A is the pinned register: water\u2019s surface tension at 20 °C is 7.28 × 10⁻² N m⁻¹, read as force per unit length along the boundary. Option B recycles the vapour-pressure number in pressure units. Option C inflates the skin to atmospheric size. Option D confuses the poise — viscosity\u2019s unit — with the skin\u2019s newtons per metre. Option E shifts the exponent from minus two to plus two, a ten-thousand-fold slip.' },
      { q: 'A capillary tube of radius 0.5 mm lifts water 29.7 mm. What does a tube of radius 0.25 mm lift?',
        options: [
          '14.85 mm — the climb halves with the radius',
          '59.4 mm — halving the radius doubles the climb, h ∝ 1/r',
          '118.8 mm — the climb squares when the radius halves',
          '29.7 mm — the climb never depends on the tube at all',
          '0 mm — a thinner tube strangles the climb to nothing',
        ],
        answer: 1,
        explain: 'Option B is the pinned walk: r sits alone in the denominator of h = 2γcosθ/(ρgr), so halving r doubles h — 29.7 mm → 59.4 mm. Option A reads the law backwards. Option C invents a square law; the climb is inverse, not inverse-square, though the 0.125 mm tube\u2019s 118.7 mm IS another doubling. Option D ignores the r in the formula entirely. Option E breaks the physics — thinner tubes climb HIGHER, which is why towels wick and soil drinks.' },
      { q: 'A pipe\u2019s radius is doubled. By Poiseuille\u2019s law, what happens to the flow it carries?',
        options: [
          'it doubles — flow rides the radius itself',
          'it quadruples — flow rides the radius squared',
          'it multiplies sixteenfold — flow rides r⁴, and 2⁴ = 16',
          'it stays the same — the radius never touches the flow',
          'it falls to one sixteenth — wider pipes throttle the flow',
        ],
        answer: 2,
        explain: 'Option C is the pinned census: Poiseuille\u2019s law prices flow as ∝ r⁴, so doubling the radius multiplies the flow by 2 × 2 × 2 × 2 = 16. Option A reads the first power, option B the second — both underprice the jump. Option D ignores the law that runs taps, hoses and arteries. Option E runs the law backwards — wider pipes carry more, and halving the radius is what drops the flow to ×1/16.' },
    ] },
  ],
}
