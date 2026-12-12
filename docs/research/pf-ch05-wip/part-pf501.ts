import type { Lesson } from '../../../src/data/library/types'

const cM = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
    { kind: 'figure', caption: 'The inverse-square ladder: a source mass M sends its pull across rings at r, 2r and 3r, and the ledger reads the force as F, F/4 and F/9 — triple the distance and the pull falls to one-ninth.', svg: pf5MSvg(680, 440, 'The inverse-square ladder: a source mass M on the left is ringed by three circles at radii r, 2r and 3r, crossed by a horizontal ray with dots at each ring; a ledger panel reads force F at distance r, F over 4 at distance 2r, and F over 9 at distance 3r.', [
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
