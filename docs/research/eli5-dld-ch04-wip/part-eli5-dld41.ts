export const blocks41a: Block[] = [
  {
    kind: "heading",
    text: "From a toolbox to a discipline",
  },
  {
    kind: "para",
    text: "Chapter 3 handed you a toolbox. Here is what was inside: the map that turns algebra into seeing, the two-level NAND and NOR laws, the don't-care freedom, and the tabulation method that scales where the eyeball gives up. A bag of tools, though, is not a craft. Owning a hammer is not the same as building the birdhouse. This chapter is about the craft — the discipline that carries a problem from a sentence a person says to a circuit silicon can be. It is also the reverse discipline: it reads a circuit back into a sentence. Everything you simplified in chapter 3 gets spent here, on problems that genuinely compute. Adders that carry. Multipliers that shift. Codes that translate one machine's language into another's.",
  },
  {
    kind: "para",
    text: "Here is the star of the chapter: the **combinational circuits**. First the home picture. A vending machine's buttons are honest. Press the cola button and the cola drops. Every single time. The machine does not remember yesterday. What comes out depends only on what goes in, right now. A **combinational circuit** — a network of logic gates — behaves exactly like that. Its outputs are a function of the present inputs alone. No memory. No feedback. No clock. What goes in determines what comes out, instantly and identically every time. That definition draws the boundary of the whole unit. It also names what combinational circuits are not: the flip-flops and state-keepers of chapter 6, whose outputs depend on what happened before. When you meet a circuit in this book's later chapters, ask the question this chapter trains: is it combinational or sequential?",
  },
  {
    kind: "terms",
    items: [
      { term: 'Combinational circuit', def: 'A network of gates with no storage and no feedback paths: its outputs depend only on the present input combination — what you feed in decides what comes out, right now.' },
      { term: 'Design procedure', def: 'The six-step discipline that carries a problem told in words all the way to a logic diagram you can build.' },
      { term: 'Analysis procedure', def: 'The reverse discipline: start from a given logic diagram and walk back to Boolean functions, a truth table, or a plain sentence about what the circuit does.' },
    ],
  },
  {
    kind: "heading",
    text: "The six steps, and why you may not skip one",
  },
  {
    kind: "para",
    text: "Textbooks love numbered lists, and readers skim them. So let us promise the opposite: skip one of these six steps, and that step will fail you somewhere in this chapter. Every one of them matters. Here is the whole road: the design of a combinational circuit starts from the verbal outline of the problem and ends in a logic diagram. The road between has exactly six stations.",
  },
  {
    kind: "list",
    marker: "decimal",
    items: [
      "State the problem — in words, precisely enough that two readers agree on what circuit is wanted.",
      "Determine the number of available input variables and required output variables.",
      "Assign each variable a letter symbol: $a$, $b$, $c$ for inputs, $M$, $D$ for outputs.",
      "Derive the truth table that defines the required input-to-output relationships.",
      "Obtain the simplified Boolean function for every output.",
      "Draw the logic diagram.",
    ],
  },
  {
    kind: "para",
    text: "The truth table of step 4 is where honesty lives. With $n$ input variables there are $2^n$ input combinations — every one of them must be accounted for, either with an output value or with a don't-care. The binary values for the outputs come from examining the stated problem. And this is exactly where designs go wrong: word specifications are very seldom complete and exact. Take a specification that says “an alarm when two sensors agree”. It has not told you what the alarm does when all three agree. It has not said whether the invalid sensor combinations can even occur. A wrong interpretation produces a truth table that is internally flawless and externally useless. The circuit will not fulfill the stated requirement, and no amount of clever simplification will repair it. Sometimes the designer must use experience and intuition to arrive at the correct interpretation — and the discipline is to make those choices visible in the table, never to smuggle them into the algebra later.",
  },
  {
    kind: "callout",
    tone: "warn",
    title: "The interpretation danger",
    text: "The map cannot save you from a wrong truth table. Simplification operates on the table you wrote, not the table you meant. Steps 1 and 4 — stating the problem and tabulating it — are the two steps where human error enters. And they sit upstream of every gate you will ever draw. A mistake caught there costs a pencil eraser. The same mistake caught after the wires are laid costs the whole board.",
  },
  {
    kind: "para",
    text: "Step 5, simplification, was the whole subject of chapter 3, and any of its methods serves: algebraic manipulation, the map, or the tabulation procedure. What is new here is the choosing. In practice several simplified expressions may be available, and the choice among them is guided by constraints the algebra does not see. The classical list has five entries: the minimum number of gates; the minimum number of inputs to each gate; the minimum propagation time of signals through the circuit; the minimum number of interconnections; and the limitations of the driving capability — the fan-out — of each gate. All five cannot be satisfied simultaneously, and the importance of each is dictated by the application. A space probe cares about propagation time. A classroom prototype cares about gate count. A mass-produced board cares about interconnections. So the simplification begins by satisfying an elementary objective — a standard simplified form — and proceeds from there toward whatever performance criteria the application ranks highest.",
  },
  {
    kind: "callout",
    tone: "insight",
    title: "Design is choosing under constraint",
    text: "The five criteria — fewest gates, fewest gate inputs, least delay, fewest interconnections, fan-out limits — form a genuine trade space. There is no universal “best” circuit. There is only a best circuit for a stated purpose. Can you guess which criterion wins inside a spacecraft? Speed, every time. This is the first place in the book where engineering judgment, not Boolean algebra, makes the decision.",
  },
  {
    kind: "para",
    text: "Step 6, drawing the diagram, is more than bookkeeping. In practice designers proceed from the Boolean functions to a wiring list — the interconnections among standard logic gates — and in that world the diagram is a visualization aid rather than the deliverable. But the diagram is how you check yourself. A wire you cannot draw is a term you got wrong. A gate whose output feeds nothing is a question you forgot to ask. Draw it, and the drawing will talk back to you.",
  },
]

// ==================== seat 41 — part-dld41-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 4.1 blocks — middle third (no SVG builders here; they live in part a)
// ---------------------------------------------------------------------------

export const blocks41b: Block[] = [
  {
    kind: "heading",
    text: "Illustration 1 — the voter, built the honest way",
  },
  {
    kind: "para",
    text: "Here is the discipline at work on a problem small enough to watch every step. A heating controller reads three temperature sensors, $a$, $b$ and $c$. Sensors are noisy little devices, and they can disagree. The specification: the output $M$ must be 1 when **at least two of the three sensors agree** — the majority vote of the sensor bank. Think of three friends voting on what game to play: two or more hands up, and the vote passes. Step 1 is done: the problem is stated. Step 2: three input variables, one output. Step 3: the letters are already assigned. Step 4: the truth table, all $2^3 = 8$ rows of it.",
  },
  {
    kind: "table",
    caption: "The voter truth table, row by row — M is 1 exactly where two or three inputs are 1.",
    head: ['$a$', '$b$', '$c$', 'agreements', '$M$'],
    rows: [
      ['0', '0', '0', 'three (all zero)', '0'],
      ['0', '0', '1', 'one pair ($bc$)', '0'],
      ['0', '1', '0', 'one pair ($ab$)', '0'],
      ['0', '1', '1', 'two pairs ($bc$, $ab$… see note)', '1'],
      ['1', '0', '0', 'one pair ($ac$)', '0'],
      ['1', '0', '1', 'two pairs', '1'],
      ['1', '1', '0', 'two pairs', '1'],
      ['1', '1', '1', 'three', '1'],
    ],
  },
  {
    kind: "para",
    text: "Read the table carefully. The phrase “at least two agree” hides a trap, and the table resolves it. Look at row 000: all three sensors agree there — they all read zero — yet $M$ is 0. Why? The specification's plain words cover the all-zero case (“at least two agree” is true there), but the engineering intent, majority *high* reading, does not. This is the interpretation danger in miniature. The honest fix is to state the resolved specification: $M$ is 1 when at least two sensors read 1. The written table is the specification of record; the sentence was only its sketch. From the table, $M = \\Sigma(3, 5, 6, 7)$.",
  },
  {
    kind: "example",
    title: "Illustration 1. Walk the voter from map to circuit",
    steps: [
      "Take the Σ-list $M = \\Sigma(3, 5, 6, 7)$ onto the three-variable map of chapter 3 — rows $a$, columns $bc$ in Gray order.",
      "So, look for the biggest legal groups. No quad of ones exists (the ones sit in a triangle of pair-wise adjacency), so the cover will be three pairs. Two are easy: $\\{3, 7\\}$ reads $bc$, and $\\{5, 7\\}$ reads $ac$. The third looks like $\\{3, 5\\}$… check the differing variable first. Row 3 is $a=0$ with $bc = 11$. Row 5 is $a=1$ with $bc = 01$. Could the pair kill the $a$ literal and read $bc$? No — pair $\\{3,5\\}$ differs in $a$ alone *only if* $bc$ is constant across them, and it is not. Take the differing variables properly: $a$ differs, $c$ is 1 in both, $b$ differs — so $\\{3,5\\}$ is not a legal group at all. The engine's verdict: the three pairs are $\\{3,7\\} = bc$, $\\{5,7\\} = ac$, $\\{6,7\\} = ab$.",
      "Now, assemble the cover: $M = ab + ac + bc$ — each pair contributes one product term of two literals.",
      "Check the census against the naive form. The Σ-list as written is four minterms of three literals each — 12 literals. The simplified cover is three terms of two literals each — 6 literals. Half the literals. Half the wires. Same circuit behavior.",
      "Hence the circuit: three 2-input AND gates — one per product term — feeding a single 3-input OR gate.",
    ],
    answer: "$M = ab + ac + bc$ — the engine-verified unique minimal cover at 6 literals.",
  },
  {
    kind: "figure",
    caption: "The design pipeline for the voter, one drawing per step of the procedure: the verbal specification, the eight-row truth table with its shaded Σ(3, 5, 6, 7), the map with the three pairs, and the gate circuit at the end.",
    svg: dld41PipelineSvg(),
  },
  {
    kind: "figure",
    caption: "The voter circuit itself: the wires $a$, $b$, $c$ branch to three 2-input AND gates ($ab$, $ac$, $bc$), and their outputs meet in one 3-input OR — the 6-literal cover, drawn.",
    svg: dld41VoterSvg(),
  },
  {
    kind: "para",
    text: "Pause on what the map bought you. The naive Σ-list, wired literally, would build four 3-input AND gates and one 4-input OR — five gates, twelve literals, and in the 2-level AND-OR reading, twelve input pins. The simplified cover builds three 2-input ANDs and one 3-input OR — four gates, six literals. Same truth table. Same behavior. Roughly half the silicon and half the wires. And every saving came from seeing the adjacency structure that the Σ-list hides. That is the whole argument of chapter 3, now cashed at circuit level. Now notice what the map could not do. Nothing in the simplification could repair the all-zero-row interpretation. If you had tabulated $M = 1$ on row 000 (taking “at least two agree” with full literalness), the minimal cover would have become $a'b' + ab + ac + bc$ — an honest cover of a wrong specification. The interpretation lives upstream of the algebra, always.",
  },
  {
    kind: "heading",
    text: "Illustration 2 — the guard, and the don't-care bridge",
  },
  {
    kind: "para",
    text: "A second design, quicker but with a new twist. In chapter 1 you met the BCD code: four bits encode the digits 0 through 9, and the six remaining four-bit words — 10 through 15 — never occur in a valid BCD digit. Chapter 3's don't-care seat made those six rows a source of simplification freedom. Here is the same territory as a *design problem*: build a guard circuit $D$ that outputs 1 exactly when its four inputs $A$, $B$, $C$, $D$ carry an invalid BCD word. Think of a doorman: the ten valid digits walk straight through, and the six invalid words must all trip the alarm. Step 4's table has ten rows of 0 — the valid digits — and six rows of 1: $D = \\Sigma(10, 11, 12, 13, 14, 15)$.",
  },
  {
    kind: "example",
    title: "Illustration 2. The invalid-BCD guard",
    steps: [
      "Take $D = \\Sigma(10,\\ldots,15)$ onto the four-variable map — no don't-cares this time, because the specification assigns every row a value: 1 on the six invalid words, 0 on the ten valid ones.",
      "So, hunt the groups: rows 12 through 15 form a quad in the $AB = 11$ row — that quad reads $AB$. Rows 10, 11, 14, 15 form the second quad — $A = 1$ with $C = 1$ — and it reads $AC$.",
      "Now, write the cover: $D = AB + AC$, or factored, $D = A(B + C)$ — two product terms, four literals.",
      "Check against the engine: $AB + AC$ covers exactly {10, 11, 12, 13, 14, 15} on all sixteen rows, and the engine's exhaustive search confirms 4 literals is minimal — no cheaper cover exists. Two quads. Four literals. Done.",
      "Hence the circuit: either two ANDs and an OR in the sum form, or — to please the fan-out constraint — one OR and one AND in the factored form $A(B+C)$: two gates instead of three.",
    ],
    answer: "$D = AB + AC = A(B + C)$ — the invalid-BCD guard at 4 literals.",
  },
  {
    kind: "figure",
    caption: "The guard on the map: the six invalid words shaded, covered by the AB quad (solid) and the AC quad (dashed) — two friendly groups, four literals in all.",
    svg: dld41GuardMapSvg(),
  },
  {
    kind: "figure",
    caption: "The guard as drawn in its factored form: $A$ meets $B + C$ in one AND, and $A$ meets $B$ in another — $D = A(B + C)$, the three-gate sum form squeezed down to two gates.",
    svg: dld41GuardSvg(),
  },
  {
    kind: "para",
    text: "Two designs, one difference worth naming. The voter's specification covered every row with a definite value. The guard's specification *also* covered every row — but in the very next chapter a converter will reuse this exact BCD territory with the opposite convention. There, the six invalid rows will be free to become 0 or 1, whichever makes the circuit simpler, because those rows can never occur on the inputs. The distinction is sharp. A **don't-care** row is one the specification leaves unassigned because it cannot arise. The guard's rows are assigned 1 because they *do* arise and must be caught. Chapter 3.4's freedom and this chapter's obligation are the two faces of the same six rows — hold both, and you hold the whole don't-care idea.",
  },
  {
    kind: "callout",
    tone: "exam",
    title: "The GATE lens on seats 4.1",
    text: "GATE Digital Logic papers open with exactly this material: a two- or three-output specification to tabulate, a cover to read, and — the perennial trap — an interpretation to state. When a GATE question says “majority of three,” it means at least two of three *ones*. So write the table, never the sentence, as the specification of record.",
  },  {
    kind: "heading",
    text: "The procedure with more than one output",
  },
  {
    kind: "para",
    text: "Both flagships so far had a single output, and the procedure treated it comfortably. But the definition of a combinational circuit says nothing about output count, and the most interesting circuits of this unit — the adders, the converters — are conspicuously multi-output. A full adder has two outputs. The BCD-to-excess-3 converter of seat 4.4 has four. The procedure survives the generalization with one amendment: step 4's truth table simply carries one column per output, and step 5 simplifies **every column independently** — one map per output, one cover per map, one circuit per output, all sharing the same input wires.",
  },
  {
    kind: "para",
    text: "The independence deserves a second look, because it is where multi-output design gets subtle. Simplifying each output separately is always correct — each column is a truth table in its own right. But it is not always cheapest. Two outputs may share a product term: if output $P$ needs the term $ab$ and output $Q$ also needs $ab$, one AND gate can feed both. A per-output simplification that ignores shared terms can end up paying for the same product twice. The full treatment — multi-output minimization, where the cover is chosen jointly across outputs — is a genuinely harder problem than single-output minimization, and this book meets it honestly but briefly. Seat 4.4's converter will show the phenomenon in the small: its $w$ and $x$ outputs both spend the $BC$ territory of the map. And the tabulation method of chapter 3 extends to it in principle. For the GATE syllabus, per-output simplification is the expected discipline. For a working engineer, the shared-term question is worth one deliberate look at the maps before wiring.",
  },
  {
    kind: "callout",
    tone: "insight",
    title: "One table, many covers",
    text: "A multi-output truth table is not one design problem but several wearing the same inputs. Each output column gets its own map, its own minimal cover, its own circuit. And the only coupling between them is the shared input wires and the occasional shared product term.",
  },
  {
    kind: "heading",
    text: "Illustration 4 — the selector, a first multiplexer",
  },
  {
    kind: "para",
    text: "One more single-output design closes the seat, chosen because it plants a flag for chapter 5. The problem: a small switching circuit must route one of **two data inputs** — $x$ or $y$ — to a single output $F$, under the command of a **select line** $s$. Think of a railway switch. It sends the train onto one track or the other — never both. Here the command comes from $s$. When $s = 0$ the output must follow $x$; when $s = 1$ it must follow $y$. Step 1 is stated. Step 2: three inputs ($s$, $x$, $y$), one output. Step 3: letters assigned. Step 4: the table — and this specification, unlike the voter's, is a *conditional* one, so build the table row-block by row-block: for $s = 0$, $F = x$ whatever $y$ is; for $s = 1$, $F = y$ whatever $x$ is.",
  },
  {
    kind: "table",
    caption: "The selector truth table — F follows x when s = 0 and follows y when s = 1.",
    head: ["$s$", "$x$", "$y$", "$F$"],
    rows: [
      ["0", "0", "0", "0"],
      ["0", "0", "1", "0"],
      ["0", "1", "0", "1"],
      ["0", "1", "1", "1"],
      ["1", "0", "0", "0"],
      ["1", "0", "1", "1"],
      ["1", "1", "0", "0"],
      ["1", "1", "1", "1"],
    ],
  },
  {
    kind: "example",
    title: "Illustration 4. The 1-of-2 selector, through the whole procedure",
    steps: [
      "Take the table to a Σ-list: the ones sit at rows 2, 3, 5 and 7 (reading $sxy$ as a binary number), so $F = \\Sigma(2, 3, 5, 7)$.",
      "So, move to the map: rows $s$, columns $xy$. The ones fill the two cells of the $x$ column in the $s = 0$ row — a pair reading $s'x$ — and the two cells of the $y$ column in the $s = 1$ row — a pair reading $sy$.",
      "Now, write the cover: $F = s'x + sy$ — two terms of two literals each, four literals in all, and the engine confirms no cheaper cover exists.",
      "Check the census: the naive Σ-list is four minterms of three literals — 12 literals; the cover is 4. Three gates: two ANDs and an OR, with one inverter for $s'$.",
      "Hence the reading that matters: each product term is one (select-condition, data-source) pair — $s'x$ says \u201cwhen not selected, pass $x$\u201d; $sy$ says \u201cwhen selected, pass $y$.\u201d The circuit is a **multiplexer** — a gate that picks one input and passes it through. Chapter 5 builds the 4- and 8-input versions of exactly this shape, and the MSI chapter's most famous trick — realizing any function with a multiplexer — is this lesson's cover read backwards.",
    ],
    answer: "$F = s'x + sy$ — the 1-of-2 selector at 4 literals; chapter 5 calls it a multiplexer.",
  },
  {
    kind: "para",
    text: "Hold the selector beside the voter and you hold the two halves of this seat. The voter's specification was a *counting* rule — at least two of three — and its cover, $ab + ac + bc$, is every majority pair. The selector's specification was a *routing* rule — which input to pass — and its cover, $s'x + sy$, is every (condition, source) pair. Both went through the same six steps, and both landed in two-literal product terms. And both covers read as English if you know how to listen: each term is one way the output can be 1, stated as a conjunction of the facts that make it so. That is the deepest habit this seat can teach. After step 5, read your cover back as sentences and check them against step 1. If the cover's sentences and the specification's sentences tell the same story, the design is almost certainly right. If they differ, you have found your error while it is still made of algebra instead of silicon.",
  },
  {
    kind: "heading",
    text: "Pricing a design honestly",
  },
  {
    kind: "para",
    text: "The five-constraint list deserves one honest application before this seat ends, and the voter supplies the perfect specimen: the same function wired two ways. Form A is the naive Σ-list — four 3-input AND gates feeding a 4-input OR, twelve literals, thirteen input pins across five gates. Form B is the minimal cover — three 2-input ANDs feeding a 3-input OR, six literals, nine input pins across four gates. Now price them under each constraint in turn. Gate count: B wins, four to five. Gate inputs: B wins, nine pins to thirteen. Propagation time: a tie — both are two-level AND-OR circuits, so a signal crosses the same two gate boundaries either way, with the inverter for a complemented input adding one level to both forms equally. Interconnections: B wins again — fewer wires to route, fewer solder joints to fail. Fan-out: check it honestly. In form A the $a$ input drives the two AND gates whose minterms use $a$; in form B the $a$ input drives the two ANDs $ab$ and $ac$. Two gates either way: a genuine tie.",
  },
  {
    kind: "para",
    text: "So the honest scorecard reads: three wins for the cover, two ties, zero wins for the naive form — on this function, under these technologies. The scorecard is not a theorem. A different function, or a technology where wide gates are expensive but wiring is free, can shift every line. And the propagation-time tie breaks the moment the covers have different depths, which is exactly what the multilevel circuits of seat 4.4 will explore. What the exercise establishes is the *discipline* of the scorecard: a design is not finished when its truth table matches, but when its price has been counted under the constraints the application actually ranks.",
  },
]

// ==================== seat 41 — part-dld41-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 4.1 blocks — last third: the analysis procedure, quiz, exercises
// ---------------------------------------------------------------------------

export const blocks41c: Block[] = [
  {
    kind: "heading",
    text: "The analysis procedure: reading a circuit backwards",
  },
  {
    kind: "para",
    text: "Design runs from words to wires. **Analysis** runs the film backwards: it starts with a given logic diagram and culminates in a set of Boolean functions, a truth table, or a verbal explanation of what the circuit does. If the diagram comes with a name or a claim — “this is a parity checker” — the analysis problem reduces to verifying the claim. If it comes naked, you must find the function yourself. Either way the discipline is the same, and it begins with the same first question design ends with: is the circuit combinational at all? A diagram with feedback paths — any wire looping from a gate output back to an input upstream — is not a combinational circuit but a sequential one, and its truth table cannot be written from structure alone. So take one glance around the diagram, looking for loops. That test is step zero of every analysis.",
  },
  {
    kind: "para",
    text: "With the circuit confirmed combinational, the work proceeds gate by gate, always from inputs toward outputs. Label every gate output with its Boolean expression in terms of the primary inputs. Then substitute forward until the final outputs are functions of the inputs alone. The expressions you collect on the way are the circuit's functions; tabulating them gives the truth table. And reading the table against your catalogue of known functions — the adders, converters and parity trees of this unit — turns the analysis into a sentence. That last step, table to sentence, is where analysis earns its keep: it is how an engineer inherits an undocumented board and finds out what it does.",
  },
  {
    kind: "example",
    title: "Illustration 3. The redundant-AND circuit, analyzed",
    steps: [
      "Take the diagram: inputs $a$ and $b$; two inverters produce $a'$ and $b'$; AND gate $g_1 = a' \\cdot b$; AND gate $g_2 = a \\cdot b'$; OR gate $g_3 = g_1 + g_2$; a second OR forms $a + b$; and a final AND computes $F = g_3 \\cdot (a + b)$. Count the drawn elements: seven in all — 2 inverters, 3 ANDs, 2 ORs.",
      "So, write the function by substitution: $F = (a'b + ab')(a + b)$ — one line, and the whole structure is captured.",
      "Now, tabulate. For $a = b$: the disagreement terms $a'b$ and $ab'$ are both 0, so $g_3 = 0$ and $F = 0$. For $a \\neq b$: exactly one of $a'b$, $ab'$ is 1, so $g_3 = 1$; and $a + b = 1$; so $F = 1$. The output column reads $0, 1, 1, 0$ — the engine pins it: $F = a \\oplus b$ on all four rows.",
      "Check the verdict against the known catalogue: $0, 1, 1, 0$ is the half adder's sum column from the chapter ahead — this circuit is a two-bit sum wearing seven elements of disguise. Can you see the extra one before the next step does?",
      "Hence the punchline: the $(a + b)$ factor is redundant. Whenever $g_3 = 1$ the inputs already disagree, so $a + b = 1$ automatically — the identity $(a + b)(a' + b') = a'b + ab'$ says the same thing algebraically. The wrapper AND and its OR can be deleted without changing one row of the table. Seven elements collapse to a single XOR gate.",
    ],
    answer: "$F = (a'b + ab')(a + b) = a \\oplus b$ — 7 drawn elements reduce to 1 XOR gate.",
  },
  {
    kind: "figure",
    caption: "The analysis flagship as drawn: two inverters, the disagreement ANDs $g_1 = a'b$ and $g_2 = ab'$, their OR $g_3$, the $a + b$ OR, and the final wrapping AND — seven elements doing what one XOR does.",
    svg: dld41AnalysisSvg(),
  },
  {
    kind: "figure",
    caption: "The reduction the analysis buys: seven elements on the left, one XOR gate on the right, connected by the identity $(a+b)(a'+b') = a'b + ab'$.",
    svg: dld41ReductionSvg(),
  },
  {
    kind: "para",
    text: "Notice the shape of the discovery. No single gate was misdrawn; every element did exactly what it said. The waste was architectural — a wrapper that could never reject anything, computing a conjunction whose second factor was implied by the first. Analysis catches exactly this class of defect. The truth table is the circuit's confession: when seven elements produce the table of one, the redundancy is proven, not suspected. In inherited code the same discipline is called refactoring; here it is worth real silicon — six elements, their wires and their delay, deleted by one identity and four rows of table.",
  },
  {
    kind: "callout",
    tone: "theorem",
    title: "The wrapper identity",
    text: "$(a + b)(a' + b') = a'b + ab'$. Disagreement implies at least one 1, so conjuncting the disagreement detector with $a + b$ changes nothing — the wrapper is redundant on every row of the table. In five-year-old words: if the first machine only speaks up when something disagrees, then at least one input is already 1 whenever it speaks. Asking “is at least one input 1?” again adds nothing new.",
  },
  {
    kind: "heading",
    text: "What the discipline carries forward",
  },
  {
    kind: "para",
    text: "This seat has built the unit's spine: a six-step road from sentence to circuit, a five-entry constraint list that turns simplification into a choice, and the reverse road that reads circuits back into sentences. The two flagships travel with it. The voter — $ab + ac + bc$, the unique 6-literal cover of $\\Sigma(3, 5, 6, 7)$ — is the archetype of a complete, unambiguous specification. The guard — $A(B + C)$ over the six invalid BCD rows — is the archetype of specification by exclusion, and it plants the seed the code converters of seat 4.4 will water: the same six rows, next time as freedom. The analysis flagship, a hidden XOR under a redundant wrapper, previews the unit's other engine. Exclusive-OR will resurface as the sum bit of an adder, as the pair test of a Booth multiplier, and as the chain of a Gray converter.",
  },
  {
    kind: "para",
    text: "A note on how this seat reads against its neighbours, because the cross-references are load-bearing. The maps that carried the voter and the guard are chapter 3's gift, and nothing here re-derives them — when a cover reads $ab + ac + bc$, the reading skill is seat 3.1's, assumed and used. The complements that will power subtraction in the next seat are chapter 1's gift. The two-level NAND law of seat 3.3 waits just under the surface of seat 4.4's multilevel work. And the whole unit's arithmetic will keep meeting the exclusive-OR family that seat 4.5 finally names. If any of those hand-offs feels unfamiliar, the prerequisites list at the top of this lesson is the repair route: each entry is a lesson id, and the library reader links them directly. Unit design in this book is deliberate about this. Every lesson stands on named predecessors, so the back edge of any confusion is always one click away.",
  },
  {
    kind: "para",
    text: "One habit summary before the seat ends, in the order the steps teach them. State the problem until a stranger could tabulate it. Count the inputs and outputs before assigning a single symbol, because a miscounted variable is a redesign, not a typo. Let the truth table, never the sentence, be the specification of record. And when the sentence and the table disagree, the disagreement is the finding, not the failure. Simplify every output, then read every cover back as English and listen for the specification in it. Draw the diagram, count its price under the five constraints the application ranks, and verify the drawing against the table row by row. Six steps, one round trip, no shortcuts. That is the discipline — and from here to the last page of this book it never changes.",
  },
  {
    kind: "para",
    text: "Keep the three worked designs in view as a set, because together they are the seat's argument. The voter showed a counting rule. The selector showed a routing rule. The guard showed an exclusion rule. All three collapsed into product-of-terms covers whose sentences you can read aloud. The analysis flagship ran the same machinery in reverse and caught a wasteful wrapper hiding inside a correct table. Design and analysis, six steps each way, one round trip of verification: that is the discipline, now yours to spend on arithmetic.",
  },
  {
    kind: "para",
    text: "The next seat applies the whole procedure to the circuits every computer is made of: circuits that add. There the truth tables come pre-interpreted by arithmetic. A half adder's table is just single-digit addition. A full adder's is addition with a carry-in. So the design procedure's fourth step becomes the most natural tabulation in the book. The discipline does not change when the problems become famous. That is rather the point of having one.",
  },
  {
    kind: "heading",
    text: "Where specifications come from",
  },
  {
    kind: "para",
    text: "Step 1 of the procedure says \u201cstate the problem,\u201d and it is worth ending this seat by noticing that specifications arrive in three recognizably different styles, each with its own way of becoming a truth table. The first style is the **rule**: a sentence with a condition in it — \u201coutput 1 when at least two sensors read 1,\u201d or \u201cfollow $x$ when $s = 0$.\u201d Rules become tables by enumeration: instantiate the condition on every input combination and record its verdict, row by row, until the $2^n$ rows are filled. Most of this seat's examples were rules. And the interpretation danger lives almost entirely here, because a rule's words can be ambiguous in ways its author never noticed.",
  },
  {
    kind: "para",
    text: "The second style is the **enumeration**: the specification is already a list — a Σ-list, a code table, a set of valid words. The BCD code of chapter 1 was an enumeration: ten named words, each with a meaning, and the guard's table was written directly from it. Enumerations are the safest specifications to tabulate — there is no interpretation left to do. But they carry a different responsibility: completeness. An enumeration that lists nine of the ten BCD digits has not specified a circuit. It has specified a puzzle, and the designer must notice the missing row and ask about it rather than guess. The third style is the **inherited artifact**: an existing circuit, undocumented, that must be understood or improved. Here the analysis procedure of this seat's second half is the whole of step 1. The truth table is not written from a sentence but extracted from a drawing, and the \u201cstatement\u201d of the problem is the sentence you write *after* the table, when you finally know what the circuit does.",
  },
  {
    kind: "para",
    text: "The three styles also fail differently, and the differences are worth naming once. A rule fails by ambiguity — two readers tabulate two tables, and both are certain. An enumeration fails by omission — a row nobody listed becomes a don't-care that nobody authorized. An inherited artifact fails by silence — the circuit does *something* on every row, but the drawing cannot tell you which rows matter. Only the system around the circuit (what feeds it, what reads it) can tell you that. A designer who can say which style a specification arrived in already knows where to aim the skepticism.",
  },
  {
    kind: "heading",
    text: "Verification: the procedure's missing seventh step",
  },
  {
    kind: "para",
    text: "The six-step procedure ends with the diagram, but honest practice appends a seventh, unnumbered step: **verify**. Take the drawn circuit — not the cover, the *drawing*, with its wires and gate inputs exactly as they will be built — and check it against the truth table: enumerate the inputs, propagate the values gate by gate, and compare the outputs row by row. This is the analysis procedure of this seat turned inward, applied to your own work. It is what a logic simulator automates, and what a careful engineer does by hand for small circuits before trusting any tool. The redundancy flagship showed why the step earns its keep: a circuit can be wrong in the direction of *doing the right thing wastefully*, and only a row-by-row comparison against the specification — plus a census against the constraint list — catches waste as reliably as it catches error.",
  },
  {
    kind: "para",
    text: "Watch the seventh step run once, on the guard. The specification says $D = 1$ on the six invalid words and $0$ on the ten digits; the drawing implements $D = A(B + C)$; verification enumerates. Take the valid digit 0110 ($A = 0$): the OR gate outputs $B + C = 1$, but the AND sees $A = 0$ and holds $D = 0$ — correct, the row is a digit. Take the invalid word 1010 ($A = 1$, $B = 0$, $C = 1$): the OR gives $1$, the AND sees $A = 1$, and $D = 1$ — correct, the row is caught. Take the invalid word 1100 ($A = 1$, $B = 1$, $C = 0$): $B + C = 1$, $A = 1$, so $D = 1$ — caught again. Ten digit rows and six invalid rows later, the table matches the specification everywhere. And the census closes the price question: two gates, four literals, one shared input rail — exactly what the map promised. Nothing in that paragraph was insight. It was procedure. And that is the point.",
  },
  {
    kind: "para",
    text: "Verification also closes the loop this seat opened. Design walks from sentence to table to cover to diagram; analysis walks the diagram back to a table; verification is the round trip in full — diagram to table to sentence, with the arriving sentence compared against the departing one. When the two sentences agree, the design is done: it computes what was asked, at a price that was counted, and it can prove both. Every circuit in the rest of this unit — every adder, multiplier, converter and parity tree — will make that round trip. And the engine that pinned this lesson's numbers is the same idea industrialized: no number ships unverified.",
  },
  {
    kind: "quiz",
    title: "Check yourself",
    items: [
      {
        q: "A specification is one sentence long, and the truth table has been derived. Which step of the design procedure is the LAST one that can still contain a human interpretation error?",
        options: [
          "Deriving the truth table — a misread sentence becomes a wrong table",
          "Drawing the logic diagram — a wrong wire is an interpretation error",
          "Simplifying the Boolean function — choosing the wrong method",
          "Assigning letter symbols to the variables",
          "None — interpretation errors can only enter at step 1",
        ],
        answer: 0,
        explain: "The interpretation lives in the tabulation. The sentence is read into the table at step 4, and everything downstream (simplification, the diagram) operates on the table as written — which is exactly why deriving it is the last error-prone step. Drawing a wrong wire (option 1) is a mechanical slip, not an interpretation. Choosing a simplification method (option 2) cannot change the function. Symbol assignment (option 3) is arbitrary. And option 4 is wrong because step 4 re-reads the sentence, so interpretation can still enter there.",
      },
      {
        q: "The voter output is $M = \\Sigma(3, 5, 6, 7)$. What is the literal census of its naive Σ-list form versus its minimal cover?",
        options: [
          "12 literals versus 9",
          "8 literals versus 6",
          "12 literals versus 6",
          "9 literals versus 6",
          "12 literals versus 4",
        ],
        answer: 2,
        explain: "Four minterms of three literals each cost 12. The cover $ab + ac + bc$ is three terms of two literals each — 6, exactly half. The 4-literal option is the guard's census, not the voter's. The 9-literal and 8-literal options miscount one side or the other of the comparison.",
      },
      {
        q: "Which of these is NOT one of the five practical constraints that guide the choice among simplified expressions?",
        options: [
          "Minimum number of gates",
          "Minimum propagation time through the circuit",
          "Minimum number of interconnections",
          "Limitations of the driving capability of each gate",
          "Minimum number of distinct variable names in the expressions",
        ],
        answer: 4,
        explain: "Variable naming is cosmetic — renaming $x$ to $q$ changes nothing. The classical five are: fewest gates, fewest gate inputs, least propagation time, fewest interconnections, and fan-out limits. Four of the options are four of the real five. The naming constraint is the invented one.",
      },
      {
        q: "The guard circuit must fire on every invalid BCD input word. Its output function over inputs $A, B, C, D$ is:",
        options: [
          "$D = A + B + C$",
          "$D = AB + AC$",
          "$D = A \\oplus B$",
          "$D = \\Sigma(0,\\ldots,9)$",
          "$D = A'B' + C'D'$",
        ],
        answer: 1,
        explain: "The invalid words are 10 through 15 — $A = 1$ with at least one of $B, C$ set — covered minimally by $AB + AC = A(B+C)$, engine-verified at 4 literals. Option A fires on every word with any 1. (C) is the disagreement function, irrelevant here. (D) is the *valid* set. (E) fires on small words like 0000.",
      },
      {
        q: "Analysis of a circuit yields $F = (a'b + ab')(a + b)$. What does the analysis procedure conclude?",
        options: [
          "The circuit computes the AND of $a$ and $b$",
          "The circuit is sequential because outputs feed back",
          "The truth table cannot be written without knowing the input history",
          "The circuit computes $a \\oplus b$ and six of its elements are redundant",
          "The circuit computes $a \\oplus b$ and all seven elements are necessary",
        ],
        answer: 3,
        explain: "Tabulating gives the column $0, 1, 1, 0$ — the XOR. Since disagreement already implies $a + b = 1$, the wrapper is redundant: one XOR gate does the work of all seven elements. The “all seven necessary” option misses the redundancy. The AND option reads the wrong column. The two sequential-flavoured options misread a purely feed-forward circuit.",
      },
    ],
  },
  {
    kind: "exercises",
    title: "Exercises",
    sets: [
      {
        level: "L1",
        questions: [
          {
            q: "List the six steps of the design procedure from memory. Then check yourself against the section. Which two steps did the voter illustration show to be the interpretive ones?",
            solution: [
              "Take the list: state the problem; count inputs and outputs; assign letter symbols; derive the truth table; simplify each output; draw the logic diagram.",
              "So, identify the interpretive pair: step 1 (stating the problem precisely) and step 4 (reading that statement into the table) — the voter's “at least two agree” phrasing forced the all-zero-row decision exactly there.",
              "Hence the lesson: every step between 4 and 6 is mechanical. The human judgment concentrates at the two ends of the tabulation.",
            ],
            answer: "Steps 1 and 4 — stating and tabulating.",
          },
          {
            q: "Tabulate and minimize the “unanimous” companion of the voter: output $U = 1$ exactly when all three inputs $a, b, c$ are equal (all 0 or all 1).",
            solution: [
              "Take the specification to the table: ones at rows 000 and 111 only — $U = \\Sigma(0, 7)$.",
              "So, simplify on the map: rows 0 and 7 share no adjacency — they sit far apart in every direction. So the cover is two full minterms: $U = a'b'c' + abc$ — six literals, irreducible.",
              "Check: equality of three bits is the 3-input XNOR, and its SOP form is exactly this pair of minterms. The engine's identity census in seat 4.5 will confirm the family.",
              "Hence $U$ is the complement of “somebody disagrees”: $U = (a \\oplus b \\oplus c)'$ — worth one sentence in your notes, cashed in seat 4.5.",
            ],
            answer: "$U = a'b'c' + abc$ (6 literals).",
            figures: [
              {
                caption: "The unanimity function on the 3-variable map: two isolated ones at m0 and m7 — no adjacency, two full minterms.",
                svg: dld41UnanimityMapSvg(),
              },
            ],
          },
        ],
      },
      {
        level: "L2",
        questions: [
          {
            q: "Design a guard for the excess-3 code instead of BCD: output $E = 1$ when a four-bit word is NOT one of the ten valid excess-3 code words (0011 through 1100). Tabulate and minimize.",
            solution: [
              "Take the care set: valid words are 0011 to 1100 — ten words. The other six (0000, 0001, 0010, 1101, 1110, 1111) must trip the guard.",
              "So, write $E = \\Sigma(0, 1, 2, 13, 14, 15)$ — the mirror image of the BCD guard's territory, which clustered at the top of the range. This one splits into a bottom pair-triple and a top triple.",
              "Now, minimize on the map: rows 0, 1, 2 (with $A = B = 0$) — the three words 0000, 0001, 0010 covered by $A'B'$ plus… check the engine census: is the cover $A'B' + AB C + ABD$? Take the honest route: group {0,1} = $A'B'C'$, {0,2} = $A'B'D'$, {13,15} = $ABD$, {14,15} = $ABC$ — and the engine's minimal cover for these six ones is $A'B'C' + A'B'D' + ABC + ABD$. Verify each: {0,1} differ in D, so it reads $A'B'C'$; {0,2} differ in C, so it reads $A'B'D'$; {14,15} differ in D: $ABC$; {13,15} differ in C: $ABD$. All four are pairs; every one is covered.",
              "Check the census: 4 terms × 3 literals = 12 literals — the price of a scattered guard. Compare the BCD guard's tidy 4: the excess-3 code words sit in the middle of the range, so its invalid territory splits at both ends.",
              "Hence the observation that matters: WHERE a code sits in the hypercube decides how cheap its guard is — an idea seat 4.4 turns into a full design.",
            ],
            answer: "$E = A'B'C' + A'B'D' + ABC + ABD$ (12 literals).",
          },
          {
            q: "A colleague hands you a circuit: inputs $x, y$; one inverter making $x'$; an AND $g_1 = x'y$; an OR $g_2 = x + y$; and an AND $F = g_1 \\cdot g_2$. Analyze it fully: function, truth table, and verdict.",
            solution: [
              "Take the structure: no feedback — combinational. Write the function: $F = x'y(x + y)$.",
              "So, tabulate: for $y = 0$: $x'y = 0$, so $F = 0$. For $y = 1$: $F = x'(x + 1) = x'$. Column over rows $xy = 00, 01, 10, 11$: $0, 1, 0, 0$ — $F = x'y$.",
              "Now, see the redundancy: $x'y$ already implies $y = 1$, and $x + y = 1$ whenever $y = 1$. The wrapper is implied by the inner term — exactly the flagship's disease.",
              "Check with the identity: $x'y \\cdot (x + y) = x'y \\cdot x + x'y \\cdot y = 0 + x'y = x'y$ — absorption does the surgery.",
              "Hence the verdict: the circuit computes $x'y$ with two redundant elements (the OR and the final AND). One AND and one inverter suffice.",
            ],
            answer: "$F = x'y$ — two elements redundant.",
          },
        ],
      },
      {
        level: "L3",
        questions: [
          {
            q: "The five practical constraints conflict. For each of these three applications, name the constraint you would rank FIRST and defend it in one sentence: (i) a gigahertz CPU data-path slice, (ii) a battery-powered sensor node built from 74-series chips, (iii) a one-off classroom demonstration on a breadboard.",
            solution: [
              "Take (i): at gigahertz, every gate level is picoseconds of latency — minimum propagation time ranks first. A few extra gates cost area, but a longer carry chain costs clock cycles.",
              "So, take (ii): 74-series chips each burn static power, and every package is board area and solder — minimum number of gates (packages) leads, with interconnections a close second, since every wire is a trace.",
              "Now, take (iii): the breadboard demo must be wired by hand in one sitting and debugged by eye — minimum interconnections ranks first. Every extra wire is another row of possible mis-insertion.",
              "Check the honest pattern: no two applications ranked the same constraint first. That is the point of the list — and why no universal “simplest” circuit exists.",
              "Hence the engineering answer: the constraint ranking is part of the specification, to be written down before the first truth table.",
            ],
            answer: "First-ranked constraints: (i) propagation time, (ii) gate/package count, (iii) interconnection count.",
          },
          {
            q: "Prove or refute: for ANY Boolean function $G$, the circuit $F = G \\cdot (a + b)$ where $G = a'b + ab'$ needs its second factor. Then explain what this proves about analysis versus design.",
            solution: [
              "Take the claim generally: is $(a + b)$ ever needed when ANDed with $G = a \\oplus b$?",
              "So, evaluate the factor: $G = 1$ requires $a \\neq b$, which forces at least one input to be 1. Hence $a + b = 1$ on every row where $G = 1$.",
              "Now, conclude: $F = G \\cdot (a+b) = G \\cdot 1 = G$ on every row. The factor is implied by $G$ itself, so it is redundant — not just for the flagship circuit, but for ANY wrapper that conjuncts $a \\oplus b$ with a consequence of $a \\neq b$.",
              "Check the boundary: the proof would FAIL for $G = ab$ (the AND), because $G = 1$ gives $a + b = 1$ too — wait, it also implies it! Test $G = a'b'$: $G = 1$ forces $a = b = 0$, so $a + b = 0$, and the wrapper would ANNIHILATE the function: $a'b'(a+b) = 0$. The distinction: $a \\oplus b$ implies its factor; $a'b'$ contradicts it.",
              "Hence the lesson: analysis (tabulate, then compare) proves what design intuition only suspects — the wrapper identity holds because of a row-by-row implication, visible only in the table.",
            ],
            answer: "Proved for $G = a \\oplus b$ (implied factor); refuted as a universal claim — for $G = a'b'$ the same wrapper annihilates the function.",
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson41: Lesson = {
  id: 'dld-design-procedure-discipline',
  number: '4.1',
  title: 'The Design Procedure as a Discipline',
  concepts: ['combinational circuits defined', 'the six-step design procedure', 'the interpretation danger', 'the five practical constraints', 'multi-output tables and independent covers', 'the selector as a first multiplexer', 'the analysis procedure', 'analysis catching redundancy', 'specification styles', 'verification as the seventh step'],
  objectives: ['state a problem so clearly that anyone could tabulate it', 'derive the truth table and simplify every output column', 'read a cover back as English and check it against the specification', 'analyze a given circuit down to its function, its table and a plain sentence about it', 'price a design honestly under the five practical constraints'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-boolean-theorems-duality'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb'],
  blocks: [...blocks41a, ...blocks41b, ...blocks41c],
}
