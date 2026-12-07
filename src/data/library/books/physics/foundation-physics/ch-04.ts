import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 4 "Force and Newton's Laws" (CLOSED COMPLETE
 * by PHYSICS RUN 6, 2026-12-07 — the physics lane's whole-chapter swarm, one
 * lesson per seat, ALL SIX SEATS GREEN ON FIRST LAUNCH — the lane's first
 * fully-clean swarm after the RUN 5 empty-response wall).
 *
 * The six seats fold the 13 plannedLessons titles into an honest 6-lesson
 * spine: 4.1 'Inertia and the First Law' (pf401 — 11/11 + 56/56, folds
 * Inertia and the First Law; the bus/belt 300 N, two-string snap and
 * coin-card registers); 4.2 'F = ma and Action-Reaction' (pf402 — 11/11 +
 * 56/56, folds Common Formulae + Rocket Propulsion: the F = dp/dt
 * derivation, impulse, the recoil register and the thrust ledger); 4.3
 * 'The Free-Body Ledger' (pf403 — 11/11 + 56/56, folds The Free-Body
 * Ledger + Representation of Tension Force in Different Situations: the
 * common-force census, Lami's knot, the elevator ladder); 4.4 'Friction at
 * First Pass' (pf404 — 11/11 + 56/56, folds Friction at First Pass +
 * Analyzing Frictional Force While Walking + Static Friction and Windshield
 * Wipers: the f-F graph, the self-adjusting ladder, angle of repose); 4.5
 * 'Blocks, Planes and Pulleys' (pf405 — 11/11 + 56/56, folds
 * Inclined-Plane Problems + Minimum Force Required to Move a Block +
 * Analysis of Frictional Force Between Two Blocks in Contact + Rolling of
 * an Object Without Net External Force + Pull is Easier Than Push); 4.6
 * 'The Chapter in One Register' (pf406 — 10/10 + 56/56, the chapter
 * review: the 15-row formula wall, the classic five, the misconception
 * sweep).
 *
 * THE PIN REGISTER: docs/research/pf-ch04-wip (pin_check_pf4.py 66/66
 * GREEN before any prose; the six seat harnesses v-pf401..406 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cG/
 * pf4GSvg..cL/pf4LSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts. g = 10 m/s² stated openly in every seat (the school
 * register); the amendment-15 superscript law holds (every power in plain
 * fields renders as the Unicode superscript; KaTeX carets only in math).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 ch.6 'Newton's Laws of Motion (Without Friction)' (Drive
 * P1 file 6, id 1Bkjg6YsxbLmrMLWKCsuBA-uyMeXWLllE, 71 MB scan, 90 pp;
 * pages 1-28 rendered 100 DPI and VLM-extracted in five batches; the bank
 * at docs/research/pf-ch04-wip/p1-ch6-ref.txt) + Cengage P1 ch.7 'Newton's
 * Laws of Motion (With Friction)' (Drive P1 file 7, id
 * 1k-TqAKidT7NsEsDL4GdOTn31n3TC644P, 57 MB, 71 pp; pages 1-20 extracted in
 * four batches; the bank at p1-ch7-ref.txt) + the NCERT class 9 ch.9
 * 'Force and Laws of Motion' and class 11 ch.5 'Laws of Motion' registers
 * (internet-verified) — logged in SOURCE_LOG.md (physics-pf-ground-ch04).
 */


const cG = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fG = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf4GSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4GTxt = (x: number, y: number, s: string, size = 13, color = cG.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fG}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4GLine = (x1: number, y1: number, x2: number, y2: number, color = cG.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4GBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4GCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4GArrow = (x1: number, y1: number, x2: number, y2: number, color = cG.ink, w = 2.5): string =>
  pf4GLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf401: Lesson = {
  id: 'pf-inertia-and-the-first-law',
  number: '4.1',
  title: 'Inertia and the First Law',
  concepts: ['force', 'inertia', "Newton's first law", 'inertial frame', 'equilibrium', 'contact and field forces', 'mass as the measure of inertia'],
  objectives: [
    'Define force as the push or pull of an interaction, classify the school set into contact and field forces, and give an everyday example of each',
    'State Newton\u2019s first law exactly, and explain why rest and uniform motion are equivalent states that need no force to sustain them',
    'Predict, using the three dresses of inertia, which way loose objects and passengers move when a vehicle starts, brakes, turns or is struck',
    'Distinguish inertial from non-inertial frames, and apply the equilibrium condition of zero net force to bodies at rest and in uniform motion',
  ],
  prerequisites: ['pf-motion-graphs-read-honestly'],
  sources: ['cengage-p1-newton-nofriction', 'ncert-class9-force-laws'],
  blocks: [
    { kind: 'heading', text: 'Describing Motion Is Not Explaining It' },
    { kind: 'para', text: 'Chapter 3 taught you to describe motion with complete honesty: position, velocity and acceleration, the three graphs, slopes read for what they are and areas counted with their signs. The lesson on reading motion graphs honestly (pf-motion-graphs-read-honestly) trained one skill above all — to look at a velocity-time line bending downward and say "this body is slowing, at so many metres per second squared", without once asking why the bend is there. Description was the whole contract, and it was enough for its chapter. But a physics book that only describes is a catalogue rather than an explanation, and the description has been pointing at a question it cannot answer by itself: the slope of a velocity-time graph tells you THAT acceleration happened, never WHAT made it happen. This chapter takes up that question. The cause of changes in motion is the subject of the whole of mechanics, and its answer begins with this lesson.' },
    { kind: 'para', text: 'The question "what produces acceleration?" carries a famous wrong answer that held the field for centuries. Everyday experience seems to say that a moving thing needs a push to keep going: stop rowing and the boat coasts to a halt; stop pedalling and the bicycle rolls to rest; set a stone sliding on the ground and it gives up within a few strides. From evidence like this, Aristotle concluded that a force is required to KEEP a body moving — and the conclusion is wrong. It is wrong not because the observation was false but because the observer forgot to book the invisible hand of friction and drag, quietly draining the motion away in every case he watched. The correct statement is very nearly the opposite: no force at all is needed to keep motion going; force is needed only to CHANGE motion. Getting from the wrong statement to the right one took the work of Galileo and then Newton, and it is one of the great turns in the history of science.' },
    { kind: 'para', text: 'One convention before the physics begins. Throughout this chapter we take the acceleration of free fall as g = 10 m/s² — the school register value, adopted openly and used everywhere so that the arithmetic stays clean. Wherever a weight is needed, it is the mass multiplied by this g: the 2 kg mass you will meet later in this lesson weighs exactly 20 N in our register. Pin that convention now, because every number in the chapter leans on it, and because stating one\u2019s rounding openly is the first habit of honest quantitative work.' },

    { kind: 'heading', text: 'What a Force Is' },
    { kind: 'para', text: 'In the language of physics a force is a push or a pull, and every force is an interaction: it arises when one body acts on another, and it makes no sense to speak of a force belonging to a lonely object in an empty universe. Kick a ball and your foot and the ball interact through their brief contact; the ball also interacts with the Earth through gravity, with the air through drag, and with the grass through friction. Each interaction supplies forces, and the full story of the ball\u2019s motion is written by all of them together. So the first question of every mechanics problem is a census question: which bodies are interacting with the one I am watching, and what does each of them do to it?' },
    { kind: 'callout', tone: 'definition', title: 'Force — the working definition', text: 'A force is a push or a pull exerted on one body by another body through their interaction. Force is a vector: it has magnitude (measured in newtons, N), direction and line of action. A single body can be pushed and pulled by several others at once, and the effect is decided by the vector sum of them all — the net force.' },
    { kind: 'para', text: 'What does a force DO when it acts? The school answer lists four jobs, and the honest version of each carries the small phrase "or tries to". A force may set a stationary body moving — or try to. It may stop a moving body — or try to. It may bend a moving body\u2019s path into a curve — or try to. And it may change a body\u2019s shape, stretching, squeezing or bending it whether or not the body ever goes anywhere. The qualifier is not decoration. Push a wall as hard as you like: your push is a perfectly real force, it succeeds in moving nothing at all, and it still changes the wall\u2019s shape by an amount too small to see. Force and motion are not cause and guaranteed effect; force is an attempt, and the state of the body decides what the attempt achieves.' },
    { kind: 'list', items: [
      'Move: a force can make a stationary body start moving — or try to, as a push tries against a parked truck.',
      'Stop: a force can bring a moving body to rest — or try to, as brakes do while the brake pads still grip.',
      'Turn: a force can change the direction of motion — or try to, as a side wind tries against a steady cyclist.',
      'Deform: a force can change a body\u2019s shape — stretch a spring, squeeze a sponge, bend a ruler — whether or not the body moves at all.',
    ] },
    { kind: 'para', text: 'The list quietly separates two questions that beginners blur: whether a force acts, and whether the force succeeds. A force acts whenever the interaction exists — your hand on the wall, the rope on the sledge, the Earth on every gram of you. Whether it succeeds in moving, stopping or turning the body depends on all the OTHER forces acting at the same time. When several forces cancel each other exactly, the body does not change its state at all, even though every one of those forces is fully real. This is why the first law, when it arrives, will speak not of "a force" but of an external UNBALANCED force: the word unbalanced carries the whole work of deciding whether the pushes and pulls leave anything left over after the cancelling is done.' },
    { kind: 'para', text: 'Forces come in two families, sorted by how they reach the body they act on. Contact forces act only while the touching lasts: the tension in a rope towing a sledge exists only because rope and sledge are knotted together; the normal reaction of a table pushing up on a book exists only because the book presses down on the table; friction between a shoe and the floor exists only while the two surfaces grip. Break the contact — cut the rope, lift the book, step off the ground — and the force vanishes that very instant. Field forces need no contact at all: the Earth pulls a dropped coin from the moment it leaves your fingers, and a rubbed comb pulls a speck of paper across a gap of empty air. Gravity and the electrostatic force act across space, which is why they are drawn from bodies that never touch.' },
    { kind: 'table', caption: 'The two families of force at school level', head: ['Family', 'Members', 'How it reaches the body', 'Everyday example'], rows: [
      ['Contact force', 'tension, normal reaction, friction', 'only while the touching lasts', 'the normal reaction holding a book level on a table'],
      ['Field force', 'weight (gravity), electrostatic force', 'across empty space, no contact needed', 'the Earth pulling a dropped coin down before it touches anything'],
    ] },
    { kind: 'para', text: 'The two families differ in reach, not in character: both are pushes or pulls, both are vectors, both add by the same rules. The distinction still matters, because it disciplines your bookkeeping. When you list the forces on a body, each entry must name its giver: "the tension of the rope on the sledge", "the normal reaction of the road on the tyre", "the weight — the gravitational pull of the Earth on the load". A force with no named giver is a bookkeeping error, the commonest one in beginner scripts, and it usually masquerades as "the force of motion" — a phrase naming a giver that does not exist, because motion is a state, not an interaction. There is no force of motion. There are only forces of interaction, and the state of motion is their consequence.' },
    { kind: 'para', text: 'Weight deserves its own careful paragraph, because it appears in every problem of the chapter. The weight of a body is the gravitational force the Earth exerts on it, computed as the mass times g: a 2 kg mass weighs 2 \u00d7 10 = 20 N in our register. Notice the units doing their job: the mass, in kilograms, is how much matter there is; the weight, in newtons, is how hard the Earth pulls on that matter. Confusing the two is the classic slip — a market stall that sells you "a kilo of weight" is selling you a mass, and the Earth supplies the pull for free. In every free-body sketch of this chapter, the weight arrow points straight down from the centre of the body, with size mg, no matter what the body is doing at the time.' },
    { kind: 'para', text: 'Finally, the tool that collects all the pushes and pulls into one number: the net force, sometimes called the resultant. When a body feels several forces at once, each is drawn as an arrow and the arrows are added vector-wise; the single arrow that survives the addition is the net force. A sledge pulled forward by its rope and held back by friction carries two horizontal arrows fighting each other; if they are equal in size, nothing is left over and the net force is zero, while if the rope wins, the leftover points forward and the sledge gains speed. The whole of the first law — and the whole of the next lesson — is about this leftover: what it does, and how big it must be to do a given job. Learn to see the arrows cancelling and the leftover surviving, and half of mechanics is already in your eye.' },

    { kind: 'heading', text: 'Inertia: The Three Dresses' },
    { kind: 'para', text: 'Now the property that gives this lesson its name. Inertia is the resistance a body offers to any change in its state of rest or of uniform motion: the tendency, built into matter itself, to keep doing whatever it is already doing. A body at rest stays put unless something pushes it; a body in motion keeps the same speed along the same line unless something interferes. The word comes from the Latin for idleness, which is something of a slander — inertia is not laziness but steadiness, the deep conservatism of matter. Every demonstration of the first law is a demonstration of inertia, and school physics dresses the property in three costumes, one for each state it defends: rest, motion and direction.' },
    { kind: 'para', text: 'First costume: inertia of rest, the resistance to STARTING to move. The canonical witness is the bus. When a stationary bus starts forward suddenly, its standing passengers lurch toward the rear — and the honest description is told in the ground frame. The passengers\u2019 bodies were at rest; when the bus moves off, their feet go with the accelerating floor, but their upper bodies, not yet pushed by anything, stay at rest. Nothing throws them backward. The bus simply moves forward out from under them, and relative to the bus they lean back. The passenger\u2019s cry "I was thrown backward" is true in the bus\u2019s frame and false in the ground frame — a distinction that will earn a whole section of its own before this lesson ends.' },
    { kind: 'para', text: 'The same costume is worn by the oldest trick in the dinner-table repertoire: a coin on a card balanced across the mouth of a glass. Strike the card sharply and the card flies away while the coin drops straight into the glass. The card was the only thing touching the coin; the brief friction between card and coin drags the coin forward a little, but the strike is over so quickly that the coin barely acquires any speed before its support is gone. Left with nothing under it, the coin simply falls — it was never really moved at all. Exactly how little speed the coin acquires is worth computing, and this lesson does compute it, in a worked example near the end; the answer is the whole secret of the trick.' },
    { kind: 'para', text: 'Second costume: inertia of motion, the resistance to STOPPING. Jump off a moving train and your feet land on the platform and stop, but the rest of you keeps the train\u2019s speed: you fall forward onto your face unless you run a few steps ahead of your own landing. Athletes exploit the same property on purpose — the long jumper\u2019s run-up is the deliberate purchase of a stock of motion, and at the take-off board there is nothing left to do but trade that horizontal speed for distance, because the body will carry it forward whether or not the jumper\u2019s legs keep up. Motion, once had, is kept. That is the whole costume, and it is why coming to rest is as much a change — and as much a job of work — as getting started.' },
    { kind: 'para', text: 'Third costume: inertia of direction, the resistance to TURNING. Mud flying off a rotating wheel is the standard picture, and Figure 1 records it. At the instant a fleck loses its grip on the rim, it has a definite velocity along the tangent — pointing the way the rim itself was moving at that point — and with the grip gone, the fleck keeps that straight-line velocity. Numbers make it concrete: a wheel whose rim sits 0.5 m from the axle and spins at 4 rad/s carries its rim along at 0.5 \u00d7 4 = 2 m/s, so every departing fleck leaves along the tangent at 2 m/s — never out along the spoke, never in a spiral. The same costume explains the car rounding a bend: the passengers slew "outward", which in the honest ground-frame telling means their bodies continue straight while the car curves underneath them.' },
    { kind: 'figure', caption: 'Inertia in its three dresses: a bus starts and its standing rider lurches toward the rear; mud leaves a spinning wheel (rim 0.5 m at 4 rad/s) along the tangent at 2 m/s; a jumper leaving a moving train carries the train\u2019s speed forward.', svg: pf4GSvg(680, 240, 'Three-panel inertia strip: a bus starts forward and a standing passenger lurches backward; mud flies off a spinning wheel tangentially at 2 m/s; a person jumping from a moving train keeps moving forward.', [
      pf4GTxt(340, 30, 'Inertia in three dresses', 16, cG.tealInk, 'middle', '700'),
      pf4GTxt(340, 46, 'one law, three everyday witnesses', 10.5, cG.ink),
      pf4GBox(10, 60, 210, 150, cG.paper, cG.sep, 10),
      pf4GBox(235, 60, 210, 150, cG.paper, cG.sep, 10),
      pf4GBox(460, 60, 210, 150, cG.paper, cG.sep, 10),
      // panel 1 — inertia of rest
      pf4GTxt(115, 78, 'INERTIA OF REST', 11, cG.tealInk, 'middle', '700'),
      pf4GLine(20, 182, 205, 182, cG.ink, 1.5, '6 4'),
      pf4GBox(35, 122, 115, 48, cG.panel2, cG.orange, 6),
      pf4GCircle(62, 174, 8, cG.ink),
      pf4GCircle(122, 174, 8, cG.ink),
      pf4GCircle(70, 132, 5, cG.tealInk),
      pf4GLine(70, 137, 82, 162, cG.tealInk, 3),
      pf4GArrow(102, 130, 84, 130, cG.red, 2.5),
      pf4GTxt(115, 155, 'bus', 10, cG.ink),
      pf4GArrow(158, 146, 200, 146, cG.green, 2.5),
      pf4GTxt(179, 133, 'starts', 9.5, cG.green),
      pf4GTxt(115, 200, 'bus starts — rider thrown back', 9.5, cG.ink),
      // panel 2 — inertia of direction
      pf4GTxt(340, 78, 'INERTIA OF DIRECTION', 11, cG.tealInk, 'middle', '700'),
      pf4GCircle(315, 148, 34, cG.panel2, cG.ink, 3),
      pf4GCircle(315, 148, 5, cG.ink),
      pf4GLine(315, 114, 315, 182, cG.ink, 1.5),
      pf4GLine(281, 148, 349, 148, cG.ink, 1.5),
      `<path d="M 288 180 A 42 42 0 0 1 288 116" fill="none" stroke="#0d9488" stroke-width="2.5"/>`,
      `<circle cx="288" cy="116" r="3.5" fill="#0d9488"/>`,
      pf4GTxt(276, 178, 'spins', 9.5, cG.teal, 'end'),
      pf4GCircle(315, 114, 4, cG.red),
      pf4GArrow(323, 114, 405, 114, cG.red, 2.5),
      pf4GTxt(340, 101, 'mud leaves tangentially at 2 m/s', 9.5, cG.red),
      pf4GTxt(340, 200, 'rim 0.5 m \u00d7 4 rad/s = 2 m/s', 9.5, cG.ink),
      // panel 3 — inertia of motion
      pf4GTxt(565, 78, 'INERTIA OF MOTION', 11, cG.tealInk, 'middle', '700'),
      pf4GLine(470, 180, 660, 180, cG.ink, 1.5, '6 4'),
      pf4GBox(472, 101, 66, 77, cG.panel2, cG.orange, 6),
      pf4GCircle(490, 174, 6, cG.ink),
      pf4GCircle(520, 174, 6, cG.ink),
      pf4GTxt(505, 142, 'train', 10, cG.ink),
      pf4GCircle(560, 120, 5.5, cG.tealInk),
      pf4GLine(560, 126, 568, 148, cG.tealInk, 3),
      pf4GArrow(580, 126, 634, 126, cG.red, 2.5),
      pf4GTxt(630, 146, 'forward', 9.5, cG.red),
      pf4GTxt(565, 200, 'jumper keeps the train\u2019s speed', 9.5, cG.ink),
    ]) },
    { kind: 'para', text: 'Figure 1 deserves a second, careful look, because each panel is the same law wearing a different state. In the first panel the state defended is rest; in the second, direction; in the third, motion. Nothing in the three scenes is "thrown" anywhere — in every case some other body (the floor, the wheel, the train) changes its own motion, and the watched body simply fails to follow. That failure is the diagnostic habit to build. When something lurches, ask first "what changed its motion around it?", and only then "what force acted on IT?". Very often the honest answer to the second question is "almost none", which is exactly why the lurch was visible in the first place.' },
    { kind: 'para', text: 'Which bodies put up the best fight? The measure of inertia is mass. A loaded cart resists being started more than an empty one, and — the part beginners forget — it resists being STOPPED more, too: the same heaviness that ignored your first push ignores your braking just as stubbornly. Mass is not weight. Weight is the Earth\u2019s pull on the matter, and it would differ around a stronger or weaker planet; the mass — the quantity of matter, the sluggishness itself — travels unchanged anywhere you take it. Inertia is measured in kilograms, on the same balance that measures mass, because they are the same property seen from two sides: how much matter there is, and how much that matter declines to change its state.' },
    { kind: 'callout', tone: 'insight', title: 'One property, three costumes', text: 'Inertia of rest, of motion and of direction are not three properties but one: the refusal of a body to change its state, whatever that state is. The starting state differs from scene to scene — at rest, in uniform motion, in steady rotation with a wheel — and the refusal is identical. Exam questions reward naming the costume precisely, but remember as you name it that you are always citing the same law.' },

    { kind: 'heading', text: 'The First Law, Verbatim' },
    { kind: 'callout', tone: 'theorem', title: 'Newton\u2019s first law — the statement to reproduce exactly', text: 'A body continues in its state of rest or of uniform motion in a straight line unless acted upon by an external unbalanced force.' },
    { kind: 'para', text: 'Every word of the statement carries load, and the exam habit is to quote it exactly and then explain two or three of its words. Continues: the body keeps its state on its own, with no sustaining cause — persistence is the default, not a miracle. State of rest or of uniform motion in a straight line: the law protects exactly two states, and notice that they are the same state seen from different vantage points — a body at rest in one frame is in uniform motion in another, an equivalence this lesson will honour in its own section. Unless: the single escape from persistence. Acted upon by an external unbalanced force: the escape hatch has two locks, and each lock fails often enough in beginner scripts to deserve its own paragraph.' },
    { kind: 'para', text: 'The first lock is external. Internal forces — one part of a system pushing on another part — cannot change the state of the system as a whole. You cannot drive a car forward by pushing on its windscreen from the inside: your palms push the windscreen forward and the windscreen pushes you back, both pushes are internal to the car-plus-you, and they cancel in the ledger of the whole. Only a force from OUTSIDE the system — the road pushing on the tyres, the Earth pulling on the body — counts toward the "unless". When the law says external, it is telling you to draw the boundary of your system first, and then hunt only for the forces that cross that boundary.' },
    { kind: 'para', text: 'The second lock is unbalanced. A body can be loaded with forces — a book carries its weight and the table\u2019s upward push from the moment it lands — and still change nothing, because the forces cancel to nothing left over. The law\u2019s escape hatch does not open for "a force acting"; it opens only for a NET force, the leftover after all the cancelling. This one word retires the oldest misconception in the subject: motion does not need a cause, only CHANGE of motion does. A body already moving uniformly is, by the law\u2019s own bookkeeping, in exactly the same privileged state as a body at rest — entitled to continue forever until something unbalanced intervenes.' },
    { kind: 'table', caption: 'Reading the law, phrase by phrase', head: ['Phrase', 'What it asserts', 'What it rules out'], rows: [
      ['continues in its state', 'persistence is the default; no sustainer is needed', 'the ancient claim that motion requires a mover'],
      ['rest or uniform motion in a straight line', 'exactly two protected states, equivalent to each other', 'curved or speeding-up motion persisting on its own'],
      ['external', 'only forces crossing into the system count', 'self-acceleration by internal pushes'],
      ['unbalanced', 'the net leftover must be non-zero', 'balanced forces being credited with changing motion'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'From Galileo\u2019s ramps to Newton\u2019s page', text: 'Galileo seeded the law with a thought experiment: a ball released on a downward slope speeds up, on an upward slope slows down, and — reasoned to its limit — on a perfectly level, perfectly frictionless plane would do neither, but run on forever at whatever speed it had. Newton printed the mature statement as the first of his three laws of motion in the Principia of 1687, the book that founded classical mechanics. Between the ramp and the page the insight changed hands: persistence stopped being an accident of slopes and became a LAW of matter itself.' },
    { kind: 'para', text: 'It is worth living inside the equivalence once, because it is the part of the law that feels most wrong. To the question "why does the puck keep sliding?", the law answers with a question of its own: "why would it stop?" Nothing in the physics of an ideal frictionless puck distinguishes its state from rest; both are states of zero acceleration, and zero acceleration is the natural condition of matter. Your everyday instinct — that things run down — is an instinct about friction and drag, which are forces, present almost everywhere on this planet, quietly unbalancing every sliding thing toward rest. The first law was hard to find precisely because the Earth is so well stocked with friction that almost nothing on it ever gets the chance to display its natural persistence.' },
    { kind: 'example', title: 'The bus brakes: why the belt must pull 300 N', steps: [
      'Split: the bus brakes from 20 m/s to rest in 4 s, so its deceleration is $a = 20/4 = 5$ m/s² — a number for the bus, not yet for the passenger.',
      'Take the passenger alone: with no belt and a frictionless seat, the first law leaves them at 20 m/s while the bus slows beneath them — they slide forward at 20 m/s relative to the bus.',
      'Now, the belt: to decelerate WITH the bus — at the same 5 m/s² — the passenger needs a backward net force, and the belt is the only thing on the scene positioned to supply it.',
      'So, the belt force is $F = 60 \\times 5 = 300$ N for the 60 kg passenger — the arithmetic of the second law, previewed here because the first law is what explains why any force at all is needed.',
      'Check: without the belt the required force is zero — and the passenger keeps 20 m/s all the way into the windscreen, which is the first law\u2019s way of writing the accident report.',
    ], answer: 'deceleration 5 m/s²; a 60 kg passenger needs a 300 N belt force' },
    { kind: 'para', text: 'The 300 N is not a detail of car design; it is the first law made hardware. Belts, headrests, crumple zones — every one of them is an engineer paying respect to the fact that unbelted bodies keep their state while the vehicle changes its. A headrest, for instance, exists because in a rear-end shunt the car and your torso are shoved forward while your head, per the law, is not — the headrest is the pillow that brings your head along with the rest of you. And notice the honest division of labour between the laws in the worked example: the first law told us THAT a force must come from somewhere; it is silent on the size. The size came from mass times deceleration, 60 \u00d7 5 = 300 N — the second law\u2019s formula doing a walk-on part one lesson early. The next lesson gives it top billing.' },

    { kind: 'heading', text: 'The Two-String Snap' },
    { kind: 'para', text: 'The dinner table hosts the sharpest demonstration of inertia in the whole chapter. Hang a 2 kg mass from the ceiling by string A; tie string B below the mass and pull it downward. Pull slowly and steadily, and string A snaps. Give string B a sudden, hard jerk instead, and string B snaps — same mass, same strings, same direction of pull, opposite victim. The trick earns a place in every mechanics course because the two endings are decided by the two halves of the first law: equilibrium in the steady case, persistence of rest in the jerk. Figure 2 draws the setup with both endings labelled and the tension ledger written out.' },
    { kind: 'figure', caption: 'The two-string snap: a steady pull makes string A carry string B\u2019s tension plus the 20 N weight of the 2 kg mass, so A breaks first; a sudden jerk breaks B, because the mass\u2019s inertia stops the pull from reaching A.', svg: pf4GSvg(680, 330, 'Two-string experiment: a 2 kg mass hangs from string A fixed to a ceiling, with string B and a downward pull below it; the steady-pull ledger reads tension A = tension B + Mg, so tension A exceeds tension B by 20 N and string A snaps, while a sudden jerk snaps string B because the mass cannot move at once.', [
      pf4GTxt(340, 30, 'The two-string snap', 16, cG.tealInk, 'middle', '700'),
      pf4GTxt(340, 46, 'same pull, two endings — inertia picks the victim', 10.5, cG.ink),
      pf4GBox(150, 70, 180, 14, cG.panel, cG.ink, 3),
      pf4GTxt(240, 80, 'rigid support', 9.5, cG.ink),
      pf4GLine(240, 84, 240, 150, cG.ink, 2.5),
      pf4GTxt(252, 120, 'string A', 10.5, cG.tealInk, 'start'),
      pf4GBox(210, 150, 60, 44, cG.panel2, cG.orange, 6),
      pf4GTxt(240, 176, 'M = 2 kg', 11, cG.ink),
      pf4GLine(240, 194, 240, 258, cG.ink, 2.5),
      pf4GTxt(252, 230, 'string B', 10.5, cG.tealInk, 'start'),
      pf4GBox(226, 258, 28, 16, cG.panel, cG.ink, 4),
      pf4GArrow(240, 280, 240, 306, cG.amber, 3),
      pf4GTxt(262, 296, 'pull', 10, cG.amber, 'start'),
      pf4GTxt(196, 110, 'steady pull breaks A', 10, cG.teal, 'end'),
      pf4GArrow(206, 106, 230, 98, cG.teal, 2),
      pf4GTxt(196, 226, 'sudden jerk breaks B', 10, cG.orange, 'end'),
      pf4GArrow(206, 222, 230, 232, cG.orange, 2),
      pf4GBox(400, 92, 260, 122, cG.paper, cG.sep, 10),
      pf4GTxt(530, 114, 'the tension ledger', 12.5, cG.tealInk, 'middle', '700'),
      pf4GTxt(530, 138, 'steady pull: tension A = tension B + Mg', 10, cG.ink),
      pf4GTxt(530, 158, 'tension A \u2212 tension B = Mg = 20 N', 10, cG.ink),
      pf4GTxt(530, 178, 'A rides 20 N above B — it goes first', 10, cG.ink),
      pf4GTxt(530, 198, 'a jerk: B snaps before M can move', 10, cG.ink),
    ]) },
    { kind: 'para', text: 'The steady case is pure equilibrium, and it is worth deriving in full because it is the template for every hanging-mass problem in the rest of the book. In the steady pull nothing accelerates: the mass hangs still, the strings stretch a little and settle, and the bookkeeping must balance. String A has to hold up the weight Mg of the mass AND pass along the pull that string B transmits downward; string B carries only the pull itself. Whatever the pull\u2019s size, string A rides exactly Mg above string B — and with M = 2 kg and g = 10 m/s², that margin is 20 N. So as the steady pull climbs toward the strings\u2019 limits, the upper string always arrives first. The derivation below writes the argument the way an examiner wants to see it.' },
    { kind: 'derivation', title: 'Why the steady hand breaks A', statement: 'A 2 kg mass hangs from string A; string B hangs below it and carries a slowly increasing downward pull. Show which string carries more tension, and by how much.', steps: [
      { label: 'Balance the hanging mass', formula: 'T_A = T_B + Mg', explanation: 'In the steady case the mass hangs without accelerating, so the forces on it cancel: string A pulls up with $T_A$, while string B and the weight pull down with $T_B$ and $Mg$ together.' },
      { label: 'Insert the register numbers', formula: 'Mg = 2 \\times 10 = 20\\ \\text{N}', explanation: 'With M = 2 kg and g = 10 m/s², the weight is 20 N — the constant extra load that string A alone must carry on top of everything string B feels.' },
      { label: 'Read the margin', formula: 'T_A - T_B = Mg = 20\\ \\text{N}', explanation: 'Subtracting the two tensions, string A sits exactly 20 N above string B at every stage of a steady pull, so A is always nearer its breaking point.' },
    ], result: 'String A carries 20 N more than string B at every stage of a steady pull — so the steady hand always breaks the upper string, A.' },
    { kind: 'para', text: 'The jerk is the costume change. When you yank string B downward suddenly, the bottom end of B moves fast — but the 2 kg mass, sovereign of its own state of rest, does not move in the same instant: matter takes time to accelerate, and the harder the jerk, the less time it gets. During that brief window string B stretches toward its hand-imposed limit while the mass has barely budged; string A, which feels only what the mass transmits, never sees the full jerk at all. B snaps first, and the mass drops almost unmoved. The tablecloth trick is the same physics wearing good china: the cloth is yanked, the crockery — at rest, and asked to move through only a few milliseconds of friction — declines, and stays. The card-and-coin of the opening sections is the same trick at pocket scale. One law, every table.' },
    { kind: 'example', title: 'The two-string snap, both endings', steps: [
      'Split: two cases to run — the steady pull and the sudden jerk — same setup, different victim.',
      'Steady: the mass stays in equilibrium, so $T_A = T_B + Mg$; with $M = 2$ kg and $g = 10$ m/s², $T_A - T_B = 20$ N, and the upper string A breaks first.',
      'Jerk: the mass\u2019s inertia of rest stops the jerk from transmitting through it; string B takes the whole pull while A sees almost nothing, so B breaks.',
      'Check: the two endings are the two halves of the first law — equilibrium decides the steady case, persistence of rest decides the jerk.',
    ], answer: 'steady breaks A (it rides 20 N above B); a jerk breaks B' },

    { kind: 'heading', text: 'Frames Where the Law Holds' },
    { kind: 'para', text: 'The first law contains a quiet clause we have been circling since the bus: "continues in its state" — but continues according to WHOM? The passenger "thrown backward" in the starting bus is, in the ground frame, not thrown anywhere at all: they stand nearly still while the bus accelerates forward. In the bus\u2019s own frame they genuinely accelerate backward with no visible force acting. The law cannot hold in both tellings — and this is not a defect but a discovery. The first law SELECTS the frames in which it is true. A frame in which a body with zero net force moves in a straight line at constant speed — rest counting as the zero-speed case — is called an inertial frame. In inertial frames, and only in them, the first law holds.' },
    { kind: 'para', text: 'Inertial frames come in families. Take one inertial frame and glide past it at any constant velocity — a train running a smooth 25 m/s along a straight track — and every body that moves uniformly in the first frame also moves uniformly in yours: adding a constant velocity changes no acceleration, and the law\u2019s bookkeeping survives untouched. So every frame moving at constant velocity relative to an inertial frame is inertial itself, and the family is infinite, all its members equally entitled to say "bodies persist". The 25 m/s train\u2019s cabin is as good a laboratory as the platform; a passenger asleep in a perfectly smooth, sealed cabin cannot tell from inside whether the train is moving at all. That equality of all uniform frames is one of the deepest facts in physics, and it will keep paying out for the rest of this book.' },
    { kind: 'para', text: 'Accelerate, and the entitlement is revoked. In a train braking at 2 m/s², the coffee in a cup tilts and heaps toward the front: in the train\u2019s frame, the free surface of the liquid acquires a slope and an acceleration with no force in sight, and the first law fails right there at the breakfast table. Step onto the platform and the failure becomes an honesty: the train slows under the coffee, the coffee keeps its forward motion as its state, and it piles against the cup\u2019s front wall exactly as the first law predicts. The law did not break; the frame did. A frame that accelerates relative to an inertial frame is non-inertial, and the mechanic\u2019s rule is simple: do your first-law bookkeeping in inertial frames, or first translate the story into one.' },
    { kind: 'para', text: 'Is the Earth inertial, then? Strictly, no — it rotates, and every point on its surface is accelerating — but for school-scale motions those accelerations are small enough to ignore, and the Earth\u2019s surface is a good APPROXIMATION to an inertial frame for every problem in this shelf. When precision demands better, physicists reach for frames tied to the distant stars. As for the deeper question — why inertial frames exist at all, and why they should be special — that fascinated Einstein, and the relativity chapters of the deep book own the full story. The one-line version is enough here: the first law defines the stages on which the rest of mechanics performs, and every result of the coming lessons is stated on those stages.' },

    { kind: 'heading', text: 'Equilibrium: Both Dresses' },
    { kind: 'para', text: 'The first law\u2019s working form is a single line, and it is the most-used equation of the rest of this book. When the vector sum of the external forces on a body is zero, the acceleration is zero; and when the acceleration is zero, the vector sum of the forces was zero. Zero net force and zero acceleration are two ledger readings of the same state, and the state wears two dresses: rest, which is called static equilibrium, and uniform motion in a straight line, which is called dynamic equilibrium. Nothing in the mathematics distinguishes the dresses — a body at rest and a body cruising at 20 m/s are the same entry in the ledger, both with nothing left over.' },
    { kind: 'equation', latex: '\\sum F = 0 \\quad\\Longleftrightarrow\\quad a = 0', note: 'The equilibrium condition: the vector sum of the external forces vanishes exactly when the acceleration vanishes. The two states it names are rest and uniform motion in a straight line.' },
    { kind: 'para', text: 'The dynamic dress is the one that fights intuition, so give it a full-length mirror. A 1500 kg car travelling at a constant 20 m/s on a level road is in equilibrium. Its engine is working — burning fuel, pushing the car forward through the tyres — and yet the NET force on the car is zero, because drag and rolling friction push back with exactly the same size. Motion at constant velocity needs no net force at all; the engine\u2019s entire output in the cruise is spent cancelling the resistance, newton for newton. This is the sentence to internalise: it takes no force to keep motion, only to change it — and a body already at 20 m/s on a frictionless road would hold 20 m/s forever with the engine switched off.' },
    { kind: 'para', text: 'The static dress is easier to trust and just as exact. The book on the table: weight down, normal reaction up, sum zero, rest preserved. The 2 kg mass in the steady-pull experiment: tension A up, tension B plus the 20 N weight down, sum zero — the very ledger you derived a section ago. Equilibrium never means "no forces act"; it means "nothing is left over". The book is loaded with two forces, the cruising car with four, and both sets cancel. Whenever a question says "at rest" or "constant velocity", it is handing you the equilibrium condition for free — the examiner\u2019s favourite gift, missed only by candidates who still believe that motion needs a cause.' },
    { kind: 'formula', name: 'First-law equilibrium condition', latex: '\\sum F = 0 \\iff a = 0', note: 'Zero net external force and zero acceleration are the same fact stated twice. Valid in inertial frames; it is the working form of the first law for every problem in this book.' },
    { kind: 'callout', tone: 'warn', title: 'The two traps around equilibrium', text: 'Trap one: "it moves, so a net force must act" — false; constant-velocity motion is equilibrium, as the 1500 kg car at a steady 20 m/s shows with its zero net force. Trap two: "net force zero, so no forces act" — also false; the cruising car still carries weight, normal reaction, engine push and drag, all cancelling. Zero net force is an accounting verdict, not an absence of forces.' },
    { kind: 'example', title: 'The coin on the card, in numbers', steps: [
      'Split: the coin\u2019s only horizontal force is the card\u2019s friction, 0.4 N, and it acts only while the card is beneath the coin — a contact window of 0.15 s.',
      'Take: the force times its window, divided by the mass, is the speed gained — $v = 0.4 \\times 0.15 / 0.02 = 3$ m/s for the 20 g coin.',
      'Check: 3 m/s is a strolling pace, and it is all the coin ever gets; the card itself departs with far more, in the same 0.15 s.',
      'So, when the card leaves, the coin is moving at 3 m/s and beginning to fall — and the glass collects it almost exactly where the card had sat.',
    ], answer: 'the coin is left at just 3 m/s' },
    { kind: 'para', text: 'Read that example as a lever on your intuition. The trick LOOKS like "the card was pulled out from under the coin", as if the removal were the active agent. The honest mechanics run the other way: the card was the only thing pushing the coin at all, it pushed briefly through friction, and when it left, the coin simply resumed the natural persistence of its state — which, having started nearly from rest, meant dropping almost straight down. Every "whip the support away" trick in physics — the tablecloth, the card, the snatched tablecloth\u2019s cousins in every restaurant — is the first law doing the acting while the audience applauds the magician\u2019s hand.' },

    { kind: 'heading', text: 'What the First Law Leaves for the Second' },
    { kind: 'para', text: 'Take stock of the stage this lesson built. Inertia names the property; mass measures it, in kilograms. Contact and field forces name the actors, and the net force — the leftover after the cancelling — is the quantity that matters. The first law itself splits the world\u2019s frames into inertial and non-inertial, and inside the inertial ones it guarantees exactly two free states: rest and uniform motion, the two dresses of equilibrium. What the law does NOT say is quantitative. It tells you that an unbalanced force changes motion, but not how much change a given force buys, nor how the answer depends on the body\u2019s mass. That silence is deliberate: it is the second law\u2019s business, and its arithmetic has already previewed itself twice in this lesson — the 300 N belt force, the 3 m/s coin — every time we quietly divided a force\u2019s effect by a mass.' },
    { kind: 'para', text: 'The second law also sharpens the measurement of inertia itself. Pull two trolleys with the same 10 N: the 2 kg one answers with $a = 10/2 = 5$ m/s², the 5 kg one with $a = 10/5 = 2$ m/s² — the heavier body changes its state more reluctantly under an identical force, which is precisely what "mass measures inertia" promised, now with numbers attached. And when the coming lessons want a single number for "quantity of motion", they will multiply mass by velocity: a 4 kg bowl sliding at 2.5 m/s carries $p = 4 \\times 2.5 = 10$ kg m/s of it. Both computations belong to the very next lesson — F = ma and Action-Reaction (pf-f-ma-and-action-reaction) — where force, mass and acceleration finally meet in one formula, and the causes of motion become a calculating science.' },
    { kind: 'para', text: 'The first law, for all its plain words, is the deeper half of the pair. It defines the frames, names the free states, and draws the line between motion that explains itself and motion that demands a cause. Everything that follows in this chapter — the second law\u2019s formula, the third law\u2019s pairing, momentum and its conservation — is bookkeeping performed on the stage this lesson built. Walk into the next lesson knowing exactly what a force must be to matter at all: external to the body, unbalanced against its rivals, and aimed at a piece of matter that was, until it arrived, perfectly content to continue.' },
    { kind: 'terms', items: [
      { term: 'force', def: 'A push or pull exerted on one body by another through their interaction; a vector with magnitude in newtons (N), direction and line of action.' },
      { term: 'inertia', def: 'The property of matter by which a body resists any change in its state of rest or of uniform motion.' },
      { term: 'inertia of rest', def: 'The costume inertia wears when the defended state is rest — the bus-start lurch, the coin left behind by the card.' },
      { term: 'inertia of motion', def: 'The costume inertia wears when the defended state is uniform motion — the forward fall of a jumper leaving a moving train.' },
      { term: 'inertia of direction', def: 'The costume inertia wears when the defended state is a straight-line path — mud leaving a spinning wheel along the tangent.' },
      { term: 'Newton\u2019s first law', def: 'A body continues in its state of rest or of uniform motion in a straight line unless acted upon by an external unbalanced force.' },
      { term: 'inertial frame', def: 'A frame in which the first law holds — zero net force means straight-line motion at constant speed; any frame moving at constant velocity relative to one is also inertial.' },
      { term: 'non-inertial frame', def: 'An accelerating frame, in which free bodies appear to accelerate with no force acting; the first law fails there, as the tilting coffee in a braking train shows.' },
      { term: 'equilibrium', def: 'The state of zero net force and zero acceleration — static when the body rests, dynamic when it moves uniformly in a straight line.' },
      { term: 'net force', def: 'The vector sum of all external forces on a body — the leftover after cancelling. Only an unbalanced, non-zero net force can change a state of motion.' },
      { term: 'mass', def: 'The measure of a body\u2019s inertia, in kilograms; the quantity of matter whose stubbornness the first law protects.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How the first law is examined', text: 'State-the-law questions demand the sentence verbatim — "external unbalanced force" is where the marks live. Conceptual traps come in three flavours: the lurch direction (name the costume, and answer in the ground frame), the constant-velocity body (net force zero, whatever its speed — the 1500 kg car at 20 m/s), and the frame question (constant velocity relative to an inertial frame keeps a frame inertial). Quote, name, justify — in that order.' },
    { kind: 'quiz', items: [
      { q: 'A stationary bus starts forward suddenly. Its standing passengers lurch toward the back of the bus because:', options: [
        'the floor pushes their feet backward as the bus moves off',
        'air resistance drags them backward once the bus gains speed',
        'their bodies stay at rest while the bus moves forward under them — inertia of rest',
        'the seat backs shove them rearward when the driver releases the brake',
      ], answer: 2, explain: 'Read it in the ground frame: the riders were at rest, and nothing has yet pushed their upper bodies, so they remain at rest while the floor accelerates forward beneath them. Relative to the bus they lean back; no backward force ever acts on them.' },
      { q: 'Mud flies off a wheel whose rim sits 0.5 m from the axle, spinning at 4 rad/s. The mud leaves the rim:', options: [
        'along the tangent to the rim, at 2 m/s',
        'straight out along the spoke, at 2 m/s',
        'along the tangent, but at 4 rad/s',
        'in an outward spiral, slowing as it goes',
      ], answer: 0, explain: 'At the instant of release the fleck keeps the velocity it had: 0.5 m \u00d7 4 rad/s = 2 m/s, directed along the tangent because that is the way the rim was moving. It then flies straight, subject only to gravity — inertia of direction in action.' },
      { q: 'A crate slides across a perfectly frictionless floor at constant velocity. The net force on the crate is:', options: [
        'a small forward force, just enough to keep it sliding',
        'equal to its weight, pointing straight down',
        'forward while it speeds up, and backward while it slows',
        'zero — its weight and the floor\u2019s normal reaction cancel, and nothing acts horizontally',
      ], answer: 3, explain: 'Constant velocity means zero acceleration, so by the first law the net force is zero. The crate still carries two real forces — weight down and normal reaction up — which cancel exactly; and with no friction, no horizontal force exists to change the sliding.' },
      { q: 'Mass is best described as the measure of a body\u2019s:', options: [
        'weight',
        'inertia',
        'volume',
        'pull on the Earth',
      ], answer: 1, explain: 'Mass quantifies how stubbornly a body resists changes to its state of rest or motion — its inertia. Weight is a force (mass times g), not the measure itself; the same mass resists identically anywhere, whatever the local weight reads.' },
      { q: 'A 2 kg mass hangs from string A fixed to the ceiling, with string B tied below it. A slow, steady downward pull on string B will break:', options: [
        'string B, because the pull reaches it first',
        'neither string, because the two tensions stay equal',
        'string A, because it carries the pull plus the 20 N weight of the mass',
        'both strings at the same instant',
      ], answer: 2, explain: 'In the steady case the mass hangs in equilibrium, so tension A = tension B + Mg, and with M = 2 kg at g = 10 m/s² the upper string rides 20 N above the lower. A reaches its breaking point first; only a sudden jerk reverses the verdict to B.' },
    ] },
    { kind: 'exercises', title: 'Practice — inertia and the first law', sets: [
      { level: 'L1', questions: [
        { q: 'Define inertia in one sentence, and name the quantity that measures it.', solution: [
          'Split: the definition needs the property, and the measure needs its unit.',
          'Take: inertia is the resistance a body offers to any change in its state of rest or of uniform motion.',
          'So, mass measures it — in kilograms — because a bigger mass is harder to start, harder to stop and harder to turn by the same effort.',
          'Check: the three costumes (rest, motion, direction) are this one resistance, seen from three different starting states.',
        ], answer: 'inertia = resistance to changes in rest or uniform motion; measured by mass, in kilograms' },
        { q: 'State Newton\u2019s first law exactly, and say which two words in it do the heaviest work — and why.', solution: [
          'Take the statement: a body continues in its state of rest or of uniform motion in a straight line unless acted upon by an external unbalanced force.',
          'Name the load-bearers: external — only forces crossing into the system count; unbalanced — the leftover after cancelling must be non-zero.',
          'So, "external unbalanced" guards the escape hatch: internal or balanced forces never change a body\u2019s state of motion.',
          'Check: quote the law verbatim in an exam; paraphrases lose the marks these two words carry.',
        ], answer: 'the law verbatim; the key words are external and unbalanced' },
      ] },
      { level: 'L2', questions: [
        { q: 'Classify each force as contact or field: (i) the tension in a tow rope, (ii) the weight of a raindrop, (iii) the normal reaction under a book, (iv) the electrostatic pull on a paper speck near a charged comb.', solution: [
          'Split: the test is reach — does the force need touching, or does it act across a gap?',
          'Take each: tension needs the rope taut against its load — contact; weight is the Earth\u2019s pull through empty space — field; normal reaction needs the book pressing on the table — contact; the comb\u2019s pull crosses an air gap — field.',
          'So, contact: (i) and (iii); field: (ii) and (iv).',
          'Check: cutting the contact kills a contact force instantly; a field force survives the gap.',
        ], answer: 'contact: tension and normal reaction; field: weight and electrostatic pull' },
        { q: 'A bus starts forward from rest. Which way do standing passengers lean, which costume of inertia is on display, and what force acts on their upper bodies in the first instant?', solution: [
          'Take the ground frame: the riders were at rest, and their upper bodies are pushed by nothing when the bus first moves.',
          'So, their bodies stay put while the floor runs forward — they lean toward the rear of the bus.',
          'Name the costume: inertia of rest, the resistance to starting to move.',
          'Check: no backward force acts at all; the honest description is "the bus left, and they did not — yet".',
        ], answer: 'they lean toward the back — inertia of rest; no backward force acts' },
      ] },
      { level: 'L3', questions: [
        { q: 'A 1500 kg car cruises at a constant 20 m/s on a level road. Its engine pushes forward while drag and friction push back. Find the net force on the car, and state what the engine force equals.', solution: [
          'Split: constant velocity means zero acceleration — the equilibrium condition applies in its dynamic dress.',
          'Take the condition: with $a = 0$, the net force on the car is 0 N, however hard the engine works.',
          'So, the engine\u2019s forward push is exactly cancelled by drag plus friction: the engine force equals the drag plus friction, in size.',
          'Check: the cruise still burns fuel because the whole engine output is spent cancelling resistance — motion needs no net force, only changing motion does.',
        ], answer: 'net force 0 N; engine force = drag + friction (they cancel exactly)' },
        { q: 'A card is yanked from under a 20 g coin in 0.15 s, and the friction between card and coin is 0.4 N. Find the coin\u2019s speed at the moment the card leaves.', solution: [
          'Split: the coin\u2019s only horizontal force is the card\u2019s friction, and it acts only during the 0.15 s of contact.',
          'Take: speed gained $v = 0.4 \\times 0.15 / 0.02 = 3$ m/s — force times contact window, divided by the mass.',
          'Check: 3 m/s is a stroll, and the card departs with far more; the trick\u2019s whole secret is how little the coin inherits.',
          'So, when the card is gone, the coin moves at 3 m/s and drops — nearly in place — into the glass.',
        ], answer: '3 m/s', figures: [{ caption: 'Timing strip for the coin-card trick: friction of 0.4 N acting for the card\u2019s 0.15 s of contact leaves the 20 g coin with just 3 m/s.', svg: pf4GSvg(320, 200, 'A 20 g coin on a card over a glass: the card is yanked out in 0.15 s, friction of 0.4 N acts on the coin, and the coin is left moving at only 3 m/s.', [
          pf4GTxt(160, 22, 'Coin and card: 0.15 s of contact', 12, cG.tealInk, 'middle', '700'),
          pf4GBox(40, 118, 72, 46, cG.paper, cG.tealInk, 4),
          pf4GTxt(76, 145, 'glass', 9.5, cG.tealInk),
          pf4GBox(56, 108, 128, 10, cG.panel, cG.amber, 2),
          pf4GCircle(90, 101, 7, cG.orange),
          pf4GTxt(90, 83, 'coin 20 g', 9.5, cG.orange),
          pf4GArrow(148, 113, 206, 113, cG.red, 2.5),
          pf4GTxt(178, 97, 'card yanked', 9.5, cG.red),
          pf4GTxt(252, 62, 'friction 0.4 N', 10, cG.ink),
          pf4GTxt(252, 80, 'for 0.15 s', 10, cG.ink),
          pf4GTxt(252, 98, 'on m = 20 g', 10, cG.ink),
          pf4GTxt(160, 186, 'the card is gone — the coin keeps just 3 m/s', 10.5, cG.tealInk, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A 2 kg mass hangs from string A (to the ceiling) with string B below it. For a slow, steady pull on B, show that string A carries 20 N more tension than string B, and name the string that breaks. What changes under a sudden jerk?', solution: [
          'Split: two cases again — the steady pull (equilibrium) and the jerk (inertia of rest).',
          'Steady: the mass is in equilibrium, so $T_A = T_B + Mg$; with $M = 2$ kg and $g = 10$ m/s², $T_A - T_B = 20$ N, and A breaks first.',
          'Jerk: the mass cannot move in an instant, so the jerk does not transmit through it; string B takes the whole pull and snaps instead.',
          'Check: same setup, two victims — the dinner-table classic, with the first law deciding both endings.',
        ], answer: 'tension A − tension B = 20 N; the steady pull breaks A, a jerk breaks B' },
        { q: 'The loose iron head of a hammer tightens when you tap the handle\u2019s end straight down on a bench. Explain the effect, naming the costume of inertia at work.', solution: [
          'Split: the handle is stopped by the bench; the head is not — yet.',
          'Take: the head was moving down with the handle and keeps that motion — inertia of motion — while the handle halts beneath it.',
          'So, the head slides a fraction further onto the tapered handle: a tighter fit, strike by strike.',
          'Check: the same reasoning, seen from the other side, is the jumper leaving the moving train — bodies keep the motion they already have.',
        ], answer: 'the handle stops, the head continues downward — inertia of motion tightens the fit' },
      ] },
      { level: 'L5', questions: [
        { q: 'A bus brakes from 20 m/s to rest in 4 s. Find the deceleration, and the belt force needed to hold a 60 kg passenger to that same deceleration.', solution: [
          'Split: two numbers asked — the bus\u2019s deceleration first, then the force on the passenger.',
          'Take the deceleration: $a = 20/4 = 5$ m/s² for the bus, and the passenger must share it to stay with the seat.',
          'Take the belt force: mass times deceleration, $F = 60 \\times 5 = 300$ N, supplied horizontally backward by the belt.',
          'Check: without the belt the needed force is zero — and the passenger keeps 20 m/s, which is the first law\u2019s accident report.',
        ], answer: 'deceleration 5 m/s²; belt force 300 N', figures: [{ caption: 'Belt-force picture for the braking bus: the 60 kg rider would keep 20 m/s, so holding them to the bus\u2019s 5 m/s² deceleration costs 300 N of belt force.', svg: pf4GSvg(320, 200, 'A 60 kg rider in a bus braking from 20 m/s to rest in 4 s: the rider would keep 20 m/s, so the seat belt supplies a backward 300 N force to decelerate them with the bus at 5 m/s².', [
          pf4GTxt(160, 22, 'The belt is the unbalanced force', 12, cG.tealInk, 'middle', '700'),
          pf4GBox(30, 44, 260, 120, cG.paper, cG.sep, 8),
          pf4GBox(130, 74, 60, 46, cG.panel2, cG.orange, 6),
          pf4GTxt(160, 92, 'rider', 10, cG.ink),
          pf4GTxt(160, 108, '60 kg', 10, cG.ink),
          pf4GArrow(196, 96, 252, 96, cG.red, 2.5),
          pf4GTxt(236, 114, 'keeps 20 m/s', 9.5, cG.red),
          pf4GArrow(124, 96, 64, 96, cG.teal, 3),
          pf4GTxt(90, 116, 'belt force', 9.5, cG.teal),
          pf4GTxt(90, 134, '300 N', 10.5, cG.teal, 'middle', '700'),
          pf4GTxt(160, 154, 'the bus brakes at 5 m/s²', 10, cG.ink),
        ]) }] },
        { q: 'Two trains: one runs at a constant 25 m/s on a straight track; the other accelerates at 2 m/s². Which cabin is an inertial frame, and what does the coffee in each do?', solution: [
          'Split: the test is whether the first law holds inside each cabin.',
          'Take the steady train: any frame moving at constant velocity relative to the ground — itself a good inertial frame — is inertial; the law holds and the coffee sits level.',
          'Take the accelerating train: at 2 m/s² the frame is non-inertial; in the cabin\u2019s telling the coffee accelerates with no force in sight, and it heaps toward the front of the cup.',
          'Check: from the platform, the same coffee simply keeps its forward motion while the train slows around it — the law, honestly told.',
        ], answer: 'the 25 m/s train is inertial (level coffee); the 2 m/s² train is not (coffee piles forward)' },
      ] },
      { level: 'L6', questions: [
        { q: 'A taster of the next lesson: a 4 kg bowl slides at 2.5 m/s. Compute p = mv, and say in one sentence what p measures.', solution: [
          'Take the product: $p = mv = 4 \\times 2.5 = 10$ kg m/s.',
          'Name it: momentum, the quantity of motion — the "how much moving is going on" that the next lesson makes central.',
          'So, the bowl carries 10 kg m/s, and changing that quantity is exactly the job an unbalanced force will be booked for.',
          'Check: the units name themselves — kilograms times metres per second gives kg m/s.',
        ], answer: 'p = 10 kg m/s; momentum measures the quantity of motion' },
        { q: 'The same 10 N pull acts on a 2 kg trolley and then on a 5 kg trolley. Compare the two accelerations, and name the concept the comparison demonstrates.', solution: [
          'Split: same force, two masses — compute each acceleration as force over mass.',
          'Take: on the 2 kg trolley, $a = 10/2 = 5$ m/s²; on the 5 kg trolley, $a = 10/5 = 2$ m/s².',
          'So, the 5 kg trolley answers with 2 m/s² where the 2 kg one answers with 5 m/s² — identical pull, different reluctance.',
          'Name the concept: mass as the measure of inertia — the second law, arriving next lesson with its formula.',
        ], answer: '5 m/s² on the 2 kg trolley vs 2 m/s² on the 5 kg trolley — mass measures inertia' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.1 — from docs/research/pf-ch04-wip/part-pf402.ts */
/* ================================================================== */

const cH = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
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
          `<polygon points="60,190 360,190 360,90" fill="#fef3c7" opacity="0.55"/>`,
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
          `<polygon points="196,60 264,60 230,38" fill="#fef3c7" stroke="#166534" stroke-width="2"/>`,
          pf4HBox(196, 60, 68, 84, cH.panel, cH.ink, 4),
          pf4HCircle(230, 94, 9, cH.white, cH.ink, 2),
          `<polygon points="196,144 196,166 176,166" fill="#ffedd5" stroke="#166534" stroke-width="2"/>`,
          `<polygon points="264,144 264,166 284,166" fill="#ffedd5" stroke="#166534" stroke-width="2"/>`,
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


/* ================================================================== */
/* lesson 4.2 — from docs/research/pf-ch04-wip/part-pf403.ts */
/* ================================================================== */

const cI = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fI = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf4ISvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4ITxt = (x: number, y: number, s: string, size = 13, color = cI.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fI}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4ILine = (x1: number, y1: number, x2: number, y2: number, color = cI.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4IBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4ICircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4IArrow = (x1: number, y1: number, x2: number, y2: number, color = cI.ink, w = 2.5): string =>
  pf4ILine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf403: Lesson = {
  id: 'pf-the-free-body-ledger',
  number: '4.3',
  title: 'The Free-Body Ledger',
  concepts: ['free-body diagram', 'weight', 'normal reaction', 'tension', 'equilibrium of a particle', "Lami's theorem", 'apparent weight'],
  objectives: [
    'Isolate a single body and draw its free-body diagram, booking every external force acting on it and none of the forces it exerts on others',
    'State the direction rules for weight, normal reaction, tension and friction, and name the classic mistake attached to each account',
    'Compute normal reactions in floor, incline, corner and stacked configurations, reproducing the register values 50 N, 80 N, 115.47 N and 57.74 N',
    "Close a concurrent-force ledger by components or by Lami's theorem, reproducing the three-string register of 300 N, 500 N and 400 N",
    'Compute apparent weight in lifts and the Atwood machine, including the 600/400/0 N elevator ladder and the 2.5 m/s², 37.5 N Atwood register',
  ],
  prerequisites: ['pf-f-ma-and-action-reaction'],
  sources: ['cengage-p1-newton-nofriction', 'ncert-keph105-laws-motion'],
  blocks: [
    { kind: 'heading', text: 'The Ledger Behind the Law' },
    { kind: 'para', text: 'Lesson 4.2, "F = ma and Action-Reaction", ended with a promise: the second law is a machine that turns a list of forces into a motion. This lesson builds the machine\'s intake. Newton\'s second law is only ever as good as the force list you feed it, and most wrong answers in mechanics are not algebra slips at all — they are missing forces, phantom forces, or real forces booked on the wrong body. The free-body diagram, or FBD, is the bookkeeping device that ends those errors, and this lesson treats it literally as a ledger: one isolated body, every external force entered as a line item, and nothing else on the page.' },
    { kind: 'para', text: 'The discipline has four moves. First, isolate a single body: imagine a closed boundary around it — a block, a knot, a pulley, a person — and everything outside the boundary becomes the surroundings. Second, book every external force that the surroundings exert ON the body, and never the forces the body exerts back on the surroundings; Newton\'s third law guarantees that those twin entries exist, but they belong on the other body\'s ledger, not this one. Third, choose axes and resolve each entry into components. Fourth, apply $\\Sigma F = ma$ along each axis separately. Every worked example in this lesson is these four moves, in this order, and nothing more.' },
    { kind: 'para', text: 'Two register conventions are used openly throughout. The chapter takes $g = 10$ m/s², the school register value, so weights come out round: a 5 kg body weighs 50 N, a 10 kg body 100 N, a 30 kg body 300 N. And wherever an angle is needed, the chapter leans on the 3-4-5 triangle: $\\sin 37^\\circ = 0.6$ and $\\cos 37^\\circ = 0.8$, quoted openly every single time they are used. When honest trigonometry and the register disagree, this lesson shows both numbers and names the rounding — beginning with the 498.5 N that the register calls 500 N in the knot later on.' },
    { kind: 'callout', tone: 'definition', title: 'The free-body diagram', text: 'A free-body diagram is the complete set of external forces acting on one isolated body, drawn as arrows that start on the body. It contains the forces the world exerts ON the body — weight, normal reactions, tensions, friction — and nothing else: no velocities, no accelerations, and none of the forces the body exerts on the world. It is a ledger, not a picture: the FBD of a block on an incline is two arrows, not a block on an incline.' },
    { kind: 'para', text: 'The ledger metaphor earns its keep because forces come in third-law pairs, exactly as debits and credits do. When a block pushes a table, the table pushes the block with an equal and opposite force — one entry on the table\'s ledger, the twin entry on the block\'s. An FBD that draws both entries on one body double-counts and will produce a wrong acceleration. An FBD that draws neither misses the physics entirely. The census in the next section lists the standard accounts — the kinds of force that appear on school ledgers — together with the direction rule for each and the classic mistake each one invites.' },

    { kind: 'heading', text: 'The Common-Force Census' },
    { kind: 'para', text: 'Four accounts cover every smooth-contact problem in this chapter. Weight is booked on every body near the Earth, always. The normal reaction is booked once per surface the body touches. Tension is booked once per taut string tied to it. Friction is the fourth account, tangential to the contact, and this chapter deliberately opens it last: the present lesson deals only with smooth contacts, where friction is zero by assumption, and lesson 4.4 fills the account in. The table below is the census, and its final column is the mistake each account invites — a column worth as much revision as the rules themselves.' },
    { kind: 'table', caption: 'The common-force census: symbol, direction rule, and the classic mistake for each account', head: ['Account', 'Symbol and size', 'Direction rule', 'The classic mistake'], rows: [
      ['weight', 'W = mg', 'always straight down, from the centre of mass', 'drawing it along an incline; the along-slope mg sin θ is a component of the weight, not an extra force'],
      ['normal reaction', 'N, always computed', 'perpendicular to the contact surface, a push away from it', 'assuming N = mg by habit; N is whatever ΣF = ma says the surface must push with'],
      ['tension', 'T, the same throughout a massless string', 'along the string, pulling away from the body', 'letting a string push, or letting T differ across a massless string or a frictionless pulley'],
      ['friction', 'f, deferred to lesson 4.4', 'tangential to the contact, opposing sliding', 'treating it as a fixed number; it self-adjusts up to a limit and hides its size until tested'],
    ] },
    { kind: 'para', text: 'Read the census row by row, because each row is a small story. Weight needs no contact at all: the 5 kg block books 50 N whether it rests on a floor, hangs from a string, or flies through the air. The normal reaction needs a surface and always points perpendicular to it — away from the surface, because a surface can only push; try to grab a table with your palm and lift, and you understand why N can never pull. Tension needs a string and always pulls along it, away from the body; push a rope toward a wall and it simply goes slack, which is the string\'s way of booking zero. Friction is the sly account, and its story is exactly what the next lesson is for.' },
    { kind: 'callout', tone: 'warn', title: 'The two forbidden arrows', text: 'Two kinds of arrow must never appear on an FBD. First, the forces the body exerts on others: the push the block gives the wall belongs to the wall\'s ledger, not the block\'s. Second, internal forces between parts of a body once you have drawn the boundary around the whole: the forces between the man and the cabin floor vanish from the ledger of "man plus cabin", because they cancel in third-law pairs inside the boundary. Both errors feel like thoroughness and are, in fact, double-counting.' },
    { kind: 'formula', name: 'Weight', latex: 'W = mg', note: 'Always straight down from the centre of mass; on the chapter register g = 10 m/s², so the 5 kg block weighs 50 N.' },

    { kind: 'heading', text: 'Normal Reaction, Situation by Situation' },
    { kind: 'para', text: 'The normal reaction is the push of a surface, and its direction is fixed by geometry alone: perpendicular to the contact, pointing away from the surface into the body. Its SIZE is fixed by nothing except the second law. On a flat floor, the 5 kg block\'s up-list has one entry (N) and its down-list one entry ($W = 50$ N); since the block neither accelerates up through the floor nor down into it, the vertical ledger closes at zero and N = 50 N. That equality looks like a definition but is a result — it holds because the floor is flat and the block is in equilibrium, and it fails in every panel of Figure 1 except the first.' },
    { kind: 'figure', caption: 'The normal-reaction gallery: a 5 kg block on a floor books N = 50 N; a 10 kg block on a 37° incline books N = mg cos 37° = 80 N; a 10 kg sphere wedged between a 30° incline and a wall books 115.47 N from the incline and 57.74 N from the wall — every N is computed, none assumed.', svg: pf4ISvg(960, 432, 'Three-panel normal-reaction gallery: a 5 kg block on a floor with N = 50 N up and W = 50 N down; a 10 kg block on a 37-degree incline with N = 80 N perpendicular to the slope and W = 100 N down; a 10 kg sphere wedged between a 30-degree incline and a vertical wall with N_A = 115.47 N from the incline, N_B = 57.74 N from the wall and W = 100 N down', [
      pf4ITxt(480, 26, 'The normal-reaction gallery: one law, three readings', 16, cI.tealInk, 'middle', '700'),
      pf4ITxt(480, 45, 'N is whatever the surface must push with — computed from ΣF = ma, never assumed', 11, cI.ink),
      // Panel A: flat floor
      pf4ITxt(165, 78, 'A · flat floor', 12.5, cI.tealInk, 'middle', '700'),
      pf4ITxt(165, 99, 'N = mg = 5 × 10 = 50 N', 11, cI.amber, 'middle', '700'),
      pf4ILine(40, 352, 290, 352, cI.ink, 3),
      pf4ILine(60, 352, 52, 364, cI.ink, 1.5), pf4ILine(100, 352, 92, 364, cI.ink, 1.5), pf4ILine(140, 352, 132, 364, cI.ink, 1.5),
      pf4ILine(200, 352, 192, 364, cI.ink, 1.5), pf4ILine(240, 352, 232, 364, cI.ink, 1.5), pf4ILine(280, 352, 272, 364, cI.ink, 1.5),
      pf4IBox(115, 292, 100, 60, cI.panel, cI.sep),
      pf4ITxt(165, 315, '5 kg', 11.5, cI.ink),
      pf4IArrow(165, 292, 165, 242, cI.tealInk, 2.5),
      pf4ITxt(175, 260, 'N', 11, cI.tealInk, 'start', '700'),
      pf4IArrow(165, 324, 165, 402, cI.orange, 2.5),
      pf4ITxt(175, 382, 'W', 11, cI.orange, 'start', '700'),
      // Panel B: incline at 37 degrees
      pf4ITxt(480, 78, 'B · incline at 37°', 12.5, cI.tealInk, 'middle', '700'),
      pf4ITxt(480, 99, 'N = mg cos 37° = 100 × 0.8 = 80 N', 11, cI.amber, 'middle', '700'),
      `<polygon points="370,360 570,210 570,360" fill="#fef3c7" opacity="0.55" stroke="#166534" stroke-width="2"/>`,
      `<path d="M 390 360 A 20 20 0 0 0 386 348" fill="none" stroke="#166534" stroke-width="1.5"/>`,
      pf4ITxt(398, 352, '37°', 10.5, cI.ink, 'start'),
      `<polygon points="488.4,271.2 460.8,234.4 424,262 451.6,298.8" fill="#ffedd5" stroke="#d97706" stroke-width="2"/>`,
      pf4ITxt(525, 232, '10 kg', 10.5, cI.ink, 'middle', '700'),
      pf4IArrow(456.2, 266.6, 423.2, 222.6, cI.tealInk, 2.5),
      pf4ITxt(415, 211, 'N', 11, cI.tealInk, 'end', '700'),
      pf4IArrow(456.2, 266.6, 456.2, 321.6, cI.orange, 2.5),
      pf4ITxt(468, 333, 'W', 11, cI.orange, 'start', '700'),
      // Panel C: corner of incline and wall
      pf4ITxt(805, 78, 'C · corner: incline + wall', 12.5, cI.tealInk, 'middle', '700'),
      pf4IBox(660, 92, 205, 58, cI.panel, cI.sep),
      pf4ITxt(672, 110, 'N_A (from incline) = 115.47 N', 10, cI.ink, 'start'),
      pf4ITxt(672, 127, 'N_B (from wall) = 57.74 N', 10, cI.ink, 'start'),
      pf4ITxt(672, 144, 'W = 100 N (10 kg sphere)', 10, cI.ink, 'start'),
      pf4ILine(740, 240, 930, 349.7, cI.ink, 3),
      pf4ILine(770, 257.3, 751, 268.3, cI.ink, 1.5), pf4ILine(800, 274.7, 781, 285.7, cI.ink, 1.5),
      pf4ILine(830, 292, 811, 303, cI.ink, 1.5), pf4ILine(860, 309.3, 841, 320.3, cI.ink, 1.5),
      pf4ILine(930, 160, 930, 400, cI.ink, 3),
      pf4ILine(930, 200, 939, 208, cI.ink, 1.5), pf4ILine(930, 250, 939, 258, cI.ink, 1.5),
      pf4ILine(930, 300, 939, 308, cI.ink, 1.5), pf4ILine(930, 350, 939, 358, cI.ink, 1.5),
      pf4ICircle(888, 276.9, 42, cI.panel2, cI.orange, 2),
      pf4ICircle(888, 276.9, 3, cI.red),
      pf4IArrow(888, 276.9, 917, 226.7, cI.tealInk, 2.5),
      pf4ITxt(910, 206, 'N_A', 10.5, cI.tealInk, 'end', '700'),
      pf4IArrow(888, 276.9, 830, 276.9, cI.tealInk, 2.5),
      pf4ITxt(827, 263, 'N_B', 10.5, cI.tealInk, 'middle', '700'),
      pf4IArrow(888, 276.9, 888, 318, cI.orange, 2.5),
      pf4ITxt(898, 300, 'W', 10.5, cI.orange, 'start', '700'),
      pf4ILine(740, 240, 790, 240, cI.ink, 1.5, '5 4'),
      `<path d="M 770 240 A 30 30 0 0 1 766 255" fill="none" stroke="#166534" stroke-width="1.5"/>`,
      pf4ITxt(775, 232, '30°', 10.5, cI.ink, 'start'),
    ]) },
    { kind: 'para', text: 'Panel B moves the same logic onto a 37° incline, with the 10 kg register block. Resolve the weight into components: $mg\\sin 37^\\circ = 100 \\times 0.6 = 60$ N along the slope and $mg\\cos 37^\\circ = 100 \\times 0.8 = 80$ N into the slope. Perpendicular to the slope the block has no acceleration — it neither leaves the surface nor burrows into it — so the perpendicular ledger closes at zero and N = 80 N. The number to resist is 100 N: a slope never feels the full weight, only the perpendicular component of it. And the 60 N is not a force arriving from anywhere; it is a piece of the weight, booked once, already inside the ledger.' },
    { kind: 'para', text: 'If the resolution step feels unfamiliar, rehearse it once here, because every incline in the chapter uses it. A weight mg pointing straight down can be replaced, without loss, by two components: $mg\\sin\\theta$ along the slope and $mg\\cos\\theta$ perpendicular to it, with θ the incline\'s angle to the horizontal. At the register\'s 37° these are 60 N and 80 N for the 10 kg block — the 3-4-5 triangle written in newtons, since 60-80-100 is exactly that triangle scaled. The perpendicular component books against the normal reaction; the along-slope component is what gravity is trying to do to the block, and on a smooth incline it is the only candidate left to accelerate it.' },
    { kind: 'example', title: 'The sphere in the corner', steps: [
      'Split the contacts: the sphere touches two surfaces, so its ledger carries two normals plus the weight — and nothing else, since both contacts are smooth.',
      'Take axes horizontal and vertical. The incline\'s normal, perpendicular to a 30° slope, makes 30° with the vertical: $N_A\\cos 30^\\circ$ is its vertical part and $N_A\\sin 30^\\circ$ its horizontal part.',
      'Vertical balance: $N_A\\cos 30^\\circ = 100$, so $N_A = 100/\\cos 30^\\circ = 115.47$ N.',
      'Horizontal balance: $N_B = N_A\\sin 30^\\circ = 115.47 \\times 0.5 = 57.74$ N.',
      'Check the size order: the incline pushes with more than the full weight, because its push is tilted; the wall pushes with less than half of it. The numbers agree on both counts.',
    ], answer: 'N from the incline = 115.47 N; N from the wall = 57.74 N' },
    { kind: 'para', text: 'Why does the wall exist at all? Because the incline\'s push is perpendicular to the slope — tilted upward and toward the wall — so its horizontal component would shove the sphere sideways. On a bare incline the sphere simply slides; wedged against the wall, the wall books the difference, 57.74 N of push. The general lesson is the one the gallery\'s caption names: every interface owns its own normal, computed from that body\'s ledger. Stack a 5 kg block on a 10 kg block on the floor and three surfaces do three different jobs: the floor pushes the whole 150 N stack, the lower block\'s top face pushes the upper block with 50 N, and each ledger balances separately from the others.' },
    { kind: 'callout', tone: 'insight', title: 'N is a computed number', text: 'Never write N = mg as a reflex. Write the perpendicular ledger, enter N as the unknown, and let ΣF = ma fix the number. On the floor at rest that reproduces N = mg; on the 37° incline it produces 80 N for the 10 kg register; in the corner it produces 115.47 N, a number larger than the weight itself. If the algebra ever returns a negative N, the surface was never pushing — the body has already left the contact.' },
    { kind: 'para', text: 'The same habit handles driven contacts as well as resting ones. A surface pushes with whatever size the second law demands — zero when the contact is only just made, large when the body is slammed into it. The ledger does not care how the push arose; it books the size, checks the balance, and moves on. That is why the census writes "computed" in the size column for N: the number is an output of the Newtonian machine, never an input, and the moment you treat it as an input you have stopped doing mechanics and started guessing.' },
    { kind: 'formula', name: 'Normal on an incline', latex: 'N = mg\\cos\\theta', note: 'For a body at rest on a smooth incline; at the register angle 37°, cos 37° = 0.8 gives N = 80 N for the 10 kg block.' },

    { kind: 'heading', text: 'Tension Through Strings and Pulleys' },
    { kind: 'para', text: 'A string is the mirror of a surface: it pulls where a surface pushes. Tension is the force a taut string exerts on whatever it is tied to — always along the string, always away from the body, never a push and never sideways. A string asked to push simply goes slack, and a slack string books T = 0. The chapter\'s strings are also massless and inextensible, two idealisations with one big consequence each. Inextensible means whatever length one end gains the other end loses, so bodies connected by one string share a single acceleration size. Massless means the tension is the same throughout the string — any difference would have to accelerate a zero-mass element of string, which no finite force can do.' },
    { kind: 'figure', caption: 'The two-pulley register: one massless string carries the same T₁ from the ceiling anchor, under the movable pulley 1, over the fixed pulley 2 and down to block A; the fixed pulley\'s ceiling hook feels T₃ = 2T₁, and pulley 1\'s axle feels 2T₁ = T₂.', svg: pf4ISvg(960, 410, 'Two-pulley register: a fixed pulley 2 hangs from the ceiling by string 3 with tension T3; string 1 runs from a ceiling anchor down under the movable pulley 1, up over pulley 2 and down to block A; string 2 hangs from the axle of pulley 1 holding block B; a chip states that the ceiling hook of pulley 2 feels T3 = 2T1', [
      pf4ITxt(480, 26, 'One string, one tension — through every pulley it crosses', 16, cI.tealInk, 'middle', '700'),
      pf4ITxt(480, 45, "a massless string over frictionless pulleys carries the same T₁ in every segment; the fixed pulley's hook feels T₃ = 2T₁", 11, cI.ink),
      pf4ILine(150, 60, 810, 60, cI.ink, 3),
      pf4ILine(180, 60, 188, 50, cI.ink, 1.5), pf4ILine(240, 60, 248, 50, cI.ink, 1.5), pf4ILine(300, 60, 308, 50, cI.ink, 1.5),
      pf4ILine(360, 60, 368, 50, cI.ink, 1.5), pf4ILine(420, 60, 428, 50, cI.ink, 1.5), pf4ILine(480, 60, 488, 50, cI.ink, 1.5),
      pf4ILine(660, 60, 668, 50, cI.ink, 1.5), pf4ILine(720, 60, 728, 50, cI.ink, 1.5), pf4ILine(780, 60, 788, 50, cI.ink, 1.5),
      pf4ILine(612, 60, 612, 144, cI.green, 2.5),
      pf4ICircle(612, 150, 26, cI.paper, cI.ink, 2.5),
      pf4ICircle(612, 150, 3, cI.ink),
      pf4ICircle(560, 250, 26, cI.paper, cI.ink, 2.5),
      pf4ICircle(560, 250, 3, cI.ink),
      pf4ILine(534, 60, 534, 250, cI.tealInk, 2.5),
      `<path d="M 534 250 A 26 26 0 0 0 586 250" fill="none" stroke="#0f766e" stroke-width="2.5"/>`,
      pf4ILine(586, 250, 586, 150, cI.tealInk, 2.5),
      `<path d="M 586 150 A 26 26 0 0 1 638 150" fill="none" stroke="#0f766e" stroke-width="2.5"/>`,
      pf4ILine(638, 150, 638, 290, cI.tealInk, 2.5),
      pf4ILine(560, 250, 560, 330, cI.amber, 2.5),
      pf4IBox(608, 290, 60, 50, cI.panel2, cI.orange),
      pf4ITxt(638, 322, 'A', 13, cI.ink, 'middle', '700'),
      pf4IBox(530, 330, 60, 50, cI.panel, cI.sep),
      pf4ITxt(560, 362, 'B', 13, cI.ink, 'middle', '700'),
      pf4ITxt(522, 160, 'T₁', 11.5, cI.tealInk, 'end', '700'),
      pf4ITxt(598, 205, 'T₁', 11.5, cI.tealInk, 'start', '700'),
      pf4ITxt(650, 230, 'T₁', 11.5, cI.tealInk, 'start', '700'),
      pf4ITxt(572, 318, 'T₂', 11.5, cI.amber, 'start', '700'),
      pf4ITxt(624, 95, 'T₃', 11.5, cI.green, 'start', '700'),
      pf4ITxt(652, 150, 'pulley 2', 11, cI.ink, 'start'),
      pf4ITxt(514, 247, 'pulley 1', 11, cI.ink, 'end'),
      pf4IBox(700, 200, 230, 88, cI.panel, cI.sep),
      pf4ITxt(815, 224, 'ceiling hook of pulley 2:', 10.5, cI.ink, 'middle'),
      pf4ITxt(815, 252, 'T₃ = 2T₁', 16, cI.tealInk, 'middle', '700'),
      pf4ITxt(815, 276, 'T is unchanged across each pulley', 10, cI.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 2 is the register\'s two-pulley gallery, and it rewards a slow read. String 1 is one continuous massless string: it leaves a ceiling anchor on the left, runs down and under the movable pulley 1, rises over the fixed pulley 2, and drops to block A. Because the string is massless and the pulleys frictionless, the SAME tension $T_1$ acts in every segment — the pulleys bend the string, they never change its tension. Now isolate each pulley as its own body. Pulley 1 feels two upward pulls of $T_1$ each, from the two segments leaving it, and one downward pull $T_2$ at its axle, so $2T_1 = T_2$. Pulley 2 feels two downward pulls of $T_1$ and its ceiling mount pulling up with $T_3$, so the hook feels $T_3 = 2T_1$ — the hook rule of the register.' },
    { kind: 'para', text: 'Why exactly 2T on the hook? Isolate the pulley as a body — the ledger neither knows nor cares that it is a wheel. Two segments of the same string leave it, each pulling along itself; because the segments leave in different directions, their pulls do not cancel — they add, the way the two halves of a tug-of-war team add on the rope they share. The mount must supply the total, and for the two segments of one string over one pulley that total is exactly twice the tension. This is also why a clothesline sags: every deviation of a string needs a force to hold it, and the mount — or the peg, or your hand — is where that force is booked.' },
    { kind: 'example', title: 'The man in the cabin', steps: [
      'Split the choice: take the man and cabin together first, because both strands of the rope then enter the ledger from outside the boundary.',
      'Take the system: two strands pull up, each with T, while the weight is $(60 + 40) \\times 10 = 1000$ N down, so $2T = 1000$ and $T = 500$ N.',
      'Now isolate the man alone: the rope he grips pulls him up with 500 N, the cabin floor pushes up with N, and his own weight is 600 N down.',
      'So, $500 + N = 600$, giving $N = 100$ N.',
      'Check: the man supplies 500 N of tension — half the load — and the register hangs at rest; the pulley arrangement has halved his burden exactly.',
    ], answer: 'T = 500 N; the floor pushes the man with N = 100 N' },
    { kind: 'para', text: 'The cabin is the classic demonstration that the ledger, not muscle, decides what a pull is worth. The man exerts 500 N of tension; the system weighs 1000 N; the two strands of one rope deliver two 500 N pulls, and the register holds. Stand him on a bathroom scale while he hauls on the rope and the scale would read 100 N — the man is lighter on his feet by exactly the tension he supplies, because his arm\'s pull and the floor\'s push now share the job of holding up his 600 N body. No new principle entered the problem: two free-body diagrams, two equations, one honest pair of numbers.' },
    { kind: 'para', text: 'The register\'s ideals deserve one honest paragraph. If the string had mass, the tension would differ from point to point — largest at the end being pulled, smallest at the far end — because each element of the string must be accelerated by an imbalance of tension. If the pulley had friction or mass of its own, the tension would differ across it, since the rim has to be dragged around against resistance. School problems say "massless string, frictionless pulley" precisely to switch both effects off; every number this lesson quotes lives inside that idealisation, and real rigs only approximate it when the string is light and the wheel runs free.' },

    { kind: 'heading', text: 'Equilibrium and Lami\u2019s Theorem' },
    { kind: 'para', text: 'Equilibrium is the ledger\'s closing condition: a particle is in equilibrium when the net external force on it is zero, $\\Sigma F = 0$, which by the second law means zero acceleration — rest, or uniform velocity in a straight line. The equilibria of this chapter are bodies at rest. When several forces act through one point they are called concurrent, and the closing test is component-wise: $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$. For exactly three concurrent forces there is a prettier test — one ratio instead of two component sums — and it carries the name of Lami.' },
    { kind: 'callout', tone: 'theorem', title: 'Lami\u2019s theorem', text: 'If three concurrent forces $P$, $Q$ and $R$ keep a particle in equilibrium, then $\\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{R}{\\sin\\gamma}$, where $\\alpha$ is the angle between $Q$ and $R$ — the angle opposite $P$ — and likewise $\\beta$ opposite $Q$ and $\\gamma$ opposite $R$. Each force stands over the sine of the angle between the other two forces.' },
    { kind: 'example', title: 'The three-string knot', steps: [
      'Split the register: a 30 kg block hangs from string C, which meets string B and string A at a knot. Isolate the block first, then the knot.',
      'Take the block: $T_C = 30 \\times 10 = 300$ N.',
      'Take the knot\'s vertical balance: string B makes 37° with the horizontal, so $T_B\\sin 37^\\circ = T_C$, giving $T_B = 300/0.6 = 500$ N.',
      'Take the knot\'s horizontal balance: $T_A = T_B\\cos 37^\\circ = 500 \\times 0.8 = 400$ N.',
      'Check with Lami: the angles between the strings are 143°, 90° and 127°, and $300/\\sin 143^\\circ = 300/0.6 = 500$ while $400/\\sin 127^\\circ = 400/0.8 = 500$ — one common value, exactly as the theorem demands.',
    ], answer: 'T_C = 300 N, T_B = 500 N, T_A = 400 N' },
    { kind: 'para', text: 'The cross-check deserves its own reading, because it is where the register\'s rounding shows itself. The angle between string A (pointing left) and string B (pointing 37° above the horizontal to the right) is 180° − 37° = 143°; the angle between B and the vertical string C is 90° + 37° = 127°; the angle between C and A is 90°. Lami then pairs each tension with the sine of the angle opposite it — $\\sin 143^\\circ = \\sin 37^\\circ = 0.6$ and $\\sin 127^\\circ = \\sin 53^\\circ = 0.8$ on the register — and all three ratios land on 500. Honest trigonometry, without the 3-4-5 rounding, gives $T_B = 498.5$ N; the register\'s 500 N is its rounded cousin, and every number in this lesson is a register number unless the text says otherwise.' },
    { kind: 'para', text: 'Two practical notes close the section. First, Lami is a three-force tool: with four or more concurrent forces, return to components and close each axis separately, because the theorem has no four-force form. Second, Lami needs the angles BETWEEN the forces, which are not always the angles drawn on the diagram: the knot\'s 143° is the supplement of the string\'s 37°, and mis-reading that supplement is the most common Lami error in examinations. As a bonus, the symmetric V-groove closes by inspection: a cylinder of weight W resting where two smooth walls meet at 60° feels two equal normals, each making 60° with the vertical, and $2N\\cos 60^\\circ = W$ gives $N = W$ — each wall pushes with the full weight of the cylinder.' },
    { kind: 'formula', name: 'Lami\u2019s theorem', latex: '\\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{R}{\\sin\\gamma}', note: 'Three concurrent forces in equilibrium; each angle is the one between the other two forces, opposite the force in the numerator.' },

    { kind: 'heading', text: 'The Five-Step Ladder' },
    { kind: 'para', text: 'Everything so far compresses into the problem-solving ladder that the source text prints on its "applying Newton\'s laws" page — five steps, in order, every time. The ladder is worth obeying to the letter on easy problems precisely so that it is automatic on hard ones, where the marks live. The worked solutions in this book\'s exercises name their moves — Split, Take, Check, Now, So, Hence — and the five-step list below is where those moves come from. Run it top to bottom once per problem and the ledger writes itself.' },
    { kind: 'list', ordered: true, marker: 'decimal', items: [
      'Draw the system: a simple, neat diagram of the situation — bodies, strings, pulleys, surfaces — and attach convenient coordinate axes to each body, usually one axis along the motion and one perpendicular to it.',
      'Classify each direction: if a body has no acceleration in some direction, it is in equilibrium in that direction and the ledger there closes at zero; otherwise the ledger sum equals ma in that direction.',
      'Isolate and draw: one FBD per body, arrows for every external force acting ON that body and none of its forces on others; then resolve each arrow along the chosen axes.',
      'Write the component equations: $\\Sigma F_x = ma_x$ and $\\Sigma F_y = ma_y$ for each body, producing as many independent equations as there are unknowns.',
      'Solve, then CHECK: re-read the algebra against the diagram, test the extreme values — zero angle, equal masses, a = g — and confirm signs and units before trusting any answer.',
    ] },
    { kind: 'para', text: 'The CHECK step is not decoration; it catches more errors than the algebra itself. Let the two Atwood masses become equal: the acceleration must go to zero and the tension to a full weight — if your formulas do not collapse to that, they are wrong before you substitute. Let a lift\'s downward acceleration reach g: the normal reaction must reach zero, because the floor no longer needs to push at all — anything else means a sign slip. Units catch the remainder: force answers must carry newtons, and one newton is one kilogram metre per second squared, so a number wearing m/s² where N belongs is a component masquerading as a force.' },

    { kind: 'heading', text: 'Apparent Weight: the Elevator Register' },
    { kind: 'para', text: 'Stand on a bathroom scale and the number it prints is not your weight — it is the normal reaction its spring exerts on you, which is why the reading is called your apparent weight. At rest the two coincide: the scale\'s ledger closes at N = 500 N for the 50 kg register passenger. Accelerate, and the reading moves: upward acceleration needs a resultant upward force, so the floor must push harder than the weight; downward acceleration lets the weight win, and the floor pushes less. The derivation is four lines, and the whole elevator register falls out of it.' },
    { kind: 'derivation', title: 'The apparent-weight pair', statement: 'For a body of mass m standing on the floor of a lift, derive the normal reaction when the lift accelerates upward with a, when it accelerates downward with a, and show why free fall reads zero.', steps: [
      { label: 'Accelerating up', formula: 'N - mg = ma', explanation: 'Take up as positive. Two forces act — the floor\'s push N up and the weight mg down — and their resultant must equal ma upward.' },
      { label: 'Solve the up case', formula: 'N = m(g + a)', explanation: 'Move the weight across: the floor must push harder than the weight by exactly ma, and this N is what the scale prints.' },
      { label: 'Accelerating down', formula: 'mg - N = ma', explanation: 'Take down as positive. Now the weight wins, and the surplus of weight over normal reaction is what accelerates the passenger downward.' },
      { label: 'Solve the down case', formula: 'N = m(g - a)', explanation: 'The floor pushes less than the weight and the scale reads light; set a = g and the reading collapses to zero, which is free fall.' },
    ], result: 'Up: N = m(g + a). Down: N = m(g - a). Free fall: N = 0. The scale never reads mg while a is non-zero — it reads the contact force.' },
    { kind: 'example', title: 'The 50 kg passenger', steps: [
      'Split the passenger\'s ledger: weight $W = 50 \\times 10 = 500$ N down, normal reaction N up, and nothing else — the scale reads N.',
      'Take upward acceleration $a = 2$ m/s²: $N - 500 = 50 \\times 2$, so $N = 600$ N. The scale reads heavy by a fifth.',
      'Take downward acceleration $a = 2$ m/s²: $500 - N = 50 \\times 2$, so $N = 400$ N. The scale reads light.',
      'Take free fall, $a = g = 10$ m/s²: $N = 50 \\times (10 - 10) = 0$ N. The scale reads nothing at all.',
      'Check the ladder\'s order: 600 N above the rest value, 400 N below it, 0 N at the limit — monotone in a, exactly as N = m(g ± a) demands.',
    ], answer: '600 N accelerating up; 400 N accelerating down; 0 N in free fall' },
    { kind: 'para', text: 'The free-fall zero deserves its honest note. Gravity has not switched off: the passenger\'s ledger still books the full 500 N of weight, and it is precisely that weight which accelerates them downward at g. The scale reads zero because the scale is in free fall too — its spring never compresses, since floor and passenger fall together with nothing pressed between them. "Weightlessness" names the reading, not the physics; an orbiting station is this state maintained indefinitely, falling around the Earth with everything inside it, scale included, reading zero.' },
    { kind: 'para', text: 'One confusion ends the section: the scale depends on the lift\'s acceleration, never on its velocity. A lift moving up but slowing down is accelerating DOWNWARD, and its scale reads light even while the floor rises; a lift moving down but braking is accelerating upward, and the scale reads heavy even as it descends. Passengers feel the change of motion, not the motion — the same lesson the kinematics chapters taught for velocity, now wearing forces. Before reading any scale, ask what the acceleration is, not which way the velocity points; if the question hands you a steady speed, the answer is the at-rest reading, whatever the direction of travel.' },
    { kind: 'para', text: 'The Atwood machine — two masses over one pulley — is the elevator\'s two-body twin, and it earns a full derivation here because it rehearses the whole lesson at once: two free-body diagrams, one shared string tension, one shared acceleration size, two equations, two unknowns. Each hanging mass is a passenger in its own private lift whose floor is the string: the 5 kg mass falls because its weight beats the tension, the 3 kg mass rises because the tension beats its weight, and the tension itself is exactly the apparent weight each mass would read on a spring scale tied in place of the string.' },
    { kind: 'derivation', title: 'The Atwood machine, body by body', statement: 'Two masses, 5 kg and 3 kg, hang from the ends of a massless string over a frictionless pulley. Derive the acceleration and the tension, and check both against the limits.', steps: [
      { label: 'Isolate the heavier', formula: '5g - T = 5a', explanation: 'The 5 kg side falls: its weight of 50 N beats the tension, and the surplus drives its acceleration a downward.' },
      { label: 'Isolate the lighter', formula: 'T - 3g = 3a', explanation: 'The 3 kg side rises: the tension beats its 30 N weight, and the surplus drives the same acceleration size upward — one string, one acceleration.' },
      { label: 'Add the two ledgers', formula: 'a = \\frac{(5-3)\\,g}{5+3} = \\frac{20}{8} = 2.5\\ \\text{m/s}^2', explanation: 'Adding kills T: the driving force is the weight difference of 20 N, and it moves the total mass of 8 kg.' },
      { label: 'Back-substitute for T', formula: 'T = 3g + 3a = 30 + 7.5 = 37.5\\ \\text{N}', explanation: 'From the lighter body: its tension must both hold up 30 N of weight and accelerate 3 kg at 2.5 m/s².' },
      { label: 'Check the extremes', formula: 'T = \\frac{2 \\times 5 \\times 3}{8}\\,g = 37.5\\ \\text{N}', explanation: 'The symmetric formula agrees, and T must sit between the two weights, 30 N and 50 N — it does.' },
    ], result: 'a = 2.5 m/s², with the heavier side falling and the lighter rising, and T = 37.5 N — the same in every segment of the string.' },
    { kind: 'para', text: 'The checks write themselves. Equal masses: the driving difference vanishes, $a = 0$, and $T = mg$ — the machine hangs like a coat on a hook. One mass vanishing: $a \\to g$ and $T \\to 0$ — free fall with a string trailing behind. And the tension always lies between the two weights, 30 N and 50 N in the register, because it must both hold the lighter mass up and fail to hold the heavier one; 37.5 N sits exactly where it should. The elevator formula and the Atwood formula are the same physics in two costumes — apparent weight in one, string tension in the other.' },
    { kind: 'callout', tone: 'insight', title: 'The scale reads the contact force', text: 'A scale, a string, a floor and a seat all report the same quantity — the contact force with which they push or pull you. Ask "what does the scale read?" and you are asking for N or for T, never for mg. In the elevator register the answers are 600 N, 400 N and 0 N while the weight sits unmoved at 500 N: the contact force tracks the acceleration, the weight tracks the planet.' },
    { kind: 'formula', name: 'Apparent weight', latex: 'N = m(g \\pm a)', note: 'The plus sign for a lift accelerating up, the minus for one accelerating down; a = g gives the free-fall reading of zero.' },

    { kind: 'heading', text: 'The Ledger Reviewed' },
    { kind: 'terms', items: [
      { term: 'free-body diagram', def: 'The complete list of external forces acting on one isolated body, drawn as arrows from a point or a box — the ledger that feeds $\\Sigma F = ma$.' },
      { term: 'weight', def: 'The gravitational pull on a body, $W = mg$, directed straight down from the centre of mass; on the chapter register $g = 10$ m/s².' },
      { term: 'normal reaction', def: 'The push a surface exerts perpendicular to itself; it can never pull, and its size is computed from the perpendicular ledger, never assumed equal to mg.' },
      { term: 'tension', def: 'The pull a taut string exerts along itself on whatever it is tied to; a string can never push, and it goes slack at T = 0.' },
      { term: 'equilibrium of a particle', def: 'The state in which the net external force on the particle is zero; three concurrent forces in equilibrium close into a triangle.' },
      { term: 'Lami\u2019s theorem', def: 'For three concurrent forces in equilibrium, each force divided by the sine of the angle between the other two gives one common value.' },
      { term: 'apparent weight', def: 'The reading of a scale, which is the normal reaction N rather than the weight; it rises above mg when the contact accelerates up and falls below when it accelerates down.' },
      { term: 'massless string', def: 'The chapter\'s ideal string: it neither stretches nor weighs anything, so its tension is the same throughout and across every frictionless pulley it crosses.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'The examiner\u2019s contract', text: 'Every force question is marked on the free-body diagram first: name the body, draw only the forces acting on it, label each with its census direction rule, then resolve and apply the second law. A missing normal on an incline or a tension that pushes costs the question before any arithmetic is checked; the pinned numbers — 80 N at 37°, 115.47 N and 57.74 N in the corner, 37.5 N in the Atwood — are what the algebra must reproduce.' },
    { kind: 'para', text: 'Before the quiz, one look back at the whole ledger. Weight is booked on every body, straight down, no contact needed. Normal reactions are computed surface by surface — 50 N on the floor, 80 N on the 37° slope, 115.47 N and 57.74 N in the corner — and never assumed. Tension is chased through strings and pulleys, unchanged across every frictionless wheel, doubled on every hook: T₃ = 2T₁. Equilibrium closes by components or by Lami, the knot\'s 300, 500 and 400 N agreeing both ways, and the five-step ladder turns the whole craft into a routine you can run without thinking.' },
    { kind: 'para', text: 'One census line remains deliberately blank: friction, the tangential force that self-adjusts at every interface drawn in this lesson and hides its size until you test it. It owns the next lesson, "Friction at First Pass", where the smooth-surface promise is withdrawn and the ledger meets its slyest entry. Until then, the quiz and the exercise ladder below pin every number of this lesson — work them with the five steps visible, and when the answers land on 80, 115.47, 57.74, 500, 400, 600 and 37.5, you are not memorising; you are re-deriving a ledger that closes.' },

    { kind: 'quiz', items: [
      { q: 'A taut string tied to a block can exert on that block:', options: ['a push along its length whenever the situation needs one', 'a sideways force perpendicular to its length', 'either a push or a pull, but only along its length', 'only a pull along its length — tension, never a push'], answer: 3, explain: 'A string can only pull: tension acts along the string, away from the body, and a string asked to push simply goes slack, booking T = 0. Any situation that seems to need a push from a string needs a rod or a surface instead.' },
      { q: 'A 10 kg block rests on a smooth incline tilted at 37°. The normal reaction on the block is (register cos 37° = 0.8):', options: ['100 N', '80 N', '60 N', '50 N'], answer: 1, explain: 'The normal is perpendicular to the slope, and the perpendicular ledger gives N = mg cos 37° = 10 × 10 × 0.8 = 80 N. The 100 N option is the un-resolved weight; the 60 N option is mg sin 37°, the along-slope component, not the normal.' },
      { q: 'A 50 kg person stands on a scale in a lift accelerating downward at 2 m/s². The scale reads:', options: ['400 N', '600 N', '500 N', '0 N'], answer: 0, explain: 'Accelerating down, the scale reads N = m(g - a) = 50 × (10 - 2) = 400 N. The 600 N belongs to the upward case, 500 N is the at-rest reading, and 0 N only appears in free fall — the scale always reports the contact force, not the weight.' },
      { q: 'In the register\'s three-string knot (a 30 kg block on the vertical string C, string B at 37° above the horizontal, string A horizontal), the tension in string B is:', options: ['300 N', '400 N', '500 N', '600 N'], answer: 2, explain: 'The knot\'s vertical balance ties string B to the vertical string: the vertical component of the tension in B must carry the full 300 N, and with sin 37° = 0.6 the tension is 300/0.6 = 500 N. The 400 N is the horizontal string A, and 300 N is the vertical string C.' },
      { q: 'A cylinder of weight W rests symmetrically in a smooth V-groove whose walls each make 60° with the horizontal, so each wall\'s normal makes 60° with the vertical. Each wall pushes the cylinder with:', options: ['W/2', '2W', 'zero, because the two walls cancel each other', 'W'], answer: 3, explain: 'Vertical balance gives 2N cos 60° = W, and cos 60° = 0.5, so 2N × 0.5 = N = W — each wall pushes with the full weight, while the two horizontal components cancel by symmetry. The walls meet at 60°, which is exactly why cos 60° appears.' },
    ] },

    { kind: 'exercises', title: 'Practice — running the ledger', sets: [
      { level: 'L1', questions: [
        { q: 'A crate of mass 5 kg rests on a horizontal floor. Compute its weight, and state the normal reaction the floor exerts on it. (Register: g = 10 m/s².)', solution: ['Take the weight: $W = mg = 5 \\times 10 = 50$ N, directed straight down.', 'Split the contacts: one surface, so one normal reaction.', 'So, in equilibrium the vertical ledger closes with $N = 50$ N up — equal to the weight here because the floor is flat and the crate is at rest.'], answer: 'W = 50 N; N = 50 N' },
        { q: 'For each contact, give the direction rule: (a) a string tied to a block, (b) a floor under a block, (c) an incline under a block. Which of the three can never pull, and which can never push?', solution: ['Take the census: a string pulls along its length (tension T); a floor pushes perpendicular to itself (normal N, straight up here); an incline pushes perpendicular to its slope.', 'Now, the one-way rules: the string can never push — it goes slack instead — and the surfaces can never pull.', 'So, (a) pull along the string, (b) push vertically up, (c) push at 90° to the slope, whatever the slope\'s angle.'], answer: 'string: pull only; floor and incline: push only' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 10 kg block rests on a smooth 37° incline. List every force in its free-body diagram, give each force\'s size on the register (sin 37° = 0.6, cos 37° = 0.8), and state the direction of the normal reaction.', solution: ['Split the contacts: one surface (the incline) plus the Earth — and nothing else, since the contact is smooth.', 'Take the weight: $W = mg = 100$ N straight down; its components are 60 N along the slope and 80 N into the slope.', 'Take the normal: perpendicular to the incline, size fixed by the perpendicular ledger, $N = mg\\cos 37^\\circ = 100 \\times 0.8 = 80$ N.', 'So, the FBD has exactly two arrows: 100 N straight down and 80 N perpendicular to the slope, pointing away from it.'], answer: 'W = 100 N down; N = 80 N perpendicular to the incline' },
        { q: 'A 5 kg mass and a 3 kg mass hang from the ends of a massless string over a frictionless pulley (the Atwood register). Find the acceleration and the string tension, justifying each equation from a free-body diagram.', solution: ['Split the system: isolate the 5 kg, then the 3 kg — one FBD each, as in the figure.', 'Take the 5 kg (heavier, so it falls): $50 - T = 5a$.', 'Take the 3 kg (lighter, so it rises): $T - 30 = 3a$.', 'Add the ledgers: $20 = 8a$, so $a = 2.5$ m/s².', 'Back-substitute: $T = 30 + 3 \\times 2.5 = 37.5$ N.', 'Check: the heavier side gives $50 - 5 \\times 2.5 = 37.5$ N — the same T, as one massless string demands.'], answer: 'a = 2.5 m/s²; T = 37.5 N', figures: [{ caption: 'The Atwood register as two free bodies: the 5 kg ledger (T = 37.5 N up, W = 50 N down, a = 2.5 m/s² downward) and the 3 kg ledger (T = 37.5 N up, W = 30 N down, a = 2.5 m/s² upward).', svg: pf4ISvg(480, 320, 'Atwood machine: 5 kg and 3 kg hang from a massless string over a frictionless pulley; the 5 kg side shows T = 37.5 N up and W = 50 N down with a = 2.5 m/s² downward; the 3 kg side shows T = 37.5 N up and W = 30 N down with a = 2.5 m/s² upward', [
          pf4ITxt(240, 24, 'The Atwood pair, body by body', 13, cI.tealInk, 'middle', '700'),
          pf4ITxt(240, 44, 'the 5 kg falls, the 3 kg rises — one string, one T', 10.5, cI.ink),
          pf4ILine(180, 60, 300, 60, cI.ink, 3),
          pf4ILine(200, 60, 208, 50, cI.ink, 1.5), pf4ILine(280, 60, 288, 50, cI.ink, 1.5),
          pf4ILine(240, 60, 240, 86, cI.ink, 2.5),
          pf4ICircle(240, 110, 24, cI.paper, cI.ink, 2.5),
          pf4ICircle(240, 110, 3, cI.ink),
          `<path d="M 216 110 A 24 24 0 0 1 264 110" fill="none" stroke="#0f766e" stroke-width="2.5"/>`,
          pf4ILine(216, 110, 216, 170, cI.tealInk, 2.5),
          pf4ILine(264, 110, 264, 200, cI.tealInk, 2.5),
          pf4IBox(194, 170, 44, 46, cI.panel2, cI.orange),
          pf4ITxt(216, 197, '5 kg', 10.5, cI.ink),
          pf4IBox(242, 200, 44, 46, cI.panel, cI.sep),
          pf4ITxt(264, 227, '3 kg', 10.5, cI.ink),
          pf4ITxt(204, 150, 'T = 37.5 N', 10.5, cI.tealInk, 'end', '700'),
          pf4ITxt(276, 150, 'T = 37.5 N', 10.5, cI.tealInk, 'start', '700'),
          pf4IArrow(216, 216, 216, 250, cI.orange, 2.5),
          pf4ITxt(206, 240, 'W = 50 N', 10.5, cI.orange, 'end', '700'),
          pf4IArrow(264, 246, 264, 284, cI.orange, 2.5),
          pf4ITxt(274, 272, 'W = 30 N', 10.5, cI.orange, 'start', '700'),
          pf4IArrow(160, 168, 160, 200, cI.red, 2.5),
          pf4ITxt(150, 190, 'a = 2.5 m/s²', 10.5, cI.red, 'end', '700'),
          pf4IArrow(320, 242, 320, 210, cI.red, 2.5),
          pf4ITxt(330, 230, 'a = 2.5 m/s²', 10.5, cI.red, 'start', '700'),
        ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'A 10 kg sphere rests on a smooth 30° incline and leans against a smooth vertical wall at the foot of the incline. Find both contact forces, and explain why the wall is needed at all.', solution: ['Split the contacts: the incline pushes with $N_A$ perpendicular to the slope, the wall pushes back horizontally with $N_B$, and the weight is $W = 100$ N down.', 'Take vertical balance: $N_A\\cos 30^\\circ = 100$, so $N_A = 100/\\cos 30^\\circ = 115.47$ N.', 'Take horizontal balance: $N_B = N_A\\sin 30^\\circ = 115.47 \\times 0.5 = 57.74$ N.', 'So, the wall exists because the incline\'s tilted push drives the sphere sideways into it — without the wall the sphere would slide, and $N_B$ is exactly the push that stops it.'], answer: 'N from incline = 115.47 N; N from wall = 57.74 N' },
        { q: 'A 60 kg man stands on the floor of a 40 kg cabin. The cabin hangs from one end of a rope over a fixed overhead pulley, and the man holds the free end; the whole register hangs at rest. Find the rope tension and the force the floor exerts on the man.', solution: ['Split the choice: take man plus cabin as ONE system first, so both rope strands enter from outside the boundary.', 'Take the system: the two strands pull up with T each, and the weight is $(60 + 40) \\times 10 = 1000$ N, so $2T = 1000$ and $T = 500$ N.', 'Now, isolate the man: rope up with 500 N, floor up with N, weight down with 600 N.', 'So, $500 + N = 600$, giving $N = 100$ N.', 'Check: the man is lighter on his feet by exactly the tension he supplies — his arm and the floor share the job of holding him up.'], answer: 'T = 500 N; N = 100 N' },
      ] },
      { level: 'L4', questions: [
        { q: 'The register knot: string C hangs vertically from the knot carrying a 30 kg block; string B runs from the knot up to the ceiling at 37° above the horizontal; string A runs horizontally from the knot to a wall. Find all three tensions (sin 37° = 0.6, cos 37° = 0.8) and cross-check with Lami.', solution: ['Split the register: isolate the block, then the knot — three concurrent tensions hold it, as the figure shows.', 'Take the block: $T_C = 30 \\times 10 = 300$ N.', 'Take vertical balance at the knot: $T_B\\sin 37^\\circ = T_C$, so $T_B = 300/0.6 = 500$ N.', 'Take horizontal balance: $T_A = T_B\\cos 37^\\circ = 500 \\times 0.8 = 400$ N.', 'Now, Lami with the angles 143°, 90° and 127°: $300/\\sin 143^\\circ = 300/0.6 = 500$ and $400/\\sin 127^\\circ = 400/0.8 = 500$ — one common value, so the ledger closes.', 'Hence $T_C = 300$ N, $T_B = 500$ N, $T_A = 400$ N.'], answer: 'T_C = 300 N; T_B = 500 N; T_A = 400 N', figures: [{ caption: 'The knot\u2019s ledger: three tensions leaving the knot at 143°, 90° and 127° to one another — T_A = 400 N, T_B = 500 N, T_C = 300 N close the triangle.', svg: pf4ISvg(500, 370, 'Three-string knot: string A runs horizontally left to a wall, string B rises at 37 degrees to a ceiling on the right, string C hangs vertically down to a 30 kg block; angles between the strings are 143, 90 and 127 degrees; tensions are T_A = 400 N, T_B = 500 N, T_C = 300 N', [
          pf4ITxt(250, 24, 'The three-string knot of the register', 13, cI.tealInk, 'middle', '700'),
          pf4ITxt(250, 44, 'angles 143°, 90°, 127° — Lami closes the ledger', 10.5, cI.ink),
          pf4ILine(60, 140, 60, 240, cI.ink, 3),
          pf4ILine(60, 160, 50, 152, cI.ink, 1.5), pf4ILine(60, 200, 50, 192, cI.ink, 1.5), pf4ILine(60, 240, 50, 232, cI.ink, 1.5),
          pf4ILine(340, 100, 450, 100, cI.ink, 3),
          pf4ILine(350, 100, 358, 90, cI.ink, 1.5), pf4ILine(390, 100, 398, 90, cI.ink, 1.5), pf4ILine(430, 100, 438, 90, cI.ink, 1.5),
          pf4ILine(60, 190, 250, 190, cI.tealInk, 2.5),
          pf4ILine(250, 190, 370, 100, cI.tealInk, 2.5),
          pf4ILine(250, 190, 250, 300, cI.tealInk, 2.5),
          pf4ICircle(250, 190, 3.5, cI.red),
          pf4IBox(220, 300, 60, 50, cI.panel2, cI.orange),
          pf4ITxt(250, 331, '30 kg', 11.5, cI.ink),
          pf4IArrow(200, 190, 170, 190, cI.tealInk, 2.5),
          pf4IArrow(290, 160, 314, 142, cI.tealInk, 2.5),
          pf4IArrow(250, 220, 250, 250, cI.tealInk, 2.5),
          `<path d="M 210 190 A 40 40 0 0 1 282 166" fill="none" stroke="#166534" stroke-width="1.5"/>`,
          `<path d="M 250 230 A 40 40 0 0 1 210 190" fill="none" stroke="#166534" stroke-width="1.5"/>`,
          `<path d="M 282 166 A 40 40 0 0 1 250 230" fill="none" stroke="#166534" stroke-width="1.5"/>`,
          pf4ITxt(230, 134, '143°', 10.5, cI.ink, 'middle', '700'),
          pf4ITxt(203, 240, '90°', 10.5, cI.ink, 'middle', '700'),
          pf4ITxt(307, 224, '127°', 10.5, cI.ink, 'middle', '700'),
          pf4ITxt(140, 176, 'T_A = 400 N', 10.5, cI.tealInk, 'middle', '700'),
          pf4ITxt(262, 270, 'T_C = 300 N', 10.5, cI.tealInk, 'start', '700'),
          pf4ITxt(362, 130, 'T_B = 500 N', 10.5, cI.tealInk, 'start', '700'),
        ]) }] },
        { q: 'A 50 kg passenger stands on a scale in a lift. Compute the reading when the lift (a) accelerates up at 2 m/s², (b) accelerates down at 2 m/s², (c) is in free fall — and state what the scale actually measures.', solution: ['Split the passenger\'s ledger: weight $W = 50 \\times 10 = 500$ N down, normal reaction N up, nothing else — the figure shows the three states.', 'Take (a): $N - 500 = 50 \\times 2$, so $N = 600$ N.', 'Take (b): $500 - N = 50 \\times 2$, so $N = 400$ N.', 'Take (c): free fall means $a = g = 10$ m/s², so $N = 50 \\times (10 - 10) = 0$ N.', 'Check: in (c) gravity still acts — the scale reads zero only because it falls with the passenger, so nothing is pressed between them.', 'So, the scale reads the contact force N, never the weight: 600 N, 400 N, 0 N.'], answer: '600 N; 400 N; 0 N — the scale reads N', figures: [{ caption: 'Three lift states of the 50 kg register: N = 600 N accelerating up, N = 400 N accelerating down, N = 0 N in free fall — the weight stays 500 N throughout.', svg: pf4ISvg(620, 270, 'Three elevator states for a 50 kg person: accelerating up at 2 m/s² the floor pushes N = 600 N; accelerating down at 2 m/s² the floor pushes N = 400 N; in free fall N = 0 N while the weight stays 500 N', [
          pf4ITxt(310, 20, 'The elevator register: one passenger, three readings', 13, cI.tealInk, 'middle', '700'),
          pf4ITxt(110, 44, 'lift up: a = 2 m/s²', 11, cI.ink, 'middle', '700'),
          pf4ITxt(310, 44, 'lift down: a = 2 m/s²', 11, cI.ink, 'middle', '700'),
          pf4ITxt(510, 44, 'free fall: a = 10 m/s²', 11, cI.ink, 'middle', '700'),
          pf4ITxt(110, 64, 'N = 600 N', 10.5, cI.tealInk, 'middle', '700'),
          pf4ITxt(310, 64, 'N = 400 N', 10.5, cI.tealInk, 'middle', '700'),
          pf4ITxt(510, 64, 'N = 0 N', 10.5, cI.tealInk, 'middle', '700'),
          pf4IArrow(110, 116, 110, 76, cI.tealInk, 2.5),
          pf4IArrow(310, 116, 310, 76, cI.tealInk, 2.5),
          pf4IBox(86, 116, 48, 44, cI.panel2, cI.orange),
          pf4IBox(286, 116, 48, 44, cI.panel2, cI.orange),
          pf4IBox(486, 116, 48, 44, cI.panel2, cI.orange),
          pf4ITxt(110, 142, '50 kg', 10.5, cI.ink),
          pf4ITxt(310, 142, '50 kg', 10.5, cI.ink),
          pf4ITxt(510, 142, '50 kg', 10.5, cI.ink),
          pf4IArrow(110, 160, 110, 194, cI.orange, 2.5),
          pf4IArrow(310, 160, 310, 194, cI.orange, 2.5),
          pf4IArrow(510, 160, 510, 194, cI.orange, 2.5),
          pf4ITxt(110, 216, 'W = 500 N', 10.5, cI.orange, 'middle', '700'),
          pf4ITxt(310, 216, 'W = 500 N', 10.5, cI.orange, 'middle', '700'),
          pf4ITxt(510, 216, 'W = 500 N', 10.5, cI.orange, 'middle', '700'),
          pf4IArrow(160, 148, 160, 118, cI.red, 2.5),
          pf4ITxt(170, 136, 'a', 10, cI.red, 'start', '700'),
          pf4IArrow(360, 118, 360, 148, cI.red, 2.5),
          pf4ITxt(370, 136, 'a', 10, cI.red, 'start', '700'),
          pf4IArrow(560, 112, 560, 160, cI.red, 2.5),
          pf4ITxt(570, 136, 'a', 10, cI.red, 'start', '700'),
          pf4ITxt(110, 240, 'N = 50 × (10 + 2) = 600 N', 10.5, cI.amber, 'middle', '700'),
          pf4ITxt(310, 240, 'N = 50 × (10 - 2) = 400 N', 10.5, cI.amber, 'middle', '700'),
          pf4ITxt(510, 240, 'N = 50 × (10 - 10) = 0 N', 10.5, cI.amber, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The overhead pulley of the man-in-cabin register carries T = 500 N in each of the two segments of its rope. What force does its ceiling hook feel, and why?', solution: ['Split the pulley out as its own body: the ledger does not know it is a wheel.', 'Take its two segments: each pulls down on the pulley with 500 N, and the pulls add because they leave in different directions.', 'So, the hook must hold $2 \\times 500 = 1000$ N — the T₃ = 2T₁ rule of the two-pulley register.', 'Check: this is exactly the 1000 N the cabin system weighs, which is why the register balances.'], answer: '1000 N (= 2T₁)' },
        { q: 'The pulley of the 5 kg + 3 kg Atwood register carries T = 37.5 N in each of its two segments. What does its hook feel?', solution: ['Split: the pulley is a body too, with its own ledger.', 'Take the two segments: each pulls down with 37.5 N.', 'So, the hook feels $2 \\times 37.5 = 75$ N — the same T₃ = 2T₁ arithmetic, one register over.', 'Check: 75 N is far below the 1000 N of the cabin pulley, because that register carries ten times the weight with the same hook rule.'], answer: '75 N' },
      ] },
      { level: 'L6', questions: [
        { q: 'Two Atwood registers: (a) a 6 kg and a 4 kg mass over a frictionless pulley; (b) the lesson\'s 5 kg + 3 kg register. Compute a and T for both, and say which register runs gentler.', solution: ['Take (a): $a = (6 - 4) \\times 10/(6 + 4) = 20/10 = 2$ m/s², and $T = 2 \\times 6 \\times 4 \\times 10/10 = 48$ N.', 'Take (b): $a = (5 - 3) \\times 10/8 = 2.5$ m/s², and $T = 2 \\times 5 \\times 3 \\times 10/8 = 37.5$ N.', 'So, (a) accelerates less — 2 against 2.5 m/s² — but pulls with more tension, 48 against 37.5 N.', 'Check: each T sits between the two weights it separates — 48 between 40 and 60 N, 37.5 between 30 and 50 N — and closer mass ratios give gentler runs.'], answer: '(a) a = 2 m/s², T = 48 N; (b) a = 2.5 m/s², T = 37.5 N' },
        { q: 'A 40 kg girl stands on a bathroom scale in a lift that accelerates downward at 5 m/s². Show that the scale reads exactly half her weight, and explain what the reading does as the downward acceleration grows to g.', solution: ['Take her ledger: weight $W = 40 \\times 10 = 400$ N down, normal reaction N up, accelerating down at 5 m/s².', 'So, $400 - N = 40 \\times 5 = 200$, giving $N = 200$ N — exactly half of 400 N, because a = g/2 makes N = m(g - g/2) = mg/2.', 'Now, push the limit: as a grows toward $g = 10$ m/s², $N = 40 \\times (10 - a)$ slides from 200 N to 0 N — the free-fall reading.', 'Hence the scale reads 400 N at rest, 200 N here, 0 N in free fall — the contact force tracks the acceleration, never the weight.'], answer: '200 N — half her 400 N weight' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.3 — from docs/research/pf-ch04-wip/part-pf404.ts */
/* ================================================================== */

const cJ = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fJ = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf4JSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4JTxt = (x: number, y: number, s: string, size = 13, color = cJ.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fJ}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4JLine = (x1: number, y1: number, x2: number, y2: number, color = cJ.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4JBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4JCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4JArrow = (x1: number, y1: number, x2: number, y2: number, color = cJ.ink, w = 2.5): string =>
  pf4JLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf404: Lesson = {
  id: 'pf-friction-at-first-pass',
  number: '4.4',
  title: 'Friction at First Pass',
  concepts: ['static friction', 'kinetic friction', 'coefficient of friction', 'self-adjusting friction', 'angle of friction', 'angle of repose', 'direction of friction'],
  objectives: [
    'State the three properties of friction: static friction balances the applied push up to the ceiling μₛN, and sliding drops the force to a fixed μₖN',
    'Draw and read the f–F graph, locating the 45-degree static line, the breakaway peak and the kinetic plateau',
    'Assign the direction of friction by the relative-slip test, and explain cases where friction points forward and accelerates the body',
    'Compute breakaway coefficients, sliding accelerations and the riding limit of a block on an accelerating truck',
    'Connect the coefficient to geometry through the angle of friction and the angle of repose, whose tangents both equal μₛ',
  ],
  prerequisites: ['pf-the-free-body-ledger'],
  sources: ['cengage-p1-newton-friction', 'ncert-class9-force-laws'],
  blocks: [
    { kind: 'heading', text: 'From Smooth Idealisation to Real Grip' },
    { kind: 'para', text: 'Lesson 4.3, "The Free-Body Ledger", taught the discipline that makes Newton\'s laws usable: isolate the body, draw every external force on it, resolve, and only then write the equations. But every contact in that lesson was quietly idealised — drawn smooth. The tables, the floors and the beds under our blocks offered normal reactions and nothing else, so a fingertip could have set a crate gliding forever. Real surfaces are not smooth partners. They grip, they drag, they resist, and the ledger of this lesson finally writes that grip in. The force hiding inside every contact since lesson 4.1 now gets its full entry: name, direction, ceiling and price.' },
    { kind: 'para', text: 'Recall how the entry splits. When two bodies press together, the total contact force on either one can be resolved into a perpendicular component and a tangential component. The perpendicular component is the normal reaction $N$, ledgered in every drawing so far; friction is its tangential sibling — parallel to the surfaces, opposing their slip. The two are born of one contact: the normal reaction pushes the bodies apart across the surface, while friction grips along it. One convention before any number appears: this chapter keeps the school register $g = 10\\ \\text{m/s}^2$, so a 10 kg block presses its floor with $N = mg = 100$ N. That 100 N is the budget from which every friction force in this lesson is priced, and the price list turns out to be astonishingly short.' },

    { kind: 'heading', text: 'Where Friction Comes From' },
    { kind: 'para', text: '"But where does friction come from?" is the question every honest student asks, and it has a deflating answer: friction is not a new force of nature at all. It is the ordinary electrical interaction between the atoms of two surfaces, wearing work clothes. Every atom is a nucleus wrapped in electrons, and when the atoms of one body crowd against the atoms of another, their charges push and pull — the very same electromagnetic handshake you already trust as the normal reaction. Friction is that handshake acting along the surface instead of across it. Nothing new enters the free-body ledger; a familiar force simply turns to look along a new direction.' },
    { kind: 'para', text: 'The disguise survives because of a geometrical fact any magnified photograph confirms: surfaces are rough. A polished steel table that looks like a mirror to the eye is, at the scale of a micrometre, a mountain range. Set two such ranges face to face and they touch only where peak meets peak — a handful of scattered spots — while everywhere else a canyon of empty space keeps the bodies apart. The real contact area, the sum of those few peak-to-peak patches, can be thousands of times smaller than the apparent area, the full face that seems to lie flush against the other. The whole normal force funnels through those few patches, and what happens there sets the price of every push you will ever make.' },
    { kind: 'para', text: 'At each genuine spot the pressure is enormous, because the full load squeezes through a minuscule area, and the peaks flatten and deform until their atoms sit close enough to bond. In metals the spots literally weld: atom bonds to atom exactly as within a single piece, no heat required — hence the name cold weld. Figure 1 draws the situation in section: two rough plates, a drag pulling the upper one, and the entire load riding on three welded junctions while the apparent area spans the whole width. Sliding never glides over these welds; it snaps them, one after another, and every snap costs force. Friction is the price of snapping welds and ploughing the surviving peaks through one another.' },
    { kind: 'figure', caption: 'A contact magnified: the plates touch only at welded peaks, so the real contact area is thousands of times smaller than the apparent one — and the drag must snap the welds to slide.', svg: pf4JSvg(640, 360, 'Magnified cross-section of two rough plates: the jagged faces touch only at three welded peaks; a rightward drag arrow above the top plate and an apparent-contact-area bracket below', [
      pf4JTxt(320, 32, 'A contact, magnified a thousandfold', 17, cJ.tealInk, 'middle', '700'),
      pf4JTxt(320, 52, 'flat to the eye — but the surfaces meet only at scattered peaks', 11.5, cJ.ink, 'middle'),
      pf4JArrow(240, 78, 390, 78, cJ.tealInk, 3),
      pf4JTxt(402, 82, 'the drag shears the welds', 10.5, cJ.tealInk, 'start'),
      `<polygon points="110,100 530,100 530,168 500,190 470,164 440,196 410,164 380,188 350,162 320,196 290,162 260,188 230,162 200,196 170,162 140,188 110,168" fill="#fef3c7" stroke="#0f766e" stroke-width="2.5"/>`,
      pf4JTxt(320, 135, 'top plate', 11, cJ.ink, 'middle'),
      `<polygon points="110,232 140,208 170,236 200,196 230,236 260,210 290,238 320,196 350,238 380,210 410,238 440,196 470,238 500,208 530,232 530,300 110,300" fill="#ffedd5" stroke="#166534" stroke-width="2.5"/>`,
      `<ellipse cx="200" cy="196" rx="15" ry="8" fill="#dc2626" opacity="0.3"/>`,
      `<ellipse cx="320" cy="196" rx="15" ry="8" fill="#dc2626" opacity="0.3"/>`,
      `<ellipse cx="440" cy="196" rx="15" ry="8" fill="#dc2626" opacity="0.3"/>`,
      pf4JCircle(200, 196, 4.5, cJ.red), pf4JCircle(320, 196, 4.5, cJ.red), pf4JCircle(440, 196, 4.5, cJ.red),
      pf4JLine(320, 204, 320, 240, cJ.red, 1.5),
      pf4JTxt(320, 258, 'cold-welded junction — the real contact', 10.5, cJ.red, 'middle'),
      pf4JTxt(320, 288, 'bottom plate (held fixed)', 11, cJ.ink, 'middle'),
      pf4JArrow(320, 326, 114, 326, cJ.amber, 2), pf4JArrow(320, 326, 526, 326, cJ.amber, 2),
      pf4JTxt(320, 348, 'apparent contact area — the eye sees full contact; the load rides the welds', 11, cJ.amber, 'middle'),
    ]) },
    { kind: 'para', text: 'This one microscopic picture pays for three macroscopic facts that a "friction is just there" view cannot explain. First, why friction is nearly independent of the apparent area: stand a brick on its large face or on its small end and the load is unchanged, so the peaks flatten until the real contact area is about the same, and the weld-snap price is about the same. Second, why friction grows with the normal force: press harder and more peaks come into play, more welds form, and the price climbs with the squeezing. Third, why friction is electrical at root: coatings and lubricants change how willingly the peaks weld, which is why a film of oil can quiet a squeaking hinge without changing its geometry at all. The laws below describe this picture; they do not compete with it.' },
    { kind: 'callout', tone: 'insight', title: 'Friction is electromagnetism in work clothes', text: 'The normal reaction and friction are two components of one contact force, both born of the same electrical push between atoms — the normal part across the surface, the frictional part along it. To ledger friction is not to add a new force of nature; it is to resolve a contact force you already trusted.' },

    { kind: 'heading', text: 'Three Properties, Two Regimes' },
    { kind: 'para', text: 'The grip behaves differently before and after sliding begins, and the whole subject splits accordingly into two regimes with three properties. Property one — the balancer: while the body rests, static friction adjusts itself to exactly balance whatever tangential force is applied. Push a heavy crate with 12 N and nothing visibly happens, because the floor answers with exactly 12 N of friction pointing back. Push with 25 N and the answer rises to 25 N. Static friction is not a fixed number to look up; it is a reactive force that mirrors the push newton for newton — but only up to a point, and the point has a price tag.' },
    { kind: 'para', text: 'Property two — the ceiling: the mirroring has a limit, and the limit is priced by the normal force. The largest static friction a contact can deliver is $f_s^{max} = \\mu_s N$, where $\\mu_s$ is the coefficient of static friction, a pure number carrying no units that measures how willingly the particular pair of surfaces welds. Every push below the ceiling is answered exactly; a push beyond it cannot be answered, and the body breaks away. The full law is therefore the inequality $f_s \\leq \\mu_s N$, with equality only at the verge of slipping — the last instant before motion. Confusing the actual friction with the maximum friction is the commonest error of the chapter, and the graph below exists precisely to keep the two apart.' },
    { kind: 'para', text: 'Property three — the drop: the instant sliding starts, friction stops adjusting and settles at the fixed value $f_k = \\mu_k N$, the kinetic friction, with $\\mu_k$ the coefficient of kinetic friction. For the same pair of surfaces $\\mu_k$ is usually smaller than $\\mu_s$: a sliding body shears its welds continuously instead of holding them taut, and the peaks ride over one another instead of locking. Hence the everyday experience that a heavy crate is hardest at the very start — pay the static ceiling to break the welds, and the bill drops to the kinetic price — and hence the engineering inside anti-lock brakes, which keep a tyre rolling at the point of slipping, where the static ceiling beats the skidding kinetic price.' },
    { kind: 'figure', caption: 'The f–F graph for the 10 kg register block (N = 100 N): friction equals the push along the 45° line to the 30 N ceiling at F = 30 N, then breaks away and drops to the 25 N kinetic plateau.', svg: pf4JSvg(640, 420, 'Graph of friction against applied force for a 10 kilogram block: a 45-degree static line rises to a 30 newton peak at F = 30 newtons, then drops to a 25 newton kinetic plateau', [
      pf4JTxt(320, 32, 'The f–F graph: friction answers the push', 17, cJ.tealInk, 'middle', '700'),
      pf4JTxt(320, 52, '10 kg block on a level floor: N = 100 N, μₛ = 0.3, μₖ = 0.25', 11.5, cJ.ink, 'middle'),
      pf4JLine(90, 330, 470, 330, cJ.ink, 2), pf4JLine(90, 44, 90, 338, cJ.ink, 2),
      pf4JLine(90, 330, 90, 336, cJ.ink, 1.5), pf4JLine(170, 330, 170, 336, cJ.ink, 1.5), pf4JLine(250, 330, 250, 336, cJ.ink, 1.5), pf4JLine(330, 330, 330, 336, cJ.ink, 1.5), pf4JLine(410, 330, 410, 336, cJ.ink, 1.5),
      pf4JTxt(90, 350, '0', 10, cJ.ink), pf4JTxt(170, 350, '10', 10, cJ.ink), pf4JTxt(250, 350, '20', 10, cJ.ink), pf4JTxt(330, 350, '30', 10, cJ.ink), pf4JTxt(410, 350, '40', 10, cJ.ink),
      pf4JTxt(280, 372, 'applied force F (N)', 11, cJ.ink, 'middle'),
      pf4JLine(84, 330, 90, 330, cJ.ink, 1.5), pf4JLine(84, 250, 90, 250, cJ.ink, 1.5), pf4JLine(84, 170, 90, 170, cJ.ink, 1.5), pf4JLine(84, 90, 90, 90, cJ.ink, 1.5),
      pf4JTxt(78, 334, '0', 10, cJ.ink, 'end'), pf4JTxt(78, 254, '10', 10, cJ.ink, 'end'), pf4JTxt(78, 174, '20', 10, cJ.ink, 'end'), pf4JTxt(78, 94, '30', 10, cJ.ink, 'end'),
      pf4JTxt(48, 60, 'f (N)', 11, cJ.ink, 'middle'),
      pf4JLine(130, 330, 128.64, 319.65, cJ.amber, 1.5), pf4JLine(128.64, 319.65, 124.64, 310, cJ.amber, 1.5), pf4JLine(124.64, 310, 118.28, 301.72, cJ.amber, 1.5),
      pf4JTxt(148, 322, '45°', 9.5, cJ.amber, 'middle'),
      pf4JLine(330, 136, 330, 328, cJ.sep, 1.5, '6 6'),
      pf4JLine(90, 330, 330, 90, cJ.tealInk, 3.5),
      pf4JLine(330, 90, 330, 130, cJ.orange, 3.5),
      pf4JLine(330, 130, 450, 130, cJ.orange, 3.5),
      pf4JCircle(330, 90, 4.5, cJ.red), pf4JCircle(330, 130, 4.5, cJ.orange), pf4JCircle(450, 130, 3.5, cJ.orange),
      pf4JTxt(230, 300, 'static: f = F (45°)', 10.5, cJ.tealInk, 'middle'),
      pf4JTxt(342, 78, 'ceiling: μₛN = 30 N', 10.5, cJ.red, 'start'),
      pf4JTxt(340, 112, 'breakaway drop', 10, cJ.orange, 'start'),
      pf4JTxt(395, 152, 'kinetic plateau: μₖN = 25 N', 10.5, cJ.orange, 'middle'),
      pf4JTxt(320, 404, 'below a 30 N push the answer equals the push; above it, friction holds at 25 N', 11, cJ.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 2 is the most-quoted graph of the chapter and deserves a slow read. The horizontal axis carries the applied force $F$; the vertical axis carries the friction $f$ that answers it; and the scales are equal, so the static climb is literally drawn at 45 degrees. From the origin the graph rides the line $f = F$, because in the static regime the answer equals the push newton for newton. The ride ends at the ceiling: for the 10 kg register block on a floor with $\\mu_s = 0.3$, the normal force is 100 N and the ceiling is $0.3 \\times 100 = 30$ N, reached exactly when the push itself has climbed to 30 N. There the curve peaks — and breaks. The moment sliding begins, friction drops to the kinetic plateau at $\\mu_k N = 0.25 \\times 100 = 25$ N and stays flat there, no matter how much harder the push grows.' },
    { kind: 'para', text: 'Each region of the graph is a question an examiner will ask. Left of the peak: a push below the ceiling — what friction answers? The same number, read off the 45-degree line. At the peak: what is the largest push the block takes without moving? 30 N, the ceiling itself. On the plateau: the block slides under a 40 N push — what friction acts? 25 N, indifferent to both the size of the push and the speed of the slide. The vertical segment joining peak to plateau is the breakaway itself, the only place where the friction force is discontinuous, and the lurch a crate makes when it finally moves is that discontinuity felt through your palms. Notice also what the graph never does: it never dips below zero, and it never climbs again after the drop — both would break the direction rules ahead.' },
    { kind: 'table', caption: 'The two friction regimes at a glance', head: ['Question at the contact', 'Static regime (holding)', 'Kinetic regime (sliding)'], rows: [
      ['When does it apply?', 'While the surfaces grip without slipping', 'While the surfaces slide over each other'],
      ['What sets its size?', 'Whatever balances the push, up to the ceiling μₛN', 'The fixed value μₖN, regardless of push or speed'],
      ['Which way does it point?', 'Against the impending slip', 'Against the actual relative sliding'],
      ['The classic error', 'Quoting the ceiling when the push is smaller', 'Letting the force grow with speed'],
    ] },
    { kind: 'formula', name: 'The two friction laws', latex: 'f_s \\leq \\mu_s N \\;\\; (\\text{static; equality at the verge}), \\qquad f_k = \\mu_k N \\;\\; (\\text{kinetic})', note: 'The coefficients are pure numbers for a given pair of surfaces, ordered μₖ ≤ μₛ; N is the normal reaction between them.' },
    { kind: 'callout', tone: 'warn', title: 'The ceiling is a limit, not a value', text: 'Static friction does not equal $\\mu_s N$ in general — it equals whatever balances the push, up to that limit. Reach for $f = \\mu_s N$ only when the problem says "verge of slipping", "about to move" or "maximum". On the graph: the actual friction lives on the 45-degree line, and only the single peak point touches the ceiling.' },
    { kind: 'example', title: 'Pricing the ceiling and the plateau', steps: [
      'Split the contact: level floor, no vertical acceleration, so the ledger\'s vertical balance gives $N = mg = 10 \\times 10 = 100$ N.',
      'Take the static ceiling: $f_s^{max} = \\mu_s N = 0.3 \\times 100 = 30$ N — the peak of the graph.',
      'Take the kinetic price: $f_k = \\mu_k N = 0.25 \\times 100 = 25$ N — the plateau.',
      'Check: both are forces in newtons; the coefficients 0.3 and 0.25 themselves carry no units at all.',
    ], answer: 'ceiling 30 N; kinetic plateau 25 N' },

    { kind: 'heading', text: 'The Self-Adjusting Ladder' },
    { kind: 'para', text: 'Static friction is best watched in a sequence, so here is the worked ladder for the register block: 10 kg on a rough level floor, $\\mu_s = 0.3$, $\\mu_k = 0.25$, hence a ceiling of 30 N and a kinetic price of 25 N. The push rises in three steps — 12 N, 25 N, 40 N — and at every step the ledger is asked the same two questions: what friction answers, and does the block move? Walked slowly, the ladder is the f–F graph of Figure 2 paused at three interesting heights: one comfortable rung, one rung just below the ceiling, and one beyond it.' },
    { kind: 'example', title: 'The ladder: pushes of 12 N, 25 N, 40 N', steps: [
      'Split: compare each push with the 30 N ceiling before touching any formula.',
      'Push 12 N: below the ceiling, so static friction self-adjusts to the push — $f = 12$ N backward, and the block stays at rest with zero net force.',
      'Push 25 N: still below the ceiling, so $f = 25$ N and the block again holds — the same contact that answered 12 N a moment ago now answers 25 N; nothing about the surfaces changed, only the demand.',
      'Push 40 N: above the ceiling, so the welds snap. The block breaks away and slides, and the regime switches: $f_k = \\mu_k N = 0.25 \\times 100 = 25$ N.',
      'Now, the net force while sliding: $40 - 25 = 15$ N forward.',
      'Hence the acceleration: $a = 15/10 = 1.5\\ \\text{m/s}^2$.',
    ], answer: 'f = 12 N (rest), then 25 N (rest); at 40 N it slides under fₖ = 25 N with a = 1.5 m/s²' },
    { kind: 'para', text: 'Two remarks make the ladder stick. The middle rung is the most instructive: the 25 N push is answered by 25 N of static friction even though 25 N happens to equal the kinetic price — a coincidence of numbers, not of physics. The resting contact knows nothing of $\\mu_k$; it answers the demand, and a demand of 25 N stands comfortably against a 30 N credit line. The top rung shows the switch: asked for 40 N, the contact pays out its ceiling of 30 N, the welds snap, and the friction immediately resets to the fixed 25 N. That five-newton fall is why a block that finally breaks away lurches forward — the resistance drops, and the surplus push goes straight into acceleration.' },
    { kind: 'para', text: 'The breakaway is not just a spectacle; it is measurable, and measuring it is the standard laboratory route to $\\mu_s$. Load a block, push sideways, and record the push at which it first moves: at that instant the push equals the ceiling — the peak abscissa of the f–F graph — so the coefficient follows from a single division. The order of operations in every static-friction problem copies this measurement: find the normal force, price the ceiling, compare the demand against it, and only then decide between rest and breakaway. Writing the friction force before checking the ceiling puts the answer before the question, and examiners read scripts in the correct order even when candidates do not.' },
    { kind: 'derivation', title: 'Pricing μₛ from the breakaway', statement: 'A block of weight 100 N resting on a level floor first moves when the horizontal push reaches 25 N. Derive the coefficient of static friction.', steps: [
      { label: 'Normal reaction', formula: 'N = mg = 100\\ \\text{N}', explanation: 'On a level floor with no vertical acceleration, the normal reaction equals the weight — the ledger\'s vertical balance.' },
      { label: 'Breakaway condition', formula: 'F_{break} = \\mu_s N', explanation: 'At first motion the push sits exactly at the static ceiling — the peak of the f–F graph.' },
      { label: 'Solve', formula: '\\mu_s = 25/100 = 0.25', explanation: 'The breakaway push divided by the normal reaction prices the grip: a pure number, no units.' },
    ], result: 'μₛ = 0.25: the block answers any push up to 25 N exactly and breaks away at 25 N.' },

    { kind: 'heading', text: 'Which Way Does Friction Point?' },
    { kind: 'para', text: 'Magnitude is half the law; direction is the other half, and it carries the sharpest misconceptions of the chapter. The kinetic rule states cleanly: kinetic friction opposes the relative motion — the velocity of the body relative to the surface supplying the friction. Not the body\'s velocity relative to the ground, not "the way it is moving" in any loose sense, but its slipping velocity measured against the very surface in question. A crate sliding forward over a stationary floor is pushed back. A crate resting on a conveyor belt that races forward beneath it slips backward relative to the belt, so the belt\'s friction on the crate points forward — forward in the ground frame, on a crate that is itself moving forward. The relative clause does all the work.' },
    { kind: 'para', text: 'The static rule is one step subtler, because at rest there is no actual sliding to oppose — so static friction opposes the impending relative motion: the slip that would begin a moment later if the contact were suddenly lubricated into frictionlessness. The recipe never fails: freeze the scene, switch friction off in your imagination, decide which way the body would start to slide relative to the surface, and point the static friction exactly against that would-be slip. Impending slip is fixed by the geometry and the other forces, not by friction itself, so the thought experiment always has an answer before friction is ever priced.' },
    { kind: 'para', text: 'Now the register this section owes you: a block lying loose on the flat bed of a truck that accelerates forward at 3 m/s², with $\\mu_s = 0.4$ between block and bed. Run the thought experiment: friction off, and the bed slides out from under the block, which — obeying the first law — tends to be left behind. Relative to the bed, the impending slip is backward, so the static friction on the block points forward. And since nothing else pushes the block horizontally, that forward friction is the entire motive force of the ride: the floor of the truck is what accelerates the block, exactly as surely as an engine would.' },
    { kind: 'example', title: 'Does the block ride along?', steps: [
      'Split: for a block of mass $m$ to ride along at the truck\'s $a = 3\\ \\text{m/s}^2$, friction must supply the whole horizontal force: $f = ma = 3m$ newtons.',
      'Take the ceiling: $\\mu_s N = 0.4 \\times 10m = 4m$ newtons, with $N = mg$ on the level bed.',
      'Compare: the demand $3m$ lies below the ceiling $4m$, so static friction answers in full and the block rides along, accelerating at 3 m/s² without slipping.',
      'Now, push the truck harder: the demand $ma$ reaches the ceiling when $ma = 4m$, that is, at $a = 4\\ \\text{m/s}^2$.',
      'Hence past 4 m/s² the bed outruns the grip, and the block slides backward relative to the truck.',
    ], answer: 'rides along at 3 m/s²; slides back relative to the bed past 4 m/s²' },
    { kind: 'para', text: 'Pause on what the truck just did to the most famous misconception in mechanics: "friction always opposes motion." On the accelerating truck the block travels forward, in the ground frame, and the friction on it points forward — friction is the only reason it gains speed at all. The correct statement, worth writing in the margin of this lesson permanently, is: friction opposes relative slip — actual for kinetic, impending for static — and it can point any way at all in the ground frame: forward, backward, sideways, as the slip demands. The walking register below will show friction pointing forward on your own shoe with every stride you take.' },
    { kind: 'callout', tone: 'warn', title: 'Friction opposes slip, not motion', text: 'A body can accelerate in the same direction as the friction on it — the block on the truck, your planted shoe — and can decelerate while friction pushes it forward, as a crate does on a braking truck bed. Every direction puzzle yields to the same move: run the frictionless thought experiment against the contact, never against the ground.' },
    { kind: 'para', text: 'The braking truck completes the symmetry. When the driver brakes hard, the bed slows beneath the block; switch friction off, and now the block would skid forward relative to the bed, so the friction on it points backward — genuinely opposing the motion this time, not from preference but because the impending slip lies forward. Same block, same bed, same coefficient: friction forward under acceleration, backward under braking, and in both cases pointed against the slip, never merely against the motion. The ground-frame direction of friction is an accident of the scenario; the relative-slip direction is the law.' },
    { kind: 'list', items: [
      'Kinetic friction on a body points opposite to the body\'s velocity relative to the surface providing the friction — the slip velocity at the contact.',
      'Static friction points opposite to the impending slip: imagine the contact frictionless and watch which way the body would begin to slide relative to the surface.',
      'Friction may point along or against the body\'s ground-frame velocity; only the relative clause is law.',
      'On a truck bed accelerating at up to μₛg, a loose block rides along under forward static friction; beyond that, it slides backward relative to the bed.',
      'Never write the friction force before checking the ceiling: size the demand first, then test it against μₛN.',
    ] },

    { kind: 'heading', text: 'Walking and the Windshield Wiper' },
    { kind: 'para', text: 'You have never once been pushed by your own muscles — and the ledger proves it. When you walk, the only horizontal force the outside world exerts on you acts at your planted shoe, and it is friction. Your leg muscles pull your bones, certainly, but every muscular force is internal to your body, and internal forces can never accelerate the body they live in; that consequence of Newton\'s third law closes the door on self-acceleration. What accelerates you is the ground. The walking register runs: press the shoe down and drive it backward against the path; the shoe pushes the ground backward; by the third law the ground pushes the shoe — and you, rigidly attached to it — forward. That answering push is friction, and it is static, because the planted foot grips and pivots without sliding.' },
    { kind: 'para', text: 'The static clause deserves its own sentence. Through the stride the planted shoe never slips, so the contact stays out of the kinetic regime and the full ceiling $\\mu_s N$ is on call. Price the limit for $\\mu_s = 0.5$ between shoe and path: the forward friction can reach $0.5 \\times mg$, so the greatest acceleration a walker can deliver is $a = \\mu_s g = 0.5 \\times 10 = 5$ m/s² — half of g. No casual stroll comes near it, but a sprinter\'s first two steps genuinely flirt with the ceiling, which is why sprint starts slip when the grip is poor: the demand has outrun the supply, exactly as it did on the truck past 4 m/s².' },
    { kind: 'para', text: 'Ice closes the argument with a sensation every winter teaches. On a slick surface the coefficient is close to zero, so the same backward drive of the shoe meets a ceiling of almost nothing: the demand exceeds it instantly, the shoe slides — now kinetic, and weaker still — and the push goes unanswered. You are not slipping because ice is "smooth" in any deep sense; you are failing to accelerate because the ground cannot push you back. The third-law pair still exists — you push the world backward, the world pushes you forward — but the friction component of your contact with the ice has collapsed, and with it your only horizontal force. Every slide on ice is a free-body diagram hunting for a force that is not there.' },
    { kind: 'para', text: 'One everyday machine runs both regimes at once and sits in front of every driver: the windshield wiper. Ask what the blade must do. To sweep the water film off the glass, the blade must slide across it, and the drag of that sweep is kinetic friction — priced by $\\mu_k N$, which immediately explains the spring in the wiper arm: the blade must be pressed against the glass for a normal force to exist at all. No press, no $N$; no $N$, no friction; no friction, no cleaning — the water would ride along with a floating blade. Meanwhile the arm itself is anchored at its pivot, and those fastenings do not slide: static friction holds them in place against the whole drag of the sweep. One machine, two frictions — kinetic friction does the work at the glass, static friction holds the machine together at the mount.' },
    { kind: 'para', text: 'The wiper is a template, and the reading habit generalises to any machine you will ever be shown. Find the contacts. At each contact ask whether the surfaces slide (kinetic) or hold (static). Price each contact with its own coefficient and its own normal force — they are properties of a pair of surfaces, not constants of a single material. Then check every static demand against its ceiling, exactly as the truck block was checked. A clutch, a brake, a shoe on a track, a blade on a screen: the same four questions, in the same order, every time.' },

    { kind: 'heading', text: 'The Angle of Friction and the Angle of Repose' },
    { kind: 'para', text: 'The coefficient $\\mu$ is a bare number, and bare numbers can be turned into geometry — two classic angles do exactly that. The first begins at the contact itself. At the verge of slipping, the total contact force on the body — the resultant of the normal reaction and the maximal static friction — leans away from the normal. The lean $\\phi$ is the angle of friction, and the component triangle prices it: the perpendicular side is $N$, the tangential side is $f_s^{max} = \\mu_s N$, so $\\tan\\phi = \\mu_s N/N = \\mu_s$. The coefficient IS the tangent of the lean: for $\\mu = 0.5$ the contact force tilts $\\phi = 26.57°$ from the normal at the verge. A grippier pair of surfaces is, quite literally, a more steeply tilted contact force.' },
    { kind: 'para', text: 'The second angle lives on a slope. Rest a block on a tilting plane and raise the angle slowly. At small angles the block holds: the down-slope drive $mg\\sin\\theta$ sits below the ceiling $\\mu_s mg\\cos\\theta$, and static friction answers it. At one sharp angle the drive reaches the ceiling and the block just begins to slide; that angle is the angle of repose, the steepest incline the pair of surfaces can hold. The balance at the verge reads $mg\\sin\\theta = \\mu_s mg\\cos\\theta$, and the mass cancels out completely: $\\tan\\theta = \\mu_s$. For $\\mu_s = 0.577$, which is $\\tan 30°$ to three decimals, the block rests on every incline up to 30° and slides on anything steeper. The cancellation deserves a second look: the repose angle does not care whether the block is a pebble or a boulder, which is why any handy object can test a surface pair.' },
    { kind: 'para', text: 'Set the two angles side by side and the punchline writes itself: $\\tan\\phi = \\mu_s$ and $\\tan\\theta = \\mu_s$, so the angle of friction and the angle of repose are the same angle. This is not a coincidence to memorise but one physics seen twice — once as the tilt of a force, once as the tilt of a plane. At the repose angle the total contact force, leaning $\\phi$ from a normal that itself leans with the plane, points exactly vertically: it balances the weight with nothing to spare. Tilt the plane further and the contact force cannot lean further than $\\phi$ allows; a resultant component is left over along the slope, and the block slides. The verge, drawn either way, is the same triangle.' },
    { kind: 'derivation', title: 'Repose: the incline balance', statement: 'A block rests on a plane inclined at angle θ. Show that slipping impends when tan θ = μₛ, and evaluate the angle of repose for μₛ = 0.577.', steps: [
      { label: 'Ledger on the incline', formula: 'N = mg\\cos\\theta, \\quad f_s = mg\\sin\\theta', explanation: 'The perpendicular balance prices N; along the slope, static friction must carry the full down-slope component to hold the block.' },
      { label: 'The verge', formula: 'mg\\sin\\theta = \\mu_s mg\\cos\\theta', explanation: 'Slipping impends when the demand reaches the ceiling — the last balance the grip can write.' },
      { label: 'Cancel the weight', formula: '\\tan\\theta = \\mu_s = 0.577', explanation: 'Mass and g cancel together: the repose angle belongs to the surface pair, not to the block.' },
      { label: 'Read the angle', formula: '\\theta = 30°', explanation: 'Since 0.577 is tan 30°, the block holds to 30° and slides past it.' },
    ], result: 'tan θ = μₛ; for μₛ = 0.577 the angle of repose is 30°, equal to the angle of friction for the same pair.' },
    { kind: 'formula', name: 'Angle of friction = angle of repose', latex: '\\tan\\phi = \\mu_s = \\tan\\theta \\;\\Rightarrow\\; \\phi = \\theta', note: 'One coefficient, two geometric readings: the tilt of the total contact force at the verge, and the steepest incline the pair can hold. For μ = 0.5 both read 26.57°; for μₛ = 0.577 both read 30°.' },
    { kind: 'para', text: 'The repose angle is also the cheapest laboratory in this chapter: no force meter, no stopwatch, just a tilting board and a watchful eye. Raise the board until the block breaks away, read the angle off a protractor, and $\\mu_s = \\tan\\theta$ is yours — honest precisely because nothing about the block matters, so a borrowed eraser on a school desk does as well as a machined specimen. Engineers meet the same physics in bulk: a pile of sand, grain or salt settles at its own repose angle, which is why heaps in yards and silos stand at characteristic slopes, each pile quietly reporting the friction coefficient of its own material. Geometry, once again, is the coefficient in disguise.' },
    { kind: 'callout', tone: 'insight', title: 'Two angles, one physics', text: 'The angle of friction asks how far the contact force can lean; the angle of repose asks how far the plane can lean. Both answers are $\\arctan\\mu_s$, because both are the same verge balance resolved in different directions. An exam question that hands you either angle has quietly handed you the coefficient: $\\tan 30° = 0.577$ and $\\arctan 0.5 = 26.57°$ are the two conversions this lesson expects on call.' },

    { kind: 'heading', text: 'What the Grip Adds to the Ledger' },
    { kind: 'para', text: 'Assemble the register. Friction is the tangential sibling of the normal reaction, electrical at root and priced by the load through the real, welded contact. At rest it self-adjusts to the push, up to the ceiling $\\mu_s N$; sliding, it fixes at $\\mu_k N$, usually the cheaper price, indifferent to speed and to apparent area. Its direction is set by slip — actual for the kinetic regime, impending for the static — never by "motion", which is why a truck bed can accelerate its cargo and a path can accelerate a walker. And the whole law compresses into geometry twice: the tilt of the contact force and the tilt of the holding plane both read $\\arctan\\mu_s$. That is the entire theory this lesson needed; everything after it is bookkeeping.' },
    { kind: 'callout', tone: 'exam', title: 'Where friction marks are won and lost', text: 'Marks go to the regime, the ceiling and the direction, in that order. State which regime the contact is in — rest or sliding. If at rest, write $f \\leq \\mu_s N$ and price the actual friction from the balance, never from the ceiling, unless the words "verge of slipping" appear. Fix the direction by the relative-slip test before any algebra. The f–F graph is accepted evidence in every exam room: sketch it when in doubt.' },
    { kind: 'terms', items: [
      { term: 'static friction', def: 'The tangential contact force on a body at rest, self-adjusting to balance the applied push exactly, up to the ceiling μₛN.' },
      { term: 'kinetic friction', def: 'The tangential contact force on a sliding body, fixed at μₖN and independent of both speed and apparent contact area.' },
      { term: 'coefficient of friction', def: 'The pure number (μₛ static, μₖ kinetic) pricing the grip of a pair of surfaces; typically μₖ ≤ μₛ for the same pair.' },
      { term: 'self-adjusting friction', def: 'The property that static friction answers a push with an equal, opposite force, newton for newton, until the push reaches the ceiling.' },
      { term: 'angle of friction', def: 'The angle φ from the normal at which the total contact force leans at the verge of slipping: tan φ = μₛ (26.57° for μ = 0.5).' },
      { term: 'angle of repose', def: 'The steepest incline on which a block just rests: tan θ = μₛ (30° for μₛ = 0.577), equal to the angle of friction.' },
      { term: 'direction of friction', def: 'Kinetic friction opposes the relative sliding velocity; static friction opposes the impending relative slip — never merely the body\'s motion.' },
    ] },
    { kind: 'para', text: 'With friction lawed, the ledger becomes a full problem engine. Blocks on accelerating trucks, crates on tilted planes, strings joining surfaces that grip differently — the classic repertoire of Newtonian mechanics opens at exactly this point, and every one of its problems begins with the four moves this lesson drilled: price the normal force, price the friction regime, fix the direction by the slip test, and write the second law along each axis. The next lesson, "Blocks, Planes and Pulleys", runs the engine at full speed on the connected-body problems that made it famous — starting from the very register block you have now pushed, held and broken away yourself.' },

    { kind: 'quiz', items: [
      { q: 'A 10 kg block rests on a level floor with μₛ = 0.3 and μₖ = 0.25 (g = 10 m/s², so N = 100 N). You push it horizontally with 25 N. What does the floor answer, and does the block move?', options: ['Friction is 30 N and the block is on the verge of slipping', 'Friction is 25 N and the block stays at rest', 'Friction is 25 N and the block slides', 'Friction is 30 N and the block accelerates at 0.5 m/s²'], answer: 1, explain: 'The push of 25 N sits below the static ceiling μₛN = 0.3 × 100 N = 30 N, so static friction self-adjusts to exactly 25 N and the block holds. The kinetic value never enters: that price is charged only once sliding has begun, and nothing here has begun to slide.' },
      { q: 'A 10 kg crate slides across a floor with μₖ = 0.25. As the crate slows down under friction alone, the size of the kinetic friction force:', options: ['falls as the speed falls', 'grows in proportion to the speed', 'stays the same at every speed', 'drops to zero as the crate slows'], answer: 2, explain: 'The kinetic law f = μₖN contains only the coefficient and the normal reaction — never the speed. The crate feels 0.25 × 100 N = 25 N of drag at every speed from launch to rest; what changes with speed is only how long the force acts, and hence the stopping distance.' },
      { q: 'A block rests on the flat bed of a truck that accelerates forward at 3 m/s² (μₛ = 0.4, g = 10 m/s²). No other horizontal force acts on the block. What happens?', options: ['Static friction acts forward on the block and it rides along with the truck', 'The block slides backward at once, because friction always opposes motion', 'Kinetic friction acts backward on the block while the truck drives off', 'The block stays at rest relative to the ground and the bed slides under it'], answer: 0, explain: 'Impending slip is backward relative to the bed, so static friction points forward — and it is the only horizontal force, so it is what accelerates the block. The demand is 3m newtons for an m-kilogram block against a ceiling of μₛmg = 4m newtons: since 3 ≤ 4, the grip answers and the block rides along at 3 m/s².' },
      { q: 'For a surface pair with μ = 0.5, the angle of friction φ — the tilt of the total contact force from the normal at the verge of slipping — satisfies:', options: ['φ = μ, so the tilt is 0.5°', 'sin φ = μ, so the tilt is 30°', 'the tilt is 45° whatever μ is', 'tan φ = μ, so the tilt is about 26.57°'], answer: 3, explain: 'At the verge the contact force is built from N perpendicular and μN tangential, so its tilt obeys tan φ = μN/N = μ = 0.5, giving φ ≈ 26.57°. The same number is the angle of repose, the steepest incline the pair can hold, because both angles are the same verge balance.' },
      { q: 'A walker speeds up on a level path. Which external force actually accelerates her body?', options: ['The muscular push of her leg on the ground, acting through the foot', 'The forward static friction of the ground on her planted shoe', 'The forward kinetic friction of the path, since the shoe scrapes along it', 'None — a body can accelerate by leaning alone'], answer: 1, explain: 'Muscular forces are internal to the walker and cannot accelerate her. The planted shoe grips without sliding, so the contact is static: the shoe pushes the ground backward and the ground answers with forward static friction on the shoe — the only horizontal external force. With μₛ = 0.5 its ceiling caps the acceleration at μₛg = 5 m/s².' },
    ] },

    { kind: 'exercises', title: 'Practice — friction at first pass', sets: [
      { level: 'L1', questions: [
        { q: 'In one line each, state the three properties of this lesson: what static friction does while the body rests, what its ceiling is, and what kinetic friction does once sliding begins.', solution: ['Property one: at rest, static friction self-adjusts to balance the applied tangential force exactly — the block answers 12 N with 12 N.', 'Property two: the ceiling — $f_s \\leq \\mu_s N$, with equality only at the verge of slipping.', 'Property three: once sliding, friction drops to the fixed $f_k = \\mu_k N$, and usually $\\mu_k < \\mu_s$.', 'Hence the register: balance, ceiling, drop — the three beats of every friction problem.'], answer: 'balance up to the ceiling μₛN, then the kinetic drop to μₖN' },
        { q: 'A sliding brake pad presses on its drum with 100 N and drags with 25 N of friction. Quote the coefficient and name its regime.', solution: ['Split: the pad is sliding, so the regime is kinetic and the price is $f_k = \\mu_k N$.', 'Take the ratio: $\\mu_k = f_k/N = 25/100$.', 'So, $\\mu_k = 0.25$ — a pure number, no units.', 'Check: the same numbers as the lesson\'s breakaway block, but earned here by a sliding contact, not a verge.'], answer: 'μₖ = 0.25 (kinetic regime)' },
      ] },
      { level: 'L2', questions: [
        { q: 'A block whose weight is 100 N rests on a level floor and first moves when the sideways push reaches 25 N. Find μₛ.', solution: ['Split: at first motion the push sits exactly at the static ceiling — the peak of the f–F graph.', 'Take the ceiling: $\\mu_s N = 25$ with $N = 100$ N on the level floor.', 'So, $\\mu_s = 25/100 = 0.25$.', 'Check: every push below 25 N was answered in full; only the ceiling breaks the block away.'], answer: 'μₛ = 0.25' },
        { q: 'Read the lesson\'s f–F graph (10 kg block, μₛ = 0.3, μₖ = 0.25): quote the friction that answers pushes of 12 N, 30 N and 40 N.', solution: ['At $F = 12$ N the push lies below the 30 N ceiling: the 45° line gives $f = 12$ N.', 'At $F = 30$ N the push sits exactly at the peak: $f = 30$ N, the verge of slipping.', 'At $F = 40$ N the block has broken away: the plateau gives $f = \\mu_k N = 25$ N, whatever the push.', 'So, the graph reads 12, 30, 25 — climb, peak, plateau.'], answer: 'f = 12 N, then 30 N at the peak, then 25 N on the plateau' },
      ] },
      { level: 'L3', questions: [
        { q: 'The lesson\'s 10 kg block (N = 100 N, μₛ = 0.3, μₖ = 0.25) is pushed with 12 N, then 25 N, then 40 N. Give the friction and the state of motion at each push, and the acceleration at 40 N.', solution: ['Split: compare each push with the 30 N ceiling before touching any formula.', 'Push 12 N: below the ceiling, so static friction self-adjusts to $f = 12$ N and the block stays at rest.', 'Push 25 N: still below the ceiling, so $f = 25$ N — at rest again.', 'Push 40 N: above the ceiling, so the block breaks away and slides under $f_k = 0.25 \\times 100 = 25$ N.', 'Now, the net force: $40 - 25 = 15$ N forward.', 'Hence $a = 15/10 = 1.5\\ \\text{m/s}^2$.'], answer: 'f = 12 N and 25 N at rest; at 40 N it slides under fₖ = 25 N with a = 1.5 m/s²', figures: [{ caption: 'The self-adjusting ladder: 12 N is answered by 12 N and 25 N by 25 N, both below the 30 N ceiling; the 40 N push breaks the block away under fₖ = 25 N, net 15 N, a = 1.5 m/s².', svg: pf4JSvg(560, 224, 'Three free-body panels for pushes of 12, 25 and 40 newtons: friction answers 12 and 25 newtons in full and the block holds; at 40 newtons the block slides under 25 newtons of kinetic friction, net 15 newtons, acceleration 1.5 metres per second squared', [
          pf4JTxt(280, 24, 'One block, three pushes', 12.5, cJ.tealInk, 'middle', '700'),
          pf4JTxt(280, 44, 'static friction answers the push until the ceiling breaks', 10.5, cJ.ink, 'middle'),
          pf4JLine(10, 172, 170, 172, cJ.ink, 2), pf4JBox(50, 132, 60, 40, cJ.panel, cJ.ink, 6),
          pf4JArrow(16, 152, 44, 152, cJ.tealInk, 2.5), pf4JTxt(34, 124, 'F = 12 N', 9.5, cJ.tealInk, 'middle'),
          pf4JArrow(166, 152, 136, 152, cJ.orange, 2.5), pf4JTxt(151, 124, 'f = 12 N', 9.5, cJ.orange, 'middle'),
          pf4JTxt(90, 196, 'f = F — holds', 10, cJ.ink, 'middle'),
          pf4JLine(195, 172, 355, 172, cJ.ink, 2), pf4JBox(235, 132, 60, 40, cJ.panel, cJ.ink, 6),
          pf4JArrow(201, 152, 229, 152, cJ.tealInk, 2.5), pf4JTxt(219, 124, 'F = 25 N', 9.5, cJ.tealInk, 'middle'),
          pf4JArrow(351, 152, 321, 152, cJ.orange, 2.5), pf4JTxt(336, 124, 'f = 25 N', 9.5, cJ.orange, 'middle'),
          pf4JTxt(275, 196, 'f = F — still holds', 10, cJ.ink, 'middle'),
          pf4JLine(380, 172, 540, 172, cJ.ink, 2), pf4JBox(420, 132, 60, 40, cJ.panel, cJ.ink, 6),
          pf4JArrow(386, 152, 414, 152, cJ.tealInk, 2.5), pf4JTxt(404, 124, 'F = 40 N', 9.5, cJ.tealInk, 'middle'),
          pf4JArrow(536, 152, 506, 152, cJ.orange, 2.5), pf4JTxt(521, 124, 'fₖ = 25 N', 9.5, cJ.orange, 'middle'),
          pf4JTxt(460, 196, 'breaks away — slides', 10, cJ.ink, 'middle'),
          pf4JTxt(460, 212, 'net 15 N → a = 1.5 m/s²', 10, cJ.red, 'middle'),
        ]) }] },
        { q: 'The same 10 kg block is already sliding when a steady 100 N push is applied along the floor (μₖ = 0.25, g = 10 m/s²). Find its acceleration.', solution: ['Take the kinetic price: $f_k = 0.25 \\times 100 = 25$ N, opposing the push.', 'Now, the net force: $100 - 25 = 75$ N forward.', 'So, $a = 75/10 = 7.5\\ \\text{m/s}^2$.', 'Check: the push towers over the 30 N ceiling, so the block never re-sticks while it is pushed.'], answer: 'a = 7.5 m/s²' },
      ] },
      { level: 'L4', questions: [
        { q: 'A block rides the level bed of a truck accelerating forward at 3 m/s² (μₛ = 0.4, g = 10 m/s²); friction is the only horizontal force on it. Does it ride along, and past what truck acceleration would it slip backward relative to the bed?', solution: ['Split: to ride along, friction must supply the whole horizontal force, $f = ma = 3m$ newtons for a block of mass $m$.', 'Take the ceiling: $\\mu_s N = 0.4 \\times 10m = 4m$ newtons, with $N = mg$ on the level bed.', 'Compare: the demand $3m$ lies below the ceiling $4m$, so static friction answers and the block rides along at 3 m/s².', 'Now, raise the truck\'s acceleration: the demand $ma$ reaches the ceiling when $ma = 4m$, that is, at $a = 4\\ \\text{m/s}^2$.', 'Hence past 4 m/s² the bed outruns the grip and the block slides backward relative to the truck.'], answer: 'rides along at 3 m/s²; slips back relative to the bed past 4 m/s²' },
        { q: 'A sprinter drives off the line on a path with μₛ = 0.5 (g = 10 m/s²). What is the greatest acceleration the grip can deliver, and why does ice spoil the start?', solution: ['Split: the only horizontal external force on the sprinter is the forward static friction at the planted shoe.', 'Take the ceiling: $f = \\mu_s N = 0.5 \\times mg$.', 'So, the maximum acceleration is $a = f/m = \\mu_s g = 0.5 \\times 10 = 5\\ \\text{m/s}^2$.', 'On ice the coefficient is nearly zero: the shoe still pushes the ground backward, but the ceiling collapses, the foot slips, and the push goes unanswered.'], answer: 'a = μₛg = 5 m/s² at most; on ice the ceiling collapses', figures: [{ caption: 'The walking pair: the shoe pushes the ground backward; static friction answers forward on the shoe — the only horizontal force accelerating the walker.', svg: pf4JSvg(480, 240, 'Walking diagram: the planted shoe pushes the ground backward and the ground pushes the shoe forward with static friction — the equal and opposite pair that accelerates the walker', [
          pf4JTxt(240, 30, 'Walking is a friction machine', 13.5, cJ.tealInk, 'middle', '700'),
          pf4JTxt(240, 50, 'the shoe and the ground push each other — an equal, opposite pair', 10.5, cJ.ink, 'middle'),
          pf4JLine(60, 170, 420, 170, cJ.ink, 2.5),
          pf4JBox(150, 150, 190, 20, cJ.panel, cJ.ink, 10),
          pf4JBox(295, 78, 34, 72, cJ.panel2, cJ.ink, 6),
          pf4JTxt(312, 70, 'the walker', 10.5, cJ.ink, 'middle'),
          pf4JTxt(245, 164, 'the planted shoe', 9.5, cJ.ink, 'middle'),
          pf4JArrow(72, 112, 138, 112, cJ.green, 3),
          pf4JTxt(105, 134, 'friction on the shoe: FORWARD', 10, cJ.green, 'middle'),
          pf4JArrow(330, 196, 266, 196, cJ.red, 3),
          pf4JTxt(300, 216, 'the shoe pushes the ground backward', 10, cJ.red, 'middle'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A block rests on a tilting plane with μₛ = 0.577 (= tan 30°). Up to what angle does it hold, and what is that angle called?', solution: ['Split: on an incline at angle θ the down-slope drive is $mg\\sin\\theta$ and the normal reaction is $N = mg\\cos\\theta$.', 'Take the verge: slipping impends when $mg\\sin\\theta = \\mu_s mg\\cos\\theta$.', 'Cancel the weight: $\\tan\\theta = \\mu_s = 0.577$.', 'So, $\\theta = 30°$ — the angle of repose.', 'Hence the block rests on every incline up to 30° and slides on anything steeper.'], answer: 'the angle of repose: 30°', figures: [{ caption: 'The component ledger at the verge on a 30° incline: friction f = mg sin 30° up the slope and N = mg cos 30° into it give tan 30° = μₛ = 0.577.', svg: pf4JSvg(560, 300, 'Block on a 30-degree incline at the angle of repose: up-slope friction balances the down-slope weight component and the normal force balances the perpendicular component, giving tan 30 degrees = 0.577', [
          pf4JTxt(280, 24, 'The angle of repose', 14, cJ.tealInk, 'middle', '700'),
          `<polygon points="110,40 456,240 110,240" fill="#ffedd5" stroke="#166534" stroke-width="2.5"/>`,
          pf4JLine(396, 240, 396.43, 232.17, cJ.amber, 1.5), pf4JLine(396.43, 232.17, 398.04, 224.47, cJ.amber, 1.5), pf4JLine(398.04, 224.47, 400.57, 217.04, cJ.amber, 1.5), pf4JLine(400.57, 217.04, 404.04, 210, cJ.amber, 1.5),
          pf4JTxt(376, 222, 'θ = 30°', 10.5, cJ.amber, 'middle'),
          `<g transform="translate(290 121) rotate(30)"><rect x="-28" y="-20" width="56" height="40" rx="5" fill="#fef3c7" stroke="#166534" stroke-width="2"/></g>`,
          pf4JArrow(300, 103.7, 327.5, 56.1, cJ.tealInk, 2.5),
          pf4JTxt(336, 50, 'N = mg cos 30°', 10.5, cJ.tealInk, 'start'),
          pf4JArrow(265.8, 107, 218.2, 79.5, cJ.orange, 2.5),
          pf4JTxt(250, 60, 'f = mg sin 30°', 10.5, cJ.orange, 'middle'),
          pf4JArrow(314.2, 135, 361.8, 162.5, cJ.red, 2.5),
          pf4JTxt(372, 170, 'mg sin 30°', 10.5, cJ.red, 'start'),
          pf4JArrow(280, 138.3, 255, 181.6, cJ.mid, 2.5),
          pf4JTxt(248, 196, 'mg cos 30°', 10.5, cJ.mid, 'end'),
          pf4JTxt(280, 275, 'at repose: mg sin 30° = μₛ mg cos 30°, so tan 30° = μₛ = 0.577', 11, cJ.ink, 'middle', '700'),
        ]) }] },
        { q: 'For a surface pair with μ = 0.5, find the angle of friction φ and show it equals the angle of repose for the same pair.', solution: ['Take the definition: φ is the tilt of the total contact force from the normal at the verge of slipping.', 'Price the tilt: $\\tan\\phi = f_s^{max}/N = \\mu_s N/N = 0.5$.', 'So, $\\phi = \\arctan 0.5 \\approx 26.57°$.', 'Now, the repose angle obeys $\\tan\\theta = \\mu_s$ as well — the same equation, so the two angles are equal.', 'Hence both read 26.57° here: one physics seen twice.'], answer: 'φ = 26.57°, equal to the angle of repose' },
      ] },
      { level: 'L6', questions: [
        { q: 'A 10 kg crate slides on a level floor with μₖ = 0.3 (g = 10 m/s²) — first creeping, then racing. What friction acts in each case, and why does the speed never enter?', solution: ['Take the normal: $N = mg = 100$ N on the level floor.', 'Take the kinetic law: $f_k = \\mu_k N = 0.3 \\times 100 = 30$ N — no speed appears anywhere in the formula.', 'So, the drag is 30 N while the crate creeps and the same 30 N while it races.', 'Hence the friction, and with it the deceleration, never changes with speed; what speed changes is only the coasting distance before rest.'], answer: 'fₖ = 30 N at any speed' },
        { q: 'A car windshield wiper presses its blade on the glass and sweeps the water film away. Identify the two frictions in the machine — one kinetic, one static — and state what each contributes.', solution: ['Split: the blade-on-glass contact slides — that friction is kinetic.', 'Take its job: kinetic friction drags the film off the glass, and it exists only because the arm presses the blade down — no press, no N, no friction, no cleaning.', 'Now, the fastenings at the pivot do not slide — static friction holds them while the arm drags against the water.', 'Hence one machine runs both regimes at once: kinetic friction sweeps, static friction anchors.'], answer: 'kinetic friction sweeps the film; static friction holds the pivot fastenings' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.4 — from docs/research/pf-ch04-wip/part-pf405.ts */
/* ================================================================== */

const cK = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fK = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf4KSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4KTxt = (x: number, y: number, s: string, size = 13, color = cK.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fK}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4KLine = (x1: number, y1: number, x2: number, y2: number, color = cK.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4KBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4KCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4KArrow = (x1: number, y1: number, x2: number, y2: number, color = cK.ink, w = 2.5): string =>
  pf4KLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf405: Lesson = {
  id: 'pf-blocks-planes-and-pulleys',
  number: '4.5',
  title: 'Blocks, Planes and Pulleys',
  concepts: ['inclined plane', 'pull versus push', 'minimum force to move', 'two-block systems', 'rolling without net force', 'pulley constraint', 'Atwood machine'],
  objectives: [
    'Resolve gravity on an incline into along-plane and into-plane components and work the smooth and rough registers, including the hold-on condition of μ at least tan θ',
    'Prove with paired free-body diagrams that a pull at an angle unloads a contact while a push loads it, and work the 50 N at 37° pair to 1.9 versus 0.1 m/s²',
    'Derive the minimum force to move a block, F = μmg/(cos α + μ sin α), and show it acts at the angle of friction — 44.72 N at 26.57° for the 10 kg, μ = 0.5 register',
    'Apply the friction-existence law to stacked blocks, distinguishing pairs that need contact friction from pairs whose contact stays silent',
    'Use the pulley constraint and the Atwood formulas on rope systems, quoting the 6 kg + 4 kg register of a = 2 m/s² and T = 48 N',
  ],
  prerequisites: ['pf-friction-at-first-pass'],
  sources: ['cengage-p1-newton-friction', 'cengage-p1-newton-nofriction'],
  blocks: [
    { kind: 'heading', text: 'The Problem Engine' },
    { kind: 'para', text: 'Friction at First Pass, the previous lesson, handed us a complete toolkit: Newton\'s laws to write the ledger, the free-body diagram to book every force, and both frictions — static and kinetic — to price every contact. This lesson adds no new laws. Instead it is the chapter\'s problem engine: the inclined plane, the pulled-versus-pushed block, the stacked pair, the rolling wheel and the rope over pulleys — the classic configurations that every examination draws, each one cracked by the same three moves. Draw the free-body diagram. Choose axes along the motion. Write $\\Sigma F = ma$ for each axis separately. Throughout, we keep the chapter convention $g = 10$ m/s², the school register that keeps every arithmetic step clean.' },
    { kind: 'para', text: 'The engine metaphor is meant seriously. A law in isolation is a shelf item; a configuration is where several laws mesh at once, and the meshing is what examinations actually test. On an incline, gravity must be split before friction can be priced. On a pulled block, the pull\'s own vertical component changes the friction it must fight. Between stacked blocks, friction may exist or not depending on a comparison of accelerations. Over a pulley, one rope forces two accelerations into a single constraint. None of these requires anything beyond $F = ma$ and $f = \\mu N$ — but each demands a judgment about WHICH force, WHICH component and WHICH body. That judgment is the real product of this lesson, and it is built the only way judgment ever is: by running the machines.' },
    { kind: 'callout', tone: 'insight', title: 'Why configurations, not more laws', text: 'Examiners rarely ask for a law; they ask what a law does inside a drawing. The five configurations of this lesson — plane, pull-versus-push, stacked pair, rolling body, pulley system — cover the overwhelming majority of school and competitive Newtonian mechanics questions. Master the three-move ritual on these five, and a novel drawing becomes a recognisable cousin rather than a new problem.' },

    { kind: 'heading', text: 'The Inclined Plane: Tilt Gravity' },
    { kind: 'para', text: 'A block on a slope is the same physics as a block on a floor — once gravity is expressed in the slope\'s own axes. The trick is to tilt the coordinate frame: measure forces along the plane (positive down-slope) and perpendicular to it. In that frame gravity, which truly points straight down, splits into two honest components. Along the plane it pulls with $mg\\sin\\theta$; into the plane it presses with $mg\\cos\\theta$. Nothing about gravity itself has changed — the tilt merely re-expresses it in the axes the motion will actually use. Every incline problem in existence begins with this one split, and the discipline of performing it before touching any formula is what separates a solved script from a guessed one.' },
    { kind: 'para', text: 'Figure 1 draws the split for the chapter\'s working register: a 10 kg block on a 37° incline, so $mg = 100$ N. The along-plane component is $mg\\sin 37^\\circ = 100 \\times 0.6 = 60$ N, dragging the block down-slope; the into-plane component is $mg\\cos 37^\\circ = 100 \\times 0.8 = 80$ N, pressing the block against the surface. The surface answers the press with an equal, perpendicular normal reaction, so on a smooth incline $N = mg\\cos\\theta = 80$ N. Notice immediately what the normal reaction is NOT: it is not 100 N, and it is not fixed — it leans on the angle exactly as $\\cos\\theta$ does, growing toward the full weight as the plane flattens and vanishing as it turns vertical.' },
    { kind: 'figure', caption: 'The inclined plane at 37°: the 100 N weight of the 10 kg block splits into 60 N along the plane and 80 N into it, with the 80 N normal reaction and the up-slope friction completing the picture.', svg: pf4KSvg(700, 460, 'Master figure: a 10 kg block on a 37 degree incline, its 100 N weight resolved into 60 N along the plane and 80 N into it, normal reaction 80 N perpendicular to the surface, friction arrow up the plane', [
      pf4KTxt(350, 30, 'The inclined plane: gravity, resolved', 17, cK.tealInk, 'middle', '700'),
      pf4KTxt(350, 52, '10 kg block on a 37° plane — mg = 100 N splits into 60 N along and 80 N into the surface', 11.5, cK.ink, 'middle'),
      `<polygon points="110,380 470,110 470,380" fill="#ffedd5" opacity="0.55"/>`,
      pf4KLine(110, 380, 470, 110, cK.ink, 3),
      pf4KLine(470, 110, 470, 380, cK.ink, 3),
      pf4KLine(110, 380, 470, 380, cK.ink, 3),
      `<polyline points="165,380 162,363 154,347" fill="none" stroke="${cK.ink}" stroke-width="1.5"/>`,
      pf4KTxt(185, 368, '37°', 11.5, cK.ink, 'start'),
      `<polygon points="302,236 350,200 330,173 282,209" fill="#fef3c7" stroke="${cK.ink}" stroke-width="2"/>`,
      pf4KArrow(306, 191, 258, 127, cK.teal, 3),
      pf4KTxt(246, 128, 'N = 80 N', 11.5, cK.tealInk, 'end'),
      pf4KArrow(354, 185, 402, 149, cK.orange, 3),
      pf4KTxt(410, 245, 'f up the plane', 11.5, cK.orange, 'middle'),
      pf4KArrow(306, 204, 306, 304, cK.red, 3),
      pf4KArrow(306, 204, 258, 240, cK.amber, 3),
      pf4KArrow(306, 204, 354, 268, cK.green, 3),
      pf4KLine(258, 240, 306, 304, cK.ink, 1.5, '5 4'),
      pf4KLine(354, 268, 306, 304, cK.ink, 1.5, '5 4'),
      pf4KTxt(236, 268, 'mg sin 37° = 60 N', 11.5, cK.amber, 'end'),
      pf4KTxt(394, 300, 'mg cos 37° = 80 N', 11.5, cK.green, 'middle'),
      pf4KTxt(318, 330, 'mg = 100 N', 11.5, cK.red, 'start'),
      pf4KTxt(350, 440, 'smooth: a = g sin θ · rough: a = g(sin θ - μ cos θ)', 12, cK.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'On a perfectly smooth, frictionless plane the along-plane component meets no resistance at all, so the block accelerates down-slope at $a = g\\sin\\theta$. For the gentler 30° register with the same 10 kg block: $a = 10 \\times 0.5 = 5$ m/s² down the plane, while the normal reaction is $N = 100\\cos 30^\\circ = 86.6$ N. Two honest checks come free with the formula. At $\\theta = 90^\\circ$ it returns $a = g$ — a vertical wall is simply free fall, as it must be, since nothing horizontal remains for a surface to resist. At $\\theta = 0^\\circ$ it returns $a = 0$ and $N = mg$ — the level floor we started from. The incline register interpolates smoothly between two old friends, which is exactly why it generalises so far and why examiners trust it at every level of difficulty.' },
    { kind: 'example', title: 'A smooth 30° incline, worked in one pass', steps: [
      'Split: on a smooth plane only two forces act — $mg$ straight down and $N$ perpendicular to the surface.',
      'Take tilted axes: along the plane, $mg\\sin 30^\\circ = 100 \\times 0.5 = 50$ N drives the block; into the plane, $N$ balances $mg\\cos 30^\\circ$.',
      'Check the mass cancels: $a = g\\sin\\theta$ whatever the block weighs.',
      'So, $a = 5$ m/s² down-slope and $N = 86.6$ N.',
    ], answer: 'a = 5 m/s² down the plane; N = 86.6 N' },
    { kind: 'para', text: 'Now make the plane rough and the register gains one entry. Kinetic friction opposes the sliding with $f_k = \\mu_k N$, and since $N = mg\\cos\\theta$, the friction amounts to $\\mu_k mg\\cos\\theta$ directed up-slope. The along-plane ledger becomes a tug-of-war: gravity pulls $mg\\sin\\theta$ down, friction hauls $\\mu_k mg\\cos\\theta$ up, and the net $mg(\\sin\\theta - \\mu_k\\cos\\theta)$ accelerates the block. For the 37° register with $\\mu_k = 0.25$: $a = 10(0.6 - 0.25 \\times 0.8) = 10(0.6 - 0.2) = 4$ m/s². The school convention $\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$ does all the arithmetic in whole numbers, which is precisely why examiners love the angle — and why you should greet it as a friend rather than a stranger.' },
    { kind: 'example', title: 'A rough 37° incline, taxed by friction', steps: [
      'Split: along-plane drive $mg\\sin 37^\\circ = 100 \\times 0.6 = 60$ N; friction resists up-slope with $\\mu_k N$.',
      'Take the normal first: $N = mg\\cos 37^\\circ = 100 \\times 0.8 = 80$ N, so $f_k = 0.25 \\times 80 = 20$ N.',
      'So, the net along-plane force is $60 - 20 = 40$ N.',
      'Hence $a = 40/10 = 4$ m/s² down-slope — friction has taxed a full third of gravity\'s 60 N pull.',
    ], answer: 'a = 4 m/s² down the plane' },
    { kind: 'equation', latex: 'a = g\\left(\\sin\\theta - \\mu_k\\cos\\theta\\right)', note: 'The rough-incline ledger: gravity drives, friction taxes, and the block accelerates down-slope only if the driver beats the tax.' },
    { kind: 'para', text: 'One more incline question completes the register: what does it take to HOLD the block at rest? Without friction the block cannot rest on any incline at all — $g\\sin\\theta$ is unopposed and the block slides no matter how gentle the tilt. With static friction in play, holding requires the along-plane pull to fit under the friction ceiling: $mg\\sin\\theta \\le \\mu_s mg\\cos\\theta$, which simplifies beautifully to $\\mu_s \\ge \\tan\\theta$. For the 37° register that reads $\\mu_s \\ge 0.6/0.8 = 0.75$: any surface grip weaker than three-quarters and the block breaks loose. This is the angle-of-repose twin from lesson 4.4 arriving from the other direction — there we tipped a plane until the block let go; here we price the grip that would have held it. One law, read from either end.' },
    { kind: 'callout', tone: 'warn', title: 'The normal reaction on a slope is not mg', text: 'On an incline only the perpendicular component of gravity loads the surface, so $N = mg\\cos\\theta$ — 80 N for our 10 kg block at 37°, not 100 N. Writing $f_k = \\mu_k mg$ on a slope (forgetting the cosine) is among the most common slips in this chapter, and it inflates the friction by a factor of $1/\\cos\\theta$. Price the normal reaction first, every time, before any friction is computed.' },
    { kind: 'table', caption: 'The inclined-plane register at a glance (10 kg block, g = 10 m/s²)', head: ['Register', 'Along-plane drive', 'Normal reaction', 'Result'], rows: [
      ['smooth 30°', 'mg sin 30° = 50 N', 'N = mg cos 30° = 86.6 N', 'a = g sin 30° = 5 m/s²'],
      ['rough 37°, kinetic μ = 0.25', 'mg sin 37° = 60 N', 'N = mg cos 37° = 80 N', 'a = 10(0.6 - 0.2) = 4 m/s²'],
      ['holding on 37°', 'mg sin 37° = 60 N', 'N = 80 N', 'needs μ ≥ tan 37° = 0.75'],
    ] },
    { kind: 'formula', name: 'Smooth incline', latex: 'a = g\\sin\\theta, \\qquad N = mg\\cos\\theta', note: 'Frictionless: the along-plane component of gravity drives; the perpendicular one sets the normal reaction.' },
    { kind: 'formula', name: 'Rough incline, sliding down', latex: 'a = g\\left(\\sin\\theta - \\mu_k\\cos\\theta\\right)', note: 'Kinetic friction taxes the drive; holding at rest needs μ at least tan θ.' },
    { kind: 'para', text: 'The incline is also the natural stage for the minimum-grip question asked in reverse: how steep can a plane get before a given surface lets go? Since holding needs $\\mu_s \\ge \\tan\\theta$, the steepest holdable angle satisfies $\\tan\\theta_r = \\mu_s$ — the angle of repose, the same 26.57° that lesson 4.4 met as the angle of friction for $\\mu = 0.5$. Tilting the plane and weakening the grip are one statement in two costumes, and the right triangle that ties $\\mu$ to $\\phi$ ties both costumes together. Keep that unity in mind through what follows, because the next section exploits it in a direction that surprises almost everyone who meets it fresh — and then hands the surprise back as a formula.' },

    { kind: 'heading', text: 'Pull Is Easier Than Push' },
    { kind: 'para', text: 'Here is a question with a surprisingly large answer. The same 50 N force acts on the same 10 kg block on the same level floor, with kinetic friction at $\\mu_k = 0.3$ — but once the force points at 37° ABOVE the horizontal (a pull, the way a rope works) and once at 37° BELOW (a push, the way a gardening tool works). Same strength, same angle size, same block, same floor. How different can the two accelerations possibly be? The horizontal component is identical both times — $50\\cos 37^\\circ = 40$ N of pure drive — so any difference must come from somewhere else. It comes from the vertical component, and it changes everything.' },
    { kind: 'para', text: 'Figure 2 runs both free-body diagrams side by side. In the pull panel the 30 N vertical component points UP: the floor is unloaded to $N = 100 - 30 = 70$ N, so $f_k = 0.3 \\times 70 = 21$ N, leaving a net of $40 - 21 = 19$ N and $a = 19/10 = 1.9$ m/s². In the push panel the same 30 N points DOWN: the floor is loaded to $N = 100 + 30 = 130$ N, so $f_k = 0.3 \\times 130 = 39$ N, leaving a net of only $40 - 39 = 1$ N and $a = 1/10 = 0.1$ m/s². Nineteen newtons of net force against one: the pull delivers nineteen times the push\'s net acceleration from the identical 50 N input, and every newton of that advantage was manufactured by the vertical component\'s direction.' },
    { kind: 'figure', caption: 'Pull versus push on the same 10 kg block: the 50 N pull at 37° above leaves a 19 N net (a = 1.9 m/s²); the same 50 N pushed at 37° below leaves just 1 N (a = 0.1 m/s²).', svg: pf4KSvg(700, 460, 'Two free-body panels: the same 50 N force on the same 10 kg block — pulled at 37 degrees above the horizontal on the left, normal 70 N, friction 21 N, net 19 N, a = 1.9 m/s²; pushed at 37 degrees below on the right, normal 130 N, friction 39 N, net 1 N, a = 0.1 m/s²', [
      pf4KTxt(350, 30, 'Pull is easier than push — the same 50 N, two outcomes', 16.5, cK.tealInk, 'middle', '700'),
      pf4KTxt(350, 52, 'same 10 kg block, same floor, kinetic friction μ = 0.3 — only the angle of the force changes', 11.5, cK.ink, 'middle'),
      pf4KLine(350, 75, 350, 425, cK.sep, 2, '6 5'),
      pf4KTxt(180, 92, 'PULL — 37° above the horizontal', 12.5, cK.tealInk, 'middle', '700'),
      pf4KLine(40, 290, 330, 290, cK.ink, 3),
      pf4KBox(125, 230, 70, 60, cK.panel, cK.ink, 3),
      pf4KTxt(160, 252, '10 kg', 11, cK.ink, 'middle'),
      pf4KArrow(195, 260, 231, 233, cK.orange, 3),
      pf4KTxt(240, 208, 'F = 50 N', 11.5, cK.orange, 'start'),
      pf4KArrow(160, 230, 160, 167, cK.teal, 3),
      pf4KTxt(170, 200, 'N = 70 N', 11.5, cK.tealInk, 'start'),
      pf4KArrow(160, 264, 160, 350, cK.red, 3),
      pf4KTxt(172, 345, 'mg = 100 N', 11.5, cK.red, 'start'),
      pf4KArrow(125, 282, 106, 282, cK.amber, 3),
      pf4KTxt(81, 308, 'f = 21 N', 11.5, cK.amber, 'start'),
      pf4KTxt(180, 385, 'pull lifts: N = 100 - 30 = 70 N', 11.5, cK.ink, 'middle'),
      pf4KTxt(180, 412, 'net 40 - 21 = 19 N → a = 1.9 m/s²', 12.5, cK.tealInk, 'middle', '700'),
      pf4KTxt(520, 92, 'PUSH — 37° below the horizontal', 12.5, cK.tealInk, 'middle', '700'),
      pf4KLine(380, 290, 670, 290, cK.ink, 3),
      pf4KBox(485, 230, 70, 60, cK.panel, cK.ink, 3),
      pf4KTxt(520, 252, '10 kg', 11, cK.ink, 'middle'),
      pf4KArrow(445, 230, 481, 257, cK.orange, 3),
      pf4KTxt(437, 218, 'F = 50 N', 11.5, cK.orange, 'end'),
      pf4KArrow(520, 230, 520, 113, cK.teal, 3),
      pf4KTxt(510, 195, 'N = 130 N', 11.5, cK.tealInk, 'end'),
      pf4KArrow(520, 264, 520, 350, cK.red, 3),
      pf4KTxt(532, 345, 'mg = 100 N', 11.5, cK.red, 'start'),
      pf4KArrow(485, 282, 450, 282, cK.amber, 3),
      pf4KTxt(423, 308, 'f = 39 N', 11.5, cK.amber, 'start'),
      pf4KTxt(520, 385, 'push presses: N = 100 + 30 = 130 N', 11.5, cK.ink, 'middle'),
      pf4KTxt(520, 412, 'net 40 - 39 = 1 N → a = 0.1 m/s²', 12.5, cK.tealInk, 'middle', '700'),
    ]) },
    { kind: 'example', title: 'The pull-versus-push pair, worked', steps: [
      'Split: the drive is $50\\cos 37^\\circ = 40$ N both times; only the vertical $50\\sin 37^\\circ = 30$ N flips sign.',
      'Take the pull: $N = 100 - 30 = 70$ N, so $f_k = 0.3 \\times 70 = 21$ N; net $= 40 - 21 = 19$ N and $a = 1.9$ m/s².',
      'Now, the push: $N = 100 + 30 = 130$ N, so $f_k = 0.3 \\times 130 = 39$ N; net $= 40 - 39 = 1$ N and $a = 0.1$ m/s².',
      'Hence the pull wins because its vertical component unloads the contact, while the push\'s loads it.',
    ], answer: 'pull a = 1.9 m/s²; push a = 0.1 m/s²' },
    { kind: 'para', text: 'The mechanism deserves to be said slowly, because "pull is easier than push" is too often memorised without its cause. Friction does not respond to the driving force directly; it responds to the normal reaction, and the normal reaction must balance EVERYTHING perpendicular to the surface. A pull angled upward subtracts its vertical component from the contact load — the floor feels lighter, so it grips less. A push angled downward adds to the load — the floor feels heavier, so it grips more. In this register the sign flip on 30 N swings the normal reaction by 60 N, which at $\\mu_k = 0.3$ swings the friction by 18 N — and 18 N is exactly the gap between the 19 N and 1 N nets. The arithmetic closes on itself perfectly, which is the sign of a mechanism understood rather than quoted.' },
    { kind: 'callout', tone: 'insight', title: 'The vertical component is the quiet tax collector', text: 'On a level floor, any force angled below the horizontal pays a friction penalty of $\\mu_k F\\sin\\alpha$, and any force angled above collects a rebate of the same size. The horizontal component $F\\cos\\alpha$ is what drives; the vertical one silently sets the price. Choosing an angle for your force is choosing a tax bracket — and the next section finds the bracket with the lowest rate.' },
    { kind: 'para', text: 'The everyday register confirms the physics without a single new number. Anyone who has moved furniture knows to lean back and PULL it, letting the upward tilt of the rope lift weight off the runners; anyone who has pushed a loaded trolley into a doorstep knows how a downward push jams it harder against the step. A horse dragging a log along a forest track pulls at an angle for the same reason — part of the effort lifts, and lifted weight does not grip. Even the handle of a pull-along suitcase is a quiet tribute to this section: flat and the bag drags heavily, tilted up and the wheels run light. None of these everyday judgments needs the numbers above; the numbers merely explain why the judgments keep being right.' },
    { kind: 'table', caption: 'The 50 N ledger: pull against push (10 kg block, kinetic μ = 0.3)', head: ['Register', 'Normal reaction', 'Kinetic friction', 'Net force', 'Acceleration'], rows: [
      ['pull, 37° above', '100 - 30 = 70 N', '0.3 × 70 = 21 N', '40 - 21 = 19 N', '1.9 m/s²'],
      ['push, 37° below', '100 + 30 = 130 N', '0.3 × 130 = 39 N', '40 - 39 = 1 N', '0.1 m/s²'],
    ] },
    { kind: 'para', text: 'One question now presses forward. If tilting a pull upward reduces the friction it must fight, tilting it higher should reduce friction further — but it also weakens the horizontal drive, which shrinks with $\\cos\\alpha$. There is a genuine trade-off, and where there is a trade-off there is an optimum. What is the cheapest possible force that can still start a given block moving, and at exactly what angle should it act? The question has an exact answer, it yields to nothing more than algebra and one derivative, and — remarkably — the answer turns out to be an old friend from lesson 4.4 wearing a new coat.' },

    { kind: 'heading', text: 'The Minimum Force to Move a Block' },
    { kind: 'para', text: 'Set the problem up honestly. A block of mass $m$ rests on a floor with friction coefficient $\\mu$ — at the verge of motion, static friction sits at its ceiling, so the limiting value is the right one to use. We pull with a force $F$ at an angle $\\alpha$ above the horizontal. Motion impends when the driving component matches the maximum static friction — and the pull itself has already changed that friction, because its vertical component $F\\sin\\alpha$ unloads the floor: the normal reaction is only $N = mg - F\\sin\\alpha$. The verge condition is therefore $F\\cos\\alpha = \\mu(mg - F\\sin\\alpha)$, and the question stands: over all angles $\\alpha$, how small can $F$ be? The derivation below answers it in five moves, and the last move hands the result to a triangle we have already met.' },
    { kind: 'derivation', title: 'The cheapest angle is the angle of friction', statement: 'A block of mass m rests on a rough horizontal floor with friction coefficient μ. A force F acts on the block at angle α above the horizontal. Find the least F that starts the motion, and the angle at which it must act.', steps: [
      { label: 'Write the verge condition', formula: 'F\\cos\\alpha = \\mu\\,(mg - F\\sin\\alpha)', explanation: 'At the verge of sliding, the along-floor drive equals limiting static friction; the pull\'s vertical component has already reduced the normal reaction to mg − F sin α.' },
      { label: 'Solve for F', formula: 'F = \\frac{\\mu mg}{\\cos\\alpha + \\mu\\sin\\alpha}', explanation: 'Collect the F terms on one side: the angle now lives entirely in the denominator, so minimising F means maximising cos α + μ sin α.' },
      { label: 'Maximise the denominator', formula: '\\frac{d}{d\\alpha}\\left(\\cos\\alpha + \\mu\\sin\\alpha\\right) = 0 \\;\\Rightarrow\\; \\tan\\alpha = \\mu', explanation: 'Differentiate and set to zero: −sin α + μ cos α = 0. The optimum angle satisfies tan α = μ, which is precisely how lesson 4.4 defined the angle of friction φ.' },
      { label: 'Evaluate at the optimum', formula: '\\cos\\phi + \\mu\\sin\\phi = \\sqrt{1+\\mu^{2}}', explanation: 'At α = φ the denominator reaches its largest value √(1+μ²); the geometry is the same right triangle that defined φ in the first place.' },
      { label: 'State the minimum', formula: 'F_{\\min} = \\frac{\\mu mg}{\\sqrt{1+\\mu^{2}}} = mg\\sin\\phi', explanation: 'The two forms agree because sin φ = μ/√(1+μ²); the cheapest force is a fixed fraction of the weight, fixed by the friction triangle alone.' },
    ], result: 'F = μmg/(cos α + μ sin α), least when tan α = μ — the angle of friction. There F_min = mg sin φ = μmg/√(1+μ²): 44.72 N at α = 26.57° for the 10 kg, μ = 0.5 register.' },
    { kind: 'para', text: 'Now run the numbers on the chapter\'s working block: 10 kg, so $mg = 100$ N, on a floor with $\\mu = 0.5$. Since $\\tan 26.57^\\circ = 0.5$, the optimal angle is $\\alpha = 26.57^\\circ$ — the angle of friction itself. There the cheapest force is $F_{\\min} = 100 \\times 0.5/\\sqrt{1.25} = 44.72$ N, comfortably below the 50 N that a purely horizontal pull would need. And the optimum passes a beautiful check: at $\\alpha = \\phi$ the force splits exactly into $F\\cos\\phi = 40$ N of drive and $F\\sin\\phi = 20$ N of lift, so the normal reaction is $N = 100 - 20 = 80$ N and limiting friction is $0.5 \\times 80 = 40$ N — matching the 40 N drive to the newton. The block sits at the razor edge of motion, which is precisely what "minimum force to move" means.' },
    { kind: 'example', title: 'The cheapest pull, worked', steps: [
      'Split: verge condition $F\\cos\\alpha = \\mu(mg - F\\sin\\alpha)$ with $mg = 100$ N and $\\mu = 0.5$.',
      'Take the optimum: $\\tan\\alpha = 0.5$ gives $\\alpha = 26.57^\\circ$, the angle of friction.',
      'So, $F_{\\min} = 100 \\times 0.5/\\sqrt{1.25} = 44.72$ N.',
      'Check: $F\\cos\\phi = 40$ N and $F\\sin\\phi = 20$ N, so $N = 80$ N and $\\mu N = 40$ N — the verge, exactly.',
    ], answer: 'F = 44.72 N at 26.57° above the horizontal' },
    { kind: 'callout', tone: 'theorem', title: 'The angle of friction is the optimal pull angle', text: 'Lesson 4.4 defined φ by $\\tan\\phi = \\mu$ as the lean of the total contact force at the verge of slipping. This lesson rediscovers the very same φ as the angle at which the cheapest pull acts. One angle, two meanings, one triangle: the friction right triangle ties the whole chapter together, and for $\\mu = 0.5$ both stories report 26.57°.' },
    { kind: 'formula', name: 'Minimum force to move a block', latex: 'F_{\\min} = mg\\sin\\phi = \\frac{\\mu mg}{\\sqrt{1+\\mu^{2}}} \\quad \\text{at } \\alpha = \\phi,\\;\\ \\tan\\phi = \\mu', note: 'The cheapest pull acts at the angle of friction; for 10 kg with μ = 0.5 it reads 44.72 N at 26.57°.' },
    { kind: 'para', text: 'One practical corollary before we stack blocks. The result explains why dragging a heavy object by a rope feels easiest with a moderate upward tilt: pull too flat and friction takes its full tax, pull too steep and the driving component starves. The optimum sits at the angle of friction, where the two losses balance exactly. The result also issues a warning for the push side of the ledger: no angle below the horizontal can ever help, because BOTH effects — weaker drive and stronger grip — then point the wrong way at once. The best push is a horizontal push; the best pull tilts up by exactly φ. Between those two statements lives the entire art of applying a force to a reluctant block.' },

    { kind: 'heading', text: 'Two Blocks and the Friction-Existence Law' },
    { kind: 'para', text: 'Now the engine takes two bodies at once, and a subtle question enters: when two blocks touch, is there friction BETWEEN them? Textbooks quote case-by-case rules; physics answers with a single comparison. The principle worth carrying forever: contact friction between two bodies exists exactly when their accelerations would otherwise differ. If two touching bodies, left to their own forces, would accelerate identically, there is no impending relative motion between them — and with nothing to resist, the contact stays silent. The law turns on the word WOULD: you compare the would-be accelerations first, each body imagined alone, and only then decide whether friction has any work to do. It is a law about counterfactuals, and it is the honest core of every stacked-block problem ever set.' },
    { kind: 'para', text: 'Apply it to the stacked pair on a smooth 37° incline — block A resting on block B, both free to slide down. Left alone, EVERY body on a smooth incline accelerates at $g\\sin 37^\\circ = 6$ m/s², whatever its mass, because the mass cancels in $a = g\\sin\\theta$. So A\'s would-be acceleration is 6 m/s² down-slope, and B\'s is 6 m/s² down-slope. They match perfectly. Neither block has any tendency to slide relative to the other, so the friction between them is exactly zero — even if both surfaces are as rough as sandpaper. Roughness is only a ceiling on friction ($f \\le \\mu N$); it never creates friction where nothing needs resisting. A silent contact is not a polite contact; it is an unemployed one.' },
    { kind: 'callout', tone: 'theorem', title: 'The friction-existence law', text: 'Contact friction between two bodies exists exactly when their accelerations would otherwise differ. If the would-be accelerations match, the contact friction is zero — a rough surface is a ceiling on friction, not a source of it. To decide whether friction acts between stacked bodies, compare what each would do alone; only a mismatch gives friction work to do.' },
    { kind: 'para', text: 'Now change the stage and the law earns its keep. Put B (4 kg) on a smooth level floor with A (2 kg) stacked on top, and push B horizontally with $F = 24$ N. The floor is smooth, so the pair as a whole accelerates at $a = 24/(2 + 4) = 4$ m/s². But look at A alone: no horizontal force touches it EXCEPT friction from B, and A is demonstrably accelerating at 4 m/s² — so something must be dragging it. The only candidate is friction, pointing FORWARD, of size $f = m_A a = 2 \\times 4 = 8$ N. Here the would-be accelerations differ — pushed B wants to move, untouched A wants to stay — so friction must exist, pointing with the motion on A, exactly the direction surprise of lesson 4.4. And the grip has a price: no slip requires $8 \\le \\mu_s N_A = \\mu_s \\times 20$ N, so the surfaces must manage $\\mu_s \\ge 8/20 = 0.4$.' },
    { kind: 'example', title: 'The floor pair, worked', steps: [
      'Split: while A rides B the pair moves together, so $a = 24/(2 + 4) = 4$ m/s² on the smooth floor.',
      'Take A alone: friction from B is its only horizontal force, so $f = m_A a = 2 \\times 4 = 8$ N forward.',
      'Now, the ceiling: no slip needs $8 \\le \\mu_s N_A = \\mu_s \\times 20$ N, so $\\mu_s \\ge 0.4$.',
      'Check on B: friction reacts backward on B, so B\'s net is $24 - 8 = 16$ N, which is $4 \\times 4$ as required.',
      'Hence the pair accelerates at 4 m/s², A is dragged forward by 8 N of friction, and the grip must reach at least 0.4.',
    ], answer: 'a = 4 m/s²; f = 8 N forward on A; μ ≥ 0.4' },
    { kind: 'para', text: 'The contrast between the two registers is the whole lesson in one breath. Stacked on a smooth incline: identical would-be accelerations, zero contact friction, no matter how rough the surfaces. Stacked on a pushed floor: different would-be accelerations, 8 N of contact friction, and a grip requirement of 0.4 to keep the pair together. Same two blocks, opposite verdicts — because the verdict never depended on the blocks at all. It depended on what each block WOULD do alone. Whenever an examination drawing shows two touching bodies, run this comparison before writing any friction force; it is the difference between a solved problem and an invented one, and markers can spot the difference at a glance.' },
    { kind: 'para', text: 'The law also tidies up the truck-bed register from lesson 4.4. A block rides an accelerating truck: the floor of the truck wants to accelerate faster than the free block would on its own, so the would-be accelerations differ, friction must exist, and it points forward — dragging the block along up to its ceiling, past which the grip runs out and the block slides backward relative to the bed. Seen through the friction-existence law, that entire discussion was one comparison: the bed\'s acceleration against the block\'s would-be acceleration on a frictionless bed. One law, one comparison, and the direction of friction stops being a guess and becomes a computation.' },
    { kind: 'callout', tone: 'exam', title: 'Stacked blocks on an exam script', text: 'When two blocks appear, the marking scheme almost always tests the friction-existence judgment: whether the contact is silent (the accelerations match naturally) or loaded (they differ). State the comparison explicitly — "both would accelerate at g sin θ, so the contact friction is zero" — before quoting any friction force. Examiners award that sentence; they penalise its absence when the contact is silent.' },

    { kind: 'heading', text: 'Rolling Needs No Net Force' },
    { kind: 'para', text: 'A wheel rolls along a level road at a steady speed. Something must be pushing it along — so runs one of the oldest intuitions in physics — because a rolling thing surely uses up effort to keep rolling. The intuition is ancient, it feels self-evident, and it is false. It is the Aristotelian ghost: the old idea that motion is a state that must be maintained by a cause, that a moving body needs a mover. Newton\'s first law exorcised it for straight-line motion — a body in uniform motion continues without any net force — and rolling is straight-line motion wearing wheels. The centre of the wheel travels in a straight line at constant speed, and no aspect of that sentence requires a push.' },
    { kind: 'para', text: 'Run the ledger honestly. A ball rolling at constant velocity on a level, ideal surface has zero acceleration — it is neither speeding up, nor slowing down, nor turning. Zero acceleration means zero net force, by the second law read in reverse: $\\Sigma F = ma = 0$. The forces on the ball are its weight downward and the surface\'s normal reaction upward, and on a level surface those two balance exactly. No forward force is needed. No force keeps it rolling. The rolling is a state of motion, and states of motion are free — the first law pays for changes, not for continuations. This is the same law that let a puck glide forever across ideal ice in lesson 4.1; the wheels change the picture, not the physics.' },
    { kind: 'para', text: 'What force IS needed for, then, is change. To speed the ball up, something must push it forward; to slow it down, something must push back; to turn it, something must push sideways. On a real road those somethings are easy to name: rolling friction and air resistance push back, so a car\'s engine must supply a forward force just to break even — and it is the break-even force, not the motion, that the engine pays for. Cut the engine and the car does not stop because motion needs fuel; it stops because retarding forces need opposing. On an ideal surface with the engine cut, the car would roll at that same speed for as long as the road ran level, which is the first law doing precisely what it says on the page.' },
    { kind: 'list', items: [
      'Steady rolling on a level ideal surface: zero net force — the weight and the normal reaction already balance.',
      'Speeding up: a net forward force is needed, supplied through the road on the driven wheels.',
      'Braking: a net backward force is needed, created by the brake pads indirectly through friction at the road.',
      'Turning: a net sideways force is needed, supplied by friction or by a banked surface.',
      'Rolling onto a ramp: gravity gains an along-slope component, and the rolling speed answers to it exactly as a block\'s would.',
    ] },
    { kind: 'para', text: 'The ghost survives because everyday experience is entirely non-ideal. Every rolling object anyone has ever watched DID slow down, so the association "rolling needs pushing" was built from honest data and the wrong conclusion. The repair is not to deny the data but to relocate the cause: rolling things slow down because retarding forces act on them, not because motion decays by itself. Once the cause is relocated, the ideal case stops looking strange — a perfectly hard ball on a perfectly level, perfectly smooth track has no retarding force to fight, so it rolls steadily forever. The first law with a circumference.' },
    { kind: 'callout', tone: 'insight', title: 'Naming the ghost', text: 'The belief that a steadily rolling body needs a forward force is the Aristotelian ghost — motion treated as a maintained state rather than a free one. Every "what keeps it going?" question is the ghost speaking. The disciplined answer: nothing keeps it going; something would be needed to stop it.' },
    { kind: 'para', text: 'One boundary deserves a fence before the section closes. This whole discussion is about NET force — the sum after every individual force is booked. A rolling wheel on a real road has plenty of forces on it: weight, normal reaction, friction at the contact patch, air resistance. The first law\'s claim is that their SUM is zero while the velocity is constant. Confusing "no net force" with "no forces at all" is the mirror-image error of the ghost, and both errors are cured by the same discipline: draw the free-body diagram, add the arrows properly, and let the sum speak. Zero is a result, not an absence — and proving it, body by body, is what the ledger is for.' },

    { kind: 'heading', text: 'Pulleys, Constraints and the Atwood Machine' },
    { kind: 'para', text: 'The engine\'s last configuration replaces the floor with a rope. A pulley is a wheel that lets a rope change direction, and the analysis rests on two idealisations the chapter has been using throughout: the rope is massless and inextensible, and the pulley is massless and frictionless. From the massless rope comes the first rule of this section: the tension is the SAME at every point of the rope. A massless rope carrying different tensions at its two ends would suffer a finite force difference on zero mass — an infinite acceleration the idealisation forbids. So one number, T, labels the entire rope, from the load to the hand, and every pulley problem begins by believing it.' },
    { kind: 'para', text: 'A FIXED pulley changes direction and nothing else. Pull down on your end and the load rises — you win comfort, since your own weight helps you pull downward, but you win no force: the load end feels exactly the tension your end feels. A MOVABLE pulley, by contrast, shares the load among strands. Hang a 20 kg load — weight $mg = 200$ N — from a movable pulley held by two vertical strands: the pulley\'s equilibrium reads $2T = 200$ N, so each strand carries $T = 100$ N, and the hand pulling the free end pays just 100 N to hold 200 N. Two strands, two halves of the load: the machine buys a factor of two in force, and the diagram below shows both pulleys doing their two distinct jobs in one drawing.' },
    { kind: 'example', title: 'The movable pulley, worked', steps: [
      'Split: the 20 kg load weighs $mg = 200$ N and hangs from the movable pulley, which two strands hold up.',
      'Take the pulley\'s equilibrium: $2T = 200$ N, so each strand — including the free end — carries $T = 100$ N.',
      'So, the hand holds 200 N with 100 N of pull: a two-fold mechanical advantage.',
      'Now, the constraint: the rope\'s length is fixed, so a rise of the load shortens BOTH strands, and the hand must feed out twice the rise.',
      'Hence the hand moves twice as far, and twice as fast, as the load — the 2:1 force gain is paid for in 2:1 motion.',
    ], answer: 'T = 100 N per strand; the hand moves twice as far and twice as fast as the load', figures: [{ caption: 'The movable-pulley register: two strands share the 200 N load at 100 N each, and the rope constraint makes the hand pay twice the load\'s motion.', svg: pf4KSvg(400, 350, 'Movable pulley: a 20 kg load hangs from a pulley held by two rope strands, each carrying 100 N; the free end runs over a fixed pulley and is pulled with 100 N, moving twice as far as the load', [
      pf4KTxt(200, 26, 'The movable pulley: two strands share one load', 13, cK.tealInk, 'middle', '700'),
      pf4KTxt(176, 44, 'fixed pulley', 10, cK.ink, 'middle'),
      pf4KLine(40, 55, 385, 55, cK.ink, 3),
      pf4KBox(138, 49, 12, 12, cK.amber, cK.ink, 2),
      pf4KLine(144, 61, 144, 210, cK.ink, 2.5),
      pf4KCircle(176, 70, 15, cK.paper, cK.ink, 2),
      pf4KLine(176, 85, 176, 210, cK.ink, 2.5),
      pf4KCircle(160, 210, 16, cK.panel2, cK.amber, 2),
      pf4KArrow(191, 70, 240, 70, cK.orange, 3),
      pf4KTxt(240, 93, 'pull: 100 N', 11, cK.orange, 'start'),
      pf4KTxt(132, 140, 'T = 100 N', 11, cK.tealInk, 'end'),
      pf4KTxt(188, 140, 'T = 100 N', 11, cK.tealInk, 'start'),
      pf4KTxt(128, 214, 'movable pulley', 10.5, cK.ink, 'end'),
      pf4KLine(160, 226, 160, 240, cK.ink, 2),
      pf4KBox(135, 240, 50, 50, cK.panel, cK.ink, 3),
      pf4KTxt(160, 268, '20 kg', 11, cK.ink, 'middle'),
      pf4KTxt(200, 318, '2 × 100 N = 200 N holds the 20 kg load', 11.5, cK.ink, 'middle', '700'),
      pf4KTxt(200, 336, 'the hand moves twice as far as the load', 10.5, cK.tealInk, 'middle'),
    ]) }] },
    { kind: 'para', text: 'The motion price is not an accident; it is a constraint, and constraints are the second rule of this section. A rope of fixed total length forces the sum of its strand lengths to stay constant. For the movable pulley: when the load rises by some distance, EACH of the two holding strands shortens by that distance, so the free end must lengthen by twice as much. Read the same statement against the clock and the 2:1 reappears in speeds: the hand moves at twice the load\'s velocity. Pulleys trade force for motion at exact exchange rates set by geometry alone; no force is created, and a later chapter on work and energy will present this bill in full. The trade is honest, exact, and — once the constraint is written down — almost boringly mechanical.' },
    { kind: 'callout', tone: 'definition', title: 'The pulley constraint', text: 'A rope of fixed length constrains the motions at its ends: the total of all strand lengths is constant, so any shortening on one side must be paid by equal lengthening elsewhere. For one movable pulley the load\'s rise is shared by two strands, so the free end moves exactly twice the load\'s distance — and twice its speed. Constraint relations convert geometry into equations before any force is computed.' },
    { kind: 'para', text: 'The Atwood machine is the whole section compressed into one drawing: two masses, 6 kg and 4 kg, hung over a single fixed frictionless pulley. The rope is inextensible, so both masses share ONE acceleration magnitude — the heavier falls exactly as fast as the lighter rises. Treat the pair as a single system: gravity pulls the system with the unbalanced weight $(6 - 4) \\times 10 = 20$ N, the system\'s total mass is $6 + 4 = 10$ kg, and so $a = 20/10 = 2$ m/s². Either mass alone then delivers the tension: for the 6 kg, $60 - T = 6 \\times 2$, so $T = 48$ N; the 4 kg confirms it with $T - 40 = 4 \\times 2$. Two equations from the system, two more from the parts, one consistent answer all round.' },
    { kind: 'example', title: 'The Atwood machine: 6 kg and 4 kg', steps: [
      'Split: one inextensible rope, so both masses share one acceleration magnitude $a$; the 6 kg falls, the 4 kg rises.',
      'Take the whole system: $(6 - 4) \\times 10 = (6 + 4)a$, so $a = 2$ m/s².',
      'Now, the 6 kg alone: $60 - T = 6 \\times 2 = 12$, giving $T = 48$ N.',
      'Check with the 4 kg: $T - 40 = 4 \\times 2 = 8$, so $T = 48$ N again.',
      'Hence the machine turns gravity\'s 20 N imbalance into a shared 2 m/s², threaded through at 48 N.',
    ], answer: 'a = 2 m/s²; T = 48 N' },
    { kind: 'para', text: 'Lesson 4.3 worked this machine in its 5 kg + 3 kg register and found $a = 2.5$ m/s² with $T = 37.5$ N; today\'s 6 kg + 4 kg register gives 2 m/s² and 48 N. It is worth seeing WHY the numbers move as they do. Equal masses make a balanced pair: zero acceleration, and the tension settles at the full weight of either side. A huge imbalance drives the acceleration toward g while the tension approaches twice the lighter weight. The Atwood formulas trace both limits smoothly: $a = (m_1 - m_2)g/(m_1 + m_2)$ and $T = 2m_1m_2g/(m_1 + m_2)$. The machine is a laboratory workhorse for exactly this reason — it gears gravity down to measurable accelerations, letting a falling weight pull a slow, instrument-friendly motion.' },
    { kind: 'formula', name: 'Atwood machine', latex: 'a = \\frac{(m_1 - m_2)\\,g}{m_1 + m_2}, \\qquad T = \\frac{2m_1 m_2\\,g}{m_1 + m_2}', note: 'One rope, one acceleration; the 6 kg + 4 kg register gives a = 2 m/s² and T = 48 N.' },
    { kind: 'para', text: 'Notice, finally, how the pulley section reuses every skill this lesson has drilled. The Atwood ledger is the two-body bookkeeping of the stacked pair, with tension playing the role friction played there. The constraint is the incline\'s tilted-axis discipline in a new costume: geometry first, forces second. And the massless-rope tension is the same "one number labels the whole connector" idea as the massless rod and the quiet contact. The configurations are five on paper but one in spirit — choose the bodies, choose the axes, write the ledger — which is why this lesson could teach them all with a single ritual.' },

    { kind: 'terms', items: [
      { term: 'plane components', def: 'The split of gravity on an incline: mg sin θ along the plane (the driver) and mg cos θ into it (the presser that fixes the normal reaction).' },
      { term: 'pull-versus-push register', def: 'A force angled above the horizontal unloads the contact and shrinks friction; the same force angled below loads the contact and grows it.' },
      { term: 'minimum force to move', def: 'The least force that starts a block sliding: F = μmg/(cos α + μ sin α), acting at the angle of friction α = φ, where it equals mg sin φ.' },
      { term: 'friction-existence law', def: 'Contact friction between two bodies exists exactly when their accelerations would otherwise differ; matched would-be accelerations leave the contact silent.' },
      { term: 'rolling equilibrium', def: 'Constant-velocity rolling on a level ideal surface is a first-law equilibrium: zero net force, with no forward force needed to sustain the motion.' },
      { term: 'pulley constraint', def: 'The fixed total length of a rope ties the motions of its ends: for one movable pulley, the free end moves exactly twice the load in distance and in speed.' },
      { term: 'Atwood machine', def: 'Two masses over one frictionless pulley: a = (m₁ - m₂)g/(m₁ + m₂) and T = 2m₁m₂g/(m₁ + m₂); the 6 kg + 4 kg register gives 2 m/s² and 48 N.' },
    ] },
    { kind: 'para', text: 'The engine is warm, and every configuration has now run: the plane that tilts gravity, the pull that unloads a contact and the push that loads it, the cheapest angle that turned out to be an old friend, the stacked pairs that taught us when friction exists at all, the wheel that needed no push, and the pulleys that trade force for motion at geometric exchange rates. One chapter, a handful of laws, six machines — and one ritual driving all of them. The next lesson, The Chapter in One Register, collects everything on these pages — every formula, every configuration, every cross-link — into a single working reference, the workshop wall on which the whole of Newtonian mechanics at this level hangs. Bring your ledger; the register is about to be called.' },

    { kind: 'quiz', items: [
      { q: 'A 10 kg block is released from rest on a perfectly smooth 30° incline (g = 10 m/s²). Its acceleration down the plane is:', options: ['5 m/s²', '10 m/s²', '8.66 m/s²', 'zero — a smooth plane cannot start motion'], answer: 0, explain: 'On a smooth plane nothing opposes the along-plane component of gravity, so a = g sin 30° = 10 × 0.5 = 5 m/s². The 8.66 m/s² figure is g cos 30°, which merely presses the block into the plane; 10 m/s² would need a vertical drop; and rest is impossible on a frictionless tilt.' },
      { q: 'The same 50 N force acts on the same 10 kg block at 37° to the horizontal — once as a pull (above) and once as a push (below). The pull accelerates the block far more because:', options: ['the pull has a larger horizontal component than the push', 'the pull\'s vertical component reduces the normal reaction, so kinetic friction shrinks', 'the push\'s downward component adds mass to the block', 'a rope can transmit force but a rigid rod cannot'], answer: 1, explain: 'Both angles give the same 40 N horizontal drive; the difference is vertical. The pull lifts 30 N off the contact (N = 70 N, friction 21 N) while the push adds 30 N to it (N = 130 N, friction 39 N), so the nets are 19 N versus 1 N — accelerations 1.9 versus 0.1 m/s².' },
      { q: 'The minimum force that can just set a 10 kg block moving on a floor with μ = 0.5 (g = 10 m/s²) is:', options: ['50 N, applied horizontally', '100 N, applied horizontally', '25 N, applied at 45° above the horizontal', '44.72 N, applied at 26.57° above the horizontal'], answer: 3, explain: 'F = μmg/(cos α + μ sin α) is least when tan α = μ — the angle of friction, here 26.57° — and there F = 100 × 0.5/√1.25 = 44.72 N. A horizontal pull needs the full 50 N, and no other angle can beat the optimum the derivative locates.' },
      { q: 'Two blocks are stacked on a perfectly smooth 37° incline and slide down together. The contact friction between the two blocks is:', options: ['large enough to keep them from separating', 'zero, because both would accelerate at g sin 37° even without it', 'equal to μ times their combined weight', 'impossible to state without the masses'], answer: 2, explain: 'By the friction-existence law, contact friction appears only when the two bodies would otherwise accelerate differently. On a smooth incline every body accelerates at g sin 37° = 6 m/s² whatever its mass, so the would-be accelerations match, nothing needs resisting, and the contact friction is exactly zero.' },
      { q: 'An Atwood machine carries 6 kg and 4 kg over a light frictionless pulley (g = 10 m/s²). The magnitude of the acceleration is:', options: ['2 m/s²', '4 m/s²', '6 m/s²', 'zero — the two weights balance'], answer: 0, explain: 'Treat the pair as one system: a = (6 - 4) × 10/(6 + 4) = 2 m/s², with the tension T = 48 N from the 6 kg ledger (60 - T = 6 × 2). Balance would require equal masses, and anything above g would require more than gravity itself supplies.' },
    ] },

    { kind: 'exercises', title: 'Practice — the engine at work', sets: [
      { level: 'L1', questions: [
        { q: 'A 10 kg block rests on a 30° incline. Resolve its weight into the component along the plane and the component perpendicular to it (g = 10 m/s²).', solution: ['Split: gravity acts straight down with $mg = 100$ N; the plane\'s axes run along-slope and into-slope.', 'Take the components: along the plane $mg\\sin 30^\\circ = 100 \\times 0.5 = 50$ N; into the plane $mg\\cos 30^\\circ = 100 \\times 0.866 = 86.6$ N.', 'Check: $50^2 + 86.6^2 = 100^2$ to within rounding, as any right-triangle split must.', 'Hence gravity drives 50 N down-slope and presses 86.6 N into the surface.'], answer: '50 N along the plane; 86.6 N into it' },
        { q: 'A 20 kg load hangs at rest from a rope over a fixed, frictionless pulley of negligible mass. State the tension on each side of the pulley, and say what the pulley does and does not do for you.', solution: ['Split: the load hangs in equilibrium, so the rope must pull up with $mg = 20 \\times 10 = 200$ N.', 'Take the rope as massless and the pulley as frictionless: the tension is the same throughout, so BOTH sides read 200 N.', 'So, the fixed pulley redirects the force — you may pull down and let your own weight help — but it multiplies nothing.', 'Check: the pulley\'s bracket feels the two strands, 2 × 200 = 400 N, not 200 N.'], answer: 'T = 200 N on both sides; the fixed pulley only redirects' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 10 kg block is released from rest on a perfectly smooth 30° incline. Find its acceleration and the normal reaction (g = 10 m/s²).', solution: ['Split: on a smooth plane only two forces act — $mg$ straight down and $N$ perpendicular to the surface.', 'Take tilted axes: along the plane, $mg\\sin 30^\\circ = 50$ N drives the block; into the plane, $N$ balances $mg\\cos 30^\\circ$.', 'So, $a = 50/10 = 5$ m/s² down-slope, and $N = 86.6$ N.', 'Check: $a = g\\sin\\theta$ whatever the mass — the block\'s weight cancels out of the motion.'], answer: 'a = 5 m/s² down the plane; N = 86.6 N' },
        { q: 'A 10 kg block slides down a rough 37° incline with kinetic coefficient μ = 0.25 (use sin 37° = 0.6, cos 37° = 0.8, g = 10 m/s²). Find the acceleration.', solution: ['Split: the along-plane drive is $mg\\sin 37^\\circ = 100 \\times 0.6 = 60$ N; friction resists up-slope.', 'Take the normal first: $N = mg\\cos 37^\\circ = 100 \\times 0.8 = 80$ N, so $f_k = 0.25 \\times 80 = 20$ N.', 'So, the net along-plane force is $60 - 20 = 40$ N.', 'Hence $a = 40/10 = 4$ m/s² down the plane.'], answer: 'a = 4 m/s² down the plane' },
      ] },
      { level: 'L3', questions: [
        { q: 'A 10 kg block on a level floor (kinetic μ = 0.3, g = 10 m/s²) is pulled by a 50 N force at 37° above the horizontal, then pushed by the same 50 N at 37° below. Compute both accelerations and explain the difference.', solution: ['Split: the drive is $50\\cos 37^\\circ = 40$ N in both cases; the vertical $50\\sin 37^\\circ = 30$ N flips sign.', 'Take the pull: $N = 100 - 30 = 70$ N, so $f_k = 0.3 \\times 70 = 21$ N and the net is $40 - 21 = 19$ N, giving $a = 1.9$ m/s².', 'Now, the push: $N = 100 + 30 = 130$ N, so $f_k = 0.3 \\times 130 = 39$ N and the net is $40 - 39 = 1$ N, giving $a = 0.1$ m/s².', 'Hence the pull wins because its vertical component unloads the contact; the 18 N friction swing is exactly the net difference.'], answer: 'pull a = 1.9 m/s²; push a = 0.1 m/s²' },
        { q: 'A block rests on a 37° incline (sin 37° = 0.6, cos 37° = 0.8). What is the least static coefficient of friction that can hold it at rest?', solution: ['Split: gravity pulls along-plane with $mg\\sin 37^\\circ$; static friction must match it at the verge of slipping.', 'Take the ceiling: $f_s \\le \\mu_s N = \\mu_s mg\\cos 37^\\circ$.', 'So, holding requires $mg\\sin 37^\\circ \\le \\mu_s mg\\cos 37^\\circ$, which reduces to $\\mu_s \\ge \\tan 37^\\circ$.', 'Hence $\\mu_s \\ge 0.6/0.8 = 0.75$ — the angle-of-repose condition of lesson 4.4, read from the grip side.'], answer: 'μ ≥ 0.75' },
      ] },
      { level: 'L4', questions: [
        { q: 'Find the least force that can just set a 10 kg block moving on a floor with μ = 0.5 (g = 10 m/s²), and the angle above the horizontal at which it must act.', solution: ['Split: pulling at angle α, motion impends when $F\\cos\\alpha = \\mu(mg - F\\sin\\alpha)$.', 'Take the solved form $F = \\mu mg/(\\cos\\alpha + \\mu\\sin\\alpha)$ and minimise: the denominator peaks when $\\tan\\alpha = \\mu = 0.5$.', 'So, $\\alpha = 26.57^\\circ$ — the angle of friction — and $F_{\\min} = 100 \\times 0.5/\\sqrt{1.25} = 44.72$ N.', 'Check: $N = 100 - 44.72\\sin 26.57^\\circ = 80$ N, so $\\mu N = 40$ N, matching $F\\cos\\alpha = 40$ N — the verge exactly.'], answer: 'F = 44.72 N at 26.57° above the horizontal', figures: [{ caption: 'The optimal pull at α = 26.57°: F = 44.72 N with N = 80 N and limiting friction 40 N — the verge exactly.', svg: pf4KSvg(380, 320, 'Free-body diagram of the 10 kg block at the optimal pull angle 26.57 degrees: F = 44.72 N along the angle, normal reaction 80 N, weight 100 N, limiting friction 40 N opposing the impending slide', [
          pf4KTxt(190, 30, 'The optimal pull: α = 26.57°', 13, cK.tealInk, 'middle', '700'),
          pf4KTxt(190, 50, '10 kg, μ = 0.5 — the least force that just starts the motion', 10.5, cK.ink, 'middle'),
          pf4KLine(60, 240, 330, 240, cK.ink, 3),
          pf4KBox(120, 180, 70, 60, cK.panel, cK.ink, 3),
          pf4KTxt(155, 202, '10 kg', 11, cK.ink, 'middle'),
          pf4KArrow(155, 180, 155, 120, cK.teal, 3),
          pf4KTxt(145, 140, 'N = 80 N', 11, cK.tealInk, 'end'),
          pf4KArrow(155, 214, 155, 285, cK.red, 3),
          pf4KTxt(165, 275, 'mg = 100 N', 11, cK.red, 'start'),
          pf4KLine(190, 205, 235, 205, cK.mid, 1.5, '5 4'),
          `<polyline points="218,205 216.5,198.5 215,192.5" fill="none" stroke="${cK.ink}" stroke-width="1.5"/>`,
          pf4KArrow(190, 205, 220, 190, cK.orange, 3),
          pf4KTxt(243, 208, 'F = 44.72 N', 11, cK.orange, 'start'),
          pf4KTxt(255, 135, 'α = 26.57°', 11, cK.ink, 'middle'),
          pf4KArrow(120, 232, 90, 232, cK.amber, 3),
          pf4KTxt(66, 262, 'f = 40 N', 11, cK.amber, 'start'),
          pf4KTxt(190, 307, 'F cos α = 40 N = μN — the verge exactly', 11.5, cK.tealInk, 'middle', '700'),
        ]) }] },
        { q: 'Block B (4 kg) rests on a smooth floor with block A (2 kg) on top. A horizontal force F = 24 N pushes B (g = 10 m/s²). Find the acceleration, the friction force on A, and the least static coefficient for which A does not slip.', solution: ['Split: as long as A rides B, the pair moves together: $a = 24/(2 + 4) = 4$ m/s² on the smooth floor.', 'Take A alone: friction from B is its only horizontal force, so $f = m_A a = 2 \\times 4 = 8$ N forward.', 'Now, the ceiling: no slip needs $8 \\le \\mu_s N_A = \\mu_s \\times 20$ N, so $\\mu_s \\ge 0.4$.', 'Check on B: friction reacts backward, so B\'s net is $24 - 8 = 16$ N, which is $4 \\times 4$ as required.', 'Hence the pair accelerates at 4 m/s², A is dragged by 8 N of friction, and the grip must reach at least 0.4.'], answer: 'a = 4 m/s²; f = 8 N forward on A; μ ≥ 0.4', figures: [{ caption: 'The floor pair: 8 N of friction from B is the only horizontal force on A, and both blocks accelerate at 4 m/s².', svg: pf4KSvg(420, 330, 'Two stacked blocks on a smooth floor: a 24 N force pushes the lower 4 kg block B, and friction of 8 N from B is the only horizontal force dragging the upper 2 kg block A; both accelerate at 4 m/s²', [
          pf4KTxt(210, 28, 'A rides B: friction is the only forward force on A', 12.5, cK.tealInk, 'middle', '700'),
          pf4KTxt(210, 48, 'F = 24 N pushes B (4 kg); A (2 kg) on top; smooth floor', 10.5, cK.ink, 'middle'),
          pf4KLine(50, 250, 380, 250, cK.ink, 3),
          pf4KBox(140, 205, 120, 45, cK.panel2, cK.ink, 3),
          pf4KBox(165, 165, 70, 40, cK.panel, cK.ink, 3),
          pf4KTxt(200, 232, 'B, 4 kg', 11, cK.ink, 'middle'),
          pf4KTxt(200, 188, 'A, 2 kg', 11, cK.ink, 'middle'),
          pf4KArrow(100, 227, 140, 227, cK.orange, 3),
          pf4KTxt(92, 231, 'F = 24 N', 11, cK.orange, 'end'),
          pf4KArrow(178, 198, 218, 198, cK.red, 3),
          pf4KTxt(238, 182, 'f = 8 N on A', 11, cK.red, 'start'),
          pf4KTxt(230, 290, 'both accelerate at 4 m/s²', 11.5, cK.tealInk, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A 20 kg load hangs from a movable pulley held by two vertical rope strands (g = 10 m/s²). Find the tension in each strand, the force on the free end, and how the hand\'s motion compares with the load\'s.', solution: ['Split: the load\'s weight is $mg = 200$ N, hanging from a pulley that two strands support.', 'Take the pulley\'s equilibrium: $2T = 200$ N, so each strand — including the free end — carries $T = 100$ N.', 'So, the hand holds 200 N with 100 N of pull: a two-fold mechanical advantage.', 'Now, the constraint: fixed rope length means a load rise shortens both strands, so the hand pays twice the rise — twice the distance, twice the speed.'], answer: '100 N per strand; hand pulls 100 N and moves twice as far and fast' },
        { q: 'An Atwood machine hangs 6 kg and 4 kg over a light frictionless pulley (g = 10 m/s²). Find the acceleration and the tension.', solution: ['Split: one inextensible rope, so both masses share one acceleration magnitude $a$; the 6 kg falls, the 4 kg rises.', 'Take the whole system: $(6 - 4) \\times 10 = (6 + 4)a$, so $a = 2$ m/s².', 'Now, the 6 kg alone: $60 - T = 6 \\times 2$, giving $T = 48$ N.', 'Check with the 4 kg: $T - 40 = 4 \\times 2$, so $T = 48$ N again.', 'Hence a = 2 m/s² and T = 48 N.'], answer: 'a = 2 m/s²; T = 48 N' },
      ] },
      { level: 'L6', questions: [
        { q: 'Two blocks are stacked on a perfectly smooth 37° incline and released (g = 10 m/s²). Using the friction-existence law, explain why the contact friction between them is zero, and state their common acceleration.', solution: ['Split: on a smooth incline, any body slides at $g\\sin 37^\\circ = 6$ m/s² — the mass cancels in $a = g\\sin\\theta$.', 'Take the law: contact friction exists exactly when the two bodies would otherwise accelerate differently.', 'So, each block\'s would-be acceleration is 6 m/s² down-slope — a perfect match — leaving no impending relative motion to resist.', 'Hence the contact force between them is purely normal, and its friction component is exactly zero.', 'Check: roughen the incline and the would-be accelerations would differ; only then would friction appear to hold the pair together.'], answer: 'contact friction = 0; both slide at 6 m/s²', figures: [{ caption: 'The stacked pair on a smooth 37° incline: both blocks accelerate at 6 m/s² with zero contact friction between them.', svg: pf4KSvg(380, 300, 'Two blocks stacked on a smooth 37 degree incline: both slide together at 6 m/s², and the contact friction between them is zero because their accelerations would match anyway', [
          pf4KTxt(190, 28, 'Stacked pair on a smooth 37° incline', 12.5, cK.tealInk, 'middle', '700'),
          pf4KTxt(190, 48, 'both slide together at 6 m/s² — the contact stays quiet', 10.5, cK.ink, 'middle'),
          `<polygon points="60,250 340,250 340,40" fill="#ffedd5" opacity="0.55"/>`,
          pf4KLine(60, 250, 340, 40, cK.ink, 3),
          pf4KLine(340, 40, 340, 250, cK.ink, 3),
          pf4KLine(60, 250, 340, 250, cK.ink, 3),
          `<polyline points="100,250 98,237 92,226" fill="none" stroke="${cK.ink}" stroke-width="1.5"/>`,
          pf4KTxt(118, 239, '37°', 11, cK.ink, 'start'),
          `<polygon points="172,166 220,130 204,109 156,145" fill="#ffedd5" stroke="${cK.ink}" stroke-width="2"/>`,
          `<polygon points="166,138 195,116 183,100 154,122" fill="#fef3c7" stroke="${cK.ink}" stroke-width="2"/>`,
          pf4KTxt(188, 141, 'B', 11, cK.ink, 'middle'),
          pf4KTxt(175, 122, 'A', 11, cK.ink, 'middle'),
          pf4KArrow(152, 126, 116, 153, cK.teal, 3),
          pf4KArrow(154, 150, 118, 177, cK.teal, 3),
          pf4KTxt(120, 105, 'both: a = 6 m/s²', 11, cK.tealInk, 'middle'),
          pf4KTxt(250, 200, 'contact friction = 0', 11, cK.orange, 'middle'),
          pf4KTxt(250, 228, 'smooth surface', 10.5, cK.ink, 'middle'),
        ]) }] },
        { q: 'A ball rolls along a level, perfectly ideal surface at constant velocity. Explain why no net force is needed to keep it rolling, name the misconception that claims otherwise, and state what force is needed for.', solution: ['Split: constant velocity — rolling or not — is an equilibrium state by Newton\'s first law.', 'Take the ledger: $\\Sigma F = ma = 0$; weight and normal reaction already balance, and nothing more is required.', 'So, the claim that "something must be pushing it along" is the Aristotelian ghost — motion mistaken for a state that needs maintaining.', 'Now, force is needed only to CHANGE the rolling: to speed up, slow down, or turn the ball.', 'Hence the ideal ball rolls on forever at the same speed; real balls slow only because retarding forces act on them.'], answer: 'no net force needed to keep rolling; the Aristotelian ghost; force only changes the rolling' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.5 — from docs/research/pf-ch04-wip/part-pf406.ts */
/* ================================================================== */

const cL = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fL = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf4LSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4LTxt = (x: number, y: number, s: string, size = 13, color = cL.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fL}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4LLine = (x1: number, y1: number, x2: number, y2: number, color = cL.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4LBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4LCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4LArrow = (x1: number, y1: number, x2: number, y2: number, color = cL.ink, w = 2.5): string =>
  pf4LLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf406: Lesson = {
  id: 'pf-the-chapter-in-one-register',
  number: '4.6',
  title: 'The Chapter in One Register',
  concepts: ['force', "Newton's laws", 'free-body diagram', 'friction', 'inclined plane', 'momentum conservation', 'apparent weight'],
  objectives: [
    'Read the chapter as one machine — stage, ledger, bookkeeping, grip and engine — and name which lesson owns each part',
    'Use the formula wall as a working reference: pick the row that answers a given question and quote its statement exactly',
    'Re-derive the five classics — the train, the elevator scale, the braking stop, the rocket and the pulled crate — from the wall with the chapter\'s pinned numbers',
    'Apply the friction-existence law to stacked configurations and sweep the chapter\'s classic misconceptions',
    'State honestly what this first pass owns and what the next chapter and the deep books will take further',
  ],
  prerequisites: [
    'pf-inertia-and-the-first-law',
    'pf-f-ma-and-action-reaction',
    'pf-the-free-body-ledger',
    'pf-friction-at-first-pass',
    'pf-blocks-planes-and-pulleys',
  ],
  sources: ['cengage-p1-newton-nofriction', 'cengage-p1-newton-friction', 'ncert-class9-force-laws', 'ncert-keph105-laws-motion'],
  blocks: [
    { kind: 'heading', text: 'The Workshop Wall' },
    { kind: 'para', text: 'Five lessons ago this chapter asked a single question — what makes motion change? — and answered it in five installments. Inertia and the First Law (pf-inertia-and-the-first-law) built the stage: rest and uniform motion are equivalent states, and only a change from one to the other needs a cause. F = ma and Action-Reaction (pf-f-ma-and-action-reaction) wrote the ledger: a net force buys acceleration at the rate $a = F/m$, momentum is the deeper currency the law actually speaks, and every push is one half of a pair that acts on two different bodies and so never cancels. The Free-Body Ledger (pf-the-free-body-ledger) taught the bookkeeping: isolate one body, draw every external force on it, resolve along chosen axes, and only then sum. Friction at First Pass (pf-friction-at-first-pass) supplied the grip: a self-adjusting static ceiling $f_s \\le \\mu_s N$ and a steady kinetic ride $f_k = \\mu_k N$, both proportional to the squeeze between the surfaces. And Blocks, Planes and Pulleys (pf-blocks-planes-and-pulleys) assembled the engine — inclines, stacks, pulleys and the minimum-force register — where the whole machine runs at once.' },
    { kind: 'para', text: 'This lesson is the chapter\'s workshop wall: the board on which a craftsperson hangs every tool in plain sight, so that one glance shows what the workshop can do. Nothing new is forged here — no new law, no new force, no new configuration. The register collects. First comes the formula wall, a single table holding every statement the chapter earned. Then the classic five — the block train, the elevator scale, the braking car, the rocket and the pulled crate — each re-worked in full, one classic per lesson, every number the chapter\'s own. Then the sweep: the misconceptions that survive every first pass, named and corrected in one place. Finally the hand-off, which states honestly what this first pass owns and what the deeper books will deepen. One convention rides throughout, as it has all chapter: $g = 10\\ \\text{m/s}^2$, the school register\'s openly stated rounding.' },

    { kind: 'heading', text: 'The Chapter as One Machine' },
    { kind: 'para', text: 'Figure 1 draws the chapter the way this register reads it: five lessons in a chain, each handing its finished tool to the next. The first law defines when force is even needed; the second law prices the change of motion; the free-body diagram turns that price into an honest ledger; friction supplies the most misread entry in the ledger; and the configurations run the whole ledger against the classic drawings of school physics. The arrows matter as much as the boxes. The second law without the first is a formula without a stage; the free-body diagram without the second law is a drawing without arithmetic; friction without the diagram is folklore; and the configurations without all four would be memorised answers instead of solved problems. The chapter was built in installments precisely so that each lesson could spend its predecessors freely — and this register is where the spending is rehearsed.' },
    { kind: 'figure', caption: 'The chapter map: five lessons in a hand-off chain — stage, ledger, bookkeeping, grip, engine — with this register (4.6) collecting all five.', svg: pf4LSvg(900, 360, 'Chapter map: five lesson nodes chained by hand-off arrows — 4.1 Inertia and the First Law, 4.2 F = ma and Action-Reaction, 4.3 The Free-Body Ledger, 4.4 Friction at First Pass, 4.5 Blocks, Planes and Pulleys — and the review register 4.6 below collecting all five', [
      pf4LTxt(450, 26, 'Chapter 4 as one machine: five lessons, five hand-offs', 13, cL.tealInk, 'middle', '700'),
      pf4LBox(25, 50, 150, 100, cL.panel, cL.sep, 10),
      pf4LBox(200, 50, 150, 100, cL.panel2, cL.sep, 10),
      pf4LBox(375, 50, 150, 100, cL.panel, cL.sep, 10),
      pf4LBox(550, 50, 150, 100, cL.panel2, cL.sep, 10),
      pf4LBox(725, 50, 150, 100, cL.panel, cL.sep, 10),
      pf4LTxt(100, 76, '4.1', 12, cL.ink, 'middle', '700'),
      pf4LTxt(100, 96, 'Inertia and', 10.5, cL.ink),
      pf4LTxt(100, 111, 'the First Law', 10.5, cL.ink),
      pf4LTxt(100, 132, 'motion needs no cause', 10, cL.tealInk),
      pf4LTxt(275, 76, '4.2', 12, cL.ink, 'middle', '700'),
      pf4LTxt(275, 96, 'F = ma and', 10.5, cL.ink),
      pf4LTxt(275, 111, 'Action-Reaction', 10.5, cL.ink),
      pf4LTxt(275, 132, 'F = dp/dt = ma', 10, cL.tealInk),
      pf4LTxt(450, 76, '4.3', 12, cL.ink, 'middle', '700'),
      pf4LTxt(450, 96, 'The Free-Body', 10.5, cL.ink),
      pf4LTxt(450, 111, 'Ledger', 10.5, cL.ink),
      pf4LTxt(450, 132, 'isolate, then ΣF = ma', 10, cL.tealInk),
      pf4LTxt(625, 76, '4.4', 12, cL.ink, 'middle', '700'),
      pf4LTxt(625, 96, 'Friction at', 10.5, cL.ink),
      pf4LTxt(625, 111, 'First Pass', 10.5, cL.ink),
      pf4LTxt(625, 132, 'the grip: f ≤ μN', 10, cL.tealInk),
      pf4LTxt(800, 76, '4.5', 12, cL.ink, 'middle', '700'),
      pf4LTxt(800, 96, 'Blocks, Planes', 10.5, cL.ink),
      pf4LTxt(800, 111, 'and Pulleys', 10.5, cL.ink),
      pf4LTxt(800, 132, 'the problem engine', 10, cL.tealInk),
      pf4LArrow(177, 100, 197, 100, cL.ink, 2),
      pf4LArrow(352, 100, 372, 100, cL.ink, 2),
      pf4LArrow(527, 100, 547, 100, cL.ink, 2),
      pf4LArrow(702, 100, 722, 100, cL.ink, 2),
      pf4LLine(800, 150, 800, 212, cL.ink, 2),
      pf4LLine(800, 212, 705, 212, cL.ink, 2),
      pf4LArrow(705, 212, 705, 246, cL.ink, 2),
      pf4LTxt(758, 200, 'hands off', 10, cL.ink),
      pf4LBox(200, 250, 500, 82, cL.teal, cL.tealInk, 12),
      pf4LTxt(450, 282, '4.6 — THE CHAPTER IN ONE REGISTER', 13, cL.white, 'middle', '700'),
      pf4LTxt(450, 304, 'collects all five lessons, re-works the classic five,', 10.5, cL.white),
      pf4LTxt(450, 320, 'sweeps the misconceptions, then hands off to gravitation', 10.5, cL.white),
      pf4LBox(566, 226, 94, 22, cL.panel, cL.sep, 11),
      pf4LTxt(613, 241, 'you are here', 9.5, cL.ink),
    ]) },
    { kind: 'para', text: 'Read the map rightward and you can rebuild the chapter\'s argument from memory. Lesson 4.1 fixed the vocabulary: force as an interaction with the environment, inertia as the resistance to change, the inertial frame as the room where the laws hold. Lesson 4.2 made the interaction quantitative: $p = mv$, then $F = dp/dt$, then the constant-mass special case $F = ma$ that carries almost the whole chapter, with the third law standing guard over every contact. Lesson 4.3 turned the law into a procedure — the five-step method of drawing the system, choosing axes, isolating the body, writing $\\sum F = ma$ per axis, and checking the result against extremes. Lesson 4.4 added the one force the earlier lessons had quietly idealised away, and lesson 4.5 bundled everything into the configurations that examinations actually draw. The node at the foot of the figure is where you now stand.' },
    { kind: 'para', text: 'Why re-work instead of re-read? Because physics is retained in the hands, not in the eyes. A formula re-read feels familiar and dissolves in a week; a formula re-derived from a fresh problem re-forms the connection that made it worth learning. Every section of this register is therefore a doing section: the wall is meant to be consulted mid-problem, the classics are meant to be re-solved before their steps are read, and the sweep is meant to be answered aloud before its corrections are checked. The review node of Figure 1 collects all five lessons precisely so that each can be spent one more time — which is the only honest way to revise a chapter built as one machine.' },

    { kind: 'heading', text: 'The Formula Wall' },
    { kind: 'para', text: 'Every chapter of this book closes its arc by hanging its formulas in one place, and the wall below is chapter 4\'s: fifteen rows, each with a name, a statement in symbols, and the one-line use that made it worth learning. No row appears that a lesson did not earn, and every number in the use column is a pinned register of this chapter — quoted, not invented. The wall is deliberately compact: it is a lookup for the moment of solving, not a substitute for the lessons that built it. Read it once end to end now; afterwards read it the way it is meant to be read — one row at a time, mid-problem, when a question has just named its own need.' },
    { kind: 'table', caption: 'The formula wall: fifteen rows, three clusters — the whole chapter available at a glance.', head: ['Name', 'Statement', 'One-line use'], rows: [
      ['Weight', '$W = mg$', 'The Earth\'s pull on a mass: 5 kg weighs 50 N at g = 10 m/s².'],
      ['Newton\'s second law', '$\\sum F = ma$, per axis $\\sum F_x = ma_x$', 'The master ledger, one axis at a time: 12 N on 2.5 kg buys 4.8 m/s².'],
      ['Linear momentum', '$p = mv$', 'The quantity of motion, a vector: 4 kg at 2.5 m/s carries 10 kg m/s.'],
      ['Impulse', '$J = \\Delta p = \\int F\\,dt$', 'Area under the F-t curve: a 40 N peak over 0.5 s delivers 10 N s.'],
      ['Recoil', '$V = \\dfrac{mv}{M}$', 'Momentum bookkeeping at firing: a 4 kg gun firing 10 g at 400 m/s recoils at 1 m/s.'],
      ['Rocket thrust', '$F = v_{rel}\\,\\dfrac{dm}{dt}$', 'Exhaust 2000 m/s at 5 kg/s gives 10,000 N; falling mass, growing a.'],
      ['Static friction ceiling', '$f_s \\le \\mu_s N$', 'Self-adjusting up to the ceiling; equality only at the verge of slipping.'],
      ['Kinetic friction', '$f_k = \\mu_k N$', 'Steady while sliding: 0.2 on a 170 N contact rides at 34 N.'],
      ['Angle of friction', '$\\tan\\phi = \\mu$', 'μ = 0.5 tilts the contact 26.57° from the normal at the verge.'],
      ['Angle of repose', '$\\theta_r = \\phi$', 'The just-slipping incline: coefficient 0.577 holds to 30°, slides past it.'],
      ['Apparent weight', '$N = m(g \\pm a)$', 'Lift up 1.5 m/s²: 60 kg reads 690 N; lift down 5 m/s²: 40 kg reads 200 N.'],
      ['Atwood machine', '$a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2}$, $T = \\dfrac{2m_1 m_2 g}{m_1 + m_2}$', '6 kg and 4 kg over a pulley: a = 2 m/s², T = 48 N.'],
      ['Smooth incline', '$a = g\\sin\\theta$, $N = mg\\cos\\theta$', '10 kg on a 30° plane: a = 5 m/s², N = 86.6 N.'],
      ['Rough incline', '$a = g(\\sin\\theta - \\mu_k\\cos\\theta)$', '10 kg on 37° with kinetic coefficient 0.25: a = 4 m/s² down the plane.'],
      ['Minimum force to move', '$F_{\\min} = mg\\sin\\phi$ at $\\alpha = \\phi$', '10 kg with μ = 0.5 moves cheapest at 44.72 N pulled at 26.57°.'],
    ] },
    { kind: 'para', text: 'The wall reads best by cluster, and the first cluster is the law\'s own family — rows one through six, from the weight that opens every ledger to the thrust that throws mass away. The weight row leads because $W = mg$ is the one force no free-body diagram can skip; the master row is the component ledger $\\sum F = ma$, one axis at a time; momentum is the deeper quantity the law actually speaks; impulse is the same law integrated over a collision, trading a huge brief force for a tidy change of momentum; and recoil and thrust are conservation of momentum wearing two different costumes — the gun throwing a bullet, the rocket throwing its own exhaust. What unites the cluster is a single sentence: force is the rate at which momentum changes, and every row is that sentence specialised to one situation.' },
    { kind: 'para', text: 'The second cluster is friction\'s — rows seven through ten. The static ceiling is an inequality, and the inequality is the whole lesson: static friction is self-adjusting, exactly balancing whatever it must, up to $\\mu_s N$ and not a newton beyond. Kinetic friction drops to its plateau and stays there, indifferent to speed. The last two rows are the same physics seen twice: the angle of friction $\\tan\\phi = \\mu$ measures how far the total contact force tilts away from the normal at the verge of slipping, and the angle of repose is that same angle re-dressed as an incline — a block that holds to 30° and slides past it is quietly reporting $\\mu_s = \\tan 30^\\circ = 0.577$ without a single instrument.' },
    { kind: 'para', text: 'The third cluster is the engine\'s — rows eleven through fifteen. Apparent weight prices the lift register: the scale reads $m(g \\pm a)$, heavy while the acceleration points up and light while it points down, all the way to zero in free fall. The Atwood row is the two-body version of the same arithmetic, done over a pulley. The incline rows tilt gravity into components — smooth first, then trimmed by kinetic friction — and the minimum-force row closes the wall\'s one loop: the cheapest angle at which to drag a block turns out to be the angle of friction itself, $\\alpha = \\phi$, which is row nine returning to be useful.' },
    { kind: 'para', text: 'One caution belongs on the wall itself: it is a lookup, not a shortcut. Every row was earned inside a free-body ledger, and the honest sequence is always diagram first, axes second, row third — the wall reminds you which law applies after the diagram has told you what forces exist. Run the other way round, the wall becomes a slot machine: a student who matches keywords to formulas will apply $N = mg$ to an incline (wrong — the incline reads $N = mg\\cos\\theta$), or quote $f_k = \\mu_k N$ for a body at rest (wrong — rest is the static ceiling\'s territory). The wall answers which law, never how much; the how much always comes from the ledger.' },

    { kind: 'para', text: 'The wall also has an examination use worth naming: on a marked script, the statement column is the credit-bearing line. When a question asks which law decides a situation, the answer that earns the mark is the row\'s statement — static friction is self-adjusting up to the ceiling $\\mu_s N$ — not a paraphrase that drops the inequality, and not a number remembered from an example. The statements are short by design: each is sized to be written from memory in a single line, and the one-line use beside it exists to remind you of the situation the statement was born in. Memorise the statements, understand the uses, and the wall pays its rent in marks.' },

    { kind: 'heading', text: 'The Classic Five, Re-Worked' },
    { kind: 'para', text: 'Each lesson of this chapter earned one classic problem — the single drawing that carries that lesson\'s idea. Collected here, the five classics are also a diagnostic: each fails in a specific, nameable way if its lesson was not truly learned. The train fails without the third law\'s bookkeeping, the lift without a computed normal reaction, the braking stop without friction\'s arithmetic, the rocket without a mass that changes, the crate without a force that arrives at an angle. All five are re-worked below at full speed, quoting the wall\'s rows as they are spent, with every number a pinned register of the chapter.' },
    { kind: 'para', text: 'The first classic belongs to the second law and its third-law twin: push a train of blocks and feel the chain pass the push along. Three blocks — 2 kg, 3 kg and 5 kg — rest in a row on a smooth floor, and a 40 N horizontal force shoves the first. The examiner\'s question is never just the acceleration; it is what each interface carries, because that is where "equal and opposite" stops being a slogan and becomes a pair of numbers.' },
    { kind: 'example', title: 'Classic 1: the three-block train (the chain register)', steps: [
      'Split the system: all three blocks share one motion, so treat the whole 10 kg train first.',
      'Take the whole-train ledger: $a = 40/10 = 4$ m/s², shared by every block.',
      'Now cut behind the first interface: the rear 8 kg pair is driven only by the contact force, so $N_{12} = 8 \\times 4 = 32$ N.',
      'Cut again behind the second: the last 5 kg block needs $N_{23} = 5 \\times 4 = 20$ N.',
      'Check on the first block: net $40 - 32 = 8$ N on 2 kg, which is 4 m/s² again — the ledger closes.',
    ], answer: 'a = 4 m/s²; the interfaces carry 32 N and 20 N' },
    { kind: 'para', text: 'Notice how the push thins as it travels down the train: 40 N enters the first block, 32 N cross the first interface, 20 N the second. Each interface carries only what the blocks behind it still need — 8 kg at 4 m/s² behind the first cut, 5 kg at 4 m/s² behind the second. And each crossing force is a third-law pair: block 1 pushes block 2 forward with 32 N while block 2 pushes block 1 back with 32 N, the two forces living on different bodies, which is exactly why the train neither tears itself apart nor cancels to a standstill. This is lesson 4.2\'s pair law doing lesson 4.3\'s bookkeeping, and it is why "cut the system where you want the answer" is the train register\'s one-line method.' },
    { kind: 'para', text: 'The second classic is the elevator scale — the apparent-weight register. A 60 kg passenger stands on a bathroom scale in a lift that accelerates upward at 1.5 m/s². The scale does not read the passenger\'s weight; it reads the push the scale must supply, and that push is whatever the vertical ledger demands — which makes the classic a lesson about computing the normal reaction, never assuming it.' },
    { kind: 'example', title: 'Classic 2: the elevator scale (the apparent-weight register)', steps: [
      'Split the passenger from the lift: on the passenger act the scale\'s push N upward and the $600$ N weight downward.',
      'Take the vertical ledger with the acceleration pointing up: $N - 600 = 60 \\times 1.5 = 90$ N.',
      'So, $N = 690$ N — the scale reads 690 N, heavier than the 600 N it would read at rest.',
      'Check the mirror register: accelerating down at 5 m/s², a 40 kg child would read $40 \\times (10 - 5) = 200$ N — half her weight.',
    ], answer: 'the scale reads 690 N' },
    { kind: 'para', text: 'The mirror registers complete the ladder. Accelerating downward at 5 m/s² the 40 kg child reads exactly half her weight; in free fall, where the acceleration equals g, the scale would read zero while gravity pulled at her in full — weightlessness is the absence of a floor-push, not the absence of gravity. Up-register heavy, down-register light, free-fall zero: the whole ladder is one formula, $N = m(g \\pm a)$, and chapter 5 will pick it up again when it takes this ledger into orbit.' },
    { kind: 'para', text: 'The third classic is the braking stop, where this chapter\'s friction meets chapter 3\'s kinematics. An 800 kg car running at 20 m/s brakes to rest on a level road, the tyres gripping with kinetic coefficient 0.5. Two ledgers are needed — the force ledger for the deceleration, then the motion ledger for the distance — and the classic teaches the handover between them.' },
    { kind: 'example', title: 'Classic 3: the braking stop (the friction-to-kinematics handover)', steps: [
      'Split: on the level road the contact reads $N = mg = 8000$ N.',
      'Take the grip: $f_k = 0.5 \\times 8000 = 4000$ N against the motion, so $a = 4000/800 = 5$ m/s².',
      'Now hand over to the motion ledger: $0 = v^2 - 2ad$ with $v = 20$ m/s.',
      'So, $d = 20^2/(2 \\times 5) = 400/10 = 40$ m.',
      'Check the four-times preview: from 40 m/s the same brakes would need $1600/10 = 160$ m.',
    ], answer: 'a = 5 m/s² against the motion; stopping distance 40 m' },
    { kind: 'para', text: 'The commentary worth keeping is the four-times law hiding in the answer. The stopping distance grows as the square of the speed, so doubling the speed quadruples the distance: the same car from 40 m/s needs 160 m — the ladder runs 20 m/s to 40 m, then 40 m/s to 160 m. The physics behind every speed-limit sign is one line of algebra, $d = v^2/2a$, and this chapter has now earned it twice over — once as pure kinematics in chapter 3, once here as friction\'s gift of a fixed deceleration.' },
    { kind: 'para', text: 'The fourth classic is the rocket ledger, the chapter\'s one variable-mass story. A 1000 kg rocket sits on the pad burning 5 kg of fuel each second and throwing the exhaust downward at 2000 m/s. The thrust row of the wall prices the push; the subtlety is that the mass being pushed keeps falling, so the same thrust buys ever more acceleration — and at liftoff, remarkably, it buys none at all.' },
    { kind: 'example', title: 'Classic 4: the rocket ledger (the variable-mass register)', steps: [
      'Take the thrust row: $F = v_{rel}\\,(dm/dt) = 2000 \\times 5 = 10{,}000$ N, steady while the burn rate holds.',
      'At liftoff the weight is $1000 \\times 10 = 10{,}000$ N, so the net force is zero and $a = 0$ — the rocket hovers at the pad\'s edge.',
      'Now burn down to 800 kg: the weight is 8000 N, the net is 2000 N, so $a = 2000/800 = 2.5$ m/s².',
      'Check the trend: the thrust never changed; the falling mass is what buys the growing acceleration.',
    ], answer: 'thrust 10,000 N; a = 0 at liftoff, rising to 2.5 m/s² at 800 kg' },
    { kind: 'para', text: 'The rocket starts by hovering — thrust exactly balancing weight, net force zero — and ends the burn accelerating at 2.5 m/s² without the thrust having changed by a single newton. The same arithmetic sampled at 900 kg would read about 1.1 m/s²: the ladder from 0 through 1.1 to 2.5 is almost flat at first and then climbs, and the exercise set at the end of this lesson draws exactly that ladder as a graph. The deep treatment — integrating the variable-mass ledger properly — belongs to the mechanics book; what this first pass owns is the trend, and the trend is the point: losing mass is a gift that keeps giving.' },
    { kind: 'para', text: 'The fifth classic is the pulled crate: friction plus a force that arrives at an angle — the workhorse drawing of the friction lesson. A 20 kg crate is dragged along a level floor by a 60 N pull at 30° above the horizontal, with kinetic coefficient 0.2. Everything the chapter taught about splitting forces is in this one scene.' },
    { kind: 'example', title: 'Classic 5: the pulled crate (the angled-force register)', steps: [
      'Split the pull: $60\\cos 30^\\circ \\approx 51.96$ N forward and $60\\sin 30^\\circ = 30$ N upward.',
      'Take the vertical ledger: $N = 200 - 30 = 170$ N — the pull unloads the floor.',
      'Now the grip: $f_k = 0.2 \\times 170 = 34$ N backward.',
      'So, $a = (51.96 - 34)/20 \\approx 0.90$ m/s².',
      'Check: without the upward lift the friction would have been 40 N, not 34 N — the angle pays twice.',
    ], answer: 'N = 170 N, f_k = 34 N, a = 0.90 m/s²' },
    { kind: 'para', text: 'The pull arrives split: about 51.96 N forward to fight friction, 30 N upward to unload the contact so that friction has less to bite on — the floor is asked for only 170 N of the 200 N weight, and the friction that follows is 34 N rather than 40 N. The mirror register from lesson 4.5 makes the same point in reverse: there, a 50 N force at 37° above the horizontal on a 10 kg block gave 1.9 m/s², while the same force pushed at 37° below the horizontal gave just 0.1 m/s², because pushing loads the contact and pulls friction up with it. Pull up, push down: the vertical component of an angled force decides the grip, and the grip decides almost everything else in the problem.' },
    { kind: 'figure', caption: 'The classic five on one strip: train, lift, braking car, rocket and pulled crate — each panel carrying its pinned key number.', svg: pf4LSvg(900, 270, 'Five classic panels side by side: a three-block train pushed by 40 N with a = 4 m/s²; a 60 kg lift scale accelerating up at 1.5 m/s² and reading 690 N; an 800 kg car braking from 20 m/s with 4000 N of friction stopping in 40 m; a 1000 kg rocket with 10,000 N of thrust going from a = 0 to 2.5 m/s²; a 20 kg crate pulled by 60 N at 30 degrees accelerating at 0.90 m/s²', [
      pf4LTxt(450, 24, 'The classic five on one strip: one key number per panel', 13, cL.tealInk, 'middle', '700'),
      pf4LBox(18, 40, 164, 210, cL.paper, cL.sep, 8),
      pf4LBox(194, 40, 164, 210, cL.paper, cL.sep, 8),
      pf4LBox(370, 40, 164, 210, cL.paper, cL.sep, 8),
      pf4LBox(546, 40, 164, 210, cL.paper, cL.sep, 8),
      pf4LBox(722, 40, 164, 210, cL.paper, cL.sep, 8),
      pf4LTxt(100, 62, 'The train', 11, cL.ink, 'middle', '700'),
      pf4LTxt(276, 62, 'The lift', 11, cL.ink, 'middle', '700'),
      pf4LTxt(452, 62, 'The braking car', 11, cL.ink, 'middle', '700'),
      pf4LTxt(628, 62, 'The rocket', 11, cL.ink, 'middle', '700'),
      pf4LTxt(804, 62, 'The crate', 11, cL.ink, 'middle', '700'),
      pf4LBox(40, 96, 34, 32, cL.panel, cL.sep, 4),
      pf4LBox(84, 96, 34, 32, cL.panel2, cL.sep, 4),
      pf4LBox(128, 96, 34, 32, cL.panel, cL.sep, 4),
      pf4LTxt(57, 117, '2', 11, cL.ink),
      pf4LTxt(101, 117, '3', 11, cL.ink),
      pf4LTxt(145, 117, '5', 11, cL.ink),
      pf4LArrow(22, 112, 37, 112, cL.orange, 2),
      pf4LTxt(58, 158, 'F = 40 N', 10, cL.ink),
      pf4LTxt(100, 196, 'a = 4 m/s²', 12, cL.tealInk, 'middle', '700'),
      pf4LTxt(100, 214, 'chain: 32 N, 20 N', 10, cL.ink),
      pf4LBox(246, 90, 60, 66, cL.panel2, cL.orange, 5),
      pf4LCircle(276, 106, 6, cL.ink),
      pf4LLine(276, 112, 276, 132, cL.ink, 2.5),
      pf4LLine(256, 138, 296, 138, cL.red, 3),
      pf4LTxt(276, 152, '60 kg', 10, cL.ink),
      pf4LArrow(330, 148, 330, 98, cL.teal, 2),
      pf4LTxt(326, 170, '+1.5 m/s²', 10, cL.ink),
      pf4LTxt(276, 196, 'reads 690 N', 12, cL.tealInk, 'middle', '700'),
      pf4LTxt(276, 214, 'N = m(g + a)', 10, cL.ink),
      pf4LBox(398, 100, 76, 26, cL.panel, cL.sep, 5),
      pf4LCircle(414, 132, 7, cL.ink),
      pf4LCircle(458, 132, 7, cL.ink),
      pf4LTxt(436, 91, '20 m/s', 10, cL.ink),
      pf4LArrow(500, 113, 478, 113, cL.red, 2),
      pf4LTxt(504, 102, '4000 N', 10, cL.red),
      pf4LTxt(452, 196, 'a = 5 m/s², 40 m', 12, cL.tealInk, 'middle', '700'),
      pf4LTxt(452, 214, 'from 40 m/s: 160 m', 10, cL.ink),
      pf4LBox(612, 84, 32, 54, cL.panel2, cL.orange, 4),
      `<polygon points="612,84 628,64 644,84" fill="${cL.orange}"/>`,
      pf4LTxt(598, 74, '1000 kg', 10, cL.ink, 'end'),
      pf4LArrow(620, 142, 620, 158, cL.red, 2),
      pf4LArrow(636, 142, 636, 158, cL.red, 2),
      pf4LTxt(628, 178, '2000 m/s, 5 kg/s', 10, cL.ink),
      pf4LTxt(628, 196, 'thrust 10,000 N', 12, cL.tealInk, 'middle', '700'),
      pf4LTxt(628, 214, 'a = 0 → 2.5 m/s²', 10, cL.ink),
      pf4LLine(738, 146, 870, 146, cL.ink, 2.5),
      pf4LBox(762, 112, 52, 34, cL.panel, cL.sep, 3),
      pf4LTxt(788, 133, '20 kg', 10.5, cL.ink),
      pf4LArrow(806, 110, 852, 84, cL.orange, 2.5),
      pf4LTxt(836, 70, '60 N', 10, cL.orange),
      pf4LTxt(862, 100, '30°', 10, cL.ink, 'start'),
      pf4LTxt(804, 196, 'a = 0.90 m/s²', 12, cL.tealInk, 'middle', '700'),
      pf4LTxt(804, 214, 'N = 170 N, f = 34 N', 10, cL.ink),
    ]) },
    { kind: 'para', text: 'Figure 2 hangs the five classics side by side, one key number per panel — the shared 4 m/s², the 690 N reading, the 40 m stop, the hover-to-climb pair, the 0.90 m/s² crawl — and the strip is the chapter\'s fingerprint. Each panel is a complete lesson compressed to its answer: the train\'s chain, the lift\'s computed push, the stop\'s squared speed, the rocket\'s falling mass, the crate\'s split pull. A useful final test of the whole chapter: cover the numbers, re-derive each panel from the formula wall without notes, then check. Any panel that will not re-derive has just named the lesson to re-open — which is the review working, not the review failing.' },

    { kind: 'para', text: 'All five classics, it is worth noticing, ran the same five steps — the method lesson 4.3 fixed and every later lesson reused. Draw the system and its boundaries; choose axes that fit the motion, horizontal and vertical for the train, the lift and the crate; isolate each body and draw only the external forces that act ON it; write $\\sum F = ma$ along each axis; then check the result against an extreme or a mirror register. The train checked itself on its own first block, the lift against the down-register, the stop against the four-times law, the rocket against its own trend, the crate against its unlifted friction. A configuration you have never seen is not a new problem: it is the five steps wearing new clothes.' },

    { kind: 'heading', text: 'The Friction-Existence Law, Revisited' },
    { kind: 'para', text: 'One idea in this chapter deserves a second pass on its own, because it is the subtlest thing the chapter owns and the easiest to lose. Students leave a first pass on friction believing that friction is always present whenever two surfaces touch — that roughness alone summons it. The truth is sharper: contact friction is a response, and it responds only to threatened disagreement. The law was stated amid the configurations of lesson 4.5; the register restates it here, next to both of its cases, because a review is exactly the place where a subtle law should be consolidated rather than re-mentioned.' },
    { kind: 'callout', tone: 'theorem', title: 'The friction-existence law', text: 'Contact friction between two bodies exists exactly when their accelerations would otherwise differ. Two blocks stacked on a smooth 37° incline both ride at $g\\sin 37^\\circ = 6$ m/s² with or without friction — their accelerations match, so the contact between them carries zero friction. But the same pair on a smooth floor, pushed with 24 N on the lower block, moves at $a = 24/6 = 4$ m/s², and the top 2 kg block can only accelerate if friction drags it: $f = 2 \\times 4 = 8$ N forward, needing $\\mu_s \\ge 8/20 = 0.4$. Same pair, two fates — the test is always "would they accelerate differently if the contact were smooth?"' },
    { kind: 'para', text: 'Run the law as a two-step test and it never fails. Step one: imagine the contact perfectly smooth and ask whether the two bodies would then accelerate differently. Step two: if the answer is no, the friction is zero, however rough the surfaces look — nothing needs resisting; if the answer is yes, friction exists exactly as large as it must be to heal the disagreement, up to the static ceiling, past which the surfaces slide. The stacked pair on the smooth 37° incline passes the test to zero, because both blocks would ride at 6 m/s² anyway. The same pair pushed across the floor fails the test, because the top block would be left standing while the bottom ran away — so 8 N must drag it along. Roughness never decides existence; disagreement does — and the friction always points against the disagreement, not necessarily against the motion.' },

    { kind: 'para', text: 'A third case from lesson 4.4 shows the law working at its ceiling. A block rides a truck that accelerates forward at 3 m/s²: with a smooth contact the block would keep its velocity while the truck ran ahead, so the accelerations disagree and static friction must exist — forward on the block, $3m$ of it for a block of mass $m$, dragging the block along. The ceiling for $\\mu_s = 0.4$ sits at $4m$; at 3 m/s² the drag fits under the ceiling and the block rides along, but past 4 m/s² the disagreement outgrows what the contact can heal and the block slides backward relative to the truck. Existence, size and failure — all three of friction\'s decisions come from the same one-line test.' },

    { kind: 'heading', text: 'The Misconception Sweep' },
    { kind: 'para', text: 'Every first pass leaves deposits: beliefs that arrived before the physics and quietly survived it. A review that does not name them leaves them armed for the examination. The sweep below collects the chapter\'s six classic misconceptions — plus one rocket-shaped bonus — each stated as the believer states it, then corrected in one line, with the lesson that earned the correction named at the end. Read the belief, pause, and try to state the correction yourself before reading on; the pause is where the review does its work.' },
    { kind: 'list', items: [
      '"Motion needs a force." It does not — a CHANGE of motion does. The first law puts rest and uniform motion on the same zero-net-force shelf: a car cruising at a steady speed carries a net force of zero, its engine exactly balancing drag and friction. Force is the cause of acceleration, never of velocity. (Lesson 4.1.)',
      '"Action and reaction cancel each other." They never do, because they act on different bodies. The gun pushes the bullet forward; the bullet pushes the gun backward. Inside any single free-body diagram only one member of a pair ever appears — which is why a pair can never cancel itself. (Lesson 4.2.)',
      '"Friction always opposes motion." It opposes RELATIVE motion — the sliding or the slipping that would otherwise happen — and it can therefore point forward, as it does under your shoe when you walk and under the block riding an accelerating truck. Delete the word "relative" and the whole friction chapter goes wrong. (Lesson 4.4.)',
      '"Heavier objects fall faster." Chapter 3\'s register, re-anchored here: free fall hands every body the same $g = 10$ m/s² because the very thing that grows with mass — the weight — has more inertia to move; the mass cancels in $a = mg/m = g$. A heavy and a light body dropped together fall together. (Chapter 3, anchored by lesson 4.1.)',
      '"The normal reaction always equals the weight." It is computed, never assumed. On a 37° incline a 10 kg block reads 80 N, not 100 N; in the accelerating lift the 60 kg passenger reads 690 N; under the pulled crate the floor supplies 170 N to a 200 N weight. The surface pushes with exactly what the ledger demands — no more, no less. (Lesson 4.3.)',
      '"A rolling ball needs a push to keep rolling." On the ideal level surface it needs nothing: constant velocity is an equilibrium state — the first law wearing wheels. Force is needed only to CHANGE the rolling: to speed it up, slow it down, or bend its path. (Lesson 4.5.)',
      '"A rocket pushes against the air." It pushes against its own exhaust: the 2000 m/s downward stream buys 10,000 N of upward thrust by the third law, in air or in vacuum — which is why rockets work in space, where there is nothing to push against. (Lesson 4.2.)',
    ] },
    { kind: 'para', text: 'The sweep is a self-test, not a reading list. Cover each correction, recite it aloud, then check; any item whose correction will not come is a precise diagnosis, naming both the misconception and the lesson that retires it. The first two items and the seventh point back to lessons 4.1 and 4.2, the third to 4.4, the fourth to chapter 3\'s fall register, the fifth to 4.3, the sixth to 4.5 — the sweep, like the formula wall, is secretly another map of the chapter.' },

    { kind: 'para', text: 'One more deposit deserves a named burial because it straddles this chapter and the next: the belief that mass and weight are the same thing. They are not, and the wall\'s first row is the whole distinction. Mass is inertia, measured in kilograms, the same on the Earth, on the Moon and in deep space; weight is a force, $W = mg$, measured in newtons, changing the moment g changes. The 60 kg passenger of the classic five has one mass everywhere and would read 690 N only in that particular accelerating lift on this particular Earth. Chapter 5 is built on exactly this distinction — hold it now and the next chapter starts already won.' },

    { kind: 'heading', text: 'Where the Chapter Hands Off' },
    { kind: 'para', text: 'With this register, the school first-pass on force is complete. The chapter opened by asking what changes motion and closes with a machine that answers the question in five registers — a stage, a ledger, a bookkeeping craft, a grip and an engine — plus the wall that compresses them and the sweep that cleans them. The next chapter, Gravitation at First Pass (gravitation-first-pass, chapter 5 of this book\'s spine), turns the same ledger on the sky. The weight row of the wall, $W = mg$, will become a special case of one universal pull; the apparent-weight ladder becomes the weightlessness of orbit; and g itself will stop being a stated convention and become a quantity that depends on where you stand. Nothing new must be learned to begin that chapter — the ledger, the diagram and the grip all travel unchanged.' },
    { kind: 'para', text: 'Beyond the school register, the deep books wait, and this book\'s positioning contract is quoted honestly: foundation physics owns the school first pass, previews the deeper arcs, and never pre-derives them. The mechanics book owns exactly the doors this chapter opened and deliberately left ajar — the constraint relations that would generalise lesson 4.5\'s pulley ropes, the spring forces that would join the common-force census of 4.3, and the variable-mass rocket of 4.2 integrated properly instead of sampled at 1000 kg and 800 kg. That is the honest shape of a first pass: complete at its own depth, open at the edges, and generous with its hand-offs. The force register is closed; the sky opens next.' },

    { kind: 'terms', items: [
      { term: 'inertia', def: 'A body\'s inability to change its own state of rest or uniform motion; measured by mass, with heavier bodies carrying greater inertia. The first law\'s core.' },
      { term: 'inertial frame', def: 'A frame in which the first law holds; any frame moving at constant velocity relative to an inertial frame is inertial too, and the Earth is a good working approximation.' },
      { term: 'impulsive force', def: 'A force of large magnitude acting for a tiny time, whose whole effect is booked by its impulse $J = \\Delta p$ — collisions are its home ground.' },
      { term: 'free-body diagram', def: 'The ledger of every external force drawn on one isolated body, resolved along chosen axes and fed to $\\sum F = ma$ one axis at a time.' },
      { term: 'angle of repose', def: 'The incline angle at which a block just begins to slide; it equals the angle of friction because $\\tan\\phi = \\mu_s$ — the same physics seen twice.' },
      { term: 'apparent weight', def: 'What a scale actually reads: the normal reaction $N = m(g \\pm a)$, heavy in an upward-accelerating lift, light in a downward one, zero in free fall.' },
      { term: 'coefficient of friction', def: 'The ratio $\\mu = f/N$ that prices the grip: static $\\mu_s$ ceilings the contact at rest, kinetic $\\mu_k$ rides it steadily while sliding.' },
      { term: 'Atwood machine', def: 'Two masses over a frictionless pulley, giving $a = (m_1 - m_2)g/(m_1 + m_2)$ and $T = 2m_1 m_2 g/(m_1 + m_2)$ — the two-body twin of the lift register.' },
    ] },

    { kind: 'quiz', items: [
      { q: 'A crate slides at constant velocity across a perfectly frictionless horizontal floor. The net force on the crate is:', options: ['a small forward force, just enough to keep it sliding', 'a backward force, because a sliding body always meets friction', 'a forward force that grows with the speed', 'exactly zero — constant velocity is as much an equilibrium state as rest'], answer: 3, explain: 'The first law puts rest and uniform motion on the same shelf: neither needs a net force to persist, and on a frictionless floor nothing opposes the crate, so the net force is exactly zero. Only a CHANGE of motion — an acceleration — would demand a force.' },
      { q: 'An 800 kg car running at 20 m/s brakes to rest on a level road, the tyres gripping with kinetic coefficient 0.5 (g = 10 m/s²). The stopping distance is:', options: ['20 m', '80 m', '40 m', '160 m'], answer: 2, explain: 'The grip gives a friction of 4000 N and so a deceleration of 5 m/s²; then d = v²/(2a) = 400/10 = 40 m. The 160 m option is the four-times law talking — that is the stop from 40 m/s, twice the speed, four times the distance.' },
      { q: 'A 60 kg passenger stands on a scale in a lift accelerating upward at 1.5 m/s² (g = 10 m/s²). The scale reads:', options: ['600 N', '690 N', '510 N', '750 N'], answer: 1, explain: 'The vertical ledger reads N − 600 = 60 × 1.5, so N = 690 N. The 600 N option is the no-acceleration reading, 510 N is the downward-register mirror at 1.5 m/s² down, and 750 N is what 2.5 m/s² upward would buy.' },
      { q: 'Two blocks stacked together slide down a smooth 37° incline. The contact friction between the two blocks is:', options: ['zero — each block would accelerate at g sin 37° even without friction, so their accelerations match', 'kinetic, because the pair is sliding down the plane', 'static at its ceiling value', 'equal to the weight of the upper block'], answer: 0, explain: 'The friction-existence law: contact friction exists exactly when the accelerations would otherwise differ. On the smooth 37° plane both blocks ride at g sin 37° = 6 m/s² with or without friction, so there is nothing to resist and the contact between them is frictionless.' },
      { q: 'A 1000 kg rocket lifts off, burning 5 kg of fuel per second and ejecting it at 2000 m/s (g = 10 m/s²). Its acceleration at the instant of liftoff is:', options: ['2.5 m/s²', '10 m/s²', '5 m/s²', 'zero — the 10,000 N thrust exactly balances the 10,000 N weight'], answer: 3, explain: 'The thrust is 2000 × 5 = 10,000 N while the weight is 1000 × 10 = 10,000 N; the net force is zero, so the rocket hovers with a = 0 at liftoff. Only after burning down to 800 kg does the ledger give (10,000 − 8,000)/800 = 2.5 m/s².' },
    ] },

    { kind: 'exercises', title: 'Practice — the whole chapter in one register', sets: [
      { level: 'L1', questions: [
        { q: 'A 4 kg gun fires a 10 g bullet at 400 m/s. Which row of the formula wall owns this question, and what answer does it give?', solution: [
          'Find the row: the recoil row, $V = mv/M$ — conservation of momentum at the instant of firing (lesson 4.2).',
          'Substitute: $V = (0.01 \\times 400)/4 = 1$ m/s, directed backward.',
          'Check: the bullet\'s momentum $0.01 \\times 400 = 4$ kg m/s forward is cancelled by the gun\'s 4 kg m/s backward.',
        ], answer: 'the recoil row; V = 1 m/s backward' },
        { q: 'Express the newton in base units, and show that the impulse unit N s is the same as the momentum unit kg m/s.', solution: [
          'Take the second law\'s unit choice: $1\\ \\text{N} = 1\\ \\text{kg m/s}^2$, so that $F = ma$ needs no constant.',
          'Now multiply by a second: $\\text{N s} = \\text{kg m/s}^2 \\times \\text{s} = \\text{kg m/s}$.',
          'Hence impulse and momentum share a unit — the impulse-momentum theorem wearing units instead of symbols.',
        ], answer: '1 N = 1 kg m/s²; 1 N s = 1 kg m/s' },
      ] },
      { level: 'L2', questions: [
        { q: 'Three blocks of 2 kg, 3 kg and 5 kg rest in a row on a smooth horizontal floor. A 40 N horizontal force pushes the first block. Find the acceleration and both contact forces.', solution: [
          'Split the system: all three blocks share one motion, so treat the whole 10 kg train first.',
          'Take the whole-train ledger: $a = 40/10 = 4$ m/s².',
          'Now, cut behind the first interface: the rear 8 kg pair is driven only by the contact force, so $N_{12} = 8 \\times 4 = 32$ N.',
          'Cut again: the last 5 kg block needs $N_{23} = 5 \\times 4 = 20$ N.',
          'Check on the first block: $40 - 32 = 8$ N on 2 kg, which is 4 m/s² again — the ledger closes.',
        ], answer: 'a = 4 m/s²; N₁₂ = 32 N, N₂₃ = 20 N', figures: [{ caption: 'The train ledger: 40 N enters, 32 N and 20 N cross the interfaces as third-law pairs, and every block rides at 4 m/s².', svg: pf4LSvg(420, 240, 'Free-body chain of the three-block train: a 40 N arrow pushes the first block, third-law pairs of 32 N and 20 N act at the two interfaces, and all three blocks share a = 4 m/s²', [
          pf4LTxt(210, 22, 'The chain ledger: 40 N in, 32 N and 20 N across', 12, cL.tealInk, 'middle', '700'),
          pf4LLine(28, 184, 388, 184, cL.ink, 2.5),
          pf4LBox(84, 140, 64, 44, cL.panel, cL.sep, 5),
          pf4LBox(176, 140, 64, 44, cL.panel2, cL.sep, 5),
          pf4LBox(268, 140, 64, 44, cL.panel, cL.sep, 5),
          pf4LTxt(116, 167, '2 kg', 11, cL.ink),
          pf4LTxt(208, 167, '3 kg', 11, cL.ink),
          pf4LTxt(300, 167, '5 kg', 11, cL.ink),
          pf4LArrow(34, 162, 80, 162, cL.orange, 2.5),
          pf4LTxt(22, 146, 'F = 40 N', 10, cL.orange, 'start'),
          pf4LTxt(162, 124, '32 N', 10.5, cL.ink),
          pf4LArrow(152, 152, 178, 152, cL.red, 2),
          pf4LArrow(174, 174, 146, 174, cL.tealInk, 2),
          pf4LTxt(254, 124, '20 N', 10.5, cL.ink),
          pf4LArrow(244, 152, 270, 152, cL.red, 2),
          pf4LArrow(266, 174, 238, 174, cL.tealInk, 2),
          pf4LTxt(210, 212, 'a = 4 m/s² shared by all three', 10.5, cL.tealInk),
        ]) }] },
        { q: 'A 60 kg passenger stands on a bathroom scale in a lift accelerating upward at 1.5 m/s². What does the scale read, and why does it not read 600 N?', solution: [
          'Isolate the passenger: the scale pushes up with N; the Earth pulls down with $mg = 600$ N.',
          'Take the vertical ledger: $N - 600 = 60 \\times 1.5 = 90$ N.',
          'So, $N = 690$ N — the scale reads 690 N.',
          'Check: 600 N is the rest reading; the upward acceleration adds exactly $ma = 90$ N to the push.',
        ], answer: '690 N' },
      ] },
      { level: 'L3', questions: [
        { q: 'An 800 kg car running at 20 m/s brakes to rest on a level road; the tyres grip with $\\mu_k = 0.5$. Find the deceleration and the stopping distance.', solution: [
          'Split: on the level road the contact reads $N = mg = 8000$ N.',
          'Take the grip: $f_k = 0.5 \\times 8000 = 4000$ N, so $a = 4000/800 = 5$ m/s² against the motion.',
          'Now hand over to the motion ledger: $0 = v^2 - 2ad$ with $v = 20$ m/s.',
          'So, $d = 20^2/(2 \\times 5) = 400/10 = 40$ m.',
          'Check: from 40 m/s the same stop would take $1600/10 = 160$ m — the four-times law.',
        ], answer: 'a = 5 m/s²; stopping distance 40 m' },
        { q: 'A 20 kg crate is pulled along a level floor by a 60 N force at 30° above the horizontal; $\\mu_k = 0.2$. Find the normal reaction, the friction and the acceleration.', solution: [
          'Split the pull: $60\\cos 30^\\circ \\approx 51.96$ N forward and $60\\sin 30^\\circ = 30$ N upward.',
          'Take the vertical ledger: $N = 200 - 30 = 170$ N.',
          'Now the grip: $f_k = 0.2 \\times 170 = 34$ N backward.',
          'So, $a = (51.96 - 34)/20 \\approx 0.90$ m/s².',
          'Check: the upward lift removed 30 N of load, so friction fell from a possible 40 N to 34 N.',
        ], answer: 'N = 170 N, f_k = 34 N, a = 0.90 m/s²' },
      ] },
      { level: 'L4', questions: [
        { q: 'A 1000 kg rocket burns 5 kg of fuel per second, ejecting the exhaust at 2000 m/s. Find the thrust, the acceleration at liftoff, and the acceleration once the mass has fallen to 800 kg.', solution: [
          'Take the thrust row: $F = v_{rel}\\,(dm/dt) = 2000 \\times 5 = 10{,}000$ N, steady while the burn rate holds.',
          'At liftoff the weight is $1000 \\times 10 = 10{,}000$ N, so the net force is zero and $a = 0$ — the rocket hovers.',
          'Now at 800 kg: the net is $10{,}000 - 8000 = 2000$ N, so $a = 2000/800 = 2.5$ m/s².',
          'So, the same thrust buys ever more acceleration as the mass falls — at 900 kg the ledger would read about 1.1 m/s².',
          'Check the trend on the graph: the curve leaves zero slowly and then climbs, because the mass loss compounds.',
        ], answer: 'thrust 10,000 N; a = 0 at liftoff, 2.5 m/s² at 800 kg', figures: [{ caption: 'The rocket ladder: thrust fixed at 10,000 N while the mass burns from 1000 kg to 800 kg — acceleration climbs from 0 through about 1.1 m/s² to 2.5 m/s².', svg: pf4LSvg(420, 264, 'Graph of acceleration against rocket mass: the curve rises from zero at 1000 kg through about 1.1 m/s² at 900 kg to 2.5 m/s² at 800 kg, with the two endpoints circled', [
          pf4LTxt(210, 20, 'Same thrust, falling mass: a climbs', 12, cL.tealInk, 'middle', '700'),
          pf4LLine(60, 34, 60, 200, cL.ink, 2),
          pf4LLine(60, 200, 375, 200, cL.ink, 2),
          pf4LLine(60, 200, 60, 206, cL.ink, 1.5),
          pf4LLine(210, 200, 210, 206, cL.ink, 1.5),
          pf4LLine(360, 200, 360, 206, cL.ink, 1.5),
          pf4LTxt(60, 220, '1000', 10, cL.ink),
          pf4LTxt(210, 220, '900', 10, cL.ink),
          pf4LTxt(360, 220, '800', 10, cL.ink),
          pf4LLine(54, 40, 60, 40, cL.ink, 1.5),
          pf4LTxt(48, 44, '2.5', 10, cL.ink, 'end'),
          pf4LTxt(48, 204, '0', 10, cL.ink, 'end'),
          pf4LTxt(68, 48, 'a (m/s²)', 10, cL.ink, 'start'),
          pf4LLine(60, 200, 90, 186.9, cL.tealInk, 2.5),
          pf4LLine(90, 186.9, 120, 173.3, cL.tealInk, 2.5),
          pf4LLine(120, 173.3, 150, 159.2, cL.tealInk, 2.5),
          pf4LLine(150, 159.2, 180, 144.3, cL.tealInk, 2.5),
          pf4LLine(180, 144.3, 210, 128.9, cL.tealInk, 2.5),
          pf4LLine(210, 128.9, 240, 112.7, cL.tealInk, 2.5),
          pf4LLine(240, 112.7, 270, 95.8, cL.tealInk, 2.5),
          pf4LLine(270, 95.8, 300, 78.1, cL.tealInk, 2.5),
          pf4LLine(300, 78.1, 330, 59.5, cL.tealInk, 2.5),
          pf4LLine(330, 59.5, 360, 40, cL.tealInk, 2.5),
          pf4LLine(210, 129, 210, 200, cL.ink, 1.2, '4 3'),
          pf4LCircle(60, 200, 4, cL.red),
          pf4LCircle(210, 128.9, 3.5, cL.orange),
          pf4LCircle(360, 40, 4, cL.red),
          pf4LTxt(222, 141, '900 kg: a ≈ 1.1 m/s²', 10, cL.ink, 'start'),
          pf4LTxt(66, 236, '1000 kg: a = 0 (hover)', 10, cL.ink, 'start'),
          pf4LTxt(368, 236, '800 kg: a = 2.5', 10, cL.ink, 'end'),
          pf4LTxt(210, 254, 'rocket mass (kg), falling →', 10, cL.tealInk),
        ]) }] },
        { q: 'A 40 kg child stands on a scale in a lift that accelerates downward at 5 m/s² — exactly half of g. What does the scale read, and what would it read in free fall?', solution: [
          'Take the apparent-weight row: $N = m(g - a) = 40 \\times (10 - 5) = 200$ N — half her weight.',
          'In free fall $a = g$, so $N = 0$: the scale reads zero even though gravity still pulls at her in full.',
          'Check: the floor is spending its push accelerating downward, so only 200 N of push remains to hold her up.',
        ], answer: '200 N; zero in free fall' },
      ] },
      { level: 'L5', questions: [
        { q: 'A 10 kg block slides down a rough 37° incline with $\\mu_k = 0.25$. Find its acceleration and the normal reaction. (Register: $\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$; $g = 10$ m/s².)', solution: [
          'Split gravity along the plane: $mg\\sin 37^\\circ = 100 \\times 0.6 = 60$ N down the slope.',
          'Take the contact: $N = mg\\cos 37^\\circ = 80$ N, so $f_k = 0.25 \\times 80 = 20$ N up the slope.',
          'So, $a = (60 - 20)/10 = 4$ m/s² down the plane.',
          'Check: a smooth 37° would give $g\\sin 37^\\circ = 6$ m/s²; friction trims it to 4.',
        ], answer: 'a = 4 m/s² down the incline; N = 80 N' },
        { q: 'An Atwood machine hangs a 6 kg and a 4 kg mass over a frictionless pulley. Find the acceleration and the string tension.', solution: [
          'Split into two ledgers: the 6 kg gives $6g - T = 6a$; the 4 kg gives $T - 4g = 4a$.',
          'Add the equations: $2g = 10a$, so $a = 2$ m/s².',
          'Now back-substitute: $T = 4(g + a) = 4 \\times 12 = 48$ N.',
          'Check against the wall\'s Atwood row: $a = (6-4) \\times 10/10 = 2$ m/s² and $T = 2 \\times 6 \\times 4 \\times 10/10 = 48$ N.',
        ], answer: 'a = 2 m/s²; T = 48 N' },
      ] },
      { level: 'L6', questions: [
        { q: 'A 2 kg block sits on a 4 kg block on a smooth floor. A 24 N horizontal force on the LOWER block moves the pair at 4 m/s², the top block dragged forward by 8 N of friction. Predict the friction at the interface if the same 24 N is applied instead to the TOP block, and justify its existence by the friction-existence law.', solution: [
          'Split: the whole pair is still 6 kg, so $a = 24/6 = 4$ m/s² — the pair again moves together.',
          'Now isolate the lower 4 kg block: friction from the top block is its only horizontal force, so $f = 4 \\times 4 = 16$ N forward.',
          'Check the law: with a smooth contact the top block would surge ahead at $24/2 = 12$ m/s² while the lower stayed put — the accelerations would differ, so friction must exist.',
          'So, the roles flip: 8 N dragged the top block when you pushed the bottom; 16 N drags the bottom when you push the top.',
          'Hence the contact now needs $\\mu_s \\ge 16/20 = 0.8$ to keep the pair together.',
        ], answer: '16 N forward on the lower block; the contact needs a static coefficient of at least 0.8' },
        { q: 'The braking car of the classic five (800 kg, $\\mu_k = 0.5$, deceleration 5 m/s²) stops in 40 m from 20 m/s. Where does it stop from 40 m/s, and why does doubling the speed quadruple the distance?', solution: [
          'Take the motion ledger with the same deceleration: $d = v^2/(2a)$.',
          'Now double the speed: $d = 40^2/(2 \\times 5) = 1600/10 = 160$ m.',
          'So, the ladder reads 40 m then 160 m — four times the distance for twice the speed.',
          'Hence the four-times law: $d$ grows as $v^2$, and doubling $v$ multiplies the distance by $2^2 = 4$.',
        ], answer: '160 m; the distance grows as v², so twice the speed buys four times the distance' },
      ] },
    ] },
  ],
}


export const chapter4: Chapter = {
  number: 4,
  slug: 'force-and-newtons-laws',
  title: 'Force and Newton’s Laws',
  summary:
    'The first pass on the cause of motion: inertia, F = ma and action-reaction; the free-body diagram as the physicist’s ledger; common forces — tension, normal reaction, friction in its static and kinetic dress — solved on inclined planes at school depth.',
  status: 'complete',
  lessons: [lessonPf401, lessonPf402, lessonPf403, lessonPf404, lessonPf405, lessonPf406],
}
