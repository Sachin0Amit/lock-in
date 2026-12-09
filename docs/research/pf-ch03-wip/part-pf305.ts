import type { Lesson } from '../../../src/data/library/types'
// seat 305 (task 1-e2) — lesson 3.5 Classic One-Dimensional Problems — staged build

const cE = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
      caption: 'The chase map: the thief holds a steady 20 m/s while the police arrow ladder lengthens at a = 2 m/s² to the catch at 400 m and t = 20 s; the inset replays the trains closing an 800 m gap at 40 m/s in 20 s.',
      svg: pf3ESvg(640, 380, 'Chase map: police accelerating from rest at 2 m/s² catch a thief holding 20 m/s at t = 20 s and 400 m, with a trains-approach inset', [
        pf3ETxt(320, 26, 'The chase map', 15, cE.tealInk),
        pf3ETxt(96, 58, 'Thief: steady 20 m/s', 12, cE.red, 'start'),
        pf3ETxt(542, 58, 'Catch: t = 20 s', 12, cE.red, 'end'),
        pf3ETxt(542, 74, '400 m out, at 40 m/s', 12, cE.ink, 'end'),
        pf3ELine(550, 64, 550, 176, cE.red, 1.5, '4 4'),
        pf3EArrow(90, 84, 550, 84, cE.red, 3),
        pf3ETxt(96, 112, 'Police: rest, a = 2 m/s²', 12, cE.green, 'start'),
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
      title: 'Police at a = 2 m/s² net a thief doing 20 m/s',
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
        pf3ETxt(320, 386, 'Dropped ball fell 25.3125 m; thrown ball rose 19.6875 m; g = 10 m/s²', 12, cE.ink)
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
                  svg: pf3ESvg(420, 190, 'Mini chase map: police from rest at 3 m/s² catch a thief at 15 m/s at t = 10 s and 150 m', [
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
