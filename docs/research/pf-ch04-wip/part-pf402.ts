import type { Lesson } from '../../../src/data/library/types'

const cH = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fH = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf4HSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4HTxt = (x: number, y: number, s: string, size = 13, color = cH.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fH}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4HLine = (x1: number, y1: number, x2: number, y2: number, color = cH.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4HBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4HCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4HArrow = (x1: number, y1: number, x2: number, y2: number, color = cH.ink, w = 2.5): string =>
  pf4HLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf402: Lesson = {
  id: 'pf-f-ma-and-action-reaction',
  number: '4.2',
  title: 'F = ma and Action-Reaction',
  concepts: ["Newton's second law", 'linear momentum', "Newton's third law", 'impulse', 'conservation of momentum', 'recoil', 'rocket thrust'],
  objectives: [
    "Compute momentum as a vector, p = mv in kg m/s, and explain why a 4 kg ball rolling at 2.5 m/s and a 0.5 kg ball flying at 20 m/s both carry 10 kg m/s",
    "Derive F = ma from Newton's momentum-rate statement F = dp/dt, define the newton as 1 kg m/s², and verify the law on a 2.5 kg trolley under 12 N (a = 4.8 m/s²)",
    "Apply the impulse-momentum theorem to read force-time areas, from the 40 N, 0.5 s triangle (J = 10 N s) to the 1200 kg crash (F_avg = 144,000 N) and the caught ball (500 N)",
    "Identify action-reaction pairs acting on different bodies, and compute recoil speeds: the 4 kg rifle (1 m/s), the 80 kg astronaut (0.15 m/s) and the 120 kg boat (1.5 m/s)",
    "Use conservation of momentum on the marble hover (v = 5 m/s) and rocket thrust (5,000 N), and explain why a constant-thrust rocket accelerates harder as it lightens",
  ],
  prerequisites: ['pf-inertia-and-the-first-law'],
  sources: ['cengage-p1-newton-nofriction', 'ncert-class9-force-laws'],
  blocks: [
    { kind: 'heading', text: 'From Whether to How Much' },
    { kind: 'para', text: "Lesson 4.1, Inertia and the First Law, settled a question of principle: a body keeps its velocity until a net force acts on it, and the moment the net force drops to zero the ledger of its motion stops changing. But the first law is silent on the exchange rate. It tells you THAT a force changes motion, never HOW MUCH change a given force buys — whether a push of twelve newtons is a nudge or a slam depends entirely on what is being pushed. This lesson prices the exchange. Newton's second law is the rate card of motion: it converts force into motion-change through one clean proportionality, and nearly everything else in mechanics is bookkeeping laid on top of it." },
    { kind: 'para', text: "The route runs through an old idea first. Newton did not write F = ma; he stated the law in terms of the quantity of motion — what we now call momentum — and the school form falls out of his statement the moment the mass holds still. So we build momentum first, derive the second law honestly from it, and then spend the law where it shines: on impulses and collisions, where forces are huge and brutally brief; on the third law's pairs, where momentum bookkeeping explains everything from a rifle's kick to a swimmer's stroke; and finally on rockets, which push on nothing but their own exhaust and fly anyway. One convention rides through the whole chapter: g = 10 m/s², the school value, chosen so that every falling-body number in these pages lands round." },

    { kind: 'heading', text: 'Momentum: the Quantity of Motion' },
    { kind: 'para', text: "Momentum is mass in motion, booked as a single number: multiply the mass by the velocity and you have the quantity of motion the body carries. A 4 kg bowling ball rolling at 2.5 m/s carries $p = mv = 4 \\times 2.5 = 10$ kg m/s; a 0.5 kg cricket ball flung at 20 m/s carries $0.5 \\times 20 = 10$ kg m/s as well. The units are honest arithmetic — kilograms times metres per second — and the number is a vector: momentum points wherever the velocity points, so a body reversing its direction reverses its momentum's sign even at the same speed. That sign discipline is going to do real work when we meet collisions." },
    { kind: 'callout', tone: 'definition', title: 'Linear momentum', text: "The linear momentum of a body is the product of its mass and its velocity: $\\vec{p} = m\\vec{v}$. It is a vector pointing along the velocity, measured in kg m/s. Double the mass at the same speed and you double the momentum; double the speed at the same mass and you double it too — momentum is indifferent to which half of the product grew." },
    { kind: 'equation', latex: '\\vec{p} = m\\vec{v}', note: 'Momentum: mass times velocity, a vector in kg m/s. The arrow matters — momentum carries the direction of travel.' },
    { kind: 'para', text: "Why introduce momentum before the law that uses it? Because the second law is genuinely a statement about momentum, not about acceleration — acceleration is the special case. Momentum also has a property acceleration lacks: it adds across a system. The total momentum of two bodies is simply the vector sum of their separate momenta, and that sum is the quantity the rest of this lesson will track through collisions, recoils and rocket burns. Speeds jumble when bodies collide; momentum total does not, and that steadiness is the most useful thing in the physicist's kit." },
    { kind: 'example', title: 'Two carriers of the same momentum', steps: [
      "Take the roller: a 4 kg bowling ball at 2.5 m/s carries $p = 4 \\times 2.5 = 10$ kg m/s along the roll.",
      "Take the flyer: a 0.5 kg cricket ball at 20 m/s carries $p = 0.5 \\times 20 = 10$ kg m/s along the flight.",
      "So, one-eighth of the mass moving eight times as fast banks exactly the same momentum — momentum trades mass against speed without caring which side supplied which.",
      "Check: stopping either body in the same contact time demands the same average force, because what a stop must cancel is the momentum, not the speed alone.",
    ], answer: 'both carry p = 10 kg m/s' },
    { kind: 'para', text: "The sign bookkeeping deserves one honest paragraph before we lean on it. A body moving right at 3 m/s has momentum $+3m$; the same body moving left at 3 m/s has momentum $-3m$. In a head-on encounter the two momenta carry opposite signs, and the total can be small even while both bodies race — the vector sum, not the speeds, is what the ledger holds. Whenever this lesson adds momenta, the signs have already been fixed by choosing a positive direction, and every collision computation later in the chapter begins with exactly that choice." },
    { kind: 'callout', tone: 'historical', title: 'The quantity of motion', text: "Newton's own word for momentum was the quantity of motion — one number standing for both how massive a body is and how fast it goes. The phrase is worth keeping because it explains the law's shape: a force, in Newton's telling, does not create speed or position; it changes the quantity of motion, at a rate. When this lesson derives F = ma from the momentum statement, it is walking Newton's own road in the forward direction, and the ma form is the shortcut he never needed to write." },
    { kind: 'formula', name: 'Momentum', latex: '\\vec{p} = m\\vec{v}', note: 'kg m/s, a vector along the velocity — the quantity of motion.' },

    { kind: 'heading', text: 'The Second Law, Derived Honestly' },
    { kind: 'para', text: "Here is the law in Newton's own terms, stated with its direction clause intact: the net force on a body is proportional to the rate at which its momentum changes, and it points along that change. More push, faster change of motion; push aimed east, momentum growing eastward. Written as one line, with the constant of proportionality still on display, the law reads $F_{net} \\propto \\Delta p / \\Delta t$. Everything else in this section is careful unpacking of that single sentence — first into a graph, then into a derivation, then into the school form every examination expects." },
    { kind: 'equation', latex: '\\vec{F}_{net} = \\frac{d\\vec{p}}{dt}', note: 'The second law in its general form: net force equals the rate of change of momentum, direction included.' },
    { kind: 'para', text: "A graph makes the statement visible. Plot a body's momentum against time and the second law says: the slope of that graph is the net force. Not the height, not the area — the slope, exactly as velocity was the slope of a position-time graph in lesson 3.3. Figure 1 draws the story for a 4 kg cart whose push ramps steadily from zero to 40 N over half a second. The momentum curve climbs slowly at first, when the push is small, and steepens as the push grows; the tangent drawn at any instant rises at exactly the force being applied at that instant." },
    { kind: 'figure', caption: 'Momentum against time for a 4 kg cart whose push ramps from 0 to 40 N over 0.5 s: the tangent slope at any instant equals the net force then — 20 N at t₁, 40 N at t₂.', svg: pf4HSvg(640, 430, 'Momentum-time graph for a 4 kg cart whose net push ramps from zero to 40 N over half a second: the momentum curve rises from 0 to 10 kg m/s, and tangents at t = 0.25 s and t = 0.5 s have slopes 20 N and 40 N — the net force at each instant, illustrating F = dp/dt', [
      pf4HTxt(320, 30, 'The second law as a slope', 16.5, cH.tealInk, 'middle', '700'),
      pf4HTxt(320, 52, 'a 4 kg cart, its push ramping 0 → 40 N over 0.5 s — each tangent slope is the net force', 11, cH.ink, 'middle'),
      // axes
      pf4HLine(82, 340, 578, 340, cH.ink, 2), pf4HLine(90, 72, 90, 348, cH.ink, 2),
      // t ticks at 0, 0.25, 0.5 s (x = 90 + 920 t)
      pf4HLine(90, 340, 90, 346, cH.ink, 1.5), pf4HLine(320, 340, 320, 346, cH.ink, 1.5), pf4HLine(550, 340, 550, 346, cH.ink, 1.5),
      pf4HTxt(90, 362, '0', 10, cH.ink), pf4HTxt(320, 362, 't₁ = 0.25', 10, cH.ink), pf4HTxt(550, 362, 't₂ = 0.5', 10, cH.ink),
      pf4HTxt(592, 330, 't (s)', 10.5, cH.ink, 'start'),
      // p ticks at 0, 2.5, 5, 7.5, 10 kg m/s (y = 340 - 20 p)
      pf4HLine(84, 340, 90, 340, cH.ink, 1.5), pf4HLine(84, 290, 90, 290, cH.ink, 1.5), pf4HLine(84, 240, 90, 240, cH.ink, 1.5), pf4HLine(84, 190, 90, 190, cH.ink, 1.5), pf4HLine(84, 140, 90, 140, cH.ink, 1.5),
      pf4HTxt(74, 343.5, '0', 10, cH.ink, 'end'), pf4HTxt(74, 293.5, '2.5', 10, cH.ink, 'end'), pf4HTxt(74, 243.5, '5', 10, cH.ink, 'end'), pf4HTxt(74, 193.5, '7.5', 10, cH.ink, 'end'), pf4HTxt(74, 143.5, '10', 10, cH.ink, 'end'),
      pf4HTxt(46, 62, 'p (kg m/s)', 10.5, cH.ink),
      // dashed guides to the two marked points
      pf4HLine(320, 290, 320, 340, cH.sep, 1.5, '4 3'), pf4HLine(90, 290, 320, 290, cH.sep, 1.5, '4 3'),
      pf4HLine(550, 140, 550, 340, cH.sep, 1.5, '4 3'), pf4HLine(90, 140, 550, 140, cH.sep, 1.5, '4 3'),
      // the momentum curve: true points of p = 40 t² mapped to pixels
      pf4HLine(90, 340, 136, 338, cH.tealInk, 3), pf4HLine(136, 338, 182, 332, cH.tealInk, 3), pf4HLine(182, 332, 228, 322, cH.tealInk, 3), pf4HLine(228, 322, 274, 308, cH.tealInk, 3), pf4HLine(274, 308, 320, 290, cH.tealInk, 3),
      pf4HLine(320, 290, 366, 268, cH.tealInk, 3), pf4HLine(366, 268, 412, 242, cH.tealInk, 3), pf4HLine(412, 242, 458, 212, cH.tealInk, 3), pf4HLine(458, 212, 504, 178, cH.tealInk, 3), pf4HLine(504, 178, 550, 140, cH.tealInk, 3),
      // tangent at t1 (slope 20 N) and tangent at t2 (slope 40 N), true pixel slopes
      pf4HLine(230, 329, 412, 250, cH.amber, 2.5),
      pf4HLine(430, 244, 605, 92, cH.orange, 2.5),
      // marked tangent points and their angle badges
      pf4HCircle(320, 290, 4.5, cH.white, cH.amber, 2.5),
      pf4HCircle(550, 140, 4.5, cH.white, cH.orange, 2.5),
      pf4HTxt(330, 266, 'α', 13, cH.amber, 'start', '700'),
      pf4HTxt(566, 160, 'β', 13, cH.orange, 'start', '700'),
      // legend
      pf4HLine(100, 392, 128, 392, cH.amber, 3),
      pf4HTxt(134, 396, 'α: tangent slope at t₁ = 20 N', 10.5, cH.amber, 'start', '700'),
      pf4HLine(350, 392, 378, 392, cH.orange, 3),
      pf4HTxt(384, 396, 'β: tangent slope at t₂ = 40 N', 10.5, cH.orange, 'start', '700'),
      pf4HTxt(320, 418, 'each tangent slope IS the net force at that instant — F = dp/dt', 11, cH.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: "Read the two tangents the way the law demands. At the earlier instant $t_1 = 0.25$ s the cart's momentum stands at 2.5 kg m/s, and the tangent there — the gentler one, labelled α — climbs at 20 N, which is exactly the push at the quarter-second mark of a ramp that reaches 40 N at half a second. At $t_2 = 0.5$ s the momentum has climbed to 10 kg m/s and the steeper tangent β climbs at the full 40 N. The curve's steepening is the force's growth made visible; no other reading of this graph carries that meaning, and a reader who quotes the height instead of the slope has quoted momentum where force was asked for." },
    { kind: 'derivation', title: 'From momentum rate to F = ma', statement: "Newton stated the second law as a statement about momentum: the net force is proportional to the rate at which a body's momentum changes, and points along that change. Derive the school form from it, fixing every constant on the way.", steps: [
      { label: 'Write the intent', formula: 'F_{net} \\propto \\frac{\\Delta p}{\\Delta t}', explanation: 'Over a short interval the momentum changes by Δp in time Δt; the law says the net force scales with that rate and shares its direction.' },
      { label: 'Unpack the momentum', formula: '\\Delta p = \\Delta(mv) = m\\,\\Delta v \\quad (m\\ \\text{constant})', explanation: 'With the mass fixed, the only part of the momentum free to change is the velocity — mass cannot appear or vanish mid-push in this register.' },
      { label: 'Name the rate', formula: '\\frac{\\Delta v}{\\Delta t} = a', explanation: 'The rate of change of velocity already has a name from chapter 3: it is the acceleration, in m/s².' },
      { label: 'Assemble, constant and all', formula: 'F_{net} = k\\,m\\,a', explanation: 'Proportionality always leaves a constant on the table; since every quantity here is measurable, k can be fixed once and for all by a choice of units.' },
      { label: 'Choose the unit, kill the constant', formula: '1\\ \\text{N} \\equiv 1\\ \\text{kg m/s}^{2} \\;\\Rightarrow\\; k = 1', explanation: 'The newton is defined as the force that accelerates one kilogram at one metre per second squared — a unit choice, not a discovery — and that definition sets k = 1 exactly.' },
      { label: 'The school form', formula: '\\vec{F}_{net} = m\\vec{a}', explanation: 'For constant mass, net force equals mass times acceleration, pointing along the acceleration; the momentum-rate law remains the parent statement.' },
    ], result: 'F = dp/dt is the law in full; for constant mass it becomes F = ma, with the newton defined as 1 kg m/s² so that no stray constant survives.' },
    { kind: 'callout', tone: 'theorem', title: "Newton's second law", text: "The net force on a body equals the rate of change of its momentum: $\\vec{F}_{net} = d\\vec{p}/dt$. When the mass is constant — which covers every problem in this book — this becomes $\\vec{F}_{net} = m\\vec{a}$: the acceleration points along the NET force, its size set by the force divided by the mass. One body, one net force, one acceleration; forces that cancel produce none." },
    { kind: 'example', title: 'The 12 N check on a 2.5 kg trolley', steps: [
      "Take the law in its constant-mass form: $a = F/m$.",
      "Compute: $a = 12/2.5 = 4.8$ m/s², directed along the net force — the only force on the trolley.",
      "Check: the round trip $4.8 \\times 2.5 = 12$ confirms the division.",
      "So, every full second of push adds 4.8 m/s of velocity — the ledger reading of F = ma.",
    ], answer: 'a = 4.8 m/s² along the force' },
    { kind: 'para', text: "Because force and acceleration are both vectors, the law runs axis by axis. Write the forces in components and each direction keeps its own private account: $\\Sigma F_x = m a_x$ and $\\Sigma F_y = m a_y$. A 12 N push aimed along a floor cannot bend the trolley sideways, because the sideways component of the push is zero and zero net force in that direction books zero acceleration there. This component discipline is the quiet reason free-body diagrams — next lesson's whole subject — work at all: they are the audit trail that keeps each axis's account separate and honest." },
    { kind: 'table', caption: 'One law, three equivalent statements', head: ['Form', 'What it says', 'Use it when'], rows: [
      ['F = dp/dt', 'net force = rate of change of momentum', 'always — the honest parent law'],
      ['F = ma', 'net force = mass × acceleration', 'mass is constant (almost every school problem)'],
      ['ΣFx = m·ax, ΣFy = m·ay', 'the same law kept per axis', 'forces point in several directions at once'],
    ] },
    { kind: 'para', text: "Two cautions keep the law honest. First, the F in F = ma is always the NET force — push a trolley forward while friction drags back, and the acceleration is set by the difference of the two, never by either force alone. Second, mass is the measure of a body's stubbornness here as in lesson 4.1: the same 12 N spread over twice the mass buys half the acceleration, which is why the second law is often read as the first law made quantitative — inertia is the exchange rate between force and acceleration, priced in kilograms." },
    { kind: 'formula', name: "Newton's second law", latex: '\\vec{F}_{net} = m\\vec{a} = \\frac{d\\vec{p}}{dt}', note: 'the net force; the ma form holds whenever the mass stays constant.' },

    { kind: 'heading', text: 'Impulse: Force Through Time' },
    { kind: 'para', text: "Real forces rarely hold still. A push grows as a hand settles, a collision force spikes and dies within hundredths of a second, a rocket's thrust hums steady for minutes. When force varies, the honest question is not what the force is but what it DELIVERS over its lifetime — and the delivery is the area under the force-time curve. That area has a name and a theorem attached: impulse, and the impulse-momentum theorem, which says that the area under any F-t curve equals the momentum change it causes. A big force for a moment and a small force for an age can deliver the same impulse; time is the hidden partner in every push." },
    { kind: 'equation', latex: 'J = \\int_{t_i}^{t_f} F\\,dt = \\Delta p', note: 'Impulse: the area under the force-time curve, in N s — always equal to the momentum change it delivers.' },
    { kind: 'callout', tone: 'definition', title: 'Impulse', text: "Impulse is force integrated over the time it acts — the area under the force-time graph, measured in N s. By the second law it equals the momentum change of the body that received it: $J = \\Delta p$. The average force over a contact is the impulse divided by the contact time, $F_{avg} = \\Delta p/\\Delta t$, which is the bridge between a graph's area and a single usable number." },
    { kind: 'para', text: "Take the simplest varying push: a force that ramps steadily from zero to a 40 N peak across half a second — the very push that drove Figure 1's cart. On a force-time graph this is a right triangle, base 0.5 s, height 40 N, and its area is one half the base times the height. That area is the whole story of what the push delivered, and the cart's own momentum ledger will confirm it from the other side." },
    { kind: 'example', title: 'Reading the triangle', steps: [
      "Split: the pulse is a triangle — base 0.5 s, height 40 N.",
      "Take the area: $J = \\frac{1}{2} \\times 0.5 \\times 40 = 10$ N s.",
      "So, on a 4 kg cart: $\\Delta v = J/m = 10/4 = 2.5$ m/s.",
      "Check: this is the cart of Figure 1 — its final momentum, $4 \\times 2.5 = 10$ kg m/s, is exactly the triangle's area.",
    ], answer: 'J = 10 N s; Δv = 2.5 m/s on 4 kg' },
    { kind: 'para', text: "Now the deep point about collisions, the reason impulse owns the subject. Contact forces are enormous and contact times are tiny, and their product — the momentum change — is the moderate, manageable number. When the numbers are extreme, the comparison that matters is with other forces on the body during the contact. A caught ball's contact force runs near 500 N while the ball's own weight is $0.5 \\times 10 = 5$ N — one per cent, invisible. Even the 1200 kg car of the next section meets a wall force twelve times its own weight. During a collision, the contact force so dominates the bookkeeping that everything else is noise, and the honest approximation is to compute with impulse alone and neglect the rest." },
    { kind: 'callout', tone: 'insight', title: 'The impulse approximation', text: "During a brief collision, the contact force dwarfs every other force on the body — weights, frictions, air resistance — so the momentum change is booked by the contact alone. That is the impulse approximation, and it is why collision problems are solvable at school depth: one huge, short-lived force, one clean ledger, everything else set aside for the duration of the crunch." },
    { kind: 'formula', name: 'Impulse-momentum theorem', latex: 'J = F_{avg}\\,\\Delta t = \\Delta p', note: 'area under F-t; its whole effect lands as a momentum change.' },

    { kind: 'heading', text: 'Collision Arithmetic' },
    { kind: 'para', text: "Collision problems run on a two-step recipe, and both steps are ledger work. Step one: find the momentum change from the velocities just before and just after the contact, signs and all — this is Δp, the impulse the contact delivered. Step two: divide by the contact time to get the average force, $F_{avg} = \\Delta p/\\Delta t$. Nowhere in the recipe do you need the force's detailed shape; the area summary does the work of a thousand instantaneous readings. Two worked cases show the recipe's full range, from a rebounding car to a falling ball." },
    { kind: 'example', title: 'The crash, booked honestly', steps: [
      "Fix the ledger: call the incoming direction positive, so the car arrives at $+15$ m/s and leaves at $-3$ m/s.",
      "Take the change: $\\Delta p = 1200 \\times (-3 - 15) = 1200 \\times (-18) = -21{,}600$ kg m/s.",
      "So, the wall removed 21,600 kg m/s — the swing is 18 m/s wide because the velocity flipped sign through zero on the way out.",
      "Now, the average force: $F_{avg} = 21{,}600/0.15 = 144{,}000$ N, pointing back into the car, opposing the arrival.",
      "Check: had the car merely stopped, the change would be $1200 \\times 15 = 18{,}000$ kg m/s — the rebound adds $1200 \\times 3 = 3{,}600$ more.",
    ], answer: '|Δp| = 21,600 kg m/s; F_avg = 144,000 N' },
    { kind: 'para', text: "The crash rewards a second look at its sign bookkeeping, because the rebound is where marks are won and lost. The velocity travelled from +15 m/s to −3 m/s, and a traveller on the number line crosses every metre between +15 and −3 — eighteen of them — not merely the twelve that separate the speeds' sizes. A candidate who subtracts 3 from 15 and gets 12 has booked the change as if the car had merely slowed, and every number downstream inherits the error. The rule is mechanical and unforgiving: change equals final minus initial, signs included, always." },
    { kind: 'example', title: 'The dropped ball, caught', steps: [
      "Take the fall first: $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 20} = 20$ m/s at the ground.",
      "Take the change: the catch stops the ball, so $\\Delta p = 0.5 \\times 20 = 10$ kg m/s, directed upward.",
      "Now, the average force: $F_{avg} = 10/0.02 = 500$ N upward.",
      "Check: the ball's weight is $0.5 \\times 10 = 5$ N — one per cent of the catch — so the impulse approximation is safe here.",
    ], answer: 'v = 20 m/s; Δp = 10 kg m/s; F_avg = 500 N upward' },
    { kind: 'callout', tone: 'warn', title: 'Two classic collision slips', text: "First, the dropped sign on rebounds: the momentum swing runs from +15 to −3, a span of 18, and booking 12 instead quietly loses a third of the answer. Second, confusing the average force with the peak force: the average is the impulse over the contact time, but the force inside a real contact spikes above its own average — the peak is what bends metal, the average is what the ledger can compute from before-and-after readings." },
    { kind: 'table', caption: 'The impulse ledger: three contacts, one theorem', head: ['Event', 'Mass', 'v in', 'v out', '|Δp| = |J|', 'Δt', 'F_avg'], rows: [
      ['cart, ramping push', '4 kg', '0', '2.5 m/s', '10 kg m/s', '0.5 s', '20 N'],
      ['car hits wall', '1200 kg', '15 m/s', '-3 m/s', '21,600 kg m/s', '0.15 s', '144,000 N'],
      ['ball dropped 20 m', '0.5 kg', '20 m/s down', '0 (caught)', '10 kg m/s', '0.02 s', '500 N'],
    ] },
    { kind: 'para', text: "Read down the ledger's last two columns and a pattern surfaces: the same impulse grows fiercer as the contact time shrinks. The cart's gentle 10 N s spread over half a second averages a polite 20 N; the ball's identical 10 kg m/s of change, squeezed into a fiftieth of a second, averages 500 N; the car's change, crushed into 0.15 s, averages more than a hundred thousand. Impulse fixes WHAT changes; time decides HOW HARD the change lands — and that single observation, followed to the end, is the whole engineering idea behind crash mats, airbags and bent knees." },

    { kind: 'heading', text: 'The Third Law: Pairs on Two Bodies' },
    { kind: 'para', text: "The second law governs one body at a time; the third law is about the space BETWEEN two bodies. It says that forces never come singly: if body A pushes body B with a force, then body B pushes body A with a force of exactly the same size and exactly the opposite direction, at exactly the same instant, of exactly the same type. There is no delay while the push travels back, no smaller reply for a lighter body, no exception for gravity or friction. Whatever the pair is made of, the two books balance to the last digit — and each of the two forces lands on a DIFFERENT body." },
    { kind: 'callout', tone: 'theorem', title: "Newton's third law", text: "For every force there is an equal and opposite partner force on the other body: $\\vec{F}_{AB} = -\\vec{F}_{BA}$. The pair appears together, vanishes together, and always acts on two different bodies. Equal in size, opposite in direction, simultaneous in time, identical in type — and never, ever, both on the same free-body diagram." },
    { kind: 'para', text: "Figure 2 shows the law working in three everyday scenes, each drawn as two bodies and the two forces the pair supplies. In each panel the left body is shoved leftward and the right body rightward: the gun is kicked back while the bullet is launched forward, the water is driven backward while the swimmer is driven onward, the road is pushed back while the shoe is pushed ahead. Same-size arrows, opposite aims, two owners — the picture never varies, only the cast." },
    { kind: 'figure', caption: 'Three everyday action-reaction pairs: each force has an equal partner pointing the other way on the OTHER body — no single free-body diagram ever holds both.', svg: pf4HSvg(640, 578, 'Three action-reaction pairs, each drawn as two bodies between two arrows: a gun and its bullet, a swimmer and the water, a walking shoe and the road. In every panel the left body is pushed left and the right body pushed right with forces of equal size F — the pair acts on two different bodies and never cancels on one free-body diagram', [
      pf4HTxt(320, 30, 'Action and reaction: two bodies, one deal', 16.5, cH.tealInk, 'middle', '700'),
      pf4HTxt(320, 52, 'equal size, opposite direction — and always on two different bodies', 11, cH.ink, 'middle'),
      // panel 1: the gun and its bullet
      pf4HBox(40, 70, 560, 150, cH.paper, cH.sep, 10),
      pf4HTxt(58, 94, '1 · the gun and its bullet', 11, cH.tealInk, 'start', '700'),
      pf4HBox(150, 118, 100, 34, cH.panel, cH.ink, 6),
      pf4HTxt(200, 139, 'gun (4 kg)', 10.5, cH.ink),
      pf4HArrow(146, 135, 60, 135, cH.red, 3),
      pf4HTxt(103, 121, 'on the gun', 10, cH.red, 'middle', '700'),
      pf4HTxt(103, 154, 'backward · F', 10, cH.red),
      pf4HBox(350, 118, 100, 34, cH.panel2, cH.ink, 6),
      pf4HTxt(400, 139, 'bullet (10 g)', 10, cH.ink),
      pf4HArrow(454, 135, 540, 135, cH.green, 3),
      pf4HTxt(497, 121, 'on the bullet', 10, cH.green, 'middle', '700'),
      pf4HTxt(497, 154, 'forward · F', 10, cH.green),
      pf4HTxt(320, 198, 'the kick on the shoulder is the bullet pushing the gun back', 10.5, cH.ink),
      // panel 2: the swimmer and the water
      pf4HBox(40, 232, 560, 150, cH.paper, cH.sep, 10),
      pf4HTxt(58, 256, '2 · the swimmer and the water', 11, cH.tealInk, 'start', '700'),
      pf4HBox(150, 280, 100, 34, cH.faint, cH.tealInk, 6),
      pf4HTxt(200, 301, 'the water', 10.5, cH.tealInk),
      pf4HArrow(146, 297, 60, 297, cH.red, 3),
      pf4HTxt(103, 283, 'on the water', 10, cH.red, 'middle', '700'),
      pf4HTxt(103, 316, 'backward · F', 10, cH.red),
      pf4HBox(350, 280, 100, 34, cH.panel2, cH.ink, 6),
      pf4HTxt(400, 301, 'the swimmer', 10.5, cH.ink),
      pf4HArrow(454, 297, 540, 297, cH.green, 3),
      pf4HTxt(497, 283, 'on the swimmer', 10, cH.green, 'middle', '700'),
      pf4HTxt(497, 316, 'forward · F', 10, cH.green),
      pf4HTxt(320, 360, 'the stroke shoves water back; the water drives the swimmer forward', 10.5, cH.ink),
      // panel 3: the shoe and the road
      pf4HBox(40, 394, 560, 150, cH.paper, cH.sep, 10),
      pf4HTxt(58, 418, '3 · the shoe and the road', 11, cH.tealInk, 'start', '700'),
      pf4HBox(150, 442, 100, 34, cH.faint, cH.tealInk, 6),
      pf4HTxt(200, 463, 'the road', 10.5, cH.tealInk),
      pf4HArrow(146, 459, 60, 459, cH.red, 3),
      pf4HTxt(103, 445, 'on the road', 10, cH.red, 'middle', '700'),
      pf4HTxt(103, 478, 'backward · F', 10, cH.red),
      pf4HBox(350, 442, 100, 34, cH.panel2, cH.ink, 6),
      pf4HTxt(400, 463, 'the shoe', 10.5, cH.ink),
      pf4HArrow(454, 459, 540, 459, cH.green, 3),
      pf4HTxt(497, 445, 'on the shoe', 10, cH.green, 'middle', '700'),
      pf4HTxt(497, 478, 'forward · F', 10, cH.green),
      pf4HTxt(320, 522, 'walking is pushing the road back all day — the road pushes you on', 10.5, cH.ink),
      pf4HTxt(320, 566, 'a pair never cancels on one free-body diagram — each force acts on its own body', 11, cH.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: "Here is the misconception the figure exists to kill. Students see two equal, opposite forces and conclude that nothing should ever move — the forces cancel, so where does motion come from? The error is in the word cancel, which only makes sense for forces on the SAME body. The pair's two forces never share a body: the gun's backward force lives on the gun alone, the bullet's forward force on the bullet alone. Each body answers only the forces written on its own diagram, and those accounts are wildly lopsided — which is why the 10 g bullet sprints off at 400 m/s while the 4 kg gun settles for a 1 m/s kick." },
    { kind: 'callout', tone: 'warn', title: 'Why equal forces do not cancel', text: "Two forces cancel only when they act on the same body. An action-reaction pair never does: one member lands on each of the two bodies involved. Ask of every force — this force, on WHICH body? — and the cancellation mirage dissolves. A body's motion is decided by the forces on it alone; the equal push it gives back belongs to somebody else's free-body diagram." },
    { kind: 'para', text: "Once the pairs are placed correctly, the everyday world reads like a catalogue. Walking is a deal with the road: push it backward, be pushed forward, repeat a few thousand times an hour. Swimming is the same deal with water, struck by hands and feet. Firing a rifle is the deal compressed into a millisecond — and it leaves a number, because the pair's two impulses deliver equal and opposite momentum changes, so the total momentum of gun-plus-bullet cannot move. That last observation is worth its own arithmetic." },
    { kind: 'list', items: [
      'Walking: the shoe pushes the road backward; the road pushes the shoe forward — every step is a deal between two bodies.',
      'Swimming: hands and feet shove water backward; the water returns the push forward, and the swimmer glides on the exchange.',
      'Firing: the gun pushes the bullet down the barrel; the bullet pushes the gun back into the shoulder, equal and simultaneous.',
      'Launching: the rocket throws exhaust gas downward; the gas throws the rocket upward — a pair that works in empty space.',
      'Standing still: the body presses down on the floor; the floor pushes up on the body — a pair you will meet again as the normal force in lesson 4.3.',
    ] },
    { kind: 'example', title: "The rifle's kick", steps: [
      "Split: before the shot, gun plus bullet sit at rest, so the total momentum is zero.",
      "Take the bullet: $p = 0.01 \\times 400 = 4$ kg m/s forward.",
      "So, the gun must carry 4 kg m/s backward: $V = 4/4 = 1$ m/s — the kick.",
      "Check: $4 \\times 1 = 0.01 \\times 400 = 4$ kg m/s stands on both sides of the ledger.",
    ], answer: 'V = 1 m/s backward; each side carries 4 kg m/s' },
    { kind: 'para', text: "The same ledger runs every recoil in the register. An 80 kg astronaut at rest who throws a 2 kg wrench at 6 m/s hands it 12 kg m/s, and so drifts the other way at $12/80 = 0.15$ m/s — slow, but in space nothing stops it. A 60 kg girl leaping from a 120 kg boat at 3 m/s carries $180$ kg m/s with her, and the boat must carry 180 kg m/s the other way, which books as $180/120 = 1.5$ m/s of departing boat. In each case the arithmetic is one line long, because the total momentum was zero before and must still be zero after: equal sends demand equal opposites." },
    { kind: 'table', caption: 'The recoil register: every send-off has a kickback', head: ['Launch', 'Launcher mass', 'Sent mass', 'Sent speed', 'Recoil speed'], rows: [
      ['rifle shot', '4 kg gun', '10 g bullet', '400 m/s', '1 m/s backward'],
      ['wrench toss', '80 kg astronaut', '2 kg wrench', '6 m/s', '0.15 m/s backward'],
      ['boat leap', '120 kg boat', '60 kg girl', '3 m/s', '1.5 m/s backward'],
    ] },
    { kind: 'para', text: "Notice what the register is quietly asserting: recoil is not a new law, it is the third law plus momentum bookkeeping, and the momentum ledger is doing all the computation. That observation deserves to be promoted from a trick to a theorem, and the promotion is the next section's entire business — because if internal pairs always cancel in the total, then the total momentum of a closed system can never change at all." },

    { kind: 'heading', text: 'Conservation of Momentum' },
    { kind: 'para', text: "Add up the momentum of every body in a system and you hold the system's total momentum, a single vector. Track that total through any internal chaos — collisions, explosions, springs letting go, hands grabbing wrenches — and it refuses to move, provided no force from outside the system interferes. The reason is exactly the pairing of the third law: every internal push is answered by an equal opposite push on another member of the same system, so in the total ledger each pair cancels its own partner. What remains to change the total is only the outside world." },
    { kind: 'derivation', title: 'Why momentum never leaks', statement: "For a system of interacting bodies, show that when no net external force acts, the total momentum cannot change — using the second law and the third law together.", steps: [
      { label: 'Book the system', formula: '\\vec{p}_{total} = \\vec{p}_1 + \\vec{p}_2 + \\cdots', explanation: 'Add every body\'s momentum with its sign; the total is one vector standing for the whole system.' },
      { label: 'Differentiate the total', formula: '\\frac{d\\vec{p}_{total}}{dt} = \\Sigma \\vec{F}_{ext} + \\Sigma \\vec{F}_{int}', explanation: 'Each body\'s momentum changes under the forces on it; those forces are either external pushes or internal pair forces.' },
      { label: 'Cancel the pairs', formula: '\\vec{F}_{AB} = -\\vec{F}_{BA}', explanation: 'By the third law every internal force has an equal, opposite partner inside the same sum — the internal ledger cancels pair by pair.' },
      { label: 'Close the system', formula: '\\Sigma \\vec{F}_{ext} = 0 \\;\\Rightarrow\\; \\frac{d\\vec{p}_{total}}{dt} = 0', explanation: 'With no net external force, the total momentum\'s rate of change is zero — and zero rate of change is the definition of a constant.' },
    ], result: 'Σp before = Σp after, always, for any system with zero net external force — however violent the collisions inside it.' },
    { kind: 'formula', name: 'Conservation of momentum', latex: '\\Sigma \\vec{p}_{initial} = \\Sigma \\vec{p}_{final}', note: 'holds whenever the net external force on the system is zero.' },
    { kind: 'callout', tone: 'insight', title: 'Conservation is bookkeeping, not magic', text: "The law looks like a gift from nowhere until you see the derivation: the total cannot change because every internal deal is two-sided by the third law. It is the second law's own bookkeeping, audited. That is also why it is so powerful in collisions — you may know nothing about the crushing, bending, spiking forces inside the contact, and still know the total momentum on the far side exactly." },
    { kind: 'para', text: "One worked case shows the law doing what no force diagram could. A 20 g disc hovers, held up by a fountain of marbles: 10 marbles arrive each second, each of mass 2 g, each striking the disc's underside moving upward and falling away at the same speed it arrived. No single force here is steady enough to draw, yet the hover is a steady fact — because a hover is just a balance of rates, and rates are exactly what momentum bookkeeping counts." },
    { kind: 'example', title: 'The marble-stream hover', steps: [
      "Split: each marble arrives moving up at speed v and leaves moving down at v — its momentum reverses, a change of $2mv$ delivered downward to the marble.",
      "Take the rate: the marble pushes the disc UP with $2mv$ each; at 10 per second the disc receives $2 \\times 10 \\times 0.002 \\times v = 0.04v$ N.",
      "Now, hovering: the upward push must balance the disc's weight, $0.02 \\times 10 = 0.2$ N.",
      "So, $0.04v = 0.2$ gives $v = 5$ m/s.",
      "Check: let the marbles STICK instead of rebound and each delivers only $mv$ — the fountain would need twice the speed, 10 m/s, to hold the same disc.",
    ], answer: 'v = 5 m/s' },
    { kind: 'para', text: "The hover's ledger hides one subtlety worth dragging into the light: the rebound doubles the marble's contribution. A marble that stops dead hands over its whole momentum, $mv$; a marble that bounces back at the arrival speed hands over $mv$ to stop AND another $mv$ to restart the other way — $2mv$ in total, from the same marble at the same speed. This doubling is why hammers drive nails better than deadweights do, why you pull your hand back to soften a catch and push forward to harden a serve. Where the momentum ledger is concerned, arrival and departure both count." },

    { kind: 'heading', text: 'Rockets: Pushing on Nothing but Yourself' },
    { kind: 'para', text: "A rocket in empty space has no road to shove, no water to stroke, no wall to bounce from — and it accelerates anyway. The resolution is the third law applied to the rocket's own exhaust: the rocket pushes burnt gas backward, and the gas pushes the rocket forward. The pair needs no third body, because each member of the pair carries its own mass. In momentum language: the gas gains backward momentum at some rate, the rocket gains the same forward momentum at the same rate, and a rate of momentum change is — by the second law, read backwards — a force. The rocket's thrust is the recoil of its own exhaust, made continuous." },
    { kind: 'equation', latex: 'F_{thrust} = v_{rel}\\,\\frac{dm}{dt}', note: 'Thrust equals the exhaust speed times the rate of burning mass — the momentum ledger of the exhaust stream, folded into one force.' },
    { kind: 'example', title: 'The 5,000 N ledger', steps: [
      "Take the stream: each second, 2.5 kg of gas leaves at 2000 m/s, so the gas gains $2.5 \\times 2000 = 5{,}000$ kg m/s of backward momentum every second.",
      "So, the rocket gains the same 5,000 kg m/s forward each second — a rate of momentum change of $5{,}000$ N.",
      "Check: $F = v_{rel} \\times dm/dt = 2000 \\times 2.5 = 5{,}000$ N — the thrust formula is the rate ledger compressed to one line.",
    ], answer: 'F = 5,000 N of thrust' },
    { kind: 'para', text: "Now the property that makes rockets strange and wonderful: they lose weight as they work. Every second of burn throws 2.5 kg of the rocket's own mass away, so the same 5,000 N of thrust pushes an ever-lighter body. The second law reads $a = F/m$, and with F fixed while m falls, the acceleration must climb — a rocket is the one vehicle that gets sportier with every second you hold the pedal down. Write it for a rocket that starts with mass $m_0$ and burns at 2.5 kg/s: after time t the mass is $m_0 - 2.5t$, and the acceleration is 5,000 divided by that shrinking number — the quotient has nowhere to go but up." },
    { kind: 'callout', tone: 'insight', title: 'A constant thrust is a growing acceleration', text: "Because a rocket spends its own mass as fuel, constant thrust does not mean constant acceleration — the same force divides by less mass every second, and the climb accelerates itself. The full treatment, where the mass changes during the very integration, belongs to a mechanics course beyond this book; this lesson gives the first honest pass: thrust as a momentum rate, and the lightening rocket as its consequence." },
    { kind: 'formula', name: 'Rocket thrust', latex: 'F = v_{rel}\\,\\frac{dm}{dt}', note: 'exhaust speed times burn rate; the rocket lightens as it pushes.' },

    { kind: 'heading', text: 'The Bridge to the Free-Body Ledger' },
    { kind: 'para', text: "The second law has been priced, checked and spent: net force buys momentum change at a rate, $F = ma$ when mass holds steady, impulse when the force spikes, a clean recoil register when pairs act, conservation when systems close, and thrust when a machine throws its own mass. What is still missing is the tool that keeps all of this honest when a body carries four or five forces at once — the free-body diagram, the physicist's ledger of every push and pull on ONE body, and the catalogue of common forces it draws: weight, normal reaction, tension. That tool is the whole subject of lesson 4.3, The Free-Body Ledger, and every equation in this lesson becomes twice as powerful once you can audit the forces that feed it." },

    { kind: 'terms', items: [
      { term: 'linear momentum', def: 'The product of mass and velocity, p = mv; a vector pointing along the velocity, measured in kg m/s — the quantity of motion a body carries.' },
      { term: 'impulse', def: 'Force integrated over its contact time — the area under the force-time curve, in N s; always equal to the momentum change it delivers.' },
      { term: "Newton's second law", def: 'The net force on a body equals the rate of change of its momentum, F = dp/dt; for constant mass this becomes F = ma, with the newton defined as 1 kg m/s².' },
      { term: "Newton's third law", def: 'Forces come in equal and opposite pairs on two different bodies: if A pushes B, then B pushes A with the same size, opposite direction, at the same instant.' },
      { term: 'conservation of momentum', def: 'When the net external force on a system is zero, its total momentum stays constant — internal collisions redistribute it but can never change the total.' },
      { term: 'recoil', def: 'The backward motion a launcher gains when it sends mass forward — a rifle kick, an astronaut drift, a boat pushed away by its leaping passenger.' },
      { term: 'rocket thrust', def: 'The forward force on a rocket from throwing its own exhaust backward: F = v_rel × dm/dt, the exhaust speed times the fuel burn rate.' },
    ] },
    { kind: 'callout', tone: 'exam', title: "The examiner's five habits", text: 'Five marks live in five habits in this chapter: write the momentum change with signs before dividing by the contact time; name which body every force acts on before you pair anything; quote impulse in N s, not N; say the impulse approximation out loud when you neglect weight during a contact; and in recoil problems, check at the end that the two final momenta are equal and opposite. The five quiz items below each test one of these habits.' },
    { kind: 'quiz', items: [
      { q: 'A 2.5 kg trolley is pushed by a single net force of 12 N. Its acceleration is:', options: ['4.8 m/s²', '0.21 m/s²', '30 m/s²', '12 m/s²'], answer: 0, explain: 'The second law in its constant-mass form gives a = F/m = 12/2.5 = 4.8 m/s² along the force. The 0.21 comes from inverting the division (2.5/12) and 30 from multiplying (12 × 2.5) — both classic slips.' },
      { q: 'The two forces of an action-reaction pair always:', options: ['act on the same body and cancel each other', 'act on the heavier of the two bodies only', 'act only while the two bodies are touching', 'act on two different bodies, so neither can cancel the other'], answer: 3, explain: 'The third law sends each force of the pair to the OTHER body: the gun feels the bullet push, the bullet feels the gun push. Since they act on different bodies, they can never cancel on a single free-body diagram.' },
      { q: 'A force-time graph shows a triangular pulse peaking at 40 N across a base of 0.5 s. The impulse delivered is:', options: ['20 N s', '10 N s', '40 N s', '80 N s'], answer: 1, explain: 'Impulse is the area under the force-time curve: half the base times the height = ½ × 0.5 s × 40 N = 10 N s. Forgetting the half gives 20 N s; quoting the peak alone gives 40 N s; dividing height by base gives 80 N s.' },
      { q: 'A 4 kg rifle fires a 10 g bullet at 400 m/s. The recoil speed of the rifle is:', options: ['0.1 m/s', '100 m/s', '1 m/s', '4 m/s'], answer: 2, explain: 'Momentum bookkeeping: the bullet takes 0.01 × 400 = 4 kg m/s forward, so the 4 kg rifle must carry 4 kg m/s backward, V = 4/4 = 1 m/s. Option 4 m/s forgets to divide by the rifle mass; 100 m/s divides the bullet speed by 4 kg instead.' },
      { q: 'A rocket throws exhaust at 2000 m/s while burning 2.5 kg of fuel each second. The thrust is:', options: ['5,000 N', '2,002.5 N', '800 N', '50,000 N'], answer: 0, explain: 'Thrust is exhaust speed times burn rate: F = 2000 m/s × 2.5 kg/s = 5,000 N. Adding the two numbers gives 2,002.5 N, dividing gives 800 N, and multiplying by a stray factor gives 50,000 N — only the product is the physics.' },
    ] },
    { kind: 'exercises', title: 'Practice — pricing the exchange', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the momentum of (a) a 4 kg bowling ball rolling at 2.5 m/s and (b) a 0.5 kg cricket ball flying at 20 m/s, and say what the two answers share.', solution: [
          'Split: two separate $p = mv$ evaluations, each with its own direction.',
          'Take (a): $p = 4 \\times 2.5 = 10$ kg m/s along the roll.',
          'Take (b): $p = 0.5 \\times 20 = 10$ kg m/s along the flight.',
          'So, both carry the same 10 kg m/s — one-eighth the mass at eight times the speed banks the same momentum.',
        ], answer: 'both carry p = 10 kg m/s' },
        { q: "State Newton's second law in its general (momentum) form, and show the two steps that reduce it to F = ma when the mass is constant.", solution: [
          'State: the net force equals the rate of change of momentum, $F = dp/dt$, directed along the force.',
          'Now, with mass constant: $dp/dt = d(mv)/dt = m\\,dv/dt$.',
          'So, $dv/dt$ is the acceleration, giving $F = ma$.',
          'Check: the newton is defined as $1$ kg m/s², so no constant survives the reduction.',
        ], answer: 'F = dp/dt; constant mass gives F = ma' },
      ] },
      { level: 'L2', questions: [
        { q: 'A single net force of 12 N acts on a 2.5 kg trolley. Find the acceleration and state its direction.', solution: [
          'Take the second law in its constant-mass form: $a = F/m = 12/2.5$.',
          'Compute: $a = 4.8$ m/s², directed along the net force.',
          'Check: the round trip $4.8 \\times 2.5 = 12$ confirms the division.',
        ], answer: 'a = 4.8 m/s² along the force' },
        { q: 'A force-time curve rises linearly from zero to a 40 N peak over 0.5 s. Find the impulse, and the velocity change it delivers to a 4 kg cart.', solution: [
          'Split: the pulse is a right triangle — base 0.5 s, height 40 N.',
          'Take the area: $J = \\frac{1}{2} \\times 0.5 \\times 40 = 10$ N s.',
          'So, by the impulse-momentum theorem, $\\Delta v = J/m = 10/4 = 2.5$ m/s.',
          'Check: this is Figure 1\'s cart — its final momentum $4 \\times 2.5 = 10$ kg m/s matches the area exactly.',
        ], answer: 'J = 10 N s; Δv = 2.5 m/s', figures: [{ caption: 'The force-time triangle of the pulse: base 0.5 s, height 40 N, shaded area J = 10 N s.', svg: pf4HSvg(460, 260, 'Force-time graph: the force ramps linearly from zero to a 40 N peak over 0.5 s; the shaded right triangle has area one half times 0.5 s times 40 N, giving an impulse of 10 N s, which changes a 4 kg cart velocity by 2.5 m/s', [
          pf4HTxt(230, 26, 'The force-time triangle: J is the area', 12.5, cH.tealInk, 'middle', '700'),
          // axes
          pf4HLine(50, 190, 420, 190, cH.ink, 2.5), pf4HLine(60, 50, 60, 198, cH.ink, 2.5),
          // shaded triangle under the ramp
          `<polygon points="60,190 360,190 360,90" fill="#e2e8f0" opacity="0.55"/>`,
          // the ramp and its closing vertical edge
          pf4HLine(60, 190, 360, 90, cH.tealInk, 3), pf4HLine(360, 190, 360, 90, cH.tealInk, 2.5),
          // dashed guide to the peak
          pf4HLine(60, 90, 360, 90, cH.sep, 1.5, '4 3'),
          // t ticks at 0, 0.25, 0.5 s
          pf4HLine(60, 190, 60, 197, cH.ink, 1.5), pf4HLine(210, 190, 210, 197, cH.ink, 1.5), pf4HLine(360, 190, 360, 197, cH.ink, 1.5),
          pf4HTxt(60, 213, '0', 10, cH.ink), pf4HTxt(210, 213, '0.25', 10, cH.ink), pf4HTxt(360, 213, '0.5', 10, cH.ink),
          pf4HTxt(418, 213, 't (s)', 10.5, cH.ink, 'start'),
          // F ticks at 0, 20, 40 N
          pf4HLine(54, 190, 60, 190, cH.ink, 1.5), pf4HLine(54, 140, 60, 140, cH.ink, 1.5), pf4HLine(54, 90, 60, 90, cH.ink, 1.5),
          pf4HTxt(40, 193.5, '0', 10, cH.ink, 'end'), pf4HTxt(40, 143.5, '20', 10, cH.ink, 'end'), pf4HTxt(40, 93.5, '40', 10, cH.ink, 'end'),
          pf4HTxt(32, 62, 'F (N)', 10.5, cH.ink),
          pf4HTxt(366, 78, 'peak 40 N', 10.5, cH.orange, 'middle', '700'),
          pf4HTxt(240, 174, 'J = ½ × 0.5 × 40 = 10 N s', 10.5, cH.tealInk, 'middle', '700'),
          pf4HTxt(230, 240, 'on a 4 kg cart: Δv = 10/4 = 2.5 m/s', 11, cH.ink, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'A 1200 kg car hits a wall at 15 m/s and rebounds at 3 m/s, the contact lasting 0.15 s. Find the momentum change and the average contact force.', solution: [
          'Split: fix the sign convention first — the incoming direction is positive.',
          'Take the change: $\\Delta p = 1200 \\times (-3 - 15) = 1200 \\times (-18) = -21{,}600$ kg m/s.',
          'So, the size is 21,600 kg m/s: the swing is 18 m/s because the velocity reverses through zero.',
          'Now, the average force: $F_{avg} = 21{,}600/0.15 = 144{,}000$ N, opposing the arrival.',
          'Check: a car that merely stopped would lose only $1200 \\times 15 = 18{,}000$ kg m/s — the rebound adds $3{,}600$.',
        ], answer: '|Δp| = 21,600 kg m/s; F_avg = 144,000 N', figures: [{ caption: 'The crash on a velocity number line: +15 m/s in, -3 m/s out — an 18 m/s swing the sign ledger must respect.', svg: pf4HSvg(460, 250, 'Velocity number line for the crash: the car arrives at plus 15 m/s and leaves at minus 3 m/s; a bracket marks the 18 m/s swing, so the momentum change is 1200 kg × 18 m/s = 21,600 kg m/s', [
          pf4HTxt(230, 26, 'The crash on a velocity number line', 12.5, cH.tealInk, 'middle', '700'),
          pf4HTxt(52, 64, 'v (m/s)', 10.5, cH.ink, 'start'),
          // the number line: v from -5 to +20 m/s, x = 40 + 15.6(v+5)
          pf4HLine(40, 120, 430, 120, cH.ink, 2.5),
          pf4HLine(40, 120, 40, 127, cH.ink, 1.5), pf4HLine(118, 120, 118, 127, cH.ink, 1.5), pf4HLine(196, 120, 196, 127, cH.ink, 1.5), pf4HLine(274, 120, 274, 127, cH.ink, 1.5), pf4HLine(352, 120, 352, 127, cH.ink, 1.5), pf4HLine(430, 120, 430, 127, cH.ink, 1.5),
          pf4HTxt(40, 142, '-5', 10, cH.ink), pf4HTxt(118, 142, '0', 10, cH.ink), pf4HTxt(196, 142, '5', 10, cH.ink), pf4HTxt(274, 142, '10', 10, cH.ink), pf4HTxt(352, 142, '15', 10, cH.ink), pf4HTxt(430, 142, '20', 10, cH.ink),
          // the swing bracket
          pf4HLine(71, 112, 71, 78, cH.sep, 2), pf4HLine(352, 112, 352, 78, cH.sep, 2), pf4HLine(71, 78, 352, 78, cH.sep, 2),
          pf4HTxt(211, 66, '|Δv| = 15 - (-3) = 18 m/s', 11, cH.ink, 'middle', '700'),
          // in and out markers
          pf4HCircle(352, 120, 5, cH.tealInk),
          pf4HCircle(71, 120, 5, cH.orange),
          pf4HTxt(352, 164, 'in at +15 m/s', 10, cH.tealInk, 'middle', '700'),
          pf4HTxt(44, 164, 'out at -3 m/s', 10, cH.orange, 'start', '700'),
          // the swing arrow and the ledger
          pf4HArrow(344, 190, 80, 190, cH.red, 3),
          pf4HTxt(212, 208, 'the velocity swings 18 m/s through zero', 10.5, cH.ink),
          pf4HTxt(212, 232, 'Δp = 1200 × 18 = 21,600 kg m/s', 11, cH.ink, 'middle', '700'),
        ]) }] },
        { q: 'A 0.5 kg ball falls 20 m and is caught, stopping in 0.02 s. With g = 10 m/s², find the landing speed, the momentum change and the average force of the catch.', solution: [
          'Take the fall: $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 20} = 20$ m/s.',
          'Take the change: the catch stops the ball, so $\\Delta p = 0.5 \\times 20 = 10$ kg m/s, upward.',
          'Now, the catch: $F_{avg} = 10/0.02 = 500$ N upward.',
          'Check: the ball\'s weight is $0.5 \\times 10 = 5$ N, one per cent of the catch — the impulse approximation is safe.',
        ], answer: 'v = 20 m/s; Δp = 10 kg m/s; F_avg = 500 N upward' },
      ] },
      { level: 'L4', questions: [
        { q: 'A 4 kg rifle fires a 10 g bullet at 400 m/s. Find the recoil speed, and the momentum each body carries.', solution: [
          'Split: rifle plus bullet start at rest, so the total momentum is zero.',
          'Take the bullet: $p = 0.01 \\times 400 = 4$ kg m/s forward.',
          'So, the rifle must carry 4 kg m/s backward: $V = 4/4 = 1$ m/s.',
          'Check: $4 \\times 1 = 0.01 \\times 400 = 4$ kg m/s on both sides — equal and opposite, the third law in numbers.',
        ], answer: 'V = 1 m/s backward; each carries 4 kg m/s' },
        { q: 'An 80 kg astronaut at rest throws a 2 kg wrench away at 6 m/s. Find the astronaut\'s recoil speed.', solution: [
          'Split: astronaut plus wrench begin at rest; total momentum zero.',
          'Take the wrench: $p = 2 \\times 6 = 12$ kg m/s.',
          'So, the astronaut gains 12 kg m/s the other way: $v = 12/80 = 0.15$ m/s.',
          'Check: the wrench is one-fortieth of the mass, and $6/40 = 0.15$ m/s — forty times slower, as the ledger demands.',
        ], answer: '0.15 m/s opposite the throw' },
      ] },
      { level: 'L5', questions: [
        { q: 'A 60 kg girl leaps off a 120 kg boat at 3 m/s, measured against the water. Find the boat\'s recoil speed.', solution: [
          'Split: girl plus boat start at rest, so the total momentum stays zero.',
          'Take the girl: $p = 60 \\times 3 = 180$ kg m/s.',
          'So, the boat: $120 \\times V = 180$, giving $V = 1.5$ m/s the other way.',
          'Check: the boat carries the same momentum, $120 \\times 1.5 = 180$ kg m/s — the ledger balances.',
        ], answer: 'V = 1.5 m/s opposite the leap' },
        { q: 'A 20 g disc hovers on a fountain of marbles: 10 marbles per second, each of mass 2 g, each striking the underside and rebounding at the speed it arrived. Find that speed.', solution: [
          'Split: each marble\'s momentum reverses, so it hands the disc $2mv$ per marble.',
          'Take the rate: 10 marbles/s each giving $2 \\times 0.002 \\times v$ kg m/s, a force of $0.04v$ N.',
          'Now, hovering: the force must balance the weight, $0.02 \\times 10 = 0.2$ N.',
          'So, $0.04v = 0.2$ gives $v = 5$ m/s.',
          'Check: marbles that stuck instead of rebounding would deliver only $mv$ each — the fountain would then need twice the speed.',
        ], answer: 'v = 5 m/s' },
      ] },
      { level: 'L6', questions: [
        { q: 'A rocket expels exhaust at 2000 m/s, burning 2.5 kg of fuel per second. Find the thrust, and explain why the acceleration grows even at constant thrust.', solution: [
          'Take the thrust formula: $F = v_{rel} \\times dm/dt$.',
          'Compute: $F = 2000 \\times 2.5 = 5{,}000$ N.',
          'Now, the second law reads $a = F/m$ — and m falls as fuel leaves.',
          'So, the same 5,000 N pushes an ever-lighter rocket, and the acceleration climbs without pause.',
          'Check: the ledger view — gas thrown down at 2000 m/s, rocket pushed up — is conservation of momentum wearing a nozzle.',
        ], answer: 'F = 5,000 N; a grows as m falls', figures: [{ caption: "The rocket's momentum ledger: gas thrown down at 2000 m/s and 2.5 kg/s buys 5,000 N of upward thrust.", svg: pf4HSvg(460, 290, 'Rocket diagram: the rocket is pushed up as exhaust gas is thrown down at 2000 m/s at a rate of 2.5 kg per second; the ledger reads thrust = 2000 × 2.5 = 5,000 N, and the acceleration grows as the rocket mass falls', [
          pf4HTxt(230, 26, 'The rocket ledger: gas down, rocket up', 12.5, cH.tealInk, 'middle', '700'),
          // the upward thrust arrow
          pf4HArrow(140, 130, 140, 60, cH.green, 3),
          pf4HTxt(140, 48, 'rocket up', 10.5, cH.green, 'middle', '700'),
          // the rocket: nose, body, window, fins
          `<polygon points="196,60 264,60 230,38" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>`,
          pf4HBox(196, 60, 68, 84, cH.panel, cH.ink, 4),
          pf4HCircle(230, 94, 9, cH.white, cH.ink, 2),
          `<polygon points="196,144 196,166 176,166" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>`,
          `<polygon points="264,144 264,166 284,166" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>`,
          // exhaust arrows, down and outward
          pf4HArrow(206, 170, 170, 214, cH.orange, 3),
          pf4HArrow(254, 170, 290, 214, cH.orange, 3),
          pf4HTxt(312, 204, 'gas: 2.5 kg/s', 10.5, cH.orange, 'start', '700'),
          pf4HTxt(312, 222, 'at 2000 m/s, down', 10.5, cH.orange, 'start'),
          // the thrust ledger
          pf4HBox(76, 229, 308, 30, cH.panel, cH.sep, 6),
          pf4HTxt(230, 249, 'thrust F = 2000 m/s × 2.5 kg/s = 5,000 N', 11, cH.ink, 'middle', '700'),
          pf4HTxt(230, 276, 'as fuel burns, m falls — so a = F/m keeps growing', 10.5, cH.ink),
        ]) }] },
        { q: 'The same momentum change of 10 kg m/s is delivered twice: once in a 0.02 s catch and once in a 0.5 s crash-mat landing. Compare the average forces and state the lesson.', solution: [
          'Split: the same $\\Delta p = 10$ kg m/s, two very different contact times.',
          'Take the catch: $F_{avg} = 10/0.02 = 500$ N.',
          'Take the mat: $F_{avg} = 10/0.5 = 20$ N.',
          'So, stretching the contact by a factor of 25 cuts the force by a factor of 25.',
          'Hence, impulse fixes WHAT changes; the contact time fixes HOW HARD it lands — the whole art of padding.',
        ], answer: '500 N vs 20 N — same Δp, 25× the time, one twenty-fifth the force' },
      ] },
    ] },
  ],
}
