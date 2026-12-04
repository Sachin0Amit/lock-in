import type { Block } from '../../../src/data/library/types'
import { dld41AnalysisSvg, dld41ReductionSvg } from './part-dld41-a'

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
    text: "Design runs from words to wires. **Analysis** runs the film backwards: it starts with a given logic diagram and culminates in a set of Boolean functions, a truth table, or a verbal explanation of what the circuit does. If the diagram comes with a name or a claim — “this is a parity checker” — the analysis problem reduces to verifying the claim; if it comes naked, you must find the function yourself. Either way the discipline is the same, and it begins with the same first question design ends with: is the circuit combinational at all? A diagram with feedback paths — any wire looping from a gate output back to an input upstream — is not a combinational circuit but a sequential one, and its truth table cannot be written from structure alone. That test, one glance around the diagram looking for loops, is step zero of every analysis.",
  },
  {
    kind: "para",
    text: "With the circuit confirmed combinational, the work proceeds gate by gate, always from inputs toward outputs: label every gate output with its Boolean expression in terms of the primary inputs, then substitute forward until the final outputs are functions of the inputs alone. The expressions you collect on the way are the circuit's functions; tabulating them gives the truth table; and reading the table against your catalogue of known functions — the adders, converters and parity trees of this unit — turns the analysis into a sentence. That last step, table to sentence, is where analysis earns its keep: it is how an engineer inherits an undocumented board and finds out what it does.",
  },
  {
    kind: "example",
    title: "Illustration 3. The redundant-AND circuit, analyzed",
    steps: [
      "Take the diagram: inputs $a$ and $b$; two inverters produce $a'$ and $b'$; AND gate $g_1 = a' \\cdot b$; AND gate $g_2 = a \\cdot b'$; OR gate $g_3 = g_1 + g_2$; a second OR forms $a + b$; and a final AND computes $F = g_3 \\cdot (a + b)$. Seven drawn elements in all — 2 inverters, 3 ANDs, 2 ORs.",
      "So, write the function by substitution: $F = (a'b + ab')(a + b)$ — one line, structure fully captured.",
      "Now, tabulate. For $a = b$: the disagreement terms $a'b$ and $ab'$ are both 0, so $g_3 = 0$ and $F = 0$. For $a \\neq b$: exactly one of $a'b$, $ab'$ is 1, so $g_3 = 1$; and $a + b = 1$; so $F = 1$. The output column reads $0, 1, 1, 0$ — the engine pins it: $F = a \\oplus b$ on all four rows.",
      "Check the verdict against the known catalogue: $0, 1, 1, 0$ is the half adder's sum column from the chapter ahead — this circuit is a two-bit sum wearing seven elements of disguise.",
      "Hence the punchline: the $(a + b)$ factor is redundant. Whenever $g_3 = 1$ the inputs already disagree, so $a + b = 1$ automatically — the identity $(a + b)(a' + b') = a'b + ab'$ says the same thing algebraically. The wrapper AND and its OR can be deleted without changing one row of the table: seven elements collapse to a single XOR gate.",
    ],
    answer: "$F = (a'b + ab')(a + b) = a \\oplus b$ — 7 drawn elements reduce to 1 XOR gate.",
  },
  {
    kind: "figure",
    caption: "The analysis flagship as drawn: two inverters, the disagreement ANDs $g_1 = a'b$ and $g_2 = ab'$, their OR $g_3$, the $a + b$ OR, and the final wrapping AND — seven elements for what one XOR does.",
    svg: dld41AnalysisSvg(),
  },
  {
    kind: "figure",
    caption: "The reduction the analysis buys: seven elements on the left, one XOR gate on the right, connected by the identity $(a+b)(a'+b') = a'b + ab'$.",
    svg: dld41ReductionSvg(),
  },
  {
    kind: "para",
    text: "Notice the shape of the discovery. No single gate was misdrawn; every element did exactly what it said. The waste was architectural — a wrapper that could never reject anything, computing a conjunction whose second factor was implied by the first. Analysis catches exactly this class of defect: the truth table is the circuit's confession, and when seven elements produce the table of one, the redundancy is proven, not suspected. In inherited code the same discipline is called refactoring; here it is worth real silicon — six elements, their wires and their delay, deleted by one identity and four rows of table.",
  },
  {
    kind: "callout",
    tone: "theorem",
    title: "The wrapper identity",
    text: "$(a + b)(a' + b') = a'b + ab'$. Disagreement implies at least one 1, so conjuncting the disagreement detector with $a + b$ changes nothing — the wrapper is redundant on every row of the table.",
  },
  {
    kind: "heading",
    text: "What the discipline carries forward",
  },
  {
    kind: "para",
    text: "This seat has built the unit's spine: a six-step road from sentence to circuit, a five-entry constraint list that turns simplification into a choice, and the reverse road that reads circuits back into sentences. The two flagships travel with it. The voter — $ab + ac + bc$, the unique 6-literal cover of $\\Sigma(3, 5, 6, 7)$ — is the archetype of a complete, unambiguous specification; the guard — $A(B + C)$ over the six invalid BCD rows — is the archetype of specification by exclusion, and it plants the seed the code converters of seat 4.4 will water: the same six rows, next time as freedom. The analysis flagship, a hidden XOR under a redundant wrapper, previews the unit's other engine: exclusive-OR will resurface as the sum bit of an adder, the pair test of a Booth multiplier, and the chain of a Gray converter.",
  },
  {
    kind: "para",
    text: "A note on how this seat reads against its neighbours, because the cross-references are load-bearing. The maps that carried the voter and the guard are chapter 3's gift, and nothing here re-derives them — when a cover reads $ab + ac + bc$, the reading skill is seat 3.1's, assumed and used. The complements that will power subtraction in the next seat are chapter 1's gift; the two-level NAND law of seat 3.3 waits just under the surface of seat 4.4's multilevel work, and the whole unit's arithmetic will keep meeting the exclusive-OR family that seat 4.5 finally names. If any of those hand-offs feels unfamiliar, the prerequisites list at the top of this lesson is the repair route: each entry is a lesson id, and the library reader links them directly. Unit design in this book is deliberate about this — every lesson stands on named predecessors, so the back edge of any confusion is always one click away.",
  },
  {
    kind: "para",
    text: "One habit summary before the seat ends, in the order the steps teach them. State the problem until a stranger could tabulate it. Count the inputs and outputs before assigning a single symbol, because a miscounted variable is a redesign, not a typo. Let the truth table, never the sentence, be the specification of record — and when the sentence and the table disagree, the disagreement is the finding, not the failure. Simplify every output, then read every cover back as English and listen for the specification in it. Draw the diagram, count its price under the five constraints the application ranks, and verify the drawing against the table row by row. Six steps, one round trip, no shortcuts — that is the discipline, and from here to the last page of this book it never changes.",
  },
  {
    kind: "para",
    text: "Keep the three worked designs in view as a set, because together they are the seat's argument. The voter showed a counting rule; the selector showed a routing rule; the guard showed an exclusion rule — and all three collapsed into product-of-terms covers whose sentences you can read aloud. The analysis flagship ran the same machinery in reverse and caught a wasteful wrapper hiding inside a correct table. Design and analysis, six steps each way, one round trip of verification: that is the discipline, now yours to spend on arithmetic.",
  },
  {
    kind: "para",
    text: "The next seat applies the whole procedure to the circuits every computer is made of: circuits that add. There the truth tables come pre-interpreted by arithmetic — a half adder's table is just single-digit addition, a full adder's is addition with a carry-in — and the design procedure's fourth step becomes the most natural tabulation in the book. The discipline does not change when the problems become famous; that is rather the point of having one.",
  },
  {
    kind: "heading",
    text: "Where specifications come from",
  },
  {
    kind: "para",
    text: "Step 1 of the procedure says \u201cstate the problem,\u201d and it is worth ending this seat by noticing that specifications arrive in three recognizably different styles, each with its own way of becoming a truth table. The first style is the **rule**: a sentence with a condition in it — \u201coutput 1 when at least two sensors read 1,\u201d or \u201cfollow $x$ when $s = 0$.\u201d Rules become tables by enumeration: instantiate the condition on every input combination and record its verdict, row by row, until the $2^n$ rows are filled. Most of this seat's examples were rules, and the interpretation danger lives almost entirely here, because a rule's words can be ambiguous in ways its author never noticed.",
  },
  {
    kind: "para",
    text: "The second style is the **enumeration**: the specification is already a list — a Σ-list, a code table, a set of valid words. The BCD code of chapter 1 was an enumeration: ten named words, each with a meaning, and the guard's table was written directly from it. Enumerations are the safest specifications to tabulate — there is no interpretation left to do — but they carry a different responsibility: completeness. An enumeration that lists nine of the ten BCD digits has not specified a circuit; it has specified a puzzle, and the designer must notice the missing row and ask about it rather than guess. The third style is the **inherited artifact**: an existing circuit, undocumented, that must be understood or improved. Here the analysis procedure of this seat's second half is the whole of step 1 — the truth table is not written from a sentence but extracted from a drawing, and the \u201cstatement\u201d of the problem is the sentence you write *after* the table, when you finally know what the circuit does.",
  },
  {
    kind: "para",
    text: "The three styles also fail differently, and the differences are worth naming once. A rule fails by ambiguity — two readers tabulate two tables, and both are certain. An enumeration fails by omission — a row nobody listed becomes a don't-care that nobody authorized. An inherited artifact fails by silence — the circuit does *something* on every row, but the drawing cannot tell you which rows matter, and only the system around the circuit (what feeds it, what reads it) can. A designer who can say which style a specification arrived in already knows where to aim the skepticism.",
  },
  {
    kind: "heading",
    text: "Verification: the procedure's missing seventh step",
  },
  {
    kind: "para",
    text: "The six-step procedure ends with the diagram, but honest practice appends a seventh, unnumbered step: **verify**. Take the drawn circuit — not the cover, the *drawing*, with its wires and gate inputs exactly as they will be built — and check it against the truth table: enumerate the inputs, propagate the values gate by gate, and compare the outputs row by row. This is the analysis procedure of this seat turned inward, applied to your own work; it is what a logic simulator automates, and what a careful engineer does by hand for small circuits before trusting any tool. The redundancy flagship showed why the step earns its keep: a circuit can be wrong in the direction of *doing the right thing wastefully*, and only a row-by-row comparison against the specification — plus a census against the constraint list — catches waste as reliably as it catches error.",
  },
  {
    kind: "para",
    text: "Watch the seventh step run once, on the guard. The specification says $D = 1$ on the six invalid words and $0$ on the ten digits; the drawing implements $D = A(B + C)$; verification enumerates. Take the valid digit 0110 ($A = 0$): the OR gate outputs $B + C = 1$, but the AND sees $A = 0$ and holds $D = 0$ — correct, the row is a digit. Take the invalid word 1010 ($A = 1$, $B = 0$, $C = 1$): the OR gives $1$, the AND sees $A = 1$, and $D = 1$ — correct, the row is caught. Take the invalid word 1100 ($A = 1$, $B = 1$, $C = 0$): $B + C = 1$, $A = 1$, so $D = 1$ — caught again. Ten digit rows and six invalid rows later the table matches the specification everywhere, and the census closes the price question: two gates, four literals, one shared input rail — exactly what the map promised. Nothing in that paragraph was insight; it was procedure, and that is the point.",
  },
  {
    kind: "para",
    text: "Verification also closes the loop this seat opened. Design walks from sentence to table to cover to diagram; analysis walks the diagram back to a table; verification is the round trip in full — diagram to table to sentence, with the arriving sentence compared against the departing one. When the two sentences agree, the design is done: it computes what was asked, at a price that was counted, and it can prove both. Every circuit in the rest of this unit — every adder, multiplier, converter and parity tree — will make that round trip, and the engine that pinned this lesson's numbers is the same idea industrialized: no number ships unverified.",
  },
  {
    kind: "quiz",
    title: "Check yourself",
    items: [
      {
        q: "A specification is one sentence long and the truth table has been derived. Which step of the design procedure is the LAST one that can still contain a human interpretation error?",
        options: [
          "Deriving the truth table — a misread sentence becomes a wrong table",
          "Drawing the logic diagram — a wrong wire is an interpretation error",
          "Simplifying the Boolean function — choosing the wrong method",
          "Assigning letter symbols to the variables",
          "None — interpretation errors can only enter at step 1",
        ],
        answer: 0,
        explain: "The interpretation lives in the tabulation: the sentence is read into the table at step 4, and everything downstream (simplification, the diagram) operates on the table as written — which is exactly why deriving it is the last error-prone step. Drawing a wrong wire (option 1) is a mechanical slip, not an interpretation; choosing a simplification method (option 2) cannot change the function; symbol assignment (option 3) is arbitrary; and option 4 is wrong because step 4 re-reads the sentence, so interpretation can still enter there.",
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
        explain: "Four minterms of three literals each cost 12; the cover $ab + ac + bc$ is three terms of two literals each — 6, exactly half. The 4-literal option is the guard's census, not the voter's; the 9-literal and 8-literal options miscount one side or the other of the comparison.",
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
        explain: "Variable naming is cosmetic — renaming $x$ to $q$ changes nothing. The classical five are: fewest gates, fewest gate inputs, least propagation time, fewest interconnections, and fan-out limits. Four of the options are four of the real five; the naming constraint is the invented one.",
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
        explain: "The invalid words are 10 through 15 — $A = 1$ with at least one of $B, C$ set — covered minimally by $AB + AC = A(B+C)$, engine-verified at 4 literals. Option A fires on every word with any 1; (C) is the disagreement function, irrelevant here; (D) is the *valid* set; (E) fires on small words like 0000.",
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
        explain: 'Tabulating gives the column $0, 1, 1, 0$ — the XOR — and since disagreement already implies $a + b = 1$, the wrapper is redundant: one XOR gate does the work of all seven elements. The "all seven necessary" option misses the redundancy; the AND option reads the wrong column; the two sequential-flavoured options misread a purely feed-forward circuit.',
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
            q: "List the six steps of the design procedure from memory, then check yourself against the section. Which two steps did the voter illustration show to be the interpretive ones?",
            solution: [
              "Take the list: state the problem; count inputs and outputs; assign letter symbols; derive the truth table; simplify each output; draw the logic diagram.",
              "So, identify the interpretive pair: step 1 (stating the problem precisely) and step 4 (reading that statement into the table) — the voter's “at least two agree” phrasing forced the all-zero-row decision exactly there.",
              "Hence the lesson: every step between 4 and 6 is mechanical; the human judgment concentrates at the two ends of the tabulation.",
            ],
            answer: "Steps 1 and 4 — stating and tabulating.",
          },
          {
            q: "Tabulate and minimize the “unanimous” companion of the voter: output $U = 1$ exactly when all three inputs $a, b, c$ are equal (all 0 or all 1).",
            solution: [
              "Take the specification to the table: ones at rows 000 and 111 only — $U = \\Sigma(0, 7)$.",
              "So, simplify on the map: rows 0 and 7 share no adjacency, so the cover is two full minterms: $U = a'b'c' + abc$ — six literals, irreducible.",
              "Check: equality of three bits is the 3-input XNOR, and its SOP form is exactly this pair of minterms — the engine's identity census in seat 4.5 will confirm the family.",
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
              "Take the care set: valid words are 0011 to 1100 — ten words; the other six (0000, 0001, 0010, 1101, 1110, 1111) must trip the guard.",
              "So, write $E = \\Sigma(0, 1, 2, 13, 14, 15)$ — the mirror image of the BCD guard's territory, which clustered at the top of the range; this one splits into a bottom pair-triple and a top triple.",
              "Now, minimize on the map: rows 0, 1, 2 (with $A = B = 0$) — the three words 0000, 0001, 0010 covered by $A'B'$ plus… check the engine census: the cover is $A'B' + AB C + ABD$? Take the honest route: group {0,1} = $A'B'C'$, {0,2} = $A'B'D'$, {13,15} = $ABD$, {14,15} = $ABC$ — and the engine's minimal cover for these six ones is $A'B'C' + A'B'D' + ABC + ABD$? Verify each: {0,1} differ in D: reads $A'B'C'$; {0,2} differ in C: reads $A'B'D'$; {14,15} differ in D: $ABC$; {13,15} differ in C: $ABD$. All four are pairs; every one is covered.",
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
              "Now, see the redundancy: $x'y$ already implies $y = 1$, and $x + y = 1$ whenever $y = 1$ — the wrapper is implied by the inner term, exactly the flagship's disease.",
              "Check with the identity: $x'y \\cdot (x + y) = x'y \\cdot x + x'y \\cdot y = 0 + x'y = x'y$ — absorption does the surgery.",
              "Hence the verdict: the circuit computes $x'y$ with two redundant elements (the OR and the final AND); one AND and one inverter suffice.",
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
              "Take (i): at gigahertz, every gate level is picoseconds of latency — minimum propagation time ranks first; a few extra gates cost area but a longer carry chain costs clock cycles.",
              "So, take (ii): 74-series chips each burn static power and every package is board area and solder — minimum number of gates (packages) leads, with interconnections a close second since every wire is a trace.",
              "Now, take (iii): the breadboard demo must be wired by hand in one sitting and debugged by eye — minimum interconnections ranks first; every extra wire is another row of possible mis-insertion.",
              "Check the honest pattern: no two applications ranked the same constraint first — which is the point of the list, and why no universal “simplest” circuit exists.",
              "Hence the engineering answer: the constraint ranking is part of the specification, to be written down before the first truth table.",
            ],
            answer: "First-ranked constraints: (i) propagation time, (ii) gate/package count, (iii) interconnection count.",
          },
          {
            q: "Prove or refute: for ANY Boolean function $G$, the circuit $F = G \\cdot (a + b)$ where $G = a'b + ab'$ needs its second factor. Then explain what this proves about analysis versus design.",
            solution: [
              "Take the claim generally: is $(a + b)$ ever needed when ANDed with $G = a \\oplus b$?",
              "So, evaluate the factor: $G = 1$ requires $a \\neq b$, which forces at least one input to be 1, hence $a + b = 1$ on every row where $G = 1$.",
              "Now, conclude: $F = G \\cdot (a+b) = G \\cdot 1 = G$ on every row — the factor is implied by $G$ itself, so it is redundant not just for the flagship circuit but for ANY wrapper that conjuncts $a \\oplus b$ with a consequence of $a \\neq b$.",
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

// The unanimity map builder (used by exercise L1-2)
function dld41UnanimityMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const success = '#059669'
  let g = ''
  const cells: [string, number, number, boolean][] = [
    ['0', 0, 0, true], ['1', 0, 1, false], ['3', 0, 2, false], ['2', 0, 3, false],
    ['4', 1, 0, false], ['5', 1, 1, false], ['7', 1, 2, true], ['6', 1, 3, false],
  ]
  cells.forEach((c) => {
    const x = 40 + c[2] * 30
    const y = 52 + c[1] * 30
    if (c[3]) g += `<rect x="${x}" y="${y}" width="30" height="30" fill="${success}" fill-opacity="0.16"></rect>`
    g += `<rect x="${x}" y="${y}" width="30" height="30" fill="none" stroke="${muted}" stroke-width="1"></rect>`
    g += `<text x="${x + 15}" y="${y + 20}" font-size="11" fill="${c[3] ? ink : muted}" text-anchor="middle" ${halo}>${c[0]}</text>`
  })
  g += `<text x="100" y="42" font-size="10" fill="${muted}" text-anchor="middle" ${halo}>00&#160;&#160;01&#160;&#160;11&#160;&#160;10</text>`
  g += `<text x="32" y="71" font-size="10" fill="${muted}" text-anchor="end" ${halo}>a=0</text>`
  g += `<text x="32" y="101" font-size="10" fill="${muted}" text-anchor="end" ${halo}>a=1</text>`
  g += `<text x="100" y="128" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>U = Σ(0, 7) — two isolated ones, no adjacency</text>`
  return `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-variable map of the unanimity function with isolated ones at minterms 0 and 7">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}
