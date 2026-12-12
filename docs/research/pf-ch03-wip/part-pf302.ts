import type { Lesson } from '../../../src/data/library/types'

const cB = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
      answer: "a ≈ 6.17 m/s², a gain of about 6.17 m/s of velocity every second"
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
              answer: "a = -4 m/s², a deceleration of 4 m/s²"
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
              answer: "v(t) = 10t - 2, v(3) = 28 m/s, a = 10 m/s² uniform"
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
              answer: "a(t) = 6t - 12; a(1) = -6 m/s², a(3) = +6 m/s², sign flip at t = 2 s"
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
