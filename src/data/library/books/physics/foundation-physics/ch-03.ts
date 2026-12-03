import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 3 "Motion in One Dimension" (CLOSED COMPLETE
 * by PHYSICS RUN 5, 2026-12-03 — the physics lane's whole-chapter swarm, one
 * lesson per seat: four seats agent-written, seat 303 orchestrator-written
 * after four empty-response gateway deaths (the v9.1 staged-seats law,
 * orchestrator-writes as the final remedy; seat 302/304 first-try, 301 on
 * the third launch, 305/306 on the fast-tier staged retry)).
 *
 * The six seats fold the 13 plannedLessons titles into an honest 6-lesson
 * spine: 3.1 'Position, Distance and Displacement' (pf301 — 10/10 + 56/56,
 * folds Position and Displacement + Scalars and Vectors Introduced +
 * Distance Formulae); 3.2 'Speed, Velocity and Acceleration' (pf302 —
 * 11/11 + 56/56, folds Defining Instantaneous Velocity and Instantaneous
 * Acceleration + Average Acceleration); 3.3 'Motion Graphs Read Honestly'
 * (pf303 — 8/8 + 56/56, the reading ladder + signed areas); 3.4 'The Three
 * Equations' (pf304 — 11/11 + 56/56, folds The Three Equations + Distance
 * Formulae); 3.5 'Classic One-Dimensional Problems' (pf305 — 11/11 + 56/56,
 * folds Velocity of Approach + Instantaneous Impulse); 3.6 'Vector
 * Operations in the Plane' (pf306 — 10/10 + 56/56, folds Subtraction of
 * Vectors + Finding a Vector if x and y Components of the Vector are Given
 * + Vector Operations).
 *
 * THE PIN REGISTER: docs/research/pf-ch03-wip (pin_check_pf3.py 107/107
 * GREEN before any prose; the six seat harnesses v-pf301..306 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cA/
 * pf3ASvg..cF/pf3FSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts.
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 'Kinematics I' module (Drive P1 file 4, id
 * 1CXu5mjCYWIENpbHTu2LDMfW656-PQPIa, 65 MB scan, 80 pp; pages 1-24
 * rendered 100 DPI and VLM-extracted in seven batches; the bank at
 * docs/research/pf-ch03-wip/p1-ch4-ref.txt), NCERT KEPH101 'Motion in a
 * Straight Line' and KEPH104 'Motion in a Plane' — logged in SOURCE_LOG.md
 * (physics-pf-ground-ch03).
 */


const cA = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fA = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf3ATxt = (x: number, y: number, s: string, size = 13, color = cA.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fA}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf3ALine = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf3ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf3ACircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf3AArrow = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.5): string =>
  pf3ALine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf301: Lesson = {
  id: 'pf-position-distance-displacement',
  number: '3.1',
  title: 'Position, Distance and Displacement',
  concepts: ['position', 'origin', 'distance', 'displacement', 'scalar', 'vector', 'path length'],
  objectives: [
    "Set up a frame of reference and read position as a signed coordinate $x$ on an axis, choosing the origin and positive direction deliberately and then obeying them.",
    "Compute distance and displacement for any walk on a line, booking reversals as additions in the distance and cancellations in the displacement.",
    "Show that displacement is independent of the origin by shifting the origin and recomputing $\\Delta x$ unchanged.",
    "Use Pythagoras on perpendicular legs (the 5-12-13 triangle) and on semicircular paths to find displacement when the path curves, and compare it with distance through the ratio register.",
    "Distinguish average speed from average velocity on a reversal, and state what scalars and vectors are at first pass."
  ],
  sources: ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
  blocks: [
    { kind: 'heading', text: 'Motion Described' },
    {
      kind: 'para',
      text: "Chapter 2 gave us the vocabulary of measurement — length, time, mass, and the derived quantities built from them — and this chapter puts that vocabulary to work on the most familiar phenomenon in physics: things that move. Kinematics is the branch of mechanics that describes motion. It answers questions of the form where is the object, how fast is it moving, and how is that rate of progress itself changing, while it deliberately refuses to ask why the motion is what it is. The causes of motion — forces, masses, and the laws connecting them — belong to a later chapter, and the separation is not an administrative accident but a division of labour. By learning to describe motion precisely first, we build the language that the laws of motion will later be written in: a force law is a claim about how motion changes, and without a language for change of motion the claim could not even be stated. Keep that boundary in view as you read. Everything in this lesson is careful bookkeeping for journeys, honest and exact, and no part of it needs to know what pushed or pulled the traveller. The plan of attack is bottom-up: this lesson fixes position and the two measures of travel, the next divides them by the clock, and the lessons after that let the rates themselves change — a staircase from where you are to how you accelerate."
    },
    {
      kind: 'para',
      text: "The first simplification we make is to treat the moving thing as a particle: an object whose whole extent is compressed into a single point. A bus is eight metres long and a cricket ball is seven centimetres wide, but if every point of the bus advances the same distance in the same time, nothing about the journey as a whole is lost by tracking one point — the driver's seat, say — and calling that point the object. The idealization earns its keep whenever the size of the thing is small compared with the distances and times in the question. A train crossing four hundred kilometres is a particle to excellent accuracy; the same train backing into a platform, where its own length is the whole story, is not, and neither is a spinning cruise ship whose decks end the day in different ports. Physics makes this trade constantly, and the skill lies in judging when it is safe. In this chapter every moving thing is a particle unless a question explicitly says otherwise, so a car may shrink to a dot without apology, and every position we assign belongs to that dot. The idealization also quietly defines what counts as the position of the thing: the position of the representative point, which is why two calculators who pick different points of the same bus still agree on every displacement — the shift between their choices cancels exactly as origins do."
    },
    {
      kind: 'para',
      text: "Describing motion also demands a standpoint, because motion is always measured against something taken as fixed. A passenger sitting quietly in a departing train is at rest relative to the seat, walking nowhere, yet a person on the railway platform watches the whole train, passenger included, glide away at a good clip; both descriptions are correct, and neither is more true, because each uses a different frame of reference — a chosen body declared stationary, together with the axes and clocks attached to it. The platform observer uses the platform as the frame; the passenger uses the train. Rest and motion are therefore relative terms, meaningful only once the frame has been declared, and quietly assuming one is how much confusion begins. In this chapter we work in a single frame throughout each problem, usually the ground, and we say so. The deeper question of how two frames compare their accounts is a rich one that waits for later shelves; today the discipline is simply to declare the frame and then keep every number loyal to it. When a later chapter does compare frames, it will do so with exactly the bookkeeping built here, which is one more reason to keep the habit clean."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: kinematics',
      text: "Kinematics is the description of motion — position, distance, displacement, speed, velocity and acceleration — treated without reference to the forces that cause it. It answers 'where', 'how fast' and 'how the rate changes'; dynamics, met in a later chapter, answers 'why'. The particle idealization and a declared frame of reference are kinematics' standing assumptions."
    },
    { kind: 'heading', text: 'Position on an Axis' },
    {
      kind: 'para',
      text: "To say where a particle is, we first pin down a reference point and a direction, and then report a single signed number. Choose a straight line — a long corridor, a road, the edge of a ruled page — mark one point of it as the origin, the zero of position, and declare one direction along the line positive. Position is then the signed coordinate $x$: the distance from the origin, carrying the sign that names the side. A marker at $+6\\ \\text{m}$ sits six metres from the origin on the positive side; a marker at $-4\\ \\text{m}$ sits four metres away on the negative side, and that minus sign is genuine information, not decoration. The origin is our choice, not nature's — the corridor does not care which door we call zero, and a later section will make a small meal of that freedom. What is not our choice is consistency: once the origin and the positive direction are fixed for a problem, every position, every displacement and every sign in that problem must honour them. This one-axis picture is called one-dimensional motion, and it is where the whole chapter lives. Nothing restricts the axis to horizontal roads, either: a vertical axis describes a falling stone just as well, with 'up' declared positive, and choosing which physical direction counts as positive is part of the same declaration as the origin."
    },
    {
      kind: 'para',
      text: "The picture to hold in your head is the number line from school, promoted to a measuring instrument. Draw it horizontally, put the origin in the middle, let positions increase to the right, and then every location on the line is one number and every number is one location: walking the corridor becomes sliding along the line, and the map between them is exact. Two reading habits are worth building now, because the rest of the chapter leans on them. First, read the sign as direction: positive $x$ means rightward or eastward and negative $x$ means leftward or westward, so $-7\\ \\text{m}$ and $+7\\ \\text{m}$ are equal distances from the origin in opposite directions — different places entirely. Second, read position as an address rather than an amount: a position of $+3\\ \\text{m}$ is not three of anything accumulated, it is the name of a place. Distances travelled will be amounts; displacements will be differences of addresses; and keeping the two verbs apart — located versus accumulated — is half the understanding of this lesson. The figure two sections down will walk actual hops along such a line so the habits can be exercised on paper. Draw the line whenever you compute: nearly every sign error in this chapter is a number line that was never drawn."
    },
    {
      kind: 'terms',
      items: [
        { term: 'origin', def: "The agreed zero of position on an axis; every position is measured from it. Moving the origin shifts all position values but leaves differences of position — displacements — untouched." },
        { term: 'position', def: "The signed coordinate $x$ of a particle relative to a chosen origin and positive direction; it names a place on the axis, positive on one side and negative on the other." },
        { term: 'frame of reference', def: "A body declared stationary, with axes and clocks attached, against which motion is described. Rest and motion are relative to the frame: the platform and the departing train give different, equally honest accounts of the same passenger." },
        { term: 'particle idealization', def: "Treating an extended object as a single point whose motion stands for the whole — legitimate when the object's size is small against the distances and times in the problem." },
        { term: 'path length', def: "The total length actually traced by the moving point over a journey, found by summing every leg in magnitude regardless of direction; always a non-negative number." }
      ]
    },
    { kind: 'heading', text: 'Two Measures of Travel' },
    {
      kind: 'para',
      text: "Watch a walker and two different questions come naturally. How much ground did the walker actually cover, counting every step of the route? And where did the walker end up, compared with the start? The first question is answered by distance: the total path length, every metre of the route counted once, forward steps and backward steps alike. Distance is a scalar — a plain non-negative number with a unit — and it never decreases as a journey proceeds, because covering ground cannot un-cover it. Walk eight metres east and three metres west and the legs of the route are $8\\ \\text{m}$ and $3\\ \\text{m}$, so the distance is $11\\ \\text{m}$; walk in a complete circle back to your doorstep and the distance is the full circumference, however ironic the destination. Odometers measure exactly this quantity, which is why a round trip shows up on one as honest kilometres while carrying you nowhere new. When a problem says 'how far did it travel', it is asking for distance: the whole itinerary laid end to end. A pedometer counts the same way — every step credited, direction forgotten — which is why it reads fat numbers on a day of pacing back and forth."
    },
    {
      kind: 'para',
      text: "The second question is answered by displacement, and the definition deserves its own box because every sign convention of the chapter hangs off it. Displacement is the change of position: subtract the starting position from the ending position, nothing more. The walker who goes from $x_1 = 0$ out to $+8\\ \\text{m}$ and then back to $x_2 = +5\\ \\text{m}$ has displacement $\\Delta x = x_2 - x_1 = 5 - 0 = +5\\ \\text{m}$ — a signed quantity whose sign says the net progress points to the positive side and whose magnitude says the gap between start and finish is five metres. The three metres of backward walking appear nowhere in it: displacement books cancellations, not itineraries. It is a vector, meaning magnitude and direction bound together, and on our single axis the direction lives in the sign — $-3\\ \\text{m}$ of displacement is three metres of net progress toward the negative side. Displacement can be zero for a tiring round trip, positive or negative for a straight walk, and its magnitude can never exceed the distance travelled, a claim we will prove by picture and then use for the rest of the chapter. The definition also explains displacement's alias, 'change in position', and why the symbol $\\Delta x$ reads so naturally: $x$ for the coordinate, $\\Delta$ for the difference, the sign for the side."
    },
    {
      kind: 'para',
      text: "Concrete walks fix the bookkeeping better than any definition, so take the two journeys drawn in the figure below. Walk one: eight metres in the positive direction, then three metres back. Distance $= 8 + 3 = 11\\ \\text{m}$; displacement $= (+8) + (-3) = +5\\ \\text{m}$, a net five metres on the positive side. Walk two: back six, forward ten, back two — a jerky little itinerary with distance $6 + 10 + 2 = 18\\ \\text{m}$ and displacement $(-6) + (+10) + (-2) = +2\\ \\text{m}$. Notice what the displacement calculation really is: the algebra sum of the signed hops, cancellations included, while the distance is the same list of hops with signs erased and then added. Any walk, however long, is handled by exactly this pair of sums. And a round trip — out and back to the very starting point — has displacement zero no matter how far it wandered, because start and finish coincide, while its distance is the whole itinerary. Zero displacement, remember, is a full and honest answer: it says the traveller returned, not that nothing happened. Notice also the asymmetry the two sums enforce: distance grows leg by leg without ever looking back, while displacement wobbles with every hop — the odometer and the compass needle, permanently different instruments."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: displacement',
      text: "For motion from position $x_1$ to position $x_2$ on an axis, the displacement is $\\Delta x = x_2 - x_1$. It is a vector: the sign of $\\Delta x$ carries the direction along the axis, and $|\\Delta x|$ is the straight-line gap from start to finish. Distance $s$, by contrast, is the total path length — a scalar, with $s \\ge |\\Delta x|$ always."
    },
    {
      kind: 'figure',
      caption: 'One number line, two walks: walk 1 hops +8 then 3 back (distance 11, displacement +5); walk 2 hops back 6, forward 10, back 2 (distance 18, displacement +2), with the distance and displacement brackets drawn below.',
      svg: pf3ASvg(640, 320, 'Number line with two arrow-hop walks; distance bracket 18 and displacement bracket plus 2 below the axis', [
        pf3ATxt(320, 22, 'Two walks on one number line', 13, cA.tealInk),
        pf3ATxt(320, 44, 'walk 1: hop +8, then 3 back - distance 11, displacement +5', 12, cA.ink),
        pf3AArrow(285, 95, 581, 95, cA.teal, 3),
        pf3ATxt(433, 85, '+8', 12, cA.teal),
        pf3AArrow(581, 70, 470, 70, cA.orange, 3),
        pf3ATxt(525, 60, '-3', 12, cA.orange),
        pf3ACircle(285, 95, 4, cA.green),
        pf3ATxt(263, 99, 'start', 11, cA.ink, 'end'),
        pf3ACircle(470, 70, 4, cA.ink),
        pf3ATxt(470, 62, 'end at +5', 11, cA.ink),
        pf3AArrow(45, 140, 615, 140, cA.ink, 2),
        pf3ATxt(608, 126, 'position x', 11, cA.ink, 'end'),
        pf3ALine(63, 135, 63, 145, cA.ink, 1.5),
        pf3ALine(100, 135, 100, 145, cA.ink, 1.5),
        pf3ALine(137, 135, 137, 145, cA.ink, 1.5),
        pf3ALine(174, 135, 174, 145, cA.ink, 1.5),
        pf3ALine(211, 135, 211, 145, cA.ink, 1.5),
        pf3ALine(248, 135, 248, 145, cA.ink, 1.5),
        pf3ALine(285, 135, 285, 145, cA.ink, 1.5),
        pf3ALine(322, 135, 322, 145, cA.ink, 1.5),
        pf3ALine(359, 135, 359, 145, cA.ink, 1.5),
        pf3ALine(396, 135, 396, 145, cA.ink, 1.5),
        pf3ALine(433, 135, 433, 145, cA.ink, 1.5),
        pf3ALine(470, 135, 470, 145, cA.ink, 1.5),
        pf3ALine(507, 135, 507, 145, cA.ink, 1.5),
        pf3ALine(544, 135, 544, 145, cA.ink, 1.5),
        pf3ALine(581, 135, 581, 145, cA.ink, 1.5),
        pf3ATxt(63, 159, '-6', 11, cA.ink),
        pf3ATxt(100, 159, '-5', 11, cA.ink),
        pf3ATxt(137, 159, '-4', 11, cA.ink),
        pf3ATxt(174, 159, '-3', 11, cA.ink),
        pf3ATxt(211, 159, '-2', 11, cA.ink),
        pf3ATxt(248, 159, '-1', 11, cA.ink),
        pf3ATxt(285, 159, '0', 11, cA.ink),
        pf3ATxt(322, 159, '1', 11, cA.ink),
        pf3ATxt(359, 159, '2', 11, cA.ink),
        pf3ATxt(396, 159, '3', 11, cA.ink),
        pf3ATxt(433, 159, '4', 11, cA.ink),
        pf3ATxt(470, 159, '5', 11, cA.ink),
        pf3ATxt(507, 159, '6', 11, cA.ink),
        pf3ATxt(544, 159, '7', 11, cA.ink),
        pf3ATxt(581, 159, '8', 11, cA.ink),
        pf3ACircle(285, 140, 4, cA.orange),
        pf3AArrow(285, 192, 63, 192, cA.orange, 3),
        pf3ATxt(174, 184, '-6', 12, cA.orange),
        pf3AArrow(63, 220, 433, 220, cA.teal, 3),
        pf3ATxt(248, 210, '+10', 12, cA.teal),
        pf3AArrow(433, 246, 359, 246, cA.orange, 3),
        pf3ATxt(396, 238, '-2', 12, cA.orange),
        pf3ACircle(285, 192, 4, cA.green),
        pf3ATxt(285, 178, 'start', 11, cA.ink),
        pf3ACircle(359, 246, 4, cA.ink),
        pf3ATxt(420, 264, 'end at +2', 11, cA.ink),
        pf3ATxt(540, 199, 'walk 2', 12, cA.ink),
        pf3ALine(63, 278, 63, 290, cA.amber, 2),
        pf3ALine(433, 278, 433, 290, cA.amber, 2),
        pf3ALine(63, 284, 433, 284, cA.amber, 2.5),
        pf3ATxt(248, 279, 'distance = 6 + 10 + 2 = 18', 11, cA.amber),
        pf3ALine(285, 298, 285, 310, cA.green, 2),
        pf3ALine(359, 298, 359, 310, cA.green, 2),
        pf3ALine(285, 304, 359, 304, cA.green, 2.5),
        pf3ATxt(368, 308, 'displacement = +2', 11, cA.green, 'start')
      ])
    },
    {
      kind: 'table',
      caption: 'The distance-displacement census for three walks on the axis: distance adds magnitudes, displacement adds signs.',
      head: ['Walk (signed hops)', 'Distance', 'Displacement'],
      rows: [
        ['+8, -3', '11 m', '+5 m'],
        ['-6, +10, -2', '18 m', '+2 m'],
        ['+6, -6 (round trip)', '12 m', '0']
      ]
    },
    { kind: 'heading', text: 'The Origin Does Not Matter' },
    {
      kind: 'para',
      text: "Here is a property of displacement that elevates it above mere bookkeeping: it does not care where you put the origin. Suppose a walker starts $100\\ \\text{m}$ on the negative side of an origin and finishes $400\\ \\text{m}$ on the positive side, so that $x_1 = -100\\ \\text{m}$ and $x_2 = +400\\ \\text{m}$, and the displacement is $\\Delta x = 400 - (-100) = +500\\ \\text{m}$. Now slide the origin $300\\ \\text{m}$ toward the negative side: every position in the problem grows by $+300$, so the same two physical places are now labelled $x_1 = +200\\ \\text{m}$ and $x_2 = +700\\ \\text{m}$. Recompute: $\\Delta x = 700 - 200 = +500\\ \\text{m}$, the same displacement to the metre. The subtraction swallowed the shift, because the shift entered both positions equally and cancelled in the difference. Position is an address, and addresses depend on the postal system; displacement is a difference of addresses, and differences are postal-system-independent. Examiners like to check exactly this, handing you positions quoted from an unfamiliar origin and expecting the familiar displacement to fall out anyway. The rule behind the trick is worth one line of symbols: shifting the origin by $c$ replaces every position $x$ with $x + c$, and the $c$ cancels between $x_2$ and $x_1$ — which is why the invariance is exact, not approximate."
    },
    {
      kind: 'para',
      text: "The invariance has practical teeth. It means you may place the origin wherever the arithmetic is friendliest — at the start of the motion is the usual choice, making $x_1 = 0$ and the displacement just $x_2$ — and it means two students who choose different origins for the same journey must get the same displacement, even though their position values differ by exactly the shift. It also explains why physics problems quote position relative to something: the phrase is declaring the origin, and quoting positions without one is like giving a street address with no city. Distances, too, are origin-independent, since adding a constant to every position cannot change how much ground was covered; what depends on the origin is only the position values themselves, and their signs. Two students, two origins, one displacement: the principle is the same one that lets surveyors disagree about sea level while agreeing perfectly about the height of a hill. A caution completes the section. Once you have declared an origin and a positive direction, the signs of all your positions are committed, and a mid-problem switch — treating $-100\\ \\text{m}$ as 'a hundred metres away' in one line and as a signed coordinate in the next — is the classic sign error of this chapter. Declare the frame, then obey it."
    },
    { kind: 'heading', text: 'When the Path Curves' },
    {
      kind: 'para',
      text: "Everything so far lived on one straight line, where the path and the straight gap are built from the same stretches. Let the path bend, and the two measures pull apart in a way the number line cannot show. A taxi goes five kilometres north, turns, and goes twelve kilometres east. The distance is easy: $5 + 12 = 17\\ \\text{km}$ of road, and the odometer agrees. The displacement, though, is the straight-line gap from the starting corner to the finishing corner, and on a map that gap is the third side of a right triangle whose legs are five and twelve. Pythagoras settles it: the gap is $\\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\ \\text{km}$, its components running twelve east and five north of the start. A map, a ruler and the Pythagorean relation are the only tools the crow needs, and the same three tools will handle every perpendicular-leg problem in the exercises below. Distance seventeen, displacement thirteen: the passengers travelled the larger number while the crow enjoyed the smaller. The general law is worth a box, because it holds for every motion of every particle, curved or straight, in this chapter and far beyond it."
    },
    {
      kind: 'derivation',
      title: 'From road legs to the straight gap',
      statement: "A journey of two perpendicular legs has a road distance equal to the leg sum, but its displacement is the hypotenuse of the triangle the legs make.",
      steps: [
        { label: 'Split', formula: 'a = 5\\ \\text{km}, \\quad b = 12\\ \\text{km}', explanation: "Split the journey into its perpendicular legs: five kilometres north and twelve kilometres east." },
        { label: 'Take the straight gap', formula: '|\\Delta x| = \\sqrt{a^2 + b^2} = \\sqrt{5^2 + 12^2}\\ \\text{km}', explanation: "The displacement magnitude is the hypotenuse of the right triangle formed by the legs, so Pythagoras converts legs into the straight-line gap." },
        { label: 'Check', formula: '\\sqrt{25 + 144} = \\sqrt{169} = 13', explanation: "The arithmetic lands on a perfect square — thirteen kilometres, the famous 5-12-13 triangle — and the hypotenuse is indeed shorter than the leg sum." },
        { label: 'Compare', formula: 's = 5 + 12 = 17\\ \\text{km} > 13\\ \\text{km}', explanation: "The road distance exceeds the straight gap by four kilometres: the measurable price of the corner." }
      ],
      result: "Perpendicular legs combine by Pythagoras for displacement and by plain addition for distance: 17 km of road, 13 km of straight gap."
    },
    {
      kind: 'para',
      text: "Two further exhibits fix the pattern. A runner completes a semicircular track of radius $R = 50\\ \\text{m}$, from one end of the diameter to the other. The path is half a circumference, so the distance is $\\pi R \\approx 157.08\\ \\text{m}$, while the displacement is the diameter itself, $2R = 100\\ \\text{m}$, straight across the field the runner never crossed; the ratio of the two is about $1.57$, and it is the curvature of the path that inflates it. Meanwhile a city walker who goes three blocks north and four blocks east covers $7\\ \\text{km}$ of pavement but sits $5\\ \\text{km}$ from the start — the tidy 3-4-5 triangle of every surveyor, a city version of the taxi with the same moral. Curves and corners make distance and displacement disagree, and the disagreement is not an error in either measure. They answer different questions, the odometer's question and the crow's question, and the gap between the answers measures how much of the path was spent, so to speak, on not going straight. Keep this section's three ratios in one pocket — $1$ for the straight walk, $1.31$ for the taxi, $1.57$ for the semicircle — a small ladder that prices bends and reversals at a glance."
    },
    {
      kind: 'para',
      text: "The ratio register makes the comparison quantitative. For the taxi, distance divided by the magnitude of displacement is $17/13 \\approx 1.31$; for the semicircle it is $157.08/100 \\approx 1.57$; for a round trip it runs away, since the displacement has fallen to zero while the distance has not. The ratio equals exactly $1$ for precisely one kind of motion: straight-line motion with no reversal — Scene 1 in the figure below. Every bend in the path pushes the ratio above one, and every reversal pushes it further, because both convert travel into something the displacement books as cancellation or detour. This makes the ratio a quick diagnostic in problems: compute it, and if it is not $1$ you know the path bent or a reversal happened; if a claimed straight-line walk produces a ratio above one, someone's arithmetic is wrong. Keep the inequality and its equality case in view — the next figure draws all three scenes so you can see the law rather than memorise it. The register also explains why 'as the crow flies' is a discount phrase in everyday speech: it names the displacement, and the discount is exactly the ratio above one."
    },
    {
      kind: 'figure',
      caption: 'Three scenes, one law: on a straight unreversed leg distance equals displacement (6 = 6); a reversal inflates distance to 11 against displacement +5; perpendicular taxi legs give 17 by road against 13 straight across.',
      svg: pf3ASvg(640, 380, 'Three stacked panels: straight walk, reversal walk with brackets, and the 5-12-13 taxi triangle', [
        pf3ABox(28, 16, 584, 96, cA.paper, cA.sep),
        pf3ATxt(320, 38, 'Scene 1 - one straight leg, no reversal', 12, cA.tealInk),
        pf3ATxt(320, 54, 'distance = |displacement| = 6', 11, cA.ink),
        pf3ATxt(305, 70, 'one leg: +6', 11, cA.teal),
        pf3AArrow(130, 78, 480, 78, cA.teal, 3),
        pf3ACircle(130, 78, 4, cA.green),
        pf3ACircle(480, 78, 4, cA.ink),
        pf3AArrow(70, 90, 570, 90, cA.ink, 2),
        pf3ALine(130, 84, 130, 96, cA.ink, 1.5),
        pf3ALine(480, 84, 480, 96, cA.ink, 1.5),
        pf3ATxt(122, 106, '0', 11, cA.ink, 'end'),
        pf3ATxt(488, 106, '+6', 11, cA.ink, 'start'),
        pf3ABox(28, 120, 584, 130, cA.paper, cA.sep),
        pf3ATxt(320, 142, 'Scene 2 - one reversal on the line', 12, cA.tealInk),
        pf3ATxt(284, 158, '+8', 11, cA.teal),
        pf3AArrow(180, 166, 388, 166, cA.teal, 3),
        pf3ACircle(180, 166, 4, cA.green),
        pf3AArrow(388, 186, 310, 186, cA.orange, 3),
        pf3ACircle(310, 186, 4, cA.ink),
        pf3ATxt(349, 204, '-3', 11, cA.orange),
        pf3AArrow(70, 212, 570, 212, cA.ink, 2),
        pf3ALine(180, 206, 180, 218, cA.ink, 1.5),
        pf3ALine(310, 206, 310, 218, cA.ink, 1.5),
        pf3ALine(388, 206, 388, 218, cA.ink, 1.5),
        pf3ATxt(180, 202, '0', 11, cA.ink),
        pf3ALine(180, 218, 180, 230, cA.green, 2),
        pf3ALine(310, 218, 310, 230, cA.green, 2),
        pf3ALine(180, 224, 310, 224, cA.green, 2.5),
        pf3ATxt(320, 227, 'displacement = +5', 11, cA.green, 'start'),
        pf3ALine(180, 234, 180, 246, cA.amber, 2),
        pf3ALine(388, 234, 388, 246, cA.amber, 2),
        pf3ALine(180, 240, 388, 240, cA.amber, 2.5),
        pf3ATxt(398, 245, 'distance = 11', 11, cA.amber, 'start'),
        pf3ABox(28, 258, 584, 114, cA.paper, cA.sep),
        pf3ATxt(320, 278, 'Scene 3 - perpendicular legs: the taxi triangle', 12, cA.tealInk),
        pf3ATxt(320, 292, 'path 5 + 12 = 17 by road, displacement 13 straight', 11, cA.ink),
        pf3ALine(150, 356, 150, 316, cA.amber, 3),
        pf3ACircle(150, 316, 3, cA.amber),
        pf3ALine(150, 316, 410, 316, cA.amber, 3),
        pf3ACircle(410, 316, 3, cA.amber),
        pf3ALine(150, 356, 410, 316, cA.red, 2.5, '7,5'),
        pf3ALine(160, 316, 160, 326, cA.tealInk, 1.5),
        pf3ALine(160, 326, 150, 326, cA.tealInk, 1.5),
        pf3ACircle(150, 356, 4, cA.green),
        pf3ACircle(410, 316, 4, cA.ink),
        pf3ATxt(140, 340, '5 km north', 11, cA.amber, 'end'),
        pf3ATxt(142, 360, 'start', 11, cA.ink, 'end'),
        pf3ATxt(280, 308, '12 km east', 11, cA.amber),
        pf3ATxt(418, 320, 'finish', 11, cA.ink, 'start'),
        pf3ATxt(320, 362, 'displacement 13 km', 11, cA.red, 'start')
      ])
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Insight: the golden inequality',
      text: "For any journey whatsoever, distance $\\ge$ magnitude of displacement, with equality exactly when the motion is straight-line without reversal. Every bend and every reversal drives the two apart; a round trip drives the ratio to infinity, as the displacement dies to zero while the distance stands. The inequality is the one-line summary of this lesson, and the equality case is the only situation in which path length and straight gap may be swapped without comment."
    },
    { kind: 'heading', text: 'Average Speed vs Average Velocity' },
    {
      kind: 'para',
      text: "Divide the two measures of travel by the time taken and you get the two averages that open the door to rates. Average speed is total distance over total time — the odometer's quantity per hour — and average velocity is displacement over total time, sign and direction included. They agree when the motion never reverses, because then distance and displacement grow together, and they part company the moment the walker turns around. Watch it happen with real numbers: a walker strides $60\\ \\text{m}$ out along a straight path, pauses to admire the view, and walks $20\\ \\text{m}$ straight back, all of it taking $16\\ \\text{s}$. The distance is $60 + 20 = 80\\ \\text{m}$ and the displacement is $60 - 20 = +40\\ \\text{m}$ toward the outward side. Before dividing, notice the pattern of the last section repeating itself at a higher level: the same journey feeds two different numerators over one shared clock, and no single number can report both stories at once. The pause is doing quiet work too: time spent standing still counts in the denominator of both averages, which is why averages forgive nothing and why the clock must be read to the very end of the journey."
    },
    {
      kind: 'para',
      text: "Now divide, and keep the clock honest: the $16\\ \\text{s}$ owns the whole outing, pause included. The average speed is $80/16 = 5.0\\ \\text{m/s}$, and the average velocity is $40/16 = 2.5\\ \\text{m/s}$ outward. The verdict line is worth writing in full: distance over time measures how fast ground was covered, displacement over time measures how fast and which way the position changed, and on this reversal the first answer is exactly twice the second — five against two and a half. Neither number is the correct one; they answer different questions, and the skill of this chapter is hearing which question was asked. An odometer and a stopwatch between them produce average speed; a map, two flags and the same stopwatch produce average velocity. Notice too what the reversal did to the bookkeeping: the final leg subtracted inside the displacement, which is why the average velocity points outward despite the homeward sprint at the end — the walk finished $40\\ \\text{m}$ from where it began, and that is all the displacement knows. The next lesson converts these averages into moment-by-moment rates, but the totals-first habit starts here. When you meet a journey in a problem, build the two numerators first and divide once each — the discipline that keeps speed and velocity from being blended into a meaningless middle quantity."
    },
    {
      kind: 'example',
      title: '60 m out, 20 m back, all in 16 s',
      steps: [
        "Split the journey: $60\\ \\text{m}$ outward, then $20\\ \\text{m}$ back along the same line; the clock reads $16\\ \\text{s}$ for everything, the pause included.",
        "Take the two numerators: distance $s = 60 + 20 = 80\\ \\text{m}$; displacement $\\Delta x = 60 - 20 = +40\\ \\text{m}$, sign toward the outward side.",
        "So, the averages are $\\frac{80}{16} = 5.0\\ \\text{m/s}$ for speed and $\\frac{40}{16} = 2.5\\ \\text{m/s}$ for velocity, both over the same $16\\ \\text{s}$.",
        "Check: the speed beats the velocity's magnitude exactly because the $20\\ \\text{m}$ of return travel cancelled inside $\\Delta x$ but not inside $s$ — the pair 5.0 against 2.5 is the reversal made visible."
      ],
      answer: "Average speed 5.0 m/s; average velocity 2.5 m/s outward"
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Warn: average speed is not the size of average velocity',
      text: "On any journey with a reversal, the average speed exceeds the magnitude of the average velocity — here $5.0$ against $2.5\\ \\text{m/s}$ — and the two are equal only when the motion never reverses. Never mix the numerators either: each average keeps its own measure over the same honest clock, distance over time for speed, displacement over time for velocity, $16\\ \\text{s}$ including the pause. Averaging the two leg rates instead of dividing totals builds a third, wrong number, so compute totals first and divide once."
    },
    { kind: 'heading', text: 'Scalars and Vectors at First Pass' },
    {
      kind: 'para',
      text: "Distance and displacement differ in kind, not just in value, and the difference names the two great families of quantities in mechanics. A scalar is a quantity fully specified by a magnitude with a unit: distance, mass, time, temperature, energy. A vector is a quantity that demands a magnitude and a direction together: displacement now, and later velocity, acceleration and force. Five metres is a complete answer to 'how far did you walk' and an incomplete answer to 'where did you end up relative to your start' — for the second question, five metres where? is the examiner's instant follow-up. On our single axis the direction compresses into a sign, which is why this chapter can run on signed numbers alone, but the idea of direction is bigger than the sign: the taxi's displacement needs 'thirteen kilometres, twelve east and five north of the start', and a sign cannot carry all of that. Vectors obey their own algebra — addition by geometry, the law that made the taxi's legs give thirteen rather than seventeen — and that algebra is developed properly in section 3.6. Today we need only the classification, and the habit it enforces. The habit has a one-line test: ask whether the quantity would survive a mirror flip of the axis — distance, mass and time survive unchanged, while displacement, velocity and force come back with a minus sign, which is precisely what direction means on an axis."
    },
    {
      kind: 'para',
      text: "The craft consequence is simple enough to be an examination law: whenever a question asks for a vector quantity, the direction must travel with the magnitude, or the answer is half-finished and half-marked. 'Distance $11\\ \\text{m}$' is complete, because distance is a scalar; 'displacement $11\\ \\text{m}$' is not, because displacement is a vector and the axis direction must be stated — $+11\\ \\text{m}$ with the positive side declared, or '$11\\ \\text{m}$ east'. The same duty will follow velocity and acceleration in the next lessons, so build the reflex here where the arithmetic is easiest. A second reflex pairs with it: when a problem describes a journey, compute both measures even if only one is requested, because the pair cross-checks each other — the distance must be at least the displacement's magnitude, and equal to it only on straight, unreversed paths. If your two numbers violate that, one of them is wrong, and you will catch the error before the examiner does. Examiners award the pair, not the half; the quiz and exercises below drill exactly this habit until the direction rides along automatically. With the pair in hand, the next lesson can define its rates as ratios of these very quantities, and the whole chapter inherits the sign discipline set here."
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam habit: state the pair',
      text: "For any journey asked about, give distance as a plain magnitude ('distance $11\\ \\text{m}$') and displacement as magnitude plus direction ('displacement $11\\ \\text{m}$ east', or $\\Delta x = +11\\ \\text{m}$ with the axis declared). A vector answer without its direction earns half marks at best, and a distance quoted as if it were a displacement is a sign error in disguise. If only one of the pair is asked for, compute both anyway and quote the requested one — the unchecked partner is your private arithmetic audit."
    },
    {
      kind: 'quiz',
      items: [
        {
          q: "A walker goes 8 m east, then 3 m west, along a straight line. What is the walker's displacement?",
          options: ['11 m east', '5 m east', '11 m west', '5 m west'],
          answer: 1,
          explain: "Displacement is the signed sum of the hops: plus 8 plus minus 3 gives +5, so 5 m east. The 11 m figure is the distance, the odometer's answer; the westward options reverse the sign; and the reversal cancels inside displacement while adding inside distance."
        },
        {
          q: "Which statement about the two measures is true for every possible journey?",
          options: ['Distance can decrease partway through a walk', 'Displacement always has magnitude equal to the distance', 'Displacement is a scalar and distance is a vector', 'Distance is a scalar and never negative; displacement is a vector that can be zero or negative'],
          answer: 3,
          explain: "Distance is total path length, a scalar that never decreases and never goes negative. Displacement is the signed change of position, a vector that can be zero (a round trip) or negative (net progress the other way), and its magnitude can never exceed the distance."
        },
        {
          q: "A taxi drives 5 km north, then 12 km east. The magnitude of its displacement is:",
          options: ['13 km', '17 km', '12 km', '25 km'],
          answer: 0,
          explain: "The legs are perpendicular, so the straight gap is the hypotenuse of a 5-12-13 right triangle: root of 25 plus 144 is root of 169, which is 13 km. The 17 km figure is the road distance along the legs, not the straight-line gap from start to finish."
        },
        {
          q: "A walker goes 60 m out along a path and 20 m straight back, taking 16 s in all. The average velocity for the whole outing is:",
          options: ['5.0 m/s outward', '80 m/s outward', '2.5 m/s outward', '4.0 m/s outward'],
          answer: 2,
          explain: "Average velocity is displacement over time: 60 minus 20 is 40 m, and 40 over 16 gives 2.5 m/s outward. The 5.0 m/s figure is the average speed — distance 80 m over the same 16 s — because the reversal drives the two averages apart."
        },
        {
          q: "A runner travels half a circular track of radius 50 m, from one end of a diameter to the other. The displacement is:",
          options: ['157.08 m along the track', '100 m straight across the diameter', '50 m along the radius', '314 m around the full circle'],
          answer: 1,
          explain: "Half a circumference is pi times R, about 157.08 m, but that is the distance along the path. Displacement is the straight gap from start to finish: the diameter, 2 times R = 100 m, pointing across the field the runner never crossed."
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Practise the pair: distance with displacement',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: "A marker sits at $x_1 = -6\\ \\text{m}$ on an axis and is moved to $x_2 = +4\\ \\text{m}$. Find the displacement and state what the sign means.",
              solution: [
                "Split: read the two positions, $x_1 = -6\\ \\text{m}$ and $x_2 = +4\\ \\text{m}$.",
                "Take the difference: $\\Delta x = x_2 - x_1 = 4 - (-6) = +10\\ \\text{m}$.",
                "Check the sign arithmetic: subtracting a negative adds the magnitude, $4 + 6 = 10$.",
                "So, the displacement is $+10\\ \\text{m}$ — ten metres of net progress toward the positive side. Reversing the move would give $-10\\ \\text{m}$, the same gap with the opposite direction."
              ],
              answer: "displacement +10 m, toward the positive side"
            },
            {
              q: "A student walks $+8\\ \\text{m}$ along an axis, then 3 m back. Compute the distance and the displacement.",
              solution: [
                "Split the walk into legs: $+8\\ \\text{m}$ then $-3\\ \\text{m}$.",
                "Take the distance as the sum of magnitudes: $8 + 3 = 11\\ \\text{m}$, never negative.",
                "Take the displacement as the signed sum: $(+8) + (-3) = +5\\ \\text{m}$.",
                "So, distance $11\\ \\text{m}$ and displacement $+5\\ \\text{m}$: the reversal cancelled three metres inside the displacement but not inside the distance."
              ],
              answer: "distance 11 m; displacement +5 m"
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: "A delivery robot rolls $-6\\ \\text{m}$, then $+10\\ \\text{m}$, then $-2\\ \\text{m}$ along a straight aisle. Find its distance and displacement, and sketch the walk with brackets.",
              solution: [
                "Split the trip into signed legs: $-6$, $+10$, $-2$, all in metres.",
                "Take the distance as the sum of magnitudes: $6 + 10 + 2 = 18\\ \\text{m}$.",
                "Take the displacement as the signed sum: $(-6) + (+10) + (-2) = +2\\ \\text{m}$.",
                "Check on the number line: from 0 the robot reaches $-6$, then $+4$, then $+2$ — the figure confirms the bracket of 18 against the net landing at $+2$.",
                "So, the robot ends 2 m on the positive side of its start after rolling 18 m of aisle."
              ],
              answer: "distance 18 m; displacement +2 m",
              figures: [
                {
                  caption: 'Number line for the walk -6, +10, -2: the distance bracket sums to 18 and the displacement bracket lands at +2.',
                  svg: pf3ASvg(560, 200, 'Number line walk with distance bracket 18 and displacement bracket plus 2', [
                    pf3AArrow(40, 120, 520, 120, cA.ink, 2),
                    pf3ALine(58, 114, 58, 126, cA.ink, 1.5),
                    pf3ALine(186, 114, 186, 126, cA.ink, 1.5),
                    pf3ALine(250, 114, 250, 126, cA.ink, 1.5),
                    pf3ALine(314, 114, 314, 126, cA.ink, 1.5),
                    pf3ALine(378, 114, 378, 126, cA.ink, 1.5),
                    pf3ATxt(58, 138, '-6', 11, cA.ink),
                    pf3ATxt(186, 138, '-2', 11, cA.ink),
                    pf3ATxt(250, 138, '0', 11, cA.ink),
                    pf3ATxt(314, 138, '+2', 11, cA.ink),
                    pf3ATxt(378, 138, '+4', 11, cA.ink),
                    pf3AArrow(250, 70, 58, 70, cA.orange, 2.5),
                    pf3ATxt(154, 62, '-6', 11, cA.orange),
                    pf3AArrow(58, 95, 378, 95, cA.teal, 2.5),
                    pf3ATxt(218, 87, '+10', 11, cA.teal),
                    pf3AArrow(378, 115, 314, 115, cA.orange, 2.5),
                    pf3ATxt(346, 133, '-2', 11, cA.orange),
                    pf3ACircle(250, 70, 4, cA.green),
                    pf3ACircle(314, 115, 4, cA.ink),
                    pf3ALine(58, 154, 58, 166, cA.amber, 2),
                    pf3ALine(378, 154, 378, 166, cA.amber, 2),
                    pf3ALine(58, 160, 378, 160, cA.amber, 2.5),
                    pf3ATxt(390, 164, 'distance = 6 + 10 + 2 = 18', 11, cA.amber, 'start'),
                    pf3ALine(250, 172, 250, 184, cA.green, 2),
                    pf3ALine(314, 172, 314, 184, cA.green, 2),
                    pf3ALine(250, 178, 314, 178, cA.green, 2.5),
                    pf3ATxt(322, 182, 'displacement = +2', 11, cA.green, 'start')
                  ])
                }
              ]
            },
            {
              q: "One student quotes a journey as $x_1 = +200\\ \\text{m}$ to $x_2 = +700\\ \\text{m}$. A second student, using an origin $300\\ \\text{m}$ further toward the negative side, records the same journey. Show that both get the same displacement.",
              solution: [
                "Split: the first student computes $\\Delta x = 700 - 200 = +500\\ \\text{m}$.",
                "The second student's origin sits $300\\ \\text{m}$ nearer the negative side, so every position grows by $+300$: the same places are labelled $x_1 = -100\\ \\text{m}$ and $x_2 = +400\\ \\text{m}$.",
                "Take the difference: $\\Delta x = 400 - (-100) = +500\\ \\text{m}$.",
                "Check: the $+300$ shift entered both positions equally and cancelled in the subtraction.",
                "Hence displacement is independent of the origin — $+500\\ \\text{m}$ on every postal system, though the position values differ."
              ],
              answer: "+500 m from either origin"
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: "A taxi goes $5\\ \\text{km}$ north, turns, and drives $12\\ \\text{km}$ east. Find the distance and the magnitude of the displacement.",
              solution: [
                "Split the ride into perpendicular legs: $5\\ \\text{km}$ north, $12\\ \\text{km}$ east.",
                "Take the road total: $5 + 12 = 17\\ \\text{km}$ of driving — the distance.",
                "Take the straight gap by Pythagoras: $\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\ \\text{km}$ — the displacement magnitude.",
                "Check against the triangle in the figure: the hypotenuse 13 must be shorter than the leg sum 17, and it is; the direction runs 12 east and 5 north of the start.",
                "So, distance $17\\ \\text{km}$, displacement $13\\ \\text{km}$ across the diagonal."
              ],
              answer: "distance 17 km; displacement 13 km (12 east, 5 north of the start)",
              figures: [
                {
                  caption: 'The taxi trip in miniature: 5 km north then 12 km east by road (17 km), but 13 km straight from start to finish.',
                  svg: pf3ASvg(320, 210, 'Mini taxi triangle: legs 5 and 12 kilometres, straight gap 13 kilometres', [
                    pf3ALine(90, 170, 90, 120, cA.amber, 3),
                    pf3ACircle(90, 120, 3, cA.amber),
                    pf3ALine(90, 120, 210, 120, cA.amber, 3),
                    pf3ACircle(210, 120, 3, cA.amber),
                    pf3ALine(90, 170, 210, 120, cA.red, 2.5, '6,4'),
                    pf3ALine(98, 120, 98, 128, cA.tealInk, 1.5),
                    pf3ALine(98, 128, 90, 128, cA.tealInk, 1.5),
                    pf3ACircle(90, 170, 4, cA.green),
                    pf3ACircle(210, 120, 4, cA.ink),
                    pf3ATxt(82, 148, '5 km north', 11, cA.amber, 'end'),
                    pf3ATxt(82, 176, 'start', 11, cA.ink, 'end'),
                    pf3ATxt(150, 112, '12 km east', 11, cA.amber),
                    pf3ATxt(218, 124, 'finish', 11, cA.ink, 'start'),
                    pf3ATxt(150, 162, 'displacement 13 km', 11, cA.red)
                  ])
                }
              ]
            },
            {
              q: "A runner goes from one end of the diameter of a circular field to the other along the semicircular track, which has radius $50\\ \\text{m}$. Find the distance and the displacement.",
              solution: [
                "Split the motion: the path is half a circumference; the straight gap is the diameter.",
                "Take the distance: $\\pi R = \\pi \\times 50 \\approx 157.08\\ \\text{m}$ of track.",
                "Take the displacement: $2R = 2 \\times 50 = 100\\ \\text{m}$, straight across the field.",
                "Check the golden inequality: $157.08 \\ge 100$, with ratio about $1.57$ recording the curvature.",
                "So, about $157.08\\ \\text{m}$ of running for $100\\ \\text{m}$ of net progress."
              ],
              answer: "distance about 157.08 m; displacement 100 m"
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: "A walker strides $60\\ \\text{m}$ out along a straight path and $20\\ \\text{m}$ back, the whole outing taking $16\\ \\text{s}$. Compute the average speed and the average velocity.",
              solution: [
                "Split: distance $= 60 + 20 = 80\\ \\text{m}$; displacement $= 60 - 20 = +40\\ \\text{m}$; the clock holds $16\\ \\text{s}$ for everything, pause included.",
                "Take the speed: $80/16 = 5.0\\ \\text{m/s}$.",
                "Take the velocity: $40/16 = 2.5\\ \\text{m/s}$ outward.",
                "Check: the speed beats the velocity's magnitude exactly because the return leg cancelled inside the displacement but not inside the distance.",
                "So, $5.0\\ \\text{m/s}$ of ground covered against $2.5\\ \\text{m/s}$ of net outward progress — the reversal made visible."
              ],
              answer: "average speed 5.0 m/s; average velocity 2.5 m/s outward"
            },
            {
              q: "For the taxi trip of L3 ($5\\ \\text{km}$ north then $12\\ \\text{km}$ east), compute the ratio of distance to the magnitude of displacement, and state for which motion this ratio equals exactly 1.",
              solution: [
                "Split: the trip has distance $17\\ \\text{km}$ and displacement magnitude $13\\ \\text{km}$.",
                "Take the ratio: $17/13 \\approx 1.31$.",
                "Check: the ratio exceeds 1 because the path bends at a right angle; the semicircle, bending everywhere, scores about $1.57$.",
                "Hence the ratio equals exactly 1 only for straight-line motion with no reversal, where the path and the gap coincide.",
                "So, quote $\\approx 1.31$ for the taxi, and reserve $1$ for the straight, unreversed walk."
              ],
              answer: "17/13 = about 1.31; exactly 1 only for straight-line, no-reversal motion"
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: "Two journeys on the same axis both end with displacement $+10\\ \\text{m}$: journey A goes from $x = -6\\ \\text{m}$ to $x = +4\\ \\text{m}$; journey B goes from $x = -2\\ \\text{m}$ to $x = +8\\ \\text{m}$. Verify both, and explain what stays the same and what differs.",
              solution: [
                "Split: journey A has $\\Delta x = 4 - (-6) = +10\\ \\text{m}$.",
                "Journey B has $\\Delta x = 8 - (-2) = +10\\ \\text{m}$.",
                "Check: same displacement, different absolute addresses — $\\Delta x$ reads only the difference of positions, never their location along the axis.",
                "So, the two journeys make identical net progress even though they happen at different addresses; distances could still differ if either path wandered, which the origin-blind displacement would never record."
              ],
              answer: "both give delta x = +10 m; displacement is origin-blind"
            },
            {
              q: "A city walker goes $3\\ \\text{km}$ north, then $4\\ \\text{km}$ east. Compute the distance and the displacement, and compare with the taxi's 5-12-13 trip.",
              solution: [
                "Split into perpendicular legs: $3\\ \\text{km}$ north, $4\\ \\text{km}$ east.",
                "Take the pavement total: $3 + 4 = 7\\ \\text{km}$ — the distance.",
                "Take the straight gap: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\ \\text{km}$ — the displacement, the classic 3-4-5 triangle.",
                "Check: the same Pythagoras move as the taxi's 5-12-13, with smaller legs; the ratio $7/5 = 1.4$ sits between the taxi's 1.31 and the semicircle's 1.57.",
                "So, $7\\ \\text{km}$ walked and $5\\ \\text{km}$ from the start."
              ],
              answer: "distance 7 km; displacement 5 km"
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: "The taxi of L3 completes its $5\\ \\text{km}$ north, $12\\ \\text{km}$ east trip, then drives $12\\ \\text{km}$ due west. Find the total distance and the final displacement from the start.",
              solution: [
                "Split into three legs: $5\\ \\text{km}$ north, $12\\ \\text{km}$ east, $12\\ \\text{km}$ west.",
                "Take the distance: $5 + 12 + 12 = 29\\ \\text{km}$ of road.",
                "Take the displacement by ledgers: east and west cancel, $+12 - 12 = 0$, while the northward $5\\ \\text{km}$ stands, so the net position is $5\\ \\text{km}$ north of the start.",
                "Check: after two legs the taxi sat $13\\ \\text{km}$ out along the diagonal; the westward leg pulled it back toward the north-south line but not to the start.",
                "Hence distance $29\\ \\text{km}$, displacement $5\\ \\text{km}$ due north — and note how the round-trip-like cancellation shrank the displacement while the distance grew."
              ],
              answer: "distance 29 km; displacement 5 km due north"
            },
            {
              q: "Prove the golden inequality — distance at least the magnitude of displacement — for two-leg journeys, and show both equality and strict inequality using walks from this lesson.",
              solution: [
                "Split the claim: for legs $a$ then $b$ on a line, distance $= |a| + |b|$ and displacement magnitude $= |a + b|$.",
                "Take the triangle inequality: $|a + b| \\le |a| + |b|$, with equality exactly when $a$ and $b$ carry the same sign — that is, no reversal.",
                "Check with the lesson's walks: $+8$ then $-3$ gives $11 > 5$, strict, because of the reversal; $+8$ then $+3$ would give $11 = 11$, equality, no reversal.",
                "Perpendicular legs obey it too, by the taxi: $17 > 13$, since a hypotenuse is shorter than the leg sum.",
                "Hence distance is at least the magnitude of displacement for every journey, with equality iff the path is straight and unreversed — the whole lesson in one line."
              ],
              answer: "distance >= magnitude of displacement, equality iff straight-line with no reversal"
            }
          ]
        }
      ]
    }
  ]
}


/* ================================================================== */
/* lesson 3.1 — from docs/research/pf-ch03-wip/part-pf302.ts */
/* ================================================================== */

const cB = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fB = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf3BTxt = (x: number, y: number, s: string, size = 13, color = cB.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fB}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf3BLine = (x1: number, y1: number, x2: number, y2: number, color = cB.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf3BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf3BCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf3BArrow = (x1: number, y1: number, x2: number, y2: number, color = cB.ink, w = 2.5): string =>
  pf3BLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf302: Lesson = {
  id: 'pf-speed-velocity-acceleration',
  number: '3.2',
  title: 'Speed, Velocity and Acceleration',
  concepts: ['average speed', 'average velocity', 'instantaneous velocity', 'acceleration', 'deceleration', 'rate of change'],
  objectives: [
    "Compute average speed and average velocity from multi-leg journeys, choosing correctly between the equal-distance harmonic rule $\\frac{2v_1v_2}{v_1+v_2}$ and the equal-time arithmetic mean.",
    "Convert between km/h and m/s fluently by dividing or multiplying by 3.6, and carry units through every rate calculation without dropping them.",
    "Read instantaneous velocity as the limit of shrinking chord slopes on a position-time graph, and evaluate it for simple position functions such as $x(t) = 5t^2 - 2t$.",
    "Define acceleration as the rate of change of velocity, compute it with sign from $a = \\frac{\\Delta v}{\\Delta t}$, and separate deceleration from mere 'slowing' language.",
    "Interpret a position function completely: where velocity vanishes, where the object reverses, and why the acceleration at a reversal is not zero."
  ],
  sources: ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
  blocks: [
    { kind: 'heading', text: 'Dividing by Time' },
    {
      kind: 'para',
      text: "Section 3.1 left us holding two careful distinctions: distance travelled versus displacement, the former a plain path length and the latter a signed change of position. This lesson divides both by time, and that single act of division creates the whole family of quantities that kinematics lives on. Divide the distance travelled by the time taken and you get the average speed, a positive number that says how fast the path was covered. Divide the displacement by the time taken and you get the average velocity, a signed quantity that says how fast and in which direction the position changed. Both are rates of change, which is a phrase worth pausing over: a rate always records how much of something accumulates per unit of something else, and in kinematics that something else is almost always time. Every quantity in this lesson, and indeed in the next several chapters, is a fraction with time sitting in the denominator, so the habit of asking 'per what?' is the single most useful reflex you can build today. The reflex is also the honest cure for a common anxiety: rates look like a crowd of new quantities because textbooks name each fraction separately, yet the names all share one skeleton, an amount collected in the numerator and a clock in the denominator. Speed and velocity, and soon acceleration, differ only in what sits above the line and in whether the sign survives the journey. When later chapters ask how quickly momentum, charge or heat flows, the grammar will already be yours, because nothing new enters except the numerator."
    },
    {
      kind: 'para',
      text: "The definitions look innocent but they carry real content, so let us walk one concrete journey before generalising. A cyclist rides $600\\ \\text{m}$ due east in $120\\ \\text{s}$, rests for $60\\ \\text{s}$, then rides $600\\ \\text{m}$ due west in $150\\ \\text{s}$. The total distance travelled is $1200\\ \\text{m}$ and the total time is $330\\ \\text{s}$, so the average speed is $1200/330 \\approx 3.6\\ \\text{m/s}$, and notice that the resting time was not excused from the denominator: time spent standing still still counts as time taken. The displacement, meanwhile, is $600 - 600 = 0$, so the average velocity is $0/330 = 0$, however sweaty the cyclist may feel. That contrast is the entire point of carrying both quantities: the speed measures the wear on the tyres, the velocity measures the net progress across the ground, and an examination question can ask for either. Units belong in every line of the computation: rates of this family carry the badge $L\\,T^{-1}$, length over time, which is why metre per second and kilometre per hour are both legitimate outfits for the same quantity. Notice also what the fractions quietly forgive: neither average asks how the motion was distributed inside the interval, only what the totals and the clock say. A journey of wild sprinting and long stands still yields one clean number, which is both the power and the poverty of an average. The power is compression, one figure summarising three hundred seconds of chaos; the poverty is the lost detail, and the rest of this lesson is the story of recovering that detail with sharper tools."
    },
    {
      kind: 'para',
      text: "Average velocity deserves one more sentence of respect before we move on, because its sign is doing quiet work. A displacement of $-8\\ \\text{m}$ in $2\\ \\text{s}$ gives an average velocity of $-4\\ \\text{m/s}$, and the minus sign is not decoration: it records that the net change of position points in the negative direction, the direction we agreed to call backward when we drew the axis in 3.1. Average velocity can therefore be positive, negative or zero, while average speed, being built from path length, can only be zero or positive, and its magnitude is always at least the magnitude of the average velocity. The gap between the two opens up exactly when the motion reverses direction, because reversing converts forward progress into backward progress, which the displacement books as a cancellation but the distance books as an addition. Keep that sentence in your pocket: we will return to it at the end of this lesson with actual numbers, and it will explain why a journey can have a generous average speed and a miserable average velocity at the same time. A quick rehearsal cements the bookkeeping: a ferry crosses $3\\ \\text{km}$ of river eastward, then $3\\ \\text{km}$ westward, in equal stretches of $1000\\ \\text{s}$ each. The distance is $6000\\ \\text{m}$, the displacement zero, the average speed $3\\ \\text{m/s}$ and the average velocity zero, and no instrument aboard contradicts either line. Questions asking whether the average velocity vanishes are really asking whether you book reversals as cancellations or as additions, and from here on you can answer both ways on demand."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: the two averages',
      text: "For motion over a time interval $\\Delta t$: the average velocity is $v_{\\text{av}} = \\frac{\\Delta x}{\\Delta t}$, displacement divided by elapsed time, a signed quantity with the badge $L\\,T^{-1}$. The average speed is $\\frac{\\text{total path length}}{\\text{total time}}$, distance divided by time, never negative. The two agree only when the motion never reverses; every reversal drives them apart."
    },
    { kind: 'heading', text: 'The Two-Segment Craft' },
    {
      kind: 'para',
      text: "The definition of average speed is total distance over total time, and students agree with that sentence completely and then disobey it immediately, because the eye spots two speeds in a problem and averages them out of habit. Resist the habit: an average of rates is not the average of the numbers, it is the total accumulated amount divided by the total time, and the distinction has teeth. Suppose a bus travels one hour at $10\\ \\text{m/s}$ and a second hour at $30\\ \\text{m/s}$; the two hours are equal, so each speed owns half the clock, and the average is $(10 + 30)/2 = 20\\ \\text{m/s}$, the plain arithmetic mean. Now suppose instead that the bus covers two equal distances, the first at $10\\ \\text{m/s}$ and the second at $30\\ \\text{m/s}$; the slow leg now hogs a full three quarters of the total time, because creeping through $10\\ \\text{m/s}$ territory takes three times as long as sprinting through the same distance at $30\\ \\text{m/s}$, and the average sinks to $15\\ \\text{m/s}$, well below the naive $20$. Same two numbers, different question, different answer: the weighting is everything. The craft generalises beyond two segments: whatever the number of legs, the average speed is the sum of the leg distances over the sum of the leg times, and the two-speed shortcuts are only special cases with tidy weights. Examiners probe exactly this seam, presenting two speeds and leaving you to discover which weighting the wording implies. The reliable habit is a small table, one row per leg with distance and time columns, then a division of totals; the table makes the weighting visible instead of remembered."
    },
    {
      kind: 'para',
      text: "The equal-distance case is worth deriving once, slowly, because its result is a formula examinations love to request. Let each half of the journey have length $d$, covered at speeds $v_1$ and $v_2$. The first half takes $\\frac{d}{v_1}$ and the second takes $\\frac{d}{v_2}$, so the total time is $\\frac{d}{v_1} + \\frac{d}{v_2}$ and the total distance is $2d$. The average speed is therefore $\\frac{2d}{\\frac{d}{v_1} + \\frac{d}{v_2}}$, and cancelling the $d$ from every floor term gives the compact result $\\frac{2v_1v_2}{v_1+v_2}$, called the harmonic mean of the two speeds. Test it on the pair $6$ and $12$: the formula returns $\\frac{2 \\times 6 \\times 12}{18} = 8\\ \\text{m/s}$, not the $9$ that naive averaging would whisper. The harmonic mean always sits below the arithmetic mean when the speeds differ, and it sits closer to the slower speed, because the slower leg consumes the larger share of the time. That asymmetry is not a quirk of algebra; it is the physical fact that you cannot hurry a slow segment into taking less time than it needs. The formula also explains a familiar road experience: a round trip with congestion one way and clear road back never averages the two cruise speeds, because the congested leg owns the clock. A driver who averages $6\\ \\text{m/s}$ crawling out and $12\\ \\text{m/s}$ cruising home discovers the trip computer reading $8$, not $9$, and the harmonic mean is simply the mathematics of that disappointment. Whenever distances are equal, reach for $\\frac{2v_1v_2}{v_1+v_2}$; whenever times are equal, reach for the arithmetic mean; whenever neither holds, build the table."
    },
    {
      kind: 'para',
      text: "Before leaving conversions, we should also service the machine that shuttles speeds between kilometre per hour and metre per second, because examination papers quote vehicles in km/h while every formula we derive wants m/s. One kilometre per hour is $1000\\ \\text{m}$ over $3600\\ \\text{s}$, which is $\\frac{1}{3.6}\\ \\text{m/s}$, so the whole conversion collapses into dividing by $3.6$ to go from km/h to m/s and multiplying by $3.6$ to come back. The arithmetic is gentle enough to memorise as a table, and the six entries below cover nearly every speed that appears in textbook problems, from a brisk cyclist to a fast expressway cruise. Practise them until each row is reflex rather than calculation: an examination question that begins 'a car moving at $72\\ \\text{km/h}$' expects you to write $20\\ \\text{m/s}$ without pausing, and every second saved on conversion is a second spent on the physics that actually earns marks. The table is also a honesty check in reverse, because multiplying $25$ by $3.6$ and recovering $90$ confirms that no factor of ten has slipped into your arithmetic. Reverse-reading the table trains the second direction of the machine: a sign posting $25\\ \\text{m/s}$ is $25 \\times 3.6 = 90\\ \\text{km/h}$, and a gust reported near $30\\ \\text{m/s}$ is $108\\ \\text{km/h}$, figures worth owning in both outfits. Keep one anchor pair in memory, $72$ and $20$, and every other entry reconstructs by scaling: half of $72$ is $36$ giving $10$, and half again is $18$ giving $5$. Reconstruction beats recitation here too, just as it did for the dimensional census of chapter 2."
    },
    {
      kind: 'example',
      title: 'Equal distances at 6 m/s and 12 m/s',
      steps: [
        "Split the journey: each half covers the same distance $d$, so the total distance is $2d$.",
        "Take the times: the first half needs $\\frac{d}{6}$ and the second needs $\\frac{d}{12}$, together $\\frac{d}{6} + \\frac{d}{12} = \\frac{3d}{12} = \\frac{d}{4}$.",
        "So, the average speed is $\\frac{2d}{d/4} = 8\\ \\text{m/s}$.",
        "Check against the harmonic formula: $\\frac{2 \\times 6 \\times 12}{6+12} = \\frac{144}{18} = 8\\ \\text{m/s}$, while the naive $(6+12)/2 = 9$ ignores that the slow leg takes twice as long. The harmonic rule earns its keep on every equal-distance question, and this journey is its standard exhibit."
      ],
      answer: "8 m/s, the harmonic mean $\\frac{2v_1v_2}{v_1+v_2}$; the tempting 9 m/s is wrong"
    },
    {
      kind: 'table',
      caption: 'The 3.6 machine: six conversions from km/h to m/s, each checked by dividing by 3.6.',
      head: ['Speed in km/h', 'Divide by 3.6', 'Speed in m/s'],
      rows: [
        ['18', '18 ÷ 3.6 = 5', '5 m/s'],
        ['36', '36 ÷ 3.6 = 10', '10 m/s'],
        ['54', '54 ÷ 3.6 = 15', '15 m/s'],
        ['72', '72 ÷ 3.6 = 20', '20 m/s'],
        ['90', '90 ÷ 3.6 = 25', '25 m/s'],
        ['108', '108 ÷ 3.6 = 30', '30 m/s']
      ]
    },
    { kind: 'heading', text: 'Instantaneous Velocity' },
    {
      kind: 'para',
      text: "The averages of the last two sections describe whole intervals, but the questions that really nag at us are about moments. What is the speedometer reading right now, at this instant, not over the last minute? A car that averages $20\\ \\text{m/s}$ over a journey may have been parked for half of it and flying for the rest, and the average cannot tell those two stories apart. The quantity we want is the instantaneous velocity, the velocity at one precise instant of time, and defining it honestly takes one new idea. The strategy is to let the interval around the instant shrink: start with an average velocity over a comfortable stretch of the journey, then repeat the computation over shorter and shorter stretches that hug the instant more tightly, and watch what number the answers settle toward. The shrinking procedure also explains why instantaneous velocity earns a name of its own instead of borrowing the average's: it is a property of a point, not of a stretch, and it can change from second to second even while every average over the day looks placid. A speedometer is the everyday instrument of this idea, sampling the tangent slope of the journey continuously, while a trip computer computes chords. One instrument reports the instant, the other the interval, and the two rarely agree inside a single traffic light."
    },
    {
      kind: 'para',
      text: "Watch the shrink happen on a concrete position function, $x(t) = 5t^2 - 2t$ with $x$ in metres and $t$ in seconds, and let us hunt the instantaneous velocity at $t = 3\\ \\text{s}$, where $x = 39\\ \\text{m}$. Over the full stretch from $t = 0$ to $t = 3$, the chord slope is $(39 - 0)/3 = 13\\ \\text{m/s}$. Pull the left end in to $t = 2$, where $x = 16\\ \\text{m}$: the chord from $t = 2$ to $t = 3$ has slope $(39 - 16)/1 = 23\\ \\text{m/s}$, already steeper. Pull further, to $t = 2.9$, where $x = 36.25\\ \\text{m}$: the slope is $(39 - 36.25)/0.1 = 27.5\\ \\text{m/s}$. Once more, to $t = 2.99$, where $x = 38.7205\\ \\text{m}$: the slope is $0.2795/0.01 = 27.95\\ \\text{m/s}$. The answers are marching toward $28\\ \\text{m/s}$, and they will never overshoot it: $13$, then $23$, then $27.5$, then $27.95$, each chord closer to the instant than the last and each slope closer to $28$. The pattern of approach deserves a second look, because the slopes do not wander randomly toward 28: each shortening of the interval cuts the remaining gap roughly in half, the signature of a well-behaved limit. Had the position graph carried a corner or a jump at $t = 3$, the chord slopes would have refused to settle, leaning toward two different numbers from the two sides, and the instantaneous velocity would not exist there. Smoothness of the graph is precisely the guarantee that the shrink has a destination."
    },
    {
      kind: 'para',
      text: "The figure below draws exactly this collapse: two dashed chords from the fixed point at $t = 3$ to progressively nearer points, and then the tangent line at the point itself, whose slope is $28\\ \\text{m/s}$. The tangent is the chord's destination, the line the chords approach as the interval collapses onto the instant, and its slope is what we name the instantaneous velocity: $v(3) = 28\\ \\text{m/s}$. For this particular function the tangent slope is the same at every instant, because $x = 5t^2 - 2t$ happens to be the exact position history of uniformly accelerated motion with acceleration $10\\ \\text{m/s}^2$, a fact we will verify in the next section. The operation that produces the tangent slope from a function is called the derivative, and the branch of mathematics that studies it is calculus; the full machinery arrives later in the shelf, and everything in this lesson runs honestly on the shrink-the-interval picture alone. When a problem says 'find the velocity at $t = 3$', it is asking for the tangent slope, and the chord table above is the proof that the phrase has a definite numerical meaning. One more connection belongs here, because it carries through the rest of the chapter: instantaneous velocity inherits everything from average velocity except the interval. It is signed like its parent, positive when position increases and negative when position decreases, and it vanishes exactly where the position graph flattens, the turning instants we hunt in the next section. When the shelf later hands over the derivative as a formula, nothing conceptual is added; the derivative is this shrink, industrialised."
    },
    {
      kind: 'figure',
      caption: 'Chords shrinking to a tangent on x = 5t2 - 2t: slopes 13, 23, then 28 m/s as the interval collapses onto t = 3 s.',
      svg: pf3BSvg(640, 380, 'Position-time graph: chord slopes shrinking to the tangent slope', [
        pf3BTxt(320, 26, 'x = 5t^2 - 2t', 13, cB.tealInk),
        pf3BArrow(62, 330, 575, 330, cB.ink, 2),
        pf3BArrow(70, 340, 70, 48, cB.ink, 2),
        pf3BTxt(44, 34, 'x (m)', 12, cB.ink),
        pf3BTxt(596, 342, 't (s)', 12, cB.ink),
        pf3BLine(66, 260, 74, 260, cB.ink, 1.5),
        pf3BLine(66, 190, 74, 190, cB.ink, 1.5),
        pf3BLine(66, 120, 74, 120, cB.ink, 1.5),
        pf3BLine(66, 50, 74, 50, cB.ink, 1.5),
        pf3BTxt(62, 264, '10', 11, cB.ink, 'end'),
        pf3BTxt(62, 194, '20', 11, cB.ink, 'end'),
        pf3BTxt(62, 124, '30', 11, cB.ink, 'end'),
        pf3BTxt(62, 54, '40', 11, cB.ink, 'end'),
        pf3BLine(223.13, 326, 223.13, 334, cB.ink, 1.5),
        pf3BLine(376.25, 326, 376.25, 334, cB.ink, 1.5),
        pf3BLine(529.38, 326, 529.38, 334, cB.ink, 1.5),
        pf3BTxt(223.13, 348, '1', 11, cB.ink),
        pf3BTxt(376.25, 348, '2', 11, cB.ink),
        pf3BTxt(529.38, 348, '3', 11, cB.ink),
        pf3BTxt(58, 348, '0', 11, cB.ink, 'end'),
        pf3BLine(70, 330, 108.28, 331.31, cB.ink, 2.5),
        pf3BLine(108.28, 331.31, 146.56, 328.25, cB.ink, 2.5),
        pf3BLine(146.56, 328.25, 185.94, 320.81, cB.ink, 2.5),
        pf3BLine(185.94, 320.81, 223.13, 309, cB.ink, 2.5),
        pf3BLine(223.13, 309, 260.31, 292.81, cB.ink, 2.5),
        pf3BLine(260.31, 292.81, 299.69, 272.25, cB.ink, 2.5),
        pf3BLine(299.69, 272.25, 337.19, 247.31, cB.ink, 2.5),
        pf3BLine(337.19, 247.31, 376.25, 218, cB.ink, 2.5),
        pf3BLine(376.25, 218, 413.44, 184.31, cB.ink, 2.5),
        pf3BLine(413.44, 184.31, 452.81, 146.25, cB.ink, 2.5),
        pf3BLine(452.81, 146.25, 489.69, 103.81, cB.ink, 2.5),
        pf3BLine(489.69, 103.81, 529.38, 57, cB.ink, 2.5),
        pf3BLine(70, 330, 529.38, 57, cB.mid, 2, '7,4'),
        pf3BLine(376.25, 218, 529.38, 57, cB.orange, 2, '7,4'),
        pf3BLine(376.25, 253, 553, 26.8, cB.red, 2.5),
        pf3BBox(84, 46, 252, 82, cB.paper, cB.sep),
        pf3BLine(96, 64, 126, 64, cB.mid, 2, '7,4'),
        pf3BTxt(134, 68, 'chord 0 to 3 s: 13 m/s', 11, cB.mid, 'start'),
        pf3BLine(96, 88, 126, 88, cB.orange, 2, '7,4'),
        pf3BTxt(134, 92, 'chord 2 to 3 s: 23 m/s', 11, cB.orange, 'start'),
        pf3BLine(96, 112, 126, 112, cB.red, 2.5),
        pf3BTxt(134, 116, 'tangent at 3 s: 28 m/s', 11, cB.red, 'start'),
        pf3BCircle(70, 330, 3, cB.ink),
        pf3BCircle(376.25, 218, 3.5, cB.orange),
        pf3BCircle(529.38, 57, 4.5, cB.red),
        pf3BTxt(356, 202, '(2, 16)', 11, cB.ink, 'end'),
        pf3BTxt(543, 72, '(3, 39)', 11, cB.ink, 'start')
      ])
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Insight: the limit idea',
      text: "No single chord IS the instantaneous velocity: each chord slope is an average over some interval, and every interval, however thin, still contains a spread of motion. The instantaneous velocity is the destination of the shrinking process, the single number the slopes approach without ever being obliged to reach. This destination-of-a-process idea, the limit, is the load-bearing concept underneath all of physics, and it is why the derivative deserves its name rather than a mere formula."
    },
    { kind: 'heading', text: 'Acceleration' },
    {
      kind: 'para',
      text: "Velocity was born by dividing position's change by time, and the same trick applied once more gives physics its next ladder rung. When the velocity itself changes, we describe that change by the acceleration, defined as the rate of change of velocity: $a = \\frac{\\Delta v}{\\Delta t}$, the change in velocity divided by the time taken for the change. Its units are velocity units divided by time units, metre per second per second, written $\\text{m/s}^2$ and badged $L\\,T^{-2}$ in the dimension census of chapter 2. The double time in the name is not a typo but the honest signature of a second-order rate: acceleration records how much velocity is gained or lost per second, each second. A sports car that gains $6\\ \\text{m/s}$ of velocity during every second of a launch is said to have acceleration $6\\ \\text{m/s}^2$, and a braking truck that sheds $5\\ \\text{m/s}$ during every second of its stop has acceleration $-5\\ \\text{m/s}^2$, the minus sign recording that the change points opposite the velocity. The definition also fixes how to read a velocity-time graph: the acceleration over any interval is the slope of the graph there, rising velocity giving positive slope and falling velocity giving negative. Uniform acceleration is therefore a straight velocity graph, which is the picture the whole next section of this chapter leans on. And because acceleration is itself a rate, it can be averaged or instantiated exactly like velocity: an average acceleration over a journey and an instantaneous acceleration at each moment, connected by the same shrinking-chord logic one rung higher."
    },
    {
      kind: 'para',
      text: "Two headline numbers make the definition tangible, and both are worth carrying around. First, a serious road car going flat out takes roughly $4.5\\ \\text{s}$ to rise from rest to $100\\ \\text{km/h}$; converting, $100\\ \\text{km/h} = \\frac{100}{3.6} \\approx 27.78\\ \\text{m/s}$, so the acceleration is $\\frac{27.78}{4.5} \\approx 6.17\\ \\text{m/s}^2$. That single figure compresses the whole launch: it says the speedometer climbs by about $6.17\\ \\text{m/s}$ during every second of the run, which is about $22\\ \\text{km/h}$ of extra speed per second, and indeed $6.17 \\times 4.5 = 27.78$ closes the loop. Second, the same car braking hard from $20\\ \\text{m/s}$ to rest in $5\\ \\text{s}$ changes its velocity by $0 - 20 = -20\\ \\text{m/s}$ over $5\\ \\text{s}$, for an acceleration of $\\frac{-20}{5} = -4\\ \\text{m/s}^2$. The sign is the physics: the velocity points forward, the change points backward, and quantities whose arrows oppose each other must be written with opposing signs. When the acceleration points opposite the velocity, we give the situation its own word, deceleration, and quote the magnitude $4\\ \\text{m/s}^2$ with the sign kept honest in the algebra. Both headline numbers also repay a scale check, the discipline the exam note will demand later. The launch figure $6.17\\ \\text{m/s}^2$ is about $0.63$ of the gravitational acceleration $g$ that later chapters will standardise, and the braking figure $4\\ \\text{m/s}^2$ is about four-tenths of the same yardstick, which is why the stop feels firm rather than violent. Magnitudes of acceleration are what the seat of the pants reports, and both numbers here sit in the everyday range, gentle enough to feel as a firm push rather than a shock."
    },
    {
      kind: 'para',
      text: "Acceleration inherits vector-hood from velocity, so in one-dimensional problems it is a signed number from the moment an axis is chosen, and the sign bookkeeping deserves its own paragraph of care. Choosing the forward direction as positive makes a speeding-up forward motion a positive acceleration, a slowing-down forward motion a negative acceleration, and a speeding-up backward motion also a negative acceleration, because the velocity grows in magnitude while pointing the negative way. The word 'decelerate' therefore does not map cleanly onto 'negative acceleration': deceleration means the speed is falling, which happens whenever velocity and acceleration point in opposite directions, whichever sign each carries. Uniform acceleration, the constant kind, is the special case where $\\frac{\\Delta v}{\\Delta t}$ returns the same value for every interval of the motion, and it is the case the whole next section of this chapter is built on, because constant acceleration admits closed-form equations of motion. Non-uniform acceleration, where the rate itself changes from instant to instant, is not banished either; it is simply described by the same limit language we built for instantaneous velocity, applied one rung higher on the ladder. The safest working rule is to compute first and name later: find $a$ from the definition with signs attached, then decide whether the situation deserves the word deceleration. A backward-moving object slowing to a stop has positive acceleration in a forward-positive frame even though every observer agrees it is decelerating, because the velocity is negative and shrinking toward zero. The sign of $a$ alone never decides the everyday meaning; the relative direction of $a$ and $v$ does, and checking that direction is a two-second habit worth forming now."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: acceleration and deceleration',
      text: "Acceleration is the rate of change of velocity, $a = \\frac{\\Delta v}{\\Delta t}$, a signed quantity with units $\\text{m/s}^2$ and badge $L\\,T^{-2}$. When the acceleration points opposite the velocity, the speed decreases and the motion is called deceleration of magnitude $|a|$. Uniform acceleration means $\\frac{\\Delta v}{\\Delta t}$ is the same over every interval of the motion."
    },
    {
      kind: 'example',
      title: 'A launch: 0 to 100 km/h in 4.5 s',
      steps: [
        "Split the data: the velocity climbs from rest to $100\\ \\text{km/h}$ in $\\Delta t = 4.5\\ \\text{s}$.",
        "Convert first: $100\\ \\text{km/h} = \\frac{100}{3.6} = 27.78\\ \\text{m/s}$, so $\\Delta v = 27.78\\ \\text{m/s}$.",
        "So, the acceleration is $a = \\frac{\\Delta v}{\\Delta t} = \\frac{27.78}{4.5} \\approx 6.17\\ \\text{m/s}^2$.",
        "Check by rebuilding: $6.17 \\times 4.5 \\approx 27.78\\ \\text{m/s}$ of velocity gained, which is $100\\ \\text{km/h}$ as required. The formula also scales: a launch completing the same rise in half the time, $2.25\\ \\text{s}$, would double the acceleration to about $12.3\\ \\text{m/s}^2$, since the clock sits in the denominator."
      ],
      answer: "a ≈ 6.17 m/s2, a gain of about 6.17 m/s of velocity every second"
    },
    { kind: 'heading', text: 'Reading a Position Function' },
    {
      kind: 'para',
      text: "A position function is a complete itinerary written in symbols, and learning to read one is the most transferable skill this lesson offers. Consider $x(t) = t^3 - 6t^2 + 9t$, with $x$ in metres and $t$ in seconds, and ask what the object is doing. The velocity at any instant is the slope of this graph, and the slope of each term follows the power rule: the slope of $t^3$ is $3t^2$, the slope of $-6t^2$ is $-12t$, and the slope of $9t$ is $9$, so $v(t) = 3t^2 - 12t + 9$. The full calculus behind that rule arrives later in the shelf; here we verify it the honest way, by numerically shrinking chords and watching them land on $3t^2 - 12t + 9$. Where does the object stop? Velocity vanishes when $3t^2 - 12t + 9 = 0$, and factoring gives $3(t - 1)(t - 3) = 0$, so $v = 0$ at $t = 1\\ \\text{s}$ and again at $t = 3\\ \\text{s}$. The power rule deserves a paragraph of trust-building before you lean on it: it is not a conjuring trick but a bookkeeping of slopes, and every term it produces can be checked by the chord-shrink procedure at any instant you like. Pick $t = 1$: the rule claims $v(1) = 0$, and indeed chords onto $t = 1$ shrink toward zero slope, since $x(1) = 4\\ \\text{m}$ while nearby readings on both sides barely differ from it. Verification of this kind costs a minute and buys the right to use the rule without suspense."
    },
    {
      kind: 'para',
      text: "The stops are not the whole story, and the interior is where the physics lives. Substitute $t = 2$ into the velocity: $v(2) = 12 - 24 + 9 = -3\\ \\text{m/s}$, and the minus sign says the object is moving backwards, at three metres per second, in the stretch between its two stops. So the itinerary reads: forward until $t = 1$, a stop and a turn, backward from $t = 1$ to $t = 3$, another stop and another turn, forward ever after. The acceleration completes the reading: differentiating once more, $a(t) = 6t - 12$, so $a(1) = -6\\ \\text{m/s}^2$ and $a(3) = +6\\ \\text{m/s}^2$, and the flip of sign between the two stops is no accident. At $t = 1$ the velocity is passing downward through zero while the acceleration pushes negative, which is precisely what a reversal requires; had the acceleration been zero at the stop, the velocity would have no reason to change sign at all. Notice also $a(2) = 0$: the acceleration itself vanishes at the bottom of the velocity dip, the instant where the backward speed peaks, which is the same limit logic as before, one rung up. The reversal story also explains why the two stops are not twins. At $t = 1$ the velocity is falling through zero on its way negative, so the object glides to rest and backs up; at $t = 3$ it is rising through zero on the way positive, arriving at rest from the backward leg and departing forward. Same zero, opposite traffic, and only the sign of the acceleration at each stop, $-6$ against $+6$, tells the two arrivals apart. Reading zeros without their neighbourhood slopes is exactly the habit the warning below polices."
    },
    {
      kind: 'para',
      text: "Graphs tie the whole section together, because every idea we have built is a slope or an area in disguise. The average velocity between two times is the chord slope of the position graph: if a graph reads $x = 6\\ \\text{m}$ at $t = 1\\ \\text{s}$ and $x = 24\\ \\text{m}$ at $t = 4\\ \\text{s}$, the average velocity over that stretch is $\\frac{24 - 6}{4 - 1} = 6\\ \\text{m/s}$, whatever the curve wiggles through in between. The instantaneous velocity is the same idea with the chord shrunk to a tangent, as the first figure showed. The figure below now shows the velocity graph of our cubic, $v = 3t^2 - 12t + 9$, crossing its axis at the two stops and dipping to $-3\\ \\text{m/s}$ between them, and beside it a two-strip picture of a plainer journey: $6\\ \\text{m/s}$ forward for $3\\ \\text{s}$, banking $+18\\ \\text{m}$ of area, then $4\\ \\text{m/s}$ backward for $2\\ \\text{s}$, taking back $8\\ \\text{m}$. The displacement is $18 - 8 = 10\\ \\text{m}$ while the distance is $18 + 8 = 26\\ \\text{m}$, and the gap between those two numbers is the price of the turn, booked differently by displacement and by distance exactly as promised in the opening section. The strip picture is worth a slow reading, because it converts a sign rule into an image: area above the time axis is forward progress, area below is backward progress, and displacement is the signed total while distance is the absolute total. A journey that never reverses keeps all its area above the axis and the two books agree; every downward strip drives a wedge between them that no averaging can close. Examiners pair the two numbers precisely to test whether you booked the turn once or twice."
    },
    {
      kind: 'figure',
      caption: 'Velocity against time for v = 3t2 - 12t + 9, crossing zero at t = 1 s and t = 3 s with a dip to -3 m/s, beside the +6-for-3 s then -4-for-2 s area strips.',
      svg: pf3BSvg(640, 380, 'Velocity-time graph with zero crossings and an area-strip inset', [
        pf3BTxt(240, 24, 'v = 3t^2 - 12t + 9', 13, cB.tealInk),
        pf3BArrow(50, 200, 435, 200, cB.ink, 2),
        pf3BArrow(60, 310, 60, 18, cB.ink, 2),
        pf3BTxt(33, 298, 'v (m/s)', 11, cB.ink),
        pf3BTxt(420, 240, 't (s)', 12, cB.ink),
        pf3BLine(56, 38, 64, 38, cB.ink, 1.5),
        pf3BLine(56, 92, 64, 92, cB.ink, 1.5),
        pf3BLine(56, 146, 64, 146, cB.ink, 1.5),
        pf3BLine(56, 254, 64, 254, cB.ink, 1.5),
        pf3BTxt(52, 42, '9', 11, cB.ink, 'end'),
        pf3BTxt(52, 96, '6', 11, cB.ink, 'end'),
        pf3BTxt(52, 150, '3', 11, cB.ink, 'end'),
        pf3BTxt(52, 216, '0', 11, cB.ink, 'end'),
        pf3BTxt(52, 258, '-3', 11, cB.ink, 'end'),
        pf3BLine(150, 196, 150, 204, cB.ink, 1.5),
        pf3BLine(240, 196, 240, 204, cB.ink, 1.5),
        pf3BLine(330, 196, 330, 204, cB.ink, 1.5),
        pf3BLine(420, 196, 420, 204, cB.ink, 1.5),
        pf3BTxt(150, 220, '1', 11, cB.red),
        pf3BTxt(240, 220, '2', 11, cB.ink),
        pf3BTxt(330, 220, '3', 11, cB.red),
        pf3BTxt(420, 220, '4', 11, cB.ink),
        pf3BLine(60, 38, 82.5, 88.6, cB.ink, 2.5),
        pf3BLine(82.5, 88.6, 105, 132.5, cB.ink, 2.5),
        pf3BLine(105, 132.5, 127.5, 169.6, cB.ink, 2.5),
        pf3BLine(127.5, 169.6, 150, 200, cB.ink, 2.5),
        pf3BLine(150, 200, 172.5, 223.6, cB.ink, 2.5),
        pf3BLine(172.5, 223.6, 195, 240.5, cB.ink, 2.5),
        pf3BLine(195, 240.5, 217.5, 250.6, cB.ink, 2.5),
        pf3BLine(217.5, 250.6, 240, 254, cB.ink, 2.5),
        pf3BLine(240, 254, 262.5, 250.6, cB.ink, 2.5),
        pf3BLine(262.5, 250.6, 285, 240.5, cB.ink, 2.5),
        pf3BLine(285, 240.5, 307.5, 223.6, cB.ink, 2.5),
        pf3BLine(307.5, 223.6, 330, 200, cB.ink, 2.5),
        pf3BLine(330, 200, 352.5, 169.6, cB.ink, 2.5),
        pf3BLine(352.5, 169.6, 375, 132.5, cB.ink, 2.5),
        pf3BLine(375, 132.5, 397.5, 88.6, cB.ink, 2.5),
        pf3BLine(397.5, 88.6, 420, 38, cB.ink, 2.5),
        pf3BCircle(150, 200, 4, cB.red),
        pf3BCircle(330, 200, 4, cB.red),
        pf3BCircle(240, 254, 3.5, cB.orange),
        pf3BTxt(240, 284, 'v = -3 at t = 2', 11, cB.orange),
        pf3BTxt(240, 344, 'stops at t = 1 s, reverses, stops again at t = 3 s', 11, cB.tealInk),
        pf3BBox(446, 52, 186, 178, cB.paper, cB.sep),
        pf3BTxt(539, 72, '+6 for 3 s, then -4 for 2 s', 11, cB.ink),
        pf3BArrow(462, 130, 616, 130, cB.ink, 1.5),
        pf3BBox(470, 82, 120, 48, cB.panel, cB.amber, 0),
        pf3BTxt(530, 100, '+6 m/s for 3 s', 10, cB.ink),
        pf3BTxt(530, 118, 'area = +18 m', 10, cB.tealInk),
        pf3BBox(470, 130, 80, 32, cB.panel2, cB.orange, 0),
        pf3BTxt(510, 146, '-4 m/s', 10, cB.ink),
        pf3BTxt(510, 158, 'for 2 s', 10, cB.ink),
        pf3BTxt(558, 150, 'area = -8 m', 10, cB.tealInk, 'start'),
        pf3BTxt(539, 194, 'displacement 18 - 8 = +10 m', 11, cB.ink),
        pf3BTxt(539, 214, 'distance 18 + 8 = 26 m', 11, cB.tealInk)
      ])
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Warning: v = 0 does not mean a = 0',
      text: "At $t = 1\\ \\text{s}$ our object has $v = 0$ yet $a = -6\\ \\text{m/s}^2$: it is momentarily at rest and hard at work reversing. A ball at the top of a vertical throw is the classic rehearsal of the same trap, resting for an instant while gravity keeps the acceleration at full strength. Velocity reports where you are going now; acceleration reports how that is about to change. Confusing the two makes every reversal in kinematics look impossible, so test each quantity against its own definition before you announce it."
    },
    { kind: 'heading', text: 'The Misconceptions' },
    {
      kind: 'para',
      text: "Three misconceptions account for most of the lost marks in this topic, and naming them is cheaper than rediscovering them. First, acceleration does not mean 'speeding up only': it means any change of velocity, so braking at $-4\\ \\text{m/s}^2$ is as much an acceleration as the launch at $+6.17\\ \\text{m/s}^2$, and in two dimensions even bending a path at constant speed is accelerating, since the direction of the velocity changes. Second, acceleration is not the same thing as velocity: they are different rungs of the ladder with different units, $L\\,T^{-1}$ against $L\\,T^{-2}$, and their values are logically independent, which is why our cubic can carry $v = 0$ with $a = -6\\ \\text{m/s}^2$ at one instant and $v = -3\\ \\text{m/s}$ with $a = 0$ at another. Third, acceleration is not 'always positive': the sign is set by the axis you drew, and a backward acceleration in a forward-positive frame is negative even while it magnificently speeds the object up in the backward direction. Each misconception is the same error wearing different clothes: reading a quantity by association instead of by definition. A fourth, quieter slip deserves naming because it hides in ordinary language: 'accelerating' colloquially means pressing the pedal, but a coasting car with the pedal untouched has acceleration zero, not 'small acceleration', and a car rounding a bend at steady speed is accelerating even though the speedometer never moves. The cure is the same as for the other three: ask what the definition measures, a change of the velocity vector, and answer with that. Everyday physics words are welcome in prose so long as their technical meanings drive the marks."
    },
    {
      kind: 'para',
      text: "The positive lesson hiding behind the warnings is that 'rate of change' is a single idea stamped three times on this lesson, and seeing the stamp is what makes kinematics feel small rather than vast. Position is the base quantity; velocity is its first rate of change, position divided by time; acceleration is the second, the rate of change of the rate of change, velocity divided by time. Each rung divides by time once more, deepening the exponent of $T$ by one, which is why the badges stack as $L$, then $L\\,T^{-1}$, then $L\\,T^{-2}$. The ladder does not stop at acceleration, and later chapters will meet its next rung, the rate of change of acceleration, but for one-dimensional motion these three rungs already carry every result we need. The vocabulary list below fixes the five terms this chapter will use without further ceremony, and the exam note after it records the small bureaucratic habit, units plus sign, that turns correct physics into full credit. The habit generalises into a rubric you can apply to your own work before submitting it: every rate answer should survive three questions, namely what units it carries, what sign it carries and what quantity it actually is. If any of the three is missing, the answer is incomplete even when the number is right, because a bare number describes no state of motion. The three-question sweep costs seconds, and it catches the slips that generosity of intuition so often leaves behind."
    },
    {
      kind: 'terms',
      items: [
        { term: 'Instantaneous velocity', def: "The limit of average velocities $\\frac{\\Delta x}{\\Delta t}$ as the interval $\\Delta t$ shrinks onto an instant; geometrically, the slope of the tangent to the position-time graph, reported in $\\text{m/s}$ with a sign." },
        { term: 'Deceleration', def: "The condition of speed decreasing, which occurs whenever acceleration points opposite velocity; quoted as a magnitude, as in 'a deceleration of $4\\ \\text{m/s}^2$', while the algebra keeps the signed value $a = -4\\ \\text{m/s}^2$." },
        { term: 'Uniform velocity', def: "Velocity that does not change with time, so $\\Delta v = 0$ over every interval, the position graph is a straight line, and the acceleration is exactly zero." },
        { term: 'Rate of change', def: "The amount by which one quantity changes per unit of another, here always per unit time; the single idea behind speed, velocity, acceleration and every later derivative in the shelf." },
        { term: 'Kinematics register', def: "The working vocabulary of motion description, position, displacement, distance, speed, velocity and acceleration, each with its own definition, sign rule and units, used with the precision the definitions demand." }
      ]
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam pointer: units and sign, every line',
      text: "Markers reward two small disciplines in rate problems. State units at every step, converting km/h to m/s with the 3.6 machine before any formula touches the numbers, because $20\\ \\text{m/s}$ and $72\\ \\text{km/h}$ are the same speed but only one of them feeds the equations cleanly. And keep the sign alive: an answer of $a = -4\\ \\text{m/s}^2$ and the phrase 'deceleration of $4\\ \\text{m/s}^2$' earn equal credit, while a bare $4\\ \\text{m/s}^2$ beside a slowing motion reads as a sign slip. When a question asks for speed, give the magnitude; when it asks for velocity or acceleration, give magnitude and direction."
    },
    {
      kind: 'quiz',
      items: [
        {
          q: "Two halves of a journey, of equal distance, are covered at 6 m/s and 12 m/s. The average speed for the whole journey is:",
          options: ['9 m/s', '6 m/s', '8 m/s', '12 m/s'],
          answer: 2,
          explain: "Equal distances means the slow leg takes twice as long as the fast one, so the time-weighted average is the harmonic mean $\\frac{2 \\times 6 \\times 12}{6+12} = 8\\ \\text{m/s}$, not the naive $(6+12)/2 = 9$, which would be correct only if the two speeds occupied equal times."
        },
        {
          q: "A fast train cruises at 90 km/h. Expressed in metre per second, that speed is:",
          options: ['25 m/s', '2.5 m/s', '32 m/s', '9 m/s'],
          answer: 0,
          explain: "Dividing by 3.6 converts km/h to m/s: $90/3.6 = 25\\ \\text{m/s}$, the fourth row of the conversion craft. Option 2.5 slips a factor of ten, 32 multiplies instead of divides, and 9 forgets the machine entirely."
        },
        {
          q: "For the position function $x(t) = 5t^2 - 2t$ in metres and seconds, the instantaneous velocity at $t = 3\\ \\text{s}$ is:",
          options: ['13 m/s', '39 m/s', '10 m/s', '28 m/s'],
          answer: 3,
          explain: "Shrinking chords onto $t = 3$ give slopes 13, then 23, then 27.5, then 27.95, settling on the tangent slope $v(3) = 28\\ \\text{m/s}$. The distractors are honest neighbours: 13 is the chord from 0 to 3, 39 is the position $x(3)$, and 10 is the acceleration."
        },
        {
          q: "A car brakes uniformly from 20 m/s to rest in 5 s. Its acceleration is:",
          options: ['$+4\\ \\text{m/s}^{2}$', '$-4\\ \\text{m/s}^{2}$', '$-5\\ \\text{m/s}^{2}$', '$0$'],
          answer: 1,
          explain: "The velocity change is $0 - 20 = -20\\ \\text{m/s}$ over $5\\ \\text{s}$, so $a = \\frac{-20}{5} = -4\\ \\text{m/s}^2$: the minus sign records that the acceleration points opposite the forward velocity, which is exactly what deceleration means."
        },
        {
          q: "For $x(t) = t^3 - 6t^2 + 9t$, the velocity $v(t) = 3t^2 - 12t + 9$ vanishes at:",
          options: ['t = 2 s only', 't = 0 s and t = 4 s', 't = 1 s only', 't = 1 s and t = 3 s'],
          answer: 3,
          explain: "Factoring, $3t^2 - 12t + 9 = 3(t-1)(t-3)$, so the velocity is zero at $t = 1\\ \\text{s}$ and $t = 3\\ \\text{s}$, the two instants where the object stops and turns. At $t = 2$ the velocity is $-3\\ \\text{m/s}$, the backward dip between the stops, not a zero."
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Graded exercises',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: "Convert 72 km/h and 54 km/h into metre per second using the 3.6 machine, checking each result by reversing it.",
              solution: [
                "Split the machine open: $1\\ \\text{km/h}$ is $1000\\ \\text{m}$ over $3600\\ \\text{s}$, which is $\\frac{1}{3.6}\\ \\text{m/s}$.",
                "Take the highway speed: $72 \\div 3.6 = 20$, so $72\\ \\text{km/h} = 20\\ \\text{m/s}$.",
                "Now, take the scooter speed: $54 \\div 3.6 = 15$, so $54\\ \\text{km/h} = 15\\ \\text{m/s}$.",
                "Check by reversing: $20 \\times 3.6 = 72$ and $15 \\times 3.6 = 54$, both originals restored.",
                "Hence, the two speeds are $20\\ \\text{m/s}$ and $15\\ \\text{m/s}$ in formula-ready units."
              ],
              answer: "72 km/h = 20 m/s and 54 km/h = 15 m/s"
            },
            {
              q: "A runner completes one full 400 m lap of a circular track in 50 s. Find the average speed and the average velocity for the lap, and explain the difference.",
              solution: [
                "Split the two asks: average speed uses path length, average velocity uses displacement.",
                "Take the speed: total distance $400\\ \\text{m}$ over $50\\ \\text{s}$ gives $\\frac{400}{50} = 8\\ \\text{m/s}$.",
                "Check the displacement: one full lap returns to the start, so $\\Delta x = 0$ however long the path.",
                "So, the average velocity is $\\frac{0}{50} = 0\\ \\text{m/s}$, with the direction story cancelled by the lap.",
                "Hence, speed $8\\ \\text{m/s}$ against velocity $0$: the pair must never be swapped, because displacement books cancellations that distance refuses to."
              ],
              answer: "Average speed 8 m/s; average velocity 0"
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: "A bus travels at 10 m/s for the first half of its time and 30 m/s for the second half. Show that the average speed is 20 m/s, and state what rule would apply if the halves were of equal distance instead.",
              solution: [
                "Split the journey into two equal TIMES, the only case where plain averaging is legal.",
                "Take the clock: each speed owns exactly half the total time, so $v_{\\text{av}} = \\frac{10 + 30}{2} = 20\\ \\text{m/s}$.",
                "Check by hand: in time $2T$ the bus covers $10T + 30T = 40T$, and $\\frac{40T}{2T} = 20\\ \\text{m/s}$, matching.",
                "Now, the equal-distance case changes the weighting: the harmonic rule $\\frac{2v_1v_2}{v_1+v_2} = \\frac{2 \\times 10 \\times 30}{40} = 15\\ \\text{m/s}$ would apply.",
                "Hence, 20 m/s for equal times but 15 m/s for equal distances: read which split the question offers before averaging anything."
              ],
              answer: "20 m/s for equal times; 15 m/s by the harmonic rule for equal distances"
            },
            {
              q: "A car moving forward brakes from 20 m/s to rest in 5 s. Compute its acceleration with sign, and restate the result in deceleration language.",
              solution: [
                "Split the data: initial velocity $+20\\ \\text{m/s}$, final velocity $0$, elapsed time $5\\ \\text{s}$, forward taken as positive.",
                "Take the change: $\\Delta v = 0 - 20 = -20\\ \\text{m/s}$ over $\\Delta t = 5\\ \\text{s}$.",
                "So, $a = \\frac{\\Delta v}{\\Delta t} = \\frac{-20}{5} = -4\\ \\text{m/s}^2$.",
                "Check: the minus sign says the acceleration points opposite the velocity, exactly the condition for the speed to fall.",
                "Hence, $a = -4\\ \\text{m/s}^2$ in signed language, or a deceleration of $4\\ \\text{m/s}^2$ in magnitude language."
              ],
              answer: "a = -4 m/s2, a deceleration of 4 m/s2"
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: "A journey of two equal 600 m halves is covered at 6 m/s and then at 12 m/s. Compute the average speed from total distance over total time, and explain why the naive 9 m/s fails.",
              solution: [
                "Split the journey: each half covers $600\\ \\text{m}$, so the total distance is $1200\\ \\text{m}$.",
                "Take the times: $\\frac{600}{6} = 100\\ \\text{s}$ on the slow leg and $\\frac{600}{12} = 50\\ \\text{s}$ on the fast leg.",
                "So, the total time is $150\\ \\text{s}$ and the average speed is $\\frac{1200}{150} = 8\\ \\text{m/s}$.",
                "Check the harmonic formula: $\\frac{2 \\times 6 \\times 12}{6+12} = \\frac{144}{18} = 8\\ \\text{m/s}$, the same answer by a shorter road.",
                "Hence, the naive $\\frac{6+12}{2} = 9$ fails because the rider spends twice as long at $6\\ \\text{m/s}$ as at $12$: times, not distances, are the weights."
              ],
              answer: "8 m/s; the 9 m/s average ignores that the slow leg takes twice the time"
            },
            {
              q: "A position-time graph reads x = 6 m at t = 1 s and x = 24 m at t = 4 s. Find the average velocity between those times and interpret it as a slope.",
              solution: [
                "Split the rule: average velocity between two times is the chord slope of the graph.",
                "Take the readings: $x = 6\\ \\text{m}$ at $t = 1\\ \\text{s}$ and $x = 24\\ \\text{m}$ at $t = 4\\ \\text{s}$.",
                "So, $v_{\\text{av}} = \\frac{24 - 6}{4 - 1} = \\frac{18}{3} = 6\\ \\text{m/s}$.",
                "Check the sense: along the chord the position rises $18\\ \\text{m}$ in $3\\ \\text{s}$, exactly $6\\ \\text{m}$ per second.",
                "Hence, the chord over 1 s to 4 s has slope $6\\ \\text{m/s}$, whatever the curve does between the endpoints."
              ],
              answer: "6 m/s, the slope of the chord from (1, 6) to (4, 24)"
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: "For $x(t) = 5t^2 - 2t$ in metres, compare the average velocity over the interval from t = 1 s to t = 3 s with the instantaneous velocity at t = 3 s.",
              solution: [
                "Split the two quantities: the average is a chord slope, the instantaneous value is a tangent slope.",
                "Take the endpoints: $x(1) = 5 - 2 = 3\\ \\text{m}$ and $x(3) = 45 - 6 = 39\\ \\text{m}$.",
                "So, the chord gives $v_{\\text{av}} = \\frac{39 - 3}{3 - 1} = \\frac{36}{2} = 18\\ \\text{m/s}$.",
                "Now, shrink the chord: the slopes approach the tangent value $v(3) = 28\\ \\text{m/s}$, as the mini-figure shows.",
                "Check the contrast: 18 against 28, an average over an interval is not the value at its end.",
                "Hence, average $18\\ \\text{m/s}$, instantaneous $28\\ \\text{m/s}$, and the gap is the whole reason the limit exists."
              ],
              answer: "Average velocity 18 m/s; instantaneous velocity v(3) = 28 m/s",
              figures: [
                {
                  caption: "The chord from t = 1 s to t = 3 s has slope 18 m/s, while the tangent at t = 3 s has slope 28 m/s: shrinking the interval lifts the slope from the average to the instantaneous value.",
                  svg: pf3BSvg(520, 200, 'Chord slope 18 m/s versus tangent slope 28 m/s at t = 3 s', [
                    pf3BArrow(40, 170, 480, 170, cB.ink, 1.5),
                    pf3BArrow(50, 180, 50, 28, cB.ink, 1.5),
                    pf3BTxt(26, 30, 'x (m)', 10, cB.ink),
                    pf3BTxt(465, 190, 't (s)', 10, cB.ink),
                    pf3BTxt(176, 184, '1', 10, cB.ink),
                    pf3BTxt(310, 184, '2', 10, cB.ink),
                    pf3BTxt(440, 184, '3', 10, cB.ink),
                    pf3BLine(50, 170, 115, 169.15, cB.ink, 2),
                    pf3BLine(115, 169.15, 180, 159.8, cB.ink, 2),
                    pf3BLine(180, 159.8, 245, 141.95, cB.ink, 2),
                    pf3BLine(245, 141.95, 310, 115.6, cB.ink, 2),
                    pf3BLine(310, 115.6, 375, 80.75, cB.ink, 2),
                    pf3BLine(375, 80.75, 440, 37.4, cB.ink, 2),
                    pf3BLine(180, 159.8, 440, 37.4, cB.mid, 2, '6,4'),
                    pf3BLine(320, 125.3, 440, 37.4, cB.red, 2),
                    pf3BCircle(180, 159.8, 3, cB.ink),
                    pf3BCircle(440, 37.4, 3.5, cB.red),
                    pf3BTxt(250, 90, 'chord: 18 m/s', 10, cB.mid),
                    pf3BTxt(300, 152, 'tangent: 28 m/s', 10, cB.red),
                    pf3BTxt(448, 55, 'v(3) = 28', 10, cB.ink, 'start'),
                    pf3BTxt(170, 148, '(1, 3)', 10, cB.ink, 'end')
                  ])
                }
              ]
            },
            {
              q: "For $x(t) = t^3 - 6t^2 + 9t$ in metres and seconds, obtain $v(t)$ by the power rule and find both times at which the object is instantaneously at rest.",
              solution: [
                "Split the rule: each term differentiates separately, slope of $t^3$ is $3t^2$, of $-6t^2$ is $-12t$, of $9t$ is $9$.",
                "Take the collection: $v(t) = 3t^2 - 12t + 9$, verified by shrinking chords in the text.",
                "Now, set it to zero: $3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t-1)(t-3)$.",
                "Check the roots: $t = 1\\ \\text{s}$ and $t = 3\\ \\text{s}$ both satisfy the factored form.",
                "Hence, the object stops at $t = 1\\ \\text{s}$ and again at $t = 3\\ \\text{s}$, turning at each stop."
              ],
              answer: "v(t) = 3t2 - 12t + 9; at rest at t = 1 s and t = 3 s"
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: "For $x(t) = 5t^2 - 2t$ in metres, find $v(t)$, evaluate $v(3)$, and show that the acceleration is uniform.",
              solution: [
                "Split the rule: the slope of $5t^2$ is $10t$ and the slope of $-2t$ is $-2$, so $v(t) = 10t - 2$.",
                "Take $v(3)$: $10 \\times 3 - 2 = 28\\ \\text{m/s}$, matching the chord-shrink limit of the text.",
                "Now, differentiate again: the slope of $10t - 2$ is $10$, so $a(t) = 10\\ \\text{m/s}^2$ for every instant.",
                "Check the constancy: the velocity gains $10\\ \\text{m/s}$ each second, $v(1) = 8$, $v(2) = 18$, $v(3) = 28$.",
                "Hence, $v(3) = 28\\ \\text{m/s}$ with a uniform acceleration of $10\\ \\text{m/s}^2$."
              ],
              answer: "v(t) = 10t - 2, v(3) = 28 m/s, a = 10 m/s2 uniform"
            },
            {
              q: "For $x(t) = t^3 - 6t^2 + 9t$, obtain $a(t)$ and evaluate it at the two stopping times t = 1 s and t = 3 s, commenting on the sign flip.",
              solution: [
                "Split the ladder: $v(t) = 3t^2 - 12t + 9$, so differentiating once more gives $a(t) = 6t - 12$.",
                "Take the first stop: $a(1) = 6 - 12 = -6\\ \\text{m/s}^2$.",
                "Now, take the second: $a(3) = 18 - 12 = +6\\ \\text{m/s}^2$.",
                "Check the flip point: $6t - 12 = 0$ at $t = 2\\ \\text{s}$, the bottom of the velocity dip, where the backward speed peaks.",
                "Hence, $-6\\ \\text{m/s}^2$ at the first stop and $+6\\ \\text{m/s}^2$ at the second: the acceleration changes sign exactly as the motion turns around."
              ],
              answer: "a(t) = 6t - 12; a(1) = -6 m/s2, a(3) = +6 m/s2, sign flip at t = 2 s"
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: "For $x(t) = t^3 - 6t^2 + 9t$, evaluate v(2) and a(2) and describe in words what the object is doing at t = 2 s, given the stops at t = 1 s and t = 3 s.",
              solution: [
                "Split the substitution: $v(2) = 3 \\times 4 - 24 + 9 = 12 - 24 + 9 = -3\\ \\text{m/s}$.",
                "Take the reading: $v(2) = -3$ means the object is moving backwards at $3\\ \\text{m/s}$ at $t = 2\\ \\text{s}$.",
                "Now, the stops bracket this stretch: $v = 0$ at $t = 1\\ \\text{s}$ and $t = 3\\ \\text{s}$, so the whole interval between them is backward motion.",
                "Check the acceleration there: $a(2) = 6 \\times 2 - 12 = 0$, so the dip bottoms out with zero acceleration at its deepest point.",
                "Hence, forward before 1 s, backward from 1 s to 3 s peaking at $-3\\ \\text{m/s}$, forward after 3 s: a complete reversal story read from two numbers."
              ],
              answer: "v(2) = -3 m/s (backwards), a(2) = 0; the object is mid-reversal between its two stops"
            },
            {
              q: "An object moves at +6 m/s for 3 s, then at -4 m/s for 2 s, along one straight line. Compute the displacement, the distance, the average velocity and the average speed, and check them against each other.",
              solution: [
                "Split the legs: leg one banks $6 \\times 3 = 18\\ \\text{m}$ forward; leg two takes back $4 \\times 2 = 8\\ \\text{m}$ backward.",
                "Take the books: displacement $= 18 - 8 = +10\\ \\text{m}$; distance $= 18 + 8 = 26\\ \\text{m}$.",
                "So, average velocity $= \\frac{10}{5} = 2\\ \\text{m/s}$ and average speed $= \\frac{26}{5} = 5.2\\ \\text{m/s}$.",
                "Check: speed always dominates $|$velocity$|$, and $5.2 \\geq 2$ holds; the backward leg paid the difference.",
                "Hence, displacement $+10\\ \\text{m}$ against distance $26\\ \\text{m}$: the turn costs the gap, exactly as the strip picture in the text shows."
              ],
              answer: "Displacement +10 m, distance 26 m; average velocity 2 m/s, average speed 5.2 m/s",
              figures: [
                {
                  caption: "The two legs as v-t strips: +6 m/s for 3 s banks area +18 m, then -4 m/s for 2 s takes back 8 m, leaving displacement +10 m inside a distance of 26 m.",
                  svg: pf3BSvg(520, 200, 'Two velocity-time strips: forward area 18 m, backward area 8 m', [
                    pf3BTxt(250, 24, 'the two legs of the journey', 12, cB.tealInk),
                    pf3BArrow(40, 90, 475, 90, cB.ink, 1.5),
                    pf3BTxt(36, 94, '0', 10, cB.ink, 'end'),
                    pf3BBox(80, 42, 120, 48, cB.panel, cB.amber, 0),
                    pf3BTxt(140, 62, '+6 m/s', 11, cB.ink),
                    pf3BTxt(140, 78, 'for 3 s: area +18 m', 10, cB.tealInk),
                    pf3BBox(80, 90, 80, 32, cB.panel2, cB.orange, 0),
                    pf3BTxt(120, 106, '-4 m/s', 11, cB.ink),
                    pf3BTxt(120, 118, 'for 2 s', 10, cB.ink),
                    pf3BTxt(168, 110, 'area = -8 m', 10, cB.tealInk, 'start'),
                    pf3BTxt(330, 56, 'displacement 18 - 8 = 10 m', 11, cB.ink, 'start'),
                    pf3BTxt(330, 78, 'distance 18 + 8 = 26 m', 11, cB.tealInk, 'start'),
                    pf3BTxt(330, 102, 'avg velocity 10/5 = 2 m/s', 11, cB.ink, 'start'),
                    pf3BTxt(330, 126, 'avg speed 26/5 = 5.2 m/s', 11, cB.tealInk, 'start'),
                    pf3BTxt(250, 165, 'backward motion pays back 8 m of the 18 m banked', 10, cB.mid)
                  ])
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}


/* ================================================================== */
/* lesson 3.2 — from docs/research/pf-ch03-wip/part-pf303.ts */
/* ================================================================== */

const cC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fC = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf3CTxt = (x: number, y: number, s: string, size = 13, color = cC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fC}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf3CLine = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf3CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf3CCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf3CArrow = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.5): string =>
  pf3CLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf303: Lesson = {
  id: 'pf-motion-graphs-read-honestly',
  number: '3.3',
  title: 'Motion Graphs Read Honestly',
  concepts: ['position-time graph', 'velocity-time graph', 'slope', 'area under curve', 'acceleration-time graph', 'signed area', 'graph reading'],
  objectives: [
    'Read slopes and areas off position-time, velocity-time and acceleration-time graphs with the correct meaning attached to each',
    'Compute displacement as signed area on a velocity-time graph and distance as total area, and keep the two straight when the curve crosses the axis',
    'Derive the trapezoid day-trip total of 80 m and its honest average speed of 5.71 m/s from the three regions of a profile',
    'Convert between graph descriptions and motion descriptions in both directions, including sketching an x-t twin of a given v-t profile',
    'Name and avoid the four classic misreads that cost marks on graph questions',
  ],
  sources: ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
  blocks: [
    { kind: 'heading', text: 'Graphs as X-Rays' },
    { kind: 'para', text: 'A table of positions and times buries motion in numbers; a graph lays it bare. One glance at a well-drawn motion graph shows where the object sped up, where it rested, where it turned around, and how far it travelled — the way an x-ray shows the skeleton beneath the skin. That is why every physics course, from school registers to JEE modules, leans on three graphs so heavily: position against time, velocity against time, and acceleration against time. Each is a compressed biography of the motion, and each carries its information in a specific slot: slope in one, area in another.' },
    { kind: 'para', text: 'But compression cuts both ways. Because a graph carries so much meaning in so little ink, a careless reader extracts meaning that was never put there — and a careful reader extracts everything the graph owns. This lesson teaches the careful reading. Its covenant is short enough to memorise: on a position-time graph, slope means velocity; on a velocity-time graph, slope means acceleration and area means displacement; on an acceleration-time graph, area means the change in velocity. Every reading you will ever make is one of those five operations, applied to the right graph.' },
    { kind: 'callout', tone: 'definition', title: 'The graph-reading covenant', text: 'Slope on $x$-$t$ gives velocity (chord for average, tangent for instantaneous). On $v$-$t$, slope gives acceleration and signed area gives displacement; total area gives distance. On $a$-$t$, area gives the change in velocity. Nothing else on any of the three graphs carries meaning — and in particular the area of an $x$-$t$ graph means nothing at all.' },
    { kind: 'para', text: 'The covenant has a quiet corollary that examiners love to test: the meaning lives in the graph type, not in the shape. A straight rising line is uniform velocity on an $x$-$t$ graph, constant acceleration on a $v$-$t$ graph, and a rising jerk on an $a$-$t$ graph — the same ink, three different stories. So the first reflex on any graph question is to read the axes before reading the curve. The label on the vertical axis decides everything that follows, and half the classic misreads in this lesson\'s final gallery begin with a reader who skipped that step.' },
  { kind: 'para', text: 'Graphs also earned their place the honest way: by surviving. Before cheap computation, a laboratory recorded positions on paper strips and plotted them by hand, and the plot WAS the analysis — Galileo\'s inclined-plane timings, the photograph-and-rule era of motion studies, every classic of the literature worked its way to a curve first and a law second. The habit stuck because the eye is a superb slope detector: it catches the bend where acceleration changes sign faster than any table scan. When this chapter asks you to read graphs honestly, it is asking for a skill scientists still use daily, not a school ceremony.' },
  { kind: 'para', text: 'One more orientation before the detail: a motion graph is NOT a picture of the path. The x-t graph of a ball thrown straight up is a downward-opening parabola, but the ball travelled in a straight vertical line; the axes are "position value" against "clock reading", not a map. Keeping the graph-of-values idea separate from the map idea prevents the strangest misread of all — hunting for a turn-around "in the picture" where the geometry of the curve bends, when the real turn-around lives exactly where the velocity curve crosses zero.' },
  { kind: 'para', text: 'So the plan of this lesson follows the ladder itself. First the position-time graph and its slope slot, with the chord-and-tangent pair doing the average-versus-instantaneous work. Then the velocity-time graph, the hub of the chapter, where slope and area both pay out and where the signed-area rule earns its keep. Then the acceleration-time graph with its single area reading. The final sections collect the misreads — the four classic errors plus the unit slip — and close with the twin-sketch discipline that turns the covenant from a reading tool into a building tool.' },

    { kind: 'heading', text: 'The Position-Time Graph' },
    { kind: 'para', text: 'Position against time answers the question "where, when". Its slope answers "how fast, and which way": a steep positive slope is fast forward motion, a gentle negative slope is slow backward motion, a horizontal stretch is rest. For a straight-line segment of $x$-$t$, the velocity is uniform and the slope is everything; for a curve, the graph splits its meanings between the chord and the tangent. The chord joining two points on the curve carries the average velocity over that interval — the same chord craft you met in lesson 3.2, where the chord from $t = 1$ s ($x = 6$ m) to $t = 4$ s ($x = 24$ m) rose at $(24 - 6)/(4 - 1) = 6$ m/s.' },
    { kind: 'para', text: 'The tangent at a point carries the instantaneous velocity there, and on a curved graph the two generally disagree. On that same curve the tangent at $t = 2$ s climbs at about 8 m/s — steeper than the chord\'s 6 m/s — because the curve bends upward and the object is speeding through the middle faster than its interval average. When the curve bends the other way, the tangent lies below the chord instead. Neither is "right": they answer different questions, and the honest reader states which question each slope answers before quoting any number.' },
    { kind: 'callout', tone: 'insight', title: 'Chord versus tangent is a question about questions', text: 'Average velocity is "what steady speed would cover this interval"; instantaneous velocity is "how fast is it moving right now". The chord answers the first, the tangent answers the second, and on any curved $x$-$t$ graph they must differ — a chord equal to every tangent would force the graph to be a straight line.' },
    { kind: 'para', text: 'Flat stretches and corners deserve their own mention. A horizontal stretch on $x$-$t$ is genuine rest — the position holds still, so the velocity is zero, not small. A sharp corner between two straight segments is an instant change of velocity, the signature of an impact or a grab; real objects usually round that corner off, but examiners keep the sharp version because it makes the slope reading unambiguous on each side. Learning to narrate a graph — "cruising, then a hard stop, then a slow reverse" — is the fastest way to make the slope slots stick.' },
  { kind: 'para', text: 'Reading position VALUES off the graph matters as much as reading slopes. A curve that dips below the time axis is reporting negative positions — the object is on the negative side of the origin — and a return to the axis is a homecoming, not a pause. Two crossings of the same height at different times tell a there-and-back story; the vertical gap between any two points on the curve is the displacement between those instants, with its sign built in. The x-t graph is therefore also a displacement calculator, one pair of readings at a time, even though its area slot stays empty.' },
  { kind: 'para', text: 'Steepness deserves a word of caution too. On a position-time graph there is no physical meaning to "very steep indeed" beyond "moving fast": the slope is bounded by whatever speeds the object can actually achieve, and a vertical segment would claim infinite velocity, which no real motion delivers. If a sketch seems to demand one, the honest repair is to round the corner into a very steep but finite ramp — and to notice that the repair changes the average velocity only slightly while restoring physical sense.' },
  { kind: 'para', text: 'A worked sketch anchors the section. Imagine a delivery van on a straight street: it rolls forward at a steady 6 m/s for 5 s (a straight rising segment from 0 to 30 m), halts for 3 s (a horizontal stretch at 30 m), then reverses steadily at 2 m/s for 4 s (a gentle falling segment back to 22 m). The graph shows all three behaviours without a single number being computed on the van itself — the slopes report 6, 0 and -2 m/s, the final height reads 22 m, and the there-and-back structure is visible at a glance. That narrative power is why the x-t graph is the first graph every motion chapter draws, even though the v-t graph does the heavy computation later.' },
  { kind: 'para', text: 'The van also previews a bookkeeping subtlety worth naming now. Its total distance is $30 + 8 = 38$ m of genuine travel, but its displacement is $22 - 0 = +22$ m; the two numbers part company exactly because one segment ran backwards. On the x-t graph the reversal is a falling segment — something the position VALUE shows directly — while on the v-t graph the same reversal will be a dip below the axis. Keeping the two graphs\' division of labour in mind (positions and reversals on x-t; rates and areas on v-t) is half the reading craft of this whole lesson.' },

    { kind: 'heading', text: 'The Velocity-Time Graph' },
    { kind: 'para', text: 'Velocity against time is the workhorse, because both of its slots carry treasure: slope gives acceleration, and area gives displacement. The day-trip profile in Figure 1 shows all three at once. A cyclist ramps up from rest to 8 m/s over the first 4 s, cruises at 8 m/s for the next 6 s, then ramps down to rest over the final 4 s. The three regions under the profile are a triangle, a rectangle and a triangle again, and each region\'s area is a piece of the distance: $\\frac{1}{2} \\times 4 \\times 8 = 16$ m, then $6 \\times 8 = 48$ m, then $\\frac{1}{2} \\times 4 \\times 8 = 16$ m once more.' },
    { kind: 'figure', caption: 'The trapezoid day trip: a 4-second ramp to 8 m/s, a 6-second cruise, a 4-second ramp down — areas 16 + 48 + 16 = 80 m and an honest average of 5.71 m/s.', svg: pf3CSvg(640, 400, 'Velocity-time trapezoid: ramp to 8 m/s in 4 s, cruise 6 s, ramp down in 4 s; shaded areas 16, 48 and 16 metres totalling 80 m, average speed 5.71 metres per second', [
      pf3CTxt(320, 34, 'The trapezoid day trip', 17, cC.tealInk, 'middle', '700'),
      pf3CTxt(320, 54, 'three regions, three areas, one honest total', 11.5, cC.ink, 'middle'),
      // axes
      pf3CLine(72, 330, 588, 330, cC.ink, 2), pf3CLine(80, 84, 80, 338, cC.ink, 2),
      // ticks: time
      pf3CLine(80, 330, 80, 336, cC.ink, 1.5), pf3CLine(148, 330, 148, 336, cC.ink, 1.5), pf3CLine(216, 330, 216, 336, cC.ink, 1.5), pf3CLine(284, 330, 284, 336, cC.ink, 1.5), pf3CLine(352, 330, 352, 336, cC.ink, 1.5), pf3CLine(420, 330, 420, 336, cC.ink, 1.5), pf3CLine(488, 330, 488, 336, cC.ink, 1.5), pf3CLine(556, 330, 556, 336, cC.ink, 1.5),
      pf3CTxt(80, 350, '0', 10, cC.ink), pf3CTxt(148, 350, '2', 10, cC.ink), pf3CTxt(216, 350, '4', 10, cC.ink), pf3CTxt(284, 350, '6', 10, cC.ink), pf3CTxt(352, 350, '8', 10, cC.ink), pf3CTxt(420, 350, '10', 10, cC.ink), pf3CTxt(488, 350, '12', 10, cC.ink), pf3CTxt(556, 350, '14', 10, cC.ink),
      pf3CTxt(596, 334, 't (s)', 11, cC.ink, 'middle'),
      // ticks: velocity
      pf3CLine(74, 330, 80, 330, cC.ink, 1.5), pf3CLine(74, 282, 80, 282, cC.ink, 1.5), pf3CLine(74, 234, 80, 234, cC.ink, 1.5), pf3CLine(74, 186, 80, 186, cC.ink, 1.5), pf3CLine(74, 138, 80, 138, cC.ink, 1.5), pf3CLine(74, 90, 80, 90, cC.ink, 1.5),
      pf3CTxt(66, 334, '0', 10, cC.ink, 'end'), pf3CTxt(66, 286, '2', 10, cC.ink, 'end'), pf3CTxt(66, 238, '4', 10, cC.ink, 'end'), pf3CTxt(66, 190, '6', 10, cC.ink, 'end'), pf3CTxt(66, 142, '8', 10, cC.ink, 'end'), pf3CTxt(66, 94, '10', 10, cC.ink, 'end'),
      pf3CTxt(40, 60, 'v (m/s)', 11, cC.ink, 'middle'),
      // shaded regions
      `<polygon points="80,330 216,330 216,138" fill="#5eead4" opacity="0.45"/>`,
      `<polygon points="216,138 420,138 420,330 216,330" fill="#fef3c7" opacity="0.7"/>`,
      `<polygon points="420,138 556,330 420,330" fill="#ffedd5" opacity="0.8"/>`,
      // the profile
      pf3CLine(80, 330, 216, 138, cC.tealInk, 3), pf3CLine(216, 138, 420, 138, cC.tealInk, 3), pf3CLine(420, 138, 556, 330, cC.tealInk, 3),
      pf3CCircle(80, 330, 3.5, cC.tealInk), pf3CCircle(216, 138, 3.5, cC.tealInk), pf3CCircle(420, 138, 3.5, cC.tealInk), pf3CCircle(556, 330, 3.5, cC.tealInk),
      // region labels
      pf3CTxt(148, 302, '16 m', 12, cC.tealInk, 'middle', '700'),
      pf3CTxt(318, 240, '48 m', 12, cC.amber, 'middle', '700'),
      pf3CTxt(488, 302, '16 m', 12, cC.orange, 'middle', '700'),
      // slope labels clear of every line
      pf3CTxt(100, 240, '+2 m/s2', 10.5, cC.tealInk, 'end'),
      pf3CTxt(318, 124, 'steady 8 m/s', 10.5, cC.ink),
      pf3CTxt(500, 230, '-2 m/s2', 10.5, cC.orange, 'start'),
      // totals
      pf3CTxt(320, 380, 'total 80 m in 14 s — average 80/14 = 5.71 m/s', 12, cC.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Add the three areas and the trip totals 80 m in 14 s of riding, so the average speed — total distance over total time — is $80/14 \\approx 5.71$ m/s. Notice what that number is not: it is not the cruise speed, not the midpoint of 8 and 0, and not any slope on the graph. The average speed lives only in the ratio of the two totals, and the trapezoid profile makes that honest: the cyclist spent more time at 8 m/s than anywhere else, yet the ramps drag the average down to 5.71. Whenever a question hands you a compound profile, count the regions first and let each one pay its own area.' },
    { kind: 'example', title: 'The day trip, region by region', steps: [
      'Split: the profile has three regions — ramp up (0-4 s), cruise (4-10 s), ramp down (10-14 s).',
      'Take each area: $\\frac{1}{2} \\times 4 \\times 8 = 16$ m; $6 \\times 8 = 48$ m; $\\frac{1}{2} \\times 4 \\times 8 = 16$ m.',
      'Check the shapes: a ramp is a triangle (half base times height), a cruise is a rectangle (base times height).',
      'So, total distance $= 16 + 48 + 16 = 80$ m over 14 s, and average speed $= 80/14 \\approx 5.71$ m/s.',
    ], answer: '80 m total; average speed about 5.71 m/s' },
  { kind: 'para', text: 'The profile also teaches what the average really weighs. The cyclist spent 4 s gaining speed, 6 s enjoying it, and 4 s spending it — the cruise carried 48 of the 80 metres, nearly sixty per cent of the trip, while the two ramps together carried only 32. Slide the cruise longer and the average climbs toward 8; shrink it toward zero and the profile collapses into a single big triangle whose average is exactly half the peak. Every trapezoid sits between those limits, and reading where a given trip sits between them is a one-glance skill worth building on sight.' },
  { kind: 'para', text: 'Different profiles can share a total, which is why the graph, not the total, is the story. A cyclist who ramps hard to 10 m/s, cruises briefly and brakes hard can cover the same 80 m as our gentle tourist; the areas agree while the experiences differ completely. Exam questions exploit exactly this: they hand you the total and ask for the profile, or hand the profile and ask which rider arrived first. Both directions are answered by the same ladder — build areas, compare slopes, and let the profile keep its biography visible.' },
  { kind: 'para', text: 'The cruise rectangle also carries a quiet lesson about reading scales. The same trip drawn with the time axis compressed looks dramatic — towering ramps, a thin cruise — while the same trip with the velocity axis compressed looks flat and calm. Neither drawing lies: both keep the AREAS honest, because area is a product of the two axis scales, and the units ride along automatically (metres per second times seconds gives metres). The honest habit is to check the axis labels and their tick spacing before trusting any visual impression of steepness or flatness, exactly as one checks the axes before trusting a photograph in the newspapers.' },

    { kind: 'heading', text: 'Slope and Area Both Mean' },
    { kind: 'para', text: 'Because the two slots of the $v$-$t$ graph answer different questions, the ladder table below is worth memorising outright — it is the reading key for every graph question this shelf will ever ask. The pattern that makes it stick: each graph\'s slope hands you the NEXT quantity down the ladder ($x$-$t$ slope gives $v$; $v$-$t$ slope gives $a$), and each graph\'s area hands you the quantity one step up ($v$-$t$ area gives $x$; $a$-$t$ area gives $v$). The ladder ends at both ends: $x$-$t$ area means nothing, and there is no graph whose slope gives $x$.' },
    { kind: 'table', caption: 'The reading ladder: what slope and area mean on each graph', head: ['Graph', 'Slope gives', 'Area gives', 'Value at a point gives'], rows: [
      ['position-time (x-t)', 'velocity (chord = average, tangent = instantaneous)', 'nothing — never read it', 'position at that time'],
      ['velocity-time (v-t)', 'acceleration', 'displacement (signed); total area = distance', 'velocity at that time'],
      ['acceleration-time (a-t)', 'nothing at school depth', 'change in velocity over the interval', 'acceleration at that time'],
    ] },
    { kind: 'para', text: 'The ladder also explains why the $v$-$t$ graph is the examiner\'s favourite: it is the only one where both slots carry a different, examinable meaning. A single trapezoid on $v$-$t$ can be asked for its slope (the accelerations), its areas (the distance and displacement), and its values (the cruise speed) — three question families from one drawing. When you sketch motion yourself, sketch it on $v$-$t$ first for the same reason: it is the graph richest in readable structure, and the $x$-$t$ and $a$-$t$ twins can be derived from it by the ladder rules.' },
  { kind: 'derivation', title: 'Reading the ladder in one worked pass', statement: 'From the day-trip profile alone, derive the acceleration during each stage and the displacement in the first 4 s — using only the two slots.', steps: [
    { label: 'Slope of stage one', formula: 'a = (8 - 0)/4 = 2\\ \\text{m/s}^2', explanation: 'The ramp rises 8 m/s in 4 s, so its slope — the acceleration — is +2 m/s2.' },
    { label: 'Slope of stage two', formula: 'a = (8 - 8)/6 = 0', explanation: 'The cruise is horizontal: zero slope, zero acceleration, the definition of steady velocity.' },
    { label: 'Slope of stage three', formula: 'a = (0 - 8)/4 = -2\\ \\text{m/s}^2', explanation: 'The final ramp falls 8 m/s in 4 s: braking at -2 m/s2, the sign doing the vector work.' },
    { label: 'Area of the first stage', formula: 'x(4) = \\frac{1}{2} \\times 4 \\times 8 = 16\\ \\text{m}', explanation: 'The triangle under the ramp books 16 m of displacement in the first 4 s — the area slot paying out.' },
  ], result: 'Slopes +2, 0, -2 m/s2 and a first-stage displacement of 16 m — both slots of the v-t graph read in a single pass.' },
  { kind: 'para', text: 'The worked pass shows the double duty at full stretch: three slopes and an area, all from one drawing, no equation touched. Notice how the signs rode along for free — the braking slope came out negative because the line falls, and nobody had to declare a separate "deceleration" convention. This is the quiet advantage the graph holds over the formula sheet: the geometry keeps the bookkeeping, and the reader merely quotes what the slots report.' },

    { kind: 'heading', text: 'Signed Areas' },
    { kind: 'para', text: 'The day trip never turned around, so every area added. The moment a $v$-$t$ curve dips below the axis, the reading grows a second book-keeping rule: area above the axis is positive displacement, area below is negative displacement, and the displacement is their signed sum. Distance ignores the sign and adds every region as if it were positive. The two totals part company exactly at a turn-around, and the graph shows that turn-around as a crossing of the time axis — which is why the honest reader marks every crossing before computing anything.' },
    { kind: 'para', text: 'Figure 2 draws the most instructive signed-area case on the shelf: a ball thrown straight up at 19.6 m/s under $g = 9.8$ m/s². Its velocity falls linearly, crosses zero at $t = 2$ s (the apex), and goes negative until it returns to the thrower\'s hand at $t = 4$ s. The triangle above the axis has area $\\frac{1}{2} \\times 2 \\times 19.6 = 19.6$ m; the triangle below has the same area, counting negative. The displacement is $19.6 - 19.6 = 0$ — the ball came home — but the distance is $19.6 + 19.6 = 39.2$ m, because the ball genuinely climbed 19.6 m and then genuinely fell 19.6 m. One curve, two honest totals.' },
    { kind: 'figure', caption: 'The thrown ball: v-t falls from +19.6 m/s through zero at t = 2 s to -19.6 m/s at t = 4 s; the two triangles both carry 19.6 m of area, so displacement is 0 and distance is 39.2 m.', svg: pf3CSvg(640, 400, 'Velocity-time line for a ball thrown up at 19.6 metres per second: crosses zero at t = 2 seconds, reaches negative 19.6 at t = 4; above-axis and below-axis triangles each carry 19.6 metres of area', [
      pf3CTxt(320, 34, 'The thrown ball: signed areas on v-t', 17, cC.tealInk, 'middle', '700'),
      pf3CTxt(320, 54, 'g = 9.8 m/s2, launched at +19.6 m/s, caught at t = 4 s', 11.5, cC.ink, 'middle'),
      // axes: t horizontal at v=0 (y=200); v vertical at x=90
      pf3CLine(90, 200, 500, 200, cC.ink, 2), pf3CLine(90, 60, 90, 340, cC.ink, 2),
      // ticks: t = 0..4 at x = 100 + 115 t
      pf3CLine(100, 200, 100, 206, cC.ink, 1.5), pf3CLine(215, 200, 215, 206, cC.ink, 1.5), pf3CLine(330, 200, 330, 206, cC.ink, 1.5), pf3CLine(445, 200, 445, 206, cC.ink, 1.5),
      pf3CTxt(100, 222, '0', 10, cC.ink), pf3CTxt(215, 222, '1', 10, cC.ink), pf3CTxt(330, 222, '2', 10, cC.ink), pf3CTxt(445, 222, '3', 10, cC.ink), pf3CTxt(560, 222, '4', 10, cC.ink),
      pf3CTxt(540, 195, 't (s)', 11, cC.ink, 'middle'),
      // v ticks
      pf3CLine(84, 82, 90, 82, cC.ink, 1.5), pf3CLine(84, 200, 90, 200, cC.ink, 1.5), pf3CLine(84, 318, 90, 318, cC.ink, 1.5),
      pf3CTxt(80, 86, '+19.6', 10, cC.ink, 'end'), pf3CTxt(80, 204, '0', 10, cC.ink, 'end'), pf3CTxt(80, 322, '-19.6', 10, cC.ink, 'end'),
      pf3CTxt(48, 60, 'v (m/s)', 11, cC.ink, 'middle'),
      // shaded signed regions
      `<polygon points="100,82 330,200 100,200" fill="#5eead4" opacity="0.45"/>`,
      `<polygon points="330,200 460,318 460,200" fill="#ffedd5" opacity="0.8"/>`,
      // the v-t line
      pf3CLine(100, 82, 460, 318, cC.tealInk, 3),
      pf3CCircle(100, 82, 3.5, cC.tealInk), pf3CCircle(330, 200, 4.5, cC.red), pf3CCircle(460, 318, 3.5, cC.tealInk),
      // labels clear of every line
      pf3CTxt(120, 64, 'launch at +19.6 m/s', 10.5, cC.tealInk, 'start'),
      pf3CTxt(170, 165, '+19.6 m', 12, cC.tealInk, 'middle', '700'),
      pf3CTxt(430, 260, '-19.6 m', 12, cC.orange, 'middle', '700'),
      pf3CTxt(352, 186, 'apex: t = 2 s, v = 0', 10.5, cC.red, 'start'),
      pf3CTxt(320, 380, 'displacement 19.6 - 19.6 = 0 m, but distance 19.6 + 19.6 = 39.2 m', 12, cC.ink, 'middle', '700'),
    ]) },
    { kind: 'example', title: 'The ball, read in two ledgers', steps: [
      'Split: the flight is one straight $v$-$t$ line from +19.6 m/s down to -19.6 m/s, crossing zero at $t = 2$ s.',
      'Take the areas: above the axis $\\frac{1}{2} \\times 2 \\times 19.6 = 19.6$ m; below the axis $\\frac{1}{2} \\times 2 \\times 19.6 = 19.6$ m.',
      'Signed ledger: displacement $= +19.6 + (-19.6) = 0$ m — the ball returns to the thrower.',
      'Unsigned ledger: distance $= 19.6 + 19.6 = 39.2$ m — the climb and the fall both really happened.',
    ], answer: 'displacement 0 m; distance 39.2 m' },
  { kind: 'para', text: 'The same two-ledger discipline settles longer commutes. A courier rides 6 s at +5 m/s, pauses 2 s, then reverses at -4 m/s for 5 s: the areas are +30 m, 0 m and -20 m, so the displacement is +10 m while the distance is 50 m. The pause contributes a zero-width story to both ledgers but matters enormously to the reading — it is the horizontal stretch where the courier decides to go back. Sketching the three rectangles before computing anything keeps the signs attached to their segments, which is precisely the discipline the signed-area rule exists to enforce.' },
  { kind: 'para', text: 'Notice also what the signed reading does for symmetry arguments. A flight that lands at the launch height always books equal areas above and below the axis — the climb and the fall are mirror triangles whenever the speeds at launch and landing match in size. That symmetry converts a two-triangle computation into one computation plus one "times two", and it is the reason the thrown-ball totals are so easy to trust. Whenever a v-t curve looks symmetric about the crossing, check the symmetry first; it halves the arithmetic honestly.' },
  { kind: 'para', text: 'Asymmetry is where the reading earns its keep, so it deserves one honest example. Launch the same ball at 29.4 m/s but catch it on a ledge 4.9 m ABOVE the throw point: the up-triangle now carries $\\frac{1}{2} \\times 3 \\times 29.4 = 44.1$ m (the apex comes at $t = 3$ s), while the down-triangle carries only $44.1 - 4.9 = 39.2$ m, booked negative. The displacement is $44.1 - 39.2 = +4.9$ m — the ledge height, exactly as it should be — and the distance is $83.3$ m. The graph books every claim with a sign and a region, and the ledgers still balance; that is the whole discipline in one flight.' },
  { kind: 'para', text: 'A caution about vocabulary closes the section. Physicists reserve "displacement" for the signed vector and "distance travelled" for the unsigned total, and graph questions deliberately use the wrong half of the pair to test the reader. "How far does it fall?" is a distance question (the unsigned triangle); "where does it end up?" is a displacement question (the signed sum). Reading the question\'s noun BEFORE touching the areas is the two-second habit that makes the signed-area rule pay out every time it is needed.' },
    { kind: 'callout', tone: 'warn', title: 'Zero displacement is not zero travel', text: 'On any closed flight the signed areas cancel and the displacement reads zero — but the distance ledger keeps every region. The thrown ball shows both numbers on one graph: 0 m and 39.2 m. An answer of "the ball did not move" confuses the two ledgers; the ball moved 39.2 m and merely ended where it began.' },

    { kind: 'heading', text: 'The Acceleration-Time Graph' },
    { kind: 'para', text: 'At the foot of the ladder sits the $a$-$t$ graph, and its single reading rule is the area: the area under an $a$-$t$ curve between two times is the change in velocity over that interval. A rectangle at $a = 2$ m/s² lasting 6 s therefore reports $\\Delta v = 12$ m/s — whatever the velocity was, it is now 12 m/s more (or less, if the rectangle sits below the axis). For the uniform-acceleration register of lesson 3.4 the $a$-$t$ graph is always a flat line, which is precisely why the three equations work there; the moment acceleration varies, the flat line breaks into ramps and the equations give way to graph reading.' },
    { kind: 'para', text: 'The $a$-$t$ graph is also the honest mirror for signs. Braking at $-4$ m/s² (the 20-to-rest-in-5-s stop of lesson 3.2) draws a rectangle below the axis carrying area $-20$ m/s of velocity change — the velocity falls by 20 m/s, from 20 to 0. The graph does not care that the driver calls it "decelerating"; it books the change with its sign, exactly as the $v$-$t$ ledger books displacement. Keeping that sign discipline here is what makes the braking and free-fall registers of lesson 3.4 read cleanly.' },
  { kind: 'para', text: 'The ladder can also be climbed in reverse: given an a-t profile, integrate it by areas to get the v-t profile, then integrate again to get x-t. For the day trip this runs backwards beautifully — a flat a-t line at +2 for 4 s, at 0 for 6 s, at -2 for 4 s integrates to the trapezoid of Figure 1, and integrating the trapezoid gives the smooth rise-plateau-settle S-curve of position. Real telemetry chains work exactly this way: accelerometers record a-t, and position is reconstructed by two honest rounds of area counting. The graphs are not three separate objects but one motion seen from three rungs.' },
  { kind: 'para', text: 'A final vocabulary note before the gallery. The rate of change of acceleration is called jerk, and it is exactly what an a-t graph\'s slope would report — a slot the ladder deliberately leaves unread at this depth. The omission is principled: school registers hold acceleration constant or piecewise constant, so jerk stays either zero or a spike at stage boundaries. But the ladder\'s shape tells you where the idea will slot in later: slope hands down, area hands up, and the ladder has one more rung below a with room to spare.' },
  { kind: 'para', text: 'The a-t graph also settles a question students often ask late: what does the AREA below an a-t axis mean physically? The same signed logic as the v-t graph applies — area above the axis adds velocity in the positive direction, area below adds velocity in the negative direction, and a profile with equal areas on both sides integrates to zero net change (the object ends as fast as it started, whatever adventures happened in between). A braking rectangle below the axis is therefore not a "negative acceleration story" to be feared; it is just velocity being spent, booked with the honest sign the register deserves.' },

    { kind: 'heading', text: 'The Misread Gallery' },
    { kind: 'para', text: 'Four misreads account for nearly every lost mark on graph questions, and each is a covenant violation with a name. First, slope-value confusion: reading the value of a $v$-$t$ graph as if it were acceleration, or its slope as if it were velocity — the ladder says slope gives acceleration, value gives velocity. Second, the $x$-$t$ area: computing an "area" under a position-time graph and calling it distance; the ladder says that slot is empty. Third, the dropped sign: adding a below-axis region as positive, which inflates displacement and quietly destroys the return-trip structure. Fourth, the apex muddle: on a thrown ball\'s $v$-$t$ line, claiming the apex has zero acceleration because it has zero velocity — the slope there is still $-9.8$ m/s².' },
    { kind: 'para', text: 'The cure for all four is the same two-beat ritual: read the axes, then ask which slot the question wants. Slope questions are about rates; area questions are about totals; value questions are about the moment. A reader who runs the ritual on every graph question converts the misread gallery from a hazard into a checklist — and the checklist, unlike memory, does not degrade under exam pressure.' },
  { kind: 'para', text: 'Watch the ritual repair a live misread. A question shows a v-t line falling steeply and asks "how far did it travel in the first second?"; the panicked answer quotes the velocity. The ritual catches it: axes read (velocity, time); the slot named is a total, so area, not value; the area of the first second is the small triangle under the line, computed at half the base times the height. One breath of ritual converts a wrong number into a right one — and the same breath works when the trap is an x-t "area", a dropped below-axis region, or an apex asked for its acceleration.' },
  { kind: 'para', text: 'The gallery has one more resident worth naming: the unit slip. An area on a v-t graph carries the units of its factors — metres per second TIMES seconds — so the displacement arrives in metres, not in metres per second. A candidate who writes "the area is 80 m/s" has read the right slot and reported the wrong unit, and examiners penalise the slip as a reading error, not a typo. Attach the units at the moment you name the slot; the habit costs one second and saves the mark.' },
  { kind: 'para', text: 'The gallery closes with the meta-misread: answering a graph question with a formula instead of a reading. A candidate who sees "uniform acceleration" and reaches for the three equations of lesson 3.4 is not wrong about physics — but the question asked what the GRAPH says, and the graph answers in slopes and areas. On a marked script the distinction is visible instantly: the graph-reader writes "slope = 2 m/s2 from the ramp" and the formula-reacher writes "v = u + at" and computes a number the graph never drew. When the question names a graph, the graph is the evidence; the equations are for the stages the graph cannot reach.' },
    { kind: 'terms', items: [
      { term: 'chord slope', def: 'The slope of the straight line joining two points on an x-t curve; it gives the average velocity over that interval.' },
      { term: 'signed area', def: 'The area between a v-t curve and the time axis counted positive above and negative below; its sum is the displacement.' },
      { term: 'apex', def: 'The highest point of a vertical flight, where the velocity crosses zero while the acceleration stays at the full -9.8 m/s2.' },
      { term: 'trapezoid profile', def: 'A compound v-t shape made of ramp-cruise-ramp pieces, whose regions are read one area at a time.' },
      { term: 'graph ladder', def: 'The mapping in which slope hands down the next kinematic quantity (x-t gives v, v-t gives a) and area hands one back up (v-t area gives x, a-t area gives v).' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'The examiner\'s contract', text: 'Graph questions are graded on the slot, not the shape: state which graph you are reading, which slot (slope, area or value) the question names, and the units of the result. An answer of "5.71" without "m/s" and without "average speed" earns half marks at best; the same number wearing its slot and unit earns full marks.' },
    { kind: 'heading', text: 'Twin Sketches: Reading Backward' },
    { kind: 'para', text: 'The covenant cuts both ways: it tells you how to read a given graph, and it tells you how to BUILD the graph a description implies. Given "accelerates steadily from rest for 4 s to 8 m/s, cruises 6 s, brakes steadily to rest in 4 s", the v-t sketch is the trapezoid of Figure 1 directly; the x-t twin is obtained by integrating each stage (the areas accumulate: 16 m at t = 4, 64 m at t = 10, 80 m at t = 14), producing a curve that steepens, then straightens at the cruise slope, then flattens as the braking spends the velocity. The a-t twin is the three-step staircase at +2, 0, -2 m/s2. One description, three twins, all derived — never guessed.' },
    { kind: 'para', text: 'Twin-building is the strongest self-test this chapter offers, because the ladder leaves no freedom: an error in any stage shows up as a kink in the wrong place or an area that fails to total. A four-point audit catches everything — check the slopes against the stages, check the accumulated areas against the distances, check the end values against the story\'s last line. When all three agree, the sketch is honest; when they disagree, the disagreement locates the misunderstanding better than any marking scheme could.' },
    { kind: 'list', items: [
      'Rest on x-t: a horizontal stretch; on v-t: the whole curve sitting on the axis; on a-t: nothing special — rest is a velocity statement, not an acceleration one.',
      'Uniform velocity on v-t: a horizontal stretch at height v; the x-t twin is a straight rising line of that slope.',
      'Uniform acceleration on v-t: any straight sloped segment; the x-t twin is a parabola over that interval.',
      'Turn-around on v-t: every axis crossing; the x-t twin peaks or dips exactly at the matching instant.',
      'Stage boundaries: corners on v-t (piecewise-constant a) appear as slope changes on x-t and steps on a-t.',
    ] },
  { kind: 'para', text: 'One final twin worth sketching by hand is the day trip\'s own x-t: starting flat-ish (the ramp is a gentle parabola), straightening through the cruise (a straight segment of slope 8 m/s between x = 16 and x = 64), then easing back to flat as the last 16 m are spent. The S-shape that emerges — slow, fast, slow in slope language — is the classic signature of any there-and-back-to-rest journey, and recognising it on sight is the last reading habit this lesson asks you to bank. The next lesson takes the algebra of the uniform ramp seriously and earns the three equations the graphs have been hinting at all along.' },

    { kind: 'quiz', items: [
      { q: 'On a velocity-time graph, the displacement between two times is read as:', options: ['the signed area between the curve and the time axis', 'the slope of the curve at the later time', 'the length of the curve itself', 'the value of the curve at the midpoint'], answer: 0, explain: 'The covenant books displacement in the area slot of the v-t graph, counted positive above the axis and negative below; slope on this graph gives acceleration, and curve length means nothing kinematic.' },
      { q: 'A ball is thrown straight up at 19.6 m/s with g = 9.8 m/s2. On its v-t graph, the curve crosses the time axis at:', options: ['0.5 s', '4 s', '2 s', 'the curve never crosses'], answer: 2, explain: 'The velocity falls by 9.8 m/s every second from +19.6, so it reaches zero at 19.6/9.8 = 2 s — the apex — and the crossing of the axis is exactly the turn-around mark the signed-area reading needs.' },
      { q: 'The slope of the chord joining two points on a curved position-time graph gives:', options: ['the instantaneous velocity at the second point', 'the average velocity over that interval', 'the acceleration over that interval', 'the distance travelled in that interval'], answer: 1, explain: 'Chord slope is the interval average by definition — (change in position)/(change in time) — while the instantaneous value belongs to the tangent, and acceleration lives on the v-t graph, not on x-t.' },
      { q: 'On the day-trip profile (ramp to 8 m/s over 4 s, cruise at 8 m/s for 6 s, ramp down over 4 s), the total distance is:', options: ['64 m', '72 m', '96 m', '80 m'], answer: 3, explain: 'The three regions carry 16 + 48 + 16 = 80 m; the two ramp triangles hold 16 m each and the cruise rectangle holds 48 m, so 80 m over 14 s gives the honest average of about 5.71 m/s.' },
      { q: 'A region of a v-t graph lying below the time axis contributes:', options: ['negative displacement, and the distance ledger still counts its size', 'nothing — only areas above the axis count', 'a positive displacement, since area cannot be negative', 'an error state: the graph must be redrawn'], answer: 0, explain: 'Below-axis area books negative displacement while the distance ledger counts the same region as positive travel — the thrown ball\'s two triangles (0 m displacement, 39.2 m distance) are the canonical demonstration.' },
    ] },
    { kind: 'exercises', title: 'Practice — reading graphs honestly', sets: [
      { level: 'L1', questions: [
        { q: 'A bicycle ramps up from 0 to 6 m/s in 3 s at a steady rate. What acceleration does the v-t slope report, and what shape is the region under the profile?', solution: ['Take the slope: $a = (6 - 0)/3 = 2$ m/s².', 'Check the shape: a steady ramp on $v$-$t$ is a straight rising line.', 'So, the slope reports $a = 2$ m/s², and the region under it is a right triangle.'], answer: 'a = 2 m/s2; triangle' },
        { q: 'A cart cruises at a steady 5 m/s for 6 s. Compute the distance from the v-t area.', solution: ['Split: steady cruise is a rectangle on $v$-$t$.', 'Take the area: $5 \\times 6 = 30$ m.', 'Hence the cart covers 30 m.'], answer: '30 m' },
      ] },
      { level: 'L2', questions: [
        { q: 'A tram profile: ramps 0 to 4 m/s over 2 s, cruises at 4 m/s for 4 s, ramps down to rest over 2 s. Find the total distance.', solution: ['Split into three regions: ramp, cruise, ramp.', 'Take the areas: $\\frac{1}{2} \\times 2 \\times 4 = 4$ m; $4 \\times 4 = 16$ m; $\\frac{1}{2} \\times 2 \\times 4 = 4$ m.', 'So, total $= 4 + 16 + 4 = 24$ m over 8 s.'], answer: '24 m' },
        { q: 'On an x-t graph, a chord joins ($t = 2$ s, $x = 3$ m) to ($t = 5$ s, $x = 9$ m). What velocity does it report?', solution: ['Take the slope: $(9 - 3)/(5 - 2) = 6/3 = 2$ m/s.', 'Name the slot: a chord on $x$-$t$ is the average velocity.', 'Hence the interval average is 2 m/s.'], answer: '2 m/s average velocity' },
      ] },
      { level: 'L3', questions: [
        { q: 'For the thrown ball of Figure 2 (launch +19.6 m/s, g = 9.8), state the displacement and the distance for the whole 4 s flight, and say where the graph shows the difference.', solution: ['Take the two triangle areas: 19.6 m above the axis, 19.6 m below.', 'Signed ledger: $+19.6 - 19.6 = 0$ m displacement.', 'Unsigned ledger: $19.6 + 19.6 = 39.2$ m distance.', 'The difference lives at the axis crossing at $t = 2$ s — the turn-around.', 'Check: $\\frac{1}{2} \\times 2 \\times 19.6 = 19.6$ m on both sides.'], answer: 'displacement 0 m, distance 39.2 m', figures: [{ caption: 'The two ledger triangles of the thrown ball, 19.6 m each on opposite sides of the axis.', svg: pf3CSvg(320, 200, 'Mini signed-area sketch: a small v-t line crossing zero with one shaded triangle above and one below, each labelled 19.6 m', [
          pf3CTxt(160, 24, 'Two ledgers, one line', 12, cC.tealInk, 'middle', '700'),
          pf3CLine(30, 110, 300, 110, cC.ink, 1.5), pf3CLine(40, 30, 40, 180, cC.ink, 1.5),
          `<polygon points="40,40 170,110 40,110" fill="#5eead4" opacity="0.5"/>`,
          `<polygon points="170,110 290,170 290,110" fill="#ffedd5" opacity="0.8"/>`,
          pf3CLine(40, 40, 290, 170, cC.tealInk, 2.5),
          pf3CCircle(170, 110, 3.5, cC.red),
          pf3CTxt(95, 85, '+19.6 m', 10, cC.tealInk, 'middle', '700'),
          pf3CTxt(238, 148, '-19.6 m', 10, cC.orange, 'middle', '700'),
          pf3CTxt(186, 104, 't = 2 s', 9.5, cC.red, 'start'),
        ]) }] },
        { q: 'An acceleration-time graph holds a steady 3 m/s2 for 5 s. What change in velocity does its area report?', solution: ['Take the area: $3 \\times 5 = 15$ m/s.', 'Name the slot: $a$-$t$ area gives $\\Delta v$.', 'Hence the velocity grows by 15 m/s over the interval.'], answer: 'delta-v = 15 m/s' },
      ] },
      { level: 'L4', questions: [
        { q: 'A runner accelerates steadily from rest to 12 m/s in 6 s. From the v-t triangle, find the distance covered and the average speed.', solution: ['Split: one ramp, so one triangle.', 'Take the area: $\\frac{1}{2} \\times 6 \\times 12 = 36$ m.', 'So, average speed $= 36/6 = 6$ m/s — exactly half the final speed, as the triangle guarantees.', 'Check: the chord on the matching $x$-$t$ parabola would agree.'], answer: '36 m; average 6 m/s', figures: [{ caption: 'The ramp triangle: half of 6 s times 12 m/s gives 36 m.', svg: pf3CSvg(320, 200, 'Mini triangle sketch: v ramps from 0 to 12 in 6 seconds, shaded triangle labelled 36 m', [
          pf3CTxt(160, 24, 'One ramp, one triangle', 12, cC.tealInk, 'middle', '700'),
          pf3CLine(30, 160, 300, 160, cC.ink, 1.5), pf3CLine(40, 30, 40, 168, cC.ink, 1.5),
          `<polygon points="40,160 250,40 250,160" fill="#5eead4" opacity="0.5"/>`,
          pf3CLine(40, 160, 250, 40, cC.tealInk, 2.5),
          pf3CTxt(150, 120, '36 m', 11, cC.tealInk, 'middle', '700'),
          pf3CTxt(262, 44, '12', 9.5, cC.ink, 'start'),
          pf3CTxt(250, 176, '6 s', 9.5, cC.ink),
        ]) }] },
        { q: 'A drone flies at +8 m/s for 5 s, then at -3 m/s for 4 s. Compute its displacement and its distance from the two v-t rectangles.', solution: ['Take the areas: $8 \\times 5 = 40$ m above the axis; $3 \\times 4 = 12$ m below.', 'Signed ledger: $40 - 12 = 28$ m displacement.', 'Unsigned ledger: $40 + 12 = 52$ m distance.', 'So, the drone ends 28 m out having flown 52 m.'], answer: 'displacement 28 m, distance 52 m' },
      ] },
      { level: 'L5', questions: [
        { q: 'For $x(t) = t^{2}$ (SI units), compute the chord slope between $t = 2$ s and $t = 4$ s, the tangent slope at $t = 3$ s, and explain why they agree here.', solution: ['Chord: $(x(4) - x(2))/(4 - 2) = (16 - 4)/2 = 6$ m/s.', 'Tangent at the midpoint of a symmetric interval: $v(t) = 2t$ gives $v(3) = 6$ m/s.', 'So, both read 6 m/s — the midpoint tangent equals the chord only on symmetric intervals of a parabola.', 'Check: at $t = 2$ or $t = 4$ the tangent gives 4 and 8 m/s, and the chord lies between them.'], answer: 'chord 6 m/s, midpoint tangent 6 m/s' },
        { q: 'A tram profile has three equal 4-second stages: ramp up from rest to $v$, cruise at $v$, ramp down to rest. Its total distance is 96 m. Find $v$.', solution: ['Split: ramp area $\\frac{1}{2} \\times 4 \\times v = 2v$; cruise $4v$; ramp $2v$.', 'So, total $= 2v + 4v + 2v = 8v$.', 'Set $8v = 96$ and get $v = 12$ m/s.', 'Check: regions 24 + 48 + 24 = 96 m.'], answer: 'v = 12 m/s' },
      ] },
      { level: 'L6', questions: [
        { q: 'A puck slides at +10 m/s for 3 s, then at -6 m/s for 5 s. Show that it returns to its start, and compute the total path length.', solution: ['Take the areas: $+30$ m above, $-30$ m below the axis.', 'Signed ledger: $30 - 30 = 0$ m displacement — it is back home.', 'Unsigned ledger: $30 + 30 = 60$ m of genuine travel.', 'So, the two ledgers part company exactly as the axis crossing demands.'], answer: 'displacement 0 m, distance 60 m' },
        { q: 'An a-t profile: acceleration ramps linearly from 0 to 6 m/s2 over 3 s, holds 6 m/s2 for 3 s, then ramps back to 0 over 3 s. Find the total change in velocity.', solution: ['Split: two ramp triangles and one rectangle.', 'Take the areas: $\\frac{1}{2} \\times 3 \\times 6 = 9$ m/s; $3 \\times 6 = 18$ m/s; $\\frac{1}{2} \\times 3 \\times 6 = 9$ m/s.', 'So, $\\Delta v = 9 + 18 + 9 = 36$ m/s.', 'Check: the same trapezoid logic as the day trip, one rung down the ladder.'], answer: 'delta-v = 36 m/s' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 3.3 — from docs/research/pf-ch03-wip/part-pf304.ts */
/* ================================================================== */

const cD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fD = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf3DTxt = (x: number, y: number, s: string, size = 13, color = cD.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fD}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf3DLine = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf3DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf3DCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf3DArrow = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.5): string =>
  pf3DLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf304: Lesson = {
  id: 'pf-three-equations-uniform-acceleration',
  number: '3.4',
  title: 'The Three Equations',
  concepts: ['uniform acceleration', 'kinematic equations', 'graphical derivation', 'nth-second displacement', 'braking distance', 'free fall'],
  objectives: [
    "Derive and apply the three uniform-acceleration equations $v = u + at$, $s = ut + \\frac{1}{2}at^{2}$ and $v^{2} = u^{2} + 2as$, choosing at sight the equation that skips the quantity the problem never gives.",
    "Read the second equation as an area identity on the velocity-time graph, splitting the trapezoid into the rectangle $ut$ and the triangle $\\frac{1}{2}at^{2}$, and verify it with the pinned run $u = 5$, $a = 2$, $t = 3$.",
    "Use the average-velocity shortcut $s = \\frac{u + v}{2}\\,t$ and state its uniform-acceleration licence precisely.",
    "Compute displacement in the nth second from $D_{n} = u + \\frac{a}{2}(2n - 1)$ and explain when it is a distance and when it is not.",
    "Run the braking register — stopping time, braking distance $\\frac{v^{2}}{2|a|}$, reaction distance and the four-times law — and solve dropped, thrown-up and thrown-down free-fall problems with signed $g$."
  ],
  sources: ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
  blocks: [
    { kind: 'heading', text: 'The Uniform-Acceleration Contract' },
    {
      kind: 'para',
      text: "The last lesson followed velocity as it changed and named the rate of that change acceleration; this lesson settles into the one regime in which the rate never itself changes, and everything about the motion folds into a handful of symbols. The regime is uniform acceleration, and the name is a contract with two clauses at once. The magnitude of the acceleration stays constant, so the velocity gains or loses the same number of metres per second during every second of the journey; and the direction of the acceleration stays constant too, so all those gains and losses pile up along one fixed line. When both clauses hold, the velocity-time graph can only be a straight line, because a constant rate of change is precisely what a straight graph records. That single geometric fact is the engine of the whole lesson: three working equations, one area picture, a braking register and the entire free-fall family all fall out of it, and none of them ever needs anything more than the slope and the area of a straight line. The regime is also the one every examination board tests hardest, because it is the one where the mathematics is strong enough to carry real predictions: given any three of the five symbols, the equations hand you the other two, and the graph hands you a picture of the same fact. Before the algebra begins, then, it pays to be absolutely clear about what the contract licenses and what it forbids, since nearly every error in this chapter traces back to a clause of the contract being quietly violated rather than to the algebra itself."
    },
    {
      kind: 'para',
      text: "Because the direction never changes, every vector in the problem collapses to a signed number on one axis, and signs quietly do the work that vectors would otherwise demand. Choose the positive direction once, at the start of a problem; after that, initial velocity, final velocity, acceleration and displacement each carry a plus or minus sign that says which way they point, and the algebra runs on ordinary numbers. The working alphabet deserves a careful introduction, since the rest of kinematics speaks it: $u$ is the initial velocity in metres per second (the type $L T^{-1}$), $v$ is the final velocity, $a$ is the uniform acceleration in metres per second squared (the type $L T^{-2}$), $t$ is the elapsed time in seconds, and $s$ is the displacement along the line of motion, which is not always the distance travelled. A negative $a$ does not automatically mean slowing down; it means the acceleration points along the negative axis, which slows a body moving positively and speeds up a body moving negatively. Keep the five symbols and their signs straight and every derivation below is two lines of algebra; lose one sign and the same algebra will confidently produce nonsense. Two habits make the sign work automatic. First, sketch a small axis arrow at the top of every solution and mark the chosen positive direction before writing a single equation, so that later signs have something to be measured against. Second, translate every minus sign into words as you write it: a negative velocity means the body moves against the chosen axis, a negative acceleration means the velocity is being pushed toward that axis, and a negative displacement means the body ends on the negative side of its start. Problems in this chapter are designed so that the signs, once chosen honestly, carry the whole solution."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: uniform acceleration',
      text: "A body moves with uniform acceleration when its velocity changes by equal amounts in equal intervals of time and all the changes point along one fixed direction — that is, when the acceleration vector has both constant magnitude and constant direction. The velocity-time graph is then a straight line whose slope is $a$, the displacement-time graph is a parabola, and every equation of this lesson holds exactly for the whole motion. Uniform acceleration is the only regime the three equations are licensed to describe."
    },
    { kind: 'heading', text: 'The First Equation' },
    {
      kind: 'para',
      text: "The first equation is buried inside the definition of acceleration itself. Uniform acceleration means the velocity changes by the same amount every second, so the total change is proportional to the elapsed time: in symbols, $a = \\frac{v - u}{t}$, the same ratio whichever interval of the motion you inspect. Nothing stops us from rearranging a definition. Multiply both sides by $t$ and the fraction clears; add $u$ to both sides and the final velocity stands alone. What emerges is $v = u + at$, and it deserves to be read as an update rule rather than an abstract identity: the final velocity is the initial velocity plus the change that the acceleration delivers, at the rate $a$ for every second the deposits run. Velocity is a bank balance, acceleration is the constant deposit rate, time is the number of seconds the account is left open, and the equation is the statement of that bookkeeping. The derivation itself is the shortest in the chapter, but its brevity is the point: the first equation is not a new fact at all, it is the definition of acceleration rewritten so that the unknown can sit on the left. When an examination asks for the derivation, the examiner wants exactly these two moves — multiply by the time, add the initial velocity — performed in the open, with the uniformity assumption named as the licence that makes the ratio valid over the whole interval rather than merely over an instant."
    },
    {
      kind: 'para',
      text: "The update rule rewards a minute of limit-checking. Set $a = 0$ and it collapses to $v = u$, the signature of uniform velocity; set $u = 0$ and it becomes $v = at$, the signature of something speeding up from rest; let $t$ grow and the velocity grows linearly, forever, which is the promise hidden inside the phrase uniform acceleration. The units agree by construction, because metres per second squared multiplied by seconds leaves metres per second. The signs behave exactly as the contract promised. Brake a car from 25 m/s at $a = -5\\ \\text{m/s}^{2}$ and the rule reads $v = 25 - 5t$, counting the speed down to zero at $t = 5$ s; throw a ball upward at 19.6 m/s with $a = -9.8\\ \\text{m/s}^{2}$ and the same rule counts the speed down to zero at the apex in 2 s. One line of algebra covers braking, coasting and flight, and the signs do all of the vector bookkeeping. Notice too what the equation cannot do: it contains no $s$, so it answers how fast, never how far, and the second equation exists precisely to answer that other question. A final word on reading speed: the equation produces $v$, the instantaneous velocity at the end of the interval, not an average over it. During braking at $-5\\ \\text{m/s}^{2}$ the velocity slides through every value between 25 and 0, and the equation names only the one at the end of the countdown; the average during the same interval is the midpoint, a different number that the shortcut section will exploit. Keeping final velocity and average velocity distinct from the first line of a problem prevents the most common beginner slip in kinematics."
    },
    {
      kind: 'derivation',
      title: 'Deriving the first equation from the definition',
      statement: 'Uniform acceleration fixes the rate of velocity change; three algebraic moves turn that rate into the working formula.',
      steps: [
        { label: 'Definition', formula: 'a = \\frac{v - u}{t}', explanation: "Acceleration is the change in velocity divided by the time taken, and uniformity means this ratio is the same whichever interval of the motion you inspect." },
        { label: 'Multiply by t', formula: 'a\\,t = v - u', explanation: "Multiplying both sides by the elapsed time clears the fraction and isolates the total velocity change, which is exactly what the product at measures." },
        { label: 'So', formula: 'v = u + at', explanation: "Adding the initial velocity to the total change names the final velocity, and the first equation of uniform acceleration stands complete." }
      ],
      result: 'Final velocity equals initial velocity plus acceleration times time — an update rule valid only while a stays constant.'
    },
    { kind: 'heading', text: 'The Second Equation, Graphically' },
    {
      kind: 'para',
      text: "Displacement hides inside the velocity-time graph as area, a fact the previous lesson established and this lesson exploits for the rest of the chapter. For uniform acceleration the graph is a straight line, so the region beneath it between $t = 0$ and $t = t$ is a trapezoid: a vertical left edge of height $u$, a slanted roof climbing (or falling) to $u + at$ on the right, and a base of width $t$ on the time axis. Areas of trapezoids need not be memorised, because the region splits along a natural seam into two shapes whose areas are school-easy. Figure 1 draws the split at honest scale for the run we will use all lesson: $u = 5\\ \\text{m/s}$, $a = 2\\ \\text{m/s}^{2}$, $t = 3\\ \\text{s}$, so the line climbs from 5 to 11 m/s and the region underneath carries the entire 24 m of displacement. The trapezoid view also explains why the second equation is sometimes called the area equation, and why graphical questions in examinations ask for shaded regions rather than formulas: the shaded region is the derivation. Keep one eye on the geometry and one on the algebra as the section develops, because every symbol in the formula will be met first as a length on the diagram, and a formula whose letters you can point at on a graph is a formula you cannot easily forget."
    },
    {
      kind: 'para',
      text: "The lower shape is a rectangle: its height is $u$, because the old velocity would have carried the body for the whole time even with no acceleration at all, and its area is $ut$, the displacement of the no-acceleration ghost. The upper shape is a triangle squeezed between the ghost line and the true line: its base is the time $t$ and its height is the extra velocity the acceleration built in that time, $at$, so its area is one half of base times height, $\\frac{1}{2} \\times t \\times at = \\frac{1}{2}at^{2}$. Adding the two pieces produces the second equation, $s = ut + \\frac{1}{2}at^{2}$, and each term keeps its geometric meaning: $ut$ is the coasting contribution and $\\frac{1}{2}at^{2}$ is the speeding-up contribution. Notice what the equation is mathematically: a quadratic in $t$. That is why a given displacement $s$ is generally reached at two different times on a there-and-back journey, and why the equation must be handled with the quadratic formula's discipline whenever $s$, $u$ and $a$ are known and $t$ is the quarry. The ghost picture is worth naming, because it organises every uniformly accelerated journey into two contributions that can be reasoned about separately. The ghost is the body the acceleration forgot: it cruises at $u$ for the whole time and lays down the rectangle. The real body does everything the ghost does plus the extra distance the growing velocity earns, and the triangle measures that bonus. When a problem mixes cruise and acceleration — a train that travels uniformly and then speeds up — the same split applies piecewise, rectangle after rectangle and triangle after triangle."
    },
    {
      kind: 'para',
      text: "Figure 1 rewards a slow read, because every number on it is pinned to the worked example below. The rectangle stands 5 m/s tall and 3 s wide, so it holds 15 m; the triangle rides on top with the same 3 s base and a height of 6 m/s, the velocity the acceleration added, so it holds 9 m; and the total of 24 m is the displacement the algebra will confirm. The slope of the slanted roof is the acceleration itself, 2 m/s², drawn at true scale so the rise over the full 3 s run is visibly 6 m/s. Once the picture is secure, the derivation below merely writes the two areas in symbols, and the example then runs the whole machine on the pinned numbers so that $v = 11$ and $s = 24$ land from graph and algebra simultaneously. Honest scale matters in a figure like this, and it is worth checking with a fingertip: the roof rises through 6 m/s over a run of 3 s, which is exactly the slope the acceleration claims, so the drawing cannot lie about the physics. Every figure in this lesson follows the same discipline — slopes drawn at their true values, areas drawn at their true sizes — so that a glance at the diagram is itself a rough calculation of the answer."
    },
    {
      kind: 'figure',
      caption: 'The area machine at honest scale: for u = 5 m/s, a = 2 m/s2 and t = 3 s the trapezoid under the v-t line splits into the rectangle ut = 15 m and the triangle at2/2 = 9 m, totalling s = 24 m.',
      svg: pf3DSvg(640, 380, 'Area machine: velocity-time graph from u = 5 m/s climbing at a = 2 m/s2 for 3 s; rectangle 15 m plus triangle 9 m equals displacement 24 m', [
        pf3DTxt(320, 28, 'The Area Machine', 16, cD.tealInk),
        pf3DTxt(320, 46, 'u = 5 m/s, a = 2 m/s2, t = 3 s: the v-t area is the displacement s', 10, cD.mid),
        pf3DTxt(320, 68, 's = rectangle 15 m + triangle 9 m = 24 m', 11, cD.tealInk),
        pf3DArrow(80, 330, 80, 84, cD.ink, 2),
        pf3DArrow(80, 330, 560, 330, cD.ink, 2),
        pf3DTxt(80, 76, 'v (m/s)', 11, cD.ink),
        pf3DTxt(548, 316, 't (s)', 11, cD.ink),
        pf3DLine(74, 230, 80, 230, cD.ink, 2),
        pf3DTxt(70, 234, '5', 10, cD.ink, 'end'),
        pf3DLine(74, 130, 80, 130, cD.ink, 2),
        pf3DTxt(64, 134, '10', 10, cD.ink, 'end'),
        pf3DTxt(64, 334, '0', 10, cD.ink, 'end'),
        pf3DLine(220, 330, 220, 336, cD.ink, 2),
        pf3DTxt(220, 348, '1', 10, cD.ink),
        pf3DLine(360, 330, 360, 336, cD.ink, 2),
        pf3DTxt(360, 348, '2', 10, cD.ink),
        pf3DLine(500, 330, 500, 336, cD.ink, 2),
        pf3DTxt(500, 348, '3', 10, cD.ink),
        '<polygon points="80,230 500,230 500,330 80,330" fill="' + cD.panel + '" opacity="0.55"/>',
        '<polygon points="80,230 500,230 500,110" fill="' + cD.panel2 + '" opacity="0.55"/>',
        pf3DLine(80, 230, 500, 230, cD.mid, 1.5),
        pf3DLine(80, 110, 500, 110, cD.faint, 1, '4,4'),
        pf3DLine(500, 110, 500, 330, cD.ink, 1.5, '5,4'),
        pf3DLine(80, 230, 500, 110, cD.teal, 3.5),
        pf3DCircle(80, 230, 4.5, cD.teal),
        pf3DCircle(500, 110, 4.5, cD.teal),
        pf3DTxt(508, 108, 'v = 11', 11, cD.ink, 'start'),
        pf3DTxt(508, 124, 'at t = 3 s', 11, cD.ink, 'start'),
        pf3DTxt(88, 250, 'u = 5', 10, cD.orange, 'start'),
        pf3DTxt(290, 288, 'rectangle ut = 15 m', 11, cD.orange),
        pf3DTxt(352, 196, 'triangle', 11, cD.amber),
        pf3DTxt(352, 212, '(a t2)/2 = 9 m', 11, cD.amber),
        pf3DTxt(320, 368, 'the roof climbs at a = 2 m/s2: its slope IS the acceleration', 10, cD.mid)
      ])
    },
    {
      kind: 'derivation',
      title: 'Deriving the second equation from the area',
      statement: 'The trapezoid under the velocity-time line splits into a rectangle and a triangle; writing their two areas in symbols is the whole derivation.',
      steps: [
        { label: 'Split the region', formula: 's = A_{\\text{rect}} + A_{\\text{tri}}', explanation: "Displacement is the area under the velocity-time graph, and for uniform acceleration that region is a trapezoid with a natural seam at height u." },
        { label: 'Rectangle', formula: 'A_{\\text{rect}} = u\\,t', explanation: "Height u and width t: the old velocity carried uniformly for the whole journey, which is the displacement of the no-acceleration ghost." },
        { label: 'Triangle', formula: 'A_{\\text{tri}} = \\frac{1}{2} \\times t \\times a\\,t = \\frac{1}{2}a\\,t^{2}', explanation: "Base t and height at, since the acceleration builds at metres per second of extra velocity in t seconds; half of base times height is the triangle's area." },
        { label: 'So', formula: 's = u\\,t + \\frac{1}{2}a\\,t^{2}', explanation: "Adding the ghost's rectangle to the acceleration's triangle produces the second equation, with each term keeping its geometric identity." }
      ],
      result: 'Displacement equals the rectangle ut plus the triangle at²/2 — the area identity of uniform acceleration.'
    },
    {
      kind: 'example',
      title: 'Working the machine: u = 5, a = 2, t = 3',
      steps: [
        "Take the finish speed first, from the first equation: $v = 5 + 2 \\times 3 = 11\\ \\text{m/s}$.",
        "Now, the rectangle carries the old velocity the whole way: $ut = 5 \\times 3 = 15\\ \\text{m}$.",
        "The triangle carries the speeding-up: $\\frac{1}{2}at^{2} = \\frac{1}{2} \\times 2 \\times 9 = 9\\ \\text{m}$.",
        "So, the displacement is $s = 15 + 9 = 24\\ \\text{m}$.",
        "Check with the shortcut: the average velocity is $\\frac{5 + 11}{2} = 8\\ \\text{m/s}$, and $8 \\times 3 = 24\\ \\text{m}$ — graph, algebra and average all agree."
      ],
      answer: 'v = 11 m/s and s = 24 m'
    },
    { kind: 'heading', text: 'The Third Equation' },
    {
      kind: 'para',
      text: "Many questions never mention time; they hand you two speeds and a distance and ask for the missing member. The first two equations are helpless alone, since both carry $t$. The cure is elimination, the standard algebraic move for killing an unwanted variable: solve the first equation for $t$ and substitute the result into the second. After a few lines of collection, done honestly in the derivation below, the time disappears and the third equation stands: $v^{2} = u^{2} + 2as$. It is the only one of the trio that connects the two velocities to the acceleration and the displacement without any mention of the clock, and that silence is precisely its job. Where the first equation tracks speed and the second tracks distance travelled, the third freezes the whole motion into a single snapshot linking squares of speeds to one stretch of road. The elimination is worth watching once in slow motion even though the result is famous, because the same move — solve one equation for the awkward symbol, substitute into the other — clears unwanted variables across all of physics. Notice also what the algebra refuses to do: it cannot produce the third equation unless $a$ is genuinely constant, since the first equation itself is only valid under uniformity. The third equation inherits every licence and every limitation of its parents, which is the general rule for derived formulas everywhere."
    },
    {
      kind: 'para',
      text: "Read the third equation as a difference of squares: the quantity $v^{2} - u^{2}$, the change in the square of the speed, equals $2as$. That shape is worth remembering, because the same difference-of-squares returns with force and energy in later chapters, and the structural echo is not an accident. For the pinned run the equation closes the loop begun by the graph: with $u = 5$, $a = 2$ and $s = 24$ it predicts $v^{2} = 25 + 96 = 121$, and the square root of 121 is exactly the 11 m/s the first equation produced — three equations, one motion, one answer. The table below turns the trio into a working selector: decide which quantity the problem never gives you, and reach for the equation that never mentions it. With a little practice the choice takes seconds, and the wrong-equation detour, the classic examination time-killer, disappears from your working altogether. The selector table also explains this chapter's habit of quoting results in three equivalent forms. A stopping distance can be reported as 62.5 m, as the area of a triangle of base 5 s and height 25 m/s, or as the root of the squared equation, and all three reports are the same fact told in three languages. Fluency in translating between the forms is what the exercises at the end of this lesson train, and it is the skill that turns the three equations from a memorised list into a working toolkit.",
      },
    {
      kind: 'table',
      caption: 'The equation selector: decide what you are not given, and pick the equation that never mentions it.',
      head: ['You want', 'You are given', 'Reach for', 'Why it works'],
      rows: [
        ['v', 'u, a, t', 'v = u + at', 'first equation; s never appears'],
        ['s', 'u, a, t', 's = ut + (1/2)at^2', 'second equation; v never appears'],
        ['v', 'u, a, s', 'v^2 = u^2 + 2as', 'third equation; t never appears'],
        ['s', 'u, v, t', 's = ((u + v)/2) t', 'average-velocity shortcut, uniform a only'],
        ['a', 'u, v, s', 'a = (v^2 - u^2)/(2s)', 'third equation rearranged'],
        ['t', 'u, v, a', 't = (v - u)/a', 'first equation rearranged']
      ]
    },
    {
      kind: 'derivation',
      title: 'Deriving the third equation by eliminating t',
      statement: 'Time is the unwanted guest; the first equation evicts it and the second equation absorbs the consequence.',
      steps: [
        { label: 'Solve the first for t', formula: 't = \\frac{v - u}{a}', explanation: "The first equation rearranges at once, expressing the elapsed time through the two velocities and the acceleration." },
        { label: 'Substitute into the second', formula: 's = u\\left(\\frac{v - u}{a}\\right) + \\frac{1}{2}a\\left(\\frac{v - u}{a}\\right)^{2}', explanation: "Wherever t appears in the second equation, its velocity expression now stands in its place." },
        { label: 'Expand and collect', formula: '2as = 2u(v - u) + (v - u)^{2}', explanation: "Multiplying through by 2a clears the denominators, and what remains is plain algebra on the single factor v − u." },
        { label: 'So, factor', formula: '2as = (v - u)(2u + v - u) = v^{2} - u^{2}', explanation: "The brackets collapse into a difference of squares, and the third equation emerges with no trace of time anywhere." }
      ],
      result: 'v² = u² + 2as: the two velocities and the displacement locked together, the clock eliminated.'
    },
    {
      kind: 'example',
      title: 'The loop closes: 25 + 96 = 121',
      steps: [
        "Take the pinned run: $u = 5\\ \\text{m/s}$, $a = 2\\ \\text{m/s}^{2}$ and $s = 24\\ \\text{m}$.",
        "Now, the third equation predicts $v^{2} = u^{2} + 2as = 25 + 96$.",
        "So, $v^{2} = 121$, and the positive square root gives $v = 11\\ \\text{m/s}$.",
        "Check against the first equation: $v = 5 + 2 \\times 3 = 11\\ \\text{m/s}$ — identical.",
        "Hence, one motion, three equations, one answer: 11 m/s from the graph, from the update rule and from the squares alike."
      ],
      answer: 'v² = 121, so v = 11 m/s'
    },
    { kind: 'heading', text: 'The Average-Velocity Shortcut' },
    {
      kind: 'para',
      text: "The trapezoid of Figure 1 carries a shortcut in its very shape. Any trapezoid's area is its average height times its width, and here the two parallel sides are $u$ and $u + at$, so the average height is $\\frac{u + v}{2}$ — the arithmetic mean of the initial and final velocities. Multiply by the width $t$ and the displacement appears in one stroke: $s = \\frac{u + v}{2}\\,t$. For the pinned run the average velocity is $\\frac{5 + 11}{2} = 8\\ \\text{m/s}$, and $8 \\times 3 = 24\\ \\text{m}$, the same total the rectangle and triangle delivered separately. The shortcut is not a fourth law; it is the second equation wearing different clothes, as one line of substitution shows: $\\frac{u + (u + at)}{2} \\times t = ut + \\frac{1}{2}at^{2}$, exactly the second equation. Whenever the two endpoint velocities are known and the acceleration is uniform, the shortcut is the fastest road to the displacement, and examination solutions that use it are prized precisely for their brevity. In raw numbers the method is minimal: one average, one multiplication, done. It also provides the quickest sanity check on a full second-equation computation, since the two must agree exactly under uniform acceleration, and a disagreement between them is an immediate flag that some line of the algebra has slipped. In the exercises, use the shortcut as the checker rather than the main route at least once, so that the habit of cross-verification is built long before the examination hall demands it."
    },
    {
      kind: 'para',
      text: "The clothes, however, come with a licence, and the licence is worth reading closely. The claim that the average velocity equals the arithmetic mean of the endpoint velocities is true exactly when the velocity-time graph is a straight line, because only then does the height at the midpoint of the time interval equal the mean height of the whole graph. That is the uniform-acceleration contract, and the shortcut inherits it verbatim: legal for uniform acceleration, illegal otherwise. A body that accelerates hard for one second and then coasts for another does not have $\\frac{u + v}{2}$ as its average velocity — its graph is bent, the midpoint sits above the true mean, and the shortcut overestimates the displacement. When the acceleration history is unknown or crooked, fall back on the definition that never fails: average velocity is total displacement divided by total time, whatever the graph looks like. A concrete failure mode makes the licence vivid. Suppose a body speeds from 5 to 11 m/s without uniform acceleration: it gains 6 m/s in the first second and then cruises for two more. Its endpoint velocities are unchanged, so the shortcut still predicts an average of 8 m/s and a displacement of 24 m; but the true displacement is smaller, because the velocity spent most of the journey nearer the bottom of its range. The arithmetic mean is a property of straight graphs, not of endpoints, and this is exactly the trap that bent-graph multiple-choice questions set. The insight box below compresses the rule and its licence into the form worth memorising."
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Insight: the shortcut and its licence',
      text: "The identity $s = \\frac{u + v}{2}\\,t$ is the second equation in disguise: substituting $v = u + at$ turns the average into $u + \\frac{a}{2}t$, and multiplying by $t$ returns $ut + \\frac{1}{2}at^{2}$ exactly. Its licence is the straight velocity-time graph — uniform acceleration only. Under any bent graph the arithmetic mean of the endpoint velocities stops being the true average, and only the honest ratio of total displacement to total time survives."
    },
    { kind: 'heading', text: 'The nth Second' },
    {
      kind: 'para',
      text: "Clocks slice motion two ways, and the distinction is a permanent examination favourite. The displacement in $n$ seconds, written $s_{n}$, is the whole journey from the start to the end of the nth second. The displacement in the nth second, written $D_{n}$, is only the slice between $t = n - 1$ and $t = n$ — what the body covers during that one second, just as the third minute of a film is not the first three minutes. Formally, $D_{n} = s_{n} - s_{n-1}$, and subtracting the two second-equation expressions collapses the difference into a compact formula: $D_{n} = u + \\frac{a}{2}(2n - 1)$. The $(2n - 1)$ is the odd-number ladder 1, 3, 5, 7 and onward, which is why a body accelerating from rest covers its successive seconds in the ratio 1 : 3 : 5, one of the oldest and most useful patterns in kinematics. The derivation of the formula is one subtraction long and worth performing at least once by hand: write the second equation at $t = n$ and at $t = n - 1$, subtract, and watch every quadratic term collapse into the odd number $2n - 1$. Students who do this once never misquote the formula, because they have seen the odd ladder being built rather than being handed down. It is also the fastest way to recover the formula if memory fails during an examination."
    },
    {
      kind: 'para',
      text: "The pinned run shows the machinery twice over. Direct subtraction gives $s_{2} = 5 \\times 2 + \\frac{1}{2} \\times 2 \\times 4 = 14\\ \\text{m}$ and $s_{3} = 24\\ \\text{m}$, so the third second carries $24 - 14 = 10\\ \\text{m}$. The formula agrees: $D_{3} = u + \\frac{a}{2}(2n - 1) = 5 + 1 \\times 5 = 10\\ \\text{m}$, and the 5 on the right splits visibly into the coasting 5 m that $u$ alone would cover in one second plus the extra 5 m that the growing velocity contributes during that same second. For a body starting from rest the $u$ term vanishes and the odd ladder stands alone; for a braking body $u$ carries the whole weight while $\\frac{a}{2}(2n - 1)$ subtracts. One warning, though, and it earns its own box: the formula computes a displacement, and a displacement is a distance only when the body does not turn round inside the second being measured. The formula also answers backward questions instantly: which second carries a given slice? Solve $D_{n}$ for $n$ and the odd ladder locates the second; from rest, the slice equal to $\\frac{a}{2}$ belongs to the first second, $\\frac{3a}{2}$ to the second, $\\frac{5a}{2}$ to the third, and onward through the odd multiples. Questions built this way look exotic and dissolve in one line, which is the signature of a formula worth knowing cold."
    },
    {
      kind: 'formula',
      name: 'Displacement in the nth second',
      latex: 'D_{n} = u + \\frac{a}{2}\\,(2n - 1)',
      note: 'The slice $s_{n} - s_{n-1}$ between $t = n - 1$ and $t = n$; from rest it collapses to the odd-number ladder $\\frac{a}{2}$, $\\frac{3a}{2}$, $\\frac{5a}{2}$.'
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Warning: D_n is a displacement, and a distance only without reversal',
      text: "The nth-second formula subtracts positions, so its value carries the sign of the net motion. If the body turns round inside the nth second — a ball thrown upward passes its apex in mid-second, for instance — the formula's value is the displacement, while the distance needs the upward and downward legs measured separately and added. Reversal at the exact boundary of the second is harmless, because the second itself is then one unbroken leg of travel. Whenever a reversal can fall inside the slice, work from the positions $s_{n}$ and $s_{n-1}$ and split the motion at the turning point before adding distances."
    },
    { kind: 'heading', text: 'The Braking Register' },
    {
      kind: 'para',
      text: "Now the three equations go to work on the most consequential uniform-acceleration problem in daily life: bringing a moving car to rest. The register's entry speed is 90 km/h, which converts by the factor $\\frac{5}{18}$ to 25 m/s; the brakes deliver $a = -5\\ \\text{m/s}^{2}$, a firm but ordinary deceleration. A full stop has two phases with different physics. The reaction phase runs at constant velocity while the driver notices, decides and moves a foot: the brakes have not yet bitten, so the $a = 0$ special case of the first equation governs. The braking phase then runs at constant negative acceleration until $v = 0$, and there the whole trio applies. The register below computes both phases once, and every later braking question is this computation read at a different entry speed. The two-phase structure is also the source of nearly every trick question in braking problems. The reaction distance grows linearly with speed while the braking distance grows quadratically, so at highway speeds the brake-free phase quietly becomes the larger share of the stop path. Any problem that quotes a reaction time is inviting this split, and the moment the split is drawn the problem becomes two easy halves instead of one hard whole."
    },
    {
      kind: 'para',
      text: "The braking phase first. The first equation times the stop: $0 = 25 - 5t$ gives $t = 5\\ \\text{s}$. The third equation measures it: $0 = 25^{2} - 10s$ gives $s = \\frac{625}{10} = 62.5\\ \\text{m}$, the braking distance, equivalently $\\frac{u^{2}}{2|a|}$ with $u = 25$. During those 5 seconds the average velocity is the midpoint 12.5 m/s, and $12.5 \\times 5 = 62.5\\ \\text{m}$, the shortcut agreeing as it must on a straight-line graph. The reaction phase is cheaper to compute but sobering to contemplate: at 25 m/s, a reaction time of 0.75 s consumes $25 \\times 0.75 = 18.75\\ \\text{m}$ before the deceleration even begins. The total stop path is therefore $18.75 + 62.5 = 81.25\\ \\text{m}$, nearly a quarter of it covered with the brakes untouched. Figure 2 draws the braking line and its 62.5 m area on the left, and the distance ladder for rising entry speeds on the right. The shortcut has already verified this number once, so the register is not a collection of coincidences but one motion measured three ways: area, squares and average, all converging on 62.5 m. That convergence is the evidence that the register is internally consistent, and it is the habit worth carrying into every braking problem: compute once, verify by a second route, and only then quote the result."
    },
    {
      kind: 'para',
      text: "The right-hand ladder of Figure 2 carries the moral that saves lives and wins marks. The third equation with $v = 0$ reads $u^{2} = 2|a|s$, so the braking distance is proportional to the square of the entry speed: double the speed and the braking distance quadruples; triple it and the distance grows ninefold. From 25 m/s the register quotes 62.5 m; from 35 m/s it quotes 122.5 m; from 50 m/s, exactly double the register speed, it quotes 250 m, which is $4 \\times 62.5$. The stopping time, by contrast, only doubles, from 5 s to 10 s: time scales linearly with speed while distance scales with the square. Highway speed limits, safe following distances and the physics of crash severity all live inside that square. The exam box below compresses the moral, and the example above it runs the full two-phase computation once, end to end. The ladder also explains why small increases in speed carry large hidden costs: from 25 to 35 m/s is a 40 per cent rise in speed, but the braking distance rises from 62.5 to 122.5 m, nearly doubling, because the square of 1.4 is nearly 2. Drivers reason in speed; physics reasons in squared speed; and the gap between the two reasonings is where accidents live. The exam box below turns the moral into the exact sentence that earns marks."
    },
    {
      kind: 'figure',
      caption: 'The braking register at a = -5 m/s2: the left panel shades the 62.5 m braking area under the line from 25 m/s to rest in 5 s; the right panel ladders the braking distances 62.5, 122.5 and 250 m for entry speeds 25, 35 and 50 m/s — double the speed, four times the stop.',
      svg: pf3DSvg(640, 380, 'Braking register: velocity-time line braking from 25 m/s to rest in 5 s covering 62.5 m, and braking-distance bars 62.5, 122.5 and 250 m for entry speeds 25, 35 and 50 m/s', [
        pf3DTxt(320, 28, 'The Braking Register', 16, cD.tealInk),
        pf3DTxt(320, 46, 'same brakes, same a = -5 m/s2: only the entry speed changes', 10, cD.mid),
        pf3DTxt(180, 68, 'the 25 m/s stop', 12, cD.ink),
        pf3DTxt(480, 68, 'the 4x ladder', 12, cD.ink),
        pf3DTxt(480, 90, '2x the speed, 4x the stop', 11, cD.red),
        pf3DArrow(70, 330, 70, 92, cD.ink, 2),
        pf3DArrow(70, 330, 300, 330, cD.ink, 2),
        pf3DTxt(70, 84, 'v (m/s)', 11, cD.ink),
        pf3DTxt(316, 346, 't (s)', 11, cD.ink),
        pf3DLine(64, 284, 70, 284, cD.ink, 2),
        pf3DTxt(60, 288, '5', 10, cD.ink, 'end'),
        pf3DLine(64, 238, 70, 238, cD.ink, 2),
        pf3DTxt(54, 242, '10', 10, cD.ink, 'end'),
        pf3DLine(64, 192, 70, 192, cD.ink, 2),
        pf3DTxt(54, 196, '15', 10, cD.ink, 'end'),
        pf3DLine(64, 146, 70, 146, cD.ink, 2),
        pf3DTxt(54, 150, '20', 10, cD.ink, 'end'),
        pf3DLine(64, 100, 70, 100, cD.ink, 2),
        pf3DTxt(54, 104, '25', 10, cD.ink, 'end'),
        pf3DTxt(64, 344, '0', 10, cD.ink, 'end'),
        pf3DLine(114, 330, 114, 336, cD.ink, 2),
        pf3DTxt(114, 348, '1', 10, cD.ink),
        pf3DLine(158, 330, 158, 336, cD.ink, 2),
        pf3DTxt(158, 348, '2', 10, cD.ink),
        pf3DLine(202, 330, 202, 336, cD.ink, 2),
        pf3DTxt(202, 348, '3', 10, cD.ink),
        pf3DLine(246, 330, 246, 336, cD.ink, 2),
        pf3DTxt(246, 348, '4', 10, cD.ink),
        pf3DLine(290, 330, 290, 336, cD.ink, 2),
        pf3DTxt(290, 348, '5', 10, cD.ink),
        '<polygon points="70,100 70,330 290,330" fill="' + cD.panel + '" opacity="0.55"/>',
        pf3DLine(70, 100, 290, 330, cD.teal, 3.5),
        pf3DCircle(70, 100, 4.5, cD.teal),
        pf3DCircle(290, 330, 4.5, cD.teal),
        pf3DTxt(76, 98, 'v = 25', 10, cD.ink, 'start'),
        pf3DTxt(160, 292, 'braking area = 62.5 m', 10, cD.ink),
        pf3DTxt(196, 320, 'stops at t = 5 s', 10, cD.ink),
        pf3DTxt(180, 366, 'deceleration a = -5 m/s2: the line falls 25 m/s in 5 s', 10, cD.mid),
        pf3DLine(360, 330, 608, 330, cD.ink, 2),
        pf3DBox(372, 274, 56, 56, cD.teal, cD.tealInk, 3),
        pf3DBox(447, 220, 56, 110, cD.amber, cD.orange, 3),
        pf3DBox(522, 105, 56, 225, cD.red, cD.red, 3),
        pf3DTxt(400, 300, '62.5 m', 10, cD.white),
        pf3DTxt(475, 262, '122.5 m', 10, cD.white),
        pf3DTxt(550, 126, '250 m', 10, cD.white),
        pf3DTxt(550, 144, '4 x 62.5', 9, cD.white),
        pf3DTxt(400, 348, '25 m/s', 10, cD.mid),
        pf3DTxt(475, 348, '35 m/s', 10, cD.mid),
        pf3DTxt(550, 348, '50 m/s', 10, cD.mid),
        pf3DTxt(480, 366, 'entry speed (m/s)', 10, cD.mid)
      ])
    },
    {
      kind: 'example',
      title: 'One full stop, two phases',
      steps: [
        "Split the stop into its two phases: reaction at constant $v = 25\\ \\text{m/s}$, then braking at $a = -5\\ \\text{m/s}^{2}$.",
        "Take the reaction leg first: $25 \\times 0.75 = 18.75\\ \\text{m}$ of road used up before the brakes bite.",
        "Now, the braking time, from the first equation: $0 = 25 - 5t$ gives $t = 5\\ \\text{s}$.",
        "So, the braking distance, from the third equation: $0 = 625 - 10s$ gives $s = 62.5\\ \\text{m}$.",
        "Check the total: $18.75 + 62.5 = 81.25\\ \\text{m}$ — the whole stop path, of which 18.75 m is coasted, not braked."
      ],
      answer: 'reaction 18.75 m + braking 62.5 m = 81.25 m'
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam pointer: the 4x moral',
      text: "Questions love the square law. From $v^{2} = u^{2} + 2as$ with $v = 0$, the braking distance is $\\frac{u^{2}}{2|a|}$, so at fixed brakes it grows as the square of the entry speed: 62.5 m at 25 m/s but 250 m at 50 m/s, while the stopping time merely doubles from 5 s to 10 s. Quote both scalings — distance quadratic, time linear — and the marks follow; miss the square and the whole register reads wrong."
    },
    { kind: 'heading', text: 'Free Fall' },
    {
      kind: 'para',
      text: "Free fall is the uniform-acceleration register with gravity supplying the acceleration. Near the Earth's surface every freely falling body gains 9.8 m/s of downward speed during every second of fall — $g = 9.8\\ \\text{m/s}^{2}$ — once air resistance is switched off, so the three equations apply verbatim as soon as the sign convention is fixed. Take down as positive for a dropped stone: from rest, $v = gt$ gives 19.6 m/s after 2 s, and $s = \\frac{1}{2}gt^{2} = 4.9 \\times 4$ gives 19.6 m; a third second brings the fall to 44.1 m. The half in $\\frac{1}{2}at^{2}$ is why the distances from rest run 4.9, 19.6, 44.1 in the ratio 1 : 4 : 9 — the odd-number ladder of the nth-second formula multiplied out through the squares. Nothing new needs memorising; free fall is the same three equations with $a$ replaced by a signed $g$. Keep the sign convention explicit in every free-fall solution, because gravity's direction never negotiates: whatever axis is chosen, the acceleration enters the equations as $-9.8$ for an upward axis and $+9.8$ for a downward one. Most free-fall errors are not arithmetic at all; they are a sign of $g$ quietly flipped midway through the working. Writing the convention in the first line of the solution, as every worked example in this lesson does, is the cheapest insurance the chapter offers."
    },
    {
      kind: 'para',
      text: "Throw the same ball upward at 19.6 m/s and take up as positive, so $a = -9.8\\ \\text{m/s}^{2}$ for the entire flight — gravity does not switch off at the top, it simply keeps pulling downward throughout. The first equation times the rise: $0 = 19.6 - 9.8t$ gives $t = 2\\ \\text{s}$ to the apex. The second equation measures it: $s = 19.6 \\times 2 - 4.9 \\times 4 = 39.2 - 19.6 = 19.6\\ \\text{m}$, and the symmetry is exact — a ball launched at 19.6 m/s rises exactly as far as a dropped ball falls in 2 s. The descent then retraces the rise, so the total flight is $2 + 2 = 4\\ \\text{s}$, and the body returns to the throwing hand at 19.6 m/s downward. Every up-and-back problem is one rise computed twice, and the signs do the reflecting automatically. The symmetry deserves one more sentence, because it is a free gift in problems. At the apex the velocity is zero but the acceleration is still $g$ downward — the body is momentarily at rest, never momentarily free of gravity. A common misconception says otherwise, and it ruins questions about what happens at the top; the equations of this lesson, applied with a consistent sign, make the correct answer automatic."
    },
    {
      kind: 'para',
      text: "Thrown downward, the initial velocity joins gravity instead of fighting it, and the arithmetic is kindest when $g$ is rounded to 10 m/s², a standard and honest convention for examination work. Drop a package from a 60 m tower with an initial throw of 5 m/s downward: the second equation reads $60 = 5t + \\frac{1}{2} \\times 10 \\times t^{2} = 5t + 5t^{2}$, which divides by 5 into $t^{2} + t - 12 = 0$ and factors as $(t + 4)(t - 3)$, so the physical root is $t = 3\\ \\text{s}$. The first equation gives the impact speed, $v = 5 + 10 \\times 3 = 35\\ \\text{m/s}$, and the third equation confirms it through the squares: $v^{2} = 25 + 2 \\times 10 \\times 60 = 1225$, whose root is again 35. The example below walks the ladder once, and it is worth noticing how each of the three equations takes one step of the same argument. The rounding of $g$ to 10 is not sloppiness but strategy: it turns the second equation's coefficients into small integers and makes the quadratic factorable, which is why examination setters who want algebra rather than decimals choose it. The register of this lesson keeps 9.8 wherever the numbers stay clean and switches to 10 exactly where the factorisation pays, and reading which convention a problem demands is part of reading the problem itself."
    },
    {
      kind: 'example',
      title: 'The thrown-down ladder: 60 m at u = 5, g = 10',
      steps: [
        "Take down as positive: $u = 5\\ \\text{m/s}$, $a = g = 10\\ \\text{m/s}^{2}$, $s = 60\\ \\text{m}$.",
        "Now, the second equation: $60 = 5t + \\frac{1}{2} \\times 10 \\times t^{2} = 5t + 5t^{2}$.",
        "So, dividing by 5 and rearranging: $t^{2} + t - 12 = 0$, which factors as $(t + 4)(t - 3) = 0$, and the clock answer is $t = 3\\ \\text{s}$.",
        "Check two ways: $v = 5 + 10 \\times 3 = 35\\ \\text{m/s}$, and $v^{2} = 25 + 2 \\times 10 \\times 60 = 1225$, whose root is again $35$."
      ],
      answer: 't = 3 s, impact speed 35 m/s'
    },
    {
      kind: 'terms',
      items: [
        { term: 'Uniform acceleration', def: "Motion in which the acceleration vector has constant magnitude and constant direction, so velocity changes by equal amounts in equal times and the three kinematic equations hold exactly." },
        { term: 'Free fall', def: "Motion under gravity alone near the Earth's surface: uniform acceleration of magnitude $g = 9.8\\ \\text{m/s}^{2}$ directed downward, with air resistance neglected." },
        { term: 'Braking distance', def: "The distance covered during the braking phase of a stop, $\\frac{v^{2}}{2|a|}$ from entry speed $v$; it grows as the square of the speed." },
        { term: 'Reaction distance', def: "The distance covered at unchanged speed during the driver's reaction time, $v\\,t_{r}$; it grows linearly with the speed." },
        { term: 'Nth-second displacement', def: "The displacement $D_{n} = u + \\frac{a}{2}(2n - 1)$ covered between $t = n - 1$ and $t = n$; a distance only when no reversal falls inside that second." }
      ]
    },
    {
      kind: 'quiz',
      items: [
        {
          q: "A body accelerates uniformly from $u = 5\\ \\text{m/s}$ with $a = 2\\ \\text{m/s}^{2}$. Which equation gives its displacement in $t = 3\\ \\text{s}$ without computing the final velocity first?",
          options: ['$v = u + at$', '$v^{2} = u^{2} + 2as$', '$a = \\frac{v - u}{t}$', '$s = ut + \\frac{1}{2}at^{2}$'],
          answer: 3,
          explain: "The second equation contains u, a and t but never mentions v, which is exactly what the question forbids computing first; here it delivers s = 15 + 9 = 24 m in one stroke. The first equation stops at velocities and the third equation would need the unknown displacement on both sides, so neither fits the request."
        },
        {
          q: "Starting from rest with uniform acceleration $a$, the displacement during the nth second equals:",
          options: ['$a\\,n$', '$\\frac{a}{2}(2n - 1)$', '$\\frac{a}{2}\\,n^{2}$', '$a\\,(n - 1)$'],
          answer: 1,
          explain: "With u = 0 the nth-second formula collapses to a(2n − 1)/2: half of a times the odd number 1, 3, 5 and onward, which is why successive slices from rest grow in the ratio 1 : 3 : 5. The option a n squared over 2 is the displacement in n whole seconds, not the slice inside the nth second."
        },
        {
          q: "With the brakes fixed, the braking distance from entry speed $v$ scales as:",
          options: ['linearly with v', 'as the square root of v', 'as the square of v', 'inversely with v'],
          answer: 2,
          explain: "The third equation with v = 0 gives s = v²/(2|a|), so the stopping distance grows as the square of the entry speed: from 25 m/s the register quotes 62.5 m, and from 50 m/s it quotes 250 m, four times as far, while the stopping time merely doubles from 5 s to 10 s."
        },
        {
          q: "A stone dropped from rest falls for $2\\ \\text{s}$ with $g = 9.8\\ \\text{m/s}^{2}$. Its speed and fall distance are:",
          options: ['19.6 m/s and 19.6 m', '9.8 m/s and 9.8 m', '19.6 m/s and 39.2 m', '39.2 m/s and 19.6 m'],
          answer: 0,
          explain: "From rest, v = gt = 9.8 × 2 = 19.6 m/s and s = gt²/2 = 4.9 × 4 = 19.6 m; the two agree numerically only at t = 2 s, a coincidence of the factor one-half. The second option forgets the two seconds, the third doubles the distance wrongly, and the fourth doubles the speed."
        },
        {
          q: "The shortcut $s = \\frac{u + v}{2}\\,t$ may replace $s = ut + \\frac{1}{2}at^{2}$ precisely when:",
          options: ['always, whatever the acceleration', 'only when u = 0', 'only for uniform acceleration', 'only when the motion reverses'],
          answer: 2,
          explain: "The shortcut is the average-velocity identity, and the arithmetic mean of u and v is the true average velocity only when the v-t graph is a straight line, that is, for uniform acceleration. On any bent graph the midpoint rule fails, and only the honest ratio of total displacement to total time survives."
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Graded exercises',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: "A body starts with $u = 5\\ \\text{m/s}$ and moves with uniform acceleration $a = 2\\ \\text{m/s}^{2}$ for $t = 3\\ \\text{s}$. Find the final velocity and the displacement using the first and second equations.",
              solution: [
                "Split the job: the first equation gives the finish speed, the second gives the distance.",
                "Take the first equation: $v = u + at = 5 + 2 \\times 3 = 11\\ \\text{m/s}$.",
                "Now, the second equation: $s = ut + \\frac{1}{2}at^{2} = 5 \\times 3 + \\frac{1}{2} \\times 2 \\times 9 = 15 + 9$.",
                "So, $s = 24\\ \\text{m}$, the rectangle 15 m plus the triangle 9 m, exactly as the area picture demands.",
                "Check with the third equation: $v^{2} = 25 + 2 \\times 2 \\times 24 = 121$, whose root is $11$."
              ],
              answer: "v = 11 m/s and s = 24 m"
            },
            {
              q: "Convert 72 km/h into m/s, then find the time and the distance needed to stop from that speed at $a = -4\\ \\text{m/s}^{2}$.",
              solution: [
                "Split the conversion: $1\\ \\text{km/h} = \\frac{5}{18}\\ \\text{m/s}$, so $72 \\times \\frac{5}{18} = 20\\ \\text{m/s}$.",
                "Take the first equation for the stop: $0 = 20 - 4t$, so $t = 5\\ \\text{s}$.",
                "Now, the third equation: $0 = 400 - 8s$, so $s = \\frac{400}{8} = 50\\ \\text{m}$.",
                "So, the average velocity during braking is $\\frac{20 + 0}{2} = 10\\ \\text{m/s}$, and $10 \\times 5 = 50\\ \\text{m}$ confirms it.",
                "Hence, the stop takes 5 s and covers 50 m."
              ],
              answer: "20 m/s; t = 5 s; s = 50 m"
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: "Starting from the definition of acceleration, show how the first equation $v = u + at$ arises, and state what each symbol stands for.",
              solution: [
                "Split the definition: $a = \\frac{v - u}{t}$ says the velocity changes by equal amounts in equal times.",
                "Take the definition and multiply both sides by $t$ to get $at = v - u$.",
                "Now, move $u$ across the equation: $v = u + at$.",
                "So, $u$ is the initial velocity, $a$ the uniform acceleration, $t$ the elapsed time and $v$ the final velocity.",
                "Check the signs: with braking, $a$ is negative and $v = u + at$ counts the speed down honestly."
              ],
              answer: "v = u + at, rearranged from a = (v − u)/t"
            },
            {
              q: "A cyclist enters a straight stretch at 4 m/s and gains speed at $1.5\\ \\text{m/s}^{2}$ for $4\\ \\text{s}$. Using the area machine, find the final velocity and the displacement, quoting the rectangle and triangle areas separately.",
              solution: [
                "Split the area: the rectangle carries $u = 4\\ \\text{m/s}$ for the whole $t = 4\\ \\text{s}$.",
                "Take the rectangle: $ut = 4 \\times 4 = 16\\ \\text{m}$.",
                "Now, the final velocity is $v = 4 + 1.5 \\times 4 = 10\\ \\text{m/s}$, so the triangle has base 4 s and height 6 m/s.",
                "So, the triangle: $\\frac{1}{2} \\times 4 \\times 6 = 12\\ \\text{m}$.",
                "Check the total: $s = 16 + 12 = 28\\ \\text{m}$, and the shortcut agrees: $\\frac{4 + 10}{2} \\times 4 = 28\\ \\text{m}$."
              ],
              answer: "v = 10 m/s; s = 28 m (rectangle 16 m + triangle 12 m)",
              figures: [
                {
                  caption: "The area machine for the cyclist: under the line from 4 to 10 m/s over 4 s, the rectangle ut = 16 m plus the triangle 12 m gives s = 28 m.",
                  svg: pf3DSvg(520, 220, 'Mini area machine: from 4 m/s at 1.5 m/s2 for 4 s; rectangle 16 m plus triangle 12 m gives displacement 28 m', [
                    pf3DTxt(260, 24, 'The area machine, again', 12, cD.tealInk),
                    pf3DTxt(260, 42, 'u = 4 m/s, a = 1.5 m/s2, t = 4 s: s = 16 + 12 = 28 m', 10, cD.mid),
                    pf3DArrow(70, 190, 70, 56, cD.ink, 2),
                    pf3DArrow(70, 190, 470, 190, cD.ink, 2),
                    pf3DTxt(70, 48, 'v (m/s)', 10, cD.ink),
                    pf3DLine(64, 142, 70, 142, cD.ink, 2),
                    pf3DTxt(60, 146, '4', 9, cD.ink, 'end'),
                    pf3DLine(64, 70, 70, 70, cD.ink, 2),
                    pf3DTxt(54, 74, '10', 9, cD.ink, 'end'),
                    pf3DTxt(64, 194, '0', 9, cD.ink, 'end'),
                    pf3DLine(250, 190, 250, 196, cD.ink, 2),
                    pf3DTxt(250, 206, '2', 9, cD.ink),
                    pf3DLine(430, 190, 430, 196, cD.ink, 2),
                    pf3DTxt(430, 206, '4', 9, cD.ink),
                    pf3DTxt(478, 206, 't (s)', 9, cD.ink),
                    '<polygon points="70,142 430,142 430,190 70,190" fill="' + cD.panel + '" opacity="0.55"/>',
                    '<polygon points="70,142 430,142 430,70" fill="' + cD.panel2 + '" opacity="0.55"/>',
                    pf3DLine(70, 142, 430, 142, cD.mid, 1.5),
                    pf3DLine(430, 70, 430, 190, cD.ink, 1.5, '5,4'),
                    pf3DLine(70, 142, 430, 70, cD.teal, 3),
                    pf3DCircle(70, 142, 4, cD.teal),
                    pf3DCircle(430, 70, 4, cD.teal),
                    pf3DTxt(438, 68, 'v = 10', 10, cD.ink, 'start'),
                    pf3DTxt(76, 160, 'u = 4', 10, cD.orange, 'start'),
                    pf3DTxt(250, 168, 'rect 4 x 4 = 16 m', 10, cD.orange),
                    pf3DTxt(330, 118, 'tri = 12 m', 10, cD.amber)
                  ])
                }
              ]
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: "For $u = 5\\ \\text{m/s}$ and $a = 2\\ \\text{m/s}^{2}$, find the displacement in the 3rd second both as $s_{3} - s_{2}$ and from the nth-second formula.",
              solution: [
                "Split the two clocks: $s_{n}$ counts n whole seconds, $D_{n}$ counts only the slice inside the nth second.",
                "Take the slices: $s_{2} = 5 \\times 2 + \\frac{1}{2} \\times 2 \\times 4 = 14\\ \\text{m}$ and $s_{3} = 24\\ \\text{m}$.",
                "Now, subtract: $D_{3} = 24 - 14 = 10\\ \\text{m}$.",
                "So, the formula must agree: $D_{3} = u + \\frac{a}{2}(2n - 1) = 5 + 1 \\times 5 = 10\\ \\text{m}$.",
                "Check the ladder: $(2n - 1) = 5$ at $n = 3$, exactly what the subtraction of positions produces."
              ],
              answer: "D3 = 10 m by both routes"
            },
            {
              q: "A body covers $24\\ \\text{m}$ with $u = 5\\ \\text{m/s}$ and $a = 2\\ \\text{m/s}^{2}$. Use the third equation to find its final velocity, and confirm the result against $v = u + at$.",
              solution: [
                "Take the third equation: $v^{2} = u^{2} + 2as = 25 + 2 \\times 2 \\times 24$.",
                "Now, collect: $v^{2} = 25 + 96 = 121$.",
                "So, $v = \\sqrt{121} = 11\\ \\text{m/s}$, the positive root since the motion keeps its direction.",
                "Check the time hidden inside: $t = \\frac{v - u}{a} = \\frac{6}{2} = 3\\ \\text{s}$, and $s = 15 + 9 = 24\\ \\text{m}$ as given.",
                "Hence, the third equation lands on the same 11 m/s without ever touching t until the check."
              ],
              answer: "v = 11 m/s"
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: "A car brakes from 90 km/h with $a = -5\\ \\text{m/s}^{2}$. Find the stopping time and the braking distance.",
              solution: [
                "Split the conversion first: $90 \\times \\frac{5}{18} = 25\\ \\text{m/s}$.",
                "Take the first equation: $0 = 25 - 5t$, so the stop takes $t = 5\\ \\text{s}$.",
                "Now, the third equation: $0 = 625 - 10s$, so $s = \\frac{625}{10} = 62.5\\ \\text{m}$.",
                "So, the average velocity during braking is $12.5\\ \\text{m/s}$, and $12.5 \\times 5 = 62.5\\ \\text{m}$ agrees.",
                "Hence, the braking register reads: 5 s and 62.5 m from 25 m/s at $-5\\ \\text{m/s}^{2}$."
              ],
              answer: "t = 5 s, s = 62.5 m"
            },
            {
              q: "On the same road the driver's reaction time is $0.75\\ \\text{s}$. Find the reaction distance and the total stop path for the 90 km/h car of the register.",
              solution: [
                "Split the stop: reaction at constant $25\\ \\text{m/s}$, then braking over 62.5 m.",
                "Take the reaction leg: $25 \\times 0.75 = 18.75\\ \\text{m}$.",
                "Now, add the braking leg from the register: $18.75 + 62.5 = 81.25\\ \\text{m}$.",
                "So, nearly a quarter of the stop path is covered before the brakes even bite.",
                "Check the share: 18.75 of 81.25 is about 23 per cent — the reason reaction time dominates road safety."
              ],
              answer: "reaction 18.75 m, total stop path 81.25 m"
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: "A ball is thrown straight up at $19.6\\ \\text{m/s}$ with $g = 9.8\\ \\text{m/s}^{2}$. Find the time to the apex, the apex height and the total flight time.",
              solution: [
                "Take up as positive, so $a = -9.8\\ \\text{m/s}^{2}$ throughout, even at the top.",
                "Now, at the apex $v = 0$: $0 = 19.6 - 9.8t$, so the rise takes $t = 2\\ \\text{s}$.",
                "So, the apex height: $s = 19.6 \\times 2 - \\frac{1}{2} \\times 9.8 \\times 4 = 39.2 - 19.6 = 19.6\\ \\text{m}$.",
                "Check with squares: $v^{2} = u^{2} - 2gh$ gives $0 = 384.16 - 19.6h$, so $h = 19.6\\ \\text{m}$, the same number.",
                "Hence, the fall is the rise run backwards: total flight $= 2 + 2 = 4\\ \\text{s}$."
              ],
              answer: "apex at t = 2 s, height 19.6 m, flight 4 s"
            },
            {
              q: "Two identical cars brake from $20\\ \\text{m/s}$ and from $40\\ \\text{m/s}$ with the same $a = -5\\ \\text{m/s}^{2}$. Find both braking distances and verify the four-times law.",
              solution: [
                "Take the first car: $0 = 400 - 10s$, so $s = 40\\ \\text{m}$.",
                "Now, the second car: $0 = 1600 - 10s$, so $s = 160\\ \\text{m}$.",
                "So, compare: $\\frac{160}{40} = 4$, although the speeds compare as $\\frac{40}{20} = 2$.",
                "Check the law: braking distance is $\\frac{v^{2}}{2|a|}$, so doubling $v$ multiplies $s$ by four.",
                "Hence, the ladder reads 40 m and 160 m — the four-times moral in one line."
              ],
              answer: "40 m and 160 m; 160 = 4 x 40",
              figures: [
                {
                  caption: "The braking ladder at a = -5 m/s2: braking from 20 m/s covers 40 m while braking from 40 m/s covers 160 m, four times as far at twice the speed.",
                  svg: pf3DSvg(520, 224, 'Mini braking ladder: 40 m from 20 m/s versus 160 m from 40 m/s at the same a = -5 m/s2, the four-times law', [
                    pf3DTxt(170, 22, 'The 4x ladder at a = -5 m/s2', 12, cD.tealInk),
                    pf3DTxt(445, 30, '2x speed, 4x stop', 11, cD.red),
                    pf3DLine(100, 180, 420, 180, cD.ink, 2),
                    pf3DBox(120, 144, 70, 36, cD.teal, cD.tealInk, 3),
                    pf3DBox(300, 36, 70, 144, cD.red, cD.red, 3),
                    pf3DTxt(155, 166, '40 m', 10, cD.white),
                    pf3DTxt(335, 60, '160 m', 10, cD.white),
                    pf3DTxt(335, 78, '4 x 40', 9, cD.white),
                    pf3DTxt(155, 198, '20 m/s', 10, cD.mid),
                    pf3DTxt(335, 198, '40 m/s', 10, cD.mid),
                    pf3DTxt(260, 214, 'entry speed (m/s)', 9, cD.mid)
                  ])
                }
              ]
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: "A package is thrown vertically down at $5\\ \\text{m/s}$ from a $60\\ \\text{m}$ tower. Taking $g = 10\\ \\text{m/s}^{2}$, find the flight time and the impact speed.",
              solution: [
                "Take down as positive: $u = 5$, $a = 10$, $s = 60$, all in SI units.",
                "Now, the second equation: $60 = 5t + \\frac{1}{2} \\times 10 \\times t^{2} = 5t + 5t^{2}$.",
                "So, dividing by 5 and rearranging: $t^{2} + t - 12 = 0$, which factors as $(t + 4)(t - 3) = 0$, and the physical root is $t = 3\\ \\text{s}$.",
                "Check with the first equation: $v = 5 + 10 \\times 3 = 35\\ \\text{m/s}$.",
                "Hence, the squares agree too: $v^{2} = 25 + 2 \\times 10 \\times 60 = 1225$, and $\\sqrt{1225} = 35$."
              ],
              answer: "t = 3 s, impact speed 35 m/s"
            },
            {
              q: "A ball is thrown up at $19.6\\ \\text{m/s}$ with $g = 9.8\\ \\text{m/s}^{2}$. Find its displacement during the 3rd second from the nth-second formula, and explain why the same number is also the distance for that second.",
              solution: [
                "Take up as positive, so $u = 19.6$ and $a = -9.8$ inside $D_{n} = u + \\frac{a}{2}(2n - 1)$.",
                "Now, at $n = 3$: $D_{3} = 19.6 - 4.9 \\times 5 = 19.6 - 24.5 = -4.9\\ \\text{m}$.",
                "So, the displacement is 4.9 m downward, and the minus sign carries the direction.",
                "Check by slices: $s_{2} = 39.2 - 19.6 = 19.6\\ \\text{m}$ and $s_{3} = 58.8 - 44.1 = 14.7\\ \\text{m}$, so $s_{3} - s_{2} = -4.9\\ \\text{m}$.",
                "Hence, the reversal sits exactly at $t = 2\\ \\text{s}$, the boundary of the third second, so the whole second is one downward leg and $4.9\\ \\text{m}$ is a true distance."
              ],
              answer: "D3 = -4.9 m: 4.9 m downward, and also the distance since the reversal lies on the boundary of that second"
            }
          ]
        }
      ]
    }
  ]
}


/* ================================================================== */
/* lesson 3.4 — from docs/research/pf-ch03-wip/part-pf305.ts */
/* ================================================================== */
// seat 305 (task 1-e2) — lesson 3.5 Classic One-Dimensional Problems — staged build

const cE = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fE = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf3ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf3ETxt = (x: number, y: number, s: string, size = 13, color = cE.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fE}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf3ELine = (x1: number, y1: number, x2: number, y2: number, color = cE.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf3EBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf3ECircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf3EArrow = (x1: number, y1: number, x2: number, y2: number, color = cE.ink, w = 2.5): string =>
  pf3ELine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf305: Lesson = {
  id: 'pf-classic-one-dimensional-problems',
  number: '3.5',
  title: 'Classic One-Dimensional Problems',
  concepts: ['relative velocity', 'velocity of approach', 'catch-up problems', 'meeting problems', 'impulse', 'braking register'],
  objectives: [
    "Switch observers on a line: compute relative velocity by one subtraction and apply $v_{\\text{app}} = v_1 \\pm v_2$ with the correct sign for head-on and chasing pairs.",
    "Run the catch-up craft: set two position functions equal from one origin, extract the catch time, place and speed, and read the gap's rise and fall.",
    "Run the meeting craft in the vertical with one origin and honest signs, using the $t^2$ cancellation whenever both bodies share the same $g$.",
    "Read braking margins honestly with $v^2 = 2as$: convert km/h to m/s first, then decide whether a barrier is met exactly, hit, or cleared.",
    "Time any steady closure with $d = v_{\\text{rel}} \\times t$, and carry the impulse bridge $F\\,\\Delta t = \\Delta p$ from a caught ball to an average force."
  ],
  sources: ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
  blocks: [
    { kind: 'heading', text: 'The Observer Switch' },
    {
      kind: 'para',
      text: "Every lesson so far has followed one object down one line, and that single-object habit now pays its dividend, because the classic problems of kinematics are all two-body affairs dressed in different costumes, and the only new tool they demand is a disciplined way of comparing two motions that share a line. A thief sweeps past a parked police bike; two trains roll toward each other on parallel tracks; a ball tipped off a tower races another ball thrown up from the ground below it. For every such pair, the questions that matter — when do they meet, where do they meet, how fast is each moving when they do — are questions about the gap between the two bodies, and the gap responds to exactly one thing: the difference between their velocities. That difference is called the relative velocity, and learning to compute it without panic is the whole craft of this lesson. So the plan is a tour of the classic set, in rising order of drama. First the observer switch, which turns any two motions into one. Then the catch-up craft that nets the thief, the meeting craft that marries two balls in mid-air, the braking drama that measures a safety margin in metres, and the closure register that times any two bodies on a collision course. Two quick registers close the tour: an impulse taster for a caught ball, and the boat-and-tower pair, which recycles the harmonic mean and the free-fall craft you already own. Keep a pencil loose and an origin honest; every classic here is arithmetic wearing a costume."
    },
    {
      kind: 'para',
      text: "The observer switch is one subtraction, applied to everything on the line. Sit in a train moving at $25\\ \\text{m/s}$ and look out of the window: a train running alongside at the same speed seems frozen, a train ahead doing $30\\ \\text{m/s}$ seems to crawl away at $5\\ \\text{m/s}$, and a train coming the other way at $15\\ \\text{m/s}$ seems to scream toward you at $40\\ \\text{m/s}$. Nobody aboard measured anything new; each sighting is just the other train's ground velocity minus the observer's own $25$. That is the entire rule: to find the velocity of A as seen by B, subtract B's velocity from A's velocity, on a line where the sign already carries the direction. The switch is honest bookkeeping, not a new law of nature — the ground frame and the train frame disagree about every individual speed, yet both agree about the gap between two bodies and about when that gap closes, because the difference of two velocities survives the change of frame unchanged. This is why switching observers is safe among observers who are not accelerating: positions may look different from a moving window, but relative positions and relative velocities are frame-proof. Practise the switch until it is reflex, because every classic problem in this lesson begins with it: chase questions are read from the slower body's window, meeting questions from either body's window, and in both cases the two-body problem collapses instantly into a familiar one-body question about a single closing speed."
    },
    {
      kind: 'para',
      text: "Collapsed to one line of sight, every encounter obeys a two-sign law worth naming. When the two bodies move toward each other, their speeds add in the closing rate: $v_{\\text{app}} = v_1 + v_2$. When one chases the other, their speeds subtract: $v_{\\text{app}} = v_1 - v_2$, taken with the faster body behind. The same arithmetic runs in mirror image for bodies separating, and the distance register is always the same: gap closed equals relative velocity times time, $d = v_{\\text{rel}} \\times t$, whenever the closing rate is steady. Now run the two canonical snapshots. Two trains, one at $25\\ \\text{m/s}$ and one at $15\\ \\text{m/s}$, approach head-on with $800\\ \\text{m}$ between them: opposite directions mean the speeds add, the approach rate is $40\\ \\text{m/s}$, and the gap closes in $\\frac{800}{40} = 20\\ \\text{s}$. Put the same trains on the same track instead, the faster one behind with $400\\ \\text{m}$ of gap to make up: now the speeds subtract, the chase rate is only $10\\ \\text{m/s}$, and the closure takes $\\frac{400}{10} = 40\\ \\text{s}$. The contrast is the lesson within the lesson: head-on closure spends both full speeds on eating the gap, while a chase spends only the difference, which is why half the closing rate costs double the patience here. Before trusting any sign, ask the one guarding question — do the two motions fight the gap or feed it? Fight it, and the speeds add; feed it, and they subtract."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: relative velocity and velocity of approach',
      text: "On one line with one direction called positive, the velocity of A as seen by B is $v_{\\text{A/B}} = v_{\\text{A}} - v_{\\text{B}}$ — subtract the observer's velocity from everything on the line. For two bodies closing on each other, the velocity of approach is $v_{\\text{app}} = v_1 + v_2$ head-on and $v_{\\text{app}} = v_1 - v_2$ for a chase, always quoted as a closing rate carrying the badge $L\\,T^{-1}$. While the closing rate stays steady, the gap obeys $d = v_{\\text{app}} \\times t$, and the same law times a widening gap for separating bodies."
    },
    {
      kind: 'example',
      title: 'Two trains close an 800 m gap head-on',
      steps: [
        "Split the frame: choose the second train as observer, so its own $15\\ \\text{m/s}$ is subtracted from everything on the line.",
        "Take the approach rate: the oncoming train's $25\\ \\text{m/s}$ reverses sign in this frame, so the gap closes at $25 + 15 = 40\\ \\text{m/s}$.",
        "So, the meeting time is $\\frac{800}{40} = 20\\ \\text{s}$, with train one covering $25 \\times 20 = 500\\ \\text{m}$ of the gap and train two the remaining $300\\ \\text{m}$.",
        "Check the chase twin: same-direction closure runs at $25 - 15 = 10\\ \\text{m/s}$, so a $400\\ \\text{m}$ gap needs $\\frac{400}{10} = 40\\ \\text{s}$ — half the rate, double the wait."
      ],
      answer: "They meet 20 s after the start; the same-way chase of a 400 m gap takes 40 s"
    },
    { kind: 'heading', text: 'The Catch-Up Craft' },
    {
      kind: 'para',
      text: "Now for the chase that every textbook keeps in its front window, because it pits the two motion types of this chapter against each other on one straight road. A thief's car passes a parked police motorcycle while holding a steady $20\\ \\text{m/s}$; the officer starts from rest at the instant of passing, opening the throttle to a constant $a = 2\\ \\text{m/s}^2$. One origin, one clock, both started at the moment of passing: the thief's position is $x = 20t$ and the police position is $x = \\frac{1}{2} \\times 2 \\times t^2 = t^2$, both in metres with $t$ in seconds. Nothing in the setup pretends the police are early favourites: at small $t$ the constant-speed thief simply pulls away, because $20t$ beats $t^2$ while $t$ is still small. But the police velocity grows by $2\\ \\text{m/s}$ every single second, reaching parity with the thief at $20\\ \\text{m/s}$ when $t = 10\\ \\text{s}$ and passing beyond it — and a quadratic that starts slow always finishes fast. The whole chase is a race between a straight line and a parabola, and when both start from the same point, a parabola overtakes a straight line exactly once. So there is exactly one catch, and the craft below finds it with three lines of algebra; no relative-velocity shortcut is even needed, though we will read the answer back through that lens as a check."
    },
    {
      kind: 'para',
      text: "The catch condition is equality of positions measured from the same origin at the same instant: $t^2 = 20t$. Bring everything to one side to get $t^2 - 20t = 0$, factor into $t(t - 20) = 0$, and read the two roots honestly. The root $t = 0$ is the shared start, the one moment the two were together at the origin; the root $t = 20\\ \\text{s}$ is the catch. That answers when. Where follows from either position expression: $x = 20 \\times 20 = 400\\ \\text{m}$, and the police side confirms it because $20^2 = 400$ — both riders stand $400\\ \\text{m}$ out, exactly as the algebra promised. How fast is the third question, and it belongs to the police alone: their velocity is $v = at = 2 \\times 20 = 40\\ \\text{m/s}$ at the catch, double the thief's steady $20$. There is nothing mysterious in the doubling: the police spent twenty seconds banking $2\\ \\text{m/s}$ of extra speed per second, so by the catch instant they cross the thief doing twice his speed. Notice that the three answers — when, where, how fast — are not three problems but one problem read from three angles, all falling out of the single equation $t^2 = 20t$. Whenever a chase pairs a constant velocity with an acceleration from rest, this exact shape returns, and the exercise set will make you run it in new clothes."
    },
    {
      kind: 'para',
      text: "Figure 1 draws the whole chase as a map you can read at a glance. The upper track carries the thief: one long red arrow of constant length, because constant velocity draws constant arrows. The lower track carries the police as an arrow ladder, each rung longer than the last — $10\\ \\text{m/s}$ of arrow at $t = 5\\ \\text{s}$, $20$ at $t = 10\\ \\text{s}$, $30$ at $t = 15\\ \\text{s}$, and a full $40\\ \\text{m/s}$ at the catch flag planted $400\\ \\text{m}$ out. The inset strip runs the trains of the last section across the bottom of the panel, opposite arrows meeting across a bracketed $800\\ \\text{m}$ gap, so the two classic geometries share one page. The figure also quietly records the drama of the gap: the thief leads by a growing margin while the police crawl off the mark, the lead peaks, and then the long police arrows eat it back to zero. Algebra agrees: the gap is $20t - t^2$, which peaks at $t = 10\\ \\text{s}$, the instant the police finally match speeds at $20\\ \\text{m/s}$ with the thief $100\\ \\text{m}$ ahead. From that instant the gap only shrinks, and it takes ten more seconds to close it entirely. Maximum gap at equal speeds is a signature worth memorising — it reappears whenever a chaser starts from rest behind a steady leader."
    },
    {
      kind: 'figure',
      caption: 'The chase map: the thief holds a steady 20 m/s while the police arrow ladder lengthens at a = 2 m/s2 to the catch at 400 m and t = 20 s; the inset replays the trains closing an 800 m gap at 40 m/s in 20 s.',
      svg: pf3ESvg(640, 380, 'Chase map: police accelerating from rest at 2 m/s2 catch a thief holding 20 m/s at t = 20 s and 400 m, with a trains-approach inset', [
        pf3ETxt(320, 26, 'The chase map', 15, cE.tealInk),
        pf3ETxt(96, 58, 'Thief: steady 20 m/s', 12, cE.red, 'start'),
        pf3ETxt(542, 58, 'Catch: t = 20 s', 12, cE.red, 'end'),
        pf3ETxt(542, 74, '400 m out, at 40 m/s', 12, cE.ink, 'end'),
        pf3ELine(550, 64, 550, 176, cE.red, 1.5, '4 4'),
        pf3EArrow(90, 84, 550, 84, cE.red, 3),
        pf3ETxt(96, 112, 'Police: rest, a = 2 m/s2', 12, cE.green, 'start'),
        pf3EArrow(90, 134, 136, 134, cE.green, 3),
        pf3EArrow(150, 134, 242, 134, cE.green, 3),
        pf3EArrow(256, 134, 394, 134, cE.green, 3),
        pf3EArrow(408, 134, 550, 134, cE.green, 3),
        pf3ETxt(113, 154, 'v = 10', 11, cE.green),
        pf3ETxt(196, 154, 'v = 20', 11, cE.green),
        pf3ETxt(325, 154, 'v = 30', 11, cE.green),
        pf3ETxt(479, 154, 'v = 40', 11, cE.green),
        pf3ELine(90, 166, 90, 174, cE.ink, 1.5),
        pf3ELine(205, 166, 205, 174, cE.ink, 1.5),
        pf3ELine(320, 166, 320, 174, cE.ink, 1.5),
        pf3ELine(435, 166, 435, 174, cE.ink, 1.5),
        pf3ELine(550, 166, 550, 174, cE.ink, 1.5),
        pf3ETxt(90, 190, '0', 11, cE.ink),
        pf3ETxt(205, 190, '100', 11, cE.ink),
        pf3ETxt(320, 190, '200', 11, cE.ink),
        pf3ETxt(435, 190, '300', 11, cE.ink),
        pf3ETxt(550, 190, '400', 11, cE.ink),
        pf3ETxt(320, 210, 'metres from the start', 11, cE.ink),
        pf3EBox(40, 226, 560, 142, cE.panel, cE.sep, 10),
        pf3ETxt(320, 250, 'Inset: two trains on one line, 800 m apart', 13, cE.tealInk),
        pf3ETxt(160, 268, 'Train 1: 25 m/s', 12, cE.orange),
        pf3ETxt(480, 268, 'Train 2: 15 m/s', 12, cE.tealInk),
        pf3EArrow(70, 282, 250, 282, cE.orange, 3),
        pf3EArrow(570, 282, 390, 282, cE.teal, 3),
        pf3ETxt(320, 287, '800 m gap', 12, cE.ink),
        pf3ETxt(320, 320, 'Opposite ways: approach 25 + 15 = 40 m/s', 12, cE.ink),
        pf3ETxt(320, 340, '800/40 = 20 s to meet; same way: 10 m/s, 400 m gap in 40 s', 12, cE.ink)
      ])
    },
    {
      kind: 'example',
      title: 'Police at a = 2 m/s2 net a thief doing 20 m/s',
      steps: [
        "Split the origins: one origin at the passing point, one clock, so thief $x = 20t$ and police $x = \\frac{1}{2} \\cdot 2 \\cdot t^2 = t^2$.",
        "Take the catch condition: equal positions give $t^2 = 20t$, so $t(t - 20) = 0$ and the catch root is $t = 20\\ \\text{s}$.",
        "So, the place is $x = 20 \\times 20 = 400\\ \\text{m}$, which the police side confirms as $20^2 = 400$.",
        "Check the speed at the catch: $v = at = 2 \\times 20 = 40\\ \\text{m/s}$, double the thief's $20\\ \\text{m/s}$.",
        "Hence the full reading — caught at $20\\ \\text{s}$, $400\\ \\text{m}$ out, police doing $40\\ \\text{m/s}$ — with the gap having peaked at $100\\ \\text{m}$ at $t = 10\\ \\text{s}$, when the speeds first matched."
      ],
      answer: "Catch at t = 20 s, 400 m out, police at 40 m/s; gap peaked at 100 m at t = 10 s"
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Insight: the three-question template',
      text: "Every catch-up problem surrenders to the same three questions in order: when, from equal positions; where, from either position expression; how fast, from $v = at$ for the accelerating body. Write the two position functions first, set them equal, factor, and discard the $t = 0$ root unless the bodies genuinely meet twice. The template never changes; only the numbers dress differently."
    },
    { kind: 'heading', text: 'The Meeting Craft' },
    {
      kind: 'para',
      text: "The meeting craft now moves to the vertical, where gravity joins every actor and the sign discipline of the last lesson earns its keep. The classic setup: one ball is dropped from a tower window $45\\ \\text{m}$ above the ground, and a second ball is thrown straight up from the ground at $20\\ \\text{m/s}$ at the same instant. Take the ground as the single origin and up as positive, with $g = 10\\ \\text{m/s}^2$ for honest arithmetic. The dropped ball starts at $+45\\ \\text{m}$ and loses height at the accelerating rate of free fall, so its position is $x_1 = 45 - \\frac{1}{2} \\cdot 10 \\cdot t^2 = 45 - 5t^2$. The thrown ball starts at zero and climbs, losing $10\\ \\text{m/s}$ of upward speed each second, so $x_2 = 20t - 5t^2$. Both expressions share the one origin, and both carry honest signs — the minus signs show gravity pulling every displacement downward, the $+20$ records the upward launch. The meeting question is now exactly the catch question of the last section wearing different clothes: set $x_1 = x_2$ and solve for the single instant at which the two positions coincide. Nothing about a vertical line makes the algebra harder; it makes the bookkeeping easier to get wrong, which is why the origin and the signs are policed so firmly here. A quick rehearsal fixes the frame: the dropped ball's displacement from the window after one second is $-5\\ \\text{m}$, the thrown ball's launch velocity is $+20\\ \\text{m/s}$, and neither number changes allegiance when the other ball enters the story."
    },
    {
      kind: 'para',
      text: "The algebra delivers a small miracle worth savouring: $45 - 5t^2 = 20t - 5t^2$, and the $5t^2$ terms simply cancel, leaving $20t = 45$ and $t = 2.25\\ \\text{s}$. The cancellation is not luck; it is gravity cancelling itself. Both balls carry the same acceleration $g$ downward, so in the frame of either ball the other approaches at a steady $20\\ \\text{m/s}$ — the relative acceleration is zero, and the meeting problem is secretly a uniform-closure problem: a $45\\ \\text{m}$ gap closing at $20\\ \\text{m/s}$ takes $\\frac{45}{20} = 2.25\\ \\text{s}$. Two different routes, one answer, which is exactly the kind of cross-check that makes a solution trustworthy. Substituting back gives the meeting height: $x = 20 \\times 2.25 - 5 \\times 2.25^2 = 45 - 25.3125 = 19.6875\\ \\text{m}$. The dropped ball has fallen $45 - 19.6875 = 25.3125\\ \\text{m}$, which is $5t^2$ at $t = 2.25$, exactly as its own equation demands. Note where the meeting sits in each story: the thrown ball has nearly finished its climb, having peaked at $20\\ \\text{m}$ at $t = 2\\ \\text{s}$, and is drifting down at $2.5\\ \\text{m/s}$ when contact happens, while the dropped ball is already plunging at $22.5\\ \\text{m/s}$. The meeting point is simply real estate both balls can occupy at the same instant — that is all a meeting ever is."
    },
    {
      kind: 'para',
      text: "Figure 2 lays the two journeys side by side as ladders on shared scaffolding. The left rail carries the dropped ball's descent, with rungs at $45\\ \\text{m}$, at $40\\ \\text{m}$ after the first second, at $25\\ \\text{m}$ after two, and the flagged meeting rung at $19.6875\\ \\text{m}$. The right rail carries the throw: ground to $15\\ \\text{m}$ in the first second, on toward the $20\\ \\text{m}$ turning point, crossing the dashed meeting line at $t = 2.25\\ \\text{s}$. The ground line is drawn thick because it is the one origin; both displacement arrows are measured from it, so the dropped ball's bookkeeping reads from $45$ down to $19.6875$, a fall of $25.3125\\ \\text{m}$, while the thrown ball's reads a rise of $19.6875\\ \\text{m}$ from zero. Two columns, one zero line, no mixed frames — that is the whole discipline. When students go wrong in vertical meeting problems, the fault is almost never the algebra; it is bookkeeping from two origins at once, or a sign flipped on $g$, or a thrown ball assigned a free-fall-from-rest equation as if the throw had repealed gravity. The warn box below collects the three habits that keep every vertical line honest, and the exercise set will hand you staggered launches, taller drops and reversed throws to test them."
    },
    {
      kind: 'figure',
      caption: 'The meeting ladder: the dropped ball descends the left rail while the ball thrown up at 20 m/s climbs the right rail; the dashed rung flags their meeting at t = 2.25 s and 19.6875 m above the ground origin.',
      svg: pf3ESvg(640, 400, 'Meeting ladder: a ball dropped from 45 m and a ball thrown up at 20 m/s meet at t = 2.25 s and 19.6875 m above the ground origin', [
        pf3ETxt(320, 28, 'Two balls, one meeting point', 14, cE.tealInk),
        pf3ETxt(200, 88, 'Dropped from 45 m', 12, cE.red),
        pf3ETxt(440, 88, 'Thrown up at 20 m/s', 12, cE.green),
        pf3ELine(200, 104, 200, 344, cE.red, 2.5),
        pf3ECircle(200, 104, 6, cE.red),
        pf3EArrow(200, 112, 200, 138, cE.red, 2.5),
        pf3ELine(192, 104, 208, 104, cE.red, 2),
        pf3ELine(192, 131, 208, 131, cE.red, 2),
        pf3ELine(192, 211, 208, 211, cE.red, 2),
        pf3ETxt(186, 108, 't = 0, 45 m', 11, cE.ink, 'end'),
        pf3ETxt(186, 134, 't = 1 s, 40 m', 11, cE.ink, 'end'),
        pf3ETxt(186, 214, 't = 2 s, 25 m', 11, cE.ink, 'end'),
        pf3ETxt(186, 258, 'meet: 19.6875 m', 11, cE.amber, 'end'),
        pf3ELine(60, 344, 580, 344, cE.ink, 3),
        pf3ELine(440, 344, 440, 237, cE.green, 2.5),
        pf3ECircle(440, 344, 6, cE.green),
        pf3EArrow(440, 334, 440, 308, cE.green, 2.5),
        pf3ELine(434, 264, 446, 264, cE.green, 2),
        pf3ETxt(448, 268, 't = 1 s, 15 m', 11, cE.ink, 'start'),
        pf3ELine(200, 239, 440, 239, cE.amber, 2, '6 5'),
        pf3ECircle(200, 239, 6, cE.amber, cE.ink, 1.5),
        pf3ECircle(440, 239, 6, cE.amber, cE.ink, 1.5),
        pf3ETxt(320, 228, 'Meeting at t = 2.25 s', 12, cE.amber),
        pf3EArrow(230, 110, 230, 235, cE.ink, 2),
        pf3ETxt(240, 176, 'fell 25.3125 m', 11, cE.ink, 'start'),
        pf3EArrow(410, 338, 410, 246, cE.ink, 2),
        pf3ETxt(400, 296, 'rose 19.6875 m', 11, cE.ink, 'end'),
        pf3ETxt(320, 366, 'Origin at ground level: every displacement measured from one zero', 12, cE.ink),
        pf3ETxt(320, 386, 'Dropped ball fell 25.3125 m; thrown ball rose 19.6875 m; g = 10 m/s2', 12, cE.ink)
      ])
    },
    {
      kind: 'example',
      title: 'Dropped from 45 m meets a 20 m/s throw-up',
      steps: [
        "Split the origins: one origin at the ground, up positive, $g = 10$, so dropped $x_1 = 45 - 5t^2$ and thrown $x_2 = 20t - 5t^2$.",
        "Take the meeting condition: $45 - 5t^2 = 20t - 5t^2$, the $5t^2$ terms cancel, and $20t = 45$ gives $t = 2.25\\ \\text{s}$.",
        "So, the meeting height is $x = 20 \\times 2.25 - 5 \\times 2.25^2 = 45 - 25.3125 = 19.6875\\ \\text{m}$.",
        "Check both sides: the dropped ball fell $45 - 19.6875 = 25.3125\\ \\text{m}$, which is $5 \\times 2.25^2$, and the thrown ball's own formula returns the same $19.6875\\ \\text{m}$.",
        "Hence the pair meet $2.25\\ \\text{s}$ after release at $19.6875\\ \\text{m}$, and the relative view agrees all along: a $45\\ \\text{m}$ gap closing steadily at $20\\ \\text{m/s}$."
      ],
      answer: "Meet at t = 2.25 s, 19.6875 m up; the dropped ball had fallen 25.3125 m"
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Warn: one origin, honest signs',
      text: "Vertical meetings fail in three predictable ways. Choose one origin — usually the ground — and measure every position from it; mixing origins turns equality of positions into nonsense. Keep $g$ pointing down in every term, whatever each ball was doing at launch. And discard a solution only after checking it against the motion's full story: a meeting time must fall inside both balls' flight windows."
    },
    { kind: 'heading', text: 'The Braking Drama' },
    {
      kind: 'para',
      text: "The braking drama is the shortest classic and the most unforgiving, because it is read against a fixed barrier rather than a moving partner. A car runs at $72\\ \\text{km/h}$ — the conversion is $72 \\div 3.6 = 20\\ \\text{m/s}$ — and the driver brakes at a steady $4\\ \\text{m/s}^2$. The three-equation kit of the last lesson answers the only question that matters here: how much road does the car need to reach zero? With $v = 0$, $u = 20$ and $a = -4$, the time-free equation $v^2 = u^2 + 2as$ gives $0 = 400 - 8s$, so $s = \\frac{400}{8} = 50\\ \\text{m}$ exactly. Fifty metres, no decimals, no rounding — and that cleanliness is the trap. Suppose the barrier stands exactly $50\\ \\text{m}$ ahead: the car stops with its bumper a coat of paint from the concrete, a zero margin hiding inside a tidy number. The braking register is therefore not a computation but a comparison: distance needed versus distance available, read with the same honesty a bank applies to a balance. The stop itself takes $\\frac{20}{4} = 5\\ \\text{s}$, time enough for regret but not for rescue."
    },
    {
      kind: 'para',
      text: "The margin reading generalises, and the general form is worth owning. For any gap $d$ and braking strength $a$ from speed $u$, the speed remaining at the barrier is $v^2 = u^2 - 2ad$: if the right side is zero the stop lands exactly on it; if positive the barrier is hit while still moving; if negative the car halts before it, and the unused stopping distance is the comfort margin in metres. Run two readings on the same car. Barrier at $45\\ \\text{m}$, five metres inside the stopping distance: $v^2 = 400 - 8 \\times 45 = 40$, so the car arrives at $\\sqrt{40} \\approx 6.3\\ \\text{m/s}$ — a real collision at about $23\\ \\text{km/h}$. Barrier at $60\\ \\text{m}$, ten metres of mercy: the car stops at $50\\ \\text{m}$ and coasts no further, leaving $10\\ \\text{m}$ of blessed nothing between bumper and concrete. Same car, same brakes, three barriers, three completely different days. Margins also stack with reaction: a driver who needs a full second to lift the foot spends $20\\ \\text{m}$ of the gap before braking even begins, a theme the sixth-level exercise will price precisely. The exam craft is to convert first, subtract nothing by instinct, and let $v^2 = 2as$ do all the talking, which is why the callout below promotes it to the register's one-liner."
    },
    {
      kind: 'example',
      title: 'A 72 km/h car against a barrier at exactly 50 m',
      steps: [
        "Split the units: $72\\ \\text{km/h} \\div 3.6 = 20\\ \\text{m/s}$, braking at $a = 4\\ \\text{m/s}^2$ until $v = 0$.",
        "Take the time-free equation: $v^2 = u^2 - 2as$ gives $0 = 400 - 8s$, so $s = \\frac{400}{8} = 50\\ \\text{m}$.",
        "So, the car needs exactly $50\\ \\text{m}$ and stops in $\\frac{20}{4} = 5\\ \\text{s}$ — a barrier at $50\\ \\text{m}$ is met with zero margin.",
        "Check the margin law: a barrier at $45\\ \\text{m}$ leaves $v^2 = 400 - 360 = 40$, impact at $\\sqrt{40} \\approx 6.3\\ \\text{m/s}$; at $60\\ \\text{m}$ the car halts $10\\ \\text{m}$ early."
      ],
      answer: "Stopping distance exactly 50 m, stopped in 5 s; barrier at 50 m means zero margin"
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam: v squared kills the clock',
      text: "When a braking question asks where or whether — never when — reach straight for $v^2 = u^2 + 2as$, the one equation with the time term absent. A single line links speed, braking strength and distance, with no quadratic in $t$ to solve or discard. Convert km/h to m/s first; most marks lost on this classic are lost at the $3.6$ divide, not at the physics."
    },
    { kind: 'heading', text: 'Closure and Approach' },
    {
      kind: 'para',
      text: "Name the rate and you own the timing: that is the whole content of the closure register. The velocity of approach of two bodies on a collision course is $v_{\\text{app}} = v_1 + v_2$ head-on and $v_1 - v_2$ in a chase, and whenever that rate is steady, the closing time is the gap divided by it: $t = \\frac{d}{v_{\\text{app}}}$. The trains delivered $\\frac{800}{40} = 20\\ \\text{s}$ and $\\frac{400}{10} = 40\\ \\text{s}$; two cyclists $60\\ \\text{m}$ apart, pedalling toward each other at $2\\ \\text{m/s}$ and $4\\ \\text{m/s}$, close at $6\\ \\text{m/s}$ and meet in $\\frac{60}{6} = 10\\ \\text{s}$. The register neither knows nor cares what powers the closure — engines, legs or gravity — it only asks for the net rate and the gap. Separation runs the same law in mirror image: two bodies parting at a net $6\\ \\text{m/s}$ open a $60\\ \\text{m}$ gap in $10\\ \\text{s}$, exactly the reverse film of a meeting. One formula, two moods, chosen by whether the gap shrinks or grows; and when the gap is the thing being asked about, work the register backwards and quote the gap as $d = v_{\\text{rel}} \\times t$. The register also scales down to everyday gaps: two people walking toward each other at $1\\ \\text{m/s}$ and $1.5\\ \\text{m/s}$ along a $200\\ \\text{m}$ pier close at $2.5\\ \\text{m/s}$ and shake hands in $80\\ \\text{s}$, by the same division that timed the trains. Once the sign question is settled, the rest is division, and the division does not care how large or small the gap happens to be."
    },
    {
      kind: 'para',
      text: "The register's deepest entry concerns decelerating leaders, and it explains why the meeting craft worked so cleanly. When two bodies share the same acceleration, that acceleration cancels in the relative frame: subtract one equation of motion from the other and the $\\frac{1}{2}at^2$ terms drop out, leaving pure steady closure at whatever the initial relative velocity was. The dropped and thrown balls both carried $g$ downward, so their gap closed at a constant $20\\ \\text{m/s}$ and met in $\\frac{45}{20} = 2.25\\ \\text{s}$, however violently each ball's own speed changed. The same bookkeeping covers braking convoys: a follower at $26\\ \\text{m/s}$ trailing a leader at $20\\ \\text{m/s}$, both braking at $4\\ \\text{m/s}^2$, still closes a $60\\ \\text{m}$ gap at a steady $6\\ \\text{m/s}$ and meets it in $10\\ \\text{s}$, because equal decelerations subtract to nothing. Only a difference of accelerations changes a closing rate, and only then does the full quadratic treatment become mandatory. So the craft lesson is: before agonising over two messy motions, subtract them. If the difference comes out constant, the problem is a one-line register entry; the messy look was a costume."
    },
    { kind: 'heading', text: 'The Impulse Taster' },
    {
      kind: 'para',
      text: "One classic sits slightly outside kinematics and earns its place by being unavoidable: the caught ball. A fielder stops a $0.15\\ \\text{kg}$ ball arriving at $30\\ \\text{m/s}$, and the stop is not instantaneous — the ball is brought to rest over a contact time, here $0.1\\ \\text{s}$, during which the hands exert a force that is large, varying and impossible to read off a stopwatch. What can be accounted for is the effect: the ball's momentum changes from $mv = 0.15 \\times 30 = 4.5\\ \\text{kg}\\cdot\\text{m/s}$ down to zero, and the name for force accumulated over time is impulse, $J = F\\,\\Delta t$. The bridge law $F\\,\\Delta t = \\Delta p$ says the two accounts must balance: the impulse delivered by the hands equals the momentum removed from the ball. This is chapter 4 arriving one lesson early, in costume; here we only need the bridge, not the theory that stands behind it. Notice what the bridge trades: a short, fierce force and a long, gentle one can move the same momentum, because the product is what nature books, not either factor alone. The taster also explains why the order of work never matters: compute the momentum change first and divide, or divide and multiply, and the bridge returns the same two numbers. In the exercises you will run the bridge both forwards, from contact time to force, and backwards, from a tolerable force to the time the catch must last."
    },
    {
      kind: 'para',
      text: "The average force converts the bridge into a number: $F_{\\text{av}} = \\frac{\\Delta p}{\\Delta t} = \\frac{4.5}{0.1} = 45\\ \\text{N}$, spread across the contact time. The word average is doing honest work — the true force spikes far above $45$ at the moment of tightest contact and relaxes as the ball settles, and $45\\ \\text{N}$ is the flat force that would do the same total job in the same time. The register also explains the craft of catching: withdraw the hands while catching and the same $4.5\\ \\text{kg}\\cdot\\text{m/s}$ of momentum drains over $0.2\\ \\text{s}$ instead of $0.1\\ \\text{s}$, halving the average force to $22.5\\ \\text{N}$; a stiff catch keeps the time short and the force cruel. Airbags, crash helmets, batting gloves and safety nets are all this one line of arithmetic wearing safety equipment. Keep the sign habit from the meeting craft: momentum taken away from the ball is momentum given to the hands, equal and opposite, which is precisely the sentence chapter 4 will formalise as conservation. For now the taster asks only that you can turn a mass, a speed and a contact time into an impulse and an average force, in either order."
    },
    {
      kind: 'example',
      title: 'Stopping a 30 m/s catch in 0.1 s',
      steps: [
        "Split the accounts: $m = 0.15\\ \\text{kg}$, incoming speed $30\\ \\text{m/s}$, final speed $0$, contact time $\\Delta t = 0.1\\ \\text{s}$.",
        "Take the momentum change: $\\Delta p = 0.15 \\times 30 = 4.5\\ \\text{kg}\\cdot\\text{m/s}$, so the impulse delivered is $J = 4.5\\ \\text{N}\\cdot\\text{s}$.",
        "So, the average force is $F = \\frac{J}{\\Delta t} = \\frac{4.5}{0.1} = 45\\ \\text{N}$.",
        "Check the trade: stretching the catch to $0.2\\ \\text{s}$ holds the impulse at $4.5$ but drops the force to $22.5\\ \\text{N}$ — same stop, half the sting."
      ],
      answer: "Impulse J = 4.5 kg·m/s; average force 45 N over 0.1 s"
    },
    { kind: 'heading', text: 'Boats and Towers' },
    {
      kind: 'para',
      text: "Two short registers close the tour, and both are old friends in new uniforms. First the boat. A boat rows at $3\\ \\text{m/s}$ in still water; the stream runs at $1\\ \\text{m/s}$. Downstream the two velocities aid each other and the boat covers ground at $3 + 1 = 4\\ \\text{m/s}$; upstream the stream opposes and the boat makes $3 - 1 = 2\\ \\text{m/s}$. Nothing here is new — it is the observer switch of the first section, with the water as the moving frame. The classic question, though, asks for the average speed of an equal-distance round trip, and lesson 3.2 already warned that this average is the harmonic mean $\\frac{2v_1v_2}{v_1 + v_2}$, not the plain midpoint of the two speeds. Substituting the trip's numbers gives $\\frac{2 \\times 4 \\times 2}{4 + 2} = \\frac{16}{6} = \\frac{8}{3} \\approx 2.67\\ \\text{m/s}$ — comfortably below the $3\\ \\text{m/s}$ the rower delivers in still water, and far below the naive $3$ that averaging $4$ and $2$ would whisper."
    },
    {
      kind: 'para',
      text: "The shortfall has a mechanical cause worth restating in chase language: the upstream leg is the slow one, and the slow leg owns the clock. Row a distance $d$ each way: the downstream leg takes $\\frac{d}{4}$ and the upstream leg takes $\\frac{d}{2}$, a total of $\\frac{3d}{4}$ for $2d$ of water, so the average is $\\frac{2d}{3d/4} = \\frac{8}{3}\\ \\text{m/s}$, the harmonic mean confirmed from scratch. Any current whatever produces the same shape of disappointment: the return leg against the current always consumes more than its fair share of time, so an equal-distance round trip in moving water always averages below the still-water speed. The only current that does not drag the average down is one that does not flow. This is also why the harmonic mean, not the arithmetic mean, is the right instinct for any equal-distance pair: cycle legs into a headwind and back with it, and the same $\\frac{2v_1v_2}{v_1+v_2}$ governs the day. The boat register is therefore a rehearsal of 3.2 inside a moving frame, and it will return whenever two speeds alternate over equal distances. Keep the ferry habit too: when a timetable quotes a round-trip average, test it against the harmonic mean before trusting it, because a current of even $1\\ \\text{m/s}$ quietly steals a full third of the still-water average in this register."
    },
    {
      kind: 'para',
      text: "Then the tower, the vertical craft in its purest form. A stone is tipped gently off an $80\\ \\text{m}$ tower — dropped, not thrown, so it starts from rest — and $g = 10$ runs the show. From rest, the fall obeys $s = \\frac{1}{2}gt^2$: setting $80 = 5t^2$ gives $t^2 = 16$ and $t = 4\\ \\text{s}$, a clean square because the numbers were chosen honestly. The impact speed follows from the velocity-time relation $v = gt = 10 \\times 4 = 40\\ \\text{m/s}$, and the time-free check $v^2 = 2gs = 2 \\times 10 \\times 80 = 1600$ agrees, since $\\sqrt{1600} = 40$. One origin at the tower top or the ground makes no difference to a single free fall; one clock, three equations, two answers. That is the whole register, and it is also the whole lesson in miniature: convert nothing, subtract nothing, just bookkeep honestly from one origin and let the three-equation kit finish the job. The terms below name the five ideas this lesson will reuse for the rest of the shelf."
    },
    {
      kind: 'example',
      title: 'A stone off an 80 m tower',
      steps: [
        "Split the register: dropped from rest, $g = 10$, height $80\\ \\text{m}$, so $80 = \\frac{1}{2} \\times 10 \\times t^2 = 5t^2$.",
        "Take the square: $t^2 = 16$, so $t = 4\\ \\text{s}$ to reach the ground.",
        "So, the impact speed is $v = gt = 40\\ \\text{m/s}$, and the time-free check $v^2 = 2 \\times 10 \\times 80 = 1600$ confirms it."
      ],
      answer: "Lands in 4 s, striking the ground at 40 m/s"
    },
    {
      kind: 'terms',
      items: [
        { term: 'velocity of approach', def: "The steady rate at which two closing bodies eat the gap between them: $v_1 + v_2$ head-on, $v_1 - v_2$ in a chase, carrying the badge $L\\,T^{-1}$." },
        { term: 'head-on closure', def: "An encounter in which the two velocities oppose, so both speeds spend themselves fully on the gap and closure runs at their sum." },
        { term: 'catch-up', def: "A chase in which a faster or accelerating body starts behind and reaches equality of position; solved by setting two position functions equal from one origin." },
        { term: 'meeting point', def: "The single position two bodies occupy at the same instant; in the vertical it must lie inside both flight windows and be measured from one origin." },
        { term: 'impulse', def: "Force accumulated over a contact time, $J = F\\,\\Delta t = \\Delta p$; the bridge that converts a momentum change into an average force." }
      ]
    },
    {
      kind: 'quiz',
      items: [
        {
          q: "Two trains run at $25\\ \\text{m/s}$ and $15\\ \\text{m/s}$ toward each other with an $800\\ \\text{m}$ gap between them. How long until they meet?",
          options: ['50 s', '20 s', '32 s', '40 s'],
          answer: 1,
          explain: "Head-on closure adds the speeds: the approach rate is $25 + 15 = 40\\ \\text{m/s}$, and $\\frac{800}{40} = 20\\ \\text{s}$. The 40 s option is the same-direction chase rate of $10\\ \\text{m/s}$ applied to the wrong geometry, and 50 s quietly forgets that both trains spend their full speed on the gap."
        },
        {
          q: "A thief holds a steady $20\\ \\text{m/s}$ past a parked police bike that accelerates from rest at $2\\ \\text{m/s}^2$. When is the thief caught?",
          options: ['20 s', '10 s', '40 s', '25 s'],
          answer: 0,
          explain: "Equal positions from the passing point give $t^2 = 20t$, so $t(t - 20) = 0$ and the catch root is $t = 20\\ \\text{s}$ at $400\\ \\text{m}$ out. The $t = 0$ root is only the shared start, and 10 s is where the speeds merely equalise, with the thief still $100\\ \\text{m}$ ahead."
        },
        {
          q: "One ball is dropped from $45\\ \\text{m}$ and another is thrown up from the ground at $20\\ \\text{m/s}$ at the same instant ($g = 10$). When do they meet?",
          options: ['2.00 s', '4.50 s', '2.50 s', '2.25 s'],
          answer: 3,
          explain: "Setting $45 - 5t^2 = 20t - 5t^2$ cancels the gravity terms, leaving $20t = 45$ and $t = 2.25\\ \\text{s}$, at a height of $19.6875\\ \\text{m}$. The shared $g$ is why the gap closes steadily at $20\\ \\text{m/s}$, making the meeting a plain $\\frac{45}{20}$."
        },
        {
          q: "A car travelling at $20\\ \\text{m/s}$ brakes at $4\\ \\text{m/s}^2$. What stopping distance should the driver claim?",
          options: ['40 m', '25 m', '50 m', '60 m'],
          answer: 2,
          explain: "The time-free equation with $v = 0$ gives $s = \\frac{u^2}{2a} = \\frac{400}{8} = 50\\ \\text{m}$ exactly, reached in $5\\ \\text{s}$. The 40 m option divides by 10 as if the braking were $5\\ \\text{m/s}^2$, and the 60 m option pads a comfort margin the arithmetic never earned."
        },
        {
          q: "A $0.15\\ \\text{kg}$ ball arrives at $30\\ \\text{m/s}$ and is stopped in $0.1\\ \\text{s}$. What average force do the hands apply?",
          options: ['4.5 N', '30 N', '22.5 N', '45 N'],
          answer: 3,
          explain: "The impulse is the momentum change $\\Delta p = 0.15 \\times 30 = 4.5\\ \\text{kg}\\cdot\\text{m/s}$, and spreading it over $0.1\\ \\text{s}$ gives $\\frac{4.5}{0.1} = 45\\ \\text{N}$. The 22.5 N option belongs to a softer $0.2\\ \\text{s}$ catch, and 4.5 is the impulse, not the force."
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Twelve classics to drill',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: "Two cars $300\\ \\text{m}$ apart on a straight road drive toward each other at $15\\ \\text{m/s}$ and $10\\ \\text{m/s}$. When do they meet, and how far has each car travelled by then?",
              solution: [
                "Split the closure: head-on, so the approach rate is $15 + 10 = 25\\ \\text{m/s}$.",
                "Take $t = \\frac{300}{25} = 12\\ \\text{s}$ to meet.",
                "So, car one has covered $15 \\times 12 = 180\\ \\text{m}$ and car two $10 \\times 12 = 120\\ \\text{m}$.",
                "Check: $180 + 120 = 300$ — the gap books exactly."
              ],
              answer: "Meet after 12 s; the cars cover 180 m and 120 m"
            },
            {
              q: "A ball dropped from rest falls freely for $3\\ \\text{s}$ ($g = 10$). How far does it fall, and how fast is it moving at the end?",
              solution: [
                "Split the register: from rest, $s = \\frac{1}{2}gt^2 = 5t^2$.",
                "Take $s = 5 \\times 9 = 45\\ \\text{m}$ of fall.",
                "So, the final speed is $v = gt = 30\\ \\text{m/s}$.",
                "Check: $v^2 = 2gs$ gives $900 = 2 \\times 10 \\times 45$ — consistent."
              ],
              answer: "45 m fallen, moving at 30 m/s"
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: "Train B runs at $25\\ \\text{m/s}$ on the same track as train A ahead at $20\\ \\text{m/s}$, with a $500\\ \\text{m}$ gap between them. How long does B take to catch A?",
              solution: [
                "Split the frame: from A's window, B gains at $25 - 20 = 5\\ \\text{m/s}$.",
                "Take $t = \\frac{500}{5} = 100\\ \\text{s}$ to catch.",
                "So, B covers $2500\\ \\text{m}$ while A covers $2000\\ \\text{m}$ in that time.",
                "Check: $2500 - 2000 = 500\\ \\text{m}$ — the original gap, closed."
              ],
              answer: "100 s (B runs 2500 m while A runs 2000 m)"
            },
            {
              q: "A car travelling at $20\\ \\text{m/s}$ brakes at $5\\ \\text{m/s}^2$ to a full stop. Find the stopping distance and the stopping time.",
              solution: [
                "Split with the time-free equation: $v^2 = u^2 - 2as$ with $v = 0$.",
                "Take $s = \\frac{400}{2 \\times 5} = 40\\ \\text{m}$.",
                "So, the stopping time is $\\frac{u}{a} = \\frac{20}{5} = 4\\ \\text{s}$.",
                "Check: average speed $10\\ \\text{m/s}$ over $4\\ \\text{s}$ returns $40\\ \\text{m}$ — consistent."
              ],
              answer: "40 m in 4 s"
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: "A thief rolls past a hidden police car at a steady $15\\ \\text{m/s}$; the police car starts from rest and accelerates at $3\\ \\text{m/s}^2$. Find the catch time, the catch place and the police speed at the catch.",
              solution: [
                "Split the origins: thief $x = 15t$, police $x = \\frac{1}{2} \\times 3 \\times t^2 = 1.5t^2$.",
                "Take $1.5t^2 = 15t$: divide by $1.5t$ to get $t = \\frac{15}{1.5} = 10\\ \\text{s}$.",
                "So, the catch place is $x = 150\\ \\text{m}$ and the police speed there is $3 \\times 10 = 30\\ \\text{m/s}$.",
                "Check: the thief also sits at $15 \\times 10 = 150\\ \\text{m}$ — one catch, both books agree, as the ladder of police arrows in the figure shows."
              ],
              answer: "Caught at t = 10 s, 150 m out, police doing 30 m/s",
              figures: [
                {
                  caption: 'Chase mini: against a 15 m/s thief, the police ladder reaches 30 m/s at the catch — t = 10 s, 150 m out.',
                  svg: pf3ESvg(420, 190, 'Mini chase map: police from rest at 3 m/s2 catch a thief at 15 m/s at t = 10 s and 150 m', [
                    pf3ETxt(210, 22, 'Chase mini: a = 3 vs 15 m/s', 13, cE.tealInk),
                    pf3ETxt(62, 44, 'Thief 15 m/s', 11, cE.red, 'start'),
                    pf3ETxt(358, 44, 'Catch: 10 s', 11, cE.red, 'end'),
                    pf3EArrow(60, 58, 360, 58, cE.red, 2.5),
                    pf3ETxt(62, 84, 'Police a = 3', 11, cE.green, 'start'),
                    pf3EArrow(60, 100, 120, 100, cE.green, 2.5),
                    pf3EArrow(240, 100, 360, 100, cE.green, 2.5),
                    pf3ETxt(90, 118, '15 m/s', 11, cE.green),
                    pf3ETxt(300, 118, '30 m/s', 11, cE.green),
                    pf3ELine(360, 50, 360, 132, cE.red, 1.5, '4 4'),
                    pf3ELine(60, 140, 60, 148, cE.ink, 1.5),
                    pf3ELine(160, 140, 160, 148, cE.ink, 1.5),
                    pf3ELine(260, 140, 260, 148, cE.ink, 1.5),
                    pf3ELine(360, 140, 360, 148, cE.ink, 1.5),
                    pf3ETxt(60, 164, '0', 11, cE.ink),
                    pf3ETxt(160, 164, '50', 11, cE.ink),
                    pf3ETxt(260, 164, '100', 11, cE.ink),
                    pf3ETxt(360, 164, '150 m', 11, cE.ink)
                  ])
                }
              ]
            },
            {
              q: "One ball is dropped from $40\\ \\text{m}$ while another is thrown up from the ground at $15\\ \\text{m/s}$ ($g = 10$). When and where do they meet?",
              solution: [
                "Split: $x_1 = 40 - 5t^2$ and $x_2 = 15t - 5t^2$ from the one ground origin.",
                "Take $40 - 5t^2 = 15t - 5t^2$: the gravity terms cancel and $t = \\frac{40}{15} = \\frac{8}{3} \\approx 2.67\\ \\text{s}$.",
                "So, the meeting height is $15 \\times \\frac{8}{3} - 5 \\times \\frac{64}{9} = 40 - \\frac{320}{9} = \\frac{40}{9} \\approx 4.44\\ \\text{m}$.",
                "Check: the dropped ball fell $\\frac{320}{9}\\ \\text{m} = 5t^2$, and both flight windows (about $2.83\\ \\text{s}$ and $3\\ \\text{s}$) contain the meeting."
              ],
              answer: "Meet at t = 8/3 s (about 2.67 s) and 40/9 m (about 4.44 m)"
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: "A car at $90\\ \\text{km/h}$ brakes at $5\\ \\text{m/s}^2$ toward a barrier $60\\ \\text{m}$ ahead. Does it stop in time, and if not, how fast does it hit?",
              solution: [
                "Split the units: $90 \\div 3.6 = 25\\ \\text{m/s}$, and a full stop needs $s = \\frac{25^2}{2 \\times 5} = 62.5\\ \\text{m}$.",
                "Take the margin: $62.5 - 60 = 2.5\\ \\text{m}$ more road than exists.",
                "So, at the barrier $v^2 = 625 - 2 \\times 5 \\times 60 = 25$, impact at $5\\ \\text{m/s}$.",
                "Check: $5\\ \\text{m/s}$ is $18\\ \\text{km/h}$ of honest collision — the tidy stopping distance hid a real deficit."
              ],
              answer: "Needs 62.5 m; hits the 60 m barrier at 5 m/s (18 km/h)"
            },
            {
              q: "A boat rows at $4\\ \\text{m/s}$ in still water on a river with a $2\\ \\text{m/s}$ current. It goes $600\\ \\text{m}$ downstream, then $600\\ \\text{m}$ straight back. Find the total time and the average speed.",
              solution: [
                "Split the legs: downstream $4 + 2 = 6\\ \\text{m/s}$, upstream $4 - 2 = 2\\ \\text{m/s}$.",
                "Take the times: $\\frac{600}{6} = 100\\ \\text{s}$ out and $\\frac{600}{2} = 300\\ \\text{s}$ back, $400\\ \\text{s}$ in all.",
                "So, the average speed is $\\frac{1200}{400} = 3\\ \\text{m/s}$, the harmonic mean $\\frac{2 \\times 6 \\times 2}{6 + 2} = 3$.",
                "Check: well below $4\\ \\text{m/s}$, because the slow upstream leg owns the clock."
              ],
              answer: "400 s total; average speed 3 m/s"
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: "A ball is dropped from $45\\ \\text{m}$ at $t = 0$; one second later a second ball is thrown up from the ground at $20\\ \\text{m/s}$ ($g = 10$). When do they meet and at what height?",
              solution: [
                "Split the clocks: dropped $x_1 = 45 - 5t^2$; thrown, active from $t = 1$, $x_2 = 20(t-1) - 5(t-1)^2 = -5t^2 + 30t - 25$.",
                "Take $x_1 = x_2$: the $5t^2$ terms cancel again and $45 = 30t - 25$, so $t = \\frac{70}{30} = \\frac{7}{3} \\approx 2.33\\ \\text{s}$.",
                "So, the height is $45 - 5 \\times \\frac{49}{9} = \\frac{405 - 245}{9} = \\frac{160}{9} \\approx 17.8\\ \\text{m}$.",
                "Check the thrown ball at $t - 1 = \\frac{4}{3}$: $20 \\times \\frac{4}{3} - 5 \\times \\frac{16}{9} = \\frac{160}{9}$ — both books agree, and the figure shows the staggered ladders crossing."
              ],
              answer: "Meet at t = 7/3 s (about 2.33 s) and 160/9 m (about 17.8 m)",
              figures: [
                {
                  caption: 'Meeting mini: the late launch shifts the green ladder right by one second, and the rails still cross — 160/9 ≈ 17.8 m at t = 7/3 ≈ 2.33 s.',
                  svg: pf3ESvg(420, 244, 'Mini meeting: dropped from 45 m at t = 0, thrown up at 20 m/s from t = 1 s, they meet at about 17.8 m and t = 2.33 s', [
                    pf3ETxt(210, 22, 'Meeting mini: thrown ball starts 1 s late', 13, cE.tealInk),
                    pf3ETxt(140, 40, 'Dropped from 45 m', 11, cE.red),
                    pf3ETxt(300, 40, 'Thrown up at 20 m/s', 11, cE.green),
                    pf3ELine(140, 50, 140, 200, cE.red, 2.5),
                    pf3ECircle(140, 50, 5, cE.red),
                    pf3EArrow(140, 56, 140, 76, cE.red, 2.5),
                    pf3ELine(133, 50, 147, 50, cE.red, 2),
                    pf3ETxt(127, 54, '45 m', 11, cE.ink, 'end'),
                    pf3ELine(133, 117, 147, 117, cE.red, 2),
                    pf3ETxt(127, 121, '25 m, t = 2 s', 11, cE.ink, 'end'),
                    pf3ELine(300, 200, 300, 133, cE.green, 2.5),
                    pf3ECircle(300, 200, 5, cE.green),
                    pf3EArrow(300, 192, 300, 172, cE.green, 2.5),
                    pf3ELine(293, 150, 307, 150, cE.green, 2),
                    pf3ETxt(308, 154, '15 m at t = 2 s', 11, cE.ink, 'start'),
                    pf3ELine(60, 200, 380, 200, cE.ink, 3),
                    pf3ETxt(220, 216, 'ground', 11, cE.ink),
                    pf3ELine(140, 134, 306, 134, cE.amber, 2, '6 5'),
                    pf3ECircle(140, 134, 5, cE.amber, cE.ink, 1.5),
                    pf3ECircle(300, 134, 5, cE.amber, cE.ink, 1.5),
                    pf3ETxt(220, 128, 'meet 17.8 m, t = 2.33 s', 11, cE.amber),
                    pf3ETxt(210, 232, '45 - 5t2 = 20(t - 1) - 5(t - 1)2 gives t = 7/3 s', 11, cE.ink)
                  ])
                }
              ]
            },
            {
              q: "A $0.2\\ \\text{kg}$ ball arrives at $25\\ \\text{m/s}$ and is caught to rest in $0.05\\ \\text{s}$. Find the impulse delivered and the average force, then the force if the catch softens to $0.1\\ \\text{s}$.",
              solution: [
                "Split the accounts: $\\Delta p = 0.2 \\times 25 = 5\\ \\text{kg}\\cdot\\text{m/s}$, the same for any contact time.",
                "Take the sharp catch: $F = \\frac{5}{0.05} = 100\\ \\text{N}$ over $0.05\\ \\text{s}$.",
                "So, the soft catch halves the sting: $\\frac{5}{0.1} = 50\\ \\text{N}$ over $0.1\\ \\text{s}$.",
                "Check: doubling contact time halves the average force — the impulse never changed."
              ],
              answer: "J = 5 kg·m/s; 100 N for the 0.05 s catch, 50 N for 0.1 s"
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: "Two trains $800\\ \\text{m}$ apart approach head-on at $25\\ \\text{m/s}$ and $15\\ \\text{m/s}$, but the slower train starts $5\\ \\text{s}$ late. Find the meeting time measured from the fast train's start, and how far the fast train has then covered.",
              solution: [
                "Split the head start: in the first $5\\ \\text{s}$ the fast train covers $125\\ \\text{m}$, leaving a gap of $675\\ \\text{m}$.",
                "Take the register: the approach is still $40\\ \\text{m/s}$, so the remaining closure takes $\\frac{675}{40} = 16.875\\ \\text{s}$.",
                "So, the meeting comes at $21.875\\ \\text{s}$ after the fast start, with the fast train having run $25 \\times 21.875 = 546.875\\ \\text{m}$.",
                "Check: the slow train covers $15 \\times 16.875 = 253.125\\ \\text{m}$, and $546.875 + 253.125 = 800$ — the gap books exactly."
              ],
              answer: "21.875 s after the fast train starts; it has covered 546.875 m"
            },
            {
              q: "A car at $20\\ \\text{m/s}$ could stop exactly at a barrier $50\\ \\text{m}$ ahead with $4\\ \\text{m/s}^2$ of braking, but the driver wastes $1\\ \\text{s}$ before touching the pedal. With what speed does the car reach the barrier?",
              solution: [
                "Split the wasted second: the car runs $20\\ \\text{m}$ before braking begins, leaving $30\\ \\text{m}$ of road.",
                "Take the time-free equation: $v^2 = 400 - 2 \\times 4 \\times 30 = 400 - 240 = 160$.",
                "So, the barrier is met at $\\sqrt{160} \\approx 12.6\\ \\text{m/s}$, about $45.5\\ \\text{km/h}$.",
                "Check: with the full $50\\ \\text{m}$ the same equation gives exactly $0$ — every surrendered metre is impact speed earned."
              ],
              answer: "About 12.6 m/s (the square root of 160, roughly 45.5 km/h)"
            }
          ]
        }
      ]
    }
  ]
}


/* ================================================================== */
/* lesson 3.5 — from docs/research/pf-ch03-wip/part-pf306.ts */
/* ================================================================== */

const cF = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf3FSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf3FTxt = (x: number, y: number, s: string, size = 13, color = cF.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf3FLine = (x1: number, y1: number, x2: number, y2: number, color = cF.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf3FBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf3FCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf3FArrow = (x1: number, y1: number, x2: number, y2: number, color = cF.ink, w = 2.5): string =>
  pf3FLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf306: Lesson = {
  id: 'pf-vector-operations-plane',
  number: '3.6',
  title: 'Vector Operations in the Plane',
  concepts: ['vector', 'components', 'resolution', 'resultant', 'unit vector', 'vector subtraction'],
  objectives: [
    "Resolve any plane vector into $x$ and $y$ components from its magnitude and angle, using the 3-4-5 register (10 at 37 deg gives (8, 6); the 53 deg twin gives (6, 8)) and the machine values 100 N at 30 deg gives 86.6 N and 50 N.",
    "Reconstruct a vector from its components by $|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}$ and $\\tan^{-1}(v_y/v_x)$, quoting 36.87 deg, 53.13 deg and 4.47, 7.07 style magnitudes on demand.",
    "Add and subtract vectors by column-wise component bookkeeping, and draw the head-to-tail and diamond constructions to scale, including the perpendicular 6 and 8 resultant of 10 at 53.13 deg.",
    "Manufacture unit vectors of magnitude 1, such as (0.6, 0.8) for (3, 4) and (0.6, -0.8) for (6, -8), and use them as pure direction carriers.",
    "Apply the zero-dot perpendicularity test, $(3, 4)$ against $(-4, 3)$ giving 0, and explain the independence of perpendicular directions that opens the gate to planar kinematics."
  ],
  sources: ['cengage-p1-kinematics1', 'ncert-keph104-motion-plane'],
  blocks: [
    { kind: 'heading', text: 'Why the Plane Now' },
    {
      kind: 'para',
      text: "This chapter has walked a straight line from the start, and the walk has been honest: one axis, one sign convention, one story at a time. Yet the world you live in refuses to be one-dimensional. You walk to class across a courtyard, not along a corridor; a ball you throw moves eastward and rises at the same time; a ferry crossing a river drifts downstream while it steams across. The next chapter, on forces, will need the full two-dimensional kit, and this lesson builds it — but notice where we are building it: inside a chapter devoted to one-dimensional motion. The placement is deliberate, not crowded scheduling. The sign you have been attaching to every displacement and velocity since Lesson 3.1 — the plus for forward, the minus for backward — was already a vector statement in miniature. A sign is a direction with only two settings, and this lesson simply lets directions take every setting the plane offers. Nothing you learned is discarded; the line becomes one special axis inside the plane, and every one-dimensional skill survives as the skill of a single component. What is added is the craft of keeping two such stories side by side without letting them blur into each other, and that craft has exactly five moves, each of which this lesson drills with checkable numbers. There is also a quieter promise: because every plane quantity will be booked as two signed numbers, the whole apparatus of estimates, units and checks from the line transfers intact, and you will rarely meet a result here that cannot be verified by mental arithmetic before any calculator is switched on."
    },
    {
      kind: 'para',
      text: "Two dimensions earn their keep the moment two influences act along different lines, and that situation is the daily bread of physics. The plan of the lesson is a small factory. First we agree on what an arrow is and how to draw it honestly to scale. Then we learn to melt any arrow into two numbers called components, one per axis, and to reverse the melting on demand. Then we add, subtract and normalise arrows by pure bookkeeping on those numbers, with no protractor in sight. Every operation you will ever perform on vectors — in this shelf and well beyond it — reduces to one of those five moves. The payoff arrives in the final section, where the kit explains why motion in a plane can be studied as two independent straight-line motions, the idea that opens the door to projectile motion later in the shelf. Keep one habit from the one-dimensional chapters intact: every claim in this lesson ends in a number you can check. The 3-4-5 triangle will carry the whole register, because its sides make every component and every angle computable by hand, and hand-checkable numbers are the ones you actually own at the end of an hour of study. The order matters too: components come before addition because added arrows are easiest to book column-wise; addition comes before subtraction because a difference is an addition in disguise; unit vectors come last because they need magnitudes to divide by. Each section hands the next its tool, and nothing is used before it is built."
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The sign was the first vector',
      text: "The $\\pm$ you have attached to displacements since Lesson 3.1 is a direction indicator with two settings. A plane vector generalises it to any angle, and component bookkeeping reduces every plane problem back to signed one-dimensional stories, one per axis. Nothing new is needed except the discipline of keeping the two axes' books separate."
    },
    { kind: 'heading', text: 'Arrows Drawn to Scale' },
    {
      kind: 'para',
      text: "A vector is an instruction with two clauses: how much, and which way. The how much is the magnitude, a plain positive number with a unit; the which way is the direction, an angle measured from an agreed axis. The drawing convention carries both clauses: anchor the tail at the point of application, draw the length proportional to the magnitude at a scale you state, and finish with an arrowhead pointing along the direction. A displacement of $10\\ \\text{m}$ at $37^{\\circ}$ above the eastward axis becomes an arrow ten scale-units long, tilted $37^{\\circ}$, with its tail where the walk began. Drawing to scale is not a school ritual; it is the cheapest error detector in the subject, because a wrong component shows up immediately as a dashed rectangle that fails to close. The tail deserves a sentence of respect of its own: the same arrow slid to a new anchor point is still the same vector, because magnitude and direction are the whole identity. Physicists call this freedom a free vector, and it is what licenses the head-to-tail constructions of the addition section — we may slide arrows for the purpose of adding them, provided we never stretch or rotate them on the way. Scale honesty also decides what counts as the same drawing: two arrows that claim the same magnitude but are drawn at different lengths contradict each other on paper, and the contradiction is visible before any calculation. Physicists trust such drawings because lies show, and the component arithmetic later in the lesson inherits that same self-auditing character."
    },
    {
      kind: 'para',
      text: "Scalars are the complementary family: quantities fully specified by one number and a unit, such as $3\\ \\text{s}$, $5\\ \\text{kg}$ or a temperature of $20^{\\circ}\\text{C}$. Scalars add by plain arithmetic: $3\\ \\text{s}$ plus $4\\ \\text{s}$ is $7\\ \\text{s}$, no questions asked. Vectors add by geometry or, as this lesson trains, by component bookkeeping, and the difference is not pedantry. Walk $3\\ \\text{m}$ east and then $4\\ \\text{m}$ north and you have covered $7\\ \\text{m}$ of path — a scalar sum — but your displacement from the start is the arrow $(3, 4)$, of magnitude $5\\ \\text{m}$, not $7$. Distance and displacement split apart in exactly the way Lesson 3.1 discovered on a line; the plane merely makes the split vivid. Two vectors are equal when both clauses match: same magnitude and same direction, regardless of where each tail sits. Two vectors are opposite when the magnitudes match and the directions differ by $180^{\\circ}$; negation reverses an arrow without stretching it, the move that will turn subtraction into addition in the sixth section. Keep the pairing 'how much plus which way' attached to the word vector every time you read it, and half the subject's confusions never arise. The pairing also settles units: a vector's unit rides on the magnitude clause, so every component inherits the unit, and an added pair must share one before the books may be opened. Adding metres to newtons is not a harder sum; it is an illegal one, caught at the door."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: vector versus scalar',
      text: "A scalar is specified by a magnitude with a unit: time, mass, temperature, path speed. A vector is specified by a magnitude and a direction, drawn as an arrow with a stated scale and an anchored tail: displacement, velocity, acceleration, force. Scalars add arithmetically; vectors add by components or by head-to-tail construction. Equality of two vectors demands that both magnitude and direction match."
    },
    { kind: 'heading', text: 'Components' },
    {
      kind: 'para',
      text: "Components are the machine's central move: melt one arrow into two numbers, an $x$-share and a $y$-share, that rebuild it exactly. Choose axes, drop perpendiculars from the arrow's tip onto each axis, and the two dashed legs you draw are the components. The arithmetic reads the shares off the angle: the $x$-share takes the cosine and the $y$-share takes the sine of the angle from the $+x$ axis. The 3-4-5 triangle carries the whole register, so memorise it once and hard: a right triangle with legs $3$ and $4$ has hypotenuse $5$, its narrow angle is $\\tan^{-1}(4/3) \\approx 36.87^{\\circ}$, and at that angle the cosine is exactly $0.8$ and the sine exactly $0.6$. A vector of magnitude $10$ at $37^{\\circ}$ — the register's friendly rounding — therefore melts into $(8, 6)$, because $10 \\times 0.8 = 8$ and $10 \\times 0.6 = 6$. The $53^{\\circ}$ twin simply swaps the shares: magnitude $10$ at $53^{\\circ}$ melts into $(6, 8)$, since the two acute angles of the same triangle are $36.87^{\\circ}$ and $53.13^{\\circ}$ and they exchange cosine for sine. One triangle, two arrows, four honest numbers: this family will power every example and exercise in the lesson. Notice what the register buys: trigonometry collapses to multiplication by $0.8$ and $0.6$, so resolution becomes a two-digit mental act, and the same act runs in reverse during reconstruction. When a later chapter quotes a launch near $37^{\\circ}$, you will already know its shares before any button is pressed."
    },
    {
      kind: 'para',
      text: "The machine runs on any angle, not only the registered ones. Figure F1 resolves a force of $100\\ \\text{N}$ directed $30^{\\circ}$ above the $+x$ axis: the $x$-share is $100 \\cos 30^{\\circ} = 86.6\\ \\text{N}$ and the $y$-share is $100 \\sin 30^{\\circ} = 50\\ \\text{N}$, and the dashed rectangle in the figure shows both legs closing back onto the arrow's tip. Notice what the drawing enforces: the components are the sides of a right rectangle whose diagonal is the original vector, so each is shorter than the vector itself — a component can never exceed the magnitude, a useful sanity snap. Signs are booked by quadrant, not by calculator: an arrow pointing up and to the left melts into a negative $x$-share and a positive $y$-share, because the cosine of an obtuse angle is negative. The habit that pays is to draw the dashed legs first and let the picture book the signs, then let the calculator produce the digits. In the figure, the angle arc sits at the tail, the components sit on their dashed legs, and the inset rehearses the 3-4-5 twins to scale for comparison. One further discipline belongs to the machine: state the axis before stating the angle. The phrase 'at $30^{\\circ}$' is incomplete until the reference direction is named, because the same arrow measured from the $y$-axis would melt into the swapped pair $(50, 86.6)$. Figures that label their reference axis, as Figure F1 does, immunise you against that swap."
    },
    {
      kind: 'para',
      text: "Perpendicular components are independent bookkeeping columns, and one small computation makes the claim precise. Take the registered vector $(3, 4)$ and a fresh vector $(-4, 3)$; multiply matching components and add the products: $3 \\times (-4) + 4 \\times 3 = -12 + 12 = 0$. This zero is the perpendicularity test: whenever the paired-product sum vanishes, the two arrows meet at a right angle, and no protractor is needed. The test deserves its name — the zero-dot test — and later chapters will promote the paired-product sum to a full operation called the dot product; for now the recipe and its verdict are all you need. Independence is the physical content behind the algebra: moving along one component never changes the other's share, because the axes are at right angles. A change of $3$ in the $x$-share of a vector leaves its $y$-share untouched, just as sliding a puck eastward never alters its northward progress. Hold on to this idea, because the closing section of the lesson promotes it from a component fact to the master fact of planar motion. The test also works one-way, which is its quiet strength: a zero certifies perpendicularity, while a nonzero sum certifies tilt, and the larger the sum, the more the arrows agree in direction. You will not need that quantitative reading yet; you only need the binary verdict, zero or not, which the arithmetic supplies in one line."
    },
    {
      kind: 'figure',
      caption: 'Figure F1: the resolution machine splits 100 N at 30 deg into Fx = 86.6 N and Fy = 50 N; the inset shows the 3-4-5 twins (8, 6) at 37 deg and (6, 8) at 53 deg.',
      svg: pf3FSvg(640, 380, 'The resolution machine: a 100 N force at 30 degrees with components 86.6 N and 50 N, plus the 3-4-5 twin inset', [
        pf3FTxt(320, 26, 'The resolution machine: 100 N at 30 deg', 14, cF.tealInk),
        pf3FArrow(80, 320, 374, 150, cF.orange, 3),
        pf3FLine(80, 320, 374, 320, cF.teal, 2, '7 5'),
        pf3FLine(374, 320, 374, 150, cF.amber, 2, '7 5'),
        pf3FLine(80, 150, 374, 150, cF.faint, 1.5, '5 5'),
        `<path d="M 114 320 A 34 34 0 0 0 109.4 303" fill="none" stroke="${cF.ink}" stroke-width="1.5"/>`,
        pf3FTxt(208, 200, 'F = 100 N', 13, cF.ink),
        pf3FTxt(227, 342, 'Fx = 86.6 N', 13, cF.tealInk),
        pf3FTxt(366, 240, 'Fy = 50 N', 13, cF.amber, 'end'),
        pf3FTxt(126, 314, '30 deg', 12, cF.ink, 'start'),
        pf3FBox(426, 60, 204, 300, cF.panel, cF.sep, 10),
        pf3FTxt(528, 86, 'The 3-4-5 twins', 13, cF.tealInk),
        pf3FArrow(452, 190, 556, 112, cF.teal, 2.5),
        pf3FLine(452, 190, 556, 190, cF.ink, 1.5, '5 4'),
        pf3FLine(556, 190, 556, 112, cF.ink, 1.5, '5 4'),
        pf3FTxt(562, 108, '(8, 6)', 11, cF.tealInk, 'start'),
        pf3FTxt(466, 208, '37 deg', 11, cF.ink, 'start'),
        pf3FArrow(452, 330, 530, 226, cF.orange, 2.5),
        pf3FLine(452, 330, 530, 330, cF.ink, 1.5, '5 4'),
        pf3FLine(530, 330, 530, 226, cF.ink, 1.5, '5 4'),
        pf3FTxt(536, 222, '(6, 8)', 11, cF.orange, 'start'),
        pf3FTxt(466, 348, '53 deg', 11, cF.ink, 'start')
      ])
    },
    {
      kind: 'example',
      title: 'The resolution machine: 100 N at 30 deg',
      steps: [
        "Split the arrow at its tail: $F_x$ takes the cosine share and $F_y$ the sine share, as in Figure F1's dashed legs.",
        "Take $F_x = 100 \\cos 30^{\\circ} = 86.6\\ \\text{N}$ and $F_y = 100 \\sin 30^{\\circ} = 50\\ \\text{N}$.",
        "Check by reconstruction: $\\sqrt{86.6^2 + 50^2} \\approx \\sqrt{7500 + 2500} = 100\\ \\text{N}$, so the rectangle closes.",
        "So, the machine's output is the pair $(86.6, 50)$ in newtons — two one-dimensional pushes that jointly equal the original arrow."
      ],
      answer: "Fx = 86.6 N and Fy = 50 N; the pair rebuilds the 100 N arrow"
    },
    { kind: 'heading', text: 'Reconstruction' },
    {
      kind: 'para',
      text: "Run the machine backwards and the components rebuild the arrow. The magnitude comes from Pythagoras, because the components are the legs of the dashed rectangle whose diagonal is the vector: $|v| = \\sqrt{v_x^2 + v_y^2}$. The registered pair reconstructs to $\\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$, exactly the magnitude we melted, which is the whole point: resolution and reconstruction are inverse moves, and performing one after the other must return the starting number. The direction comes from the arctangent of the share ratio, $\\tan^{-1}(v_y/v_x)$, which for $(8, 6)$ returns $\\tan^{-1}(6/8) \\approx 36.87^{\\circ}$, the registered narrow angle to two decimals. The reconstruction habit is the cheapest auditing device in the chapter: after any chain of component arithmetic, rebuild the magnitude and angle and compare with the given arrow. A mismatch of even one unit announces a bookkeeping slip — a dropped sign, a swapped share — while the numbers are still cheap to fix. Every exercise in the final set carries this check line, and examiners reward it, because a verified answer is a different creature from a merely asserted one. The reconstruction formula also explains why components dominate textbook diagrams: once the dashed rectangle is drawn, the vector's length is no longer a measurement but a computation, the hypotenuse of a triangle whose legs are known exactly. Geometry supplies the picture, Pythagoras supplies the number, and the two must agree to the last digit."
    },
    {
      kind: 'para',
      text: "Angles need one piece of quadrant care. The arctangent of $v_y/v_x$ reports the acute angle of the share triangle, but the vector's true direction is measured from the $+x$ axis and must respect the signs of both shares. The pair $(8, 6)$ reports $36.87^{\\circ}$ directly: both shares positive, first quadrant, no correction. A pair with a negative $x$-share and a positive $y$-share lives in the second quadrant, so the reported acute angle needs topping up toward $180^{\\circ}$; a negative $y$-share likewise dips the direction below the axis, as in $(5, -5)$, whose direction is $-45^{\\circ}$, exactly $45^{\\circ}$ below east. The discipline is the one you learned for signed quantities on a line, applied twice, once per axis: let the signs speak, then place the angle. Reconstruction also exposes scaling at a glance: $(9, 12)$ is the $(3, 4)$ triple times $3$, so its magnitude is $15$ at the same $53.13^{\\circ}$, and the table below collects the register so you can audit any member at speed. A useful by-product of the table is pattern sight: every member is one registered triple in disguise, so the magnitude alone tells you the shares once the direction is fixed. Spotting that $(9, 12)$ is a grown-up $(3, 4)$ turns a reconstruction exercise into a one-line recognition, and recognition is faster and safer than recalculation."
    },
    {
      kind: 'formula',
      name: 'Reconstruction from components',
      latex: '\\left|\\vec{v}\\right| = \\sqrt{v_x^{2} + v_y^{2}} \\qquad \\theta = \\tan^{-1}\\!\\left(\\frac{v_y}{v_x}\\right)',
      note: 'Pythagoras rebuilds the magnitude from the dashed legs; the arctangent rebuilds the angle from the share ratio, corrected for quadrant using the signs of both shares.'
    },
    {
      kind: 'table',
      caption: 'The 3-4-5 register: reconstruction audits every member at a glance.',
      head: ['Components', 'Magnitude', 'Direction from +x axis'],
      rows: [
        ['$(8,\\ 6)$', '$10$', '$36.87^{\\circ}$'],
        ['$(6,\\ 8)$', '$10$', '$53.13^{\\circ}$'],
        ['$(3,\\ 4)$', '$5$', '$53.13^{\\circ}$'],
        ['$(9,\\ 12)$', '$15$', '$53.13^{\\circ}$'],
        ['$(5,\\ -5)$', '$5\\sqrt{2} \\approx 7.07$', '$-45^{\\circ}$']
      ]
    },
    { kind: 'heading', text: 'Addition by Components' },
    {
      kind: 'para',
      text: "Addition by components is the least glamorous and most reliable move in the whole subject: add the $x$-shares to get the resultant's $x$-share, add the $y$-shares to get its $y$-share, then reconstruct. For the pair $(3, 4)$ and $(1, -2)$ the books close instantly: $R = (3 + 1,\\ 4 + (-2)) = (4, 2)$, and the magnitude is $\\sqrt{4^2 + 2^2} = \\sqrt{20} \\approx 4.47$. No protractor, no scale drawing, no measuring error — the arithmetic is exactly as trustworthy as your signs. The geometry behind the books is the head-to-tail construction: slide the second arrow so its tail sits on the first arrow's tip, without stretching or rotating it, and the resultant runs from the first tail to the last tip. Figure F2 walks the construction for this very pair, and the dashed component walk along the bottom and right edges shows where the $(4, 2)$ books come from. Order does not matter: sliding $B$ onto $A$'s tip or $A$ onto $B$'s tip closes the same parallelogram, which is the drawing's way of saying that addition commutes. The construction earns its keep as the picture; the components remain the computation. Keep the two registers separate when you sketch: the arrows carry magnitudes to scale, while the labels carry exact numbers, and a neat drawing with exact labels is worth more than either alone. The drawing catches sign errors at a glance; the labels guarantee the sketch never has to be measured."
    },
    {
      kind: 'para',
      text: "Perpendicular pairs deserve their own shortcut, because their books are pure Pythagoras. Take $6$ units along the $+x$ axis and $8$ units along the $+y$ axis: the resultant is $(6, 8)$, of magnitude $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$, directed at $\\tan^{-1}(8/6) \\approx 53.13^{\\circ}$ from the $6$-axis. The registered pair appears one more time — the plane's favourite triangle refusing to leave — and the shortcut generalises: whenever two vectors meet at a right angle, the resultant's magnitude is the root of the sum of the squared magnitudes, and each original vector is a component of the resultant. This is why resolving and adding are inverse trades: resolve a single arrow and you get perpendicular pieces; add perpendicular pieces and you recover the arrow. The practical reward shows up in the exercise set, where several resultants collapse to registered triples — $3$-$4$-$5$, $6$-$8$-$10$, $9$-$12$-$15$ — and can be checked by inspection. When an examination offers a perpendicular pair, expect a clean magnitude; when the pair is not perpendicular, expect the component books to earn their keep instead, as the example below shows. The shortcut also explains a favourite examination trick: a resultant quoted larger than the root-sum-square value for a perpendicular pair is instantly convicted. For the registered pair the value is exact, $10$, so an answer of $11$ or $12$ for the $6$-$8$ pair is not a rounding difference but a booking error worth hunting before time runs out."
    },
    {
      kind: 'para',
      text: "One honest question remains: why not add arrows by pure geometry and skip the components? The parallelogram law does the job in principle — draw both arrows from a common tail, complete the parallelogram, and read the diagonal — but measured diagonals carry drawing error, and a wrong answer in ink looks as confident as a right one. Components convert the geometry into arithmetic that either checks or does not, and the check is free: reconstruct the resultant and compare with any stated magnitude. There is a deeper reward too. Component addition respects the independence of the axes established two paragraphs ago: adding vectors never mixes an $x$-share into a $y$-share, so the two columns of the books stay clean no matter how many arrows pile in. Three vectors, five vectors, a dozen — the rule never grows: pair the shares, add each column, reconstruct once. That scalability is exactly what the next chapter will need, when several forces act on one body along different directions and the net force must be booked the same calm way, column by column. The method also scales downward gracefully: a single vector is its own resultant, and the five-move kit applies to it trivially, which is why the same habits will serve in statics, dynamics and fields without amendment. Learn the moves once, here, on numbers small enough to check by eye."
    },
    {
      kind: 'example',
      title: 'Adding (3, 4) and (1, -2)',
      steps: [
        "Split the books: $R_x = 3 + 1 = 4$ and $R_y = 4 + (-2) = 2$.",
        "Take the magnitude: $|R| = \\sqrt{4^2 + 2^2} = \\sqrt{20} \\approx 4.47$.",
        "Check against Figure F2: the head-to-tail walk and the dashed component legs agree with $(4, 2)$.",
        "So, the resultant is $(4, 2)$ with magnitude about $4.47$ — booked without touching a protractor."
      ],
      answer: "R = (4, 2), |R| = √20 ≈ 4.47"
    },
    {
      kind: 'figure',
      caption: 'Figure F2: head-to-tail walk of (3, 4) then (1, -2) with resultant (4, 2); the diamond panel shows |A + B| = |A - B| = 5 for the perpendicular 3 and 4 pair.',
      svg: pf3FSvg(640, 400, 'Head-to-tail addition of (3, 4) plus (1, -2) giving resultant (4, 2), beside the 3 and 4 diamond whose diagonals both measure 5', [
        pf3FTxt(160, 26, 'Head-to-tail addition', 14, cF.tealInk),
        pf3FTxt(160, 46, '(3, 4) + (1, -2) = (4, 2)', 12, cF.ink),
        pf3FTxt(500, 26, 'The 3 and 4 diamond', 14, cF.tealInk),
        pf3FTxt(500, 46, 'perpendicular 3 and 4: diagonals 5', 12, cF.ink),
        pf3FCircle(80, 310, 3, cF.ink),
        pf3FArrow(80, 310, 158, 206, cF.teal, 2.5),
        pf3FArrow(158, 206, 184, 258, cF.orange, 2.5),
        pf3FArrow(80, 310, 184, 258, cF.green, 3.5),
        pf3FLine(80, 310, 184, 310, cF.ink, 1.5, '5 4'),
        pf3FLine(184, 310, 184, 258, cF.ink, 1.5, '5 4'),
        pf3FTxt(92, 236, 'A = (3, 4)', 12, cF.tealInk),
        pf3FTxt(196, 230, 'B = (1, -2)', 12, cF.orange, 'start'),
        pf3FTxt(196, 256, 'R = (4, 2)', 12, cF.green, 'start'),
        pf3FTxt(132, 328, 'x: +4', 11, cF.ink),
        pf3FTxt(196, 290, 'y: +2', 11, cF.ink, 'start'),
        pf3FCircle(380, 310, 3, cF.ink),
        pf3FArrow(380, 310, 458, 310, cF.teal, 2.5),
        pf3FArrow(380, 310, 380, 206, cF.orange, 2.5),
        pf3FLine(458, 310, 458, 206, cF.orange, 1.5, '5 4'),
        pf3FLine(380, 206, 458, 206, cF.teal, 1.5, '5 4'),
        pf3FArrow(380, 310, 458, 206, cF.green, 3.5),
        pf3FArrow(458, 310, 380, 206, cF.red, 3.5),
        pf3FTxt(366, 326, 'O', 12, cF.ink),
        pf3FTxt(419, 330, 'A = (3, 0)', 12, cF.tealInk),
        pf3FTxt(342, 258, 'B = (0, 4)', 12, cF.orange),
        pf3FTxt(470, 196, '|A + B| = 5', 12, cF.green, 'start'),
        pf3FTxt(470, 322, '|A - B| = 5', 12, cF.red, 'start')
      ])
    },
    { kind: 'heading', text: 'Subtraction' },
    {
      kind: 'para',
      text: "Subtraction is addition wearing a disguise, and the disguise comes off with one move: reverse the second arrow and add. Reversing an arrow negates both shares, so the component recipe falls out immediately — $A - B$ books $A_x - B_x$ and $A_y - B_y$, column by column. Try the perpendicular pair $A = (5, 0)$ and $B = (0, 5)$: the difference is $(5 - 0,\\ 0 - 5) = (5, -5)$, of magnitude $\\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2} \\approx 7.07$, directed exactly $45^{\\circ}$ below the $+x$ axis because the shares are equal and opposite in sign. Notice the surprise hiding in the arithmetic: subtracting a $5$-long vector from a $5$-long vector produced a $7.07$-long one, longer than either parent. Length is not conserved by vector subtraction, because the reversed arrow can point partly along the first one's direction and reinforce it. Geometrically, $A - B$ drawn from a common tail is the arrow from $B$'s tip to $A$'s tip — the 'how do I get from $B$ to $A$' vector — which is why differences measure separations, the reading that later chapters will request constantly. Notice also what the common tail guarantees: when both arrows start from the same point, the difference arrow completes a triangle with them, and a claimed difference longer than the sum of the parents' magnitudes is impossible by the triangle inequality. The check costs one glance at the drawing."
    },
    {
      kind: 'para',
      text: "The perpendicular $3$ and $4$ pair guards one more classic. With $A = (3, 0)$ and $B = (0, 4)$: the sum is $(3, 4)$ and the difference is $(3, -4)$, both of magnitude $\\sqrt{9 + 16} = 5$. Draw the rectangle with sides $A$ and $B$ — Figure F2's right panel — and the two answers are its two diagonals, crossing at the centre, each measuring $5$: the diamond property of this particular pair. The right panel labels both diagonals and keeps every label clear of every arrow, so read the geometry straight off the drawing. Two separate facts live in the example and must not be merged: the equality of the two diagonals happens because the pair is perpendicular, and the shared value $5$ happens because the sides are $3$ and $4$. Change the sides to $6$ and $8$ and the diagonals still agree, but at $10$; tilt one arrow off the perpendicular and even the agreement fails. The warning callout below pins the distinction with numbers, because this is the single most mis-generalised result in the chapter. A one-line proof of the equality fits here: the expansions of $|A+B|^2$ and $|A-B|^2$ carry the same squared magnitudes and differ only by a cross term, and that cross term vanishes exactly when the pair is perpendicular. The algebra is one line, the picture is the diamond, and the discipline is refusing to quote the value $5$ for other pairs."
    },
    {
      kind: 'derivation',
      title: 'Subtraction is addition of the reversed arrow',
      statement: "Let $\\vec{A}$ and $\\vec{B}$ be plane vectors with shares $(A_x, A_y)$ and $(B_x, B_y)$. Reversing $\\vec{B}$ negates both of its shares, and the addition rule of the previous section does the rest.",
      steps: [
        {
          label: 'Reverse the second arrow',
          formula: '\\vec{B} \\rightarrow -\\vec{B} = (-B_x,\\ -B_y)',
          explanation: 'Negation flips the arrowhead without stretching: same magnitude, direction rotated by 180 degrees, both shares sign-flipped.'
        },
        {
          label: 'Add head-to-tail by columns',
          formula: '\\vec{A} + (-\\vec{B}) = (A_x - B_x,\\ A_y - B_y)',
          explanation: 'The addition books each axis separately, and adding a negated share is exactly subtracting the original share.'
        },
        {
          label: 'Reconstruct and check',
          formula: '\\left|\\vec{A} - \\vec{B}\\right| = \\sqrt{(A_x - B_x)^{2} + (A_y - B_y)^{2}}',
          explanation: 'The reversed construction ends with the usual Pythagorean rebuild, so the difference is audited like any other vector.'
        }
      ],
      result: "$\\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B}) = (A_x - B_x,\\ A_y - B_y)$; for $A = (5, 0)$ and $B = (0, 5)$ this gives $(5, -5)$ with magnitude $5\\sqrt{2} \\approx 7.07$."
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The diamond is special, not general',
      text: "For the perpendicular $3$-$4$ pair, $|A+B| = |A-B| = 5$: both diagonals of the rectangle measure $5$. Do not carry the value to other pairs. For $(3, 4)$ and $(1, -2)$ the sum has magnitude $4.47$ while the difference $(2, 6)$ has magnitude $\\sqrt{40} \\approx 6.32$ — plus and minus disagree. The diagonals agree exactly when the pair is perpendicular; the value $5$ belongs to $3$ and $4$ alone."
    },
    { kind: 'heading', text: 'Unit Vectors' },
    {
      kind: 'para',
      text: "A unit vector is an arrow stripped to pure direction: magnitude exactly $1$, all the information in the angle, none in the length. The plane needs only two of them as its alphabet — $\\hat{i}$ along the $+x$ axis and $\\hat{j}$ along the $+y$ axis — and then every vector becomes a recipe: $\\vec{v} = v_x \\hat{i} + v_y \\hat{j}$, so much of the $x$-alphabet plus so much of the $y$-alphabet. The registered vector reads $\\vec{v} = 8\\hat{i} + 6\\hat{j}$, and the pair of numbers and the recipe are the same statement in two outfits. To manufacture a unit vector from any arrow, divide both shares by the magnitude: the unit of $(3, 4)$ is $(3/5,\\ 4/5) = (0.6, 0.8)$, and a quick Pythagoras confirms $\\sqrt{0.36 + 0.64} = 1$, magnitude exactly one as promised. The twin $(6, -8)$ of magnitude $10$ yields $(0.6, -0.8)$ — the same $x$-share with a mirrored $y$-share — and the pair displays the pattern: unit vectors carry direction, so arrows of magnitude $5$ and $10$ can share a direction while differing only in their stretched copies of the same unit. The alphabet view also explains the habit of writing vectors as ordered pairs: the pair $(8, 6)$, the recipe $8\\hat{i} + 6\\hat{j}$, and the arrow drawn at $36.87^{\\circ}$ are one object in three notations, and fluency means translating among them without hesitation. Examiners pose in one notation and expect answers in another, so the translation is the real skill."
    },
    {
      kind: 'para',
      text: "The practical power of unit vectors is direction without baggage. Suppose a force of magnitude $20\\ \\text{N}$ must point along the $(3, 4)$ direction: multiply the unit by the magnitude, $20 \\times (0.6, 0.8) = (12, 16)$, and the books are open in one line, no trigonometry consulted. The same move reverses cleanly: any vector divided by its own magnitude is its direction carrier, which is why unit vectors appear whenever a problem says 'along the direction of' some other arrow. They also make the algebra of the lesson uniform: addition, subtraction and scaling become operations on lists of numbers multiplied by the two alphabet letters, and the geometry is recovered by a single reconstruction at the end. Keep one caution: the division must hit both shares, not one. Halving only the $x$-share of $(3, 4)$ produces $(1.5, 4)$, an arrow of magnitude about $4.27$ pointing in a new direction — neither a unit vector nor parallel to the original. Both shares scale together, or the arrow changes; that single rule guards every normalisation you will ever perform. The caution has a positive twin: because both shares divide by the same magnitude, a unit vector keeps every angle the original arrow had, and two parallel arrows of different lengths produce the same unit. That is the whole point — the unit is the arrow's fingerprint of direction, identical for all its stretched copies."
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'component',
          def: 'One of the two signed shares of a vector along the chosen axes: $v_x$ takes the cosine share and $v_y$ the sine share of the magnitude, each booked with its quadrant sign.'
        },
        {
          term: 'resolution',
          def: "The melting move: dropping perpendiculars from an arrow's tip to the axes to obtain its component pair, undone cleanly by reconstruction with $\\sqrt{v_x^2 + v_y^2}$."
        },
        {
          term: 'resultant',
          def: "The single arrow that replaces a chain of added vectors: booked by summing shares column-wise and rebuilt by reconstruction; drawn head-to-tail it runs from the first tail to the last tip."
        },
        {
          term: 'unit vector',
          def: 'An arrow of magnitude exactly $1$ carrying pure direction, made by dividing both shares by the magnitude: $(3, 4)$ yields $(0.6, 0.8)$; the axis carriers are written $\\hat{i}$ and $\\hat{j}$.'
        },
        {
          term: 'head-to-tail',
          def: "The scale construction for addition: slide each next arrow's tail onto the previous tip, unchanged, and the resultant runs from the first tail to the last tip; the order never matters."
        }
      ]
    },
    {
      kind: 'example',
      title: 'Unit vectors of (3, 4) and (6, -8)',
      steps: [
        "Split: magnitude first, $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.",
        "Take the shares divided: $\\hat{v} = (3/5,\\ 4/5) = (0.6, 0.8)$.",
        "Check: $\\sqrt{0.6^2 + 0.8^2} = \\sqrt{1} = 1$ — a genuine unit vector.",
        "Now, the twin $(6, -8)$: magnitude $10$, so $\\hat{w} = (0.6, -0.8)$, the mirrored direction carrier."
      ],
      answer: "(0.6, 0.8) and (0.6, -0.8), each of magnitude 1"
    },
    { kind: 'heading', text: 'The Independence Bridge' },
    {
      kind: 'para',
      text: "Here is the closing idea, the one the whole kit was assembled to deliver: motion in a plane is two independent straight-line motions wearing one clock. The $x$-motion never knows about the $y$-motion. Slide a puck along a frictionless table eastward while a string tugs it steadily northward: the eastward books — position, velocity, acceleration along $x$ — never consult the string, because the tug has no $x$-share; the northward books never consult the initial push, because the push has no $y$-share. Each axis runs its own one-dimensional story with the exact tools of Lessons 3.1 through 3.5, and the two stories share only the time. This is the independence of perpendicular directions, and it is not an approximation or a trick; it is a theorem of the component arithmetic, resting on the fact that perpendicular shares never mix. The zero-dot test of the components section was the theorem in miniature: perpendicularity is precisely the condition that keeps the two columns of the books separate, and the plane is nothing but two perpendicular lines holding hands. The bridge also explains why the chapter's earlier tools were built so carefully: each axis story will need a signed displacement, a signed velocity, a signed acceleration, all carried exactly as Lessons 3.1 through 3.5 taught, with the only new request being that two such ledgers run in parallel instead of one. Nothing deeper is asked."
    },
    {
      kind: 'para',
      text: "The working method follows in three calm moves, and every hard-looking planar problem in the exercises below surrenders to it. First, resolve: melt every given arrow into its component pair, signs booked by quadrant. Second, run each axis separately with one-dimensional reasoning — the two axis stories do not consult each other. Third, recombine: reconstruct the requested resultant from its rebuilt shares, magnitude and angle, and check the reconstruction against the given data. One hard diagonal problem has become two easy straight-line problems plus one Pythagorean audit, and that trade is the best bargain in elementary mechanics. The gate it opens stands at the edge of the chapter: projectile motion, later in the shelf, is nothing but this method applied to a body whose $x$-story is uniform and whose $y$-story carries gravity — two apparently tangled behaviours untangled by one bookkeeping habit. Chapter 4 will make the same demand of forces, and the calm column-by-column response you rehearsed here is precisely what will be graded there. Practise the three moves until they feel like one gesture, because the plane will not wait: the exercises below run the full cycle from resolution to recombination, and every one of them closes with a reconstruction check. A student who owns that cycle owns planar kinematics before the chapter formally opens its gate."
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'One hard problem, two easy ones',
      text: "Examination questions set in the plane are one-dimensional questions in a trench coat. Resolve every arrow, run the two axis stories separately with the tools of Lessons 3.1-3.5, then reconstruct the answer from its shares. State the reconstruction check explicitly: examiners read that check line as evidence that the method, not luck, produced the answer."
    },
    {
      kind: 'quiz',
      items: [
        {
          q: "A force of $100\\ \\text{N}$ points $30^{\\circ}$ above the positive $x$-axis. Its $x$-component is:",
          options: [
            "$50\\ \\text{N}$, the sine share",
            "$100\\ \\text{N}$, components never shorten an arrow",
            "$86.6\\ \\text{N}$, the cosine share $100 \\cos 30^{\\circ}$",
            "$57.7\\ \\text{N}$, half of the magnitude"
          ],
          answer: 2,
          explain: "The $x$-share takes the cosine: $100 \\cos 30^{\\circ} = 86.6\\ \\text{N}$, exactly Figure F1's dashed leg. The sine share $50\\ \\text{N}$ belongs to the $y$-axis, a component is always shorter than the vector itself, and no rule halves a magnitude."
        },
        {
          q: "The resultant of $(3, 4)$ and $(1, -2)$ is $(4, 2)$. Its magnitude is:",
          options: [
            "$6$, the sum of all four shares",
            "$2$, since the $y$-shares nearly cancel",
            "$\\sqrt{20}$, which is about $5$",
            "$\\sqrt{20} \\approx 4.47$, by reconstruction"
          ],
          answer: 3,
          explain: "Reconstruction gives $|R| = \\sqrt{4^2 + 2^2} = \\sqrt{20} \\approx 4.47$. Shares are never added across axes, the $y$-book keeps $4 + (-2) = 2$ rather than a cancellation, and $\\sqrt{20}$ is about $4.47$, not $5$."
        },
        {
          q: "The unit vector in the direction of $(3, 4)$ is:",
          options: [
            "$(0.6, 0.8)$, both shares divided by $5$",
            "$(3, 4)$, which already has unit length",
            "$(0.8, 0.6)$, the two shares swapped",
            "$(1, 1)$, one unit along each axis"
          ],
          answer: 0,
          explain: "Divide both shares by the magnitude $5$: $(3/5, 4/5) = (0.6, 0.8)$, and $\\sqrt{0.36 + 0.64} = 1$ verifies the unit. The original has magnitude $5$, swapping shares rotates the direction toward the $53^{\\circ}$ twin, and $(1, 1)$ has magnitude $\\sqrt{2}$."
        },
        {
          q: "With $A = (5, 0)$ and $B = (0, 5)$, the difference $A - B$ is:",
          options: [
            "$(0, 0)$, the arrows annihilate",
            "$(5, -5)$, magnitude $5\\sqrt{2} \\approx 7.07$",
            "$(5, 5)$, magnitude $5\\sqrt{2} \\approx 7.07$",
            "$(10, 5)$, all shares added"
          ],
          answer: 1,
          explain: "Subtraction books each axis separately: $(5 - 0,\\ 0 - 5) = (5, -5)$, of magnitude $\\sqrt{50} = 5\\sqrt{2} \\approx 7.07$, directed $45^{\\circ}$ below the $+x$ axis. The minus sign flips only the subtracted vector's shares, and subtraction can lengthen rather than annihilate."
        },
        {
          q: "For the perpendicular pair $A = (3, 0)$ and $B = (0, 4)$:",
          options: [
            "$|A+B| = |A-B| = 5$: the rectangle's two diagonals both measure $5$",
            "$|A+B| = 7$ and $|A-B| = 1$: plus and minus disagree",
            "$|A+B| = |A-B| = 7$: any pair of $3$ and $4$ behaves so",
            "the equality holds for every two vectors, perpendicular or not"
          ],
          answer: 0,
          explain: "The sum is $(3, 4)$ and the difference is $(3, -4)$, both of magnitude $\\sqrt{9 + 16} = 5$: the diamond property. The $7$ and $1$ figures book the shares wrongly, and the equality is guaranteed only for perpendicular pairs — for $(3, 4)$ and $(1, -2)$ the sum and difference measure $4.47$ and $6.32$."
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Vector kit drills: twelve worked problems',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: "A vector has magnitude $10$ and points $37^{\\circ}$ above the positive $x$-axis. Write it as a component pair.",
              solution: [
                "Split the magnitude along the registered shares: at $37^{\\circ}$ the cosine is $0.8$ and the sine $0.6$.",
                "Take $v_x = 10 \\cos 37^{\\circ} = 10 \\times 0.8 = 8$.",
                "Take $v_y = 10 \\sin 37^{\\circ} = 10 \\times 0.6 = 6$.",
                "Check by reconstruction: $\\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$.",
                "So, the vector is $(8, 6)$, the registered carrier."
              ],
              answer: "(8, 6), magnitude 10 at 36.87 deg (the 37 deg register)"
            },
            {
              q: "A vector of magnitude $10$ points $53^{\\circ}$ above the positive $x$-axis. Find its components.",
              solution: [
                "Split: the $53^{\\circ}$ twin swaps the registered shares, cosine $0.6$ and sine $0.8$.",
                "Take $v_x = 10 \\times 0.6 = 6$ and $v_y = 10 \\times 0.8 = 8$.",
                "Check: $\\sqrt{6^2 + 8^2} = 10$ and $\\tan^{-1}(8/6) \\approx 53.13^{\\circ}$.",
                "So, the components are $(6, 8)$."
              ],
              answer: "(6, 8), magnitude 10 at 53.13 deg"
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: "Resolve a push of $50\\ \\text{N}$ directed $37^{\\circ}$ above the $x$-axis into components.",
              solution: [
                "Split the arrow into its dashed legs: $x$ carries the cosine share, $y$ the sine share.",
                "Take $F_x = 50 \\cos 37^{\\circ} = 50 \\times 0.8 = 40\\ \\text{N}$.",
                "Take $F_y = 50 \\sin 37^{\\circ} = 50 \\times 0.6 = 30\\ \\text{N}$.",
                "Check: $\\sqrt{40^2 + 30^2} = 50$, the rectangle closes.",
                "So, the push is $(40, 30)$ in newtons; the diagram shows both dashed legs."
              ],
              answer: "Fx = 40 N and Fy = 30 N",
              figures: [
                {
                  caption: 'Solution diagram: the 50 N arrow at 37 deg with dashed legs Fx = 40 N and Fy = 30 N.',
                  svg: pf3FSvg(300, 190, 'Resolution of a 50 newton force at 37 degrees into 40 newton and 30 newton components', [
                    pf3FArrow(40, 150, 160, 60, cF.orange, 3),
                    pf3FLine(40, 150, 160, 150, cF.teal, 2, '6 4'),
                    pf3FLine(160, 150, 160, 60, cF.amber, 2, '6 4'),
                    `<path d="M 58 150 A 18 18 0 0 0 54.4 139.2" fill="none" stroke="${cF.ink}" stroke-width="1.5"/>`,
                    pf3FTxt(87, 86, 'F = 50 N', 12, cF.ink),
                    pf3FTxt(120, 170, 'Fx = 40 N', 12, cF.tealInk),
                    pf3FTxt(152, 130, 'Fy = 30 N', 12, cF.amber, 'end'),
                    pf3FTxt(46, 168, '37 deg', 11, cF.ink, 'start')
                  ])
                }
              ]
            },
            {
              q: "A velocity has components $(9, 12)$ in metres per second. Reconstruct its magnitude and direction.",
              solution: [
                "Split: magnitude first, $\\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15$.",
                "Take the angle: $\\tan^{-1}(12/9) = \\tan^{-1}(4/3) \\approx 53.13^{\\circ}$.",
                "Check the register: $(9, 12)$ is the $3$-$4$-$5$ triple scaled by $3$, so $15$ at $53.13^{\\circ}$.",
                "So, the velocity is $15\\ \\text{m/s}$ at $53.13^{\\circ}$ above the $+x$ axis."
              ],
              answer: "15 m/s at 53.13 deg above the +x axis"
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: "A rover rolls $3\\ \\text{m}$ east, then $4\\ \\text{m}$ north. Find its resultant displacement.",
              solution: [
                "Split the legs: the first is $(3, 0)$ and the second is $(0, 4)$.",
                "Now, add by components: $R = (3 + 0,\\ 0 + 4) = (3, 4)$.",
                "Take the magnitude: $\\sqrt{3^2 + 4^2} = 5\\ \\text{m}$, the registered pair.",
                "Check the direction: $\\tan^{-1}(4/3) \\approx 53.13^{\\circ}$ north of east.",
                "So, the rover ends $5\\ \\text{m}$ from its start; the diagram walks the legs head-to-tail."
              ],
              answer: "5 m at 53.13 deg north of east (displacement (3, 4))",
              figures: [
                {
                  caption: 'Solution diagram: 3 m east then 4 m north walked head-to-tail; the resultant runs 5 m at 53.13 deg.',
                  svg: pf3FSvg(320, 220, 'Head-to-tail walk of 3 metres east then 4 metres north giving a 5 metre resultant', [
                    pf3FCircle(50, 170, 3, cF.ink),
                    pf3FArrow(50, 170, 110, 170, cF.teal, 2.5),
                    pf3FArrow(110, 170, 110, 90, cF.orange, 2.5),
                    pf3FArrow(50, 170, 110, 90, cF.green, 3.5),
                    pf3FTxt(80, 188, '3 m east', 12, cF.tealInk),
                    pf3FTxt(120, 130, '4 m north', 12, cF.amber, 'start'),
                    pf3FTxt(120, 92, 'R = (3, 4)', 12, cF.green, 'start'),
                    pf3FTxt(96, 156, '53.13 deg', 11, cF.ink, 'start')
                  ])
                }
              ]
            },
            {
              q: "Two forces act on a stud: $6\\ \\text{N}$ along the $+x$ axis and $8\\ \\text{N}$ along the $+y$ axis. Find the resultant force.",
              solution: [
                "Split: the pair is already resolved, $(6, 0)$ and $(0, 8)$.",
                "Now, add: $R = (6 + 0,\\ 0 + 8) = (6, 8)$.",
                "Take $|R| = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\ \\text{N}$.",
                "Check the angle from the $6$-axis: $\\tan^{-1}(8/6) \\approx 53.13^{\\circ}$.",
                "So, the resultant is $10\\ \\text{N}$ at $53.13^{\\circ}$ from the $6\\ \\text{N}$ direction."
              ],
              answer: "10 N at 53.13 deg from the +x (6 N) direction"
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: "With $A = (5, 0)$ and $B = (0, 5)$, compute $A - B$ and its magnitude.",
              solution: [
                "Split: subtraction books each axis separately, $(5 - 0,\\ 0 - 5)$.",
                "Take $A - B = (5, -5)$.",
                "Now, $|A - B| = \\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2} \\approx 7.07$.",
                "Check the direction: $\\tan^{-1}(-5/5) = -45^{\\circ}$, exactly $45^{\\circ}$ below the $+x$ axis.",
                "So, $A - B = (5, -5)$ with magnitude about $7.07$."
              ],
              answer: "A - B = (5, -5), magnitude 5√2 ≈ 7.07"
            },
            {
              q: "For $A = (3, 0)$ and $B = (0, 4)$, compute $A + B$ and $A - B$ with their magnitudes. What do you notice?",
              solution: [
                "Split the sum: $(3 + 0,\\ 0 + 4) = (3, 4)$, magnitude $\\sqrt{9 + 16} = 5$.",
                "Take the difference: $(3 - 0,\\ 0 - 4) = (3, -4)$, magnitude $\\sqrt{9 + 16} = 5$.",
                "Check: both diagonals of the $3$-by-$4$ rectangle measure $5$ — the diamond property.",
                "So, $|A+B| = |A-B| = 5$: the pair is perpendicular, so plus and minus agree."
              ],
              answer: "|A + B| = |A - B| = 5 (the perpendicular diamond property)"
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: "Find the unit vector of $(6, -8)$ and verify its magnitude.",
              solution: [
                "Split: magnitude first, $\\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10$.",
                "Take $\\hat{w} = (6/10,\\ -8/10) = (0.6, -0.8)$.",
                "Check: $\\sqrt{0.6^2 + 0.8^2} = \\sqrt{0.36 + 0.64} = 1$.",
                "So, the unit vector is $(0.6, -0.8)$, the direction carrier of $(6, -8)$."
              ],
              answer: "(0.6, -0.8), magnitude 1"
            },
            {
              q: "Show that $(3, 4)$ and $(-4, 3)$ are perpendicular using the zero-dot test, then find the unit vector of $(-4, 3)$.",
              solution: [
                "Split: multiply matching components and add: $3 \\times (-4) + 4 \\times 3 = -12 + 12 = 0$.",
                "Take the zero as the verdict: the paired-product test of this lesson says perpendicular.",
                "Now, the magnitude: $\\sqrt{(-4)^2 + 3^2} = \\sqrt{25} = 5$.",
                "Check the unit vector: $(-4/5,\\ 3/5) = (-0.8, 0.6)$.",
                "So, the pair is perpendicular and $(-4, 3)$ carries direction $(-0.8, 0.6)$."
              ],
              answer: "zero dot product: perpendicular; unit vector (-0.8, 0.6)"
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: "A field walker goes $8\\ \\text{m}$ east, then $6\\ \\text{m}$ north. Express the displacement as a component pair, find its magnitude and angle, and write its unit vector.",
              solution: [
                "Split the legs: $(8, 0)$ then $(0, 6)$.",
                "Now, add: $R = (8, 6)$.",
                "Take $|R| = \\sqrt{64 + 36} = 10\\ \\text{m}$, at $\\tan^{-1}(6/8) \\approx 36.87^{\\circ}$.",
                "Check the unit vector: $(8/10,\\ 6/10) = (0.8, 0.6)$, magnitude $1$.",
                "So, the displacement is $(8, 6)$: $10\\ \\text{m}$ at $36.87^{\\circ}$, direction $(0.8, 0.6)$."
              ],
              answer: "(8, 6): 10 m at 36.87 deg, unit vector (0.8, 0.6)"
            },
            {
              q: "Let $\\vec{v}$ have magnitude $10$ at $37^{\\circ}$ — the $(8, 6)$ vector — and let $\\vec{w} = (1, -2)$. Compute $\\vec{v} + \\vec{w}$ and $\\vec{v} - \\vec{w}$ with magnitudes.",
              solution: [
                "Split $\\vec{v}$ by the register: $\\vec{v} = (8, 6)$; keep $\\vec{w} = (1, -2)$ as given.",
                "Take the sum: $(8 + 1,\\ 6 - 2) = (9, 4)$, magnitude $\\sqrt{81 + 16} = \\sqrt{97} \\approx 9.85$.",
                "Take the difference: $(8 - 1,\\ 6 + 2) = (7, 8)$, magnitude $\\sqrt{49 + 64} = \\sqrt{113} \\approx 10.63$.",
                "Check: plus and minus disagree because the pair is not perpendicular — no diamond here.",
                "So, $\\vec{v} + \\vec{w}$ is about $9.85$ long and $\\vec{v} - \\vec{w}$ about $10.63$."
              ],
              answer: "v + w = (9, 4), about 9.85; v - w = (7, 8), about 10.63"
            }
          ]
        }
      ]
    }
  ]
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'motion-in-one-dimension',
  title: 'Motion in One Dimension',
  summary:
    'Distance against displacement, speed against velocity, uniform and non-uniform motion read off graphs; average and instantaneous values; and the three equations of uniformly accelerated motion derived graphically and used on the classic trains-and-braking register.',
  status: 'complete',
  lessons: [lessonPf301, lessonPf302, lessonPf303, lessonPf304, lessonPf305, lessonPf306],
}
