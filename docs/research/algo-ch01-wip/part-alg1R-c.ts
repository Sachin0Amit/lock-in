import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.R ‘Unit 1 Completion Review’  */
/*  part C — the drill-ladder, doorstep-strip and clash-graph SVG       */
/*  builders (DLD slate palette) + the last third of the lesson: the   */
/*  self-test ladder, the drill week, the doorstep, the terms census,  */
/*  the quiz (key 1, 3, 0, 1, 4) and the exercises with their          */
/*  solution figures.                                                  */
/* ------------------------------------------------------------------ */

/* Solution figure — the drill-week ladder: two rails, three rungs
   (L1 at the bottom, L2 in the middle, L3 at the top), one card per
   rung naming what the rung drills, and the climbing arrow. */
function alg1RDrillLadderSvg(): string {
  const rungs = [
    { y: 340, tag: 'L1', gloss: 'recall', t: 'L1 · recall the censuses — days 1 and 2', l1: 'the five properties · the CT four · the objects shelf', l2: 'the definition roles — problem, instance, correctness' },
    { y: 236, tag: 'L2', gloss: 'combine', t: 'L2 · combine two seats — days 3 and 4', l1: 'the invariant three steps · the 30031 wording', l2: 'the trace-table row · the conventions census' },
    { y: 132, tag: 'L3', gloss: 'own', t: 'L3 · own the trades — day 5', l1: 'the honest trades · the clash-graph triangles', l2: 'the doorstep pricing — the counts handed to ch. 2' },
  ]
  let art = ''
  for (const r of rungs) {
    art += `<line x1="150" y1="${r.y}" x2="230" y2="${r.y}" stroke="#94a3b8" stroke-width="2"/>`
    art += `<rect x="168" y="${r.y - 10}" width="44" height="20" rx="10" fill="#2563eb"/>`
    art += `<text x="190" y="${r.y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.tag}</text>`
    art += `<text x="136" y="${r.y + 4}" text-anchor="end" font-size="12" fill="#64748b">${r.gloss}</text>`
    art += `<rect x="270" y="${r.y - 42}" width="640" height="84" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="286" y="${r.y - 18}" font-size="13" font-weight="700" fill="#1e293b">${r.t}</text>`
    art += `<text x="286" y="${r.y + 2}" font-size="12" fill="#64748b">${r.l1}</text>`
    art += `<text x="286" y="${r.y + 22}" font-size="12" fill="#64748b">${r.l2}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 440" role="img" aria-label="The drill-week ladder: two rails and three rungs — the L1 recall rung at the bottom, the L2 combination rung in the middle, the L3 ownership rung at the top — with one card per rung naming what it drills and a green arrow marking the week’s climb.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The drill-week ladder — one rung a day, the census stays warm</text>
    <line x1="150" y1="64" x2="150" y2="396" stroke="#334155" stroke-width="2"/>
    <line x1="230" y1="64" x2="230" y2="396" stroke="#334155" stroke-width="2"/>
    ${art}
    <line x1="100" y1="400" x2="100" y2="86" stroke="#059669" stroke-width="1.8"/>
    <path d="M 95 92 L 100 80 L 105 92 Z" fill="#059669"/>
    <text x="470" y="426" text-anchor="middle" font-size="12" fill="#64748b">the week climbs rung by rung — recall first, combination next, ownership last</text>
  </g>
</svg>`
}

/* Solution figure — the doorstep strip: the unit’s priced counts on
   the left, each with an amber arrow into what chapter 2 grows it
   into on the right. */
function alg1RDoorstepStripSvg(): string {
  const pairs = [
    { y: 130, left: '16 looks vs 5 — the shelf hunt', right: 'n vs lg n — binary search, ch. 3' },
    { y: 184, left: '12 comparisons, 10 shifts — the sort walk', right: 'Θ(n²) — the full sorting census, ch. 4' },
    { y: 238, left: 'two laptops: 0.1 s vs 1.30 ms at n = 10,000', right: 'the RAM model — every step priced alike' },
    { y: 292, left: '1,000 s vs 190 ms at n = 1,000,000', right: 'Big-Oh — the method beats the machine' },
  ]
  let rows = ''
  for (const p of pairs) {
    rows += `<text x="36" y="${p.y}" font-size="12" fill="#1e293b">${p.left}</text>`
    rows += `<text x="516" y="${p.y}" font-size="12" fill="#334155">${p.right}</text>`
    rows += `<line x1="446" y1="${p.y - 4}" x2="490" y2="${p.y - 4}" stroke="#d97706" stroke-width="1.8"/>`
    rows += `<path d="M 488 ${p.y - 9} L 498 ${p.y - 4} L 488 ${p.y + 1} Z" fill="#d97706"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 410" role="img" aria-label="The doorstep strip: the unit’s priced counts on the left — 16 versus 5 looks, the 12-comparison 10-shift walk, the two-laptop pricing at ten thousand and at one million — each growing, by a drawn arrow, into what chapter 2 makes of it: binary search, the sorting census, the RAM model and Big-Oh.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The doorstep — the priced counts of unit 1 grow into the calculus of chapter 2</text>
    <rect x="20" y="52" width="420" height="316" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>
    <rect x="500" y="52" width="420" height="316" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
    <rect x="120" y="64" width="220" height="22" rx="11" fill="#2563eb"/>
    <text x="230" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">PRICED IN UNIT 1</text>
    <rect x="600" y="64" width="220" height="22" rx="11" fill="#7c3aed"/>
    <text x="710" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">GROWN IN CHAPTER 2</text>
    ${rows}
    <text x="470" y="392" text-anchor="middle" font-size="12" fill="#64748b">chapter 2, titled Analysis — the RAM model, Big-Oh and the growth census</text>
  </g>
</svg>`
}

/* Solution figure — the exam clash graph: four subject vertices, the
   five edges built from the five enrolments, and the two tinted
   triangles that force three exam slots. */
function alg1RClashTrianglesSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The exam clash graph: four subject vertices — Biology, Chemistry, Maths and Physics — joined by five edges built from five enrolments, with two lightly tinted triangles, Biology-Chemistry-Maths and Biology-Chemistry-Physics; a triangle cannot be 2-coloured, so three exam slots are forced.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The clash graph — four subjects, five edges, two triangles</text>
    <polygon points="236.28,222.74 407.8,200.4 542.85,122.77" fill="#2563eb" opacity="0.12"/>
    <polygon points="236.28,237.26 407.8,259.6 542.85,337.23" fill="#7c3aed" opacity="0.12"/>
    <line x1="237" y1="230" x2="393" y2="230" stroke="#334155" stroke-width="1.5"/>
    <line x1="235.19" y1="218.59" x2="541.46" y2="119.26" stroke="#334155" stroke-width="1.5"/>
    <line x1="235.19" y1="241.41" x2="541.46" y2="340.74" stroke="#334155" stroke-width="1.5"/>
    <line x1="458.09" y1="205.92" x2="547.22" y2="129.52" stroke="#334155" stroke-width="1.5"/>
    <line x1="458.09" y1="254.08" x2="547.22" y2="330.48" stroke="#334155" stroke-width="1.5"/>
    <circle cx="200" cy="230" r="37" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="200" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Biology</text>
    <circle cx="430" cy="230" r="37" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="430" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Chemistry</text>
    <circle cx="570" cy="110" r="30" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="570" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Maths</text>
    <circle cx="570" cy="350" r="30" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="570" y="355" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Physics</text>
    <rect x="660" y="70" width="260" height="290" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <text x="676" y="100" font-size="13" font-weight="700" fill="#1e293b">five students, five edges</text>
    <text x="676" y="126" font-size="12" fill="#64748b">Biology carries the largest</text>
    <text x="676" y="142" font-size="12" fill="#64748b">adjacency: Chem, Maths, Physics</text>
    <text x="676" y="174" font-size="12" font-weight="700" fill="#2563eb">triangle 1 — Bio · Chem · Maths</text>
    <text x="676" y="196" font-size="12" font-weight="700" fill="#7c3aed">triangle 2 — Bio · Chem · Physics</text>
    <text x="676" y="228" font-size="12" fill="#1e293b">a triangle cannot be 2-coloured</text>
    <text x="676" y="250" font-size="12" font-weight="700" fill="#d97706">so three exam slots are forced</text>
    <text x="676" y="282" font-size="12" fill="#64748b">bipartite proofs: ch. 6 and the</text>
    <text x="676" y="298" font-size="12" fill="#64748b">Data Structures book, named only</text>
    <text x="310" y="392" text-anchor="middle" font-size="12" fill="#64748b">an edge joins two subjects sharing a student — five enrolments build five edges</text>
  </g>
</svg>`
}

export const blocks1Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The self-test ladder',
  },
  {
    kind: 'para',
    text: 'A review that ends in prose has not ended; it has only stopped. The unit closes instead with a ladder — twelve worked questions in three sets, each set a rung, each rung a day of the drill week. The L1 rung drills recall: the censuses exactly as the syllabi ask them. The L2 rung drills combination: two seats answering one question, which is how real problems arrive. The L3 rung drills ownership: the trades, the triangles and the doorstep, where you must argue rather than remember. Work every question with its solution covered — the chain is the answer, and the number is only its last line.',
  },
  {
    kind: 'heading',
    text: 'The drill week and the doorstep to chapter 2',
  },
  {
    kind: 'para',
    text: 'A closing unit owes you a filing instruction: what to keep cold and what to let cool. Keep cold: the five properties in standing order; the three-step invariant discipline; the CT four; the eight objects with their recursive bases; the pseudocode conventions and the six flowchart symbols; the trace-table census; the honest wording of the 30031 lesson. Let cool: the costumes — which film ran which hours, which stop sat where on the grid — because a detail you can re-derive in one step is a costume, not a load-bearing wall. The witnesses were chosen small so you can rebuild any of them on paper in a minute; the disciplines are not re-derivable, and they are what the next chapter — and every examination — actually prices.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks, one week',
    text: 'Spend the drill week the way the ladder orders it. Days 1 and 2 on the L1 rung, writing the censuses out cold — five properties, CT four, objects shelf, flowchart symbols. Days 3 and 4 on L2, pairing seats: an invariant walk with its trace, a wording with its engine check. Day 5 on L3, arguing the trades aloud and pricing the doorstep. GATE CSE, UGC NET, Cambridge 9618 and the IB draw from these censuses as direct-answer marks, and one honest week covers every repeat mark.',
  },
  {
    kind: 'para',
    text: 'And then the doorstep. Chapter 2 is titled Analysis, and it takes exactly what this unit priced by hand and makes it a calculus. The RAM model prices every basic step alike, as this unit’s two laptops did at 10⁹ and 10⁸ steps per second. Big-Oh names growth classes, so the quadratic method’s trillion-step bill at n = 1,000,000 and the $n \\lg n$ method’s 19,000,000 steps stop being anecdotes and become $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$ — the two-laptop table becomes a theorem. The growth census will explain why halving the shelf cost the linear hunt half its work but the halving hunt only one look, and why the method beats the machine by four orders of magnitude. Every count priced here is a deposit.',
  },
  {
    kind: 'para',
    text: 'Beyond chapter 2 the deposits keep earning. Chapter 3 returns the halving pattern under its proper name, binary search; chapter 4 runs the full sorting census, for which this unit’s insertion walk was the warm-up; chapter 8 proves the earliest-end rule with the exchange argument the festival previewed; the Data Structures book owns the structures this chapter rode; and the theory of computation owns the limits. The unit’s one-sentence ledger, for the road: an algorithm is a finite, definite, effective procedure, correct on every instance if it is correct at all, expressible in English or pseudocode or a flowchart, auditable by a trace table, provable by an invariant, and worth studying because time and memory are bounded — which is why the idea, and not the machine, is the technology.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'algorithm', def: 'A well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps transforming the input into the output, specified precisely in English, a program or hardware.' },
      { term: 'computational problem', def: 'A statement, in general terms, of the desired input/output relationship.' },
      { term: 'instance', def: 'One particular input, satisfying the problem’s constraints, for which a solution is to be computed.' },
      { term: 'correct algorithm', def: 'One that halts with the correct output for every input instance.' },
      { term: 'the five tollgates', def: 'Finiteness, definiteness, input, output, effectiveness — Knuth’s census, asked in that standing order.' },
      { term: 'loop invariant', def: 'A property that holds at the start of each iteration of a loop; proved by initialization, maintenance and termination.' },
      { term: 'induction', def: 'Basis case plus inductive step; the invariant walk is induction on the iteration count, and recursion is induction turned inward.' },
      { term: 'contradiction', def: 'Assume the hypothesis false, derive consequences, exhibit one that is demonstrably false — Euclid’s instrument for the unboundedness of the primes.' },
      { term: 'counterexample', def: 'A small, decisive instance that breaks a pretender algorithm — the 46-versus-58 courier map is the unit’s standing witness.' },
      { term: 'the four CT approaches', def: 'Decomposition, pattern recognition, abstraction, algorithm design — the last the destination of the other three.' },
      { term: 'combinatorial objects', def: 'The modeller’s shelf: permutations, subsets, trees, graphs, points, polygons, strings, sets.' },
      { term: 'the earliest-end rule', def: 'Book the interval that ends earliest, discard what it clashes with, repeat — the discipline that picked 4 of 8 films.' },
      { term: 'pseudocode', def: 'The book’s working language: indentation for blocks, for headers inclusive of the bound, pass-by-value parameters, short-circuit AND and OR.' },
      { term: 'flowchart', def: 'Six symbols: terminal (rounded rectangle), process (rectangle), input/output (parallelogram), decision (diamond), flow lines, connector (small circle).' },
      { term: 'trace table', def: 'The hand audit: identifiers in the header, one row per iteration, the columns carrying the variable values after the step.' },
      { term: 'efficiency as a technology', def: 'Computing time and memory are bounded resources, so the choice of method matters as much as the choice of machine.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the unit’s definition census, what separates a computational problem from an instance of that problem?',
        options: [
          'A problem is one particular input; an instance is the general statement of the wish.',
          'The problem states the desired input/output relationship in general terms, and an instance is one particular input satisfying the problem’s constraints.',
          'A problem is a procedure that halts; an instance is a procedure that fails to halt.',
          'A problem is the output; an instance is the input.',
          'Problems live in hardware; instances live in programs.',
        ],
        answer: 1,
        explain:
          'Option B is the census: the problem states the desired input/output relationship in general terms, while an instance is one particular input satisfying the problem’s constraints — the 16-title shelf with one slip is an instance of the shelf-hunt problem. A swaps the two roles exactly. C confuses the problem/instance census with the correctness census, which is about halting with the right output, not about classifying wishes. D flattens the relationship: a problem relates inputs to outputs in general, and an instance is a whole filled-in input, not merely the input side. E invents a medium distinction the definition never makes — an algorithm may be specified in English, as a program, or as a hardware design.',
      },
      {
        q: 'For the six primes [2, 3, 5, 7, 11, 13], the engine builds N = 30,030 and examines N + 1 = 30,031. What conclusion does Euclid’s argument actually license?',
        options: [
          '30,031 must itself be prime, since none of the six listed primes divides it.',
          'Every prime factor of 30,031 lies among the six listed primes.',
          'The argument fails here, because a composite N + 1 breaks Euclid’s proof.',
          '30,031 has a prime factor outside the list — here 59 × 509 — and that is all the argument needs.',
          '30,031 is divisible by 2, since N is even.',
        ],
        answer: 3,
        explain:
          'Every remainder of 30,031 against the listed primes is 1, so none of the six divides it; since 30,031 is greater than 1 it must have some prime factor, and none can be on the list — option D, with the engine’s factorisation 30,031 = 59 × 509 confirming the composite case. A overstates the licence: N + 1 need not be prime, and here it is exactly 59 × 509. B contradicts the remainders — if all prime factors were listed, some listed prime would divide 30,031, and none does. C inverts the lesson: the composite case is precisely why the careful wording exists, not a failure of the proof. E is arithmetic nonsense — 30,030 is even, so 30,031 is odd, and 2 leaves remainder 1 like every other listed prime.',
      },
      {
        q: 'The roster of 40 students was stripped to a list of (name, total-of-five) pairs — subject names, roll numbers and seating thrown away. Which of the four computational-thinking approaches is that?',
        options: [
          'Abstraction.',
          'Decomposition.',
          'Pattern recognition.',
          'Algorithm design.',
          'Debugging.',
        ],
        answer: 0,
        explain:
          'Abstraction is the stripping approach — remove detail until only what the question needs remains, and the (name, total) pairs are exactly that residue, so option A. B is the splitting approach: the story decomposed into four subproblems — read one student’s five marks, total them, keep a running best, compare and update. C is the similarity approach: the per-student repetition of the first three subproblems is the pattern. D is the destination — the ordered steps the other three prepare — not the discarding act. E is not one of the census’s four approaches at all.',
      },
      {
        q: 'Five students each study two of Biology, Chemistry, Maths and Physics; the clash graph carries five edges and two triangles. What scheduling verdict follows?',
        options: [
          'Two exam slots suffice, since the graph has only four vertices.',
          'The graph is not 2-colourable — a triangle demands three colours — so three exam slots are forced.',
          'One slot suffices, since no student takes all four subjects.',
          'The graph is a tree, so the number of slots equals the number of vertices.',
          'The number of slots equals the number of edges: five.',
        ],
        answer: 1,
        explain:
          'The two triangles — Biology–Chemistry–Maths and Biology–Chemistry–Physics — are odd cycles, and no odd cycle can be 2-coloured; a triangle demands three colours, so two slots can never separate every clashing pair, and three slots are forced, with three colours also sufficing here — option B. A counts vertices, but slots are colours, and the triangles live inside those four vertices. C fails because a student with only two subjects still forces those two apart, and the two triangles chain the four subjects together. D is doubly wrong: the graph has five edges on four vertices, and a tree can never contain a triangle — the two triangles are cycles. E confuses edges with colours: the five edges force the clashes, but the slot count is a colouring question, and here it is three.',
      },
      {
        q: 'The trace table audits the maximum hunt over the readings [23, 71, 45, 9, 88, 56, 34]. Where does it close?',
        options: [
          'best = 71, at position 2.',
          'best = 45, at position 3.',
          'best = 56, at position 6.',
          'best = 34, at position 7.',
          'best = 88, at position 5.',
        ],
        answer: 4,
        explain:
          'The running best starts at 23, rises to 71 in the row (2, 71, 23, True), and rises again to 88 in the row (5, 88, 71, True) — the last True in the table — so it closes with best = 88 at position 5, option E. A is the interim best after the second reading: 88 later beats it. B fails on the row itself: 45 is less than 71, the update flag is False, and the best stays at 71. C and D read the readings but not the running best: 56 and 34 are each less than the standing 88, so both rows update False and the best never moves after position 5.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the unit’s working definition of an algorithm, then name and distinguish the three roles the definition quietly contains — using the shelf hunt as the running example.',
            solution: [
              'Take the census definition: an algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output.',
              'So, the first role: a computational problem states the desired input/output relationship in general terms — given a sorted shelf and a wanted call number, report the position or the honest absence.',
              'Now, the second: an instance is one particular input satisfying the constraints — the shelf of 16 sorted titles with one torn slip, exactly as one six-key array is an instance of the sorting problem.',
              'Check the third: correctness is quantified over every instance — the hunt is correct only if, for every sorted shelf and slip, it halts with the right position or the honest absence.',
              'Hence the three roles ride one sentence: the problem is the wish, the instance is the filled-in wish, and the algorithm is the worker, correct on every wish filled in.',
            ],
            answer:
              'Problem = the general wish; instance = one particular input; correct = halts with the right output on every instance.',
          },
          {
            q: 'Price each of the five properties on the halving shelf hunt — one line per tollgate — and name the condition the correctness claim must carry.',
            solution: [
              'Take the hunt as pinned: open the middle of the live range, compare once, discard the half that cannot hold the wanted call number.',
              'So, finiteness: the live range halves every look — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — so at most 5 looks and the hunt halts; definiteness: every step is an assignment, a comparison or a return, each precise.',
              'Now, input: the wanted call number and the 16 sorted titles; output: the position, or the honest report NOT-ON-SHELF; effectiveness: comparing two call numbers and moving along a shelf are basic acts, performable exactly and in finite time.',
              'Check the condition: every discard is honest only because the shelf is sorted, so the claim must read “correct for every SORTED shelf instance”.',
              'Hence all five tollgates clear, and the precondition rides inside the claim — the discipline the unit stamped in its warn.',
            ],
            answer:
              'All five clear: finiteness by the halving ladder (at most 5 looks), definiteness by exact steps, input the slip and shelf, output position or absence, effectiveness by basic acts — the claim carries the sortedness condition.',
          },
          {
            q: 'Name the four approaches of the computational-thinking census, say which of them the roster’s throwaway list exemplifies, and give the topper witness’s final numbers.',
            solution: [
              'Take the census: decomposition breaks the problem into smaller subproblems, pattern recognition spots similarities among them and with solved problems, abstraction strips detail to keep only what matters, and algorithm design assembles the ordered steps that solve it — the destination of the other three.',
              'So, the throwaway list is abstraction: subject names, roll numbers and seating stripped, keeping only (name, total) pairs.',
              'Now, the topper witness: 40 students each scored in five subjects decompose into four subproblems — read one student’s five marks, total them, keep a running best, compare and update — the first three repeating per student as the pattern.',
              'Check the close on the roster: Meera 438, Arjun 433, Sara 439 — the running best ends at Sara.',
              'Hence the four approaches end at one answer: the topper is Sara, 439 out of 500.',
            ],
            answer:
              'Decomposition, pattern recognition, abstraction, algorithm design; the throwaway list is abstraction; the topper is Sara with 439 out of 500.',
          },
          {
            q: 'The modeller’s shelf holds eight combinatorial objects. Name the census, then match three unit stories to their objects — the film festival, the exam clashes, the courier’s day — with a reason each.',
            solution: [
              'Take the shelf as pinned: permutations, subsets, trees, graphs, points, polygons, strings and sets — and choosing the object is the modelling decision.',
              'So, the films: 8 films with (start, end) hours model as intervals on a line — each a positioned span of time.',
              'Now, the clashes: 5 students each enrolled in two of four subjects model as a graph — vertices are subjects, an edge joins two sharing a student, five edges in all.',
              'Check the courier: 6 stops from a fixed depot model as a permutation question — 120 orderings, brute-forceable, but already 254,251,200 at 50 stops.',
              'Hence three stories, three objects — and the roster was a list of (name, total) pairs: the objects shelf is the first decision, never the last.',
            ],
            answer:
              'The census: permutations, subsets, trees, graphs, points, polygons, strings, sets; films → intervals, clashes → a graph (4 vertices, 5 edges), courier → a permutation (120 orderings).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Sorting is the book’s running example. State its formal shape, name the unit’s witness instance, say why sorting was chosen, and give the two counted totals.',
            solution: [
              'Take the formal statement: input a sequence of numbers; output a permutation of the input in nondecreasing order.',
              'So, the unit’s witness instance is [47, 33, 91, 28, 55, 12], walked key by key by insertion sort under the invariant discipline.',
              'Now, the honesty: so many programs use sorting as an intermediate step that the book keeps returning to it — but our own arrays walk every example, and the full census is chapter 4’s ground, previewed only.',
              'Check the count: 12 comparisons and 10 element shifts across the walk, which closes at [12, 28, 33, 47, 55, 91].',
              'Hence problem and instance shake hands: the wish is the nondecreasing permutation, the filled-in wish is our six keys, and one algorithm pays it off at a counted price.',
            ],
            answer:
              'Input a sequence, output a nondecreasing permutation; the witness is [47, 33, 91, 28, 55, 12]; the walk costs 12 comparisons and 10 shifts, closing at [12, 28, 33, 47, 55, 91].',
          },
          {
            q: 'State the insertion-sort loop invariant and prove it with the three-step discipline — then reconcile the two counts: why 12 comparisons but only 10 shifts on the unit’s array?',
            solution: [
              'Take the invariant: at the start of each iteration of the for loop, the subarray A[1..j−1] consists of the elements originally in A[1..j−1] but in sorted order.',
              'So, initialization: the one-element subarray is trivially sorted; maintenance: each iteration sorts the new key in, preserving the invariant; termination: the loop ends at j = n+1, so the sorted subarray is the entire array — invariant plus termination yields correctness.',
              'Now, the counts: each while-iteration costs one comparison AND one shift together; an insertion that stops interior ends on one failing comparison; one that falls off the left edge costs neither.',
              'Check the arithmetic: the keys 91 and 55 stop interior — each one failing comparison beyond its compare-and-shift iterations — while 33, 28 and 12 fall off the left edge; hence 12 comparisons = 10 shifts + 2 failing stops.',
              'Hence the census reconciles on a walk that closes at [12, 28, 33, 47, 55, 91].',
            ],
            answer:
              'Invariant: A[1..j−1] sorted, initially true, maintained per iteration, terminating at j = n+1; 12 = 10 + 2, the two failing interior stops being the keys 91 and 55.',
          },
          {
            q: 'Write the trace table for the maximum hunt over [23, 71, 45, 9, 88, 56, 34] — identifiers in the header, one row per iteration — read off the close and name every column’s data type.',
            solution: [
              'Take the census: identifiers in the header — i, reading, currentMax, update — one row per iteration, the columns carrying the values after the step.',
              'So, the rows run: (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — six traced iterations.',
              'Now, read the updates: only 71 and 88 raise the running best — from 23 to 71, then from 71 to 88 at i = 5.',
              'Check the close: the last update sits in the row (5, 88, 71, True), so the table closes with best = 88 at position 5.',
              'Hence the types ride along — reading, best and i as INTEGER, the update flag as BOOLEAN — and the audit is the evidence the invariant proof marshals.',
            ],
            answer:
              'Six iterations; updates only at 71 and 88; the close is best = 88 at position 5; the columns are INTEGER, INTEGER, INTEGER, BOOLEAN.',
          },
          {
            q: 'Audit these four expression claims against the house census: (i) the loop header “for j = 2 to A.length” skips the final index; (ii) in the 9618 census, assignment is written with the equals sign; (iii) a decision diamond has two flows in and one out; (iv) AND and OR short-circuit. Mark each TRUE or FALSE and correct the false ones.',
            solution: [
              'Take claim (i): FALSE — the for header iterates inclusive of the bound, so j runs through A.length itself, with downto named as the reverse header.',
              'So, claim (ii): FALSE in the 9618 census — assignment takes the left arrow or :=, never the equals sign of comparison.',
              'Now, claim (iii): FALSE — the decision diamond has ONE flow in and TWO out, with the question written inside it.',
              'Check claim (iv): TRUE — AND and OR short-circuit, the second operand unevaluated when the first settles the answer.',
              'Hence the audit closes three FALSE and one TRUE, and the corrections are exactly the census lines every mark scheme expects.',
            ],
            answer:
              '(i) FALSE — inclusive of the bound; (ii) FALSE — := or the left arrow; (iii) FALSE — one flow in, two out; (iv) TRUE — short-circuiting.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'State Euclid’s argument by contradiction that the primes are unbounded, run it on the six primes [2, 3, 5, 7, 11, 13], give the exact wording of the licensed conclusion, and say what the engine’s factorisation adds.',
            solution: [
              'Take the argument’s shape: assume the hypothesis false — finitely many primes p1 through pm — build N as their product, and examine N + 1.',
              'So, run it: N = 2 × 3 × 5 × 7 × 11 × 13 = 30,030, and N + 1 = 30,031 leaves remainder 1 against every listed prime, so none of the six divides it.',
              'Now, the licensed conclusion: N + 1 is either prime itself or has a prime factor OUTSIDE the list — never the stronger claim.',
              'Check the engine’s addition: 30,031 = 59 × 509, composite, both factors outside the list — the composite case is real, and only the careful wording survives it.',
              'Hence the contradiction closes: the assumption that the list held every prime cannot stand — the primes are unbounded, and the wording is the lesson.',
            ],
            answer:
              'N = 30,030, N + 1 = 30,031; the licensed conclusion is “a prime factor not on the list”; the engine adds 30,031 = 59 × 509 — composite.',
          },
          {
            q: 'Five students each enrol in two of Biology, Chemistry, Maths and Physics. Build the clash graph, find its triangles, and decide whether two exam slots can ever suffice — drawing the decisive structure.',
            solution: [
              'Take the modelling step: vertices are the four subjects, an edge joins two sharing a student — five edges: Biology–Chemistry, Biology–Maths, Biology–Physics, Chemistry–Maths, Chemistry–Physics.',
              'So, read the adjacencies: Biology carries the largest — Chemistry, Maths and Physics — so every pair except Maths–Physics clashes.',
              'Now, find the triangles: Biology, Chemistry and Maths pairwise clash, and Biology, Chemistry and Physics pairwise clash — two triangles, drawn below.',
              'Check the colouring question: a triangle is an odd cycle, and an odd cycle cannot be 2-coloured — so the graph is not 2-colourable, and two slots never suffice.',
              'Hence three exam slots are forced — a triangle demands three colours, and three suffice here; the bipartite machinery belongs to chapter 6 and the Data Structures book, named only.',
            ],
            answer:
              'Five edges, two triangles — Biology–Chemistry–Maths and Biology–Chemistry–Physics; not 2-colourable, so three exam slots are forced.',
            figures: [
              {
                caption:
                  'The clash graph for the five enrolments: four subject vertices, five edges, and the two tinted triangles that force three exam slots.',
                svg: alg1RClashTrianglesSvg(),
              },
            ],
          },
          {
            q: 'Design your drill week for this unit: assign the three ladder rungs to days, name what each rung drills, and justify the order with the map’s edges.',
            solution: [
              'Take the ladder as drawn: L1 drills recall, L2 combines two seats per question, L3 owns the trades and the doorstep — one rung at a time, lowest first.',
              'So, days 1 and 2 ride L1: write the censuses cold — the five properties, the CT four, the objects shelf — recall is the cheapest rung, and every higher rung stands on it.',
              'Now, days 3 and 4 ride L2: pair the invariant three steps with the 12-and-10 census, the 30031 wording with its engine check, the trace row with the update flag — combination walks the map’s edges.',
              'Check day 5 on L3: argue the four trades aloud, find the clash-graph triangles, price the doorstep — ownership runs the return edge from audit back to proof.',
              'Hence the week climbs bottom to top, one rung a day, and the census stays warm — the whole point of a completion review.',
            ],
            answer:
              'Days 1–2 the L1 recall rung; days 3–4 the L2 combination rung; day 5 the L3 ownership rung — recall, combine, own.',
            figures: [
              {
                caption:
                  'The drill-week ladder: L1 recall at the bottom, L2 combination in the middle, L3 ownership at the top — one rung a day, lowest first.',
                svg: alg1RDrillLadderSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep: at n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps and the $n \\lg n$ method costs 19,000,000. Price both methods on both laptops, and hand the four numbers to chapter 2 as asymptotics-in-waiting.',
            solution: [
              'Take the rates: the fast laptop runs 10⁹ steps per second, the slow one 10⁸ — a factor of ten.',
              'So, the quadratic bill on the fast laptop: 1,000,000,000,000 steps at 10⁹ per second is 1,000 s — seventeen minutes.',
              'Now, the better method on the slow laptop: 19,000,000 steps at 10⁸ per second is 190 ms — the method beats the machine by four orders of magnitude.',
              'Check the losing corner: the same trillion steps at 10⁸ per second would run 10,000 s on the slow laptop — the wrong method is hopeless on either machine.',
              'Hence the doorstep: chapter 2’s RAM model prices every step alike, Big-Oh names the growth classes, and the counts become $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$ — growth, not gigahertz, decides.',
            ],
            answer:
              'Fast + quadratic: 1,000 s (seventeen minutes); slow + n lg n: 190 ms; quadratic on the slow laptop 10,000 s — the counts grow into $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$ in chapter 2.',
            figures: [
              {
                caption:
                  'The doorstep strip: the unit’s priced counts on the left, and what each grows into in chapter 2 — from binary search to Big-Oh.',
                svg: alg1RDoorstepStripSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
