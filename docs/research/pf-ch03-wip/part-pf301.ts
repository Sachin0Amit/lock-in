import type { Lesson } from '../../../src/data/library/types'

const cA = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
