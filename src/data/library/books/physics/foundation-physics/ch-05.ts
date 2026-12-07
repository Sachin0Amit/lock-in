import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 5 "Force and Newton's Laws" (CLOSED COMPLETE
 * by PHYSICS RUN 7, 2026-12-07 — the physics lane's whole-chapter swarm, one
 * lesson per seat, ALL SIX SEATS GREEN ON FIRST LAUNCH — the lane's first
 * fully-clean swarm after the RUN 5 empty-response wall).
 *
 * The six seats fold the 13 plannedLessons titles into an honest 6-lesson
 * spine: 4.1 'Inertia and the First Law' (pf501 — 11/11 + 56/56, folds
 * Inertia and the First Law; the bus/belt 300 N, two-string snap and
 * coin-card registers); 4.2 'F = ma and Action-Reaction' (pf502 — 11/11 +
 * 56/56, folds Common Formulae + Rocket Propulsion: the F = dp/dt
 * derivation, impulse, the recoil register and the thrust ledger); 4.3
 * 'The Free-Body Ledger' (pf503 — 11/11 + 56/56, folds The Free-Body
 * Ledger + Representation of Tension Force in Different Situations: the
 * common-force census, Lami's knot, the elevator ladder); 4.4 'Friction at
 * First Pass' (pf504 — 11/11 + 56/56, folds Friction at First Pass +
 * Analyzing Frictional Force While Walking + Static Friction and Windshield
 * Wipers: the f-F graph, the self-adjusting ladder, angle of repose); 4.5
 * 'Blocks, Planes and Pulleys' (pf505 — 11/11 + 56/56, folds
 * Inclined-Plane Problems + Minimum Force Required to Move a Block +
 * Analysis of Frictional Force Between Two Blocks in Contact + Rolling of
 * an Object Without Net External Force + Pull is Easier Than Push); 4.6
 * 'The Chapter in One Register' (pf506 — 10/10 + 56/56, the chapter
 * review: the 15-row formula wall, the classic five, the misconception
 * sweep).
 *
 * THE PIN REGISTER: docs/research/pf-ch05-wip (pin_check_pf5.py 63/63
 * GREEN before any prose; the six seat harnesses v-pf501..506 all ENGINE +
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
 * at docs/research/pf-ch05-wip/p1-ch6-ref.txt) + Cengage P1 ch.7 'Newton's
 * Laws of Motion (With Friction)' (Drive P1 file 7, id
 * 1k-TqAKidT7NsEsDL4GdOTn31n3TC644P, 57 MB, 71 pp; pages 1-20 extracted in
 * four batches; the bank at p1-ch7-ref.txt) + the NCERT class 9 ch.9
 * 'Force and Laws of Motion' and class 11 ch.5 'Laws of Motion' registers
 * (internet-verified) — logged in SOURCE_LOG.md (physics-pf-ground-ch05).
 */


const cM = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fM = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf5MSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf5MTxt = (x: number, y: number, s: string, size = 13, color = cM.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fM}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf5MLine = (x1: number, y1: number, x2: number, y2: number, color = cM.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf5MBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf5MCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf5MArrow = (x1: number, y1: number, x2: number, y2: number, color = cM.ink, w = 2.5): string =>
  pf5MLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf501: Lesson = {
  id: 'pf-the-universal-law',
  number: '5.1',
  title: 'The Universal Law',
  concepts: ['gravitation', 'universal law of gravitation', 'gravitational constant G', 'inverse-square law', 'superposition', 'gravitational mass', 'gravity versus gravitation'],
  objectives: [
    'State the universal law of gravitation exactly, name every symbol in F = Gm₁m₂/r² with its unit, and explain why the unit of G is forced to be N m²/kg²',
    'Evaluate the gravitational pull between two masses — from a 1 kg laboratory pair to the Earth and Moon — and explain how one tiny constant covers every scale',
    'Apply the inverse-square clause to predict the force when the separation is doubled, tripled or halved, alone or combined with changes of mass',
    'Add gravitational forces by superposition, including perpendicular pulls (30 N + 40 N → 50 N) and signed addition along a line',
    'Distinguish gravitation from gravity and gravitational mass from inertial mass, and state the equivalence that connects the two definitions of mass',
  ],
  prerequisites: ['pf-f-ma-and-action-reaction'],
  sources: ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
  blocks: [
    { kind: 'heading', text: 'The Force That Was Always There' },
    { kind: 'para', text: 'Chapter 4 asked what a force does once it has a body in its grip, and the three laws of motion answered: it accelerates the body along its own line, at a rate fixed by the body’s mass, and every pull one body exerts is returned in equal measure by the other. The lesson on F = ma and Action-Reaction (pf-f-ma-and-action-reaction) closed that ledger — force, mass and acceleration tied into one formula, and every interaction booked as a pair. What chapter 4 never did was name the first force you have ever felt. It held you to your bed this morning, it holds every breath of air against the planet, it holds the planet to the Sun, and it has acted on every gram of you since before you were born. Newton chased this force in 1665, and the chase produced the boldest claim in classical physics: one rule, the same everywhere, for the fall of an apple and the circuit of the Moon.' },
    { kind: 'para', text: 'The chase began with a comparison so simple it sounds like a riddle. An apple, released from a branch, falls straight down; the Moon, released from nothing, never falls in — yet Newton insisted that the Moon is falling too. It falls around the Earth: it has sideways speed enough that, while the Earth’s pull bends its path inward every second, the ground beneath that path curves away just as fast, and the Moon keeps its distance century after century. The apple and the Moon are then one phenomenon — a body and the Earth joined by a single pull — differing only in the sideways speed each happens to carry. That identification was Newton’s bridge, and crossing it converted an old question ("what keeps the Moon up?") into a new one ("how hard does the Earth pull, and how does that pull depend on the bodies and their separation?"). The answer is the subject of this lesson, and it is one sentence long.' },
    { kind: 'para', text: 'A register note before the sentence arrives. Chapter 4 rounded the acceleration of free fall to g = 10 m/s² so that the arithmetic of forces stayed clean; this chapter keeps instead to the real constants, adopted openly and used throughout: G = 6.67 × 10⁻¹¹ N m²/kg² for the universal constant, and g = 9.8 m/s² for the Earth’s surface pull. Notice at the outset what a contrast those two numbers make. The 9.8 of everyday falling is an ordinary size; the constant of universal gravitation is almost unimaginably small — eleven zeroes stand in front of its first significant figure. Gravity is the weakest force in nature by an enormous margin, and the whole design of this lesson is to show how the weakest force nevertheless runs the universe: weak in the laboratory, vast in the sky, and one law across both.' },

    { kind: 'heading', text: 'The Law, Verbatim' },
    { kind: 'para', text: 'Here is the statement in the form an examiner wants reproduced, clause by clause, with nothing softened and nothing added. Read it twice: once for its claim about every pair of masses in the universe, and once for the three separate promises packed inside it — a direction, a mass dependence and a distance dependence. Each promise will get its own paragraph, its own figure or table, and its own trap-door warning. The law repays that patience, because every question ever set on it is one of the three promises asked in isolation, and the statement is short enough to carry whole into an examination hall.' },
    { kind: 'callout', tone: 'theorem', title: 'Newton’s universal law of gravitation — the statement to reproduce exactly', text: 'Every particle of matter in the universe attracts every other particle with a force which acts along the line joining the two particles, whose magnitude is proportional to the product of their masses, and which varies inversely as the square of the distance between them.' },
    { kind: 'equation', latex: 'F = G\\,\\frac{m_1 m_2}{r^2}', note: 'The universal law in symbols: the pull F on either particle, in newtons; the masses m₁ and m₂, in kilograms; the centre-to-centre separation r, in metres; and G = 6.67 × 10⁻¹¹ N m²/kg², the universal gravitational constant. One formula for every pair of masses that exists.' },
    { kind: 'para', text: 'Take the symbols one at a time, because each carries a decision. F is the gravitational force — a vector, measured in newtons, and the law hands it its direction for free: along the line joining the two particles. There is no sideways component to gravity, no sliding pull, no pushing version of it; the force is purely attractive and purely centred, which is why a dropped apple goes straight down and why orbits are curves bent inward rather than paths shoved sideways. The equal partner of this F sits on the other mass: the pull of m₁ on m₂ and the pull of m₂ on m₁ are the same size, along the same line, in opposite senses. Gravity arrives as a built-in action-reaction pair, exactly the pairing the third law of chapter 4 demanded of every interaction — the law of this chapter obeys the laws of that one without being asked.' },
    { kind: 'para', text: 'G is the constant of the law — the number that converts "proportional to" into "equal to", and the same number for a pair of pebbles and a pair of galaxies. Its size is the lesson’s first shock and its running theme: G = 6.67 × 10⁻¹¹ N m²/kg², with the first significant figure standing in the twelfth decimal place. Newton’s law gave the form of the attraction but not this number, and the number waited more than a century for its measurement — the story the callout below tells. The masses m₁ and m₂ enter as a product, never as a sum: double either mass and the force doubles; double both and it quadruples. And r is the centre-to-centre distance — the separation of the two centres, not of the two nearest surfaces — a distinction that matters whenever the bodies are large and close, as the Earth and a standing person are.' },
    { kind: 'para', text: 'The unit of G is not a decoration; it is forced by the law. Solve $F = Gm_1m_2/r^2$ for G and the right-hand side must carry newtons times metres squared over kilograms squared — N m²/kg² — because only that combination makes the kilograms cancel, the metres cancel, and newtons remain. A constant’s unit is therefore a running audit of the formula’s algebra: whenever you write the law in an exam, the units check your memory of it. This habit — reading a formula’s dimensions back as a verification — is one of the working habits this book keeps rewarding, and gravitation is where it earns its keep most often, because the quantities involved span the widest range of sizes in all of school physics, from 10⁻¹¹ to 10²⁴ and beyond.' },
    { kind: 'figure', caption: 'The law’s geometry: two masses m₁ and m₂ at centre-to-centre separation r pull each other with equal, opposite forces of size F = G m₁ m₂ / r² along the one line joining their centres.', svg: pf5MSvg(680, 280, 'Diagram of the universal law of gravitation: two masses m₁ and m₂ with their centres joined by a dashed line of length r, each pulled along that line with equal and opposite forces of size F = G m₁ m₂ / r², shown by opposed arrows and a formula chip.', [
      pf5MTxt(340, 30, 'The law’s geometry', 16, cM.tealInk, 'middle', '700'),
      pf5MTxt(340, 47, 'two masses, one joining line, equal and opposite pulls', 10.5, cM.ink),
      pf5MLine(176, 120, 510, 120, cM.ink, 2, '6 5'),
      pf5MTxt(343, 104, 'r (centre to centre)', 11, cM.tealInk),
      pf5MCircle(150, 120, 26, cM.panel2, cM.orange, 2),
      pf5MTxt(150, 125, 'm₁', 12.5, cM.ink),
      pf5MTxt(150, 165, 'mass m₁', 10, cM.ink),
      pf5MCircle(530, 120, 20, cM.panel, cM.teal, 2),
      pf5MTxt(530, 125, 'm₂', 12, cM.ink),
      pf5MTxt(530, 165, 'mass m₂', 10, cM.ink),
      pf5MArrow(176, 190, 248, 190, cM.red, 2.5),
      pf5MTxt(212, 207, 'pull on m₁', 10, cM.red),
      pf5MArrow(504, 190, 432, 190, cM.teal, 2.5),
      pf5MTxt(468, 207, 'pull on m₂', 10, cM.teal),
      pf5MTxt(340, 207, 'equal and opposite', 10, cM.ink),
      pf5MBox(240, 226, 200, 36, cM.panel, cM.sep),
      pf5MTxt(340, 250, 'F = G m₁ m₂ / r²', 13.5, cM.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 1 draws the whole law in one picture: two masses, the joining line, the separation r measured between centres, and the two pulls as equal, opposite arrows along that line. Keep this geometry in view whenever you compute with the law, because the picture fixes the two decisions a bare formula leaves ambiguous — that r runs from centre to centre, and that the two equal forces act on different bodies. The Earth pulls the Moon with exactly the force the Moon pulls the Earth with; the Earth’s huge mass appears in both computations, once as puller and once as pulled, and the equality survives. The Moon’s smaller mass means that the same force produces in it the larger acceleration — the second law’s doing — which is why the Moon does the orbiting while the Earth mainly stays put.' },
    { kind: 'callout', tone: 'historical', title: 'Cavendish weighs the Earth (1798)', text: 'Newton left the constant of his law unmeasured, and for more than a century it stayed that way: every computation of the law’s size hung on an unknown number. Cavendish closed the gap in 1798 with a torsion balance — two small spheres hung from a thin fibre, two large spheres brought near, and the tiny twist of the fibre, far too small for any hand to feel, converted into the first laboratory measurement of the constant this book registers as G = 6.67 × 10⁻¹¹ N m²/kg². With G in hand, the everyday g and the known radius of the Earth combined to hand over the planet’s own mass: M = gR²/G = 6 × 10²⁴ kg. The feat earned the name "weighing the Earth", and this lesson’s last exercise re-derives the weighing in three lines.' },
    { kind: 'table', caption: 'Reading the law, clause by clause', head: ['Clause', 'What it asserts', 'What it rules out'], rows: [
      ['every particle attracts every other', 'the law is universal — no mass is exempt, none is privileged', 'a pull that acts only on heavy bodies or only at close range'],
      ['along the line joining them', 'the direction comes with the law — a centred, purely attractive pull', 'sideways or sliding components to the force'],
      ['proportional to the product of the masses', 'double either mass and the force doubles', 'the sum of the masses, or their average, appearing in the formula'],
      ['inversely as the square of the distance', 'double the separation and the force falls to a quarter', 'the plain distance, or its cube, setting the falloff'],
    ] },
    { kind: 'para', text: 'The boldest clause is the first one: every particle, every other particle. Newton asserted universality with direct evidence from only the falls he could compute — the apple’s and the Moon’s — and trusted the pattern to run from there to Jupiter and beyond. That trust is what makes the law universal rather than merely terrestrial, and it is also what keeps the law testable: every orbit measured since has returned the same G, from artificial satellites to the double stars. For the school register, universality has one immediate practical meaning — the law never pauses to ask what the masses are made of, whether they are solid or gas, living or inert. If a body has mass, the law applies to it; if it has none, it is not a body.' },

    { kind: 'heading', text: 'How Weak, How Vast' },
    { kind: 'para', text: 'Begin the arithmetic at the smallest honest scale. Two 1 kg masses, centres 1 m apart, pull each other with $F = G \\times 1 \\times 1 / 1^2$ = 6.67 × 10⁻¹¹ N. To size that number, recall that a small apple resting on your palm presses with roughly a newton; the pull between the two kilograms is some ten billion times smaller than that. No sense organ, no kitchen scale, no classroom instrument could ever report it. If gravity depended on laboratory-sized masses alone it would be a curiosity in a textbook and nothing more — the world would still hold together, because the world is not built of laboratory-sized masses.' },
    { kind: 'para', text: 'Scale the masses up and the pull grows, but grudgingly. Two 100 kg crates with centres 2 m apart — a hundredfold jump in each mass — pull each other with 1.67 × 10⁻⁷ N, still a ten-millionth-scale force, still invisible to any feel. The worked example below books the arithmetic; the lesson it teaches is the one the register promised. G is so small that everyday masses cannot make gravity visible, and no arrangement of everyday masses ever will — doubling both crates and halving their separation would still leave the pull too weak to feel. What can make gravity visible is mass on the planetary scale, because the law has no ceiling: no maximum range, no cut-off distance, no size at which it switches off. Gravity hides in the laboratory and rules the sky for the same reason — its strength is set by the masses involved, and only astronomy supplies enough of them.' },
    { kind: 'example', title: 'The two-crates register', steps: [
      'Split: a straight evaluation of the law — masses first, distance second, G on top.',
      'Take the mass product: m₁m₂ = 100 × 100 = 10⁴ kg² — the numerator’s mass part.',
      'Take the distance factor: r² = 2² = 4, the denominator.',
      'So, F = 6.67 × 10⁻¹¹ × 10⁴ / 4 = 6.67 × 10⁻⁷ / 4 ≈ 1.67 × 10⁻⁷ N — far below anything a hand could report.',
      'Check: against the 1 kg pair at 1 m (6.67 × 10⁻¹¹ N), the crates’ pull is 2500 times larger — the mass product grew ten-thousandfold, and the doubled distance clawed back a factor of exactly 4.',
    ], answer: 'F ≈ 1.67 × 10⁻⁷ N — the crates neither notice nor move' },
    { kind: 'para', text: 'Take the sky, then. The Earth has mass 6 × 10²⁴ kg; the Moon has mass 7.4 × 10²² kg; and their centres sit 3.84 × 10⁸ m apart — near enough four hundred thousand kilometres. Run the law on those numbers and the answer is 2.01 × 10²⁰ N: the leash that keeps the Moon in orbit, taut every second of every year. The example below does the computation digit by digit, and the digits deserve watching, because nothing exotic happens in them — the same G, the same product, the same square. The vastness comes entirely from the masses, not from any change in the law; the constant that cannot budge a crate on a bench holds a moon in the sky because a moon is not a crate. That single contrast is the honest summary of the whole section.' },
    { kind: 'example', title: 'The Earth and the Moon, digit by digit', steps: [
      'Split: the law needs three bookings — the mass product, the squared distance, and G on top of both.',
      'Take the mass product: 6 × 10²⁴ × 7.4 × 10²² = 44.4 × 10⁴⁶ ≈ 4.44 × 10⁴⁷ kg².',
      'Multiply in G: 6.67 × 10⁻¹¹ × 4.44 × 10⁴⁷ ≈ 2.96 × 10³⁷ — the numerator, carrying N m².',
      'Take the distance squared: (3.84 × 10⁸)² ≈ 1.47 × 10¹⁷ m².',
      'So, F = 2.96 × 10³⁷ / 1.47 × 10¹⁷ ≈ 2.01 × 10²⁰ N — and this same force acts on each body, along the joining line, in opposite directions.',
      'Check: the ledger is vast because the masses are vast — G did not grow between the bench and the sky; only the product did.',
    ], answer: 'F ≈ 2.01 × 10²⁰ N on each body, equal and opposite' },
    { kind: 'para', text: 'And at the human scale the law’s verdict is the number you have carried since childhood: your own weight. The Earth pulls a 50 kg person with 490 N — booked in one line the register way as W = mg = 50 × 9.8 = 490 N, and computable the long way as F = GMm/R² once the Earth’s mass and radius stand in the formula. That the two routes must agree is not a coincidence but the very content of the next lesson: weight IS gravitation, caught at the Earth’s surface, and the g of the short route is the law’s own acceleration, derived from the law rather than bolted onto it. The table lines up the four registers side by side; read it as one law wearing four costumes of scale, from the imperceptible to the unthinkably large, with nothing in the formula changed between rows.' },
    { kind: 'table', caption: 'One law, four scales', head: ['Pair', 'Pull', 'Verdict at the senses'], rows: [
      ['two 1 kg masses, 1 m apart', '6.67 × 10⁻¹¹ N', 'unfelt — ten billion times weaker than an apple’s weight'],
      ['two 100 kg crates, 2 m apart', '1.67 × 10⁻⁷ N', 'still unfelt — a ten-millionth-scale force'],
      ['Earth on a 50 kg person', '490 N', 'your whole weight, felt every second you stand'],
      ['Earth on the Moon', '2.01 × 10²⁰ N', 'the leash that holds the Moon in orbit'],
    ] },
    { kind: 'para', text: 'One more structural fact separates gravity from every other force you have met, and it explains why the weak force wins at scale. Gravity is only ever attractive: every pair of masses pulls, and no configuration of masses pushes. There is no negative mass to cancel a positive one, no gravity-proof screen to hide behind, no direction in which the pulls subtract by design. Add more mass and the pulls accumulate — always, without exception, without limit. Electricity, by contrast, comes in two signs and cancels itself into near-neutrality in bulk; gravity has no cancelling account at all. That one-sidedness, multiplied by astronomical masses, is how a force ten billion times weaker than an apple’s weight ends up shaping galaxies.' },

    { kind: 'heading', text: 'The Inverse-Square Law' },
    { kind: 'para', text: 'The distance clause deserves its own section because it is the clause most examined and most often misapplied. The force varies inversely as the square of the distance: r² sits in the denominator, and the consequences read off like a ledger. Move the bodies apart and the force falls faster than the distance grows — twice as far means a quarter of the pull, three times as far a ninth. Move them together and the force climbs the same ladder in reverse — halve the separation and the pull quadruples. The registers below are the whole clause in numbers; learn them as a ladder, because examination scaling questions are always one or two rungs of it, taken alone or in combination with a change of mass.' },
    { kind: 'list', items: [
      'Distance doubled — the force falls to F/4: one quarter of what it was.',
      'Distance tripled — the force falls to F/9: one ninth, the ladder’s next rung.',
      'Distance halved — the force rises to 4F: the same ladder climbed downward.',
      'Both masses doubled and the distance doubled — the two effects cancel exactly, and the force is unchanged.',
    ] },
    { kind: 'figure', caption: 'The inverse-square ladder: a source mass M sends its pull across rings at r, 2r and 3r, and the ledger reads the force as F, F/4 and F/9 — triple the distance and the pull falls to one-ninth.', svg: pf5MSvg(680, 340, 'The inverse-square ladder: a source mass M on the left is ringed by three circles at radii r, 2r and 3r, crossed by a horizontal ray with dots at each ring; a ledger panel reads force F at distance r, F over 4 at distance 2r, and F over 9 at distance 3r.', [
      pf5MTxt(340, 28, 'The inverse-square ladder', 16, cM.tealInk, 'middle', '700'),
      pf5MTxt(340, 46, 'the pull falls as the square of the distance', 10.5, cM.ink),
      pf5MCircle(200, 255, 60, 'none', cM.teal, 1.7),
      pf5MCircle(200, 255, 120, 'none', cM.tealInk, 1.7),
      pf5MCircle(200, 255, 180, 'none', cM.mid, 1.7),
      pf5MLine(218, 255, 448, 255, cM.ink, 1.8, '5 4'),
      pf5MCircle(260, 255, 4.5, cM.ink),
      pf5MCircle(320, 255, 4.5, cM.ink),
      pf5MCircle(380, 255, 4.5, cM.ink),
      pf5MCircle(200, 255, 18, cM.orange),
      pf5MTxt(200, 260, 'M', 11.5, cM.white),
      pf5MTxt(230, 238, 'r', 11, cM.tealInk),
      pf5MTxt(290, 238, '2r', 11, cM.tealInk),
      pf5MTxt(350, 238, '3r', 11, cM.tealInk),
      pf5MBox(450, 110, 216, 165, cM.paper, cM.sep),
      pf5MTxt(558, 134, 'the force ledger', 11.5, cM.tealInk, 'middle', '700'),
      pf5MTxt(474, 164, 'at r', 11, cM.ink, 'start'),
      pf5MBox(540, 148, 62, 26, cM.panel, cM.amber, 6),
      pf5MTxt(571, 166, 'F', 12, cM.ink, 'middle', '700'),
      pf5MTxt(474, 200, 'at 2r', 11, cM.ink, 'start'),
      pf5MBox(540, 184, 62, 26, cM.panel, cM.amber, 6),
      pf5MTxt(571, 202, 'F/4', 12, cM.ink, 'middle', '700'),
      pf5MTxt(474, 236, 'at 3r', 11, cM.ink, 'start'),
      pf5MBox(540, 220, 62, 26, cM.panel, cM.amber, 6),
      pf5MTxt(571, 238, 'F/9', 12, cM.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 2 shows the ladder as a picture: one source mass, three rings at r, 2r and 3r, and the force chips F, F/4 and F/9 waiting in the ledger at each crossing. The picture’s honest intuition is the sphere-spread: whatever the source sends outward must cross, at distance r, a sphere centred on the source, and a sphere’s area grows as the square of its radius. At three times the distance, the same outward pull is spread over nine times the area, so each patch of it — each square metre, each waiting mass — receives one-ninth. That is the whole of the "why" a school treatment owes you; the deeper statement, that the gravitational influence spreads through space much as light does, is the business of the later books, and this book will not pretend to prove it.' },
    { kind: 'para', text: 'Read the ladder in both directions and one asymmetry stands out: the climb is steeper than the fall. In receding from r to 3r, the pull loses eight-ninths of itself; in returning from 3r to r it gains eight times over. This is why near-field questions are sharp — the pull on a low satellite changes appreciably with every kilometre of altitude, because each kilometre is a noticeable fraction of its distance from the Earth’s centre — while far-field questions are gentle, the pull on distant bodies drifting slowly weaker as they recede. It is also why the law’s r is always booked centre to centre: the honest distance is the one the spheres of spread are measured from, and that is the centre of the pulling body, not its skin.' },
    { kind: 'callout', tone: 'warn', title: 'The two traps in the distance clause', text: 'Trap one: r is the centre-to-centre separation, always. A height above a surface — a satellite’s altitude, a mountain’s height — is not r; the radius of the central body must be added first. Trap two: when the distance changes by a factor, the force changes by the SQUARE of that factor — doubled distance means force divided by four, never by two. Both traps are caught the same way: quote the clause ("varies inversely as the square of the distance between their centres") before substituting a single number.' },

    { kind: 'heading', text: 'Superposition: The Law Works in a Crowd' },
    { kind: 'para', text: 'One pair of masses is the whole law; the universe is not built of one pair. Put three bodies on the table and the law does not blur or average — it runs three times, once for each pair: A and B pull each other, B and C pull each other, A and C pull each other. The force on any one of them is then the vector sum of the individual pulls acting on it. This adding rule is called superposition, and it is a separate principle from the law itself: the law supplies each pull’s size and direction; superposition supplies the net. Neither can do the other’s job, and questions that hand you three or more bodies are always testing whether you know the division of labour.' },
    { kind: 'para', text: 'The register case is two perpendicular pulls on one mass: 30 N toward the north, 40 N toward the east. Because the pulls are at right angles, they form the two sides of a right triangle, and the net is the hypotenuse: √(30² + 40²) = √2500 = 50 N, pointing along the diagonal between them. Notice what superposition did and did not do. The law computed each pull — 30 N, 40 N — from its own mass pair; superposition added them as arrows, direction included, which is why the answer is 50 N and not the 70 N a blind sum would give. Change the geometry and the same two numbers give a different net: along one line in opposite senses, 30 N and 40 N combine to 10 N; along one line in the same sense, to 70 N. Size alone never decides an addition of forces; direction always does.' },
    { kind: 'example', title: 'Two pulls at right angles — the 30-40-50 register', steps: [
      'Split: the law has already done its work — 30 N and 40 N are two computed pulls; the remaining job is their sum.',
      'Take the directions: the pulls are perpendicular, so they are the sides of a right triangle, not rivals on one line.',
      'So, the magnitude is Pythagoras: F = √(30² + 40²) = √(900 + 1600) = √2500 = 50 N.',
      'Take the direction: along the diagonal of the rectangle the two arrows frame, leaning toward the larger pull — a vector sum keeps direction as faithfully as size.',
      'Check: put the 40 N along the same line as the 30 N and the answers become 70 N (same sense) or 10 N (opposite senses) — direction is the whole difference.',
    ], answer: 'net pull 50 N along the diagonal — the 3-4-5 triangle in newtons' },
    { kind: 'derivation', title: 'Adding perpendicular pulls', statement: 'A mass is pulled with 30 N along one axis and 40 N along the perpendicular axis. Show that the net pull on it is 50 N.', steps: [
      { label: 'Resolve along axes', formula: 'F_x = 40\\ \\text{N}, \\quad F_y = 30\\ \\text{N}', explanation: 'Choose axes along the two pulls: each pull then has only one component, and the components leave each other alone — the 40 N pull contributes nothing along the 30 N axis, and the 30 N pull nothing along the 40 N axis.' },
      { label: 'Add by Pythagoras', formula: 'F_{\\text{net}} = \\sqrt{F_x^2 + F_y^2} = \\sqrt{1600 + 900} = \\sqrt{2500} = 50\\ \\text{N}', explanation: 'Perpendicular components combine like the sides of a right triangle, and the hypotenuse is the net force — exactly 50 N, because 30-40-50 is the cleanest right triangle in the school register.' },
      { label: 'Read the direction', formula: '\\text{along the diagonal, toward the 40 N side}', explanation: 'The net points along the hypotenuse of the rectangle the two arrows frame — between the pulls and closer to the larger one. A vector sum reports direction as carefully as it reports size.' },
    ], result: 'Perpendicular pulls of 30 N and 40 N combine to a net pull of 50 N along the diagonal between them.' },
    { kind: 'para', text: 'Superposition is also the quiet reason the law can be used on big bodies at all. You are not pulled by "the Earth" as a single wizard-like agent; you are pulled, separately, by every particle of the planet — the rock beneath your feet, the iron of the core, the mountains a continent away. The law runs particle-pair by particle-pair, and superposition adds the astronomical number of tiny pulls into one resultant. The sum comes out clean — a sphere’s worth of pulling acts as if the whole mass sat at its centre, a result this book uses openly and the deeper treatments prove — and that cleanness is why r for the Earth and Moon is honestly the centre-to-centre 3.84 × 10⁸ m, and why the next lesson may write the Earth’s surface pull with a single R in the denominator. Without superposition, the law would be exact for particles and unusable for planets; with it, a particle law runs the solar system.' },
    { kind: 'para', text: 'Superposition also keeps the sky’s bookkeeping honest when several pullers act at once. The Moon is pulled by the Earth and by the Sun in the same instant, along different lines, with different sizes; its actual acceleration answers the vector sum of the two, not either one alone. A satellite is pulled by the Earth, by the Moon and by the Sun, all at once, and the orbit that results is the net of them. At every scale the procedure is the same: compute each pull from the law, mark its direction along the joining line, add the arrows. There is no point in a gravitational problem where the procedure changes — which is exactly what makes it a procedure rather than a collection of tricks.' },

    { kind: 'heading', text: 'Gravity versus Gravitation' },
    { kind: 'para', text: 'Two words that beginners swap and examiners distinguish. Gravitation is the universal interaction: any two masses, anywhere, pulling each other by the law of this lesson — two crates on a bench, a planet and a satellite, two stars bound in a pair. Gravity is the local branch of the same business: the interaction when one named body — for us, the Earth — is doing the pulling. "The gravity of the Earth", "the gravity of the Moon", "gravity on Mars": each phrase is a gravitation question with the puller’s address written in. The distinction earns its keep the moment the address changes: on the Moon the law is unchanged, the Moon’s mass and radius simply replace the Earth’s, and the numbers come out new — a smaller pull and a smaller surface acceleration, though the kilograms in your body are the same kilograms.' },
    { kind: 'callout', tone: 'insight', title: 'Gravity is gravitation wearing a local address', text: 'Gravitation names the universal law: every pair of masses in the universe pulls each other by F = G m₁ m₂ / r². Gravity names the particular case in which the Earth — or another named body — is one of the pair. Every gravity question is a gravitation question with an address attached, and when the address changes to the Moon or Mars, the law does not change; only the masses and the distance do.' },
    { kind: 'para', text: 'A subtler distinction lives inside the word "mass", and this lesson is where it first deserves care. When you stand on a balance, the Earth pulls you and the balance reads the pull; the mass the law uses to compute that pull is your gravitational mass — the property by which a body pulls and is pulled. When you shove a loaded trolley and it resists, the mass the second law uses is inertial mass: the property by which a body refuses to accelerate. Two definitions, two experiments, and — here is the quiet astonishment — one number. Every test ever run, from pendulum comparisons to torsion balances of exquisite sensitivity, finds gravitational mass equal to inertial mass, body for body, to the limits of measurement. The equality is called the equivalence of gravitational and inertial mass, and it is one of the quiet foundations of the whole subject.' },
    { kind: 'callout', tone: 'definition', title: 'Gravitational mass and inertial mass', text: 'Gravitational mass is the mass that appears in the law of gravitation — the measure of how strongly a body pulls and is pulled. Inertial mass is the mass that appears in Newton’s second law — the measure of how strongly a body resists acceleration. The two are experimentally equal: one property of matter, defined twice. This equality is why every body near the Earth’s surface falls with the same acceleration, whatever it is made of.' },
    { kind: 'para', text: 'The equivalence’s immediate payoff runs as follows, and it is worth holding as a picture rather than an algebra line. The Earth pulls a body with a force proportional to the body’s gravitational mass; the body answers that pull with an acceleration inversely proportional to its inertial mass. If the two masses are equal — and experiment says they are — the proportionality and the inverse proportionality cancel, and the body’s own mass drops out of its own fall: every body answers with the same acceleration, the one this register calls 9.8 m/s². A feather and a hammer, released together where the air cannot interfere, land together — the cancellation, not the composition, decides the fall. The full arithmetic of that cancellation, $a = GM/R^2$ and why it evaluates to 9.8 m/s² here, is precisely the next lesson’s opening move. As for why nature should arrange two independently defined masses to agree so exactly: that question has an answer, it is one of the most beautiful in physics, and the relativity books own it. At this level the equality is stated, used and honoured as an experimental fact.' },

    { kind: 'heading', text: 'What the Pull Buys at the Surface' },
    { kind: 'para', text: 'The law is now stated, read clause by clause, and worked at four scales — a pair of kilograms too weak to feel, a pair of crates still too weak, a person’s 490 N of weight, and the 2.01 × 10²⁰ N leash on the Moon. What remains is the number the whole chapter has been circling: g itself. Set the Earth’s pull on any body equal to that body’s mass times its acceleration, and the body’s mass cancels — leaving an acceleration that depends only on the Earth, on its mass and its radius: g = GM/R², the 9.8 m/s² of this register, computed rather than assumed. Turning that cancellation into the full distinction between mass and weight — and g into a number you can derive in three lines from the law you now own — is the work of the very next lesson, Mass, Weight and g (pf-mass-weight-and-g). Take the universal law with you: every sentence of that lesson is this one, specialised to a single puller.' },
    { kind: 'terms', items: [
      { term: 'gravitation', def: 'The universal attraction between every pair of masses, described by F = Gm₁m₂/r²; the interaction itself, valid everywhere and for everything made of matter.' },
      { term: 'universal law of gravitation', def: 'Every particle attracts every other particle along the line joining them, with a force proportional to the product of their masses and inversely proportional to the square of the distance between them.' },
      { term: 'gravitational constant G', def: 'The universal coefficient of the law, G = 6.67 × 10⁻¹¹ N m²/kg² — the same number for every pair of masses, first measured in the laboratory by Cavendish in 1798.' },
      { term: 'inverse-square law', def: 'A dependence in which the quantity falls as 1/r²: double the distance and it quarters; triple the distance and it falls to one-ninth; halve the distance and it quadruples.' },
      { term: 'superposition', def: 'The rule that the net force on a body is the vector sum of all the individual forces on it — gravitational pulls from several bodies add as arrows, with direction deciding the sum.' },
      { term: 'gravity', def: 'The local case of gravitation in which one named body — for us, the Earth — does the pulling; the word for the universal law when the Earth is one of the two masses.' },
      { term: 'gravitational mass', def: 'The mass measured by how strongly a body pulls and is pulled — the m that appears in F = Gm₁m₂/r².' },
      { term: 'inertial mass', def: 'The mass measured by how strongly a body resists acceleration — the m that appears in Newton’s second law, F = ma.' },
      { term: 'equivalence of gravitational and inertial mass', def: 'The experimental fact that the two definitions of mass measure the same number: gravitational mass equals inertial mass, body for body, which is why all bodies fall with the same acceleration.' },
      { term: 'centre-to-centre distance', def: 'The separation r that the law uses — always the distance between the centres of the two bodies, never the gap between their surfaces.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How the universal law is examined', text: 'Quote-the-law questions want the statement verbatim, with "product of the masses" and "inverse square of the distance" carrying the marks. Numerical work has two standard traps: the masses enter as a product, never a sum, and r is centre-to-centre — the Earth–Moon r is 3.84 × 10⁸ m between centres. Scaling questions run the registers: distance doubled → force divided by 4; tripled → divided by 9; halved → multiplied by 4 — and a mass change multiplies on top. Superposition answers by Pythagoras when the pulls are perpendicular, the 30 N + 40 N → 50 N pair being the examiner’s favourite, and by signed addition when they lie along one line. State, substitute, scale, add — in that order.' },
    { kind: 'formula', name: 'Universal law of gravitation', latex: 'F = \\dfrac{G\\,m_1 m_2}{r^2}', note: 'The pull of any two masses on each other, along the line joining their centres, with r centre-to-centre. G = 6.67 × 10⁻¹¹ N m²/kg² — the same constant for every pair in the universe.' },
    { kind: 'quiz', items: [
      { q: 'Two masses attract each other with force F. One of the masses is then doubled, and the separation between them is halved. The new force is:', options: [
        '2F',
        '8F',
        '4F',
        '16F',
      ], answer: 1, explain: 'Doubling one mass alone doubles the pull, and halving the separation multiplies it by 2² = 4 — the inverse-square clause. Together the factors give 2 × 4 = 8, so the force becomes 8F. The 16F trap is what you get by doubling BOTH masses as well — read every change in the question before multiplying.' },
      { q: 'The value and unit of the gravitational constant G are:', options: [
        '6.67 × 10⁻¹¹ N m²/kg²',
        '6.67 × 10⁻¹¹ N m/kg²',
        '9.8 N m²/kg²',
        '6.67 × 10⁻⁹ N m²/kg²',
      ], answer: 0, explain: 'G = 6.67 × 10⁻¹¹ N m²/kg², the same constant for every pair of masses in the universe, first measured by Cavendish in 1798. The unit is forced by the law: solving F = Gm₁m₂/r² for G leaves newtons times metres squared per kilogram squared. The 9.8 belongs to g, the Earth’s surface acceleration — a different quantity entirely.' },
      { q: 'Two 1 kg masses sit with their centres 1 m apart. The gravitational pull between them is:', options: [
        '6.67 N',
        '9.8 N',
        '6.67 × 10⁻¹¹ N',
        '1.67 × 10⁻⁷ N',
      ], answer: 2, explain: 'F = Gm₁m₂/r² = 6.67 × 10⁻¹¹ × 1 × 1 / 1² = 6.67 × 10⁻¹¹ N — roughly a ten-billionth of a newton, far too small for any instrument on a school bench to feel. The 1.67 × 10⁻⁷ N register belongs to two 100 kg crates at 2 m, and 9.8 N is a weight, not a laboratory pair’s pull.' },
      { q: 'A body’s gravitational mass and its inertial mass are:', options: [
        'different quantities that happen to be numerically close',
        'equal only at the Earth’s surface',
        'related through the constant G',
        'exactly equal — the same mass measured in two ways',
      ], answer: 3, explain: 'Gravitational mass (the m in the law of gravitation) and inertial mass (the m in Newton’s second law) are defined by different experiments, yet every test finds them equal, body for body. This equivalence is why all bodies fall with the same acceleration, and why the deeper reason for it is one of the most beautiful questions in physics.' },
      { q: 'A mass is pulled with 30 N toward the north and, at right angles, 40 N toward the east. The net gravitational force on it is:', options: [
        '70 N',
        '50 N',
        '10 N',
        '35 N',
      ], answer: 1, explain: 'Perpendicular pulls add by Pythagoras: F = √(30² + 40²) = √(900 + 1600) = √2500 = 50 N, directed along the diagonal between the two pulls. The 70 N answer would require the pulls to lie along the same line in the same sense — direction, not just size, decides how forces add.' },
    ] },
    { kind: 'exercises', title: 'Practice — the universal law', sets: [
      { level: 'L1', questions: [
        { q: 'State the universal law of gravitation exactly, and say where the three marks of the statement live.', solution: [
          'Split: the statement first, then the reading of its three promises.',
          'Take the statement: every particle of matter in the universe attracts every other particle with a force which acts along the line joining the two particles, whose magnitude is proportional to the product of their masses, and which varies inversely as the square of the distance between them.',
          'So, the marks live in the three clauses — the direction (along the joining line), the mass dependence (the product, never the sum), and the distance dependence (the inverse square).',
          'Check: in symbols the whole statement is F = Gm₁m₂/r² — one line, three promises, no leftovers.',
        ], answer: 'every particle attracts every other along the joining line, proportional to the product of the masses and inversely as the square of their separation' },
        { q: 'Run a symbol census on F = Gm₁m₂/r²: name each symbol, give its unit, and say which of them are vectors.', solution: [
          'Split: five symbols to book — F, G, m₁, m₂ and r.',
          'Take: F is the gravitational force, a vector along the joining line, measured in newtons (N); G is the universal gravitational constant, a scalar, G = 6.67 × 10⁻¹¹ N m²/kg²; m₁ and m₂ are the two masses, scalars in kilograms (kg); r is the centre-to-centre separation, a scalar in metres (m).',
          'So, only F is a vector — and the law itself hands it its direction, along the one line joining the two centres.',
          'Check: the unit of G is exactly what makes newtons come out of kg × kg divided by m² — the units audit the formula.',
        ], answer: 'F: vector, N; G: scalar, 6.67 × 10⁻¹¹ N m²/kg²; m₁ and m₂: scalars, kg; r: scalar, m' },
      ] },
      { level: 'L2', questions: [
        { q: 'Evaluate the pull between (i) two 1 kg masses with centres 1 m apart, and (ii) two 100 kg crates with centres 2 m apart. Compare the two results in one honest sentence.', solution: [
          'Split: two direct evaluations of F = Gm₁m₂/r², then one comparison.',
          'Take (i): F = 6.67 × 10⁻¹¹ × 1 × 1 / 1² = 6.67 × 10⁻¹¹ N.',
          'Take (ii): F = 6.67 × 10⁻¹¹ × 100 × 100 / 2² = 6.67 × 10⁻⁷ / 4 ≈ 1.67 × 10⁻⁷ N.',
          'So, even ten thousand times the mass product, at double the distance, buys only a ten-millionth of a newton — gravity is far too weak for the laboratory to feel.',
          'Check: the ratio of the two answers is 2500, which is (100 × 100)/4 — the mass product over the distance factor, booked exactly as the law says.',
        ], answer: '(i) 6.67 × 10⁻¹¹ N; (ii) 1.67 × 10⁻⁷ N — both unfelt, the crates’ pull 2500 times the larger' },
        { q: 'Two masses attract with force F at separation r. Read the law to find the new force when (i) the distance alone is tripled, (ii) the distance alone is halved, and (iii) the distance is unchanged but one mass triples.', solution: [
          'Split: the r² sits in the denominator — track what each move does to it, and treat a mass change separately.',
          'Take (i): tripling the distance puts 3² = 9 in the denominator, so the force falls to F/9.',
          'Take (ii): halving the distance divides the denominator by (1/2)² = 1/4, so the force rises to 4F.',
          'Take (iii): the distance is untouched, and tripling one mass triples the numerator — the force becomes 3F.',
          'Check: all three answers are the two clauses read literally — product of masses upstairs, square of the distance downstairs.',
        ], answer: '(i) F/9, (ii) 4F, (iii) 3F' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Earth (mass 6 × 10²⁴ kg) and the Moon (mass 7.4 × 10²² kg) have their centres 3.84 × 10⁸ m apart. Compute the gravitational pull between them, digit by digit.', solution: [
          'Split: three bookings — the mass product, the square of the separation, then G on top of the product.',
          'Take the product: 6 × 10²⁴ × 7.4 × 10²² ≈ 4.44 × 10⁴⁷ kg².',
          'Multiply in G: 6.67 × 10⁻¹¹ × 4.44 × 10⁴⁷ ≈ 2.96 × 10³⁷ — the numerator, in N m².',
          'Take the denominator: (3.84 × 10⁸)² ≈ 1.47 × 10¹⁷ m².',
          'So, F = 2.96 × 10³⁷ / 1.47 × 10¹⁷ ≈ 2.01 × 10²⁰ N — and by the law’s geometry the same force acts on each body, equal and opposite along the joining line.',
          'Check: the vastness comes from the masses, not the constant — G is the same number that could not budge two crates on a bench.',
        ], answer: 'F ≈ 2.01 × 10²⁰ N on each body, along the joining line', figures: [{ caption: 'The Earth–Moon ledger: masses 6 × 10²⁴ kg and 7.4 × 10²² kg at centre-to-centre distance 3.84 × 10⁸ m, each pulling the other with 2.01 × 10²⁰ N.', svg: pf5MSvg(320, 200, 'Earth and Moon ledger: the Earth of mass 6 × 10²⁴ kg and the Moon of mass 7.4 × 10²² kg, centres 3.84 × 10⁸ m apart, pull each other with equal and opposite forces of 2.01 × 10²⁰ N.', [
          pf5MTxt(160, 20, 'The Earth–Moon ledger', 12, cM.tealInk, 'middle', '700'),
          pf5MCircle(70, 110, 26, cM.teal),
          pf5MTxt(70, 114, 'Earth', 9.5, cM.white),
          pf5MCircle(250, 110, 14, cM.panel2, cM.orange, 2),
          pf5MTxt(250, 113, 'Moon', 9, cM.ink),
          pf5MTxt(163, 78, 'd = 3.84 × 10⁸ m', 9.5, cM.tealInk),
          pf5MArrow(110, 102, 218, 102, cM.red, 2),
          pf5MArrow(218, 124, 110, 124, cM.tealInk, 2),
          pf5MTxt(70, 152, '6 × 10²⁴ kg', 9.5, cM.ink),
          pf5MTxt(250, 152, '7.4 × 10²² kg', 9.5, cM.ink),
          pf5MBox(30, 163, 260, 28, cM.paper, cM.sep),
          pf5MTxt(160, 181, 'F = 2.01 × 10²⁰ N', 11, cM.ink, 'middle', '700'),
        ]) }] },
        { q: 'Book the Earth’s pull on a 50 kg person at the surface the register way, and explain why the full F = GMm/R² computation of the same number must wait one lesson.', solution: [
          'Split: the short register route first, then the reason the long route needs g itself.',
          'Take the register route: W = mg = 50 × 9.8 = 490 N — the Earth’s pull on the person, and the number the law must reproduce.',
          'So, the pull and the weight are one number: weight is the gravitational force, caught at the Earth’s surface.',
          'Check: the long route — F = GMm/R² with M = 6 × 10²⁴ kg and the Earth’s radius in the denominator — first has to show that GM/R² equals g = 9.8 m/s², and that derivation is the opening business of Mass, Weight and g (pf-mass-weight-and-g), the next lesson.',
        ], answer: 'W = mg = 50 × 9.8 = 490 N; the GMm/R² route arrives with the derivation of g in the next lesson' },
      ] },
      { level: 'L4', questions: [
        { q: 'Two masses attract with force F. Find the new force, as a multiple of F, when (i) the separation is doubled and one mass is doubled; (ii) the separation is tripled and both masses are doubled; (iii) the separation is halved and one mass is doubled; (iv) both masses are doubled and the separation is doubled.', solution: [
          'Split: book the mass factor and the distance factor separately, then multiply.',
          'Take (i): the doubled mass gives ×2, the doubled distance gives ÷4 — net F/2.',
          'Take (ii): both masses doubled gives ×4, the tripled distance gives ÷9 — net 4F/9.',
          'Take (iii): the doubled mass gives ×2, the halved distance gives ×4 — net 8F, the ladder climbed hard.',
          'Take (iv): the masses give ×4 and the distance ÷4 — the factors cancel exactly, and the force is unchanged at F.',
          'Check: in (iv) the product of the masses quadrupled exactly as fast as the squared distance — a draw worth remembering as a question in its own right.',
        ], answer: '(i) F/2, (ii) 4F/9, (iii) 8F, (iv) F — unchanged, because ×4 from the masses cancels ÷4 from the distance' },
        { q: 'A small mass sits at a point where it is pulled with 30 N toward the north and, at right angles, with 40 N toward the east. Find the net gravitational force on it — size and direction-character.', solution: [
          'Split: the law has supplied the two pulls; superposition must now supply the net.',
          'Take the size: perpendicular vectors add as the sides of a right triangle, so F = √(30² + 40²) = √2500 = 50 N.',
          'So, the net pull is 50 N, along the diagonal of the rectangle the two arrows frame — leaning toward the east pull, the larger of the two.',
          'Check: had the pulls been opposite along one line (30 N north, 40 N south), the same numbers would give 10 N — direction, not size alone, decides every force addition.',
        ], answer: '50 N along the diagonal between the pulls — the 30-40-50 register', figures: [{ caption: 'Perpendicular superposition: the 40 N and 30 N pulls form the sides of a right triangle, and the net 50 N pull closes it along the diagonal — Pythagoras for forces.', svg: pf5MSvg(320, 200, 'Perpendicular superposition: from a mass at the corner, a 40 N pull points right and a 30 N pull points up; their net is the 50 N diagonal arrow closing the 3-4-5 rectangle.', [
          pf5MTxt(160, 20, 'Two pulls at right angles', 12, cM.tealInk, 'middle', '700'),
          pf5MLine(90, 136, 104, 136, cM.ink, 1.5),
          pf5MLine(104, 136, 104, 150, cM.ink, 1.5),
          pf5MArrow(90, 150, 210, 150, cM.red, 2.5),
          pf5MTxt(150, 167, '40 N', 10, cM.red),
          pf5MArrow(90, 150, 90, 60, cM.teal, 2.5),
          pf5MTxt(78, 112, '30 N', 10, cM.teal, 'end'),
          pf5MLine(90, 60, 210, 60, cM.ink, 1.5, '4 4'),
          pf5MLine(210, 60, 210, 150, cM.ink, 1.5, '4 4'),
          pf5MArrow(90, 150, 210, 60, cM.amber, 3),
          pf5MTxt(168, 108, '50 N', 11, cM.amber, 'start', '700'),
          pf5MCircle(90, 150, 5, cM.ink),
          pf5MTxt(90, 172, 'mass m', 10, cM.ink),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Show from the universal law that every body at the Earth’s surface falls with the same acceleration, whatever its mass, and hence that weight is proportional to mass.', solution: [
          'Split: write the law for the Earth pulling a body of mass m, then let the second law read off the acceleration.',
          'Take the pull: F = GMm/R², with M the Earth’s mass and R its radius — the same M and R for every body at the surface, whatever m is.',
          'Take the second law: F = ma, so ma = GMm/R² — and the body’s own mass m cancels from both sides.',
          'So, a = GM/R² for every body alike — in this register, the 9.8 m/s² you have carried since the start of the book. Weight W = mg = m × 9.8 is therefore proportional to m: the 50 kg person’s 490 N, and every other weight, straight from the cancellation.',
          'Check: the cancellation is why a feather and a hammer fall together where the air cannot interfere — the body’s own mass cannot slow or speed its own fall.',
        ], answer: 'a = GM/R² — the pulled body’s mass cancels; hence W = mg is proportional to m (490 N for 50 kg in this register)' },
        { q: 'Three masses lie on a straight line. The left-hand mass pulls the middle one with 30 N toward the left; the right-hand mass pulls it with 40 N toward the right. Find the net force on the middle mass, and say what superposition supplied that the law alone did not.', solution: [
          'Split: two pulls on one body, along one line but in opposite senses — a signed addition.',
          'Take signs: call rightward positive; the two pulls then book as −30 N and +40 N.',
          'So, the net force is 40 − 30 = 10 N, pointing right — toward the stronger of the two pullers.',
          'Check: the law computed each pull’s size from its own mass pair; superposition — vector addition with signs — produced the net. The law is pairwise, and the net is bookkeeping on top of it.',
        ], answer: '10 N toward the right-hand mass (40 N right against 30 N left)' },
      ] },
      { level: 'L6', questions: [
        { q: 'Cavendish measured G in 1798, and the feat was called "weighing the Earth". Justify the name: from g = 9.8 m/s², the Earth’s radius R = 6.4 × 10⁶ m and G = 6.67 × 10⁻¹¹ N m²/kg², compute the Earth’s mass.', solution: [
          'Split: the surface cancellation of the last lesson part, run in reverse — solve g = GM/R² for M.',
          'Take the rearrangement: from g = GM/R², the Earth’s mass is M = gR²/G.',
          'Insert the register: M = 9.8 × (6.4 × 10⁶)² / (6.67 × 10⁻¹¹) = 9.8 × 4.1 × 10¹³ / 6.67 × 10⁻¹¹ ≈ 6 × 10²⁴ kg.',
          'So, one laboratory measurement of G, plus the everyday g and the known radius R, hands over the mass of the entire planet — "weighing the Earth" was no boast.',
          'Check: the same M = 6 × 10²⁴ kg is the mass that entered the Earth–Moon ledger earlier in this lesson — one register, consistent from the bench to the sky.',
        ], answer: 'M = gR²/G ≈ 6 × 10²⁴ kg — the Earth weighed from a laboratory constant' },
        { q: 'Name the two classic traps in applying F = Gm₁m₂/r², and for each give the correct reading of the law that avoids it.', solution: [
          'Split: one trap lives in the numerator, one in the denominator.',
          'Trap one (numerator): the masses enter as a product, never a sum — the two 100 kg crates at 2 m give 6.67 × 10⁻¹¹ × 100 × 100 / 4 = 1.67 × 10⁻⁷ N, not anything built from 200 kg. The clause to quote: "proportional to the product of their masses".',
          'Trap two (denominator): r is the centre-to-centre distance — for the Earth and Moon it is the 3.84 × 10⁸ m between centres, and for a satellite over a planet it is the orbital radius to the planet’s centre, not the height above the ground. The clause to quote: "varies inversely as the square of the distance between them".',
          'Check: both traps are caught by the same discipline — quote the law verbatim before substituting a single number, and the statement polices its own formula.',
        ], answer: 'the product of the masses (never their sum), and r measured centre to centre — both fixed by quoting the law before substituting' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.1 — from docs/research/pf-ch05-wip/part-pf502.ts */
/* ================================================================== */

const cN = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fN = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf5NSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf5NTxt = (x: number, y: number, s: string, size = 13, color = cN.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fN}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf5NLine = (x1: number, y1: number, x2: number, y2: number, color = cN.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf5NBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf5NCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf5NArrow = (x1: number, y1: number, x2: number, y2: number, color = cN.ink, w = 2.5): string =>
  pf5NLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf502: Lesson = {
  id: 'pf-mass-weight-and-g',
  number: '5.2',
  title: 'Mass, Weight and g',
  concepts: ['acceleration due to gravity', 'g from G', 'mass versus weight', 'kilogram-force', 'free fall', 'spring balance', 'beam balance'],
  objectives: [
    'Derive g = GM/R² from the universal law and Newton\u2019s second law, and evaluate it at the Earth\u2019s surface as 9.77 ≈ 9.8 m/s² from the register constants G, M and R',
    'Distinguish mass from weight — quantity of matter versus gravitational pull, kilogram versus newton, constant versus place-dependent — and convert between them with W = mg',
    'Explain the kilogram-force (1 kgf = 9.8 N) and why a shop label printed in kilograms states a mass rather than a force',
    'Weigh a 60 kg traveller on Earth (588 N) and on the moon (≈ 100 N), and predict what a beam balance and a spring balance read in each place',
    'Show, from the cancellation of the falling mass, why heavy and light bodies fall with the same acceleration, and tell the Aristotle-versus-Galileo story correctly',
  ],
  prerequisites: ['pf-the-universal-law'],
  sources: ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
  blocks: [
    { kind: 'heading', text: 'From the Law to the Pull You Can Feel' },
    { kind: 'para', text: 'Lesson 5.1 — The Universal Law (pf-the-universal-law) — ended with the whole Earth quietly pulling every gram of you, and with a promise: that the law\u2019s numbers, once cashed at the surface, would explain the one acceleration every school laboratory meets before any other. This lesson keeps that promise. The universal law tells you the SIZE of the Earth\u2019s pull on any body held or dropped near the surface; what it does not yet say, in the form you have used since the motion chapters, is what that pull DOES — how many metres per second of downward speed it adds to a falling body every second. That number is g, the acceleration due to gravity, and this lesson derives it from the law itself, digit by digit, out of the Earth\u2019s own mass and radius. Nothing new enters the physics along the way: the whole derivation is one equating of two formulas you already own.' },
    { kind: 'para', text: 'One register announcement before the arithmetic, in the same spirit as chapter 4\u2019s open rounding. The last chapter worked with the school value g = 10 m/s², adopted openly to keep the numbers clean; this chapter works with the real constants and declares them just as openly: the gravitational constant G = 6.67 × 10⁻¹¹ N m²/kg², the Earth\u2019s mass M = 6 × 10²⁴ kg, the Earth\u2019s radius R = 6.4 × 10⁶ m, and the surface value they produce, g = 9.8 m/s². Every number in this lesson is built from those four. The plan runs as follows: first derive g from the universal law and watch a famous cancellation happen on the way; then separate the two quantities that everyday language muddles together — mass and weight; then carry both to the moon, where the difference between them becomes too large to ignore; and finally meet free fall, the state of motion in which weight is exactly the thing you cannot feel.' },

    { kind: 'heading', text: 'Cashing the Law at the Surface' },
    { kind: 'para', text: 'Take a body of mass m and let it fall from a small height — a suitcase dropped from a table, a stone from a window — so small beside the Earth\u2019s radius that the distance from the Earth\u2019s centre to the body is, to every digit that matters, the Earth\u2019s radius R. Two descriptions of the pull on that body now sit before you, and both are exact. The first is gravitation\u2019s: by the universal law, the Earth pulls the body along the line joining their centres with a force of size $F = GmM/R^2$, where M is the Earth\u2019s mass. The second is mechanics\u2019: the pull is the only force acting on a freely falling body, so it is the net force, and the second law of motion says a net force F on a mass m produces an acceleration a, by $F = ma$. One pull, two books in which it can be entered — and physics allows only one entry per ledger.' },
    { kind: 'para', text: 'The derivation that follows is short enough to watch happen in real time, and every step is a step you have already met: write the pull each way, set the two writings equal, and cancel. What survives the cancellation is the most-quoted number in school mechanics. Read it once through quickly, then once again slowly, paying attention to which symbols vanish and which remain.' },
    { kind: 'derivation', title: 'Why every mass falls at the same g', statement: 'A body of mass m is released near the Earth\u2019s surface. The Earth has mass M = 6 × 10²⁴ kg and radius R = 6.4 × 10⁶ m. Show that the body\u2019s downward acceleration is g = GM/R², independent of the body\u2019s own mass, and evaluate it.', steps: [
      { label: 'Write the pull from the universal law', formula: 'F = G\\,\\frac{mM}{R^2}', explanation: 'The Earth pulls the falling body toward the Earth\u2019s centre. For a body at the surface the centre-to-centre separation is the Earth\u2019s radius R — the body\u2019s own size is far too small to change it.' },
      { label: 'Write the same pull from the second law', formula: 'F = ma', explanation: 'The gravitational pull is the only force on a freely falling body, so it is the net force; and a net force F acting on mass m produces acceleration a.' },
      { label: 'Equate the two descriptions', formula: 'ma = G\\,\\frac{mM}{R^2}', explanation: 'One pull, two names: the left side records what the body DOES (accelerate), the right side records what the Earth SUPPLIES (gravitation). Setting them equal is the whole trick.' },
      { label: 'Cancel the falling mass', formula: 'a = \\frac{GM}{R^2} \\equiv g', explanation: 'The body\u2019s mass m appears on both sides and divides out. The acceleration of free fall depends only on the Earth\u2019s numbers — G, M and R — and not one digit on the falling body\u2019s.' },
      { label: 'Insert the register numbers', formula: 'g = \\frac{6.67 \\times 10^{-11} \\times 6 \\times 10^{24}}{(6.4 \\times 10^{6})^2} = 9.77\\ \\text{m/s}^2', explanation: 'With G = 6.67 × 10⁻¹¹ N m²/kg², M = 6 × 10²⁴ kg and R = 6.4 × 10⁶ m, the quotient comes to 9.77, which this book\u2019s register quotes as g = 9.8 m/s².' },
    ], result: 'g = GM/R² = 9.77 ≈ 9.8 m/s² at the Earth\u2019s surface — and the falling body\u2019s own mass never appears in the answer, so every body, light or heavy, falls with the same acceleration.' },
    { kind: 'equation', latex: 'g = \\frac{GM}{R^2} = \\frac{6.67 \\times 10^{-11} \\times 6 \\times 10^{24}}{(6.4 \\times 10^{6})^2} = 9.77 \\approx 9.8\\ \\text{m/s}^2', note: 'The surface value of g, computed from the universal law with the Earth register constants. Notice what is missing from the right-hand side: any mention of the falling body.' },
    { kind: 'para', text: 'Read the result twice, once for its number and once for its shape. The number: 9.77, honestly rounded to 9.8, in metres per second squared — every freely falling body near the Earth\u2019s surface gains 9.8 m/s of downward speed each second, whatever it is made of and however much of it there is. The shape: the formula contains G, M and R and nothing else. The Earth sets its own surface gravity; the visitor does not get a vote. This is the sense in which lesson 5.1\u2019s law "cashes out" at the surface — the astronomical formula for the pull between two masses becomes the laboratory number on the falling-body timer, and the two are one statement.' },
    { kind: 'figure', caption: 'Where g comes from: the Earth (mass M, radius R) pulls a falling mass m with F = GmM/R², and writing the same pull as F = ma cancels the m, leaving g = GM/R² = 9.77 ≈ 9.8 m/s².', svg: pf5NSvg(680, 340, 'Diagram deriving g at the Earth surface: the Earth of mass M and radius R pulls a small falling mass m toward its centre with force G m M over R squared; equating this with F = m a and cancelling m leaves g = G M over R squared = 9.77, about 9.8 metres per second squared.', [
      pf5NTxt(340, 26, 'Where g comes from', 16, cN.tealInk, 'middle', '700'),
      pf5NTxt(340, 44, 'one pull on a falling mass, written two ways', 10.5, cN.ink),
      pf5NBox(10, 58, 320, 272, cN.paper, cN.sep, 10),
      pf5NTxt(170, 78, 'THE GEOMETRY', 10.5, cN.tealInk, 'middle', '700'),
      pf5NCircle(150, 240, 78, cN.panel2, cN.ink, 3),
      pf5NTxt(150, 205, 'EARTH', 10.5, cN.ink, 'middle', '700'),
      pf5NTxt(150, 228, 'M = 6 × 10²⁴ kg', 10, cN.ink),
      pf5NCircle(150, 240, 3, cN.ink),
      pf5NLine(150, 240, 205, 295, cN.ink, 2),
      pf5NTxt(215, 306, 'R = 6.4 × 10⁶ m', 10, cN.ink, 'start'),
      pf5NCircle(150, 122, 8, cN.orange, cN.ink, 2),
      pf5NTxt(150, 100, 'mass m', 10.5, cN.ink),
      pf5NArrow(150, 132, 150, 156, cN.red, 3),
      pf5NTxt(166, 146, 'F = GmM/R² = ma', 10.5, cN.red, 'start', '700'),
      pf5NBox(340, 58, 330, 272, cN.paper, cN.sep, 10),
      pf5NTxt(505, 80, 'THE CANCELLATION LEDGER', 11, cN.tealInk, 'middle', '700'),
      pf5NTxt(505, 110, 'the pull, by the universal law:', 10.5, cN.ink),
      pf5NTxt(505, 132, 'F = G m M / R²', 11.5, cN.ink, 'middle', '700'),
      pf5NTxt(505, 160, 'the pull, by the second law:', 10.5, cN.ink),
      pf5NTxt(505, 182, 'F = m a', 11.5, cN.ink, 'middle', '700'),
      pf5NTxt(505, 206, 'equate, then cancel the falling m:', 10.5, cN.ink),
      pf5NBox(400, 220, 210, 24, cN.panel, cN.sep, 6),
      pf5NTxt(505, 237, 'a = g = G M / R²', 12, cN.tealInk, 'middle', '700'),
      pf5NTxt(505, 262, 'insert the Earth register:', 10.5, cN.ink),
      pf5NTxt(505, 284, 'g = 9.77 ≈ 9.8 m/s²', 12.5, cN.red, 'middle', '700'),
      pf5NTxt(505, 312, 'm is gone — every mass falls at the same rate', 9.5, cN.ink),
    ]) },
    { kind: 'para', text: 'Figure 1 is worth a slow walk-through, because its two panels are the derivation seen from two sides. On the left, the geometry: a small mass m sits just above the Earth\u2019s surface, and the Earth — mass M, radius R — pulls it along the arrow aimed at the Earth\u2019s centre. The radius line drawn from the centre reminds you what R means in the formula: the centre-to-centre distance, not the height above the ground. On the right, the ledger: the same pull written as gravitation\u2019s $F = GmM/R^2$ and as mechanics\u2019 $F = ma$, equated, and the falling mass m struck from both sides. What the figure cannot shout loudly enough is the last line: m is gone. A one-gram leaf and a one-tonne anvil drop past the same metre marks in the same seconds, because the quantity that would tell them apart cancelled before the answer formed.' },
    { kind: 'callout', tone: 'insight', title: 'One pull, two books — why the mass cancels', text: 'Gravity pulls twice as hard on twice the matter: the falling mass m sits upstairs in $F = GmM/R^2$. But twice the matter is also twice as hard to accelerate: the same m sits downstairs in $F = ma$. Pull harder on the harder-to-move thing and the two advantages cancel exactly, leaving $a = GM/R^2$ with no m in sight. Heavy bodies are pulled harder AND resist more, in precisely the same proportion — that is the whole secret of why everything falls alike.' },
    { kind: 'para', text: 'The cancellation settles a quarrel that ran for two thousand years, and it is worth stating the settlement plainly: heavier bodies do NOT fall faster. Drop a 5 kg bag of rice and a 60 kg travel chest from the same window at the same moment, and both accelerate at the same 9.8 m/s² — the chest is pulled twelve times as hard, and it is also twelve times as reluctant to change its motion, and the twelve cancels the twelve. The chest lands no earlier than the bag. Everyday observation seems to contradict this — a hammer outruns a feather — but the contradiction is drag\u2019s doing, not gravity\u2019s: in air the feather is braked by its own parachute of surface, while in vacuum the two fall shoulder to shoulder. The formula said so before any vacuum chamber confirmed it.' },
    { kind: 'callout', tone: 'historical', title: 'Aristotle, Galileo, and the tied-stone argument', text: 'Aristotle taught that heavier bodies fall faster, roughly in proportion to their weight, and the claim matched every casual glance at falling leaves and stones. Galileo broke it with a thought experiment of cruel simplicity: tie a heavy stone to a light one. If the light stone truly falls slower, it should hold the heavy one back, so the pair falls slower than the heavy stone alone; but the pair is HEAVIER than the heavy stone alone, so by the same teaching it should fall faster. The assumption contradicts itself in two sentences. The formula of this lesson gives the verdict in one line: in $a = GM/R^2$ the falling mass cancels, and with it every possibility of a weight-dependence in the fall.' },
    { kind: 'para', text: 'What about the last digit? The 9.77 you computed is honest to the rounded register constants, and the register rounds it to 9.8 because the real value of g is not one number but a small range: measured carefully, g varies from about 9.78 to 9.83 m/s² over the Earth — stronger at the poles, weaker at the equator, faintly weaker on a mountain than in a valley. None of that variation is the falling body\u2019s business; all of it is the Earth\u2019s — its spin, its bulge, the local rocks. Lesson 5.5 — g\u2019s Variations and the Satellite Register (pf-g-variation-and-satellites) — owns the full story of why g wanders, and of what satellites do with the fact. For every calculation of this lesson, one honest number suffices: g = 9.8 m/s².' },
    { kind: 'formula', name: 'Surface gravity from the universal law', latex: 'g = \\frac{GM}{R^2}', note: 'The acceleration of free fall at the surface of a planet of mass M and radius R. It is independent of the falling body\u2019s mass; at the Earth\u2019s surface it evaluates to 9.77 ≈ 9.8 m/s².' },

    { kind: 'heading', text: 'Mass and Weight: Two Quantities, One Everyday Confusion' },
    { kind: 'para', text: 'The derivation has left a tool in your hand — the number g — and now comes the lesson\u2019s second job: keeping two quantities apart that daily speech has spent centuries merging. The MASS of a body is the quantity of matter in it: how many kilograms of stuff are gathered in one place. Mass is a scalar — a number with a unit, and no direction to report. It is measured in kilograms, and it is measured by comparison: on a beam balance, the pull of the load in one pan is matched against the pull of standard masses in the other until the beam levels. Nothing in that sentence mentions where the weighing happens, and nothing needs to: the 5 kg bag of rice is 5 kg in Delhi, in Delhi\u2019s antipodes, on the moon, or drifting in deep space. Mass travels with the matter, because it IS the matter, counted.' },
    { kind: 'callout', tone: 'definition', title: 'Mass — the working definition', text: 'The quantity of matter in a body; a scalar measured in kilograms (kg). Mass is the same for a given body everywhere in the universe, and it is the quantity a beam balance compares, pan against pan. In the language of chapter 4, it is also the measure of inertia — the body\u2019s stubbornness under any force, gravity included.' },
    { kind: 'para', text: 'The WEIGHT of a body is a different animal altogether: it is a FORCE — the gravitational pull that some body, usually the Earth, exerts on the matter in question. Because it is a force, weight is a vector: it has a size in newtons and a direction, which near the Earth\u2019s surface is downward, aimed at the Earth\u2019s centre. And because it is a pull whose size is $W = mg$, weight inherits g — and g, as the last section established, is set by the planet doing the pulling. The register numbers make the split concrete: the 5 kg bag weighs $5 \\times 9.8 = 49$ N on Earth, and the 60 kg traveller weighs $60 \\times 9.8 = 588$ N. Same multiplication, two different registers of meaning — kilograms counting matter, newtons counting pull.' },
    { kind: 'callout', tone: 'definition', title: 'Weight — the working definition', text: 'The gravitational force exerted on a body; a vector measured in newtons (N), directed toward the centre of the attracting body. At a place where the acceleration of free fall is g, the weight of a mass m is W = mg: 5 kg weighs 49 N and 60 kg weighs 588 N on Earth.' },
    { kind: 'formula', name: 'Weight from mass', latex: 'W = mg', note: 'The weight of a body of mass m at a place where free-fall acceleration is g. On Earth: a 5 kg mass weighs 49 N, a 60 kg mass weighs 588 N. Change the place and g changes; the mass does not.' },
    { kind: 'table', caption: 'Mass versus weight, point by point', head: ['Point of comparison', 'Mass', 'Weight'], rows: [
      ['what it is', 'the quantity of matter in the body', 'the gravitational pull on that matter'],
      ['nature', 'scalar — a number and a unit', 'vector — a size and a direction (downward)'],
      ['unit', 'kilogram (kg)', 'newton (N)'],
      ['how found', 'compared against standard masses', 'W = mg'],
      ['changes with place?', 'never — 60 kg on Earth is 60 kg on the moon', 'yes — 60 kg weighs 588 N on Earth, about 100 N on the moon'],
      ['instrument', 'beam balance', 'spring balance'],
      ['register examples', 'the 5 kg bag; the 60 kg traveller', 'the bag weighs 49 N; the traveller 588 N on Earth'],
    ] },
    { kind: 'para', text: 'Two rows of the table carry the examination\u2019s favourite traps, so walk them slowly. The "changes with place?" row: mass is place-independent because it is the body\u2019s own inventory; weight is place-dependent because it is a relationship with whatever planet happens to be underneath. The "instrument" row is the same fact told through hardware. A beam balance never measures a pull in isolation — it matches the pull on the load against the pull on standard masses, so it reports the RATIO of two pulls, and ratios of pulls depend only on the masses doing the pulling. Move the whole apparatus to the moon and both pans weaken by the same factor; the beam levels at the same reading, 60 kg, as if nothing had happened. The instrument is honestly reporting mass, and mass did not change.' },
    { kind: 'para', text: 'A spring balance, by contrast, is a soloist. Inside it a fixed spring is stretched by the pull on the load, and the stretch — calibrated in newtons — is the reading. Nothing in the instrument compares the load to a standard mass; the spring feels the local pull and nothing else, so when the local g drops, the reading drops with it, newton for newton. This is why the two instruments, asked about the same body, can disagree the moment you travel: they are not quarrelling about physics but answering two different questions. The beam balance answers "how much matter?", a question with a place-independent answer. The spring balance answers "how hard is the pull here?", a question whose answer changes with the here. Table 2 sets the two side by side.' },
    { kind: 'table', caption: 'The two balances, and what each one really reports', head: ['Instrument', 'What it compares or measures', 'Reads out', 'On the moon'], rows: [
      ['beam balance', 'the pull on the load against the pull on standard masses', 'a mass, in kg', 'unchanged — both pans weaken identically'],
      ['spring balance', 'the pull on the load against the stretch of a fixed spring', 'a force, in N', 'reads about one-sixth of the Earth value'],
    ] },
    { kind: 'para', text: 'One more unit belongs in this section because the real world keeps using it at you: the kilogram-force, written kgf. It is defined as the weight of one kilogram in standard Earth gravity, so $1\\ \\text{kgf} = 1 \\times 9.8 = 9.8$ N — the pull you feel from a one-kilogram mass hanging off your hand. Engineers of an older habit printed pressure gauges and material strengths in kgf, and shop language is built on its shadow: when a label says "net weight 5 kg", the label is lying politely about its units — kilograms cannot measure force — and telling the truth about its quantity: it is stating a MASS of 5 kg. The honest Earth weight of those contents is 49 N. You now own the conversion in both directions, and you know which of the two the law of the land expects on a food packet.' },
    { kind: 'callout', tone: 'warn', title: 'The kilo trap: three errors in one word', text: 'Trap one: "my weight is 60 kg" — a category slip; 60 kg is a mass, and its Earth weight is 588 N. Trap two: "the label says weight, so it must be a force" — labels printed in kilograms state mass, whatever word they borrow for it. Trap three: "1 kgf = 1 N" — no; the kilogram-force is 9.8 N, the weight of one kilogram, and conflating the two mis-sizes every answer by nearly a factor of ten.' },

    { kind: 'heading', text: 'The Moon Register: One Traveller, Two Weights' },
    { kind: 'para', text: 'Now make the place-dependence of weight vivid by changing the place in earnest. The moon is a far smaller body than the Earth, and its own surface gravity — the same formula $g = GM/R^2$ evaluated with the moon\u2019s mass and radius in place of the Earth\u2019s — works out to about 1.67 m/s², almost exactly one-sixth of our 9.8. Nothing about the formula changed; only the planet in it did. And since weight is $W = mg$, every weight on the moon is divided by roughly six, while every mass rides along untouched. The moon is thus a natural laboratory for the mass-versus-weight split: it changes one of the two quantities and leaves the other alone, which is precisely the experiment you would design if you wanted to tell them apart.' },
    { kind: 'para', text: 'Send the 60 kg traveller. On Earth, the pull on them is $60 \\times 9.8 = 588$ N, and their bathroom spring scale says so every morning. On the moon, the same 60 kilograms of matter is pulled with only $60 \\times 1.67 = 100.2 \\approx 100$ N — the traveller has lost nearly five hundred newtons of weight without losing a single kilogram of self. The suitcase tells the same story in luggage: your 60 kg case, which presses on your palm with 588 N at home, presses with about 100 N on the moon, exactly as if it had shed fifty of its sixty kilograms — as if the packing had been done for you by the trip itself. Nothing was removed from the case; the moon simply does not pull as hard on what is in it.' },
    { kind: 'figure', caption: 'Mass versus weight on two worlds: the 60 kg traveller keeps 60 kg everywhere, so the beam balance reads 60 kg on Earth and on the moon, while the spring balance reads the local pull — 588 N on Earth, about 100 N on the moon.', svg: pf5NSvg(680, 350, 'Panel comparing mass and weight on Earth and the moon: a 60 kg person has weight 588 N on Earth where g = 9.8 metres per second squared, and about 100 N on the moon where g is about 1.67; a beam balance reads 60 kg in both places, while a spring balance reads 588 N on Earth and about 100 N on the moon.', [
      pf5NTxt(340, 26, 'One traveller, two gravitational registers', 15, cN.tealInk, 'middle', '700'),
      pf5NTxt(340, 44, 'the mass travels unchanged; the weight answers to the local g', 10.5, cN.ink),
      pf5NBox(10, 56, 325, 132, cN.paper, cN.sep, 10),
      pf5NTxt(172, 76, 'EARTH — g = 9.8 m/s²', 11, cN.tealInk, 'middle', '700'),
      pf5NCircle(110, 97, 6, cN.tealInk),
      pf5NLine(110, 103, 110, 136, cN.tealInk, 2.5),
      pf5NLine(110, 136, 100, 158, cN.tealInk, 2.5),
      pf5NLine(110, 136, 120, 158, cN.tealInk, 2.5),
      pf5NLine(110, 112, 96, 124, cN.tealInk, 2),
      pf5NLine(110, 112, 124, 124, cN.tealInk, 2),
      pf5NLine(80, 162, 160, 162, cN.ink, 1.5, '6 4'),
      pf5NTxt(120, 180, 'mass 60 kg', 10, cN.ink),
      pf5NBox(181, 96, 98, 22, cN.panel, cN.red, 11),
      pf5NTxt(230, 111, 'weight 588 N', 10.5, cN.red, 'middle', '700'),
      pf5NBox(345, 56, 325, 132, cN.paper, cN.sep, 10),
      pf5NTxt(517, 76, 'MOON — g ≈ 1.67 m/s²', 11, cN.tealInk, 'middle', '700'),
      pf5NCircle(455, 97, 6, cN.tealInk),
      pf5NLine(455, 103, 455, 136, cN.tealInk, 2.5),
      pf5NLine(455, 136, 445, 158, cN.tealInk, 2.5),
      pf5NLine(455, 136, 465, 158, cN.tealInk, 2.5),
      pf5NLine(455, 112, 441, 124, cN.tealInk, 2),
      pf5NLine(455, 112, 469, 124, cN.tealInk, 2),
      pf5NLine(425, 162, 505, 162, cN.ink, 1.5, '6 4'),
      pf5NTxt(465, 180, 'mass 60 kg', 10, cN.ink),
      pf5NBox(521, 96, 112, 22, cN.panel, cN.red, 11),
      pf5NTxt(577, 111, 'weight ≈ 100 N', 10.5, cN.red, 'middle', '700'),
      pf5NBox(10, 200, 325, 132, cN.paper, cN.sep, 10),
      pf5NTxt(172, 220, 'BEAM BALANCE — MEASURES MASS (kg)', 10.5, cN.tealInk, 'middle', '700'),
      pf5NLine(110, 248, 110, 304, cN.ink, 2.5),
      pf5NLine(90, 304, 130, 304, cN.ink, 2.5),
      pf5NLine(58, 248, 162, 248, cN.ink, 2.5),
      pf5NLine(72, 248, 72, 266, cN.ink, 1.5),
      pf5NLine(148, 248, 148, 266, cN.ink, 1.5),
      pf5NBox(56, 266, 32, 9, cN.panel2, cN.orange, 3),
      pf5NBox(132, 266, 32, 9, cN.panel2, cN.orange, 3),
      pf5NCircle(72, 259, 6, cN.orange, cN.ink, 2),
      pf5NBox(141, 250, 14, 16, cN.panel, cN.amber, 2),
      pf5NTxt(248, 258, 'on Earth: reads 60 kg', 10, cN.ink),
      pf5NTxt(248, 282, 'on the moon: reads 60 kg', 10, cN.ink),
      pf5NTxt(248, 314, 'mass is place-independent', 9.5, cN.tealInk, 'middle', '700'),
      pf5NBox(345, 200, 325, 132, cN.paper, cN.sep, 10),
      pf5NTxt(517, 220, 'SPRING BALANCE — MEASURES WEIGHT (N)', 10.5, cN.tealInk, 'middle', '700'),
      pf5NLine(430, 232, 430, 240, cN.ink, 2),
      `<path d="M 430 240 l 7 4 l -14 5 l 14 5 l -14 5 l 14 5 l -7 4" fill="none" stroke="#166534" stroke-width="2"/>`,
      pf5NBox(404, 268, 52, 34, cN.paper, cN.ink, 6),
      pf5NTxt(430, 290, '588 N', 11, cN.red, 'middle', '700'),
      pf5NTxt(430, 322, 'on Earth', 9.5, cN.ink),
      pf5NLine(604, 232, 604, 240, cN.ink, 2),
      `<path d="M 604 240 l 6 1 l -12 1 l 12 1 l -6 2" fill="none" stroke="#166534" stroke-width="2"/>`,
      pf5NBox(571, 245, 66, 34, cN.paper, cN.ink, 6),
      pf5NTxt(604, 267, '≈ 100 N', 11, cN.red, 'middle', '700'),
      pf5NTxt(604, 322, 'on the moon', 9.5, cN.ink),
      pf5NTxt(517, 322, 'local g decides', 9.5, cN.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 2 arranges the whole section into four quadrants, and each quadrant is one honest reading. The top row is the traveller: the same 60 kg of matter stands on Earth (where the pull is 588 N) and on the moon (where it is about 100 N), and the mass label does not change between the pictures — only the red weight chip does. The bottom row is the hardware verdict. The beam balance, asked twice, answers 60 kg and 60 kg: its two pans weaken identically in the moon\u2019s weaker gravity, the beam levels at the same place, and the instrument cannot tell you have travelled. The spring balance, asked twice, answers 588 N and about 100 N: its spring stretches for the local pull, and the local pull is one-sixth of what it was. Two questions, two instruments, two answers — and no contradiction anywhere in the picture.' },
    { kind: 'para', text: 'Notice, too, what the beam balance\u2019s stubbornness really is: experimental evidence, not definition. Nothing in the meaning of mass FORCES a balance to read the same on the moon; it reads the same because the comparison of pulls happens to cancel the local g out, and that cancellation works only because gravitational pull is strictly proportional to mass — the very proportionality that made the falling mass cancel in the derivation. The two halves of this lesson are one fact seen twice: gravity pulls in exact proportion to the matter, so matter-for-matter comparisons (a beam balance) and force-per-mass ratios (a falling body\u2019s acceleration) both come out independent of the body. When lesson 5.1 said gravitational mass equals inertial mass, this is the equality being spent.' },

    { kind: 'heading', text: 'Free Fall: the Weight You Cannot Feel' },
    { kind: 'para', text: 'A body is in FREE FALL when gravity is the only force acting on it — nothing holds it up, nothing drags it back, no hand, no floor, no parachute. The derivation of this lesson already tells you what free fall is like: the body accelerates downward at exactly g, and it does so whatever its mass, because the mass cancelled. So a 5 kg stone and a 60 kg daredevil, stepping off the same high ledge at the same moment, gain speed in lockstep — 9.8 m/s more every second for each of them — until something other than gravity intervenes. Free fall is not a special case of motion reserved for dropped balls; it is the natural state of every body that gravity has temporarily to itself.' },
    { kind: 'para', text: 'Why, then, do you never feel your weight while falling, when falling is the one time gravity has you entirely to itself? The answer belongs to the free-body ledger you learned to keep in chapter 4 (pf-the-free-body-ledger). Standing still, you carry two forces: your weight downward, and the floor\u2019s normal reaction pushing up. What you FEEL as "my weight" is not the gravitational pull at all — you cannot feel gravity directly, because it accelerates every part of you alike — but the floor\u2019s push, transmitted up through your heels, your knees, your spine. In free fall there is no floor pushing back, and so the feeling vanishes: every part of you falls together, nothing presses on anything, and the sensation is weightlessness. Drop with a ball in your hand and your hand no longer needs to hold the ball up; the ball falls with you, pressing on your palm with nothing at all.' },
    { kind: 'callout', tone: 'insight', title: 'Free fall is the weight you cannot feel', text: 'You never feel gravity itself; you feel the forces that RESIST gravity — floors, seats, spring scales. Free fall removes every resister, so the sensation of weight disappears exactly when the gravitational pull is doing its purest work. Weightlessness is not the absence of gravity; it is the absence of anything to push back against it.' },
    { kind: 'callout', tone: 'warn', title: 'Weightless does not mean gravity-less', text: 'A body in free fall is being pulled at full strength — that pull is the very force accelerating it at g. "Weightless" names a sensation, not a field condition: nothing pushes back, so no reading appears on a spring balance travelling with you. The moment you conclude that gravity has switched off somewhere above the floor, reread the ledger: weight still acts, the reaction does not.' },
    { kind: 'para', text: 'The full story of weightlessness — its physics, its orbital career, its use aboard satellites — belongs to lesson 5.5 (pf-g-variation-and-satellites), and this lesson hands it over with only a teaser: a satellite is a body in permanent free fall, falling toward the Earth without ever reaching the ground, and its astronauts float for exactly the reason the dropped ball presses on nothing. Even nearer home, the taster is enough: stand in a lift that accelerates downward and the floor pushes on you with less than your full weight, so you feel lighter; the faster the drop, the lighter the feeling; at free fall itself the feeling reaches zero. Apparent weight is a lesson 5.5 and 5.4 conversation — for now the point stands that weight is a pull you normally feel only by proxy.' },

    { kind: 'heading', text: 'The Register in Action: Three Worked Examples' },
    { kind: 'para', text: 'Three worked examples close the teaching, one for each skill this lesson owns: evaluating g from first constants, weighing a traveller across two worlds, and pricing luggage on the moon. Each solution is written the way an examiner wants to read it — split the job, take each piece, check the result against a sanity line. Follow them with a pencil; the numbers are small and every one of them is a register number you will meet again.' },
    { kind: 'example', title: 'g from G, digit by digit', steps: [
      'Split: the quotient $g = GM/R^2$ has a numerator $GM$ and a denominator $R^2$ — build each in scientific notation first, then divide.',
      'Take the numerator: $GM = 6.67 \\times 10^{-11} \\times 6 \\times 10^{24} = 40.02 \\times 10^{13} = 4.002 \\times 10^{14}$.',
      'Take the denominator: $R^2 = (6.4 \\times 10^6)^2 = 40.96 \\times 10^{12} = 4.096 \\times 10^{13}$.',
      'So, $g = 4.002 \\times 10^{14} \\div 4.096 \\times 10^{13} = 0.977 \\times 10 = 9.77$ m/s², which the register quotes as 9.8 m/s².',
      'Check: the near-agreement of 40.02 and 40.96 is why g is a single-digit number at all — the Earth\u2019s mass and radius almost cancel each other\u2019s powers of ten.',
    ], answer: 'g = 9.77 ≈ 9.8 m/s²' },
    { kind: 'para', text: 'The check line deserves a second read, because it is a habit rather than a remark. When two big numbers nearly cancel, the answer is small and you should expect it to be; when they do not, expect drama. The Earth\u2019s radius squared happens to sit within two and a half percent of its mass times G, in units of ten-to-the-thirteen — which is another way of saying that a planet the size of the Earth, made of the stuff the Earth is made of, must have a surface gravity near ten. Astronomers run this exact expectation in reverse every time they estimate a far-off planet\u2019s pull from its size and heft.' },
    { kind: 'example', title: 'The 60 kg traveller, on Earth and on the moon', steps: [
      'Split: two registers to weigh the traveller in — Earth, where $g = 9.8$ m/s², and the moon, where $g \\approx 1.67$ m/s².',
      'Take the mass first: 60 kg of matter, the same 60 kg in both places — mass is place-independent, so it is written down once and trusted.',
      'Now, the Earth weight: $W = mg = 60 \\times 9.8 = 588$ N.',
      'So, the moon weight: $W = 60 \\times 1.67 = 100.2 \\approx 100$ N — about one-sixth of the Earth reading.',
      'Check: the beam balance reads 60 kg in both places; only the spring balance, which answers to the local pull, changes its tune.',
    ], answer: 'Earth 588 N; moon ≈ 100 N; mass 60 kg everywhere' },
    { kind: 'para', text: 'The example\u2019s architecture is the lesson\u2019s architecture: write the mass once, write the weight twice, and let the two weights differ while the mass stands still. Every examination question in this territory is some permutation of that pattern — given the mass and the place, find the weight; given the weight and the place, find the mass; given two weights, find the ratio of the two g\u2019s. The traveller of the example carries all three answers on their person, and so now do you.' },
    { kind: 'example', title: 'A 5 kg suitcase on the moon', steps: [
      'Split: the case keeps its mass — 5 kg — wherever it goes; only the local g changes.',
      'Take the Earth reading: on the ground the case presses on your hand with $W = 5 \\times 9.8 = 49$ N.',
      'Now, the moon reading: $W = 5 \\times 1.67 = 8.35$ N.',
      'So, the five-kilogram case presses on your moon hand more lightly than a single one-kilogram mass would press on Earth (9.8 N) — luggage that seems to have gone on a diet without losing any contents.',
      'Check: $8.35 \\div 49 \\approx 0.17$, the same one-sixth-ish ratio as every other Earth-to-moon weight comparison, because the ratio of the g\u2019s is the ratio of the weights.',
    ], answer: '8.35 N on the moon (49 N on Earth)' },
    { kind: 'para', text: 'The check line generalises into a rule worth stating aloud: when the mass is fixed, weights scale exactly as the local g\u2019s. The moon\u2019s 1.67 stands to Earth\u2019s 9.8 as roughly one to six, so every moon weight is about one-sixth of its Earth weight — the bag, the traveller, the suitcase, the rocket. No body has to be weighed twice to know its moon weight; weigh it once on Earth and divide by six, to the honesty of this register. That is the practical meaning of "weight is place-dependent": it is dependent through one number only, and the number is g.' },

    { kind: 'heading', text: 'Where the Pull Goes Next' },
    { kind: 'para', text: 'This lesson took the universal law of 5.1 and cashed it at the surface: $g = GM/R^2 = 9.77 \\approx 9.8$ m/s², with the falling mass cancelled and every body falling alike. It then split the two quantities that g glues together — mass, the place-independent count of matter in kilograms; weight, the place-dependent pull in newtons, $W = mg$ — and proved the split observable, from the moon\u2019s 1.67 m/s² register to the beam balance that cannot tell you have travelled while the spring balance can. The tour ended with free fall, where the pull you cannot feel is the only force there is. But weight, once computed, does not stay abstract for long: it is a pull that presses on whatever holds you up, and the same 588 N of traveller is a very different proposition standing on a snowfield than on a stiletto heel. How hard a push acts per unit of area — pressure — is the question the next lesson takes up in full: Thrust, Pressure and Hydrostatics (pf-thrust-pressure-and-hydrostatics). The newton you learned to count today becomes, tomorrow, a newton divided by square metres.' },

    { kind: 'terms', items: [
      { term: 'acceleration due to gravity (g)', def: 'The acceleration every freely falling body acquires at a given place; at the Earth\u2019s surface, g = 9.77 ≈ 9.8 m/s² in this book\u2019s register.' },
      { term: 'g = GM/R²', def: 'The surface value of g computed from the universal law: G times the planet\u2019s mass, divided by the square of its radius. The falling body\u2019s own mass cancels and never appears.' },
      { term: 'mass', def: 'The quantity of matter in a body; a scalar in kilograms, measured on a beam balance, and the same everywhere in the universe.' },
      { term: 'weight', def: 'The gravitational pull on a body; a vector in newtons, equal to W = mg, directed toward the centre of the attracting body, and different from place to place.' },
      { term: 'kilogram-force (kgf)', def: 'The weight of one kilogram in standard Earth gravity: 1 kgf = 9.8 N. An engineering unit; physics prefers the newton, which does not change with place.' },
      { term: 'free fall', def: 'Motion under gravity alone, with no other force acting. Every body in free fall at a given place accelerates at the local g, whatever its mass.' },
      { term: 'spring balance', def: 'An instrument that measures weight by the stretch of a fixed spring, calibrated in newtons; its reading changes with the local g.' },
      { term: 'beam balance', def: 'An instrument that measures mass by matching the pull on the load against the pull on standard masses; its reading is place-independent because both pans weaken identically.' },
      { term: 'weightlessness', def: 'The sensation of free fall: gravity still acts, but nothing pushes back, so no contact force is felt. The full orbital story belongs to lesson 5.5.' },
      { term: 'the cancellation', def: 'The step from $ma = GmM/R^2$ to $a = GM/R^2$: the falling mass appears on both sides and divides out, so all masses fall with the same acceleration.' },
      { term: 'the real register', def: 'This chapter\u2019s constants: G = 6.67 × 10⁻¹¹ N m²/kg², M = 6 × 10²⁴ kg, R = 6.4 × 10⁶ m, g = 9.8 m/s² — the honest values, stated openly in place of chapter 4\u2019s g = 10.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How this lesson is examined', text: 'Three question families dominate. Derive-and-evaluate: quote $g = GM/R^2$, show the cancellation of m, and insert the constants to reach 9.77 ≈ 9.8 m/s² — the unit marks live in the powers of ten. Define-and-distinguish: mass versus weight in a table or a paragraph, with the instrument row (beam reads kg, spring reads N) and the conversion 1 kgf = 9.8 N. Two-place arithmetic: 5 kg → 49 N, 60 kg → 588 N on Earth; divide by six on the moon (≈ 100 N, 8.35 N) — and always name the quantity your answer lives in, newtons for weight, kilograms for mass.' },
    { kind: 'quiz', items: [
      { q: 'A planet identical to Earth but with twice the mass. At its surface, the acceleration of free fall:', options: [
        'has quartered, because the inverse-square law divides by four',
        'stays near 9.8 m/s², since surface g depends only on the radius',
        'has doubled to 19.6 m/s², since g = GM/R² grows in step with M',
        'has halved to 4.9 m/s², because the extra mass must share its pull around',
      ], answer: 2, explain: 'Surface g is set by g = GM/R²: doubling the planet\u2019s mass M while the radius R stands still multiplies g by exactly two, and 2 × 9.8 = 19.6 m/s². The square in the inverse-square law sits on R only; the mass enters once, linearly — one factor of M, never M squared.' },
      { q: 'A 60 kg astronaut travels to the moon. Which statement is exactly right?', options: [
        'mass and weight both stay unchanged',
        'mass drops to about 10 kg, and the weight stays 588 N',
        'mass drops to about 10 kg, and the weight drops to about 100 N',
        'mass stays 60 kg, while the weight drops from 588 N to about 100 N',
      ], answer: 3, explain: 'Mass is the quantity of matter and ignores place: still 60 kg. Weight is the local pull, W = mg, and the moon\u2019s g ≈ 1.67 m/s² is about one-sixth of Earth\u2019s 9.8, so 60 × 1.67 ≈ 100 N. A beam balance would still read 60 kg there; only the spring balance changes.' },
      { q: 'The Earth weight of a 5 kg bag of rice (g = 9.8 m/s²) is about:', options: [
        '49 N, from W = mg = 5 × 9.8',
        '5 N, one newton for each kilogram of rice',
        '9.8 N, the weight of a single kilogram',
        '50 N, using the rounded school value g = 10 m/s²',
      ], answer: 0, explain: 'Weight is mass times the local g: W = mg = 5 × 9.8 = 49 N in this chapter\u2019s real-constant register. The 5 N option reads the mass\u2019s number and renames its unit; 9.8 N would be a one-kilogram bag; and 50 N borrows chapter 4\u2019s rounding — honest there, but this chapter quotes real constants, so 49 N stands.' },
      { q: 'One kilogram-force (1 kgf) equals:', options: [
        '1 N — the two units are two names for the same pull',
        '9.8 N — the Earth weight of a 1 kg mass',
        '98 N — the pull on ten kilograms of matter',
        'about 0.102 N — one newton shared out over a kilogram',
      ], answer: 1, explain: 'The kilogram-force is defined as the weight of one kilogram in standard Earth gravity: 1 kgf = 1 kg × 9.8 m/s² = 9.8 N. It survives on engineering gauges and in shop language; physics prefers the newton, which is place-independent and needs no planet to define it.' },
      { q: 'A 60 kg person stands on the moon (g ≈ 1.67 m/s²). Their weight there is about:', options: [
        '588 N — the moon attracts the same mass just as strongly',
        'zero, because the moon has no atmosphere to press down with',
        '100 N — about one-sixth of the Earth weight of 588 N',
        '353 N — sixty percent of the Earth weight',
      ], answer: 2, explain: 'On the moon W = mg = 60 × 1.67 ≈ 100 N. The pull is perfectly real — the moon has its own mass and radius, giving g ≈ 1.67 m/s², about one-sixth of Earth\u2019s — but far weaker than Earth\u2019s. So the spring balance reads about 100 N, while the beam balance still reads 60 kg.' },
    ] },
    { kind: 'exercises', title: 'Practice — mass, weight and g', sets: [
      { level: 'L1', questions: [
        { q: 'In one sentence each, state what mass measures and what weight measures, name the unit of each, and say which of the two changes when you change planets.', solution: [
          'Split: the answer has two halves — the quantity of matter, and the pull on that matter.',
          'Take mass: the quantity of matter in the body, a scalar measured in kilograms (kg) on a beam balance.',
          'Take weight: the gravitational pull on that matter, a vector measured in newtons (N) with $W = mg$.',
          'So, only the weight changes with place — swap planets and $g$ changes, but the kilograms do not.',
          'Check: this lesson\u2019s 60 kg traveller keeps 60 kg everywhere, while the pull drops from 588 N to about 100 N on the moon.',
        ], answer: 'mass = quantity of matter, in kg, place-independent; weight = gravitational pull, in N = mg, place-dependent' },
        { q: 'A shop label reads "net weight: 5 kg". (i) Which quantity is the label really stating? (ii) What is the honest Earth weight of the contents, in newtons? (iii) What would the same label read on the moon?', solution: [
          'Split: three small jobs — name the quantity, convert honestly, then replay the label on the moon.',
          'Take (i): kilograms are the unit of mass, so the label states a mass — commerce speaks the language of balances, whatever word it prints.',
          'Take (ii): the honest Earth weight is $W = 5 \\times 9.8 = 49$ N.',
          'So, (iii): on the moon the same contents still mass 5 kg, and the printed label would read exactly the same "5 kg" — a mass statement cares nothing for location.',
          'Check: the moon weight would be $5 \\times 1.67 = 8.35$ N, but no label printed in kilograms ever shows that number.',
        ], answer: '(i) a mass; (ii) 49 N; (iii) still "5 kg" — mass is place-independent' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the Earth weight of (i) a 5 kg bag of rice and (ii) a 60 kg adult, using g = 9.8 m/s², and state the ratio of the two weights.', solution: [
          'Split: two direct readings of $W = mg$ with the same $g$, then one ratio.',
          'Take (i): $W = 5 \\times 9.8 = 49$ N.',
          'Take (ii): $W = 60 \\times 9.8 = 588$ N.',
          'So, the adult is pulled on with $588 \\div 49 = 12$ times the force on the bag — twelve times the mass at the same g.',
          'Check: weight tracks mass exactly when g is fixed, which is the beam balance\u2019s whole philosophy in one line.',
        ], answer: '(i) 49 N; (ii) 588 N; ratio 12 : 1' },
        { q: 'The same 5 kg bag of rice is flown to the moon, where g ≈ 1.67 m/s². Find (i) its mass there and (ii) its weight there.', solution: [
          'Split: mass first — it does not change — then the local weight.',
          'Take (i): the bag is still 5 kg of rice; mass travels untouched.',
          'Take (ii): $W = 5 \\times 1.67 = 8.35$ N.',
          'So, the bag that pressed with 49 N at home presses with 8.35 N on the moon.',
          'Check: $8.35 \\div 49 \\approx 0.17 \\approx 1/6$, the familiar Earth-to-moon ratio of the g\u2019s.',
        ], answer: 'mass 5 kg; weight 8.35 N' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the acceleration of free fall at the Earth\u2019s surface from the register constants G = 6.67 × 10⁻¹¹ N m²/kg², M = 6 × 10²⁴ kg and R = 6.4 × 10⁶ m, and say why the answer is usually quoted as 9.8 m/s².', solution: [
          'Split: build the numerator $GM$, square the radius, then divide — each piece in scientific notation.',
          'Take the numerator: $GM = 6.67 \\times 10^{-11} \\times 6 \\times 10^{24} = 4.002 \\times 10^{14}$.',
          'Take the denominator: $R^2 = (6.4 \\times 10^6)^2 = 4.096 \\times 10^{13}$.',
          'So, $g = 4.002 \\times 10^{14} \\div 4.096 \\times 10^{13} = 9.77$ m/s².',
          'Check: the register rounds 9.77 to 9.8 m/s² because the real g varies from 9.78 to 9.83 over the Earth — a variation lesson 5.5 owns — so the last digit of 9.77 is more precision than the constants carry.',
        ], answer: 'g = 9.77, quoted as ≈ 9.8 m/s²; the rounding is honest because real g varies 9.78–9.83 from place to place' },
        { q: 'A 60 kg astronaut makes the Earth-to-moon trip. Compute their weight in both places and the ratio of the two readings, and state which of their two instruments — beam balance or spring balance — changes its reading.', solution: [
          'Split: one mass, two gravitational registers; then a ratio; then the instrument verdict.',
          'Take Earth: $W = 60 \\times 9.8 = 588$ N.',
          'Take moon: $W = 60 \\times 1.67 = 100.2 \\approx 100$ N.',
          'So, the ratio is $588 \\div 100.2 \\approx 5.9$, about six to one — the moon pulls with roughly a sixth of Earth\u2019s strength.',
          'Check: the beam balance still reads 60 kg, because its two pans weaken identically; the spring balance is the one that answers to the local pull and changes its reading.',
        ], answer: 'Earth 588 N, moon ≈ 100 N, ratio ≈ 5.9 : 1; only the spring balance changes', figures: [{ caption: 'One scale, two weights: the 60 kg mass pulls with 588 N on Earth and about 100 N on the moon — bars drawn to the same scale, a ratio of about 5.9 : 1.', svg: pf5NSvg(340, 192, 'Bar chart comparing the weight of a 60 kg mass on Earth and the moon: bars drawn to one scale, Earth 588 N and moon about 100 N, a ratio of about 5.9 to 1.', [
          pf5NTxt(170, 22, 'Earth weight vs moon weight', 12, cN.tealInk, 'middle', '700'),
          pf5NTxt(24, 42, 'Earth: 60 kg × 9.8 m/s²', 10, cN.ink, 'start'),
          pf5NBox(24, 54, 250, 18, cN.panel2, cN.orange, 3),
          pf5NTxt(282, 68, '588 N', 10.5, cN.ink, 'start', '700'),
          pf5NTxt(24, 100, 'Moon: 60 kg × 1.67 m/s²', 10, cN.ink, 'start'),
          pf5NBox(24, 112, 43, 18, cN.panel, cN.tealInk, 3),
          pf5NTxt(75, 126, '≈ 100 N', 10.5, cN.ink, 'start', '700'),
          pf5NTxt(170, 158, '588 : 100 ≈ 5.9 : 1 — about one-sixth', 9.5, cN.tealInk, 'middle', '700'),
          pf5NTxt(170, 181, 'bar lengths drawn to the same scale', 9, cN.ink),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Convert into newtons: (i) 5 kgf, (ii) 60 kgf. (iii) Express the Earth weight of the 60 kg traveller in kilogram-force.', solution: [
          'Split: one conversion factor does all three jobs — 1 kgf = 9.8 N, the weight of one kilogram in Earth gravity.',
          'Take (i): $5 \\text{ kgf} = 5 \\times 9.8 = 49$ N.',
          'Take (ii): $60 \\text{ kgf} = 60 \\times 9.8 = 588$ N.',
          'So, (iii): the traveller\u2019s Earth weight of 588 N is exactly 60 kgf — the kilogram-force is the unit bathroom language already speaks.',
          'Check: the three numbers simply rename the W = mg table of this lesson — a kgf counts kilograms of pull.',
        ], answer: '(i) 49 N; (ii) 588 N; (iii) 60 kgf' },
        { q: 'You pack a beam balance and a spring balance for a moon expedition, plus one standard 5 kg mass. State what each instrument reads for the standard mass (i) on Earth and (ii) on the moon, and explain the difference in one line each.', solution: [
          'Split: two instruments, two principles — comparison of pulls against measurement of a pull.',
          'Take the beam balance: it matches the pull on the load with the pull on standard masses in the other pan. On the moon both pulls weaken by the same factor, so it still levels at 5 kg.',
          'Take the spring balance: it measures the pull itself against a fixed spring, so on the moon it reads $5 \\times 1.67 = 8.35$ N, down from 49 N on Earth.',
          'So, (i) on Earth: beam reads 5 kg, spring reads 49 N. (ii) On the moon: beam reads 5 kg, spring reads 8.35 N.',
          'Check: the two readings come apart exactly when g changes — the beam answers "how much matter?", the spring answers "how hard is the local pull?".',
        ], answer: 'Earth: beam 5 kg, spring 49 N; moon: beam still 5 kg, spring 8.35 N' },
      ] },
      { level: 'L5', questions: [
        { q: 'Planet X has twice the Earth\u2019s mass and the same radius. (i) Find its surface value of g. (ii) Find the weight of a 60 kg explorer standing there.', solution: [
          'Split: scale g first from $g = GM/R^2$, then weigh the explorer on the result.',
          'Take (i): g grows in step with the planet\u2019s mass, so $g_X = 2 \\times 9.8 = 19.6$ m/s² — the radius is unchanged, so nothing else in the formula moves.',
          'Take (ii): $W = 60 \\times 19.6 = 1176$ N.',
          'So, the explorer who weighs 588 N at home weighs 1176 N on X — twice the pull, from a planet of twice the mass.',
          'Check: the doubling and the explorer\u2019s own 60 kg are independent — weight inherits one factor from the planet (through g) and one from the body (through m).',
        ], answer: '(i) g = 19.6 m/s²; (ii) W = 1176 N' },
        { q: 'On planet X (g = 19.6 m/s²), a 5 kg rock and a 60 kg boulder are released together from rest, side by side. Compare their accelerations, and justify the comparison from the formula for g.', solution: [
          'Split: the everyday instinct says "the boulder first, it is heavier"; the formula says to check what happens to m.',
          'Take the derivation: on any planet the falling acceleration is $a = GM/R^2 = g$, because the body\u2019s own mass cancels from $ma = GmM/R^2$.',
          'So, both accelerate at 19.6 m/s², gaining the same speed in the same time, side by side all the way down.',
          'Check: the boulder does feel twelve times the force — 1176 N against $5 \\times 19.6 = 98$ N — but it also carries twelve times the mass to be moved, and the two twelves cancel.',
          'Hence, the fall-together law: gravity is impartial, and no mass outsprints another.',
        ], answer: 'both fall at 19.6 m/s² — the falling mass cancels, so neither body outsprints the other', figures: [{ caption: 'The twin drop on the doubled-mass planet: released together, the 5 kg stone and the 60 kg boulder accelerate equally at 19.6 m/s², because the falling mass cancels from g = GM/R².', svg: pf5NSvg(340, 200, 'Two masses, 5 kg and 60 kg, released together fall with the same acceleration g; the equal downward arrows show that the falling mass cancels from the formula for g.', [
          pf5NTxt(170, 20, 'The twin drop: released together', 11, cN.tealInk, 'middle', '700'),
          pf5NCircle(110, 76, 10, cN.panel2, cN.orange, 2.5),
          pf5NTxt(110, 102, '5 kg', 10, cN.ink, 'middle', '700'),
          pf5NCircle(230, 76, 24, cN.panel2, cN.orange, 2.5),
          pf5NTxt(230, 80, '60 kg', 9.5, cN.ink, 'middle', '700'),
          pf5NArrow(110, 113, 110, 158, cN.teal, 3),
          pf5NArrow(230, 113, 230, 158, cN.teal, 3),
          pf5NTxt(128, 138, 'a = g', 9.5, cN.tealInk, 'start', '700'),
          pf5NTxt(248, 138, 'a = g', 9.5, cN.tealInk, 'start', '700'),
          pf5NTxt(170, 184, 'equal g for every mass — m cancels', 9.5, cN.tealInk, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Retell the derivation of g = GM/R² in your own four lines — from the universal law and the second law to the surface value — and state clearly why the falling body\u2019s mass disappears from the result.', solution: [
          'Take the law: the Earth pulls a falling mass $m$ with $F = GmM/R^2$, where $M$ and $R$ are the Earth\u2019s mass and radius.',
          'Take the motion: that pull is the net force on a freely falling body, so the second law gives $F = ma$.',
          'Now, equate and cancel: $ma = GmM/R^2$, the $m$ on the left cancels the $m$ on the right, and $a = GM/R^2 \\equiv g$.',
          'So, $g = 6.67 \\times 10^{-11} \\times 6 \\times 10^{24} \\div (6.4 \\times 10^6)^2 = 9.77 \\approx 9.8$ m/s².',
          'Hence, the mass disappears because gravity pulls on matter in exact proportion to its amount, while matter resists acceleration in the same proportion — the pull grows and the sluggishness grows together, and the two cancel to the last digit.',
        ], answer: 'g = GM/R² = 9.77 ≈ 9.8 m/s²; the falling m cancels because gravitational pull and resistance to acceleration are both proportional to mass' },
        { q: 'The two-balance puzzle. A 60 kg mass is weighed on a beam balance and on a spring balance, first on Earth and then on the moon. State all four readings, with units, and explain in one line why the two instruments disagree about the trip.', solution: [
          'Split: four readings — two instruments, two places.',
          'Take Earth: the beam reads 60 kg, and the spring reads $60 \\times 9.8 = 588$ N.',
          'Take moon: the beam still reads 60 kg — both its pans weaken identically in the weaker gravity — while the spring reads $60 \\times 1.67 \\approx 100$ N.',
          'So, the four readings: 60 kg, 588 N on Earth; 60 kg, about 100 N on the moon.',
          'Check: the instruments disagree about the trip because they answer different questions — quantity of matter in kilograms, which is place-blind, against the local pull in newtons, which is place-aware.',
        ], answer: 'Earth: beam 60 kg, spring 588 N; moon: beam 60 kg, spring ≈ 100 N' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.2 — from docs/research/pf-ch05-wip/part-pf503.ts */
/* ================================================================== */

const cO = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fO = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf5OSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf5OTxt = (x: number, y: number, s: string, size = 13, color = cO.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fO}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf5OLine = (x1: number, y1: number, x2: number, y2: number, color = cO.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf5OBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf5OCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf5OArrow = (x1: number, y1: number, x2: number, y2: number, color = cO.ink, w = 2.5): string =>
  pf5OLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf503: Lesson = {
  id: 'pf-thrust-pressure-and-hydrostatics',
  number: '5.3',
  title: 'Thrust, Pressure and Hydrostatics',
  concepts: ['thrust', 'pressure', 'the pascal', 'hydrostatic pressure', 'P = rho g h', "Pascal's law", 'hydraulic press'],
  objectives: [
    'Define thrust and pressure, keep them apart as force and force-per-area, and quote the unit exactly as 1 Pa = 1 N/m²',
    'Compute the pressure under a body resting on each of its faces, using the 2.5 kg brick and its 1225/2450/4900 Pa ladder as the anchor register',
    'Derive and apply P = ρgh, computing hydrostatic pressure at 1 m, 5 m and 10 m (9800, 49000 and 98000 Pa) and arguing that depth alone decides it',
    'Use the half-depth average pressure to find the total force on a vertical dam wall (9.8 × 10⁶ N on the 20 m wide wall), and explain the dam\u2019s thick-based profile',
    'Apply Pascal\u2019s law to a hydraulic press, showing how a 10:1 area ratio turns a 50 N input into a 500 N output, and state the travel trade that conserves work',
  ],
  prerequisites: ['pf-mass-weight-and-g'],
  sources: ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
  blocks: [
    { kind: 'heading', text: 'From Weight to the Area It Lands On' },
    { kind: 'para', text: 'Lesson 5.2 (Mass, Weight and g, pf-mass-weight-and-g) closed with a number in hand: near the Earth\u2019s surface, every kilogram of matter is pulled down with a force fixed by the register value g = 9.8 m/s², so the 2.5 kg brick that anchors this lesson weighs exactly 24.5 N. That lesson settled what the pull is and how big it is; it deliberately left unanswered a question that everyday life asks constantly — what does the pull DO to the thing underneath it? A weight is a force, and a force delivered to a surface is felt by that surface, but \u201cfelt\u201d is not a single quantity. The same force can crush one surface and barely register on another, and the difference between those two outcomes is the subject of this lesson. When a force presses on an area, physics needs a word for how hard each unit of that area is worked. The word is pressure, and it is the hinge on which the whole second half of this chapter turns.' },
    { kind: 'para', text: 'The plan follows one force — a weight, delivered to a surface — through three widening scenes. First the delivery itself: thrust, the force acting normally on a surface, and pressure, the thrust shared over the area it lands on, measured in pascals. A single brick, rested on each of its three faces in turn, will show that the same 24.5 N can arrive as 1225, 2450 or 4900 Pa — the area decides, nothing else. Second, the scene moves inside a liquid: hydrostatic pressure, which at a depth of 1 m in water already reads 9800 Pa, and which depends on depth and on nothing else — a fact with a dam\u2019s worth of consequences, and we will compute that dam\u2019s 9.8 × 10⁶ N honestly. Third, pressure squeezed into an enclosed fluid: Pascal\u2019s law, which lets a 10:1 pair of pistons turn 50 N into 500 N — the trick behind hydraulic brakes and garage lifts. One register note before we begin: throughout this chapter g keeps the value 9.8 m/s² that lesson 5.2 derived from the universal law (pf-the-universal-law), and water keeps the density ρ = 1000 kg/m³ — every number below leans on those two pins.' },

    { kind: 'heading', text: 'Thrust: The Force a Surface Feels' },
    { kind: 'para', text: 'Begin with the force itself, before any division by area. When two bodies touch, the contact force one exerts on the other splits into a component along the shared surface — that is friction\u2019s business — and a component perpendicular to it. The perpendicular part, the push straight into the surface, is called the thrust. Stand still, and the floor receives your weight as a thrust delivered straight down into its substance; drive a thumbtack, and the pin receives the hammer\u2019s blow as a thrust along its own axis. Thrust is not a new species of force: it is an ordinary force, in ordinary newtons, wearing the name that records its geometry — it meets the surface at right angles, normally, and presses.' },
    { kind: 'callout', tone: 'definition', title: 'Thrust — the working definition', text: 'The thrust on a surface is the force acting on it normal (perpendicular) to the surface. Thrust is measured in newtons and is a vector whose direction is the normal direction. In this lesson\u2019s examples the thrust is usually a weight — the surface lies horizontal and the weight presses straight down — but the definition runs at any orientation: whatever the tilt of the surface, the thrust is the component of the contact force that goes through the surface, not along it.' },
    { kind: 'para', text: 'Because thrust is a force, it can be audited exactly like one, and the free-body ledger you built in chapter 4 (pf-the-free-body-ledger) is the right tool. When this lesson\u2019s brick rests on the floor, two entries appear in the brick\u2019s ledger: the Earth\u2019s pull of 24.5 N downward, and the floor\u2019s normal push of 24.5 N upward — equal and opposite because the brick is in equilibrium. The floor\u2019s ledger sees the same pair from the other side: it is thrust upon, normally, by exactly the weight it carries. Notice the pleasing symmetry of the language — the floor\u2019s normal reaction on the brick and the brick\u2019s thrust on the floor are the two halves of one contact interaction, and each is perpendicular to the shared surface. Thrust is simply the name for that perpendicular delivery, whichever side of the contact you keep the ledger from.' },
    { kind: 'para', text: 'What is new in this lesson is not the force but the question asked about it. Two surfaces can receive the very same thrust and be worked completely differently by it. A hiking boot and a snowshoe can carry the same walker, the same weight, the same thrust — and one of them sinks into the drift while the other walks on top of it. A sharp nail and its own blunt head, struck by the same hammer blow, meet the wood with the same thrust and utterly different consequences. The difference is not in the force. It is in the area over which the force is delivered, and the whole of pressure physics is the study of that difference.' },
    { kind: 'para', text: 'The everyday world is a catalogue of area management, once you know to look. A nail is a lesson in concentration: the hammer supplies a modest thrust, but the point presents a tiny area, and the pressure runs high enough to part the fibres of wood. A snowshoe is the same lesson run backwards: it takes the walker\u2019s thrust and spreads it over a plate many times wider than the boot sole, and the snow, asked to carry far less pressure, holds. A camel\u2019s wide foot pads do the same service on sand; a kitchen knife is kept sharp for the same reason a drawing pin is made pointed. Wide and soft where you want to be gentle, narrow and hard where you want to bite — that is the entire design grammar, and the next section writes it in one formula.' },
    { kind: 'list', items: [
      'Concentrate: a nail\u2019s point, a pin\u2019s tip, a knife\u2019s edge — a small presenting area turns a modest thrust into a piercing pressure.',
      'Spread: a snowshoe\u2019s plate, a ski\u2019s deck, a camel\u2019s pad — the same thrust over a wide area leaves the surface underneath intact.',
      'Read the design: wide feet on snow and sand, narrow points where piercing is the job — area is a design variable, chosen on purpose.',
    ] },

    { kind: 'heading', text: 'Pressure: Thrust Shared Over Area' },
    { kind: 'para', text: 'Time to make the observation quantitative. If a thrust F is delivered normally to a surface of contact area A, the pressure on the surface is defined as the thrust per unit area: P = F/A. Notice what the definition does not carry: no direction of its own, no sense of which way the push points. Pressure is a scalar. The direction belongs to the thrust, which is normal to the surface; the pressure states only how concentrated the delivery is — how many newtons every square metre of the surface is asked to carry. A thrust of 24.5 N delivered over 0.02 m² and a thrust ten times larger delivered over ten times the area present the same pressure, and the two surfaces are worked identically. That is the entire point of defining the quantity: pressure is the thrust\u2019s intensity, stripped of its size.' },
    { kind: 'equation', latex: 'P = \\frac{F}{A}', note: 'pressure = thrust normal to the surface, divided by the area of the surface; the SI unit is the pascal' },
    { kind: 'callout', tone: 'definition', title: 'Pressure and the pascal — the working definition', text: 'The pressure on a surface is the normal thrust per unit area: P = F/A, where F is the thrust in newtons and A the contact area in square metres. The SI unit of pressure is the pascal (Pa): 1 Pa is the pressure exerted by a thrust of 1 N on an area of 1 m² — that is, 1 Pa = 1 N/m². Pressure is a scalar; its magnitude alone tells how hard each unit area of the surface is being pushed.' },
    { kind: 'para', text: 'Get a feel for the pascal\u2019s size, because it is a genuinely small unit. One pascal is one newton — the weight of a small apple — spread over a whole square metre of floor: a whisper of a push. Everyday pressures are therefore large multiples of it. The brick on its biggest face already delivers 1225 Pa; a single metre of still water loads its own bed with 9800 Pa, as the second half of this lesson computes; and the pressure at the 10 m mark of this lesson\u2019s pool is 98000 Pa, within a few per cent of a round 10⁵ Pa. When the numbers grow unwieldy, the powers-of-ten shorthand keeps them honest — the dam of section six hands its answer to you as 9.8 × 10⁶ N — but the meaning never changes: so many newtons pressing on every square metre.' },
    { kind: 'para', text: 'The definition also settles the design grammar quantitatively. If the delivering area is made one hundred times larger while the thrust stays fixed, the pressure falls to one hundredth of its former value — spreaders win by division, in exact proportion. Make the presenting area one hundred times smaller, and the pressure rises a hundredfold — concentrators win by the same proportion, which is the whole secret of the nail and of the snowshoe at once. This is why the answer to \u201chow do I stop sinking?\u201d and \u201chow do I pierce?\u201d is always an area answer, and why the next section bothers with a brick: a body whose weight never changes, but whose three faces offer three different areas, is the cleanest possible laboratory for watching pressure follow area about.' },
    { kind: 'para', text: 'The formula does not care who delivers the thrust. A thumb pressing a drawing pin, a tyre on soft ground, the bottom book of a stack, a ladder\u2019s foot on a lawn — in each case the pressure is the normal thrust divided by the contact area, and in each case the design question (\u201cwill this surface survive?\u201d) is a question about pressure, not about force. The lawn cares how many newtons per square metre the ladder foot presents, not how many newtons there are in total; the pin cares how concentrated the thumb\u2019s push becomes at its point. Whenever a surface\u2019s welfare is at issue, divide the thrust by the area before you judge.' },
    { kind: 'table', caption: 'The design grammar in the everyday register', head: ['Design', 'Thrust delivered', 'Area presented', 'What the surface feels'], rows: [
      ['sharp nail, hammered', 'the hammer\u2019s push', 'a point — a tiny area', 'pressure large enough to pierce wood'],
      ['snowshoe on a drift', 'the walker\u2019s weight', 'a wide plate', 'pressure small enough for the snow to hold'],
      ['camel\u2019s foot on sand', 'the camel\u2019s weight', 'a broad pad', 'the sand carries it where a narrow hoof would sink'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Where beginners slip', text: 'Three slips account for most lost marks in this territory. First, dividing by an area left in square centimetres: the formula wants square metres, so a 20 cm × 10 cm face must become 0.02 m² before it enters the denominator — that conversion is the whole difficulty of the brick problem. Second, calling pressure a vector: it is not; the direction of the push belongs to the thrust, and pressure carries only a magnitude. Third, dropping the superscript from the unit: the square metre is written m² and the pascal is 1 N/m² — the ² is part of the unit\u2019s spelling, not decoration.' },

    { kind: 'heading', text: 'One Brick, Three Pressures' },
    { kind: 'para', text: 'Here is the lesson\u2019s anchor example, run in full and referred to again and again. A brick has a mass of 2.5 kg, so at the chapter\u2019s register g = 9.8 m/s² its weight — the thrust it delivers to whatever lies beneath — is $W = mg = 2.5 \\times 9.8 = 24.5$ N. The brick is a rectangular block with three different face sizes: 20 cm by 10 cm, 20 cm by 5 cm, and 10 cm by 5 cm. Lay the brick on the floor and it presses with the same 24.5 N whichever face is down; the floor\u2019s experience, however, is not the same at all, because the three faces present three different areas to the same thrust. Converted to square metres the areas are 0.02 m², 0.01 m² and 0.005 m² — and the pressure answers each in turn.' },
    { kind: 'example', title: 'Worked example — one brick, three pressures', steps: [
      'Weigh the brick once: $W = mg = 2.5 \\times 9.8 = 24.5$ N — the thrust on the floor, whichever face is down.',
      'Face 1 down (20 cm × 10 cm): the area is $A = 0.02$ m², so the pressure is $P = 24.5/0.02 = 1225$ Pa.',
      'Face 2 down (20 cm × 5 cm): the area is $A = 0.01$ m², so $P = 24.5/0.01 = 2450$ Pa.',
      'Face 3 down (10 cm × 5 cm): the area is $A = 0.005$ m², so $P = 24.5/0.005 = 4900$ Pa.',
      'Check the pattern: the thrust never moved from 24.5 N; every change in the answer came from the area alone.',
    ], answer: '1225 Pa on the 0.02 m² face, 2450 Pa on the 0.01 m² face, 4900 Pa on the 0.005 m² face — the same 24.5 N thrust, three different deliveries.' },
    { kind: 'figure', caption: 'One brick, three pressures: the same 24.5 N weight meets areas of 0.02 m², 0.01 m² and 0.005 m² on faces 1, 2 and 3, and the pressure answers 1225 Pa, 2450 Pa and 4900 Pa.', svg: pf5OSvg(680, 300, 'A 2.5 kg brick weighing 24.5 N shown beside its three faces: face 1 is 20 cm by 10 cm with area 0.02 m² and pressure 1225 Pa, face 2 is 20 cm by 5 cm with area 0.01 m² and pressure 2450 Pa, face 3 is 10 cm by 5 cm with area 0.005 m² and pressure 4900 Pa.', [
      pf5OTxt(340, 26, 'One brick, three pressures', 16, cO.tealInk, 'middle', '700'),
      pf5OTxt(340, 46, 'the same 24.5 N thrust meets three different areas', 10.5, cO.ink),
      `<polygon points="50,118 82,92 202,92 170,118" fill="#fef3c7" stroke="#ea580c" stroke-width="2"/>`,
      `<polygon points="170,118 202,92 202,152 170,178" fill="#fcd34d" stroke="#ea580c" stroke-width="2"/>`,
      pf5OBox(50, 118, 120, 60, cO.panel2, cO.orange),
      pf5OTxt(128, 78, 'the brick, 2.5 kg', 10.5, cO.tealInk, 'middle', '700'),
      pf5OTxt(110, 152, '2.5 kg', 11, cO.tealInk, 'middle', '700'),
      pf5OTxt(110, 197, '20 cm', 10, cO.ink),
      pf5OTxt(42, 152, '10 cm', 10, cO.ink, 'end'),
      pf5OTxt(216, 100, '5 cm', 10, cO.ink, 'start'),
      pf5OArrow(150, 180, 150, 202, cO.red, 2.5),
      pf5OTxt(150, 224, 'W = 24.5 N', 10.5, cO.red, 'middle', '700'),
      pf5OBox(270, 70, 380, 64, cO.paper, cO.sep),
      pf5OBox(282, 82, 80, 40, cO.panel, cO.tealInk, 2),
      pf5OTxt(378, 96, '20 cm × 10 cm', 10, cO.ink, 'start'),
      pf5OTxt(378, 116, 'area = 0.02 m²', 10, cO.tealInk, 'start', '700'),
      pf5OCircle(478, 102, 9, cO.panel, cO.tealInk, 2),
      pf5OTxt(478, 106, '1', 10.5, cO.ink, 'middle', '700'),
      pf5OBox(544, 86, 96, 32, cO.panel2, cO.orange, 16),
      pf5OTxt(592, 106, '1225 Pa', 12, cO.orange, 'middle', '700'),
      pf5OBox(270, 146, 380, 64, cO.paper, cO.sep),
      pf5OBox(282, 168, 80, 20, cO.panel, cO.tealInk, 2),
      pf5OTxt(378, 172, '20 cm × 5 cm', 10, cO.ink, 'start'),
      pf5OTxt(378, 192, 'area = 0.01 m²', 10, cO.tealInk, 'start', '700'),
      pf5OCircle(478, 178, 9, cO.panel, cO.tealInk, 2),
      pf5OTxt(478, 182, '2', 10.5, cO.ink, 'middle', '700'),
      pf5OBox(544, 162, 96, 32, cO.panel2, cO.orange, 16),
      pf5OTxt(592, 182, '2450 Pa', 12, cO.orange, 'middle', '700'),
      pf5OBox(270, 222, 380, 64, cO.paper, cO.sep),
      pf5OBox(282, 244, 40, 20, cO.panel, cO.tealInk, 2),
      pf5OTxt(378, 248, '10 cm × 5 cm', 10, cO.ink, 'start'),
      pf5OTxt(378, 268, 'area = 0.005 m²', 10, cO.tealInk, 'start', '700'),
      pf5OCircle(478, 254, 9, cO.panel, cO.tealInk, 2),
      pf5OTxt(478, 258, '3', 10.5, cO.ink, 'middle', '700'),
      pf5OBox(544, 238, 96, 32, cO.panel2, cO.orange, 16),
      pf5OTxt(592, 258, '4900 Pa', 12, cO.orange, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 1 lays the three answers side by side, and the pattern deserves to be said out loud. From the largest face to the smallest, the area halves and halves again — 0.02 m², 0.01 m², 0.005 m² — and the pressure doubles and doubles again — 1225 Pa, 2450 Pa, 4900 Pa. Between the extreme faces the pressure changes four-fold, and not because the brick grew heavier: the thrust sat still at 24.5 N while the area did all the moving. Pressure, in other words, is the thrust\u2019s intensity, and the intensity knob is the area. If you carry one image out of this lesson, let it be this one: a modest weight, honestly divided, can be made to shout or to whisper purely by choosing which face meets the floor.' },
    { kind: 'table', caption: 'The brick\u2019s three faces under the same 24.5 N thrust', head: ['Face down', 'Dimensions', 'Area (m²)', 'Pressure'], rows: [
      ['face 1 — largest', '20 cm × 10 cm', '0.02', '1225 Pa'],
      ['face 2 — middle', '20 cm × 5 cm', '0.01', '2450 Pa'],
      ['face 3 — smallest', '10 cm × 5 cm', '0.005', '4900 Pa'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'The area decides', text: 'A fixed thrust and a variable area produce pressures in inverse proportion: halve the area and the pressure doubles; quarter the area and the pressure quadruples. The brick\u2019s three faces — 1225, 2450 and 4900 Pa under the same 24.5 N — are the whole of inverse proportion in one picture, which is why examiners like this example and why this lesson keeps returning to it.' },
    { kind: 'para', text: 'The same brick, turned onto different faces, is also a favourite examination disguise. A question may ask which way the brick should lie to minimise the pressure on a brittle floor (largest face down, 1225 Pa), or to maximise it (smallest face down, 4900 Pa), or may hide the block inside a story — a concrete slab on soft ground, a crate on a thin shelf — and expect you to see through to the same two moves: compute the thrust, then divide by the area in square metres. Watch the wording for the one genuine trap: if a question says the block rests on its largest face and asks for the pressure, the answer is the thrust divided by 0.02 m² — the largest area, the smallest pressure, and no other arithmetic at all.' },

    { kind: 'heading', text: 'Pressure Inside a Resting Liquid' },
    { kind: 'para', text: 'So far the surface receiving the thrust has been solid — a floor, a wall, the head of a nail. But forces are delivered by fluids too, and a liquid at rest turns out to have an exactly computable opinion about how hard to push. Think about what a liquid is: a crowd of molecules that cannot hold a shear, free to flow anywhere, and therefore obliged to push, at every point where it touches anything, straight into that surface — never along it. Put a plate anywhere in still water, tip it to any angle, and the water\u2019s push on it is normal to the plate, with a magnitude that depends on exactly one thing: how deep the plate sits. This section finds that magnitude, and the finding is the longest-lived result in the lesson.' },
    { kind: 'derivation', title: 'Deriving P = ρgh for a liquid at rest', statement: 'Why should the pressure at a point in still water depend on the depth h and on nothing else — not on the pool\u2019s width, not on how much water it holds? The derivation answers by building the pressure up from the weight of the water itself.', steps: [
      { label: 'Pick a horizontal patch', formula: '\\text{patch of area } A \\text{ at depth } h', explanation: 'Imagine a small horizontal patch of area A at depth h below the free surface of still water. The pressure there is the push on the patch divided by the patch\u2019s area — so we need the total push on it.' },
      { label: 'Stack the column above it', formula: 'V = Ah', explanation: 'The water that bears down on the patch is the vertical column standing on it: height h, footprint A, volume V = Ah.' },
      { label: 'Weigh the column', formula: 'm = \\rho Ah, \\quad W = \\rho A h g', explanation: 'The column\u2019s mass is density times volume, m = ρAh, and its weight — the force the column presses down with — is W = mg = ρAhg.' },
      { label: 'Balance the column', formula: 'P \\times A = \\rho A h g', explanation: 'The column is at rest, so the upward push of the water beneath it must balance the column\u2019s entire weight: the pressure P acting over the area A supplies exactly ρAhg.' },
      { label: 'Cancel the patch', formula: 'P = \\rho g h', explanation: 'Divide by A and the patch\u2019s own area vanishes: the pressure at depth h is P = ρgh, with no trace of the patch, the pool\u2019s shape, or the total volume of water anywhere in the answer.' },
    ], result: 'P = ρgh — the pressure at depth h in a liquid of density ρ. For water, ρ = 1000 kg/m³ and g = 9.8 m/s², so every metre of depth adds 9800 Pa.' },
    { kind: 'equation', latex: 'P = \\rho g h', note: 'hydrostatic pressure at depth h in a liquid of density ρ — independent of the container\u2019s shape, width and volume' },
    { kind: 'formula', name: 'Hydrostatic pressure', latex: 'P = \\rho g h', note: 'depth h in metres; with ρ = 1000 kg/m³ for water and g = 9.8 m/s², each metre of water adds 9800 Pa' },
    { kind: 'para', text: 'Now run the formula down a ladder of depths in water, with ρ = 1000 kg/m³ and g = 9.8 m/s². At 1 m: $P = 1000 \\times 9.8 \\times 1 = 9800$ Pa. At 5 m: $P = 1000 \\times 9.8 \\times 5 = 49000$ Pa. At 10 m: $P = 1000 \\times 9.8 \\times 10 = 98000$ Pa — within a few per cent of a round 10⁵ Pa, which is why ten metres of water is the standard everyday benchmark of \u201cone atmosphere-ish\u201d pressure. The ladder climbs in a straight line: h enters to the first power, so pressure grows in exact proportion to depth, adding 9800 Pa for every metre down. Notice, too, what never entered the computation: no pool width, no surface area, no total volume of water. That omission is not an accident of the algebra — it is the entire point of it.' },
    { kind: 'table', caption: 'The depth ladder in still water (ρ = 1000 kg/m³, g = 9.8 m/s²)', head: ['Depth', 'Computation', 'Pressure'], rows: [
      ['1 m', '1000 × 9.8 × 1', '9800 Pa'],
      ['5 m', '1000 × 9.8 × 5', '49000 Pa'],
      ['10 m', '1000 × 9.8 × 10', '98000 Pa ≈ 10⁵ Pa'],
    ] },
    { kind: 'para', text: 'Make the depth-only fact concrete with two vessels. Take a tall, narrow tube and fill it to a depth of 5 m: the pressure at its foot is 49000 Pa. Beside it stand a wide pool — many times the tube\u2019s width, holding vastly more water — whose surface also stands 5 m above the floor drain: the pressure at the drain is the same 49000 Pa. The pool outweighs the tube enormously, yet not one drop of the difference reaches the drain as extra pressure, because each patch of floor carries only the column of water directly above it, and the column\u2019s weight divided by the patch\u2019s own area cancels the patch out, leaving depth alone. If you meet this claim and flinch, you are in good company; the honest remedy is to re-run the five-line derivation above and watch the area cancel with your own eyes.' },
    { kind: 'para', text: 'The cancellation is the most counterintuitive fact in hydrostatics, and school physics honours it with the name of a paradox. A thin pipe rising from a tank keeps the pressure at its own depth exactly what the depth says, not what the pipe\u2019s slimness might suggest; a shallow dish and a deep flask, connected, hold their surfaces level; two connected vessels, however unlike in shape, press equally at equal depth. The family of results is called the hydrostatic paradox, and there is nothing paradoxical in it once the derivation is in view — the patch\u2019s area cancelled, and with it every question of amount. What survives is position: how far below the free surface the point sits. This is also the fact behind the saying that water finds its own level, and the L5 exercises ask you to argue it through a narrow tube and a wide tank standing side by side.' },
    { kind: 'callout', tone: 'insight', title: 'Only depth matters', text: 'In a liquid at rest, the pressure at a point is fixed by the depth of that point below the free surface — P = ρgh — and by nothing else. Not the volume of liquid, not the shape of the vessel, not the width of the lake: every one of those quantities was cancelled out when the column\u2019s weight was divided by the patch\u2019s own area.' },
    { kind: 'para', text: 'One more property of a resting liquid, and it carries this lesson into its last two acts. The pressure at a given depth has one magnitude, but the liquid delivers it in every direction at once. Against a vertical wall it pushes horizontally; against a slanted weir, normally to the weir; against the floor of the pool, straight down; and against the underside of a submerged tray — or the underside of a swimmer — it pushes straight up. There is no favoured direction in a fluid at rest: at each point the push is the same P = ρgh, in whatever direction a surface presents itself. A dam wall standing in 10 m of water is pressed sideways as surely as the pool\u2019s bed is pressed down, and with a pressure that ramps from zero at the surface to 98000 Pa at the base. The next section follows that ramp to its conclusion.' },
    { kind: 'callout', tone: 'theorem', title: 'Pascal\u2019s law — the statement to reproduce exactly', text: 'Pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid and to the walls of the container. Squeeze a closed bottle of liquid and the pressure rises everywhere inside it by the same amount — at the far wall, at the bottom, on every side — because a liquid at rest cannot shear and has no way to absorb or redirect the extra push.' },
    { kind: 'callout', tone: 'historical', title: 'The name on the law and the unit', text: 'Both the unit of pressure and the law of transmission honour Blaise Pascal, the French thinker whose experiments with enclosed liquids opened this territory to physics. The pascal — one newton per square metre — was adopted as the SI unit of pressure in his honour, so his name is written into every pressure computation in this book, including every one above. Pascal\u2019s own interest was the push of the atmosphere and of water in pipes; the hydraulic press that cashes his law into multiplied force came later, but it runs on his principle unchanged.' },

    { kind: 'heading', text: 'The Dam: Reading the Pressure Triangle' },
    { kind: 'para', text: 'A dam is a wall with a lake leaning on it, and the physics of the lean is the pressure ramp. At the surface the water presses the wall with no hydrostatic pressure at all; at depth h the push per square metre is ρgh; at the 10 m base of this section\u2019s dam it is $P = 1000 \\times 9.8 \\times 10 = 98000$ Pa. Between surface and base the pressure grows in a straight line, so a plot of pressure against depth on the wall\u2019s face is a triangle — zero at the top corner, ramping to its full value at the foot. Engineers draw exactly this triangle when they size a wall, and Figure 2 draws it with the numbers of this section\u2019s worked example: a 10 m depth of still water against a wall 20 m wide.' },
    { kind: 'figure', caption: 'The dam wall: water pressure ramps linearly from zero at the surface to 98000 Pa at the 10 m base, so the average pressure is the half-depth value 49000 Pa, and the 200 m² of wall carries about 9.8 × 10⁶ N.', svg: pf5OSvg(680, 324, 'A dam wall 10 m deep holding back water: pressure arrows on the wall grow linearly from zero at the surface to 98000 Pa at the base, the half-depth marker at 5 m shows the average pressure of 49000 Pa, and the ledger computes the total force as 49000 Pa times 200 m², which is 9.8 times ten to the six newtons.', [
      pf5OTxt(340, 26, 'The dam: pressure grows with depth', 16, cO.tealInk, 'middle', '700'),
      pf5OTxt(340, 46, 'a 10 m depth of still water against a wall 20 m wide', 10.5, cO.ink),
      `<rect x="60" y="90" width="340" height="200" fill="#5eead4" opacity="0.3"/>`,
      pf5OLine(60, 90, 400, 90, cO.tealInk, 2.5),
      `<polygon points="400,90 400,290 276,290" fill="#fef3c7" opacity="0.55"/>`,
      pf5OLine(60, 290, 600, 290, cO.ink, 2.5),
      `<polygon points="400,70 430,70 470,290 400,290" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>`,
      pf5OLine(52, 90, 52, 290, cO.ink, 1.5),
      pf5OLine(44, 90, 52, 90, cO.ink, 1.5),
      pf5OLine(44, 190, 52, 190, cO.ink, 1.5),
      pf5OLine(44, 290, 52, 290, cO.ink, 1.5),
      pf5OTxt(40, 94, '0 m', 9.5, cO.ink, 'end'),
      pf5OTxt(40, 194, '5 m', 9.5, cO.ink, 'end'),
      pf5OTxt(40, 294, '10 m', 9.5, cO.ink, 'end'),
      pf5OTxt(26, 148, 'depth', 9.5, cO.ink),
      pf5OTxt(200, 112, 'still water · ρ = 1000 kg/m³', 10, cO.tealInk, 'middle', '700'),
      pf5OLine(60, 190, 326, 190, cO.tealInk, 2, '6 4'),
      pf5OTxt(200, 158, 'average pressure = 49000 Pa', 9.5, cO.ink),
      pf5OTxt(200, 178, 'H/2 = 5 m', 10.5, cO.tealInk, 'middle', '700'),
      pf5OArrow(384, 110, 396, 110, cO.teal),
      pf5OArrow(372, 130, 396, 130, cO.teal),
      pf5OArrow(360, 150, 396, 150, cO.teal),
      pf5OArrow(348, 170, 396, 170, cO.teal),
      pf5OArrow(336, 190, 396, 190, cO.teal),
      pf5OArrow(324, 210, 396, 210, cO.teal),
      pf5OArrow(312, 230, 396, 230, cO.teal),
      pf5OArrow(300, 250, 396, 250, cO.teal),
      pf5OArrow(288, 270, 396, 270, cO.teal),
      pf5OTxt(200, 246, 'P = ρ g h', 12, cO.tealInk, 'middle', '700'),
      pf5OBox(486, 120, 184, 132, cO.paper, cO.sep),
      pf5OTxt(578, 142, 'the force ledger', 11, cO.tealInk, 'middle', '700'),
      pf5OTxt(578, 164, 'P at 10 m = 98000 Pa', 10, cO.ink),
      pf5OTxt(578, 182, 'average P = 49000 Pa', 10, cO.ink),
      pf5OTxt(578, 200, 'wall area = 200 m²', 10, cO.ink),
      pf5OTxt(578, 218, 'F = 49000 × 200', 10, cO.ink),
      pf5OTxt(578, 240, 'F = 9.8 × 10⁶ N', 12.5, cO.amber, 'middle', '700'),
      pf5OTxt(480, 312, 'the dam wall — thicker at the base, where the push is greatest', 10, cO.ink),
    ]) },
    { kind: 'para', text: 'To get the total force on the wall from the ramp, replace the ramp by its average. A quantity that grows in a straight line from 0 to 98000 Pa has for its average the middle value, 49000 Pa — the pressure at half the depth, the 5 m mark flagged by the dashed line in the figure. This is the half-depth rule for vertical walls, and it is worth seeing in two dresses at once: as the average of a linear ramp, and — the same statement in the ledger\u2019s language — as the pressure at the wall\u2019s mid-depth acting on the whole wetted area. Neither dress involves new physics; both are the linearity of P = ρgh doing its bookkeeping. The worked example cashes the rule into a single number.' },
    { kind: 'example', title: 'Worked example — the force on a dam wall', steps: [
      'Take the average pressure at half depth: $P_{av} = \\rho g (h/2) = 1000 \\times 9.8 \\times 5 = 49000$ Pa.',
      'Take the wetted area of the wall: $A = 10 \\times 20 = 200$ m² of vertical face.',
      'Multiply: $F = P_{av} \\times A = 49000 \\times 200 = 9.8 \\times 10^{6}$ N.',
      'Check the size: the answer $F = 9.8 \\times 10^{6}$ N is the weight of a million kilograms — a thousand tonnes of matter leaning sideways on the wall.',
    ], answer: 'average pressure 49000 Pa; total force F = 9.8 × 10⁶ N on the 200 m² wall.' },
    { kind: 'para', text: 'The pressure triangle also explains the dam\u2019s silhouette. A wall that must resist a push growing toward its base is built growing toward its base: broad at the foot, narrow at the crest, its profile a mirror of the very triangle that loads it. The extra concrete low down does two jobs at once — it supplies strength where the push per square metre is greatest (98000 Pa at the 10 m base), and its own weight anchors the wall against the total 9.8 × 10⁶ N of sideways pull. A dam\u2019s shape, read honestly, is the hydrostatic ramp written in concrete, and the L6 exercises ask you to make that argument in your own words.' },
    { kind: 'callout', tone: 'insight', title: 'Depth sets pressure; area collects force', text: 'The dam wall gets no relief from the lake\u2019s width beyond its own: only the depth of water in front of a given stretch of wall sets the pressure on that stretch. A 10 m depth against a narrow stretch and the same 10 m depth against a wide stretch press identically at every level — the wide stretch simply has more area collecting the push, and so more total force. Keep the two clauses apart — depth sets pressure, area collects force — and most dam questions answer themselves.' },

    { kind: 'heading', text: 'The Hydraulic Press: Area Buys Force' },
    { kind: 'para', text: 'Pascal\u2019s law can sound like a statement about bottles; its cash value is measured in garages. Take two cylinders, one narrow and one wide, connected by a pipe and filled with a liquid — this is a hydraulic press. Push on the small piston, of area a, with a force of 50 N, and you create in the fluid a pressure of $P = 50/a$. The law\u2019s promise is that this pressure arrives everywhere in the enclosed liquid undiminished — including under the large piston, whose area is 10a in this section\u2019s register. The same pressure acting on ten times the area must gather ten times the force, and the press multiplies 50 N into 500 N. Run the ledger once, carefully, exactly as the worked example does.' },
    { kind: 'example', title: 'Worked example — the hydraulic press', steps: [
      'Pressure under the small piston: $P = F_1/a = 50/a$, where a is the small piston\u2019s area in square metres.',
      'Pascal\u2019s law: the enclosed fluid carries this pressure undiminished to every portion of the fluid, including the face of the large piston.',
      'Force gathered by the large piston: $F_2 = P \\times 10a = (50/a) \\times 10a = 500$ N.',
      'Check the ratio: $F_2/F_1 = 10a/a = 10$ — exactly the area ratio; force is multiplied in the ratio of the areas.',
    ], answer: 'the 10:1 press turns a 50 N input into a 500 N output — ten times the force.' },
    { kind: 'para', text: 'Where does the extra force come from? Nowhere — that is the press\u2019s honest secret. Force is multiplied; work is not. To shift a volume of fluid out of the small cylinder, the small piston must travel a distance, and the same volume entering the wide cylinder lifts the large piston only a tenth as far, because the same volume spread over ten times the area is a tenth as deep. The 50 N force acting through ten times the stroke delivers exactly the work that the 500 N force gives back through its shorter lift. The bargain the press offers is area for distance: multiply the force by ten, and pay by moving ten times as far at the input. Force is multiplied, work is conserved, and the law of conservation of energy sits uninjured behind Pascal\u2019s law.' },
    { kind: 'formula', name: 'Pascal\u2019s principle (hydraulics)', latex: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2}', note: 'equal pressures in an enclosed fluid; a 10:1 area ratio turns 50 N into 500 N, paid for in travel' },
    { kind: 'para', text: 'This is the register of every hydraulic machine you have ever used. A car\u2019s brake pedal pushes a small master-cylinder piston; the pressure arrives undiminished at the wheel cylinders, whose larger pistons clamp the pads with multiplied force — a modest push of the foot becomes a firm stop. A garage lift feeds a pump\u2019s pressure into a wide piston under the car and raises it; a dentist\u2019s chair, a hydraulic jack, an excavator\u2019s arm — the same two pistons and the same ratio, dressed for different jobs. In each machine the designer chose the area ratio first, and the force multiplication followed, exactly as the 10:1 register of the worked example turned 50 N into 500 N. The multiplication factor is not magic; it is the area ratio, worn openly.' },
    { kind: 'para', text: 'The working fluid matters too, and the law itself explains why it must be a liquid. A gas is springy: squeeze it and it compresses, swallowing part of the applied push into its own shrinking volume before passing the rest along — transmission happens, but diminished and delayed. A liquid is, for school purposes, incompressible: squeezed at one piston, it has nowhere to go and no way to thin out, so the pressure arrives at the far piston undiminished, which is exactly the word Pascal\u2019s law insists on. Hydraulic machines therefore run on oil or water-based fluids, and the design brief of any hydraulic system reduces to two commandments: keep the fluid enclosed, and keep it liquid.' },
    { kind: 'callout', tone: 'insight', title: 'Force multiplied, work not', text: 'The hydraulic press multiplies force by the ratio of the piston areas and divides the travel by the same ratio, so the work delivered at the output can never exceed the work put in at the input. Cite the force ratio when asked how the press amplifies a push; cite the travel trade when asked what the amplification costs — the complete answer always carries both.' },

    { kind: 'heading', text: 'Where This Lesson Hands Over' },
    { kind: 'para', text: 'Take stock of the ground covered. A weight delivered to an area is a pressure, and the pressure is the thrust divided by the area — the same 24.5 N can arrive as 1225, 2450 or 4900 Pa depending on which face of the brick meets the floor, and a hundred-fold change in area buys a hundred-fold change in pressure. Inside a liquid the idea deepens: the pressure at a point is P = ρgh, set by depth alone — 9800 Pa at 1 m, 49000 Pa at 5 m, 98000 Pa at 10 m — and it presses on every surface it touches, in whatever direction that surface faces. An enclosed fluid transmits an applied pressure undiminished, which lets a 10:1 pair of pistons turn 50 N into 500 N; and a 10 m deep, 20 m wide dam wall collects 9.8 × 10⁶ N from the linear ramp of its loading, which is why it is built thick at the bottom.' },
    { kind: 'para', text: 'And the property with the biggest future is the one this lesson has only gestured at: the fluid pushes UP. Against the underside of any submerged body, at whatever depth that underside lies, the water presses upward with its local P = ρgh — and since the underside of a floating thing sits deeper than its top, the upward push beats the downward one. That difference is the buoyant force, and it is the entire subject of the next lesson, Archimedes and Apparent Weight (pf-archimedes-and-apparent-weight), where the pressure this lesson computed at every depth is collected over the skin of a submerged body and revealed as a single upward force — the lift that boats, bubbles and bathwater have been quietly demonstrating ever since.' },

    { kind: 'terms', items: [
      { term: 'thrust', def: 'The force acting normally — at right angles — on a surface; measured in newtons, it is the whole push before any division by area.' },
      { term: 'pressure', def: 'The normal thrust per unit area of a surface, P = F/A; a scalar quantity stating how many newtons every square metre of the surface carries.' },
      { term: 'the pascal', def: 'The SI unit of pressure: 1 Pa = 1 N/m² — one newton of normal thrust delivered over one square metre.' },
      { term: 'hydrostatic pressure', def: 'The pressure at a point in a liquid at rest, P = ρgh, fixed by the depth below the free surface and by nothing else.' },
      { term: 'P = ρgh', def: 'The hydrostatic formula: pressure = density × g × depth; for water (ρ = 1000 kg/m³, g = 9.8 m/s²) it adds 9800 Pa per metre of depth.' },
      { term: 'Pascal\u2019s law', def: 'Pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid and to the walls of the container.' },
      { term: 'hydraulic press', def: 'Two pistons of different areas joined by an enclosed liquid; the force ratio equals the area ratio, so a 10:1 pair turns 50 N into 500 N.' },
      { term: 'average pressure on a wall', def: 'For a vertical wall in water of depth H, the mean of the linear pressure ramp; it equals the pressure at half depth, ρg(H/2).' },
      { term: 'the pressure triangle', def: 'The plot of water pressure against depth on a vertical wall: zero at the surface, rising linearly to ρgH at the base — the shape dams are built to resist.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How this lesson is examined', text: 'Three question shapes carry most of the marks. Definition pairs: thrust and pressure, with the unit quoted exactly as 1 Pa = 1 N/m². The brick: expect a three-face table — compute the weight once, convert each face to square metres (0.02, 0.01, 0.005 m²) and divide (1225, 2450, 4900 Pa), remembering that the smallest face gives the largest pressure. The dam and the press: state the half-depth average for the wall\u2019s force (49000 Pa on 200 m² giving 9.8 × 10⁶ N) and the area ratio for the press (10:1 turns 50 N into 500 N). Quote the formula, show the substitution, and let the unit keep its ².' },
    { kind: 'quiz', items: [
      { q: 'Which statement defines pressure correctly, together with its unit?', options: [
        'the thrust acting normally per unit area; the pascal, with 1 Pa = 1 N/m²',
        'the total thrust on a surface; the newton, with 1 N = 1 kg m/s²',
        'the thrust per unit volume of fluid; the pascal, with 1 Pa = 1 N/m³',
        'the mass per unit area; the pascal, with 1 Pa = 1 kg/m²',
      ], answer: 0, explain: 'Pressure is the normal thrust divided by the area over which it acts — a per-area quantity, so its unit is the newton per square metre, named the pascal: 1 Pa = 1 N/m². Option 1 names the unit of thrust, not of pressure; options 2 and 3 divide by volume or mass, which are the wrong quantities entirely.' },
      { q: 'A 2.5 kg brick (g = 9.8 m/s²) rests on its 10 cm × 5 cm face. The pressure on the floor is:', options: [
        '1225 Pa',
        '4900 Pa',
        '2450 Pa',
        '24.5 Pa',
      ], answer: 1, explain: 'The thrust is the brick\u2019s weight, mg = 2.5 × 9.8 = 24.5 N. The 10 cm × 5 cm face is the smallest, with area 0.005 m², so P = 24.5/0.005 = 4900 Pa. The 1225 Pa and 2450 Pa answers belong to the larger faces (0.02 m² and 0.01 m²), and 24.5 Pa forgets to divide by an area in square metres at all.' },
      { q: 'The pressure at a point deep inside a lake depends only on:', options: [
        'the total volume of water the lake holds',
        'the shape of the lake bed beneath the point',
        'the area of the lake\u2019s surface open to the air',
        'the depth of the point below the free surface',
      ], answer: 3, explain: 'In P = ρgh no term carries volume, shape or surface area: the patch\u2019s own area cancelled during the derivation, taking the container\u2019s geometry with it. What remains is h, the depth below the free surface — so a narrow tube and a wide pool press equally at equal depth, as the connected-vessel reasoning shows.' },
      { q: 'A hydraulic press has pistons of area a and 10a. A 50 N force on the small piston produces what force on the large piston?', options: [
        '5 N, because the force is shared out as the area grows',
        '50 N, because the fluid merely passes the same force along',
        '500 N, because the force multiplies by the area ratio',
        '5000 N, because the force multiplies by the square of the ratio',
      ], answer: 2, explain: 'The small piston sets the pressure P = 50/a, and Pascal\u2019s law carries that pressure undiminished to the large piston, which gathers F = P × 10a = 500 N. The multiplier is the area ratio itself — ten, not its square — and the bill is paid in travel: the large piston moves a tenth as far as the small one.' },
      { q: 'At a depth of 10 m in still water (ρ = 1000 kg/m³, g = 9.8 m/s²), the pressure is:', options: [
        '98000 Pa',
        '9800 Pa',
        '49000 Pa',
        '98 Pa',
      ], answer: 0, explain: 'Substitute the pins into P = ρgh: P = 1000 × 9.8 × 10 = 98000 Pa, which is about 10⁵ Pa. The 9800 Pa and 49000 Pa answers are the 1 m and 5 m rungs of the depth ladder, and 98 Pa would be barely a centimetre of water.' },
    ] },
    { kind: 'exercises', title: 'Practice — thrust, pressure and hydrostatics', sets: [
      { level: 'L1', questions: [
        { q: 'Define thrust and pressure, state the SI unit of pressure, and explain how that unit is built from the newton and the metre.', solution: [
          'Split: the question asks for two definitions, one unit, and the unit\u2019s construction.',
          'Take: thrust is the force acting normally — at right angles — on a surface, measured in newtons.',
          'Take: pressure is that thrust shared over the area it lands on, $P = F/A$.',
          'So, the SI unit is the pascal, defined by 1 Pa = 1 N/m² — one newton of normal thrust on one square metre.',
          'Check: pressure is a scalar; the direction of the push belongs to the thrust alone.',
        ], answer: 'thrust = normal force on a surface, in N; pressure = thrust per unit area; SI unit the pascal, 1 Pa = 1 N/m²' },
        { q: 'The newton itself is 1 N = 1 kg m/s². Use this to rewrite the pascal in base SI units.', solution: [
          'Split: substitute the newton\u2019s construction into 1 Pa = 1 N/m² and tidy the powers of the metre.',
          'Take: one pascal is one kg m/s² per square metre — a kilogram metre per second squared, divided by m².',
          'So: one power of the metre cancels, leaving 1 Pa = 1 kg m⁻¹ s⁻².',
          'Check: the base-unit form is only another spelling — one newton per square metre remains the definition to quote in an exam.',
        ], answer: '1 Pa = 1 N/m² = 1 kg m⁻¹ s⁻²' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 2.5 kg brick (g = 9.8 m/s²) rests on the floor. Find the thrust on the floor, and the pressure when the brick lies on (i) its 20 cm × 10 cm face, (ii) its 20 cm × 5 cm face, (iii) its 10 cm × 5 cm face.', solution: [
          'Split: the thrust is fixed by the weight; only the area changes from face to face.',
          'Take the thrust: $W = mg = 2.5 \\times 9.8 = 24.5$ N, pressing normally on whichever face is down.',
          'Take (i): $A = 0.02$ m², so $P = 24.5/0.02 = 1225$ Pa.',
          'Take (ii): $A = 0.01$ m², so $P = 24.5/0.01 = 2450$ Pa.',
          'Take (iii): $A = 0.005$ m², so $P = 24.5/0.005 = 4900$ Pa.',
          'Check: the same 24.5 N throughout — halving the area doubles the pressure, and the smallest face wins with four times the largest face\u2019s value.',
        ], answer: 'thrust 24.5 N; pressures 1225 Pa, 2450 Pa, 4900 Pa on the 0.02 m², 0.01 m² and 0.005 m² faces' },
        { q: 'A swimmer treads water in a still pool (ρ = 1000 kg/m³, g = 9.8 m/s²). Compute the pressure at 1 m depth, then extend the ladder to 5 m and to 10 m.', solution: [
          'Split: one formula, three depths — $P = \\rho g h$ at each rung.',
          'Take 1 m: $P = 1000 \\times 9.8 \\times 1 = 9800$ Pa.',
          'Now, 5 m: $P = 1000 \\times 9.8 \\times 5 = 49000$ Pa.',
          'Now, 10 m: $P = 1000 \\times 9.8 \\times 10 = 98000$ Pa — about 10⁵ Pa.',
          'Check: the ladder climbs by 9800 Pa per metre, because h enters to the first power; the depth-gauge figure shows the three rungs.',
        ], answer: '9800 Pa at 1 m; 49000 Pa at 5 m; 98000 Pa at 10 m', figures: [{ caption: 'The depth ladder: with ρ = 1000 kg/m³ and g = 9.8 m/s², each metre of water adds 9800 Pa — 9800 Pa at 1 m, 49000 Pa at 5 m, 98000 Pa at 10 m.', svg: pf5OSvg(480, 260, 'Depth ladder in still water: pressure grows with depth from 9800 Pa at 1 m to 49000 Pa at 5 m and 98000 Pa at 10 m, using P = ρgh with ρ = 1000 kg/m³ and g = 9.8 m/s².', [
          pf5OTxt(240, 24, 'The depth ladder', 13, cO.tealInk, 'middle', '700'),
          pf5OTxt(240, 42, 'P = ρgh with ρ = 1000 kg/m³ and g = 9.8 m/s²', 10, cO.ink),
          `<rect x="70" y="70" width="340" height="170" fill="#5eead4" opacity="0.3"/>`,
          pf5OLine(70, 70, 410, 70, cO.tealInk, 2.5),
          pf5OLine(60, 240, 420, 240, cO.ink, 2.5),
          pf5OLine(70, 87, 410, 87, cO.tealInk, 1.5, '6 4'),
          pf5OLine(70, 155, 410, 155, cO.tealInk, 1.5, '6 4'),
          pf5OLine(52, 70, 52, 240, cO.ink, 1.5),
          pf5OLine(44, 87, 52, 87, cO.ink, 1.5),
          pf5OLine(44, 155, 52, 155, cO.ink, 1.5),
          pf5OLine(44, 240, 52, 240, cO.ink, 1.5),
          pf5OTxt(40, 74, '0 m', 9.5, cO.ink, 'end'),
          pf5OTxt(40, 91, '1 m', 9.5, cO.ink, 'end'),
          pf5OTxt(40, 159, '5 m', 9.5, cO.ink, 'end'),
          pf5OTxt(40, 244, '10 m', 9.5, cO.ink, 'end'),
          pf5OTxt(150, 130, 'P = ρ g h', 12, cO.tealInk, 'middle', '700'),
          pf5OBox(255, 76, 104, 22, cO.panel2, cO.orange, 11),
          pf5OTxt(307, 91, '1 m → 9800 Pa', 10, cO.orange, 'middle', '700'),
          pf5OBox(249, 144, 118, 22, cO.panel2, cO.orange, 11),
          pf5OTxt(308, 159, '5 m → 49000 Pa', 10, cO.orange, 'middle', '700'),
          pf5OBox(245, 210, 124, 22, cO.panel2, cO.orange, 11),
          pf5OTxt(307, 225, '10 m → 98000 Pa', 10, cO.orange, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'A dam wall holds back water 10 m deep, and the wall is 20 m wide. Find the average pressure on the wall and the total force the water exerts on it.', solution: [
          'Split: the pressure first — it varies with depth — then the force, as average pressure times wall area.',
          'Take the ramp: pressure grows linearly from 0 Pa at the surface to $P = 1000 \\times 9.8 \\times 10 = 98000$ Pa at the base.',
          'So, the average of a linear ramp is its mid-value — the pressure at half depth: $P_{av} = 1000 \\times 9.8 \\times 5 = 49000$ Pa.',
          'Take the wetted area: $A = 10 \\times 20 = 200$ m².',
          'Hence the force: $F = P_{av} \\times A = 49000 \\times 200 = 9.8 \\times 10^{6}$ N.',
          'Check: about ten million newtons — which is why dam walls are built thicker at the bottom.',
        ], answer: 'average pressure 49000 Pa; total force F = 9.8 × 10⁶ N' },
        { q: 'A diver\u2019s depth gauge is built to read the water pressure. What does it read at a depth of 5 m in a lake (ρ = 1000 kg/m³, g = 9.8 m/s²), and what would it read at twice that depth?', solution: [
          'Split: the gauge reads $P = \\rho g h$; take h = 5 m, then h = 10 m.',
          'Take 5 m: $P = 1000 \\times 9.8 \\times 5 = 49000$ Pa.',
          'Now, twice the depth: $P = 1000 \\times 9.8 \\times 10 = 98000$ Pa.',
          'Check: doubling the depth doubled the pressure — h enters to the first power, so pressure scales exactly as depth, rung for rung.',
        ], answer: '49000 Pa at 5 m; 98000 Pa at 10 m' },
      ] },
      { level: 'L4', questions: [
        { q: 'A hydraulic press has a small piston of area a and a large piston of area 10a. A 50 N force presses the small piston. Find the pressure in the fluid and the force the large piston exerts on its load.', solution: [
          'Split: pressure under the small piston first; Pascal\u2019s law carries it to the large piston; then force equals pressure times area.',
          'Take the input: $P = F_1/a = 50/a$ — the pressure the enclosed fluid now wears everywhere.',
          'Take the output: $F_2 = P \\times 10a = (50/a) \\times 10a = 500$ N.',
          'Check: the areas cancel in the ratio — a 10:1 area ratio turns 50 N into 500 N, ten times the force, as the two-piston figure shows.',
        ], answer: 'pressure 50/a; output force 500 N', figures: [{ caption: 'The hydraulic ledger: 50 N on the small piston of area a sets the pressure; the same pressure gathered over ten times the area returns 500 N (piston widths not to scale).', svg: pf5OSvg(640, 260, 'Hydraulic press: a 50 N force on the small piston of area a creates pressure that the enclosed fluid carries undiminished to the large piston of area 10a, which is pushed upward with a force of 500 N.', [
          pf5OTxt(320, 24, 'Pascal\u2019s bargain: area buys force', 13, cO.tealInk, 'middle', '700'),
          pf5OTxt(320, 42, 'one enclosed fluid, one pressure, two pistons', 10, cO.ink),
          pf5OBox(150, 110, 44, 86, cO.paper, cO.ink, 2),
          pf5OBox(436, 100, 116, 96, cO.paper, cO.ink, 2),
          pf5OBox(194, 182, 242, 14, cO.paper, cO.ink, 2),
          `<rect x="152" y="128" width="40" height="66" fill="#5eead4" opacity="0.5"/>`,
          `<rect x="438" y="114" width="112" height="80" fill="#5eead4" opacity="0.5"/>`,
          `<rect x="196" y="184" width="238" height="10" fill="#5eead4" opacity="0.5"/>`,
          pf5OBox(152, 118, 40, 10, cO.panel2, cO.orange, 2),
          pf5OBox(438, 104, 112, 10, cO.panel2, cO.orange, 2),
          pf5OArrow(172, 92, 172, 114, cO.red, 3),
          pf5OTxt(196, 98, '50 N', 11, cO.red, 'start', '700'),
          pf5OArrow(494, 96, 494, 74, cO.green, 3),
          pf5OTxt(530, 86, '500 N', 12, cO.green, 'start', '700'),
          pf5OTxt(318, 130, 'one fluid, one pressure', 10.5, cO.tealInk, 'middle', '700'),
          pf5OTxt(318, 150, 'P = 50/a under both pistons', 10, cO.ink),
          pf5OTxt(318, 170, 'F = P × 10a = 500 N', 10, cO.ink),
          pf5OTxt(172, 230, 'small piston', 10.5, cO.ink),
          pf5OTxt(172, 248, 'area a', 10, cO.tealInk, 'middle', '700'),
          pf5OTxt(494, 230, 'large piston', 10.5, cO.ink),
          pf5OTxt(494, 248, 'area 10a', 10, cO.tealInk, 'middle', '700'),
          pf5OTxt(318, 244, 'piston widths not to scale', 9.5, cO.ink),
        ]) }] },
        { q: 'A vertical dam wall stands in water 10 m deep. Explain why the average pressure on the wall equals the pressure at 5 m depth, and contrast this with the horizontal floor of the same pool at 10 m depth.', solution: [
          'Split: how pressure varies over each surface decides how the averaging must go.',
          'Take the wall: pressure ramps linearly with depth — 0 Pa at the surface, 98000 Pa at the 10 m base — and the average of a ramp that grows in a straight line is its middle value.',
          'So, the wall\u2019s average pressure is the 5 m value, 49000 Pa — the half-depth rule.',
          'Take the floor: every point of a horizontal floor sits at the same depth, 10 m, so the pressure is uniform at 98000 Pa and no averaging is needed at all.',
          'Check: averaging is a tool for surfaces that straddle many depths; a horizontal surface straddles exactly one.',
        ], answer: 'the wall\u2019s pressure ramps from 0 to 98000 Pa, so its average is the mid-depth 49000 Pa; the horizontal floor feels a uniform 98000 Pa' },
      ] },
      { level: 'L5', questions: [
        { q: 'The 2.5 kg brick (g = 9.8 m/s²) is stood on each of its three faces in turn. Compute the three pressures, compare them pairwise, and state which pair of faces differs by a factor of four.', solution: [
          'Split: the thrust is always 24.5 N; list the three areas and divide by each in turn.',
          'Take the ladder: 0.02 m² gives 1225 Pa; 0.01 m² gives 2450 Pa; 0.005 m² gives 4900 Pa.',
          'Compare pairwise: 2450 is twice 1225, and 4900 is twice 2450 — each step to a smaller area doubles the pressure.',
          'So, the extreme pair: 4900 against 1225 is a factor of four — the smallest face presses at four times the largest face\u2019s pressure.',
          'Check: the factors track the area ratios exactly, because pressure is thrust over area with the thrust fixed.',
        ], answer: '1225 Pa, 2450 Pa, 4900 Pa; consecutive faces differ by 2×, and the 0.005 m² and 0.02 m² faces differ by 4×' },
        { q: 'A narrow tube and a wide tank stand side by side, connected at their bases, and both water surfaces rest 5 m above the base. Compare the pressures at the two bases, and explain why neither the vessels\u2019 shapes nor their volumes enter the answer.', solution: [
          'Split: the question offers shape and volume as decoys; the formula $P = \\rho g h$ carries neither.',
          'Take each base: both sit 5 m below a free surface, so each reads $P = 1000 \\times 9.8 \\times 5 = 49000$ Pa.',
          'So, the pressures are equal — narrow tube and wide tank alike.',
          'Why: the derivation stacks a column of height h over a patch of area A, and the patch\u2019s own area cancels — with it goes every question of the vessel\u2019s shape or how much water it holds.',
          'Check: this is the connected-vessel result — equal depth, equal pressure — and it is why water finds its own level.',
        ], answer: 'both bases read 49000 Pa — depth alone decides, not shape or volume' },
      ] },
      { level: 'L6', questions: [
        { q: 'A snowshoe spreads a walker\u2019s thrust over roughly 100 times the boot\u2019s contact area. What happens to the pressure on the snow, and why does the walker stop sinking? Give the design verdict in one line.', solution: [
          'Split: the thrust — the walker\u2019s weight — is fixed; the snowshoe changes only the area over which it is delivered.',
          'Take the ratio: with one hundred times the area, $P_{shoe} = F/(100A) = P_{boot}/100$ — one hundredth of the boot pressure.',
          'So, the snow is asked to carry a hundredth of what the boot demanded, and it holds where the boot broke through.',
          'Check: the same reasoning, reversed, is the nail — concentrate a modest thrust on a tiny area, and the pressure pierces.',
        ], answer: 'the pressure falls to 1/100 of the boot value — same thrust, one hundredth the pressure' },
        { q: 'Explain, with the pressure triangle in mind, why engineers build gravity dam walls thicker at the base than at the top, and say where along the wall the water\u2019s push per square metre is greatest.', solution: [
          'Split: two asks — where the push per square metre is greatest, and why the wall is built thickest there.',
          'Take the ramp: pressure grows linearly with depth, from 0 Pa at the surface to 98000 Pa at the 10 m base — the greatest push per square metre is at the very foot of the wall.',
          'So, the wall needs the most material where the loading is heaviest, and its broad base also supplies the weight that anchors it against the total sideways push.',
          'Check: the dam\u2019s profile — narrow crest, broad base — mirrors the pressure triangle that loads it; the shape is the physics, written in concrete.',
        ], answer: 'the push per square metre is greatest at the base (98000 Pa at 10 m depth), so the wall is built thickest at the base' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.3 — from docs/research/pf-ch05-wip/part-pf504.ts */
/* ================================================================== */

const cP = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fP = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf5PSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf5PTxt = (x: number, y: number, s: string, size = 13, color = cP.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fP}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf5PLine = (x1: number, y1: number, x2: number, y2: number, color = cP.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf5PBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf5PCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf5PArrow = (x1: number, y1: number, x2: number, y2: number, color = cP.ink, w = 2.5): string =>
  pf5PLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf504: Lesson = {
  id: 'pf-archimedes-and-apparent-weight',
  number: '5.4',
  title: 'Archimedes and Apparent Weight',
  concepts: ['buoyant force', "Archimedes' principle", 'apparent weight', 'relative density', 'float and sink law', 'displaced fluid', 'floating equilibrium'],
  objectives: [
    'State Archimedes\u2019 principle verbatim, and trace the upthrust to the pressure difference between a submerged body\u2019s top and bottom faces',
    'Run the buoyancy ledger F = ρVg for a fully submerged body, and compute the apparent weight a spring balance reports in water',
    'Predict float, hover or sink from the density comparison, and find the submerged fraction of a floating body such as the iceberg (91.7%)',
    'Convert between density and relative density in both directions, and explain why relative density is a pure number with no unit',
  ],
  prerequisites: ['pf-thrust-pressure-and-hydrostatics'],
  sources: ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
  blocks: [
    { kind: 'heading', text: 'The Push That Comes From Below' },
    { kind: 'para', text: 'The lesson on thrust, pressure and hydrostatics (pf-thrust-pressure-and-hydrostatics) closed on a promise. Fluids press on every surface they touch — sideways against a dam wall, downward on the floor of a tank — and the pressure grows with depth, $P = \\rho g h$, which is why a dam is built thick at the bottom and thin at the top. Now put a body IN the fluid, and let every one of its faces become a surface the fluid presses. The left and right faces are pushed sideways with equal firmness, and those two pushes cancel. The top face is pressed straight down. The bottom face — which sits deeper, where the pressure is greater — is pressed straight up, and pressed harder. Two vertical pushes of different sizes, one down and one up: the pair cannot cancel, and the leftover points up. That leftover is the subject of this whole lesson. It is the push that comes from below.' },
    { kind: 'para', text: 'The size of that leftover was settled more than two thousand years ago, and the sentence has come down to us essentially unchanged: the fluid\u2019s net push on an immersed body equals the WEIGHT of the fluid the body displaces. The bottom pushes harder than the top, and by exactly the weight of the fluid that would fill the body\u2019s space. That is Archimedes\u2019 principle, and its genius is that it converts a fiddly pressure argument — a small push up there, a bigger push down here — into a single weighable number. Before any arithmetic begins, the register: throughout this chapter we take $g = 9.8\\ \\text{m/s}^2$, the finer school value (chapter 4\u2019s rounded 10 is retired), and the density of water as $\\rho_w = 1000\\ \\text{kg/m}^3$. Every number in this lesson is built from those two pins plus a handful of densities, each stated openly as it arrives.' },
    { kind: 'para', text: 'Notice carefully what the principle does NOT say. It does not say the fluid pushes up with the body\u2019s weight — it says the FLUID\u2019S weight, the weight of the displaced water, not the weight of the block. A submerged block of gold and a submerged block of aluminium of the same volume feel exactly the same upthrust, because each pushes aside exactly the same amount of water; what a body is made of matters only through how much space it takes. Nor does the principle care whether the body consents to stay down: the upthrust acts on a sinking stone as fully as on a floating cork. What differs from case to case is the verdict of the comparison between that upthrust and the body\u2019s own weight — a comparison this lesson will run so often that it earns its own ledger.' },

    { kind: 'heading', text: 'Archimedes\u2019 Principle, Verbatim' },
    { kind: 'callout', tone: 'theorem', title: 'Archimedes\u2019 principle — the statement to reproduce exactly', text: 'When a body is immersed fully or partially in a fluid, it experiences an upward force that is equal to the weight of the fluid displaced by it.' },
    { kind: 'para', text: 'Every clause of the statement carries load, and the exam habit is to quote it exactly and then explain two or three of its words. Immersed fully or partially: a cork riding high and a stone lying on the pool floor are both covered; the principle does not require the body to be under the surface, only to be in the fluid. It experiences an upward force: one net push, straight up, already the sum of all the small pressure pushes on all the faces — the sideways ones having cancelled each other, the bottom-up one having beaten the top-down one. Equal to the weight of the fluid displaced by it: the conversion clause, and the one that does all the arithmetic of this lesson, because it prices the push in newtons we can compute.' },
    { kind: 'para', text: 'So what exactly is the displaced fluid? It is the fluid that used to occupy the space the body now occupies — the water pushed aside to make room. For a fully submerged body the displaced volume is the body\u2019s whole volume, every cubic centimetre of it. For a floating body, only the part below the waterline has made room; the tip that dries in the air displaces nothing. And the weight in the clause is the weight of THAT fluid: its mass — density times displaced volume — multiplied by g. The principle, read as a recipe, says: measure the room the body made, fill that room with fluid in your mind, weigh the filling, and you have the upthrust. No other property of the body enters.' },
    { kind: 'callout', tone: 'definition', title: 'Buoyant force (upthrust)', text: 'The net upward force a fluid exerts on a body immersed in it, fully or partially. Its magnitude is the weight of the displaced fluid, ρVg; its direction is vertically up; it acts whether the body floats, hovers or sinks.' },
    { kind: 'para', text: 'The principle can also be derived from the pressure picture of the previous lesson, and the derivation is worth half a minute because it shows the two pictures are one. Take a block-shaped body with flat top and bottom faces, each of area A, its top face at depth h1 and its bottom face at depth h2. The water presses down on the top with $P_1 = \\rho_w g h_1$ and up on the bottom with $P_2 = \\rho_w g h_2$. The difference in push is $(P_2 - P_1)A = \\rho_w g (h_2 - h_1)A$ — and $(h_2 - h_1)A$, the height of the block times the area of its faces, is exactly the block\u2019s volume V. The net upward push is $\\rho_w g V$: the weight of the fluid that would fill the block\u2019s space, which is Archimedes\u2019 principle, arrived at by pressure alone. The old lesson\u2019s dam arithmetic and the Greek\u2019s bathtub insight are the same physics wearing different clothes.' },
    { kind: 'callout', tone: 'warn', title: 'The depth trap and the material trap', text: 'A fully submerged body feels the same buoyant force at any depth. Sinking deeper raises the pressure on the top face and on the bottom face equally, and the buoyancy is only the difference between them — which does not change. And buoyancy ignores what the body is made of: two submerged bodies of equal volume feel equal upthrusts whether they are gold or aluminium. Depth and material change the pressure readings, never the ledger\u2019s total.' },

    { kind: 'heading', text: 'The Buoyancy Ledger' },
    { kind: 'para', text: 'Time to give the principle its working clothes. Three factors set the upthrust: the fluid\u2019s density, the displaced volume, and g. Multiply them and the answer is in newtons, because it is a weight — the weight of the displaced fluid. The block will serve as the standing example: a 2 kg block of density 8000 kg/m³, hung by a thread so that it sits fully under the surface of a tank of water. Its volume comes first, from mass divided by density: $V = m/\\rho = 2/8000 = 2.5 \\times 10^{-4}\\ \\text{m}^3$ — a quarter of a litre, a fist-sized body. That quarter-litre of room is what the block made in the water, and the water that would refill it is what we must weigh.' },
    { kind: 'equation', latex: 'F_B = \\rho_{\\text{fluid}}\\, V_{\\text{sub}}\\, g', note: 'Archimedes\u2019 principle as arithmetic: the buoyant force is the weight of the displaced fluid — the fluid\u2019s density, times the submerged volume, times g, in newtons.' },
    { kind: 'derivation', title: 'The ledger of the 2 kg block', statement: 'A 2 kg block of density 8000 kg/m³ hangs fully submerged in water (ρ = 1000 kg/m³, g = 9.8 m/s²). Book the buoyancy, the weight, and what any support must carry.', steps: [
      { label: 'Book the volume', formula: 'V = \\frac{m}{\\rho} = \\frac{2}{8000} = 2.5 \\times 10^{-4}\\ \\text{m}^3', explanation: 'Fully submerged, the displaced water fills exactly the space the block occupies, so the displaced volume is the block\u2019s own volume — its mass over its density.' },
      { label: 'Book the buoyancy', formula: 'F_B = \\rho_w V g = 1000 \\times 2.5 \\times 10^{-4} \\times 9.8 = 2.45\\ \\text{N}', explanation: 'The weight of the displaced water — the only line Archimedes needs: the fluid\u2019s density, the displaced volume, and g.' },
      { label: 'Book the weight', formula: 'W = mg = 2 \\times 9.8 = 19.6\\ \\text{N}', explanation: 'The Earth\u2019s pull on the block, pointed straight down and utterly unchanged by the water around it.' },
      { label: 'Take the difference', formula: 'W_{\\text{app}} = W - F_B = 19.6 - 2.45 = 17.15\\ \\text{N}', explanation: 'What the water does not carry, the support must: thread, hand or floor feels the remaining 17.15 N.' },
    ], result: 'The water shoulders 2.45 N of the block\u2019s 19.6 N weight; anything holding the block fully submerged carries the remaining 17.15 N.' },
    { kind: 'figure', caption: 'The buoyancy ledger for the 2 kg block: the water presses weakly down on the top face and strongly up on the bottom face, and the leftover — 2.45 N up — is the buoyancy; the 19.6 N weight beats it, leaving a support to carry an apparent weight of 17.15 N.', svg: pf5PSvg(700, 360, 'A 2 kg block of density 8000 kg/m³ fully submerged in water: the water presses weakly down on the top face, strongly up on the bottom face; the net upward push is a buoyancy of 2.45 N, the weight is 19.6 N down, and a spring balance would report an apparent weight of 17.15 N.', [
      pf5PTxt(350, 28, 'The buoyancy ledger', 16, cP.tealInk, 'middle', '700'),
      pf5PTxt(350, 46, 'one block, three numbers to book', 10.5, cP.ink),
      pf5PBox(40, 60, 430, 260, cP.paper, cP.sep, 10),
      `<rect x="46" y="90" width="418" height="224" fill="#5eead4" opacity="0.3"/>`,
      pf5PLine(46, 90, 464, 90, cP.teal, 2.5),
      pf5PTxt(60, 306, 'water, ρ = 1000 kg/m³', 10, cP.tealInk, 'start'),
      pf5PBox(215, 150, 90, 80, cP.panel2, cP.orange, 6),
      pf5PTxt(260, 184, '2 kg block', 10.5, cP.ink),
      pf5PTxt(260, 202, 'ρ 8000 kg/m³', 9.5, cP.ink),
      pf5PArrow(240, 126, 240, 144, cP.teal, 2),
      pf5PArrow(280, 126, 280, 144, cP.teal, 2),
      pf5PTxt(260, 116, 'small push on top', 9.5, cP.tealInk),
      pf5PArrow(240, 262, 240, 236, cP.teal, 3.5),
      pf5PArrow(280, 262, 280, 236, cP.teal, 3.5),
      pf5PTxt(260, 280, 'bigger push on the bottom', 9.5, cP.tealInk),
      pf5PArrow(178, 240, 178, 160, cP.green, 3.5),
      pf5PTxt(168, 196, 'buoyancy', 10.5, cP.green, 'end'),
      pf5PTxt(168, 214, '2.45 N', 10.5, cP.green, 'end', '700'),
      pf5PArrow(342, 160, 342, 240, cP.red, 3.5),
      pf5PTxt(354, 196, 'weight', 10.5, cP.red, 'start'),
      pf5PTxt(354, 214, '19.6 N', 10.5, cP.red, 'start', '700'),
      pf5PBox(352, 258, 108, 40, cP.panel, cP.ink, 16),
      pf5PTxt(406, 274, 'apparent weight', 9.5, cP.ink),
      pf5PTxt(406, 290, '17.15 N', 10.5, cP.ink, 'middle', '700'),
      pf5PBox(488, 78, 202, 206, cP.paper, cP.sep, 10),
      pf5PTxt(589, 104, 'THE LEDGER', 12.5, cP.tealInk, 'middle', '700'),
      pf5PTxt(589, 128, 'V = 2.5 × 10⁻⁴ m³', 10, cP.ink),
      pf5PTxt(589, 150, 'buoyancy = ρVg', 10, cP.ink),
      pf5PTxt(589, 168, '= 2.45 N up', 10, cP.ink),
      pf5PTxt(589, 190, 'weight = mg = 19.6 N down', 10, cP.ink),
      pf5PTxt(589, 212, 'balance reads', 9.5, cP.ink),
      pf5PTxt(589, 232, '19.6 − 2.45 = 17.15 N', 11, cP.tealInk, 'middle', '700'),
      pf5PTxt(589, 258, 'the pressure difference', 9.5, cP.tealInk),
      pf5PTxt(589, 272, 'is the upthrust', 9.5, cP.tealInk),
    ]) },
    { kind: 'para', text: 'Figure 1 deserves a slow read, because it holds the whole lesson in one picture. On the block\u2019s top face the water presses down with small arrows; on the bottom face, deeper and harder, it presses up with bigger arrows — that asymmetry, and nothing else, is where the buoyancy comes from. The green arrow banks the leftover: 2.45 N up, the weight of the quarter-litre of water the block displaced. The red arrow banks the Earth\u2019s pull: 19.6 N down, indifferent to the water. And the chip at the bottom right banks the verdict: whatever holds the block — thread, hand or balance — carries only 17.15 N, because the water has already shouldered 2.45 N of the load. That carried remainder has a name, and it is the second half of this lesson\u2019s title.' },
    { kind: 'equation', latex: 'W_{\\text{app}} = W - F_B = mg - \\rho_{\\text{fluid}} V g', note: 'The apparent weight: what a spring balance reports for a body held fully submerged — the true weight minus the water\u2019s share of it.' },
    { kind: 'para', text: 'Apparent weight is not a new kind of weight, and the Earth has not eased its pull. The block still weighs 19.6 N in the tank exactly as it weighs 19.6 N on the bench; what has changed is who carries it. In air, the balance carried all 19.6 N. In the water, the displaced water pushes up with 2.45 N — water helping to hold the block — and the balance carries only what is left. The reading is a report of the SHARE, not of the whole. You have felt this ledger in your own body: stand chest-deep in a swimming pool and the floor presses on your feet far less than usual, because the water is carrying part of your weight; lift a friend waist-deep in water and they feel suddenly manageable. Nothing about your friend changed — the load was re-divided between the water and your arms.' },
    { kind: 'para', text: 'Because the ledger runs the same way every time, it is worth writing the working habit down once as a procedure. Every buoyancy problem in this book, from the spring-balance classic to the crown, is these four moves in some order:' },
    { kind: 'list', items: [
      'Book the volume: how much fluid is pushed aside? A fully submerged body displaces its whole volume; a floating body displaces only the part below the waterline.',
      'Weigh that fluid: the buoyancy is the displaced volume times the fluid\u2019s density times g — the weight of the displaced fluid itself.',
      'Weigh the body: its true weight is mg, unaffected by any fluid around it.',
      'Compare and read: the net force is the weight minus the buoyancy; a support feels the difference (the apparent weight), and a floater is the case where the difference is exactly zero.',
    ] },

    { kind: 'heading', text: 'The Spring-Balance Classic' },
    { kind: 'para', text: 'Now the examination\u2019s favourite dressing of the same ledger. A 5 kg mass is hung from a spring balance; the material has relative density 2.5, which by the end of this lesson you will read as fluently as a mass — for now, take it as given that the relative density 2.5 means the material is two and a half times as dense as water: $\\rho = 2500\\ \\text{kg/m}^3$. The balance is read once in air and once with the mass fully in water, and the pair of readings tells the whole story: the true weight, the water\u2019s share, and the remainder, all in two numbers. Work it through the four moves of the ledger.' },
    { kind: 'example', title: 'The spring-balance classic', steps: [
      'Split: three numbers to build before the reading falls out — the true weight, the volume, the buoyancy.',
      'Take the weight: $W = mg = 5 \\times 9.8 = 49$ N — the reading in air, since the buoyancy of air is negligible at this register.',
      'Take the volume: relative density 2.5 means $\\rho = 2.5 \\times 1000 = 2500\\ \\text{kg/m}^3$, so $V = 5/2500 = 2 \\times 10^{-3}\\ \\text{m}^3$.',
      'Take the buoyancy: $F_B = \\rho_w V g = 1000 \\times 2 \\times 10^{-3} \\times 9.8 = 19.6$ N, straight up.',
      'So, in water the balance reads $W_{\\text{app}} = 49 - 19.6 = 29.4$ N.',
      'Check: the shortcut agrees — $W_{\\text{app}} = W(1 - 1/RD) = 49 \\times 0.6 = 29.4$ N — and the loss, 19.6 N, is exactly the weight of the displaced water.',
    ], answer: '49 N in air; 29.4 N in water' },
    { kind: 'para', text: 'The example hid a shortcut worth bringing into the open, because it is really a small derivation. The buoyancy is $\\rho_w V g$ and the weight is $mg$; for a fully submerged body, $V = m/\\rho_{\\text{body}}$, so the buoyancy is $mg \\times (\\rho_w/\\rho_{\\text{body}})$ — a fixed FRACTION of the weight, namely 1 over the relative density. The water always takes the fraction $w = 1/RD$ of the load and leaves the rest: $W_{\\text{app}} = W(1 - 1/RD)$. For our 5 kg mass the fraction taken is $f = 1/RD = 1/2.5 = 0.4$, so 40 per cent of 49 N — the 19.6 N — goes to the water, and the balance keeps $W_{\\text{app}} = 49 \\times 0.6 = 29.4$ N. Run the algebra backwards and something remarkable appears: divide the air reading by the loss in water and you recover the relative density directly, $RD = W/(W - W_{\\text{app}}) = 49/19.6 = 2.5$. A spring balance, a bucket of water and one division turn a weighing instrument into a density meter. Keep that thought — it is about to become famous.' },
    { kind: 'para', text: 'One more piece of bookkeeping honesty: what the balance actually measures is the tension in its spring. The mass hangs at rest, fully submerged, so the forces on it balance: the tension up, the buoyancy up, the weight down, and $T = W - F_B$. That tension is what the pointer shows — which is why the reading is called the apparent weight at all. And notice the boundary of the method: it works only while the body agrees to hang. A body less dense than water — cork, ice, the iceberg to come — has a buoyancy that would EXCEED its weight when fully submerged; no tension can hold it down, the thread goes slack, and the body rises until part of it clears the surface. To keep such a body under, you must reach in and push DOWN. The balance reads the share of the load the water leaves; it can never read negative, and it cannot lie.' },

    { kind: 'heading', text: 'Float, Sink or Hover' },
    { kind: 'para', text: 'Cut the thread. Freed in mid-water, the 2 kg block sinks to the floor of the tank, and the reason is now pure bookkeeping: its weight 19.6 N beats the biggest buoyancy the water can offer it, 2.45 N. But the verdict was never really weight against buoyancy as two independent quantities — divide both by $Vg$ and the comparison becomes density against density: the body\u2019s $\\rho_{\\text{body}}$ against the fluid\u2019s $\\rho_{\\text{fluid}}$. Two bodies of equal volume displace equal water and feel equal upthrust; the denser one is heavier and wins the downward race. One body in two fluids of equal volume feels equal weight; the denser fluid pushes harder and wins the upward race. Strip away the masses and the volumes, and three fates remain, decided by a single comparison:' },
    { kind: 'list', items: [
      'Less dense than the fluid: floats — the full-immersion buoyancy would exceed the weight, so the body rises until only part of it is submerged.',
      'Equal in density to the fluid: hovers — weight and buoyancy balance with the body fully submerged, at rest at any depth.',
      'Denser than the fluid: sinks — even the full-immersion buoyancy loses to the weight, and the body settles on the floor.',
    ] },
    { kind: 'figure', caption: 'Three fates by density: ice (917 kg/m³) floats with 91.7% of its volume below the surface, a fish matched to the water\u2019s 1000 kg/m³ hovers mid-water, and the 8000 kg/m³ block sinks to the floor.', svg: pf5PSvg(700, 300, 'Float, sink or hover: ice of density 917 kg/m³ floats on water of density 1000 kg/m³ with 91.7% of its volume below the surface; a fish whose density matches the water at 1000 kg/m³ hovers in place; a 2 kg block of density 8000 kg/m³ sinks because its weight beats the buoyancy.', [
      pf5PTxt(350, 28, 'Float, sink or hover — density decides', 16, cP.tealInk, 'middle', '700'),
      pf5PTxt(350, 46, 'three fates for a body left in the water', 10.5, cP.ink),
      pf5PBox(14, 60, 214, 196, cP.paper, cP.sep, 10),
      pf5PBox(243, 60, 214, 196, cP.paper, cP.sep, 10),
      pf5PBox(472, 60, 214, 196, cP.paper, cP.sep, 10),
      pf5PTxt(121, 78, 'FLOATS', 11, cP.green, 'middle', '700'),
      `<rect x="22" y="100" width="198" height="140" fill="#5eead4" opacity="0.3"/>`,
      pf5PLine(22, 100, 220, 100, cP.teal, 2.5),
      pf5PBox(81, 92, 80, 100, cP.panel, cP.tealInk, 4),
      pf5PTxt(121, 208, 'ice: ρ = 917 kg/m³', 9.5, cP.tealInk),
      pf5PTxt(121, 224, '91.7% below the surface', 9.5, cP.ink),
      pf5PTxt(121, 244, 'water: ρ = 1000 kg/m³', 9, cP.teal),
      pf5PTxt(350, 78, 'HOVERS', 11, cP.tealInk, 'middle', '700'),
      `<rect x="251" y="100" width="198" height="140" fill="#5eead4" opacity="0.3"/>`,
      pf5PLine(251, 100, 449, 100, cP.teal, 2.5),
      `<ellipse cx="340" cy="168" rx="30" ry="14" fill="#0d9488"/>`,
      `<polygon points="368,168 388,157 388,179" fill="#0f766e"/>`,
      pf5PCircle(324, 164, 2.5, cP.white),
      pf5PTxt(350, 208, 'fish: ρ = 1000 kg/m³', 9.5, cP.tealInk),
      pf5PTxt(350, 224, 'pushes balance — it hovers', 9.5, cP.ink),
      pf5PTxt(350, 244, 'water: ρ = 1000 kg/m³', 9, cP.teal),
      pf5PTxt(579, 78, 'SINKS', 11, cP.red, 'middle', '700'),
      `<rect x="480" y="100" width="198" height="140" fill="#5eead4" opacity="0.3"/>`,
      pf5PLine(480, 100, 678, 100, cP.teal, 2.5),
      pf5PArrow(579, 130, 579, 170, cP.red, 3),
      pf5PTxt(579, 120, 'weight wins', 9.5, cP.red),
      pf5PBox(537, 196, 84, 44, cP.panel2, cP.orange, 4),
      pf5PTxt(579, 214, '2 kg block', 9.5, cP.ink),
      pf5PTxt(579, 230, 'ρ = 8000 kg/m³', 9, cP.ink),
      pf5PTxt(350, 282, 'density below 1000 floats · at 1000 hovers · above 1000 sinks', 10.5, cP.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 2 stages the three fates with the chapter\u2019s standing witnesses. The first panel is the most famous floating body on Earth: ice, density 917 kg/m³ on water of 1000 kg/m³. Because 917 is less than 1000, the ice floats — but how MUCH of it hides? A floating body cannot choose its draught at random; equilibrium pins it exactly, and the pin is worth its own derivation. The second panel is the fish, the quiet middle case: a body whose density matches the water\u2019s has weight and buoyancy balanced while fully submerged, so it hovers — it can rest at any depth without rising or sinking, which is why a fish trims the gas in its body until it matches the water and then stops swimming hard. The third panel is our block: 8000 against 1000 is no contest, and the block takes the floor.' },
    { kind: 'derivation', title: 'How much of the iceberg hides', statement: 'Ice of density 917 kg/m³ floats in water of density 1000 kg/m³. Show that the submerged fraction is 91.7%, leaving 8.3% above the surface.', steps: [
      { label: 'Write the floating equilibrium', formula: '\\rho_{\\text{ice}} V g = \\rho_w V_{\\text{sub}} g', explanation: 'A floating body\u2019s weight and buoyancy cancel exactly — the whole content of floating equilibrium.' },
      { label: 'Cancel down to a ratio', formula: '\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{\\text{ice}}}{\\rho_w}', explanation: 'The g\u2019s and the total volume cancel, leaving the submerged fraction equal to the density ratio — a pure number.' },
      { label: 'Insert the densities', formula: '\\frac{V_{\\text{sub}}}{V} = \\frac{917}{1000} = 0.917', explanation: 'So 91.7% of every iceberg\u2019s volume is under the sea, whatever the iceberg\u2019s size — small berg or mountain of ice, the split is the same.' },
      { label: 'Read off the tip', formula: '1 - 0.917 = 0.083', explanation: 'The visible tip is the complement: 8.3% — the famous fraction that makes icebergs so dangerous to shipping.' },
    ], result: '91.7% of the iceberg is below the waterline; only 8.3% shows — the density ratio 917/1000 worn as a draught mark.' },
    { kind: 'para', text: 'Return to the sunk block for a moment, because even the sinking case keeps the ledger honest. On the floor of the tank the block is at rest, so the forces on it balance: the weight 19.6 N down, the buoyancy 2.45 N up, and the floor\u2019s normal reaction making up the difference — $N = 19.6 - 2.45 = 17.15$ N. The floor feels exactly the apparent weight, the same 17.15 N a balance would report. Apparent weight is not a property of spring balances; it is the load any support feels once the fluid has taken its share. That is why a diver can lift a heavy anchor that is impossible on deck, and why salvage gets harder with every metre the prize rises into the air.' },
    { kind: 'table', caption: 'The three fates of a body in water', head: ['Density comparison', 'Verdict', 'What the ledger says', 'Witness'], rows: [
      ['body less dense than the fluid', 'floats', 'full-immersion buoyancy would beat the weight; the body rises until partly clear', 'ice at 917 kg/m³ on water at 1000 kg/m³'],
      ['densities equal', 'hovers', 'weight and buoyancy balance with the body fully submerged at any depth', 'the fish, matched to the water'],
      ['body denser than the fluid', 'sinks', 'even the full-immersion buoyancy loses to the weight; the body settles on the floor', 'the 2 kg block at 8000 kg/m³'],
    ] },
    { kind: 'para', text: 'The floating case deserves one more look, because it hides the sentence sailors live by. A floating body is in equilibrium, so its buoyancy equals its weight: the water pushes up with exactly mg. But the buoyancy is the weight of the displaced fluid — so the displaced fluid must weigh exactly mg, the same as the body. A floating body displaces its own WEIGHT of fluid: not its own volume, its own weight, kilogram for kilogram. Take a boat of mass 100 kg: it settles until the water it has pushed aside weighs precisely what the boat weighs, and that is a mass of $m = 100\\ \\text{kg}$ of water — a volume of $V = m/\\rho_w = 100/1000 = 0.1\\ \\text{m}^3$. Load the boat with another 100 kg and it sinks deeper by exactly another tenth of a cubic metre of displacement. The waterline on a hull is a weighing scale, read in draught marks.' },
    { kind: 'equation', latex: 'W = F_B \\quad\\Longrightarrow\\quad \\rho_{\\text{body}} V_{\\text{body}} g = \\rho_{\\text{fluid}} V_{\\text{sub}} g', note: 'Floating equilibrium: weight and buoyancy cancel exactly, so a floater displaces its own weight of fluid.' },
    { kind: 'example', title: 'The boat and the water it pushes aside', steps: [
      'Split: a floating boat is in equilibrium, so the buoyancy is fixed by the weight before any volume is computed.',
      'Take the weight: $W = 100 \\times 9.8 = 980$ N.',
      'Take the displaced volume: the displaced water must weigh the same 980 N, so $V = m/\\rho_w = 100/1000 = 0.1\\ \\text{m}^3$.',
      'Check: a tenth of a cubic metre of water — 100 kg of it — is carrying the whole boat: displacing its own weight of fluid, kilogram for kilogram.',
    ], answer: 'it displaces 0.1 m³ of water; the buoyant force on it is 980 N' },
    { kind: 'callout', tone: 'insight', title: 'Own weight or own volume', text: 'A floating body displaces its own WEIGHT of fluid; a fully submerged body displaces its own VOLUME. The first sentence is equilibrium talking, the second is geometry. Examination questions on ships and submarines are usually asking which of the two sentences applies — decide whether the body is partly clear of the surface, and the sentence picks itself.' },

    { kind: 'heading', text: 'Relative Density: The Pure Number' },
    { kind: 'para', text: 'The densities in this lesson — 8000, 917, 19300 kg/m³ — are honest numbers, but they are dressed in units, and units tie a number to a measuring system. Physics strips the costume by comparing each density with water\u2019s: the relative density of a substance is its density divided by the density of water. Gold\u2019s relative density is 19.3, which says in one unit-free breath that gold is 19.3 times denser than water; turn it back into units whenever wanted, since $\\rho = RD \\times \\rho_w = 19.3 \\times 1000 = 19300\\ \\text{kg/m}^3$. Ice\u2019s is 0.917, aluminium\u2019s is 2.68, and water\u2019s, by construction, is exactly 1 — the reference measured against itself. Every substance files itself on one side or the other of that 1, and the float-and-sink law reads directly off the filing: below 1 floats, at 1 hovers, above 1 sinks.' },
    { kind: 'formula', name: 'Relative density', latex: 'RD = \\frac{\\rho_{\\text{body}}}{\\rho_w} = \\frac{W_{\\text{air}}}{W_{\\text{air}} - W_{\\text{water}}}', note: 'Density compared with water — a pure number with no unit. The second form is the balance method: the weight in air divided by its loss in water.' },
    { kind: 'para', text: 'The second equality in that formula is the spring-balance classic run backwards, and it deserves a worked visit of its own. An ingot of aluminium is weighed and measured: mass 67 kg, volume 0.025 m³. Its density follows from mass over volume, and its relative density by dividing by water — two lines of arithmetic that fix the ingot\u2019s place on the filing system and predict its fate in a lake.' },
    { kind: 'example', title: 'An aluminium ingot, both ways', steps: [
      'Split: density from mass and volume first, then the relative density against water.',
      'Take the density: $\\rho = m/V = 67/0.025 = 2680\\ \\text{kg/m}^3$.',
      'Take the relative density: $RD = 2680/1000 = 2.68$ — aluminium is 2.68 times denser than water.',
      'Check: reversed, $RD \\times 1000 = 2.68 \\times 1000 = 2680\\ \\text{kg/m}^3$; and since 2.68 sits above 1, the ingot sinks in water, exactly as the float-and-sink law promises.',
    ], answer: 'density 2680 kg/m³; relative density 2.68' },
    { kind: 'table', caption: 'The chapter\u2019s density register', head: ['Substance', 'Density (kg/m³)', 'Relative density', 'Fate in water'], rows: [
      ['water', '1000', '1.0', 'the reference itself'],
      ['ice', '917', '0.917', 'floats, 91.7% submerged'],
      ['aluminium', '2680', '2.68', 'sinks'],
      ['the lesson\u2019s 2 kg block', '8000', '8.0', 'sinks; a support feels 17.15 N'],
      ['gold', '19300', '19.3', 'sinks decisively'],
    ] },
    { kind: 'para', text: 'One instrument lives entirely off this section: the hydrometer. It is a sealed float with a heavy bulb at the bottom and a thin calibrated stem, and it works because a floating body displaces its own weight of fluid whatever the fluid is. In a dense liquid, that fixed weight needs less volume, so the hydrometer rides high; in a light liquid it must sink deeper to push aside enough. The depth at which it settles therefore reads the liquid\u2019s density straight off the stem marks — denser liquid, higher ride. The milk-trade version is the lactometer, which reads how much water has been added to milk by how deep it sinks: the lighter the milk, the deeper the instrument rides. One float, one equilibrium, one pure number — the whole of this lesson in a piece of glass.' },
    { kind: 'callout', tone: 'insight', title: 'Why relative density has no unit', text: 'Relative density is a ratio: kg/m³ divided by kg/m³, and the units cancel completely. Gold\u2019s 19.3 means the same thing in any measuring system on Earth, which is precisely why the number is worth quoting at all. A relative density with a unit attached is a sign that the division was never done.' },

    { kind: 'heading', text: 'The Crown and the Balance' },
    { kind: 'para', text: 'The story is the oldest examination question in physics. A king hands a craftsman a lump of gold to make into a crown, the crown comes back with exactly the right mass, and the suspicion arrives with it: has some of the gold been swapped for silver, the craftsman pocketing the difference? The king asks Archimedes to settle the matter without cutting or scratching the crown — a test of composition that must not damage the object. Mass alone cannot answer, for the scales balance: the crown has exactly the mass of the gold issued. What could possibly give the game away? Something that depends not on how MUCH matter is in the crown but on how much SPACE it occupies — and this lesson has been building exactly that quantity all along.' },
    { kind: 'callout', tone: 'historical', title: 'The crown, the bath and the balance', text: 'The famous telling has Archimedes lowering himself into a brim-full bath, watching the overflow, and running through the streets at the discovery. It is a legend written down long after the event, and physicists have long noted its practical weakness: catching and measuring the small overflow from a crown-sized dip is a coarse experiment at best. What the physics honestly supports is quieter and cleverer — the balance method. Hang the crown and an equal mass of pure gold in water, and compare what they lose. The instrument the ancients trusted for gold, the balance, becomes the instrument that catches the thief.' },
    { kind: 'para', text: 'Run the catch with the register of this lesson. The crown has the same mass as the gold it should match, but silver is far lighter than gold per cubic metre — so if silver replaced some gold, the crown\u2019s density lies below gold\u2019s 19300 kg/m³, and its volume, mass over density, is larger than the pure gold lump\u2019s. A bigger submerged volume displaces more water, so by Archimedes\u2019 principle the crown feels a bigger upthrust; hung from a balance, it LOSES more apparent weight than its honest twin. Level in air, the two pans tip in water — the bulkier, less dense crown rises. And the measurement can be made quantitative with the backwards shortcut from the spring-balance section: weigh the crown in air and in water, and $RD = W/(W - W_{\\text{app}})$ hands over its relative density in one division. Anything that reads below gold\u2019s 19.3 is caught, silver and all — no overflow, no bath, no scratched gold, just the ledger read upside down.' },
    { kind: 'para', text: 'Notice how completely the two lessons have merged. The crown question is the float-and-sink law worn as a detective story: same mass, less density, more volume, more displaced water, more buoyancy, more lost apparent weight. Every arrow in that chain is a step you have already computed with pins from this lesson — the 2 kg block\u2019s 2.45 N, the 5 kg mass\u2019s 29.4 N, the iceberg\u2019s 91.7% — and the crown simply asks you to walk the chain in the other shoes. That is the real reason the story survives: not the bath, but the demonstration that weighing things twice, in two different fluids, reveals what a single weighing forever hides.' },

    { kind: 'heading', text: 'Where the Reading Wanders' },
    { kind: 'para', text: 'Take stock of the apparent weight before the chapter moves on. It has two moving parts, and both can move. The first is the body\u2019s true weight $mg$: change g and every balance in the district changes its story — g is not the same on a mountain as at the shore, not the same at the pole as at the equator, not the same down a mine as on the surface, and the next lesson charts all of it. The second is the fluid\u2019s share $\\rho V g$: change the fluid — water to a denser liquid, water to air — and the reading shifts again, which is why the same mass reads 49 N on the bench and 29.4 N under water, and reads differently still in oil or brine. And there is a third wanderer that no fluid controls: put the whole balance in a lift accelerating downward and the spring shortens; let the lift fall freely and the reading goes to zero — the very condition of the satellite, where everything aboard falls together and weighs nothing on any balance.' },
    { kind: 'para', text: 'That is the handover. This lesson gave the second force of the fluids — the push from below, priced at the weight of the displaced fluid — and the honest bookkeeping of what a support actually feels. The next lesson, g\u2019s Variations and the Satellite Register (pf-g-variation-and-satellites), takes the other term of the apparent weight in hand: the g itself, how it weakens with height and with depth, how the Earth\u2019s bulge and spin tilt the scales from pole to equator, and what happens to weight altogether on a spacecraft falling around the planet. Carry the ledger with you: every one of those stories is still a comparison between a pull and a push, and you now know how to book both.' },

    { kind: 'terms', items: [
      { term: 'buoyant force', def: 'The net upward force a fluid exerts on a body immersed in it, fully or partially; also called upthrust. Its size is the weight of the displaced fluid.' },
      { term: 'Archimedes\u2019 principle', def: 'When a body is immersed fully or partially in a fluid, it experiences an upward force equal to the weight of the fluid displaced by it.' },
      { term: 'displaced fluid', def: 'The fluid that would fill the space the body occupies below the surface — the room the body has made in the fluid.' },
      { term: 'apparent weight', def: 'The load a support actually feels for an immersed body: the true weight minus the buoyant force. A spring balance underwater reports exactly this.' },
      { term: 'float and sink law', def: 'A body floats if its density is less than the fluid\u2019s, hovers if the densities are equal, and sinks if its density is greater — a density comparison, never a weight comparison.' },
      { term: 'floating equilibrium', def: 'The state of a body floating at rest: its weight exactly equals its buoyancy, so it displaces exactly its own weight of fluid.' },
      { term: 'relative density', def: 'The ratio of a substance\u2019s density to the density of water (1000 kg/m³); a pure number with no unit — gold\u2019s is 19.3, water\u2019s is exactly 1.' },
      { term: 'submerged fraction', def: 'For a floating body, the fraction of its volume below the surface; it equals the density ratio, 917/1000 = 91.7% for ice on water.' },
      { term: 'hydrometer', def: 'A floating instrument whose settled depth reads a liquid\u2019s density; the milk-testing version is called the lactometer.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How this lesson is examined', text: 'Quote Archimedes\u2019 principle verbatim — "equal to the weight of the fluid displaced" is where the marks live. The classic computation is the spring-balance pair: a 5 kg mass of relative density 2.5 reads 49 N in air and 29.4 N in water — learn that pair and its parts (volume 2 × 10⁻³ m³, buoyancy 19.6 N). The fraction submerged is always a density ratio: 917/1000 = 91.7% below, 8.3% above. Relative-density questions want the no-unit verdict and either direction of the conversion. And the standing trap: once a body is fully submerged, depth changes nothing, and the balance reads the tension — never the full weight.' },
    { kind: 'quiz', items: [
      { q: 'A block hangs fully submerged in water. The buoyant force on it equals:', options: [
        'the weight of the block itself',
        'the mass of the block times the depth of water above it',
        'the pressure on the bottom face times the block\u2019s whole surface area',
        'the weight of the water displaced by the block',
      ], answer: 3, explain: 'By Archimedes\u2019 principle the upthrust equals the weight of the displaced fluid — for the fully submerged 2 kg block, that is 2.45 N, the weight of 2.5 × 10⁻⁴ m³ of water, and not the 19.6 N weight of the block itself.' },
      { q: 'A 5 kg mass of relative density 2.5 hangs from a spring balance, fully in water. The balance reads:', options: [
        '29.4 N',
        '49 N',
        '19.6 N',
        '9.8 N',
      ], answer: 0, explain: 'The mass weighs 49 N and its volume is 2 × 10⁻³ m³, so the water pushes up with 19.6 N. The balance reports the difference: 49 − 19.6 = 29.4 N. The 19.6 N option is the buoyancy alone, not the reading.' },
      { q: 'Ice of density 917 kg/m³ floats in water of density 1000 kg/m³. The fraction of the iceberg below the surface is:', options: [
        '8.3%',
        '91.7%',
        '9.17%',
        'it depends on the iceberg\u2019s shape',
      ], answer: 1, explain: 'For a floating body the submerged fraction equals the density ratio: 917 ÷ 1000 = 0.917, so 91.7% hides below the surface and only the famous 8.3% tip shows — for every iceberg, whatever its shape or size.' },
      { q: 'A body placed in a liquid will float when:', options: [
        'it is hollow, whatever it is made of',
        'its density exactly equals the liquid\u2019s density',
        'its density is less than the density of the liquid',
        'its volume is smaller than the volume of the liquid',
      ], answer: 2, explain: 'Floating is decided by density, not by size, mass or hollowness: ice at 917 kg/m³ floats on water at 1000 kg/m³, a fish hovers because it matches 1000, and the 8000 kg/m³ block sinks. Equal density gives hovering, not floating.' },
      { q: 'Relative density is expressed in:', options: [
        'kilograms per cubic metre',
        'newtons per kilogram',
        'whatever unit the densities were measured in',
        'no unit at all — it is a ratio of two densities',
      ], answer: 3, explain: 'Relative density is a density divided by a density — kg/m³ over kg/m³ — so the units cancel completely and a pure number is left: gold\u2019s 19.3 means the same in any unit system, which is the point of quoting it.' },
    ] },
    { kind: 'exercises', title: 'Practice — Archimedes and apparent weight', sets: [
      { level: 'L1', questions: [
        { q: 'State Archimedes\u2019 principle exactly, and explain what the displaced fluid is for a block hanging fully underwater.', solution: [
          'Take the statement: a body immersed fully or partially in a fluid experiences an upward force equal to the weight of the fluid displaced by it.',
          'So, the displaced fluid is the water that would fill the space the block occupies — for a fully submerged body, a volume exactly equal to the block\u2019s own volume.',
          'Check: the principle says nothing about the block\u2019s material — two submerged blocks of equal volume feel the same upthrust, whether of gold or aluminium.',
        ], answer: 'upthrust = weight of displaced fluid; fully submerged, the displaced volume equals the block\u2019s whole volume' },
        { q: 'Run the force census for the 2 kg block hanging fully submerged on a thread: name each vertical force on the block, its size, and its direction.', solution: [
          'Split: three vertical entries — the Earth\u2019s pull, the water\u2019s push, and the thread\u2019s hold.',
          'Take the weight: $W = mg = 2 \\times 9.8 = 19.6$ N, straight down.',
          'Take the buoyancy: the displaced water is $V = 2.5 \\times 10^{-4}\\ \\text{m}^3$ of it, so $F_B = 1000 \\times 2.5 \\times 10^{-4} \\times 9.8 = 2.45$ N, straight up.',
          'So, the thread carries the remainder, $T = 19.6 - 2.45 = 17.15$ N of tension upward — the block is at rest, and the census closes at zero.',
        ], answer: 'weight 19.6 N down; buoyancy 2.45 N up; thread tension 17.15 N up' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 2 kg block of density 8000 kg/m³ is fully submerged in water of density 1000 kg/m³. Find its volume and the buoyant force on it.', solution: [
          'Split: the volume first, because the buoyancy is priced through it.',
          'Take the volume: $V = m/\\rho = 2/8000 = 2.5 \\times 10^{-4}\\ \\text{m}^3$.',
          'Take the buoyancy: $F_B = \\rho_w V g = 1000 \\times 2.5 \\times 10^{-4} \\times 9.8 = 2.45$ N, directed up.',
          'Check: the block\u2019s own weight is 19.6 N, nearly eight times the upthrust — no wonder it needs a thread to stay under.',
        ], answer: 'V = 2.5 × 10⁻⁴ m³; buoyant force 2.45 N' },
        { q: 'The relative density of gold is 19.3. Find the density of gold, and state the relative density of water itself.', solution: [
          'Take the conversion: $\\rho = RD \\times \\rho_w = 19.3 \\times 1000 = 19300\\ \\text{kg/m}^3$.',
          'So, gold is 19.3 times denser than water — which is why a gold block sinks so decisively.',
          'Take water itself: $RD = \\rho_w/\\rho_w = 1000/1000 = 1$ — the reference measured against itself is exactly 1, by construction.',
          'Check: relative density carries no unit, so 19.3 and 1 are pure numbers, identical in any measuring system.',
        ], answer: 'gold 19300 kg/m³; the relative density of water is exactly 1' },
      ] },
      { level: 'L3', questions: [
        { q: 'A 5 kg mass of relative density 2.5 hangs from a spring balance. Find the reading in air, and then when the mass hangs fully in water.', solution: [
          'Split: true weight first, then volume, buoyancy, and the reading.',
          'Take the weight: $W = mg = 5 \\times 9.8 = 49$ N — the air reading.',
          'Take the volume: RD 2.5 means $\\rho = 2500\\ \\text{kg/m}^3$, so $V = 5/2500 = 2 \\times 10^{-3}\\ \\text{m}^3$.',
          'Take the buoyancy: $F_B = 1000 \\times 2 \\times 10^{-3} \\times 9.8 = 19.6$ N up.',
          'So, the water reading is $W_{\\text{app}} = 49 - 19.6 = 29.4$ N — the balance has handed 19.6 N of the load to the water.',
        ], answer: '49 N in air; 29.4 N in water', figures: [{ caption: 'The spring-balance pair: the same 5 kg mass of relative density 2.5 reads 49 N hanging in air and 29.4 N hanging fully in water.', svg: pf5PSvg(340, 250, 'The same 5 kg mass of relative density 2.5 on a spring balance: in air the balance reads 49 N; fully in water the buoyancy of 19.6 N is deducted and the balance reads 29.4 N.', [
          pf5PTxt(170, 22, 'One mass, two readings', 12.5, cP.tealInk, 'middle', '700'),
          pf5PTxt(170, 40, '5 kg, relative density 2.5', 10, cP.ink),
          pf5PBox(30, 52, 110, 10, cP.panel, cP.ink, 3),
          pf5PLine(85, 62, 85, 70, cP.ink, 2),
          pf5PBox(48, 70, 74, 52, cP.paper, cP.ink, 6),
          pf5PTxt(85, 88, 'balance', 9.5, cP.ink),
          pf5PTxt(85, 106, '49 N', 11, cP.red, 'middle', '700'),
          pf5PLine(85, 122, 85, 136, cP.ink, 2),
          pf5PBox(58, 136, 54, 40, cP.panel2, cP.orange, 4),
          pf5PTxt(85, 160, '5 kg', 10, cP.ink),
          pf5PTxt(85, 196, 'in air', 10.5, cP.tealInk, 'middle', '700'),
          pf5PBox(190, 52, 110, 10, cP.panel, cP.ink, 3),
          pf5PLine(245, 62, 245, 70, cP.ink, 2),
          pf5PBox(208, 70, 74, 52, cP.paper, cP.ink, 6),
          pf5PTxt(245, 88, 'balance', 9.5, cP.ink),
          pf5PTxt(245, 106, '29.4 N', 11, cP.teal, 'middle', '700'),
          pf5PLine(245, 122, 245, 152, cP.ink, 2),
          pf5PBox(196, 132, 98, 76, cP.paper, cP.sep, 6),
          `<rect x="202" y="142" width="86" height="60" fill="#5eead4" opacity="0.3"/>`,
          pf5PLine(202, 142, 288, 142, cP.teal, 2),
          pf5PBox(218, 152, 54, 40, cP.panel2, cP.orange, 4),
          pf5PTxt(245, 176, '5 kg', 10, cP.ink),
          pf5PTxt(245, 224, 'in water', 10.5, cP.tealInk, 'middle', '700'),
          pf5PTxt(170, 244, 'buoyancy takes 19.6 N off the hook', 10, cP.ink),
        ]) }] },
        { q: 'A 2 kg block of density 8000 kg/m³ is weighed from a spring balance while fully underwater. Find the reading, and the loss from the air value.', solution: [
          'Split: weight, buoyancy, difference — the four-move ledger in miniature.',
          'Take the weight: $W = 2 \\times 9.8 = 19.6$ N in air.',
          'Take the buoyancy: $V = 2/8000 = 2.5 \\times 10^{-4}\\ \\text{m}^3$, so $F_B = 1000 \\times 2.5 \\times 10^{-4} \\times 9.8 = 2.45$ N.',
          'So, the underwater reading is $W_{\\text{app}} = 19.6 - 2.45 = 17.15$ N — a loss of 2.45 N.',
          'Check: the loss equals the weight of the displaced water exactly, which is Archimedes\u2019 principle read straight off the pointer.',
        ], answer: 'reading 17.15 N; the loss is 2.45 N' },
      ] },
      { level: 'L4', questions: [
        { q: 'Predict float, hover or sink in water for each body, using relative densities: ice (0.917), aluminium (2.68), gold (19.3), and the lesson\u2019s 2 kg block (8.0).', solution: [
          'Split: the law is one comparison — each body\u2019s density against water\u2019s 1000 kg/m³.',
          'Take each: ice at 0.917 sits below 1 — floats, 91.7% under; aluminium at 2.68, gold at 19.3 and the block at 8.0 all sit above 1 — all sink.',
          'Check: none of the three sinkers can hover — hovering needs an exact density match, the fish\u2019s trick, and none of these numbers is 1.',
        ], answer: 'ice floats; aluminium, gold and the block all sink' },
        { q: 'An iceberg of density 917 kg/m³ floats in water of density 1000 kg/m³. What fraction of its volume is submerged, and what fraction shows above the surface?', solution: [
          'Split: floating equilibrium first; the two fractions follow from it.',
          'Take the equilibrium: weight equals buoyancy, $\\rho_{\\text{ice}} V g = \\rho_w V_{\\text{sub}} g$.',
          'Cancel g and V: $V_{\\text{sub}}/V = 917/1000 = 0.917$, so 91.7% lies under.',
          'So, the visible tip is the complement, $f = 1 - 0.917 = 0.083$: 8.3% above the waterline.',
          'Check: the split is the density ratio, so every iceberg obeys it — big or small, the same 91.7% hides.',
        ], answer: '91.7% submerged; 8.3% above', figures: [{ caption: 'Iceberg cross-section: with ice at 917 kg/m³ on water at 1000 kg/m³, 91.7% of the volume rides below the sea surface and only the 8.3% tip shows.', svg: pf5PSvg(340, 236, 'Iceberg cross-section: ice of density 917 kg/m³ floats in water of density 1000 kg/m³, so 91.7% of its volume lies below the sea surface and only 8.3% shows above as the visible tip.', [
          pf5PTxt(170, 22, 'Only the tip is yours', 12.5, cP.tealInk, 'middle', '700'),
          `<rect x="30" y="72" width="280" height="136" fill="#5eead4" opacity="0.3"/>`,
          pf5PLine(30, 72, 310, 72, cP.teal, 2.5),
          pf5PTxt(264, 62, 'sea surface', 9.5, cP.tealInk, 'start'),
          `<polygon points="152,72 163,48 187,50 195,72" fill="#fef3c7" stroke="#0f766e" stroke-width="2"/>`,
          `<polygon points="126,72 221,72 206,192 141,192" fill="#fef3c7" stroke="#0f766e" stroke-width="2"/>`,
          pf5PTxt(96, 58, 'visible tip: 8.3%', 9, cP.ink),
          pf5PTxt(66, 128, 'ice', 10, cP.tealInk),
          pf5PTxt(66, 144, 'ρ = 917 kg/m³', 9, cP.tealInk),
          pf5PTxt(66, 166, 'water', 10, cP.teal),
          pf5PTxt(66, 182, 'ρ = 1000 kg/m³', 9, cP.teal),
          pf5PLine(230, 76, 230, 188, cP.ink, 1.5, '4 4'),
          pf5PTxt(240, 128, '91.7% of the ice', 9.5, cP.ink, 'start'),
          pf5PTxt(240, 144, 'lies below', 9.5, cP.ink, 'start'),
          pf5PTxt(170, 220, 'floats because 917 is less than 1000', 10.5, cP.tealInk, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A boat of mass 100 kg floats at rest in a lake. What volume of water does it displace, and what is the buoyant force on it?', solution: [
          'Split: floating equilibrium fixes the buoyancy; the displaced volume follows from it.',
          'Take the equilibrium: a floating body\u2019s buoyancy equals its whole weight, $F_B = mg = 100 \\times 9.8 = 980$ N.',
          'Take the volume: the displaced water must weigh the same, so $V = m/\\rho_w = 100/1000 = 0.1\\ \\text{m}^3$.',
          'Check: the boat displaces its own weight of water — a tenth of a cubic metre of the lake is carrying the entire hull.',
        ], answer: 'it displaces 0.1 m³ of water; the buoyant force is 980 N' },
        { q: 'A crown and a lump of pure gold balance exactly on an equal-arm balance in air. The crown is alloyed with silver, so its density is lower than gold\u2019s 19300 kg/m³. When both are dipped in water, which displaces more water, and which loses more apparent weight?', solution: [
          'Split: same mass on both pans, different densities — so different volumes.',
          'Take the volumes: $V = m/\\rho$, and the crown\u2019s density is the lower one, so the crown is the bulkier body of the pair.',
          'So, dipped in water the crown displaces more water, and by Archimedes\u2019 principle it feels the bigger upthrust.',
          'Hence it loses more apparent weight: level in air, the balance tips when both hang in water — the dip is the tell.',
          'Check: made quantitative, $RD = W/(W - W_{\\text{app}})$ reads the crown\u2019s relative density off the two weighings; anything below 19.3 is caught.',
        ], answer: 'the crown displaces more water and loses more apparent weight', figures: [{ caption: 'Crown comparison: the compact gold lump of density 19300 kg/m³ displaces little water; the same-mass, lower-density crown is bulkier and displaces more.', svg: pf5PSvg(340, 244, 'Crown comparison: a lump of gold of density 19300 kg/m³ and a crown of the same mass but lower density hang in brim-full beakers of water; the bulkier crown pushes aside more water than the compact gold.', [
          pf5PTxt(170, 22, 'Same mass, different volume', 12.5, cP.tealInk, 'middle', '700'),
          pf5PTxt(170, 40, 'the crown answers with a bigger volume', 10, cP.ink),
          pf5PBox(40, 60, 110, 122, cP.paper, cP.sep, 6),
          `<rect x="46" y="66" width="98" height="42" fill="#5eead4" opacity="0.35"/>`,
          pf5PLine(46, 66, 144, 66, cP.teal, 2),
          pf5PLine(95, 54, 95, 73, cP.ink, 1.5),
          pf5PBox(70, 74, 50, 30, cP.panel2, cP.amber, 4),
          pf5PTxt(95, 92, 'gold', 9.5, cP.ink),
          pf5PTxt(95, 200, 'displaces little', 9.5, cP.tealInk),
          pf5PTxt(95, 216, 'ρ = 19300 kg/m³', 9.5, cP.ink),
          pf5PBox(190, 60, 110, 122, cP.paper, cP.sep, 6),
          `<rect x="196" y="66" width="98" height="42" fill="#5eead4" opacity="0.35"/>`,
          pf5PLine(196, 66, 294, 66, cP.teal, 2),
          pf5PLine(236, 54, 236, 67, cP.ink, 1.5),
          `<polygon points="216,92 216,74 226,83 236,68 246,83 256,74 256,92" fill="#fef3c7" stroke="#ea580c" stroke-width="2"/>`,
          pf5PTxt(236, 106, 'crown', 9.5, cP.ink),
          pf5PTxt(245, 200, 'displaces more', 9.5, cP.tealInk),
          pf5PTxt(245, 216, 'same mass, lower ρ', 9.5, cP.ink),
          pf5PTxt(170, 234, 'in water, the crown feels the bigger upthrust', 9.5, cP.tealInk, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L6', questions: [
        { q: 'The 2 kg block of density 8000 kg/m³ feels a buoyancy of 2.45 N in water. Moved still fully submerged into a liquid of density 2000 kg/m³ — twice water\u2019s — find the new buoyancy and the new spring-balance reading by ratio reasoning, then verify by direct computation.', solution: [
          'Split: the displaced volume is unchanged, so the buoyancy scales with the fluid\u2019s density alone.',
          'Take the ratio: doubling the density doubles the upthrust, $F_B = 2 \\times 2.45 = 4.9$ N.',
          'Verify directly: $F_B = 2000 \\times 2.5 \\times 10^{-4} \\times 9.8 = 4.9$ N — the product agrees with the ratio.',
          'So, the reading falls to $W_{\\text{app}} = 19.6 - 4.9 = 14.7$ N: the denser liquid shoulders more of the block\u2019s weight.',
          'Check: the reading moves from 17.15 N to 14.7 N for a doubling of density — the apparent weight is a straight-line function of the fluid\u2019s density.',
        ], answer: 'buoyancy 4.9 N; spring-balance reading 14.7 N' },
        { q: 'A hydrometer is built with a heavy bulb at the bottom and a thin calibrated stem above. Explain, from floating equilibrium, why it settles at different depths in liquids of different density — and why the stem is made thin rather than fat.', solution: [
          'Split: two design questions — why the settled depth changes, and why the stem is thin.',
          'Take the equilibrium: in every liquid the hydrometer floats displacing its own weight of fluid — the same displaced volume in each liquid.',
          'So, in a denser liquid that fixed volume fits into a smaller depth: the instrument rides higher; in a lighter liquid it must sink deeper to push aside enough.',
          'Now, the thin stem: a small change in displaced volume then moves the waterline a long way along the stem, spreading the calibration marks wide apart and making the scale readable; a fat stem would crowd the same marks into a few millimetres.',
          'Check: the lactometer is the same instrument reading milk — the lighter the milk, the deeper it rides.',
        ], answer: 'it displaces its own weight of fluid everywhere, so denser liquids float it higher; the thin stem stretches the scale' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.4 — from docs/research/pf-ch05-wip/part-pf505.ts */
/* ================================================================== */

const cQ = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fQ = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf5QSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf5QTxt = (x: number, y: number, s: string, size = 13, color = cQ.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fQ}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf5QLine = (x1: number, y1: number, x2: number, y2: number, color = cQ.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf5QBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf5QCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf5QArrow = (x1: number, y1: number, x2: number, y2: number, color = cQ.ink, w = 2.5): string =>
  pf5QLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf505: Lesson = {
  id: 'pf-g-variation-and-satellites',
  number: '5.5',
  title: 'g\u2019s Variations and the Satellite Register',
  concepts: ['variation of g with height', 'variation of g with depth', 'shape of the Earth', 'orbital velocity', 'geostationary satellite', 'weightlessness in orbit', 'escape speed'],
  objectives: [
    'Apply the height law g = gR²/(R+h)² to evaluate g at altitude: 2.45 m/s² at h = R, 1.089 m/s² at h = 2R, and 9.7 m/s² at 32 km by the small-height shortcut',
    'Derive and apply the depth law g = g(1 − d/R) for a uniform Earth: 4.9 m/s² at depth R/2 and zero at the centre, fading linearly where the height law fades as an inverse square',
    'Explain the latitude variation of g — 9.83 m/s² at the poles against 9.78 m/s² at the equator — through the equatorial bulge, with the spin term ω²R = 0.034 m/s² as the rider',
    'Compute the satellite register: the near-surface orbital speed 7.92 km/s with its 84.6-minute period, the 5.6 km/s orbit at h = R, and the geostationary ring at about 36000 km with a 24-hour period',
    'Explain weightlessness in orbit as free fall together — gravity at the ISS\u2019s 400 km still runs at 8.7 m/s², 89% of the surface value — and verify the escape speed 11.2 km/s = √2 × 7.92 km/s',
  ],
  prerequisites: ['pf-archimedes-and-apparent-weight'],
  sources: ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
  blocks: [
    { kind: 'heading', text: 'One Reading, Many Altitudes' },
    { kind: 'para', text: 'The lesson on Archimedes and apparent weight (pf-archimedes-and-apparent-weight) ended with a balance reading that changed while the body did not: dip the stone in water and the spring balance eases, because the water shoulders part of the weight, and the reading falls by the upthrust even though every gram of stone is still there. Through all of that arithmetic one number sat quietly untouched — g = 9.8 m/s², the pull assumed to act on every kilogram everywhere in the problem. This lesson finally puts that number itself on the examining table. The 9.8 you have been multiplying by since the chapter began is not a constant of nature like G; it is a reading, taken at one special place — the surface of the Earth, averaged over the whole globe — and like every reading it depends on where you stand when you take it. Move away from that place, upward or downward, poleward or equatorward, and the number moves with you.' },
    { kind: 'para', text: 'The variations come in two families, and the chapter has already built both engines. Climb above the surface and the distance from the Earth\u2019s centre grows, so the universal law from The Universal Law (pf-the-universal-law) predicts an inverse-square fade: one radius up, g has fallen to 2.45 m/s²; two radii up, to 1.089 m/s². Descend below the surface and the fade changes character — the mass pulling you down shrinks as you leave more of it above you, and g falls linearly to zero at the centre: halfway down it reads 4.9 m/s². On the real Earth a third, gentler variation rides on top of these: the planet spins and bulges, so the poles read 9.83 m/s² while the equator reads 9.78 m/s². And once the whole ladder is in hand, the lesson opens the satellite register — the short list of speeds and heights that orbiting machinery must answer to: 7.92 km/s to skim the surface, an 84.6-minute lap close in, a climb to about 36000 km for the geostationary ring, and 11.2 km/s to leave the Earth altogether.' },
    { kind: 'para', text: 'The register of constants is the one Mass, Weight and g (pf-mass-weight-and-g) fixed: $G = 6.67 \\times 10^{-11}$ in SI units, the Earth\u2019s mass $M = 6 \\times 10^{24}$ kg, its mean radius $R = 6.4 \\times 10^{6}$ m, and the surface reading $g = 9.8$ m/s². Every number this lesson quotes — 2.45 and 1.089 aloft, 4.9 and 0 below, 9.83 and 9.78 around the globe, 7.92 and 5.6 and 11.2 in the register — is computed from exactly these four constants, which means you can reproduce every one of them with a pencil, and should. Where a value is rounded, the rounding is shown openly: 9.7 m/s² at 32 km is the small-height approximation\u2019s honest figures, and 36000 km is the register\u2019s name for the 35900 km the arithmetic actually delivers. Stating one\u2019s rounding aloud is the first habit of quantitative honesty, and this lesson practises it throughout.' },

    { kind: 'heading', text: 'Climbing Away: g with Height' },
    { kind: 'para', text: 'Start at the surface and go straight up. The quantity the law of gravitation actually sees is not your height above the ground but your distance from the centre of the Earth: standing on the beach you are $R = 6.4 \\times 10^{6}$ m from the centre; in a spacecraft at altitude h you are $R + h$ from it. That single substitution is the whole derivation — the inverse-square law does the rest. Notice what it predicts before any arithmetic is done: g must weaken as you climb, because you are retreating from the mass that makes it; and it can never quite reach zero at any finite distance, because an inverse square never does. The formula below simply makes the retreat quantitative.' },
    { kind: 'derivation', title: 'The height formula', statement: 'A body is at altitude h above the Earth\u2019s surface. Find the acceleration of free fall g at that altitude, in terms of the surface value g.', steps: [
      { label: 'Write the law at the new distance', formula: 'F = \\frac{GMm}{(R+h)^{2}}', explanation: 'The pull on a mass m at altitude h is fixed by its distance from the centre, which is R + h — the height above the ground enters only through this sum.' },
      { label: 'Divide out the test mass', formula: 'g_h = \\frac{GM}{(R+h)^{2}}', explanation: 'Acceleration is force per unit mass, so the m cancels: what remains is the gravitational field strength at the new distance, which is exactly the local g.' },
      { label: 'Anchor to the surface value', formula: 'g_h = g\\left(\\frac{R}{R+h}\\right)^{2}', explanation: 'At the surface the same law reads $g = GM/R^{2}$; dividing the two expressions eliminates G, M and the test mass together, leaving a law that needs nothing but g, R and h.' },
    ], result: 'At altitude h the local g is the surface value multiplied by the square of R/(R+h) — the inverse-square fade, anchored to the surface reading.' },
    { kind: 'equation', latex: 'g_h = g\\left(\\frac{R}{R+h}\\right)^{2}', note: 'The height law: the distance that appears is measured from the centre of the Earth, so the factor is R/(R+h), squared.' },
    { kind: 'para', text: 'Now climb the ladder in whole Earth radii, where the arithmetic is pure fraction work. At altitude h = R you are two radii from the centre, the ratio R/(R+h) is one half, and its square is one quarter: g has fallen to $9.8/4 = 2.45$ m/s². Double the distance from the centre and you quarter the pull — the inverse-square signature, the same stamp the universal law puts on every gravitational reading. Climb again, to h = 2R, and you are three radii out: the ratio is one third, its square one ninth, and g reads $9.8/9 = 1.089$ m/s². A parcel that pulls a spring balance down with 98 N at the surface — a 10 kg parcel in this register — pulls it with just 10.89 N way up there: one ninth of its surface weight, and still falling.' },
    { kind: 'example', title: 'One radius up, two radii up', steps: [
      'Split: the height law needs only the ratio R/(R+h), so both altitudes are fraction work — no constants required.',
      'Take h = R: the distance from the centre doubles, so $g_h = 9.8 \\times (1/2)^{2} = 9.8/4 = 2.45$ m/s².',
      'Take h = 2R: the distance from the centre triples, so $g_h = 9.8 \\times (1/3)^{2} = 9.8/9 = 1.089$ m/s².',
      'Check: quarter for a doubled distance, ninth for a tripled one — the inverse-square ladder, rung by rung, and both values are pins of this lesson\u2019s register.',
    ], answer: 'at h = R: 2.45 m/s²; at h = 2R: 1.089 m/s²' },
    { kind: 'para', text: 'Airliners, mountain observatories and weather balloons never leave the lowest sliver of the atmosphere: 32 km of altitude is barely half a per cent of the Earth\u2019s radius, and the exact law does almost nothing over so short a climb. For such small heights the height law collapses into a shortcut worth having. Expand $(1 + h/R)^{-2}$ for $h \\ll R$ and the leading terms give $g_h \\approx g(1 - 2h/R)$: each kilometre of climb trims about two parts in 6400 off the surface reading. At 32 km the accumulated trim is $64/6400 = 0.01$ — one per cent — so $g_h \\approx 9.8 \\times 0.99 = 9.7$ m/s². That is the number the register pins. Even at an airliner\u2019s ceiling, gravity has given up a single per cent of its surface strength, which is why passengers, coffee and dropped coins behave exactly as they do at sea level.' },
    { kind: 'callout', tone: 'warn', title: 'Where the shortcut wears out', text: 'The small-height form $g(1 - 2h/R)$ is honest only while h is a small fraction of R. At 32 km it and the exact law agree on the quoted 9.7 m/s²; pushed to h = R it returns $9.8 \\times (1 - 2) = -9.8$ m/s² — a negative gravity that does not exist. The exact law $gR^{2}/(R+h)^{2}$ never turns negative and never needs permission: use the shortcut for aeroplanes, the exact law for satellites, and never let a shortcut answer a question outside its altitude.' },

    { kind: 'heading', text: 'Descending: g with Depth' },
    { kind: 'para', text: 'Climbing weakens g because you retreat from the Earth\u2019s mass; descending weakens it too, but for a different reason — some of that mass goes over your head and stops pulling you down. Walk into a mine shaft and the floor of the shaft is indeed closer to the centre, but the shell of rock between you and the surface now surrounds you rather than lying beneath you, and a surrounding shell pulls its contents in no net direction at all. That last fact — that a uniform spherical shell exerts no net force anywhere inside it — is a genuine theorem of gravitation, one this book states and uses but does not prove; the deep books own the proof. What the theorem buys is a beautifully simple picture of the deep Earth: at depth d, only the sphere of rock still beneath your feet pulls you down.' },
    { kind: 'derivation', title: 'The depth formula', statement: 'A shaft descends to depth d below the surface. Taking the Earth\u2019s density as uniform, find g at the bottom of the shaft.', steps: [
      { label: 'Keep only the sphere beneath', formula: 'M_d = M\\left(\\frac{R-d}{R}\\right)^{3}', explanation: 'With uniform density, mass is proportional to volume, so the sphere of rock below the shaft floor — radius R − d — carries the fraction $((R-d)/R)^{3}$ of the whole Earth\u2019s mass. The shell above contributes nothing: it surrounds the floor, and a surrounding shell pulls its contents nowhere.' },
      { label: 'Apply the law at the new radius', formula: 'g_d = \\frac{GM_d}{(R-d)^{2}} = \\frac{GM(R-d)}{R^{3}}', explanation: 'The attracting mass shrinks as $(R-d)^{3}$ while the square of the distance shrinks only as $(R-d)^{2}$, so a single power of R − d survives the division.' },
      { label: 'Anchor to the surface value', formula: 'g_d = g\\left(1 - \\frac{d}{R}\\right)', explanation: 'Writing $GM/R^{2}$ as the surface g turns the whole thing into a straight line: gravity below the surface fades linearly, not as an inverse square.' },
    ], result: 'At depth d the local g is g(1 − d/R): a linear fade that reaches exactly zero at the centre of the Earth.' },
    { kind: 'equation', latex: 'g_d = g\\left(1-\\frac{d}{R}\\right)', note: 'The depth law for a uniform Earth: a straight-line fade from the surface value to zero at the centre.' },
    { kind: 'para', text: 'The readings on the way down are almost disarmingly clean. Halfway to the centre, at depth R/2, the law gives $g(1 - 1/2) = 4.9$ m/s² — exactly half the surface value, as a straight line demands. At the centre itself, d = R and the law gives zero: not because mass is missing — you would be surrounded by the whole of the Earth — but because every gram of it pulls you toward itself, and the pulls of a symmetric surrounding cancel to nothing. An object placed at the centre of the Earth would have no weight at all, though it would be having quite other problems. Notice the contrast with the climb: one radius up, g is still a quarter of its surface value; one radius down, it is gone entirely. Downward, the fade is faster to finish.' },
    { kind: 'para', text: 'Put the two laws side by side and the asymmetry is the lesson. Near the surface, a kilometre of climb costs twice as much g as a kilometre of descent: the height law\u2019s initial slope is $-2g/R$ per metre of altitude, the depth law\u2019s is $-g/R$ per metre of depth. The surface is the peak of the whole ladder — the one place where gravity, in this model, is as strong as it ever gets — and it declines in both directions: steeply and inverse-square above, gently and linearly below. Figure 1 lays all five pinned readings on a single picture: read up the dashed axis for the climbs, down into the interior for the descent, and meet both laws at the surface chip.' },
    { kind: 'figure', caption: 'The g-ladder in one picture: above the surface g fades as the inverse square of distance from the centre — 9.8 at the surface, 2.45 at h = R, 1.089 at h = 2R — and below it the fade is linear — 4.9 at depth R/2, 0 at the centre.', svg: pf5QSvg(680, 400, 'Cross-section of the Earth with a vertical ladder of g readings: at the surface g = 9.8 m/s², at height R above the surface g = 2.45 m/s², at height 2R g = 1.089 m/s², at depth R/2 inside the Earth g = 4.9 m/s², and at the centre g = 0; a side panel notes that above the surface the fade is inverse-square in distance from the centre and below it linear with depth.', [
      pf5QTxt(340, 24, 'The g-ladder', 16, cQ.tealInk, 'middle', '700'),
      pf5QTxt(340, 44, 'one planet, five honest readings of g', 10.5, cQ.ink),
      pf5QCircle(140, 310, 80, cQ.panel, cQ.tealInk, 3),
      pf5QTxt(140, 352, 'Earth', 10.5, cQ.tealInk),
      pf5QLine(140, 310, 140, 66, cQ.ink, 1.5, '5 5'),
      pf5QLine(96, 70, 246, 70, cQ.ink, 1, '4 4'),
      pf5QLine(96, 150, 246, 150, cQ.ink, 1, '4 4'),
      pf5QLine(140, 230, 246, 230, cQ.ink, 1, '4 4'),
      pf5QLine(140, 270, 246, 270, cQ.amber, 1, '4 4'),
      pf5QLine(140, 310, 246, 310, cQ.red, 1, '4 4'),
      pf5QCircle(140, 70, 4, cQ.tealInk),
      pf5QCircle(140, 150, 4, cQ.tealInk),
      pf5QCircle(140, 230, 4, cQ.green),
      pf5QCircle(140, 270, 4, cQ.amber),
      pf5QCircle(140, 310, 4, cQ.red),
      pf5QBox(250, 57, 170, 26, cQ.panel, cQ.tealInk, 13),
      pf5QTxt(335, 74, 'h = 2R — g = 1.089 m/s²', 10.5, cQ.ink),
      pf5QBox(250, 137, 158, 26, cQ.panel, cQ.tealInk, 13),
      pf5QTxt(329, 154, 'h = R — g = 2.45 m/s²', 10.5, cQ.ink),
      pf5QBox(250, 217, 164, 26, cQ.panel, cQ.green, 13),
      pf5QTxt(332, 234, 'surface — g = 9.8 m/s²', 10.5, cQ.ink),
      pf5QBox(250, 257, 178, 26, cQ.panel2, cQ.amber, 13),
      pf5QTxt(339, 274, 'depth R/2 — g = 4.9 m/s²', 10.5, cQ.ink),
      pf5QBox(250, 297, 112, 26, cQ.panel2, cQ.red, 13),
      pf5QTxt(306, 314, 'centre — g = 0', 10.5, cQ.ink),
      pf5QBox(456, 84, 214, 232, cQ.paper, cQ.sep, 10),
      pf5QTxt(563, 110, 'Two rules, one planet', 12.5, cQ.tealInk, 'middle', '700'),
      pf5QTxt(563, 140, 'WITH HEIGHT', 10, cQ.teal, 'middle', '700'),
      pf5QTxt(563, 160, 'inverse-square in the', 10.5, cQ.ink),
      pf5QTxt(563, 178, 'distance from the centre', 10.5, cQ.ink),
      pf5QTxt(563, 198, 'double the distance: g/4', 10.5, cQ.ink),
      pf5QLine(486, 216, 640, 216, cQ.sep, 1.5),
      pf5QTxt(563, 240, 'WITH DEPTH', 10, cQ.amber, 'middle', '700'),
      pf5QTxt(563, 260, 'linear in depth below', 10.5, cQ.ink),
      pf5QTxt(563, 278, 'the surface, to zero', 10.5, cQ.ink),
      pf5QTxt(563, 298, 'halfway down: g/2', 10.5, cQ.ink),
    ]) },
    { kind: 'para', text: 'Figure 1 deserves its long look, because it is the whole lesson in one image. The three chips above the surface — 9.8, 2.45, 1.089 — sit at radii R, 2R and 3R from the centre, and each step outward divides g by the square of the step: by 4, then by 9. The two chips below sit at R/2 and 0, and the division is plain halving: by 2, then to nothing. A student who can redraw this figure from memory — five chips, two laws, one planet — holds every direction question this lesson can be asked. And the picture carries one quiet warning for the calculator: the values above the surface come from the inverse square of the distance from the centre, never of the height above the ground — the commonest slip in the exercise set that closes this lesson.' },
    { kind: 'table', caption: 'The g-ladder in one view', head: ['Where you are', 'Distance from centre', 'g (m/s²)', 'Law at work'], rows: [
      ['on the surface', 'R', '9.8', 'the reference reading'],
      ['altitude h = R', '2R', '2.45', 'inverse square: one quarter'],
      ['altitude h = 2R', '3R', '1.089', 'inverse square: one ninth'],
      ['altitude 32 km', 'R + 32 km', '9.7', 'small-height shortcut'],
      ['depth R/2', 'R/2', '4.9', 'linear: one half'],
      ['the centre', '0', '0', 'complete cancellation'],
    ] },
    { kind: 'para', text: 'So far the Earth has been a perfect sphere of radius R, and the ladder has run on that fiction. The real Earth is squashed. Because it spins once a day, the planet bulges at the equator: the equatorial radius is the larger of the two, and the poles are tucked in toward the centre by comparison. The bulge is small — a fraction of a per cent of the radius — but g can be read to a part in a thousand by a good gravimeter, and the bulge leaves a plain signature: standing at a pole, you are closer to the centre of the Earth than anyone at the equator, so the inverse-square law reads your position stronger. The register pins the two readings: $g_{\\text{pole}} = 9.83$ m/s² and $g_{\\text{equator}} = 9.78$ m/s², a gap of five parts in a thousand.' },
    { kind: 'para', text: 'The spin adds a second, smaller effect, worth a taste here even though the full accounting belongs to the circular-motion lessons later in the shelf. A body on the equator is not standing still in space: it rides a daily circle of radius R, and part of the Earth\u2019s pull must be spent bending its path into that circle rather than pressing it into the ground. One turn per day is an angular speed of $\\omega = 7.27 \\times 10^{-5}$ rad/s, and the centripetal term it demands at the equator is $\\omega^{2}R = 0.034$ m/s² — about a third of one per cent of g. The spin therefore trims the equatorial reading a little further, while the poles, sitting on the axis itself, circle nothing and feel none of it. Bulge and spin point the same way, which is why the equator ends up with the weaker reading on both counts.' },
    { kind: 'para', text: 'Take a 60 kg traveller and a spring balance around the world, and the two effects show up as plain newtons. At the pole the balance reads $60 \\times 9.83 = 589.8$ N — call it 590 N. At the equator, before the spin term, it reads $60 \\times 9.78 = 586.8$ N, and the spin shaves a further $60 \\times 0.034 = 2.04$ N off that, so the full tour costs about five newtons — a difference a careful bathroom scale could genuinely show between a polar and an equatorial bathroom. And yet nothing about the traveller changed. The mass is 60 kg at every latitude; the kilogram is the same kilogram on every bathroom on Earth. What varies is the pull per kilogram and the ground\u2019s answer to it — which is exactly why the beam balance, which compares masses against masses and lets g cancel, reads the same everywhere, while the spring balance, which measures a force, does not.' },
    { kind: 'callout', tone: 'insight', title: 'The balance reads the pull; the kilogram never changes', text: 'Weight varies with latitude — 9.83 m/s² at the poles against 9.78 m/s² at the equator, plus the 0.034 m/s² spin term — because the reading depends on where you stand. Mass does not: the same 60 kg shows 60 kg on a beam balance at both ends of the Earth, because both pans feel the same local g and it cancels. When a question says "my weight changed", check first whether it was the mass or the address that moved.' },

    { kind: 'heading', text: 'The Satellite Register' },
    { kind: 'para', text: 'From standing still at an altitude to moving through one. A satellite is not a thing that has escaped gravity — at the ISS\u2019s height, as this lesson will shortly compute, gravity still pulls with 89% of its surface strength. A satellite is a projectile that keeps missing. Throw a stone and it falls, curving back to the ground; throw it harder from a taller mountain and it lands farther, its path shallower than before, because the ground beneath the path has begun to curve away too. In the limit — fire fast enough — the stone\u2019s curve matches the Earth\u2019s curve exactly, and the falling never brings it down: it misses the planet on every pass, forever. That is all an orbit is, and the register that follows is just the arithmetic of arranging the miss.' },
    { kind: 'para', text: 'How fast must the throw be? For a circular orbit the condition is crisp: gravity, aimed always at the centre, must supply exactly the force the circular path requires. The derivation is three lines, and along the way it cancels something most beginners expect to matter — the satellite\u2019s own mass.' },
    { kind: 'derivation', title: 'The speed of a circular orbit', statement: 'A satellite of mass m travels in a circular orbit of radius r about the Earth, with gravity as its only force. Find the speed the orbit demands.', steps: [
      { label: 'Let gravity do the centripetal work', formula: '\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}', explanation: 'The one force on the satellite points to the centre of the circle, so it is the centripetal force: set the gravitational pull equal to the force a circular path of radius r at speed v demands.' },
      { label: 'Cancel the satellite', formula: 'v = \\sqrt{\\frac{GM}{r}}', explanation: 'The mass m appears on both sides and cancels: every satellite at a given radius travels at the same speed, whether it is a screwdriver or a space station.' },
      { label: 'Evaluate at the surface', formula: 'v = \\sqrt{\\frac{GM}{R}} = \\sqrt{gR}', explanation: 'Near the surface r is close to R, and since $GM = gR^{2}$ the speed is $\\sqrt{gR}$ — about 7.92 km/s in the chapter register.' },
    ], result: 'A satellite skimming the surface needs v = √(gR) ≈ 7.92 km/s; at any radius the circular speed scales as one over the square root of the radius.' },
    { kind: 'equation', latex: 'v = \\sqrt{\\frac{GM}{r}}', note: 'The orbital speed at radius r, set by the planet and the radius alone; the satellite\u2019s own mass cancels out of the job.' },
    { kind: 'para', text: 'Evaluate the surface entry: $v = \\sqrt{gR} = \\sqrt{9.8 \\times 6.4 \\times 10^{6}} = \\sqrt{6.272 \\times 10^{7}} \\approx 7920$ m/s, which the register pins as 7.92 km/s — the entry fee for the lowest possible orbit, paid seventy-nine hundred metres at a time, every second, just above the atmosphere\u2019s ceiling. The same law prices every other altitude. At h = R the orbit\u2019s radius is 2R and the speed falls by the factor $\\sqrt{2}$: $v = 7.92/\\sqrt{2} = 5.6$ km/s. The farther out the circle, the slower the lap — speed falls as the inverse square root of the radius, so quadrupling the radius halves the speed. Low orbits are fast, high orbits are slow, and the exchange rate between height and speed is fixed by one line of algebra.' },
    { kind: 'para', text: 'Speed fixes the lap time, and the lap time of the lowest orbit is one of the register\u2019s two famous numbers. The circumference at the surface is $2\\pi R$ and the speed is 7.92 km/s, so the period is $T = 2\\pi R/v = 2\\pi\\sqrt{R/g} \\approx 5077$ s, which is 84.6 minutes. A satellite skimming the surface — on the airless, idealised Earth of this chapter — would lap the planet in under an hour and a half and see seventeen sunrises a day. Real low satellites fly a little higher than the ideal skimming height, and so take a little longer than 84.6 minutes; the register\u2019s 84.6 is the floor beneath every low orbit, the fastest lap the Earth\u2019s gravity will ever sell.' },
    { kind: 'para', text: 'The register\u2019s other famous number answers a different question: how high must a satellite fly to hang motionless over one spot on the equator? The Earth turns once per day, so the satellite must orbit once per day — in the same direction, directly over the equator, with a period of $T = 24$ h = 86400 s. Note what is being specified: the period, not the height. The radius follows from the orbital law, because period and radius are two ends of one relation, and the height is then just the radius minus the Earth\u2019s. The worked example does the whole chain.' },
    { kind: 'example', title: 'Parking a satellite over one spot', steps: [
      'Split: the demand is a 24-hour period; the radius that delivers it comes from the orbital law, and the height is the radius minus the Earth\u2019s.',
      'Link period to radius: with $v = \\sqrt{GM/r}$ and $T = 2\\pi r/v$, eliminate v to get $r^{3} = GMT^{2}/(4\\pi^{2})$.',
      'Insert the register: $r^{3} = 6.67 \\times 10^{-11} \\times 6 \\times 10^{24} \\times 86400^{2}/(4\\pi^{2}) \\approx 7.57 \\times 10^{22}$, so $r \\approx 4.23 \\times 10^{7}$ m.',
      'Subtract the Earth: $h = 4.23 \\times 10^{7} - 6.4 \\times 10^{6} \\approx 3.59 \\times 10^{7}$ m — 35900 km, which every book rounds to the register\u2019s 36000 km.',
    ], answer: 'r ≈ 4.23 × 10⁷ m from the centre; altitude ≈ 36000 km (35900 km before rounding)' },
    { kind: 'para', text: 'That ring — a circle of radius $4.23 \\times 10^{7}$ m, one lap per day, directly above the equator — is the geostationary ring, and it is the single most valuable piece of real estate in the sky. A satellite parked there turns with the Earth, so from the ground it hangs fixed: a dish aimed once stays aimed forever, which is why the ring carries the communication and weather machines of the whole world, all of them sharing one narrow circle 36000 km up. Notice how far out it is — nearly 6.6 Earth radii from the centre. The price of matching the Earth\u2019s lazy 24-hour turn is a very high, very slow orbit; the price of a fast low orbit is the 7.92 km/s entry fee. The register trades speed for height on a fixed exchange rate, and every satellite on it pays.' },
    { kind: 'figure', caption: 'The satellite register: 7.92 km/s buys a near-surface orbit lapped in 84.6 min; the geostationary ring lies about 36000 km out with a 24-hour period; escape costs 11.2 km/s — √2 times the near-surface speed. Rings are schematic, not to scale.', svg: pf5QSvg(680, 400, 'The satellite register: a small Earth with a dashed inner near-surface orbit whose satellite travels at 7.92 km/s and laps in 84.6 minutes, a dashed outer geostationary ring about 36000 km up with a 24-hour period, and an orange escape arrow leaving the surface at 11.2 km/s — the square root of two times 7.92 km/s. The rings are drawn schematically, not to scale.', [
      pf5QTxt(340, 24, 'The satellite register', 16, cQ.tealInk, 'middle', '700'),
      pf5QTxt(340, 44, 'how fast, how high, how long — and how to leave', 10.5, cQ.ink),
      pf5QCircle(185, 240, 42, cQ.panel, cQ.tealInk, 3),
      pf5QTxt(185, 244, 'Earth', 10.5, cQ.tealInk),
      `<circle cx="185" cy="240" r="64" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="6 5"/>`,
      `<circle cx="185" cy="240" r="145" fill="none" stroke="#65a30d" stroke-width="1.8" stroke-dasharray="6 5"/>`,
      pf5QCircle(248, 229, 4, cQ.tealInk),
      pf5QCircle(325, 202, 4, cQ.green),
      pf5QArrow(217, 267, 352, 372, cQ.orange, 3),
      pf5QBox(372, 80, 250, 46, cQ.paper, cQ.tealInk, 8),
      pf5QTxt(497, 98, 'NEAR-SURFACE ORBIT', 10, cQ.tealInk, 'middle', '700'),
      pf5QTxt(497, 116, 'v = 7.92 km/s · T = 84.6 min', 11, cQ.ink, 'middle', '700'),
      pf5QBox(372, 170, 250, 46, cQ.paper, cQ.green, 8),
      pf5QTxt(497, 188, 'GEOSTATIONARY RING', 10, cQ.green, 'middle', '700'),
      pf5QTxt(497, 206, 'h ≈ 36000 km · T = 24 h', 11, cQ.ink, 'middle', '700'),
      pf5QBox(372, 300, 250, 46, cQ.panel2, cQ.orange, 8),
      pf5QTxt(497, 318, 'ESCAPE SPEED', 10, cQ.orange, 'middle', '700'),
      pf5QTxt(497, 336, 'v = 11.2 km/s = √2 × 7.92', 11, cQ.ink, 'middle', '700'),
      pf5QLine(368, 99, 254, 224, cQ.tealInk, 1.5, '4 4'),
      pf5QLine(368, 193, 330, 200, cQ.green, 1.5, '4 4'),
      pf5QLine(372, 328, 358, 364, cQ.orange, 1.5, '4 4'),
    ]) },
    { kind: 'para', text: 'Figure 2 is the register as a picture: the inner dashed ring for the skimmers at 7.92 km/s and 84.6-minute laps, the outer dashed ring for the 24-hour geostationary club about 36000 km out, and the orange arrow for the one entry that is not an orbit at all — escape, at 11.2 km/s. The rings are drawn schematic, not to scale; the numbers on the chips are the physics. Read the chips as a menu, because every mission since the first launches has ordered from exactly this menu: circle low and fast, circle high and slow, or leave. Which of the three a mission chooses is set by its job — watching the ground favours the slow high ring, science favours the fast low laps, and only a few machines ever need the arrow.' },
    { kind: 'table', caption: 'The satellite register in one view', head: ['Register entry', 'Speed', 'Period', 'Where it lives'], rows: [
      ['near-surface orbit', '7.92 km/s', '84.6 min', 'skimming the surface'],
      ['orbit at h = R', '5.6 km/s', '—', 'one radius above the surface'],
      ['geostationary ring', '—', '24 h', 'about 36000 km above the equator'],
      ['escape from the surface', '11.2 km/s', 'never returns', 'leaves the Earth altogether'],
    ] },
    { kind: 'para', text: 'The register explains one more thing that every beginner gets wrong: why astronauts float. Compute g at the ISS\u2019s altitude of 400 km — one sixteenth of a radius up: $g_h = 9.8 \\times (6400/6800)^{2} = 8.7$ m/s², which is 89% of the surface reading. Gravity up there is nearly full strength; the station does not float because gravity has run out. It floats because it falls — and everything inside it falls with it, at exactly that same 8.7 m/s². In the free-body ledger of chapter 4 (pf-the-free-body-ledger), the astronaut\u2019s weight arrow is still there, its full 8.7 m/s² worth; what is missing is the floor\u2019s normal reaction, because the floor is falling too and never gets to press. A spring balance between astronaut and wall would read zero — the same zero apparent weight the lesson on Archimedes and apparent weight fished out of a bathtub, now for the purest of reasons: free fall, with nothing left to push back.' },
    { kind: 'example', title: 'The ISS reading', steps: [
      'Split: the height law gives the local g; comparing it with 9.8 turns the number into a percentage.',
      'Take the law: at h = 400 km the distance from the centre is 6800 km, so $g_h = 9.8 \\times (6400/6800)^{2} = 8.7$ m/s².',
      'Compare: $8.7/9.8 = 0.89$ — 89% of the surface value; gravity at the station is far from spent.',
      'Check: 400 km is only R/16 — a sixteenth of the radius — so the inverse square has barely begun its work.',
    ], answer: 'g = 8.7 m/s² at 400 km — 89% of the surface value' },
    { kind: 'callout', tone: 'insight', title: 'Orbit is falling with a view', text: 'A satellite never stops falling; it simply keeps missing the planet, because sideways speed carries it over the horizon as fast as gravity pulls it under. The astronauts, the station, the dropped pen: all fall together at the same 8.7 m/s², so no floor force is ever needed and the apparent weight reads zero. "Zero gravity" is the wrong phrase — 89% gravity, zero push-back, is the honest one.' },
    { kind: 'list', items: [
      'Ask where you are: the law of gravitation measures distance from the centre of the Earth, never height above the ground alone.',
      'Above the surface, square the ratio: g at height h is 9.8 multiplied by the square of R/(R+h).',
      'Below the surface, go linear: g at depth d is 9.8 multiplied by (1 − d/R), reaching zero at the centre.',
      'On the real Earth, add the bulge and the spin: 9.83 m/s² at the poles against 9.78 m/s² at the equator, with the 0.034 m/s² spin term riding at the equator only.',
      'In orbit, let gravity be the centripetal force: v = √(GM/r), which is 7.92 km/s at the surface and 5.6 km/s at h = R.',
    ] },

    { kind: 'heading', text: 'Escape: the Last Entry' },
    { kind: 'para', text: 'One entry of the register is not an orbit. Give a satellite exactly 7.92 km/s, parallel to the ground, and it circles the surface; give it a little more and it climbs to a higher, slower circle; give it enough and the climb never ends — the Earth\u2019s pull keeps slowing the craft, but never by quite enough to bring it back, and it coasts away on the boundary between returning and leaving. The least launch speed with that property is the escape speed, and for the Earth\u2019s surface the register pins it at 11.2 km/s.' },
    { kind: 'para', text: 'The arithmetic of the entry is a one-liner in the chapter register: $v_e = \\sqrt{2gR} = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^{6}} = \\sqrt{1.2544 \\times 10^{8}} = 11200$ m/s, which is 11.2 km/s. The structure of the entry is the more interesting half: $\\sqrt{2gR} = \\sqrt{2} \\times \\sqrt{gR}$, so the escape speed is exactly $\\sqrt{2}$ times the near-surface orbital speed — $\\sqrt{2} \\times 7.92 = 11.2$ km/s. And the factor is general, not a coincidence of the surface: at any radius r, escape costs $\\sqrt{2}$ times the circular speed there, so the satellite circling at h = R at 5.6 km/s would need exactly $\\sqrt{2}$ times that speed to leave from the same height. The register\u2019s speeds are one ladder, and $\\sqrt{2}$ is its constant step.' },
    { kind: 'formula', name: 'Escape speed from the Earth\u2019s surface', latex: 'v_e = \\sqrt{2gR}', note: '11.2 km/s in the chapter register — exactly √2 times the 7.92 km/s near-surface orbital speed; the factor √2 holds at every radius.' },
    { kind: 'para', text: 'Why the 2 sits inside the square root — why escape demands exactly this multiple and no other — is an energy argument: it compares the kinetic energy of the launch with the depth of the gravity well being climbed out of, and that bookkeeping belongs to the chapters that own work and energy. This lesson does what a first pass honestly can: it states the result, verifies its arithmetic against the register, and flags the derivation as owed. A physics book that pretended to derive more than it had shown would be teaching you the wrong habit; the deep books own the proof, and by the time you reach it, the number 11.2 will already be an old friend.' },

    { kind: 'heading', text: 'What the Chapter Collected' },
    { kind: 'para', text: 'This lesson was the last of the chapter\u2019s new physics, and it spent the universal law four different ways. The Universal Law (pf-the-universal-law) supplied the inverse square; Mass, Weight and g (pf-mass-weight-and-g) supplied the surface reading it all hangs from; Thrust, Pressure and Hydrostatics (pf-thrust-pressure-and-hydrostatics) and Archimedes and Apparent Weight (pf-archimedes-and-apparent-weight) put g to work in fluids; and this lesson let g move — up the inverse-square ladder to 2.45 and 1.089, down the linear one to 4.9 and 0, around the bulged globe from 9.83 to 9.78, and out along the register to 7.92 km/s, 84.6 minutes, 36000 km and escape at 11.2. Four constants — G, M, R and g — have now produced every number in the chapter, which is the chapter\u2019s whole argument: gravitation is one law wearing many costumes.' },
    { kind: 'para', text: 'The Gravitation Register (pf-the-gravitation-register), the chapter\u2019s final lesson, now collects the shelf: every law, every pinned number and every worked method of the six lessons, re-worked and cross-examined until it is revision-proof. Walk into it holding this lesson\u2019s two pictures. The first is the g-ladder — 9.8 at the surface, 2.45 one radius up, 1.089 two radii up, 4.9 half a radius down, 0 at the centre, with the bulge and the spin splitting the surface reading into 9.83 and 9.78. The second is the satellite register — 7.92 km/s to orbit, 84.6 minutes per low lap, 36000 km for the 24-hour ring, 11.2 km/s to leave, and √2 forever the step between orbit and escape. Both pictures are yours to redraw from memory; when you can, the chapter has done its work.' },
    { kind: 'terms', items: [
      { term: 'variation of g with height', def: 'The law g at height h = gR²/(R+h)²: above the surface, gravity fades as the inverse square of the distance from the Earth\u2019s centre — 2.45 m/s² at h = R, 1.089 m/s² at h = 2R.' },
      { term: 'variation of g with depth', def: 'The law g at depth d = g(1 − d/R), for a uniform Earth: a linear fade below the surface — 4.9 m/s² at depth R/2 and exactly zero at the centre.' },
      { term: 'small-height approximation', def: 'For h much smaller than R, g at height h is approximately g(1 − 2h/R); at 32 km it gives 9.7 m/s², one per cent below the surface value.' },
      { term: 'shape of the Earth', def: 'The spinning Earth bulges at the equator, so the poles sit closer to the centre and gravity reads stronger there: 9.83 m/s² at the poles against 9.78 m/s² at the equator.' },
      { term: 'rotation term ω²R', def: 'The slice of equatorial gravity spent supplying the daily circle: with ω = 7.27 × 10⁻⁵ rad/s, it amounts to 0.034 m/s², trimming the equatorial reading further.' },
      { term: 'orbital velocity', def: 'The speed a circular orbit of radius r demands: v = √(GM/r), with gravity as the centripetal force; near the surface it is 7.92 km/s, independent of the satellite\u2019s mass.' },
      { term: 'geostationary satellite', def: 'A satellite over the equator with a 24-hour period, hovering over one ground spot; its ring lies about 36000 km up, at r = 4.23 × 10⁷ m from the centre.' },
      { term: 'weightlessness in orbit', def: 'The state of a spacecraft and its contents falling freely together; at the ISS\u2019s 400 km, g is still 8.7 m/s² (89% of surface), but with no push-back the apparent weight reads zero.' },
      { term: 'escape speed', def: 'The least launch speed that never returns: v = √(2gR) = 11.2 km/s from the surface — exactly √2 times the near-surface orbital speed.' },
      { term: 'free fall', def: 'Motion under gravity alone, with nothing pushing back; an orbit is free fall that keeps missing the ground, which is why its occupants float.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How this lesson is examined', text: 'Direction questions open most papers: g weakens whether you climb or descend — name the law and quote the reading (2.45 at h = R, 4.9 at depth R/2, 0 at the centre). The latitude question wants the bulge named as the chief cause of 9.83 against 9.78, with the 0.034 m/s² spin term added as the rider. Register questions are recall with arithmetic: 7.92 km/s, 84.6 min, 36000 km and 11.2 km/s, all tied together by √2. And the weightlessness item is marked for the words free fall together — "no gravity in space" scores zero, because at 400 km gravity still runs at 89%.' },
    { kind: 'quiz', items: [
      { q: 'A satellite orbits at an altitude of one Earth radius (h = R). Compared with the surface value of 9.8 m/s², the acceleration due to gravity up there is:', options: [
        'half the surface value — 4.9 m/s²',
        'one quarter of the surface value — 2.45 m/s²',
        'one ninth of the surface value — 1.089 m/s²',
        'still 9.8 m/s², because g is a universal constant',
      ], answer: 1, explain: 'At h = R the distance from the centre of the Earth doubles, from R to 2R, and the height law squares the ratio: g = 9.8 × (1/2)² = 2.45 m/s². The ninth (1.089 m/s²) belongs two radii up, at h = 2R, where the distance triples; and g is never a universal constant — it is a reading that moves with altitude.' },
      { q: 'At the exact centre of the Earth, the acceleration due to gravity is:', options: [
        '9.8 m/s², the same as at the surface',
        '4.9 m/s², half the surface value',
        'zero — the pulls of the surrounding matter cancel in every direction',
        'enormous, because all of the Earth\u2019s mass lies on every side',
      ], answer: 2, explain: 'The depth law g = g(1 − d/R) reaches zero exactly at d = R. Physically, every gram of the Earth surrounds the centre symmetrically, so each pull is answered by an equal pull the opposite way and nothing is left over. Note the asymmetry with height: one radius up, g is still 2.45 m/s²; one radius down, it is gone.' },
      { q: 'Gravity reads 9.83 m/s² at the poles but only 9.78 m/s² at the equator. The chief reason is:', options: [
        'the Earth\u2019s spin alone, which accounts for the whole gap',
        'the equator lies farther from the Sun during the counting',
        'the poles are colder, and cold strengthens gravity',
        'the spinning Earth bulges at the equator, so the poles sit closer to the centre',
      ], answer: 3, explain: 'The spinning Earth bulges at the equator, so the equatorial surface lies farther from the centre, and the inverse-square law reads it weaker: 9.78 against the poles\u2019 9.83. The spin adds a further small trim — the 0.034 m/s² rotation term — but the bulge is the pinned chief cause. Temperature and the Sun play no part in the reading.' },
      { q: 'The orbital speed a satellite needs to circle just above the Earth\u2019s surface is about:', options: [
        '7.92 km/s',
        '11.2 km/s',
        '84.6 km/s',
        '9.8 km/s',
      ], answer: 0, explain: 'Letting gravity supply the centripetal force gives v = √(gR) = √(9.8 × 6.4 × 10⁶) ≈ 7920 m/s — the register\u2019s 7.92 km/s. The 11.2 km/s is the escape speed, √2 times larger; 84.6 is the period of the low orbit, measured in minutes; and 9.8 confuses an acceleration with a speed.' },
      { q: 'Astronauts float inside the orbiting space station because:', options: [
        'gravity is absent 400 km up, so nothing pulls them down',
        'the station and everything inside it fall toward Earth together — free fall',
        'the outward centrifugal force exactly cancels their weight',
        'they are moving so fast that gravity cannot catch them',
      ], answer: 1, explain: 'At 400 km gravity still pulls with 8.7 m/s² — 89% of the surface value — so it has not gone away. The float happens because the station, the astronaut and a dropped pen all fall with that same acceleration, nothing pushes back, and the apparent weight reads zero. Free fall together is the phrase the marker wants; force-cancellation stories are not the physics.' },
    ] },
    { kind: 'exercises', title: 'Practice — g\u2019s variations and the satellite register', sets: [
      { level: 'L1', questions: [
        { q: 'You climb from the surface to an altitude of one Earth radius. Does g rise or fall, and what is the new reading?', solution: [
          'Split: the question asks for a direction and a number — the height law supplies both.',
          'Take the law: at altitude h, $g_h = gR^{2}/(R+h)^{2}$ — the distance from the centre is what counts, and it has doubled.',
          'Put h = R: the ratio is one half and its square one quarter, so $g_h = 9.8/4 = 2.45$ m/s².',
          'Check: g always weakens as you climb — quarter for a doubled distance is the inverse-square signature.',
        ], answer: 'g falls; at h = R it is 2.45 m/s² (one quarter of 9.8)' },
        { q: 'You descend from the surface down a mine shaft to depth R/2. Does g rise or fall, and what is the reading there — and at the centre of the Earth?', solution: [
          'Split: a direction and two readings — the depth law gives all three.',
          'Take the law: at depth d, $g_d = g(1 - d/R)$ — a straight-line fade, not an inverse-square one.',
          'Put d = R/2: $g_d = 9.8 \\times 0.5 = 4.9$ m/s², exactly half the surface value.',
          'Check: at the centre, d = R gives exactly 0 — going down, like going up, weakens g, but by a different law.',
        ], answer: 'g falls; 4.9 m/s² at depth R/2, and 0 at the centre' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the acceleration of free fall at altitudes h = R and h = 2R above the surface, showing the ratio work in full.', solution: [
          'Split: two altitudes, one formula — evaluate the square of R/(R+h) each time.',
          'Take h = R: the distance from the centre doubles, so $g_h = 9.8 \\times (1/2)^{2} = 2.45$ m/s².',
          'Take h = 2R: the distance triples, so $g_h = 9.8 \\times (1/3)^{2} = 9.8/9 = 1.089$ m/s².',
          'Check: doubled distance quarters the value, tripled distance ninths it — the inverse-square ladder, rung by rung.',
        ], answer: '2.45 m/s² at h = R; 1.089 m/s² at h = 2R' },
        { q: 'An airliner cruises at 32 km. Use the small-height approximation to find g there, and explain why the exact height law gives almost the same answer.', solution: [
          'Split: run the shortcut first, then check its honesty against the exact law.',
          'Take the shortcut: $g_h \\approx g(1 - 2h/R) = 9.8 \\times (1 - 64/6400) = 9.8 \\times 0.99 = 9.7$ m/s².',
          'Compare: the exact law uses the ratio $6400/6432$, which also rounds to 9.7 m/s² — at 32 km the two roads agree.',
          'Check: 32 km is only half a per cent of R (32/6400 = 0.005), so the terms the shortcut discards are tiny.',
        ], answer: 'g ≈ 9.7 m/s² at 32 km; the shortcut is safe because h is a small fraction of R' },
      ] },
      { level: 'L3', questions: [
        { q: 'For a uniform Earth, derive the depth law and evaluate g at depth R/2 and at the centre; state how the fade with depth differs from the fade with height.', solution: [
          'Split: a derivation, two evaluations, and one comparison.',
          'Derive: only the sphere of radius R − d attracts, carrying the fraction $((R-d)/R)^{3}$ of the mass, so $g_d = GM(R-d)/R^{3} = g(1 - d/R)$.',
          'Evaluate: at d = R/2, $g_d = 9.8/2 = 4.9$ m/s²; at d = R, $g_d = 0$.',
          'Compare: depth fades linearly to zero; height fades as an inverse square — and per kilometre near the surface, the climb costs twice what the descent costs.',
        ], answer: 'g_d = g(1 − d/R): 4.9 m/s² at R/2, 0 at the centre; linear below the surface, inverse-square above' },
        { q: 'Show that a satellite skimming just above the surface needs a speed of about 7.92 km/s to stay in a circular orbit.', solution: [
          'Split: set gravity as the centripetal force, then evaluate at r = R.',
          'Set: $GMm/R^{2} = mv^{2}/R$, so $v = \\sqrt{GM/R}$.',
          'Rewrite: since $GM = gR^{2}$, the speed is $v = \\sqrt{gR} = \\sqrt{9.8 \\times 6.4 \\times 10^{6}} \\approx 7920$ m/s — 7.92 km/s.',
          'Check: the satellite\u2019s mass cancelled, so every low satellite, heavy or light, needs the same 7.92 km/s.',
        ], answer: 'v = √(gR) ≈ 7.92 km/s, whatever the satellite\u2019s mass' },
      ] },
      { level: 'L4', questions: [
        { q: 'A communication satellite must hover over one point on the equator. Find the radius of its orbit and its height above the surface.', solution: [
          'Split: hovering demands a 24-hour period; the period fixes the radius, and the radius fixes the height.',
          'Take the link: $r^{3} = GMT^{2}/(4\\pi^{2})$ with $T = 86400$ s — one lap per day.',
          'Compute: $r^{3} = 6.67 \\times 10^{-11} \\times 6 \\times 10^{24} \\times 86400^{2}/(4\\pi^{2})$, giving $r \\approx 4.23 \\times 10^{7}$ m.',
          'Hence: $h = 4.23 \\times 10^{7} - 6.4 \\times 10^{6} \\approx 3.59 \\times 10^{7}$ m — 35900 km, rounded in every register to 36000 km.',
        ], answer: 'r ≈ 4.23 × 10⁷ m; height ≈ 36000 km (35900 km before rounding)' },
        { q: 'Find the period of a hypothetical satellite orbiting just above the Earth\u2019s surface.', solution: [
          'Split: the lap time is the circumference divided by the speed, and both are known.',
          'Take: $T = 2\\pi R/v = 2\\pi \\times 6.4 \\times 10^{6}/7920 \\approx 5077$ s.',
          'Convert: $5077/60 \\approx 84.6$ min — under an hour and a half per lap.',
          'Check: the same number falls out of $T = 2\\pi\\sqrt{R/g}$ — the two forms must agree, and they do.',
        ], answer: 'T ≈ 5077 s ≈ 84.6 min' },
      ] },
      { level: 'L5', questions: [
        { q: 'The escape speed from the Earth\u2019s surface is 11.2 km/s and the near-surface orbital speed is 7.92 km/s. Verify the √2 relation between them, and state where the √2 comes from.', solution: [
          'Split: verify the arithmetic, then state — honestly — which book owns the derivation.',
          'Verify: $\\sqrt{2} \\times 7.92 = 11.2$ km/s; equally, $v_e = \\sqrt{2gR} = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^{6}} = 11.2$ km/s.',
          'State: at any radius the escape speed is $\\sqrt{2}$ times the circular speed there — the factor is general, not a coincidence of the surface.',
          'Check: the full derivation compares launch kinetic energy with the depth of the gravity well — energy bookkeeping the deep books own; this lesson verifies and does not pretend to derive.',
        ], answer: '11.2 = √2 × 7.92 km/s; the √2 holds at every radius (energy derivation deferred)' },
        { q: 'The ISS orbits at 400 km. Find g there as a percentage of the surface value, and explain why its astronauts still float.', solution: [
          'Split: the height law gives the number; free fall gives the floating.',
          'Take the law: the distance from the centre is 6800 km, so $g_h = 9.8 \\times (6400/6800)^{2} = 8.7$ m/s².',
          'Compare: $8.7/9.8 = 0.89$ — 89% of the surface value; gravity up there is far from spent.',
          'So, the floating is free fall together: station, astronaut and pen all accelerate at the same 8.7 m/s², nothing pushes back, and the apparent weight reads zero.',
        ], answer: 'g = 8.7 m/s² (89% of surface); astronauts float because station and contents fall together', figures: [{ caption: 'Free fall together at 400 km: the station and the astronaut share the same 8.7 m/s² — 89% of the surface 9.8 — so nothing pushes back and the apparent weight reads zero.', svg: pf5QSvg(320, 236, 'The space station at 400 km altitude: the station and the astronaut inside both accelerate toward Earth at the same 8.7 m/s² — 89% of the surface value 9.8 — so they fall together and the astronaut floats.', [
          pf5QTxt(160, 20, 'Free fall together', 12, cQ.tealInk, 'middle', '700'),
          pf5QTxt(160, 50, 'ISS — 400 km up', 10, cQ.ink),
          pf5QBox(138, 62, 44, 26, cQ.panel2, cQ.orange, 5),
          pf5QCircle(153, 75, 4.5, cQ.tealInk),
          pf5QTxt(196, 79, 'astronaut', 9.5, cQ.tealInk, 'start'),
          pf5QArrow(150, 94, 150, 128, cQ.tealInk, 2.5),
          pf5QArrow(170, 94, 170, 128, cQ.tealInk, 2.5),
          pf5QTxt(160, 150, 'both fall at g = 8.7 m/s²', 10.5, cQ.tealInk, 'middle', '700'),
          pf5QTxt(160, 168, '89% of the surface 9.8', 10, cQ.ink),
          `<path d="M 30 217 A 500 500 0 0 1 290 217 L 290 236 L 30 236 Z" fill="#fef3c7" stroke="none"/>`,
          `<path d="M 30 217 A 500 500 0 0 1 290 217" fill="none" stroke="#0f766e" stroke-width="2.5"/>`,
          pf5QTxt(160, 226, 'Earth', 9.5, cQ.tealInk),
        ]) }] },
      ] },
      { level: 'L6', questions: [
        { q: 'A spring balance and a 60 kg mass travel from the pole to the equator. Describe how the reading changes, giving the two g values, and add the rotation note.', solution: [
          'Split: two effects — the bulge, through the inverse-square law, and the spin.',
          'Take the bulge: the poles sit nearer the centre, so g reads 9.83 m/s² there against 9.78 m/s² at the equator — the balance reading drops by about one part in two hundred.',
          'Take the spin: the equatorial rider needs $\\omega^{2}R = 0.034$ m/s² of gravity for the daily circle (with $\\omega = 7.27 \\times 10^{-5}$ rad/s), trimming the equatorial reading further.',
          'Check: the mass itself never changed — a beam balance would read the same 60 kg at both ends of the Earth, because the local g cancels on its pans.',
        ], answer: 'reading falls from the 9.83 m/s² pole to the 9.78 m/s² equator (spin trims 0.034 m/s² more); the mass is unchanged', figures: [{ caption: 'The bulged Earth: the poles sit closer to the centre, so g reads 9.83 m/s² there against 9.78 m/s² at the equator, with the spin term ω²R = 0.034 m/s² trimming the equatorial reading further (bulge exaggerated).', svg: pf5QSvg(320, 260, 'Cross-section of the bulged Earth, wider at the equator than tall: the poles are marked with g = 9.83 m/s² and the equator with g = 9.78 m/s², a curved arrow shows the daily spin, and a note gives the spin term ω²R = 0.034 m/s². The bulge is drawn exaggerated.', [
          pf5QTxt(160, 20, 'The bulged Earth', 12, cQ.tealInk, 'middle', '700'),
          pf5QTxt(14, 40, 'spin: ω²R = 0.034 m/s²', 9.5, cQ.amber, 'start'),
          `<ellipse cx="160" cy="135" rx="100" ry="85" fill="#fef3c7" stroke="#0f766e" stroke-width="3"/>`,
          pf5QTxt(160, 84, '(bulge exaggerated)', 9.5, cQ.ink),
          pf5QCircle(160, 50, 4, cQ.tealInk),
          pf5QCircle(160, 220, 4, cQ.tealInk),
          pf5QCircle(260, 135, 4, cQ.amber),
          pf5QCircle(60, 135, 4, cQ.amber),
          `<path d="M 250 82 Q 278 100 270 126" fill="none" stroke="#d97706" stroke-width="2.5"/>`,
          pf5QCircle(270, 126, 3.5, cQ.amber),
          pf5QTxt(80, 244, 'poles: g = 9.83 m/s²', 10.5, cQ.tealInk, 'middle', '700'),
          pf5QTxt(235, 244, 'equator: g = 9.78 m/s²', 10.5, cQ.amber, 'middle', '700'),
        ]) }] },
        { q: 'A satellite orbits at altitude h = R. Find its speed, and connect it to the near-surface value of 7.92 km/s.', solution: [
          'Split: the orbit radius is 2R; the orbital-speed law does the rest.',
          'Take: $v = \\sqrt{GM/r}$ with r = 2R, so $v = 7.92/\\sqrt{2} = 5.6$ km/s.',
          'Connect: doubling the radius divides the circular speed by $\\sqrt{2}$ — the same ladder that links the 7.92 of orbit to the 11.2 of escape, rung by rung.',
          'Check: heavier satellites at that altitude need exactly the same speed — mass never enters the orbital law.',
        ], answer: 'v = 5.6 km/s = 7.92/√2 at h = R' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 4.5 — from docs/research/pf-ch05-wip/part-pf506.ts */
/* ================================================================== */

const cR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fR = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf5RSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf5RTxt = (x: number, y: number, s: string, size = 13, color = cR.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fR}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf5RLine = (x1: number, y1: number, x2: number, y2: number, color = cR.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf5RBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf5RCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf5RArrow = (x1: number, y1: number, x2: number, y2: number, color = cR.ink, w = 2.5): string =>
  pf5RLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf506: Lesson = {
  id: 'pf-the-gravitation-register',
  number: '5.6',
  title: 'The Gravitation Register',
  concepts: ['gravitation', 'g', 'pressure', 'buoyancy', 'relative density', 'orbital motion', 'escape speed'],
  objectives: [
    'Read the chapter’s formula wall as one connected system — sixteen statements from F = Gm₁m₂/r² to vₑ = √(2gR) — and quote each with its pinned numbers',
    'Re-work the classic five cold: the h = R satellite (2.45 m/s² and 5.6 km/s), the moon weight pair (588 N and about 100 N), the dam thrust (9.8 × 10⁶ N), the spring balance (49 N falling to 29.4 N) and the half-depth mine (4.9 m/s²)',
    'Retire the chapter’s six standing misconceptions with register numbers, from "heavier falls faster" to "weightlessness means no gravity"',
    'Place the escape ladder (11.2 km/s Earth, 2.38 km/s Moon) and the Kepler III taster (the 27.3-day ratio) in the chapter’s frame, and hand on to Work, Energy and Power',
  ],
  prerequisites: ['pf-the-universal-law', 'pf-mass-weight-and-g', 'pf-thrust-pressure-and-hydrostatics', 'pf-archimedes-and-apparent-weight', 'pf-g-variation-and-satellites'],
  sources: ['cengage-p2-gravitation', 'ncert-class9-gravitation', 'ncert-keph108-gravitation-deep'],
  blocks: [
    { kind: 'heading', text: 'Five Lessons, One Register' },
    { kind: 'para', text: 'Chapter 5 has been building a single register, entry by entry. The Universal Law (pf-the-universal-law) opened it with the pull that every pair of masses exerts on every other — $F = G\\,m_1m_2/r^2$, the one law this whole book keeps returning to. Mass, Weight and g (pf-mass-weight-and-g) cashed that pull at the surface as $g = GM/R^2 \\approx 9.8$ m/s² and taught the chapter’s first great distinction: mass in kilograms against weight in newtons. Thrust, Pressure and Hydrostatics (pf-thrust-pressure-and-hydrostatics) followed the weight onto the surfaces it presses, and into the water it presses through. Archimedes and Apparent Weight (pf-archimedes-and-apparent-weight) found the water pushing back, and priced the push in displaced newtons. And g’s Variations and the Satellite Register (pf-g-variation-and-satellites) carried the same law upstairs — to weakening g, to circling satellites, to the escape ladder. Five lessons, five entries, one story: this lesson adds nothing new, and that is exactly its job.' },
    { kind: 'para', text: 'The word register is meant in the old bookkeeping sense: not a mere list, but a ledger a business can be run from. A shop’s register tells you what is in stock, what each item costs and where every number came from; this chapter’s register tells you which laws are in stock, what each one computes and which lesson pinned it. The sky half of the ledger — gravitation, g, orbits, escape — and the water half — pressure, buoyancy, floating — are not two businesses. They are one: weight is the gravitational force, pressure is weight spread over an area, buoyancy is the difference between the pressure on a body’s bottom and the pressure on its top, and an orbit is a fall that keeps missing. Figure 1 draws the whole ledger as a map, with every hand-off marked.' },
    { kind: 'figure', caption: 'The chapter map: five lessons, each with its one-line law, hand their pinned numbers down to the register (5.6), which re-works them and hands on to the next chapter.', svg: pf5RSvg(720, 330, 'Chapter map of gravitation: five lesson nodes — 5.1 The Universal Law with F = Gm₁m₂/r², 5.2 Mass, Weight and g with W = mg, 5.3 Thrust, Pressure and Hydrostatics with P = ρgh, 5.4 Archimedes and Apparent Weight with buoyancy F = ρVg, 5.5 g’s Variations and the Satellite Register with g = 2.45 at h = R and escape 11.2 km/s — arrows from all five hand down into the highlighted 5.6 register node, which collects and re-works them.', [
      pf5RTxt(360, 26, 'The gravitation register', 16, cR.tealInk, 'middle', '700'),
      pf5RTxt(360, 45, 'five lessons feed one review — no new laws', 10.5, cR.ink),
      pf5RBox(12, 60, 130, 88, cR.paper, cR.sep, 10),
      pf5RBox(153, 60, 130, 88, cR.paper, cR.sep, 10),
      pf5RBox(294, 60, 130, 88, cR.paper, cR.sep, 10),
      pf5RBox(435, 60, 130, 88, cR.paper, cR.sep, 10),
      pf5RBox(576, 60, 130, 88, cR.paper, cR.sep, 10),
      // node 5.1
      pf5RBox(59, 70, 36, 18, cR.panel, cR.ink, 9),
      pf5RTxt(77, 83, '5.1', 10.5, cR.ink, 'middle', '700'),
      pf5RTxt(77, 106, 'The Universal Law', 10, cR.ink, 'middle', '700'),
      pf5RTxt(77, 124, 'F = Gm₁m₂/r²', 9.5, cR.tealInk),
      pf5RTxt(77, 136, 'G = 6.67 × 10⁻¹¹', 9.5, cR.tealInk),
      // node 5.2
      pf5RBox(200, 70, 36, 18, cR.panel, cR.ink, 9),
      pf5RTxt(218, 83, '5.2', 10.5, cR.ink, 'middle', '700'),
      pf5RTxt(218, 106, 'Mass, Weight and g', 10, cR.ink, 'middle', '700'),
      pf5RTxt(218, 124, 'W = mg', 9.5, cR.tealInk),
      pf5RTxt(218, 136, '1 kgf = 9.8 N', 9.5, cR.tealInk),
      // node 5.3
      pf5RBox(341, 70, 36, 18, cR.panel, cR.ink, 9),
      pf5RTxt(359, 83, '5.3', 10.5, cR.ink, 'middle', '700'),
      pf5RTxt(359, 106, 'Thrust, Pressure', 10, cR.ink, 'middle', '700'),
      pf5RTxt(359, 124, 'P = F/A · P = ρgh', 9.5, cR.tealInk),
      pf5RTxt(359, 136, 'dam: 9.8 × 10⁶ N', 9.5, cR.tealInk),
      // node 5.4
      pf5RBox(482, 70, 36, 18, cR.panel, cR.ink, 9),
      pf5RTxt(500, 83, '5.4', 10.5, cR.ink, 'middle', '700'),
      pf5RTxt(500, 106, 'Archimedes', 10, cR.ink, 'middle', '700'),
      pf5RTxt(500, 124, 'buoyancy: F = ρVg', 9.5, cR.tealInk),
      pf5RTxt(500, 136, 'ice: 91.7% under', 9.5, cR.tealInk),
      // node 5.5
      pf5RBox(623, 70, 36, 18, cR.panel, cR.ink, 9),
      pf5RTxt(641, 83, '5.5', 10.5, cR.ink, 'middle', '700'),
      pf5RTxt(641, 106, 'g’s Variations', 10, cR.ink, 'middle', '700'),
      pf5RTxt(641, 124, 'g: 2.45 at h = R', 9.5, cR.tealInk),
      pf5RTxt(641, 136, 'escape: 11.2 km/s', 9.5, cR.tealInk),
      // hand-off arrows into the register
      pf5RArrow(77, 152, 77, 171, cR.teal, 2.5),
      pf5RArrow(218, 152, 218, 171, cR.teal, 2.5),
      pf5RArrow(359, 152, 359, 171, cR.teal, 2.5),
      pf5RArrow(500, 152, 500, 171, cR.teal, 2.5),
      pf5RArrow(641, 152, 641, 171, cR.teal, 2.5),
      // the register node, highlighted
      pf5RBox(70, 178, 580, 104, cR.panel, cR.orange, 12),
      pf5RBox(88, 196, 40, 20, cR.white, cR.orange, 10),
      pf5RTxt(108, 210, '5.6', 11, cR.ink, 'middle', '700'),
      pf5RTxt(380, 207, 'The Gravitation Register', 13, cR.ink, 'middle', '700'),
      pf5RTxt(380, 225, 'collects and re-works the five — no new laws', 10, cR.ink),
      pf5RTxt(380, 247, 'the formula wall · the classic five · the misconception sweep', 9.5, cR.tealInk),
      pf5RTxt(380, 265, 'and the escape ladder — then the deep books take over', 9.5, cR.tealInk),
      pf5RTxt(360, 312, '5.1–5.5 pinned every number on this map; 5.6 re-works them and hands on', 9.5, cR.ink),
    ]) },
    { kind: 'para', text: 'Read the map from left to right and the hand-offs stand out: each lesson ends by asking the question the next lesson answers, and the register at the bottom collects all five answers in one place. Then use this lesson the way a shopkeeper uses a year-end ledger. First the wall — every formula, one line each. Then the classic five — the problems that made the chapter. Then the sweep — the six mistakes the chapter exists to retire. Finally the quiz and the review sets, which are graded from a warm-up lookup to a two-step synthesis. Nothing here is new, and that is the point: a register earns its keep exactly when everything in it can be checked against something older.' },
    { kind: 'list', ordered: true, items: [
      '5.1 The Universal Law (pf-the-universal-law) pinned the pull itself: F = Gm₁m₂/r² with G = 6.67 × 10⁻¹¹ N m²/kg², weighed the Earth-Moon pair at 2.01 × 10²⁰ N, and noted that the same law reproduces your weight — a 50 kg body feels 490 N.',
      '5.2 Mass, Weight and g (pf-mass-weight-and-g) cashed the law at the surface: g = GM/R² = 9.77 ≈ 9.8 m/s², split mass from weight — 60 kg is 588 N here, about 100 N on the Moon — and tied the units at 1 kgf = 9.8 N.',
      '5.3 Thrust, Pressure and Hydrostatics (pf-thrust-pressure-and-hydrostatics) followed the weight onto surfaces: P = F/A, then P = ρgh under water, ending at the dam’s 9.8 × 10⁶ N and the brick’s 1225, 2450 and 4900 Pa.',
      '5.4 Archimedes and Apparent Weight (pf-archimedes-and-apparent-weight) found the push-back: F_B = ρVg, the spring balance falling from 49 N to 29.4 N, relative density as the one-number summary, and icebergs hiding 91.7%.',
      '5.5 g’s Variations and the Satellite Register (pf-g-variation-and-satellites) carried the law upstairs: 2.45 m/s² at h = R, 4.9 m/s² at depth R/2, orbits at 7.92 km/s and 5.6 km/s, the geostationary ring at r = 4.23 × 10⁷ m, and escape at 11.2 km/s.',
    ] },

    { kind: 'heading', text: 'The Formula Wall' },
    { kind: 'para', text: 'Sixteen statements carry the whole chapter, and the first duty of a register is to hang them on one wall where they can be seen together. The table below is that wall. Read the statement column exactly as written — an examiner marks the statement, not a paraphrase — and let the reading column tell you what each row is for and which register number belongs to it. Two rows carry double weight. Row 3, $W = mg$, is the hinge of the entire chapter: weight is the gravitational force, which is why the sky half and the water half are one subject and not two. Row 4, 1 kgf = 9.8 N, is the hinge between the shop and the laboratory: the kilogram a market scale shows you and the newton a physics answer wants, tied at 9.8 — the register’s open rounding of the honest 9.77 that row 2 computes from the constants.' },
    { kind: 'table', caption: 'The formula wall: every statement of chapter 5, in chapter order', head: ['Entry', 'Statement', 'One-line reading'], rows: [
      ['1', '$F = G\\,\\dfrac{m_1 m_2}{r^2}$', 'the universal pull: product of the masses over the square of their centre-to-centre separation'],
      ['2', '$g = \\dfrac{GM}{R^2}$', 'surface gravity: the falling mass cancels, leaving 9.77 ≈ 9.8 m/s² for the Earth'],
      ['3', '$W = mg$', 'weight in newtons: the bridge from the sky half of the chapter to the water half'],
      ['4', '$1\\ \\text{kgf} = 9.8\\ \\text{N}$', 'the kilogram-force: the shop’s unit tied to the laboratory’s'],
      ['5', '$P = \\dfrac{F}{A}$', 'pressure as thrust per area; 1 Pa = 1 N/m²'],
      ['6', '$P = \\rho g h$', 'hydrostatic pressure: depth alone decides — 9800 Pa at 1 m, 98000 Pa at 10 m'],
      ['7', '$F = \\rho g\\,\\dfrac{H}{2}\\,A$', 'dam thrust: the half-depth average times the wall’s area — 9.8 × 10⁶ N on 10 m × 20 m'],
      ['8', '$F_B = \\rho V g$', 'Archimedes: the buoyant force equals the weight of the fluid displaced'],
      ['9', '$W_{\\text{app}} = W - F_B$', 'apparent weight in fluid: 49 N in air reads 29.4 N in water for the RD-2.5 body'],
      ['10', '$W = F_B$', 'the float law: a floating body displaces exactly its own weight of fluid'],
      ['11', '$RD = \\dfrac{\\rho}{\\rho_w}$', 'relative density: a pure number with no unit — ice 0.917, gold 19.3'],
      ['12', '$g_h = \\dfrac{gR^2}{(R+h)^2}$', 'gravity upstairs: g/4 = 2.45 m/s² at height h = R'],
      ['13', '$g_d = g\\left(1 - \\dfrac{d}{R}\\right)$', 'gravity downstairs: 4.9 m/s² at depth R/2, zero at the centre'],
      ['14', '$v_o = \\sqrt{\\dfrac{GM}{r}}$', 'orbital speed: 7.92 km/s grazing the surface, 5.6 km/s at h = R'],
      ['15', '$T = 2\\pi\\sqrt{\\dfrac{r^3}{GM}}$', 'Kepler III in school dress: the geostationary ring sits at r = 4.23 × 10⁷ m'],
      ['16', '$v_e = \\sqrt{2gR}$', 'escape speed: 11.2 km/s from Earth — √2 times the grazing 7.92 km/s'],
    ] },
    { kind: 'para', text: 'Read the wall in two threads and it stops being a list. The sky thread runs down the outer rows — 1, 2, 12, 13, 14, 15, 16 — one law dressed six ways, from the pull between two masses to the speed that leaves a world for good. The water thread runs through the middle — 5, 6, 7, 8, 9, 10, 11 — weight presses on area, pressure builds with depth, the dam totals the triangle, displaced fluid pushes back, and relative density decides who floats. The threads meet at row 3, where the gravitational force becomes a weight that can press on a surface; and they meet again in the mere existence of rows 12 and 13, because a spring balance carried upstairs or downstairs reads a different g. Cross-reference as you revise: every classic in the next section is two rows of this table plus one line of arithmetic, and knowing which two rows is most of the mark.' },
    { kind: 'callout', tone: 'historical', title: 'The constants behind the wall', text: 'Every sky-thread row hides three measured constants, and the deepest of them is G. Cavendish measured it in 1798 with a torsion balance — two small balls, two large balls, and a fibre fine enough to twist — and the register’s value, G = 6.67 × 10⁻¹¹ N m²/kg², is the modern descendant of that reading. The experiment’s nickname was "weighing the Earth": with g and R already in hand, M = gR²/G = 6 × 10²⁴ kg followed at once, and the Earth’s mass entered the register as a derived number — measured once, used in every row from 2 to 16.' },

    { kind: 'heading', text: 'The Register of Numbers' },
    { kind: 'para', text: 'Formulas are half a register; the numbers are the other half. The next table collects every value the chapter pinned, with the seat that pinned it — the constants first, then the results, in chapter order. Throughout, the register’s open convention is g = 9.8 m/s², the one-decimal rounding of the 9.77 that the wall’s second row computes. Drill the table the way you drill vocabulary: cover the middle column, read the left column, say the value, uncover to check. Two habits matter more than memory itself. First, nothing in the middle column is arbitrary: G was measured, M and g were derived, and everything else was computed from a wall row. Second, the values are consistent with one another — 588 N and about 100 N are the same 60 kg at two different values of g, and 5.6 km/s is 7.92 km/s seen from one rung up the ladder.' },
    { kind: 'table', caption: 'The gravitation register proper: every pinned number, and the seat that pinned it', head: ['Quantity', 'Register value', 'Pinned in'], rows: [
      ['Gravitational constant G', '6.67 × 10⁻¹¹ N m²/kg²', '5.1 (Cavendish, 1798)'],
      ['Mass of the Earth, M', '6 × 10²⁴ kg (from M = gR²/G)', '5.1'],
      ['Radius of the Earth, R', '6.4 × 10⁶ m', '5.2'],
      ['Surface gravity, g', '9.8 m/s² (9.77 computed; 9.78–9.83 real)', '5.2 and 5.5'],
      ['Gravity on the Moon', 'about 1.67 m/s², roughly g/6', '5.2'],
      ['Earth-Moon attraction', '2.01 × 10²⁰ N', '5.1'],
      ['The 60 kg passenger', '588 N on Earth, about 100 N on the Moon', '5.2'],
      ['Dam, 10 m deep and 20 m wide', 'thrust 9.8 × 10⁶ N', '5.3'],
      ['Brick faces, 2.5 kg', '1225, 2450 and 4900 Pa', '5.3'],
      ['Spring balance, RD-2.5 body', '49 N in air, 29.4 N in water', '5.4'],
      ['Iceberg submerged fraction', '91.7% (RD 0.917)', '5.4'],
      ['Gravity at h = R', '2.45 m/s²', '5.5'],
      ['Orbital speed at h = R', '5.6 km/s = 7.92/√2', '5.5'],
      ['Gravity at depth R/2', '4.9 m/s² (zero at the centre)', '5.5'],
      ['Escape speeds', 'Earth 11.2 km/s, Moon 2.38 km/s', '5.5'],
      ['Geostationary radius', '4.23 × 10⁷ m (about 36000 km up)', '5.5'],
      ['ISS gravity at 400 km', '8.7 m/s² — 89% of the surface value', '5.5'],
      ['Moon’s period, Kepler III check', 'about 27.3 days', '5.5 and this review'],
    ] },
    { kind: 'para', text: 'Where a value looks lonely, ask which wall row produced it: the dam’s 9.8 × 10⁶ N is row 7 with the wall’s own dimensions; 29.4 N is row 9 with row 11’s relative density; the Moon’s 27.3 days is row 15 with the Moon’s radius. The register’s numbers are not a list to memorise but a system to understand, and the fastest check of understanding is to re-derive one number from its row, cold, once a week until the chapter exam. The derivation below does this for the deepest row of all — the cancellation that makes every falling body share one acceleration — because it retires the oldest misconception in physics while it demonstrates the method.' },
    { kind: 'derivation', title: 'The cancellation, re-derived: why heavier does not fall faster', statement: 'From the universal law and the force law together, show that a falling body’s acceleration near the surface is g = GM/R², with the body’s own mass gone from the answer.', steps: [
      { label: 'Write the pull on the falling body', formula: 'F = G\\,\\frac{mM}{R^2}', explanation: 'The Earth pulls the body with the universal law — the body’s own mass m above, the Earth’s M below, and the surface radius R between them.' },
      { label: 'Let the same force accelerate it', formula: 'G\\,\\frac{mM}{R^2} = ma', explanation: 'One force, two dresses: the gravitational pull on the left, the net accelerating force on the right — the bridge 5.2 built between chapter 4 and this one.' },
      { label: 'Cancel the body’s mass', formula: 'a = \\frac{GM}{R^2}', explanation: 'The mass m appears on both sides — pulled on the left, stubborn on the right — and cancels exactly, whatever its size. A feather and an anvil share one acceleration.' },
      { label: 'Insert the register constants', formula: 'g = \\frac{6.67 \\times 10^{-11} \\times 6 \\times 10^{24}}{(6.4 \\times 10^{6})^2} = 9.77 \\approx 9.8\\ \\text{m/s}^2', explanation: 'The wall’s second row in digits: 9.77 m/s², rounded to the register’s 9.8. Every weight in the chapter is this number times a mass.' },
    ], result: 'Every body near the surface falls at g = GM/R² ≈ 9.8 m/s² whatever its mass — Galileo’s result, now derived rather than asserted, and the reply the sweep gives to claim one.' },

    { kind: 'heading', text: 'The Classic Five, Worked Again' },
    { kind: 'para', text: 'Every chapter of a school book breeds a few problems that examiners return to year after year, and gravitation’s five are among the most reused in all of physics. Each classic below is one seat’s centrepiece re-worked in four moves, and together they use eleven of the sixteen wall rows. Figure 2 sets them out panel by panel with their key numbers — a revision card you should be able to redraw from memory before the exam. Work them until the moves feel like one gesture: read the two rows, write the substitution, close the arithmetic, box the answer with its unit.' },
    { kind: 'figure', caption: 'The classic five, one per lesson: the h = R satellite (2.45 m/s², 5.6 km/s), the 60 kg moon pair (588 N and about 100 N), the dam (9.8 × 10⁶ N), the spring balance (49 N to 29.4 N) and the half-depth mine (4.9 m/s²).', svg: pf5RSvg(720, 260, 'The classic five in five panels: A, the h = R orbit with gravity g/4 = 2.45 m/s² and speed 5.6 km/s; B, the 60 kg moon pair, 588 N on Earth and about 100 N on the Moon; C, the dam, 10 m of water on a 20 m wall thrusting 9.8 × 10⁶ N; D, the spring balance reading 49 N in air and 29.4 N in water for the RD-2.5 mass; E, the half-depth mine where g = 4.9 m/s² and the centre reads 0.', [
      pf5RTxt(360, 22, 'The classic five, one per lesson', 15, cR.tealInk, 'middle', '700'),
      pf5RTxt(360, 40, 'the register’s five re-worked numbers, panel by panel', 10, cR.ink),
      pf5RBox(12, 54, 130, 180, cR.paper, cR.sep, 10),
      pf5RBox(153, 54, 130, 180, cR.paper, cR.sep, 10),
      pf5RBox(294, 54, 130, 180, cR.paper, cR.sep, 10),
      pf5RBox(435, 54, 130, 180, cR.paper, cR.sep, 10),
      pf5RBox(576, 54, 130, 180, cR.paper, cR.sep, 10),
      // panel A — satellite at h = R
      pf5RTxt(77, 72, 'A · THE h = R ORBIT', 9.5, cR.tealInk, 'middle', '700'),
      `<circle cx="46" cy="148" r="31" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="5 4"/>`,
      pf5RCircle(46, 148, 15, cR.teal, cR.tealInk, 2),
      pf5RCircle(68, 126, 3.5, cR.orange),
      pf5RLine(46, 148, 68, 126, cR.ink, 1.5, '4 3'),
      pf5RTxt(98, 130, 'h = R', 9, cR.ink, 'start'),
      pf5RTxt(77, 206, 'g/4 = 2.45 m/s²', 9.5, cR.ink, 'middle', '700'),
      pf5RTxt(77, 222, 'v = 5.6 km/s', 9.5, cR.ink),
      // panel B — moon weights
      pf5RTxt(218, 72, 'B · MOON WEIGHTS', 9.5, cR.tealInk, 'middle', '700'),
      pf5RTxt(193, 97, 'Earth', 8.5, cR.ink),
      pf5RTxt(243, 97, 'Moon', 8.5, cR.ink),
      pf5RCircle(193, 112, 4.5, cR.tealInk),
      pf5RLine(193, 116.5, 193, 138, cR.tealInk, 2.5),
      pf5RLine(184, 124, 202, 124, cR.tealInk, 2.5),
      pf5RLine(193, 138, 187, 150, cR.tealInk, 2.5),
      pf5RLine(193, 138, 199, 150, cR.tealInk, 2.5),
      pf5RCircle(243, 112, 4.5, cR.tealInk),
      pf5RLine(243, 116.5, 243, 138, cR.tealInk, 2.5),
      pf5RLine(234, 124, 252, 124, cR.tealInk, 2.5),
      pf5RLine(243, 138, 237, 150, cR.tealInk, 2.5),
      pf5RLine(243, 138, 249, 150, cR.tealInk, 2.5),
      pf5RArrow(193, 156, 193, 183, cR.red, 3),
      pf5RArrow(243, 156, 243, 168, cR.red, 3),
      pf5RTxt(218, 206, 'Earth: 588 N', 9.5, cR.ink, 'middle', '700'),
      pf5RTxt(218, 222, 'Moon: about 100 N', 9.5, cR.ink),
      // panel C — the dam
      pf5RTxt(359, 72, 'C · THE DAM', 9.5, cR.tealInk, 'middle', '700'),
      pf5RTxt(359, 89, 'H = 10 m', 8.5, cR.ink),
      pf5RBox(304, 100, 90, 72, cR.faint, cR.teal, 3),
      pf5RBox(394, 96, 10, 80, cR.panel2, cR.orange, 2),
      pf5RArrow(306, 112, 330, 112, cR.teal, 2.5),
      pf5RArrow(306, 132, 350, 132, cR.teal, 2.5),
      pf5RArrow(306, 152, 372, 152, cR.teal, 2.5),
      pf5RArrow(306, 170, 386, 170, cR.teal, 2.5),
      pf5RTxt(359, 206, 'F = 9.8 × 10⁶ N', 9.5, cR.ink, 'middle', '700'),
      pf5RTxt(359, 222, 'on 10 m × 20 m wall', 9.5, cR.ink),
      // panel D — spring balance
      pf5RTxt(500, 72, 'D · SPRING BALANCE', 9.5, cR.tealInk, 'middle', '700'),
      pf5RLine(500, 84, 500, 98, cR.ink, 2),
      pf5RBox(479, 98, 42, 32, cR.paper, cR.ink, 4),
      pf5RTxt(500, 118, '49 N', 9.5, cR.ink, 'middle', '700'),
      pf5RLine(500, 130, 500, 142, cR.ink, 2),
      pf5RBox(482, 142, 36, 22, cR.panel2, cR.orange, 3),
      pf5RTxt(500, 157, '5 kg', 8.5, cR.ink),
      pf5RTxt(500, 181, 'RD 2.5', 9, cR.ink),
      pf5RTxt(500, 206, 'air: 49 N', 9.5, cR.ink, 'middle', '700'),
      pf5RTxt(500, 222, 'water: 29.4 N', 9.5, cR.ink),
      // panel E — half-depth mine
      pf5RTxt(641, 72, 'E · HALF-DEPTH MINE', 9.5, cR.tealInk, 'middle', '700'),
      pf5RTxt(641, 103, 'd = R/2', 9, cR.ink),
      `<circle cx="641" cy="148" r="34" fill="#0d9488" stroke="#166534" stroke-width="2"/>`,
      pf5RLine(641, 114, 641, 148, cR.ink, 1.5, '4 3'),
      pf5RCircle(641, 131, 4, cR.red),
      pf5RCircle(641, 148, 3.5, cR.ink),
      pf5RTxt(641, 206, 'R/2 down: 4.9 m/s²', 9.5, cR.ink, 'middle', '700'),
      pf5RTxt(641, 222, 'centre: g = 0', 9.5, cR.ink),
    ]) },
    { kind: 'para', text: 'The first classic is 5.5’s, and it is the chapter’s two-thread problem: the height row feeds the orbit row. A satellite in a circular orbit at height h = R — one Earth radius above the surface, therefore two radii from the centre — feels gravity weakened by the inverse-square law and must ride at the speed that the weakened gravity can hold in a circle. Lesson 5.5 derived both numbers from G, M and R from scratch; the register version reads them off the wall in four moves, which is what a five-minute exam slot actually allows.' },
    { kind: 'example', title: 'Classic 1 — the satellite at h = R (from 5.5)', steps: [
      'Split: two wall rows do the whole job at $r = R + h = 2R$ — the height row for the pull, the orbit row for the speed.',
      'Take the pull: $g_h = gR^2/(R+h)^2 = gR^2/(2R)^2 = g/4 = 2.45$ m/s² — one quarter of the surface 9.8, exactly as the inverse-square law demands at double the distance.',
      'Take the speed: $v = \\sqrt{GM/r} = \\sqrt{gR/2} = 5.6$ km/s, and $7.92/\\sqrt{2} = 5.6$ ties it to the near-surface grazing speed.',
      'Check: quarter the gravity, divide the speed by $\\sqrt{2}$ — the two answers are one law read twice, and neither needed a number the chapter has not already pinned.',
    ], answer: 'g/4 = 2.45 m/s²; v = 5.6 km/s = 7.92/√2' },
    { kind: 'para', text: 'The second classic is 5.2’s, and it compresses the whole mass-versus-weight lesson into a single body. The 60 kg passenger keeps every kilogram of matter on the trip to the Moon — a beam balance would testify to that on either world — while the weight re-prices itself with the local g. The pair of answers, 588 N and about 100 N, is the distinction made quantitative, and examiners like the item because both halves must be right before either mark is earned.' },
    { kind: 'example', title: 'Classic 2 — the moon weights (from 5.2)', steps: [
      'Split: one mass, two worlds — Earth’s 9.8 m/s² and the Moon’s 1.67 m/s².',
      'Take Earth: $W = 60 \\times 9.8 = 588$ N.',
      'Take the Moon: $W = 60 \\times 1.67 \\approx 100$ N — about a sixth of the Earth reading, because the Moon’s g is roughly g/6.',
      'Check: the mass never moved from 60 kg; only the pull changed. A beam balance reads 60 kg on both worlds; a spring balance is the localist, reading the local weight alone.',
    ], answer: '588 N on Earth; about 100 N on the Moon (mass 60 kg throughout)' },
    { kind: 'para', text: 'The third classic is 5.3’s, and it earns the chapter’s biggest number with its shortest argument. Water 10 m deep stands against a wall 20 m wide: pressure grows linearly down the wall, so the average pressure is the half-depth read, and the thrust is that average times the area. The answer, 9.8 × 10⁶ N, is the weight of a thousand tonnes of water leaning on 200 m² of concrete — the engineering reason dam walls are thick at the base and thin at the crest.' },
    { kind: 'example', title: 'Classic 3 — the dam (from 5.3)', steps: [
      'Split: pressure first, then the triangle’s average, then the thrust.',
      'Take the bottom: $P = \\rho g h = 1000 \\times 9.8 \\times 10 = 98000$ Pa.',
      'Take the average: pressure rises in a straight line with depth, so the wall’s average is the half-depth value, $1000 \\times 9.8 \\times 5 = 49000$ Pa.',
      'So, the thrust: $F = 49000 \\times (10 \\times 20) = 9.8 \\times 10^6$ N.',
      'Check: the same six factors, $\\rho g (H/2) A$, sit in wall row 7 — the dam is the row made concrete.',
    ], answer: 'F = 9.8 × 10⁶ N (average 49000 Pa on a 200 m² wall)' },
    { kind: 'para', text: 'The fourth classic is 5.4’s: the spring balance that follows a body into water. In air the balance reads the full weight, 49 N; submerged, it reads the weight minus the buoyant push of the displaced water. The body’s relative density, 2.5, fixes its volume and therefore the push, and the reading falls to 29.4 N. The problem looks like a measurement and is really a subtraction, which is why it trains the buoyancy ledger better than any other exercise in the book.' },
    { kind: 'example', title: 'Classic 4 — the spring balance (from 5.4)', steps: [
      'Split: the true weight, the displaced water’s weight, then the subtraction.',
      'Take the weight: $W = 5 \\times 9.8 = 49$ N in air.',
      'Take the volume and the push: RD 2.5 means $\\rho = 2500$ kg/m³, so $V = 2 \\times 10^{-3}$ m³ and $F_B = 1000 \\times 2 \\times 10^{-3} \\times 9.8 = 19.6$ N.',
      'So, the reading: $W_{\\text{app}} = 49 - 19.6 = 29.4$ N.',
      'Check: the body sinks, 2.5 being greater than 1, and still collects its 19.6 N — buoyancy is a debt owed for displaced fluid, not a prize for floating.',
    ], answer: '29.4 N in water (from 49 N in air; F_B = 19.6 N)' },
    { kind: 'para', text: 'The fifth classic is 5.5’s again, but underground. A mine shaft sunk to half the Earth’s radius puts the miner where the depth row of the wall reads 4.9 m/s², and the centre itself would read zero. The pair of numbers completes the chapter’s picture of g: strongest at the surface, weakening upward because the whole Earth recedes, weakening downward because the sphere beneath your feet shrinks faster than you approach its heart.' },
    { kind: 'example', title: 'Classic 5 — the half-depth mine (from 5.5)', steps: [
      'Split: two depths on the depth row — $d = R/2$ and $d = R$.',
      'Take half depth: $g_d = g(1 - d/R) = 9.8 \\times (1 - 0.5) = 4.9$ m/s².',
      'Take the centre: $d = R$ leaves $g = 0$ — the Earth’s pull cancels itself when the Earth surrounds you evenly.',
      'Check: up and down both weaken g, but for different reasons — above, the Earth is whole but receding; below, the sphere that counts is shrinking as you descend. The surface value 9.8 is the maximum on the school model’s straight line through the Earth.',
    ], answer: '4.9 m/s² at depth R/2; 0 at the centre' },
    { kind: 'para', text: 'Notice what the five classics share: not one uses a law from outside the chapter, and each is two wall rows plus one line of arithmetic. That is what a first pass buys. In lesson 5.1 the Earth-Moon attraction took a page of careful digit-work; here the satellite, the moon pair, the dam, the balance and the mine each take four moves. When a past paper hands you one of them in a novel dressing — a space station instead of a satellite, a submarine instead of a block — the dressing is the only new thing in the problem, and the register is how you see through it.' },

    { kind: 'heading', text: 'The Escape Ladder' },
    { kind: 'para', text: 'The wall’s last row deserves a section of its own, because it carries the chapter’s most quoted pair of numbers. A satellite grazing the surface — the register’s idealised lowest orbit — rides at 7.92 km/s. Escape, the speed at which a body leaves and never falls back, is not twice that, nor ten times: it is exactly $\\sqrt{2}$ times, which is 11.2 km/s. The ratio is the ladder, and it is the same $\\sqrt{2}$ that took the grazing speed down to 5.6 km/s at h = R — the register’s most elegant internal check, one multiplier doing double duty in two directions.' },
    { kind: 'equation', latex: 'v_e = \\sqrt{2gR} = \\sqrt{2} \\times 7.92\\ \\text{km/s} \\approx 11.2\\ \\text{km/s}', note: 'The escape ladder: the speed that ends a fall for good is √2 times the speed that sustains a grazing orbit — true for any world, which is why the Moon’s rung is only 2.38 km/s.' },
    { kind: 'callout', tone: 'insight', title: 'The escape ladder, with a Kepler III taster', text: 'Circling the Earth at ground level takes 7.92 km/s; leaving it for good takes $v_e = \\sqrt{2gR} = 11.2$ km/s — exactly $\\sqrt{2}$ times more. The Moon’s gentler pull shortens its rung to 2.38 km/s. And the same radius-clockwork that fixes speeds fixes periods: Kepler III, $T \\propto r^{3/2}$, puts the geostationary ring at $r = 4.23 \\times 10^{7}$ m for a 24 h period, and the Moon at $r = 3.84 \\times 10^{8}$ m — a radius ratio of about 9.08, hence a period ratio of $9.08^{3/2} \\approx 27.3$. The Moon, says the register, circles in about 27.3 days: one law, two very different orbits, each checking the other.' },
    { kind: 'para', text: 'The register closes where the deep books open. Kepler’s three laws deserve a worked chapter of their own — this first pass met only their school dress, the period-radius clockwork $T \\propto r^{3/2}$ used in the callout above. Gravitational potential and potential energy are what turn the ladder’s $\\sqrt{2}$ from a quotation into a derivation: the launch kinetic energy that exhausts itself exactly while climbing out of a well of depth gR per unit mass. And the fully worked orbit — why the ellipse, where the focus sits, what conservation does throughout — is Newton’s Principia doing what this book only promises. None of that is missing from the first pass; it is simply the next shelf up, and the register is the card that gets you admitted to it.' },

    { kind: 'heading', text: 'The Misconception Sweep' },
    { kind: 'para', text: 'A first pass earns its keep as much by retiring mistakes as by teaching moves, and six claims survive every new class of beginners. The table below is the sweep: the claim, the verdict, and the register’s reply — one pinned number that settles the matter. Learn the replies by number rather than by feeling, because an examiner’s favourite distractor is a misconception wearing a formula. Each reply is a sentence you could write in a margin beside the matching question, and several of them are worth writing exactly that way in the exam itself.' },
    { kind: 'table', caption: 'The sweep: six standing misconceptions, each retired by one register number', head: ['The claim', 'The verdict', 'The register’s reply'], rows: [
      ['Heavier bodies fall faster', 'False', 'in g = GM/R² the falling mass cancels — a stone and a boulder fall together at 9.8 m/s², and the Moon’s circling is the same law in orbit dress'],
      ['Astronauts float because gravity is absent up there', 'False', 'at the ISS’s 400 km the register still reads g = 8.7 m/s², 89% of the surface value; the station, the astronaut and the pencil all fall together, so nothing presses on anything'],
      ['g is 9.8 m/s² everywhere', 'False', 'the real surface value ranges 9.78–9.83 m/s²; upstairs g falls to 2.45 m/s² at h = R; downstairs to 4.9 m/s² at depth R/2, and to 0 at the centre'],
      ['Buoyancy is only for floating bodies', 'False', 'the 2 kg block of density 8000 kg/m³ sinks, and the water still owes it F_B = 2.45 N — upthrust is payment for displaced fluid, not a prize for floating'],
      ['Fluids press only downward', 'False', 'pressure at a depth pushes equally in every direction — the dam wall takes its 9.8 × 10⁶ N sideways, and a body’s bottom is pressed harder than its top, which is the buoyant force itself'],
      ['Mass and weight are the same thing', 'False', 'the 60 kg traveller keeps 60 kg on the Moon while the weight drops from 588 N to about 100 N — mass is kilograms of matter, weight is newtons of pull'],
    ] },
    { kind: 'para', text: 'The six replies share a shape: every misreading stops halfway through an argument. "Heavier falls faster" stops before the cancellation; "no gravity in orbit" stops before the arithmetic that leaves 89% of g at the station’s height; "buoyancy needs floating" stops before the submerged block’s ledger; "g is 9.8 everywhere" stops before the second table’s ladder of values. The cure is always the same and always cheap: finish the arithmetic, then quote the register. A misconception rarely survives contact with a number it cannot explain, and every number in this chapter is now yours to quote.' },

    { kind: 'heading', text: 'The Register Closes' },
    { kind: 'para', text: 'So the first pass through gravitation closes, and it is worth naming what the register holds: sixteen statements that are one law and its consequences, five classics that are each four moves, six misconceptions retired by number, and a ladder whose rungs read 7.92, 5.6 and 11.2 km/s. It is equally worth naming what the register does not hold — Kepler worked properly, gravitational potential, energy — not as an apology but as a map. The deep books own the proofs, and they are readable exactly because this shelf owns the numbers: a first pass is not a lesser thing, it is what makes the second pass possible.' },
    { kind: 'para', text: 'The book itself now changes currency. Through five lessons the unit of account has been force: newtons of pull, newtons of thrust, newtons of upthrust. The next chapter, Work, Energy and Power, asks the question force alone cannot answer — what does a force accomplish when it acts through a distance? The falling apple of 5.1, the strained wall of 5.3 and the climbing rocket of 5.5 all do work while they do what they do, and energy will prove the more powerful bookkeeper of the two. Take the register with you: its numbers stay pinned, and its habit — quote the law, run the arithmetic, box the unit — is the whole method of the book that follows.' },
    { kind: 'terms', items: [
      { term: 'gravitation', def: 'The universal attraction between every pair of masses — F = Gm₁m₂/r² along the joining line — stated in 5.1 and quietly behind every other row of the wall.' },
      { term: 'gravitational constant', def: 'The G of the universal law: 6.67 × 10⁻¹¹ N m²/kg², measured by Cavendish in 1798; small because gravitation is weak between laboratory bodies, never zero because it is universal.' },
      { term: 'free fall', def: 'Motion under gravity alone: every body falls at the local g whatever its mass, and the weight you cannot feel while falling is exactly the weightlessness of orbit.' },
      { term: 'thrust', def: 'The total force a body exerts on a surface, perpendicular to it — pressure times area when the pressure is uniform, and measured in newtons.' },
      { term: 'buoyant force', def: 'The upward push of displaced fluid, F_B = ρVg — equal to the weight of the fluid pushed aside, and owed to every submerged body whether it floats or sinks.' },
      { term: 'relative density', def: 'A material’s density divided by water’s 1000 kg/m³ — a pure number with no unit: ice 0.917, gold 19.3.' },
      { term: 'geostationary orbit', def: 'The circle at r = 4.23 × 10⁷ m, about 36000 km up, whose 24 h period matches the Earth’s spin and parks a satellite over one ground point.' },
      { term: 'escape speed', def: 'The least launch speed that never comes back: vₑ = √(2gR) — 11.2 km/s from Earth, 2.38 km/s from the Moon.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'How this chapter is examined', text: 'The pattern is quote-then-compute. State the law exactly — G with its units, relative density with none — then feed register numbers and stop with a unit on the answer. The classic five reappear in some dress every year: the dam wants the half-depth average justified in a sentence, the moon pair wants the beam-versus-spring distinction named, the √2 ladder wants 11.2 km/s tied to 7.92 km/s by name, and the satellite at h = R wants both answers, 2.45 m/s² and 5.6 km/s. Distractors are built from the sweep: learn the six replies and the trap options stop working.' },
    { kind: 'quiz', items: [
      { q: 'Seat 5.1 pinned the Earth-Moon pull with the universal law. With G = 6.67 × 10⁻¹¹ N m²/kg², Earth 6 × 10²⁴ kg, Moon 7.4 × 10²² kg and centre separation 3.84 × 10⁸ m, the attraction comes to about:', options: [
        '2.01 × 10¹⁷ N',
        '7.4 × 10²² N',
        '2.01 × 10²⁰ N',
        '6.67 × 10⁻¹¹ N',
      ], answer: 2, explain: 'Multiply the two masses, scale by G, and divide by the square of the separation: 6.67 × 10⁻¹¹ times 6 × 10²⁴ times 7.4 × 10²², all over (3.84 × 10⁸)², closes at about 2.01 × 10²⁰ N. The distractors quote the law’s inputs — G itself, the Moon’s mass, a mis-placed power of ten — rather than its output.' },
      { q: 'Seat 5.2 weighed the 60 kg traveller twice, on Earth and on the Moon (g about 1.67 m/s²). The correct weight pair is:', options: [
        '588 N on Earth and about 588 N on the Moon',
        '588 N on Earth and about 100 N on the Moon',
        '60 N on Earth and about 10 N on the Moon',
        '9.8 N on Earth and 1.67 N on the Moon',
      ], answer: 1, explain: 'Earth: W = 60 × 9.8 = 588 N. Moon: W = 60 × 1.67 ≈ 100 N, about a sixth, because the Moon’s surface gravity is roughly g/6. The mass stays 60 kg in both places — a beam balance agrees on both worlds; only the spring balance follows the local g.' },
      { q: 'Seat 5.3 totalled the dam: water 10 m deep against a wall 20 m wide. The total thrust on the wall is:', options: [
        '9.8 × 10⁶ N',
        '9.8 × 10⁴ N',
        '4.9 × 10⁶ N',
        '1.96 × 10⁷ N',
      ], answer: 0, explain: 'Pressure climbs linearly from zero to 98000 Pa at the foot, so the wall’s average is the half-depth value 49000 Pa; times the 200 m² of wall, F = 1000 × 9.8 × 5 × 200 = 9.8 × 10⁶ N. The 9.8 × 10⁴ N option quotes the bottom pressure and forgets the area; 1.96 × 10⁷ N uses the bottom pressure as if it were the average.' },
      { q: 'Seat 5.4 submerged the 5 kg body of relative density 2.5, which weighs 49 N in air. The spring balance under water reads:', options: [
        '19.6 N',
        '39.2 N',
        '49 N',
        '29.4 N',
      ], answer: 3, explain: 'The body displaces V = 2 × 10⁻³ m³ of water, so the water pushes up with F_B = 1000 × 2 × 10⁻³ × 9.8 = 19.6 N. The balance reads W − F_B = 49 − 19.6 = 29.4 N. The 19.6 N option quotes the buoyant force alone; 39.2 N doubles it; 49 N pretends the water pushes nothing.' },
      { q: 'Seat 5.5 built the escape ladder on the near-surface orbital speed of 7.92 km/s. The ladder’s top rung, for Earth, is:', options: [
        'twice the orbital speed: 15.84 km/s',
        'the orbital speed divided by √2: 5.6 km/s',
        '√2 times the orbital speed: 11.2 km/s',
        'the orbital speed multiplied by g: 77.6 km/s',
      ], answer: 2, explain: 'Escape needs vₑ = √(2gR) while a grazing orbit needs √(gR), so the ladder’s step is exactly √2: 1.414 × 7.92 ≈ 11.2 km/s. The 5.6 km/s rung is the h = R orbit’s speed — the ladder climbed downward — and 15.84 km/s doubles instead of multiplying by √2.' },
    ] },
    { kind: 'exercises', title: 'Review practice — the gravitation register', sets: [
      { level: 'L1', questions: [
        { q: 'Two lookups from the formula wall. (i) Quote the row that gives the pull between two masses, naming every symbol and its unit. (ii) Quote the row that turns that law into surface gravity, and evaluate it for the Earth.', solution: [
          'Split: the wall’s first two rows — the law itself, then the surface-gravity row built from it.',
          'Take row 1: $F = G\\,m_1m_2/r^2$ — the force in newtons along the joining line; the masses $m_1$ and $m_2$ in kilograms; $r$ the centre-to-centre distance in metres; and $G = 6.67 \\times 10^{-11}$ N m²/kg².',
          'Take row 2: $g = GM/R^2$, and for the Earth $g = 6.67 \\times 10^{-11} \\times 6 \\times 10^{24} / (6.4 \\times 10^{6})^2 = 9.77 \\approx 9.8$ m/s².',
          'Check: the falling body’s own mass never appears in row 2 — it cancelled on the way, which is the wall’s quietest and deepest fact.',
        ], answer: 'row 1: F = Gm₁m₂/r² with G = 6.67 × 10⁻¹¹ N m²/kg²; row 2: g = GM/R² ≈ 9.8 m/s²' },
        { q: 'Two unit checks from the wall. (i) Show that 1 kgf = 9.8 N. (ii) Show that the units of ρgh are the pascal.', solution: [
          'Split: one conversion to verify, one set of units to reduce.',
          'Take the kilogram-force: it is defined as the weight of 1 kg in the Earth register, so $1\\ \\text{kgf} = 1 \\times 9.8 = 9.8$ N by the $W = mg$ row.',
          'Take the hydrostatic row: $\\rho g h$ carries kg/m³ times m/s² times m, which reduces to kg/(m·s²), that is N/m² — and 1 N/m² is exactly one pascal.',
          'Check: both checks closed on wall rows alone — the conversion on $W = mg$, the unit reduction on $P = \\rho g h$.',
        ], answer: '1 kgf = 9.8 N; ρgh reduces to N/m², which is the pascal' },
      ] },
      { level: 'L2', questions: [
        { q: 'The h = R satellite, re-worked. Find the gravity it feels and its orbital speed, and tie both answers to their near-surface values.', solution: [
          'Split: two rows do the work at $r = R + h = 2R$ — the height row for the pull, the orbit row for the speed.',
          'Take the height row: $g_h = gR^2/(R+h)^2 = gR^2/(2R)^2 = g/4 = 2.45$ m/s² — one quarter of 9.8, as the inverse-square law demands at double the distance.',
          'Take the orbit row: $v = \\sqrt{GM/r} = \\sqrt{gR/2} = 5.6$ km/s, and $7.92/\\sqrt{2} = 5.6$ ties it to the near-surface grazing speed.',
          'Check: quarter the gravity, divide the speed by $\\sqrt{2}$ — the two answers are one law read twice, as the figure shows.',
        ], answer: 'g/4 = 2.45 m/s²; v = 5.6 km/s = 7.92/√2', figures: [{ caption: 'The h = R orbit geometry: the satellite rides a circle of radius r = 2R, where gravity has fallen to g/4 = 2.45 m/s² and the orbital speed is 5.6 km/s — one √2 step below the near-surface 7.92 km/s.', svg: pf5RSvg(320, 256, 'The h = R orbit: a satellite rides a dashed circular orbit of radius 2R about the Earth, the radius split into R out to the surface and h = R above it; gravity there is g/4 = 2.45 m/s² and the orbital speed is 5.6 km/s, which is 7.92 km/s divided by √2.', [
          pf5RTxt(160, 22, 'The h = R orbit', 12.5, cR.tealInk, 'middle', '700'),
          pf5RTxt(160, 40, 'orbit radius r = R + h = 2R', 9.5, cR.ink),
          `<circle cx="110" cy="132" r="62" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="6 5"/>`,
          pf5RCircle(110, 132, 31, cR.teal, '#166534', 2),
          pf5RTxt(110, 121, 'Earth', 9.5, cR.white),
          pf5RLine(110, 132, 164, 132, cR.ink, 1.5, '4 3'),
          pf5RTxt(118, 148, 'R', 9.5, cR.white, 'middle', '700'),
          pf5RCircle(172, 132, 4.5, cR.orange),
          pf5RTxt(206, 136, 'satellite', 8.5, cR.ink, 'start'),
          pf5RTxt(186, 158, 'h = R', 9.5, cR.ink, 'start'),
          pf5RLine(183, 152, 173, 138, cR.ink, 1.5),
          pf5RBox(40, 200, 240, 44, cR.panel, cR.orange, 6),
          pf5RTxt(160, 218, 'at h = R: g/4 = 2.45 m/s²', 10.5, cR.ink, 'middle', '700'),
          pf5RTxt(160, 235, 'v = 5.6 km/s = 7.92/√2', 10, cR.ink),
        ]) }] },
        { q: 'The moon pair, re-worked. A 60 kg passenger flies to the Moon, where g is about 1.67 m/s². Give the weight on each world, and say what a beam balance and a spring balance would each read up there.', solution: [
          'Split: two weights first, then the two-balance question hiding inside.',
          'Take Earth: $W = 60 \\times 9.8 = 588$ N.',
          'Take the Moon: $W = 60 \\times 1.67 \\approx 100$ N — about a sixth of the Earth reading, because the Moon’s g is roughly g/6.',
          'Now, the balances: the beam balance compares the passenger against standard masses, so it still reads 60 kg; the spring balance feels the local pull and reads about 100 N.',
          'Check: the mass made the whole trip unchanged; only its weight re-priced itself at the destination.',
        ], answer: 'Earth 588 N, Moon about 100 N; the beam balance reads 60 kg, the spring balance about 100 N' },
      ] },
      { level: 'L3', questions: [
        { q: 'The dam, re-worked. Water stands 10 m deep against a wall 20 m wide. Find the bottom pressure, the average pressure on the wall, and the total thrust.', solution: [
          'Split: three reads — the bottom, the average, the thrust.',
          'Take the bottom: $P = \\rho g h = 1000 \\times 9.8 \\times 10 = 98000$ Pa.',
          'Take the average: pressure grows linearly with depth, so the wall’s average is the half-depth value, $1000 \\times 9.8 \\times 5 = 49000$ Pa.',
          'So, the thrust: average pressure times area, $F = 49000 \\times (10 \\times 20) = 9.8 \\times 10^6$ N.',
          'Check: that is the register’s biggest single number — the weight of a thousand tonnes of water leaning on 200 m² of wall.',
        ], answer: '98000 Pa at the bottom; 49000 Pa average; F = 9.8 × 10⁶ N' },
        { q: 'The spring balance, re-worked. A 5 kg body of relative density 2.5 reads 49 N in air. What does it read fully submerged in water, and why does the reading change even though the body sinks?', solution: [
          'Split: the volume first, then the buoyant force, then the subtraction.',
          'Take the volume: RD 2.5 means $\\rho = 2500$ kg/m³, so $V = 5/2500 = 2 \\times 10^{-3}$ m³.',
          'Take the buoyancy: the displaced water weighs $F_B = 1000 \\times 2 \\times 10^{-3} \\times 9.8 = 19.6$ N.',
          'So, the reading: $W_{\\text{app}} = 49 - 19.6 = 29.4$ N.',
          'Check: the body sinks because 2.5 is greater than 1, yet it still collects its 19.6 N — buoyancy is owed for displaced fluid, not awarded for floating.',
        ], answer: '29.4 N; the water pushes back with the displaced weight, 19.6 N' },
      ] },
      { level: 'L4', questions: [
        { q: 'The mine, re-worked. A shaft descends to half the Earth’s radius. What is g there, what is it at the centre, and why does going down weaken gravity in the school model?', solution: [
          'Split: two depths on the depth row — $d = R/2$ and $d = R$.',
          'Take half depth: $g_d = g(1 - d/R) = 9.8 \\times (1 - 0.5) = 4.9$ m/s².',
          'Take the centre: $d = R$ leaves $g = 0$ — the Earth’s pull cancels itself when the Earth surrounds you evenly.',
          'Check: up and down both weaken g, but for different reasons — above, the Earth is whole but receding; below, the sphere beneath your feet shrinks faster than you approach its centre.',
          'Hence the ladder of g: 9.8 at the surface, 4.9 at R/2 down, 2.45 at R up, and 0 at the centre.',
        ], answer: '4.9 m/s² at depth R/2; 0 at the centre' },
        { q: 'The escape ladder, re-worked. Compare the speeds needed to leave Earth and the Moon for good, and tie Earth’s figure to the near-surface orbital speed.', solution: [
          'Split: two worlds to leave, and one ladder connecting circling to leaving.',
          'Take Earth: $v_e = \\sqrt{2gR} = 11.2$ km/s.',
          'Take the ladder: a grazing orbit needs $\\sqrt{gR} = 7.92$ km/s, so $v_e = \\sqrt{2} \\times 7.92 = 11.2$ km/s — one rung up, exactly.',
          'Take the Moon: the same $\\sqrt{2gR}$ with the Moon’s gentler numbers gives just 2.38 km/s, as the scaled bars show.',
          'Check: no further engine burn is needed once the ladder is climbed — the deep books turn this register fact into an energy derivation.',
        ], answer: 'Earth 11.2 km/s; Moon 2.38 km/s; 11.2 = √2 × 7.92', figures: [{ caption: 'The escape ladder drawn to scale: leaving Earth for good takes 11.2 km/s, √2 times the 7.92 km/s of a grazing orbit, while the Moon demands only 2.38 km/s.', svg: pf5RSvg(320, 250, 'The escape ladder drawn to scale: Earth needs 11.2 km/s to leave — the square root of 2 times the 7.92 km/s grazing-orbit speed — while the Moon needs only 2.38 km/s.', [
          pf5RTxt(160, 22, 'The escape ladder', 12.5, cR.tealInk, 'middle', '700'),
          pf5RTxt(160, 40, 'least speed to leave a world for good', 9.5, cR.ink),
          pf5RBox(84, 64, 180, 26, cR.teal, cR.tealInk, 4),
          pf5RTxt(76, 82, 'Earth', 10.5, cR.ink, 'end', '700'),
          pf5RTxt(254, 82, '11.2 km/s', 10.5, cR.white, 'end', '700'),
          pf5RBox(84, 108, 38, 26, cR.panel2, cR.orange, 4),
          pf5RTxt(76, 126, 'Moon', 10.5, cR.ink, 'end', '700'),
          pf5RTxt(132, 126, '2.38 km/s', 10.5, cR.ink, 'start', '700'),
          pf5RTxt(160, 156, 'same law, weaker world — √(2gR)', 9.5, cR.ink),
          pf5RBox(40, 168, 240, 56, cR.paper, cR.sep, 6),
          pf5RTxt(160, 190, 'Earth: √2 × 7.92 = 11.2 km/s', 10, cR.ink),
          pf5RTxt(160, 210, 'Moon: just 2.38 km/s to leave', 10, cR.ink),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The brick, re-worked. A 2.5 kg brick (weight 24.5 N) rests in turn on its three faces, of areas 0.02 m², 0.01 m² and 0.005 m². Find the three pressures and the pattern they trace.', solution: [
          'Split: one thrust, three areas — three pressures from the $P = F/A$ row.',
          'Take each in turn: $24.5/0.02 = 1225$ Pa; $24.5/0.01 = 2450$ Pa; $24.5/0.005 = 4900$ Pa.',
          'So, halve the area and the pressure doubles: 1225, 2450, 4900 Pa — a four-fold climb from the largest face to the smallest.',
          'Check: the thrust never moved — 24.5 N throughout; only the area decided, which is the whole point of sharp nails and wide snowshoes.',
        ], answer: '1225 Pa, 2450 Pa, 4900 Pa — at fixed thrust, pressure goes as 1/area' },
        { q: 'The iceberg, re-worked. Sea ice has relative density 0.917. What fraction of an iceberg rides below the water line, and why does the answer not depend on the berg’s size?', solution: [
          'Split: the float condition first, then the fraction, then the size question.',
          'Take floating: the berg displaces exactly its own weight of water, so $0.917\\,\\rho_w V g = \\rho_w V_{\\text{sub}} g$.',
          'Cancel: $V_{\\text{sub}}/V = 0.917$, so 91.7% of the berg rides below the line and only 8.3% shows.',
          'Check: every length cancelled out of the ratio — a berg ten times longer in every direction still hides 91.7%, which is why the visible tip is no measure of the mass.',
          'Hence the saying survives arithmetic: what you see of an iceberg is a little under a twelfth of it.',
        ], answer: '91.7% submerged; the fraction is set by RD 0.917 alone, not by size' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design register for a small dam: water 10 m deep, wall 20 m wide. (i) Where must the wall be thickest, and why? (ii) What does a gauge at the wall’s foot read? (iii) What total thrust must the wall hold? Justify in one sentence the average pressure you use.', solution: [
          'Split: the design needs the pressure profile, one gauge reading, and the thrust with its averaging justified.',
          'Take the profile: $P = \\rho g h$ grows linearly from zero at the surface to $1000 \\times 9.8 \\times 10 = 98000$ Pa at the foot — so the concrete and steel go in thickest at the base, where the pressure triangle peaks.',
          'Take the averaging: the pressure rises in a straight line with depth, so its average is the value at half the depth, 49000 Pa — the centroid of the triangle, one sentence of justification.',
          'Take the thrust: $F = 49000 \\times 200 = 9.8 \\times 10^6$ N on the 200 m² wall.',
          'Hence the design register: thicken the base, gauge the foot at 98000 Pa, and build to hold 9.8 × 10⁶ N.',
        ], answer: 'thickest at the base, where pressure peaks; foot gauge 98000 Pa; thrust 9.8 × 10⁶ N on a 49000 Pa average' },
        { q: 'The Kepler III check, re-worked. A geostationary satellite rides r = 4.23 × 10⁷ m with a 24 h period; the Moon rides r = 3.84 × 10⁸ m. Using the fact that the period grows as the three-halves power of the radius, predict the Moon’s period, and name the law you are using.', solution: [
          'Split: one ratio, one three-halves power, one period.',
          'Take the ratio: $r_{\\text{moon}}/r_{\\text{geo}} = 3.84 \\times 10^8 / 4.23 \\times 10^7 \\approx 9.08$.',
          'Take the power: Kepler III gives $T_{\\text{moon}}/T_{\\text{geo}} = 9.08^{3/2} \\approx 27.3$.',
          'So, with $T_{\\text{geo}} = 24$ h — one day — the Moon needs about 27.3 days to circle, which matches the observed month.',
          'Check: the same radius-clockwork that parks a satellite over one ground point sets the Moon’s month — one register, two very different orbits.',
        ], answer: 'period ratio ≈ 27.3; the Moon circles in about 27.3 days, by Kepler III' },
      ] },
    ] },
  ],
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'gravitation-first-pass',
  title: 'Gravitation at First Pass',
  summary:
    'Newton’s law of gravitation at school depth: mass against weight, g and its variation with height, depth and latitude loosely described, the weightlessness taster, and thrust, pressure and Archimedes’ principle as the fluid doorway.',
  status: 'complete',
  lessons: [lessonPf501, lessonPf502, lessonPf503, lessonPf504, lessonPf505, lessonPf506],
}
