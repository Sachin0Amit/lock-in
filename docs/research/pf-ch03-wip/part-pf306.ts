import type { Lesson } from '../../../src/data/library/types'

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
