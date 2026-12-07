import type { Lesson } from '../../../src/data/library/types'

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
      caption: 'The area machine at honest scale: for u = 5 m/s, a = 2 m/s² and t = 3 s the trapezoid under the v-t line splits into the rectangle ut = 15 m and the triangle at2/2 = 9 m, totalling s = 24 m.',
      svg: pf3DSvg(640, 380, 'Area machine: velocity-time graph from u = 5 m/s climbing at a = 2 m/s² for 3 s; rectangle 15 m plus triangle 9 m equals displacement 24 m', [
        pf3DTxt(320, 28, 'The Area Machine', 16, cD.tealInk),
        pf3DTxt(320, 46, 'u = 5 m/s, a = 2 m/s², t = 3 s: the v-t area is the displacement s', 10, cD.mid),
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
        pf3DTxt(320, 368, 'the roof climbs at a = 2 m/s²: its slope IS the acceleration', 10, cD.mid)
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
      caption: 'The braking register at a = -5 m/s²: the left panel shades the 62.5 m braking area under the line from 25 m/s to rest in 5 s; the right panel ladders the braking distances 62.5, 122.5 and 250 m for entry speeds 25, 35 and 50 m/s — double the speed, four times the stop.',
      svg: pf3DSvg(640, 380, 'Braking register: velocity-time line braking from 25 m/s to rest in 5 s covering 62.5 m, and braking-distance bars 62.5, 122.5 and 250 m for entry speeds 25, 35 and 50 m/s', [
        pf3DTxt(320, 28, 'The Braking Register', 16, cD.tealInk),
        pf3DTxt(320, 46, 'same brakes, same a = -5 m/s²: only the entry speed changes', 10, cD.mid),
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
        pf3DTxt(180, 366, 'deceleration a = -5 m/s²: the line falls 25 m/s in 5 s', 10, cD.mid),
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
                  svg: pf3DSvg(520, 220, 'Mini area machine: from 4 m/s at 1.5 m/s² for 4 s; rectangle 16 m plus triangle 12 m gives displacement 28 m', [
                    pf3DTxt(260, 24, 'The area machine, again', 12, cD.tealInk),
                    pf3DTxt(260, 42, 'u = 4 m/s, a = 1.5 m/s², t = 4 s: s = 16 + 12 = 28 m', 10, cD.mid),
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
                  caption: "The braking ladder at a = -5 m/s²: braking from 20 m/s covers 40 m while braking from 40 m/s covers 160 m, four times as far at twice the speed.",
                  svg: pf3DSvg(520, 224, 'Mini braking ladder: 40 m from 20 m/s versus 160 m from 40 m/s at the same a = -5 m/s², the four-times law', [
                    pf3DTxt(170, 22, 'The 4x ladder at a = -5 m/s²', 12, cD.tealInk),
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
