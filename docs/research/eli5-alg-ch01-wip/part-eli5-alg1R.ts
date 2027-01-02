
// ---------------------------------------------------------------------------
// seat 1R part part-alg1R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.R ‘Unit 1 Completion Review’  */
/*  part A — the concept-map SVG builder (DLD slate palette) + the     */
/*  first third of the lesson blocks: the unit census, the concept    */
/*  map with Illustration 1, and the definition bloodline.             */
/* ------------------------------------------------------------------ */

/* Body figure — the unit concept map: five station cards (one per
   seat, each carrying its census and its flagship) joined by four
   named edges — each edge owned by its seat — plus the return edge
   from the trace table’s audit back to the invariant proofs. */
function alg1RConceptMapSvg(): string {
  const stations = [
    { tag: '1.1 · WHAT IT OWES', cargo: 'the definition census: finite · definite · input · output · effective', flagship: 'flagship: the shelf hunt — 16 looks vs 5' },
    { tag: '1.2 · WHY IT MUST BE PROVEN', cargo: 'induction · invariants · contradiction · counterexamples', flagship: 'flagship: the sort walk — 12 comparisons, 10 shifts' },
    { tag: '1.3 · MADE COMPUTABLE', cargo: 'decompose · pattern recognition · abstraction', flagship: 'flagship: the topper hunt — Sara, 439 of 500' },
    { tag: '1.4 · STORIES TO STRUCTURES', cargo: 'the objects shelf: permutations to strings', flagship: 'flagship: 4 films of 8 — against the 2-film trap' },
    { tag: '1.5 · WRITTEN DOWN', cargo: 'pseudocode · flowcharts · trace tables', flagship: 'flagship: the trace table closes at 88, position 5' },
  ]
  const edges = [
    { l1: 'the claim must be earned —', l2: 'seat 1.2 owns the proof' },
    { l1: 'shape the problem first —', l2: 'seat 1.3 owns the shaping' },
    { l1: 'the kept detail is an object —', l2: 'seat 1.4 owns the objects' },
    { l1: 'a structure wants a language —', l2: 'seat 1.5 owns the writing' },
  ]
  const y0 = 46
  const cardH = 72
  const gap = 44
  let cards = ''
  for (let i = 0; i < stations.length; i++) {
    const y = y0 + i * (cardH + gap)
    cards += `<rect x="40" y="${y}" width="560" height="${cardH}" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    cards += `<text x="56" y="${y + 24}" font-size="13" font-weight="700" fill="#1e293b">${stations[i].tag}</text>`
    cards += `<text x="56" y="${y + 43}" font-size="12" fill="#64748b">${stations[i].cargo}</text>`
    cards += `<text x="56" y="${y + 61}" font-size="12" font-weight="700" fill="#059669">${stations[i].flagship}</text>`
  }
  let edgeArt = ''
  for (let i = 0; i < edges.length; i++) {
    const top = y0 + i * (cardH + gap) + cardH
    const bottom = y0 + (i + 1) * (cardH + gap)
    const mid = (top + bottom) / 2
    edgeArt += `<line x1="110" y1="${top + 2}" x2="110" y2="${bottom - 12}" stroke="#2563eb" stroke-width="1.8"/>`
    edgeArt += `<path d="M 105 ${bottom - 13} L 110 ${bottom - 3} L 115 ${bottom - 13} Z" fill="#2563eb"/>`
    edgeArt += `<text x="180" y="${mid - 2}" font-size="12" font-weight="700" fill="#7c3aed">${edges[i].l1}</text>`
    edgeArt += `<text x="180" y="${mid + 14}" font-size="12" fill="#7c3aed">${edges[i].l2}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 600" role="img" aria-label="The unit as one map: five stations — what it owes, why it must be proven, made computable, stories to structures, and written down — joined by four named edges, each owned by its seat, with a return edge carrying the trace table’s audited rows back to the invariant proofs of the second station.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit as one map — five stations, the named edges between them</text>
    ${cards}
    ${edgeArt}
    <path d="M 600 546 L 688 546 L 688 198 L 612 198" fill="none" stroke="#059669" stroke-width="1.8"/>
    <path d="M 622 193 L 608 198 L 622 203 Z" fill="#059669"/>
    <text x="698" y="330" font-size="12" font-weight="700" fill="#059669">the return edge, 1.5 to 1.2 —</text>
    <text x="698" y="348" font-size="12" fill="#059669">the trace table’s audited rows</text>
    <text x="698" y="366" font-size="12" fill="#059669">feed the invariant proofs</text>
    <text x="698" y="384" font-size="12" fill="#059669">of the second station</text>
  </g>
</svg>`
}

export const blocks1Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The unit census: five seats, five flagships',
  },
  {
    kind: 'para',
    text: 'A unit closes here, and a closing owes you something an opening never could. It owes you the whole ground, seen at once. Five lessons ago, **algorithm** was a word with a good reputation. Now look behind you. Its definition census stands there. Its proof discipline stands there. Its thinking craft, its modelling shelf and its expression layer stand there too. This review walks that ground again. It does not repeat it. Every witness returns, and this time the entire toolkit sits on the table. So the shelf hunt can be read as a definition. The sort walk can be read as a proof. The festival can be read as a model. The trace table can be read as an audit. All at once — the way an examiner reads them.',
  },
  {
    kind: 'para',
    text: 'The census first, one line per seat. Picture the unit as five helpers, each asking one question. Seat 1.1 asked what an algorithm owes. It answered with the working definition, the five standing properties, and the first priced example: 16 looks against 5 on a sorted shelf. Seat 1.2 asked why a claim must be proven. It answered with the reasoning shelf. That shelf holds **induction** — “true for the first one, and each one pulls up the next”. It holds **loop invariants** — promises a loop keeps on every turn. It holds **contradiction** — a wrong idea tripping over its own feet. And it holds the **counterexample** craft — one small case that breaks a big boast. Seat 1.3 asked how a story is made computable. It answered with the four approaches of **computational thinking**, from decomposition to algorithm design. Seat 1.4 asked how a story becomes a structure. It answered with the modeller’s shelf of **combinatorial objects** — ready-made shapes a story can wear. Seat 1.5 asked how an algorithm is written down. It answered with the expression layer, the writing tools. The **pseudocode** writes steps like a recipe. The **flowchart** draws the same steps as boxes and arrows. The **trace table** audits the run row by row.',
  },
  {
    kind: 'para',
    text: 'Each seat closed on an engine-verified **flagship** — a worked witness whose every number was computed, not just asserted. A witness is like a receipt: it proves the trip really happened. These five flagships are the unit’s five verdicts. This lesson re-prices them as one census. Learn them as a matched set. Why? Because examinations draw from the set, not from the seats in isolation:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The shelf hunt — 16 sorted titles against one wanted call number. The linear scan costs up to 16 looks. The halving scan costs at most 5. Its live range falls $16 \\to 8 \\to 4 \\to 2 \\to 1$.',
      'The invariant walk — the array [47, 33, 91, 28, 55, 12] sorted key by key under the three-step discipline. The counted price: 12 comparisons and 10 shifts. The walk closes at [12, 28, 33, 47, 55, 91].',
      'The topper hunt — 40 students scored in five subjects each. The story decomposes into four subproblems. It abstracts to (name, total) pairs: Meera 438, Arjun 433, Sara 439. The topper is Sara with 439 out of 500.',
      'The film festival — 8 films modelled as intervals on a line. The earliest-end-first rule picks 4 of 8: Crimson Tide, Blue Umbrella, Dune Sea, High Tide. The plausible longest-film-first trap picks only 2.',
      'The trace table — the maximum hunt over the readings [23, 71, 45, 9, 88, 56, 34]. Six traced iterations, closing at best = 88 at position 5.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What this review owes you',
    text: 'A review is not a rerun. A rerun walks each seat again, alone. A review re-prices the same witnesses with every tool on the table. And — more important — it names the edges between the seats. The edges were always the point. Watch them: the definition makes the claim. The proof earns it. The thinking shapes it. The model carries it. The expression writes it down. The audit feeds back into the proof. Every number printed here is pinned to the same engine table that verified the unit. So you may trust this census exactly as you trusted the lessons it closes.',
  },
  {
    kind: 'heading',
    text: 'The concept map: five stations, named edges',
  },
  {
    kind: 'para',
    text: 'Draw the unit as a map, and it reads as one sentence. Picture five stations on a bus route. The algorithm idea climbs aboard at the first station. The driver asks: what do you owe? Finiteness, definiteness, input, output and effectiveness — the **five tollgates**, five little gates every recipe must pass. Correctness is promised over every **instance** — one filled-in input, like one filled-in exam paper. The claim walks to the second station. The driver asks: why should I believe you? Induction, loop invariants, contradiction and counterexamples earn the belief. The earned method walks to the third station. The driver asks: how does a story become computable? Decomposition, pattern recognition and abstraction shape it. The shaped problem walks to the fourth station. The driver asks: what are you, exactly? One object from the modeller’s shelf. And the chosen object walks to the fifth station to be written: pseudocode, flowcharts and trace tables.',
  },
  {
    kind: 'figure',
    caption:
      'The unit as one map. Five stations: what it owes (1.1), why it must be proven (1.2), made computable (1.3), stories to structures (1.4), written down (1.5). Four named edges join them, each owned by its seat. The return edge carries the trace table’s audited rows back to the invariant proofs.',
    svg: alg1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Why do the edges carry names? Because each edge is owned. From 1.1 to 1.2 runs the claim needing a proof. A definition that promises correctness on every instance has written a cheque. Only the reasoning shelf can cash it. From 1.2 to 1.3 runs the shaping edge. Proofs are easiest on problems already decomposed into repeating parts. From 1.3 to 1.4 runs the object edge. Abstraction’s throwaway list decides which combinatorial object the story becomes. From 1.4 to 1.5 runs the language edge. A structure wants to be expressed, audited and timed. And the map carries one return edge. The trace table hands its audited rows back to the invariant proofs. That is why the map is a cycle and not a line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One story walks the whole map',
    steps: [
      'Take the unit’s smallest story. Name the class topper among 40 students, each scored in five subjects.',
      'So, at station 1.1 it is a problem — the wish stated in general terms. One filled-in roster is an instance. A solution owes the right topper for every roster, not merely for the convenient ones.',
      'Now, at station 1.3 the story is shaped. It decomposes into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. The per-student repetition is the pattern. Abstraction throws away subject names, roll numbers and seating. It keeps (name, total) pairs: Meera 438, Arjun 433, Sara 439.',
      'Now, at station 1.4 the kept detail is an object. It is a list of (name, total) pairs — the modelling decision itself. At station 1.5 the hunt is written as a five-line pseudocode loop. It is drawn as a flowchart and audited by a trace table. The same running-best walk closed at 88 at position 5 over [23, 71, 45, 9, 88, 56, 34].',
      'Check the return edge. The running-best claim is a loop invariant. The trace table’s rows — update True at 71, update True at 88, False elsewhere — are exactly the evidence the three-step discipline marshals.',
      'Hence one story rides the whole map. Sara tops at 439 out of 500. The trace closes at 88. Both answers are the same running-best pattern wearing two costumes.',
    ],
    answer:
      'One story, five stations. The topper hunt is defined (1.1), shaped (1.3), modelled (1.4), written and audited (1.5), and proven by the running-best invariant (1.2) — the return edge in action.',
  },
  {
    kind: 'para',
    text: 'Notice the two orders the map now wears. The teaching order is the spine, top to bottom: definition, proof, thinking, modelling, expression. Each lesson needed the vocabulary of the one before — that is why it runs this way. The working order is the story’s own. First a wish is stated. Then shaped. Then modelled. Then written. Only then does the audit hand its rows back to the proof. An examiner asks in the teaching order. A practitioner works in the working order.',
  },
  {
    kind: 'heading',
    text: 'The three bloodlines',
  },
  {
    kind: 'para',
    text: 'Maps show stations. Bloodlines show family descent. Here is the family picture of the unit. Its content descends from three ancestors, and every block you have met descends from exactly one. The **definition bloodline** runs from the five properties, through the correctness census, to the technology argument. It answers what an algorithm is and why the word is expensive. The **reasoning bloodline** runs from the invariant walk, through induction and recursion, to contradiction and the counterexample craft. It answers how a claim becomes a theorem. The **expression bloodline** runs from the four thinking approaches, through the objects shelf, to pseudocode, flowcharts and the trace table. It answers how a story becomes a running, auditable artefact. Read the unit by seat, and the bloodlines hide. Read it by bloodline, and the seats interleave. The examinations draw from that second order.',
  },
  {
    kind: 'para',
    text: 'The definition bloodline begins at the working definition itself. An algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output. In five-year-old words: an algorithm is a recipe. You hand it something. It follows exact steps. It hands back the result — every time. The specification may live in English prose, in a program or in hardware. But it must be a precise description of the procedure, never a loose sketch of a hope. From that precision the five tollgates follow:',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The five tollgates, restated',
    text: 'Finiteness — terminates after finitely many steps. Definiteness — each step precisely defined. Input — zero or more values given initially. Output — one or more values produced. Effectiveness — each step basic enough to be carried out exactly, and in finite time. In five-year-old words: a tollgate is a little gate every recipe must pass. Does it end? Is every step clear? What goes in? What comes out? Can each step really be done? The census is Knuth’s, from the opening section of *The Art of Computer Programming*, and every syllabus asks it in this standing order.',
  },
  {
    kind: 'para',
    text: 'The second link is the **correctness census**. An algorithm is correct if, for every input instance, it halts with the correct output. Never merely on the instances that were tried. An incorrect algorithm might not halt at all. Or it might halt with a wrong answer. And the honest footnote stands: an incorrect algorithm can still be useful when its error rate is controlled. The randomized primality preview is the classic case. The third link is the **technology argument**. Computers may be fast, but they are not infinitely fast. Memory may be cheap, but it is not free. So time and space are bounded resources, and **efficiency** — doing the job at a price you can pay — is a technology in its own right. Even on infinitely fast machines you would still need algorithms — to show that your method terminates with the correct answer.',
  },
  {
    kind: 'para',
    text: 'The technology argument was priced on two laptops. The review re-quotes the bill, because chapter 2 will grow it into a theorem. The fast laptop runs 10⁹ steps per second. The slow one runs 10⁸ — a factor of ten. At n = 10,000 the quadratic method costs 100,000,000 steps. That is 0.1 s on the fast machine, 1.0 s on the slow one. The $n \\lg n$ method costs only 130,000 steps — 1.30 ms even on the slow machine. At n = 1,000,000 the gulf becomes a canyon. The quadratic method costs 1,000,000,000,000 steps. On the FAST laptop that is 1,000 s — seventeen minutes. The $n \\lg n$ method costs 19,000,000 steps, or 190 ms on the slow one. The method beats the machine by four orders of magnitude. The price is part of the definition, not an afterthought.',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-alg1R-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.R ‘Unit 1 Completion Review’  */
/*  part B — the flagship-census SVG builder (DLD slate palette) + the  */
/*  middle third of the lesson blocks: the reasoning and expression    */
/*  bloodlines, the honest trades recap and Illustration 2.             */
/* ------------------------------------------------------------------ */

/* Body figure — the flagship census: one scored panel row per seat —
   the witness, the counted verdict and a green verdict chip. */
function alg1RFlagshipCensusSvg(): string {
  const rows = [
    { seat: '1.1', name: 'The shelf hunt', witness: 'witness: 16 sorted titles, one wanted call number', verdict: 'linear 16 looks vs halving 5 — the ladder 16 → 8 → 4 → 2 → 1', chip: 'PRICED' },
    { seat: '1.2', name: 'The invariant walk', witness: 'witness: the array [47, 33, 91, 28, 55, 12], key by key', verdict: '12 comparisons, 10 shifts — closing at [12, 28, 33, 47, 55, 91]', chip: 'PROVED' },
    { seat: '1.3', name: 'The topper hunt', witness: 'witness: 40 students, five subjects each', verdict: 'the four CT approaches end at Sara, 439 of 500', chip: 'DECOMPOSED' },
    { seat: '1.4', name: 'The film festival', witness: 'witness: 8 films modelled as intervals on a line', verdict: 'earliest-end picks 4 of 8 — the longest-first trap picks 2', chip: 'MODELLED' },
    { seat: '1.5', name: 'The trace table', witness: 'witness: readings [23, 71, 45, 9, 88, 56, 34]', verdict: 'six iterations close at best = 88, position 5', chip: 'TRACED' },
  ]
  let panels = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 52 + i * 80
    panels += `<rect x="20" y="${y}" width="900" height="70" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>`
    panels += `<rect x="32" y="${y + 23}" width="44" height="24" rx="6" fill="#2563eb"/>`
    panels += `<text x="54" y="${y + 39}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.seat}</text>`
    panels += `<text x="92" y="${y + 26}" font-size="13" font-weight="700" fill="#1e293b">${r.name}</text>`
    panels += `<text x="92" y="${y + 46}" font-size="12" fill="#64748b">${r.witness}</text>`
    panels += `<text x="92" y="${y + 62}" font-size="12" font-weight="700" fill="#d97706">${r.verdict}</text>`
    panels += `<rect x="800" y="${y + 23}" width="108" height="24" rx="12" fill="#059669"/>`
    panels += `<text x="854" y="${y + 39}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.chip}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 480" role="img" aria-label="The flagship census as a scored panel: the shelf hunt priced at 16 looks versus 5, the invariant walk proved at 12 comparisons and 10 shifts, the topper hunt decomposed to Sara at 439 of 500, the film festival modelled at 4 of 8 films against the trap’s 2, and the trace table audited to a close of 88 at position 5.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The flagship census — five engine-verified verdicts, one scored panel</text>
    ${panels}
    <text x="470" y="462" text-anchor="middle" font-size="12" fill="#64748b">every verdict engine-verified — the panel re-prices the unit in one look</text>
  </g>
</svg>`
}

export const blocks1Rb: Block[] = [
  {
    kind: 'para',
    text: 'The reasoning bloodline begins where a claim is made. It ends where a pretender is broken. Its spine runs invariant → induction → recursion → contradiction → counterexample, walked on live witnesses. The discipline it teaches is the proof census. A proper proof does four things. It states precisely what is being proven. It lists the assumptions taken as true. It chains reasoning from assumptions to statement. And it closes with the tombstone: proofs are useful only when they are honest, crisp arguments, and reasonable-looking algorithms can easily be incorrect.',
  },
  {
    kind: 'para',
    text: 'The spine’s first link is the insertion walk on [47, 33, 91, 28, 55, 12]. Walk it key by key. After 33 the array reads [33, 47, 91, 28, 55, 12]. Inserting 91 moves nothing. After 28 it reads [28, 33, 47, 91, 55, 12]. After 55 it reads [28, 33, 47, 55, 91, 12]. And after 12 it closes at [12, 28, 33, 47, 55, 91]. The engine counts 12 comparisons and 10 element shifts. How? Each while-iteration costs one comparison and one shift together. An insertion that stops interior ends on one failing comparison. One that falls off the left edge costs neither. This count is the seed of chapter 2’s arithmetic. And chapter 4’s sorting census grows from exactly this walk.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The invariant, and the three steps that prove it',
    text: 'At the start of each iteration of the for loop, the subarray A[1..j−1] consists of the elements originally in A[1..j−1] but in sorted order. Initialization — the one-element subarray is trivially sorted. Maintenance — each iteration sorts the new key into the subarray, preserving the invariant for the next iteration. Termination — the loop ends at j = n+1, so the sorted subarray is the entire array; the invariant plus termination yields correctness. In five-year-old words: the invariant is a promise the loop keeps. After every turn, the front part of the array is still sorted. Start sorted. Stay sorted. Finish sorted.',
  },
  {
    kind: 'para',
    text: 'The second link is induction. Picture a row of dominoes. Tip the first one, and each one knocks the next. Induction argues in that shape: true for the first case, and true for k means true for k+1, so true for all. The invariant walk is induction on the iteration count wearing a work uniform. The basis case is initialization. The inductive step is maintenance. Induction also prices the counting itself. The unit’s witness is the sum 1 + 2 + … + 8 = 36. Check it at the basis 1 = 1. The inductive step closes the formula at (k+1)(k+2)/2 — the same closed form that prices a worst-case scan of n items. **Recursion** is induction turned inward. The function calls itself on a smaller piece of the same job. Every recursive description needs its decomposition rules and its basis cases. The empty set for permutations and subsets of nothing. A single vertex for the smallest tree or graph. The triangle for the smallest genuine polygon. And the empty string.',
  },
  {
    kind: 'equation',
    latex: '1 + 2 + 3 + \\cdots + 8 = 36 = \\frac{8 \\times 9}{2}',
    note: 'The engine-computed sum witness. The basis 1 = 1 holds. The inductive step closes the formula at (k+1)(k+2)/2 — the closed form that also prices the worst-case scan of n items.',
  },
  {
    kind: 'para',
    text: 'The third link is contradiction. The game has three moves. Assume the hypothesis false. Derive consequences. Exhibit one consequence that is demonstrably false. Then the wrong idea trips over its own feet. Euclid’s proof that the primes are unbounded is the classic. Assume finitely many primes p1 through pm. Build N as their product. Observe that N + 1 leaves remainder 1 against every listed prime. The licensed conclusion is that N + 1 has a prime factor outside the list. The unit priced the wording on [2, 3, 5, 7, 11, 13]. Here N = 30,030 and N + 1 = 30,031. The engine factors 30,031 = 59 × 509. Composite. The careless reading — “so N + 1 is prime” — dies on exactly this witness. That is why the careful wording is the lesson.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The 30031 wording',
    text: 'For the six primes [2, 3, 5, 7, 11, 13], N = 30,030 and N + 1 = 30,031. Every remainder against the listed primes is 1, so none of them divides it. The licensed conclusion: 30,031 has a prime factor outside the list. The engine’s factorisation — 30,031 = 59 × 509 — shows the composite case is the norm. Any argument claiming more than “a prime factor outside the list” has overstated Euclid. Say only what the argument licenses. That is the whole discipline.',
  },
  {
    kind: 'para',
    text: 'The fourth link is the counterexample craft. When a plausible rule claims to work everywhere, hunt the small decisive instance that breaks it. Then draw it. The unit’s witness is the grid-city courier map. Depot T1 at (0,0). Stops T2(8,0) and T3(16,0) on the top row. B1(4,3), B2(12,3), B3(20,3) on the bottom. Road distances count block by block. The engine walked all 120 tours. The optimum costs 46 blocks along T1 → T2 → T3 → B3 → B2 → B1 → T1. The nearest-neighbour rule — always drive to the nearest unvisited stop — costs 58 blocks along T1 → B1 → T2 → B2 → T3 → B3 → T1. The zigzag rides five 7-block diagonals. It strands the van at B3 and forces a 23-block return. A rule that looks like thrift and prices like waste: that is what a counterexample is for.',
  },
  {
    kind: 'para',
    text: 'The expression bloodline carries a story from a wish to a running, auditable artefact, in four links. The first is the thinking. **Decomposition** breaks the problem into smaller subproblems. **Pattern recognition** spots similarities among the subproblems and with solved problems. **Abstraction** strips detail to keep only what matters. **Algorithm design** assembles the ordered steps that solve it. Three preparers, one destination. The class-topper story paid the toll. It split into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. The first three repeat per student — that repetition is the pattern. And the roster abstracts to (name, total) pairs that close at Sara, 439 out of 500.',
  },
  {
    kind: 'para',
    text: 'The second link is the objects shelf: permutations, subsets, trees, graphs, points, polygons, strings and sets. Choosing the object IS the modelling decision — priced before any algorithm is chosen. The film festival modelled its 8 films with (start, end) hours as intervals on a line. The **earliest-end rule** — book the film that ends first, discard the clashes, repeat — picked Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8. The plausible longest-film-first trap managed only Granite Peak and High Tide. Two films, with the 6-hour epic eating the afternoon whole. The exam-clash story modelled 5 students, each enrolled in two of four subjects, as a **graph** — dots joined by lines. Subject vertices. One edge per shared student. Five edges — and the two triangles that force three exam slots. The courier’s day modelled as a **permutation** question — one ordering of things. 120 orderings at 6 stops, brute-forceable. At 50 stops the count is already 254,251,200.',
  },
  {
    kind: 'para',
    text: 'The third link is the writing, and the house pseudocode is the book’s working language. Here is its grammar. Indentation marks block structure. The loop header “for j = 2 to A.length” iterates inclusive of the bound, with downto as the reverse. while and repeat-until are named. x = y = expression is a legal multiple assignment. Variables are local to procedures. Arrays index as A[i], with dot-attributes as in A.length. Parameters are passed by value. return transfers control back. AND and OR short-circuit. And the index honesty stands: the index is not checked against A.length — the caller is responsible. The Cambridge 9618 census rides alongside. Identifiers self-document, are case-sensitive, and never start with a digit. Assignment takes := or the left arrow, never the comparison equals. Constants and variables are distinct. The data types are INTEGER, REAL, CHAR, STRING and BOOLEAN. And the three control structures: sequence, selection (IF-THEN-ELSE, CASE), iteration (while-endwhile, repeat-until, for-to-next).',
  },
  {
    kind: 'algorithm',
    title: 'The running-best hunt, in the house pseudocode',
    lines: [
      { code: 'BEST-OF(R)', note: 'R holds the readings. The hunt returns the largest.' },
      { code: 'best = R[1]', note: 'initialization — the first reading is the best so far.' },
      { code: 'for i = 2 to R.length', note: 'the for header iterates inclusive of the bound.' },
      { code: '    if R[i] > best', note: 'the comparison.' },
      { code: '        best = R[i]', note: 'the update — the two lines the trace table watches.' },
      { code: 'return best', note: 'over the unit’s readings the return is 88.' },
    ],
    note: 'Five lines — the unit’s smallest complete algorithm. It is the same walk the flowchart draws and the trace table audits. Six iterations, two updates, the close at 88, position 5.',
  },
  {
    kind: 'para',
    text: 'The fourth link is the audit. The flowchart census is six symbols. The terminal (rounded rectangle) for start and stop. The process (rectangle) for assignment and computation. Input/output as the parallelogram. The decision as a diamond with one flow in and two out. Flow lines drawn downward or rightward by convention. And the small circle connector for page breaks. The unit’s discipline was to express ONE algorithm three ways. The maximum hunt in English as “keep the largest seen so far”. In the five-line pseudocode above. And in a flowchart of terminal, loop-decision diamond and update process. Then run any of the three through the trace table. The trace census: identifiers in the header, one row per iteration, the columns carrying the variable values after the step. The unit’s table ran six iterations over [23, 71, 45, 9, 88, 56, 34]. It updated twice — at 71 and at 88. It closed with best = 88 at position 5. Reading, best and i are typed INTEGER. The update flag is BOOLEAN. The audit is the return edge. The table’s rows are the evidence the invariant proofs marshal.',
  },
  {
    kind: 'heading',
    text: 'The honest trades recap',
  },
  {
    kind: 'para',
    text: 'Every seat paid for something with something else. A completion review is where the bills are read aloud. Why? Because a trade you cannot name is a trade you will make again by accident. The unit priced four trades. The table states them at a glance. Then the paragraphs argue them one by one:',
  },
  {
    kind: 'table',
    caption: 'The unit’s four honest trades — the rule that sounds good, the honest answer, and the price each paid',
    head: ['The trade', 'The plausible rule', 'The honest answer', 'The price'],
    rows: [
      ['Scan or halve', 'always halve — it looks faster', 'the halving hunt demands a sorted shelf; the linear scan demands nothing', '16 looks vs 5 — on 8 titles, 8 vs 4'],
      ['Nearest neighbour', 'always drive to the nearest unvisited stop', 'the optimum walks the top row first and pays 46 blocks', 'the rule pays 58 — the 23-block return'],
      ['Longest film first', 'book the longest films to fill the day', 'the earliest-end rule keeps every ending early', '2 films vs 4 of 8 — the 6-hour epic eats the day'],
      ['Keep or discard', 'keep every detail, just in case', 'keep only (name, total) pairs — enough to find the topper', 'subject names, roll numbers and seating discarded'],
    ],
  },
  {
    kind: 'para',
    text: 'The first trade is simplicity against the ceiling. The linear scan is the cheaper method to own. No precondition. No maintenance. No order to verify. Point it at any shelf and it works. The halving scan buys its 5-look ceiling with a contract. The shelf must be sorted — and the claim must say so. Why? On an unsorted shelf, the discard step can throw away the very title it was asked to find. On the unit’s shelf the census read 16 versus 5. On the half-size shelf, 8 versus 4. Halving the shelf halved the linear bill. It cost the halving hunt only one look. Chapter 2 turns that asymmetry into a calculus. Chapter 3 names the pattern **binary search**, the halving hunt’s proper name. And the discipline stands: a claim with a condition carries the condition inside it.',
  },
  {
    kind: 'para',
    text: 'The second trade is greed against proof. Nearest-neighbour is one sentence long. On the grid city it is 12 blocks wrong — 58 paid against a 46-block optimum. Why? Five local thrifts compose into one global disaster: the 23-block return nobody scheduled. The third trade is the same lesson in a programmer’s costume. The longest-film-first trap books Granite Peak’s 6-hour epic first and strands the festival at 2 films. The earliest-end-first rule keeps every ending early and closes at 4 of 8. The proof that earliest-end is optimal is chapter 8’s exchange argument — previewed only. Until then, the honest line is that the rule wins on this instance census — a bet with a good record, not a theorem.',
  },
  {
    kind: 'para',
    text: 'The fourth trade is abstraction’s throwaway list. Modelling the roster discarded subject names, roll numbers and seating. It kept only (name, total) pairs. And the topper question survived the discard — which is the only reason the discard was honest. The trade cuts both ways. Keep too little, and the question can no longer be asked of the model. Keep too much, and the model bloats until the algorithm priced against it drowns. The objects shelf is the ledger of what each keep costs. A permutation of 6 stops is walkable at 120 orderings. But 50 stops already mean 254,251,200. So the courier story priced the object before any algorithm was chosen. The object is the decision. And the abstraction decides the object.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where the examinations draw from this unit',
    text: 'GATE CSE and UGC NET draw the direct-answer marks from the definition census. The five properties in standing order. Problem versus instance. Correctness on every instance. And the reasoning census: the loop-invariant three steps, induction’s basis and step, contradiction’s shape, the counterexample discipline. Cambridge 9618 and the IB draw the expression census: the four computational-thinking approaches. The pseudocode conventions — identifiers, the := assignment, the data types, the three control structures. The six flowchart symbols. And trace tables read row by row. This is the one lesson where all of these live on one page. That is why it ends with a ladder.',
  },
  {
    kind: 'figure',
    caption:
      'The flagship census as a scored panel, one row per seat. The shelf hunt priced at 16 looks versus 5. The invariant walk proved at 12 comparisons and 10 shifts. The topper hunt decomposed to Sara at 439 of 500. The film festival modelled at 4 of 8 against the trap’s 2. The trace table audited to a close of 88 at position 5.',
    svg: alg1RFlagshipCensusSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The census, priced in one pass',
    steps: [
      'Take the five flagship verdicts as claims to re-price in one pass. Every tool from every seat is available.',
      'So, price the shelf hunt. The linear worst case is 16 looks. The halving ladder $16 \\to 8 \\to 4 \\to 2 \\to 1$ costs at most 5. The sortedness condition rides inside the claim.',
      'Now, price the invariant walk. The engine counted 12 comparisons and 10 shifts over [47, 33, 91, 28, 55, 12]. The three-step discipline makes the final order [12, 28, 33, 47, 55, 91] a theorem, not just an observation.',
      'Check the topper hunt and the festival together. The four CT approaches carry 40 students to Sara at 439 out of 500. The earliest-end rule carries 8 films to 4 picks. The trap manages 2.',
      'Hence the census closes. The trace table’s six iterations end at best = 88, position 5. Five engine-verified verdicts, each affordable in one line. That is what knowing a subject means.',
    ],
    answer:
      'Priced: 16 looks vs 5 · 12 comparisons and 10 shifts · Sara 439 out of 500 · 4 of 8 films against 2 · best = 88 at position 5.',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-alg1R-c.ts
// ---------------------------------------------------------------------------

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
    text: 'A review that ends in prose has not ended. It has only stopped. So the unit closes with a ladder — twelve worked questions in three sets. Each set is a rung, each rung a day of the drill week. The L1 rung drills recall: the censuses, exactly as the syllabi ask them. The L2 rung drills combination: two seats answering one question — which is how real problems arrive. The L3 rung drills ownership: the trades, the triangles and the doorstep. Here you must argue, not remember. Work every question with its solution covered. The chain is the answer. The number is only its last line.',
  },
  {
    kind: 'heading',
    text: 'The drill week and the doorstep to chapter 2',
  },
  {
    kind: 'para',
    text: 'A closing unit owes you a filing instruction: what to keep cold and what to let cool. Keep cold: the five properties in standing order. The three-step invariant discipline. The CT four. The eight objects with their recursive bases. The pseudocode conventions and the six flowchart symbols. The trace-table census. The honest wording of the 30031 lesson. Let cool: the costumes — which film ran which hours, which stop sat where on the grid. A detail you can re-derive in one step is a costume, not a load-bearing wall. The witnesses were chosen small — you can rebuild any of them on paper in a minute. The disciplines are not re-derivable. They are what the next chapter — and every examination — actually prices.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks, one week',
    text: 'Spend the drill week the way the ladder orders it. Days 1 and 2: the L1 rung, writing the censuses out cold — five properties, CT four, objects shelf, flowchart symbols. Days 3 and 4: the L2 rung, pairing seats. An invariant walk with its trace. A wording with its engine check. Day 5: the L3 rung, arguing the trades aloud and pricing the doorstep. GATE CSE, UGC NET, Cambridge 9618 and the IB draw from these censuses as direct-answer marks. One honest week covers every repeat mark.',
  },
  {
    kind: 'para',
    text: 'And then the doorstep. Chapter 2 is titled Analysis. It takes exactly what this unit priced by hand and makes it a calculus. The **RAM model** prices every basic step alike — as this unit’s two laptops did at 10⁹ and 10⁸ steps per second. **Big-Oh** names growth classes. So the quadratic method’s trillion-step bill at n = 1,000,000 and the $n \\lg n$ method’s 19,000,000 steps stop being anecdotes. They become $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$ — the two-laptop table becomes a theorem. The growth census will explain two puzzles. Why halving the shelf cost the linear hunt half its work but the halving hunt only one look. And why the method beats the machine by four orders of magnitude. Every count priced here is a deposit.',
  },
  {
    kind: 'para',
    text: 'Beyond chapter 2 the deposits keep earning. Chapter 3 returns the halving pattern under its proper name, binary search. Chapter 4 runs the full sorting census — this unit’s insertion walk was its warm-up. Chapter 8 proves the earliest-end rule with the exchange argument the festival previewed. The Data Structures book owns the structures this chapter rode. And the theory of computation owns the limits. Here is the unit’s one-sentence ledger, for the road. An algorithm is a finite, definite, effective procedure. It is correct on every instance, if it is correct at all. It is expressible in English or pseudocode or a flowchart. It is auditable by a trace table. It is provable by an invariant. And it is worth studying because time and memory are bounded. The idea, not the machine, is the technology.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'algorithm', def: 'A well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps transforming the input into the output. In five-year-old words: a recipe exact enough for a machine — in English, a program or hardware.' },
      { term: 'computational problem', def: 'A statement, in general terms, of the desired input/output relationship. The wish itself, stated for every possible input.' },
      { term: 'instance', def: 'One particular input, satisfying the problem’s constraints, for which a solution is to be computed. The wish filled in once — one shelf, one slip.' },
      { term: 'correct algorithm', def: 'One that halts with the correct output for every input instance. Every instance, never just the tried ones.' },
      { term: 'the five tollgates', def: 'Finiteness, definiteness, input, output, effectiveness — Knuth’s census, asked in that standing order. Five little gates every recipe must pass.' },
      { term: 'loop invariant', def: 'A property that holds at the start of each iteration of a loop; proved by initialization, maintenance and termination. A promise the loop keeps on every turn.' },
      { term: 'induction', def: 'Basis case plus inductive step — true for the first, and each case pulls up the next. The invariant walk is induction on the iteration count, and recursion is induction turned inward.' },
      { term: 'contradiction', def: 'Assume the hypothesis false, derive consequences, exhibit one that is demonstrably false. The wrong idea trips over its own feet. Euclid’s instrument for the unboundedness of the primes.' },
      { term: 'counterexample', def: 'A small, decisive instance that breaks a pretender algorithm. The 46-versus-58 courier map is the unit’s standing witness.' },
      { term: 'the four CT approaches', def: 'Decomposition, pattern recognition, abstraction, algorithm design — three preparers and their destination.' },
      { term: 'combinatorial objects', def: 'The modeller’s shelf: permutations, subsets, trees, graphs, points, polygons, strings, sets. The shape a story wears is the modelling decision.' },
      { term: 'the earliest-end rule', def: 'Book the interval that ends earliest, discard what it clashes with, repeat. The discipline that picked 4 of 8 films.' },
      { term: 'pseudocode', def: 'The book’s working language: indentation for blocks, for headers inclusive of the bound, pass-by-value parameters, short-circuit AND and OR. Steps like a recipe, halfway to real code.' },
      { term: 'flowchart', def: 'Six symbols: terminal (rounded rectangle), process (rectangle), input/output (parallelogram), decision (diamond), flow lines, connector (small circle). The same steps drawn as a picture.' },
      { term: 'trace table', def: 'The hand audit: identifiers in the header, one row per iteration, the columns carrying the variable values after the step. A row-by-row diary of the run.' },
      { term: 'efficiency as a technology', def: 'Computing time and memory are bounded resources, so the choice of method matters as much as the choice of machine. A good method is a technology of its own.' },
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
          'Option B is the census. The problem states the desired input/output relationship in general terms. An instance is one particular input satisfying the problem’s constraints — the 16-title shelf with one slip is an instance of the shelf-hunt problem. A swaps the two roles exactly. C confuses the problem/instance census with the correctness census, which is about halting with the right output, not about classifying wishes. D flattens the relationship: a problem relates inputs to outputs in general, and an instance is a whole filled-in input, not merely the input side. E invents a medium distinction the definition never makes — an algorithm may be specified in English, as a program, or as a hardware design.',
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
          'Every remainder of 30,031 against the listed primes is 1, so none of the six divides it. Since 30,031 is greater than 1 it must have some prime factor, and none can be on the list. That is option D — the engine’s factorisation 30,031 = 59 × 509 confirms the composite case. A overstates the licence. N + 1 need not be prime, and here it is exactly 59 × 509. B contradicts the remainders. If all prime factors were listed, some listed prime would divide 30,031 — and none does. C inverts the lesson. The composite case is precisely why the careful wording exists, not a failure of the proof. E is arithmetic nonsense. 30,030 is even, so 30,031 is odd, and 2 leaves remainder 1 like every other listed prime.',
      },
      {
        q: 'The roster of 40 students was stripped to a list of (name, total-of-five) pairs. Subject names, roll numbers and seating — thrown away. Which of the four computational-thinking approaches is that?',
        options: [
          'Abstraction.',
          'Decomposition.',
          'Pattern recognition.',
          'Algorithm design.',
          'Debugging.',
        ],
        answer: 0,
        explain:
          'Abstraction is the stripping approach. Remove detail until only what the question needs remains. The (name, total) pairs are exactly that residue — option A. B is the splitting approach. The story decomposed into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. C is the similarity approach. The per-student repetition of the first three subproblems is the pattern. D is the destination — the ordered steps the other three prepare — not the discarding act. E is not one of the census’s four approaches at all.',
      },
      {
        q: 'Five students each study two of Biology, Chemistry, Maths and Physics. The clash graph carries five edges and two triangles. What scheduling verdict follows?',
        options: [
          'Two exam slots suffice, since the graph has only four vertices.',
          'The graph is not 2-colourable — a triangle demands three colours — so three exam slots are forced.',
          'One slot suffices, since no student takes all four subjects.',
          'The graph is a tree, so the number of slots equals the number of vertices.',
          'The number of slots equals the number of edges: five.',
        ],
        answer: 1,
        explain:
          'The two triangles — Biology–Chemistry–Maths and Biology–Chemistry–Physics — are odd cycles. No odd cycle can be 2-coloured. A triangle demands three colours. So two slots can never separate every clashing pair, and three slots are forced — with three colours also sufficing here. Option B. A counts vertices, but slots are colours, and the triangles live inside those four vertices. C fails because a student with only two subjects still forces those two apart, and the two triangles chain the four subjects together. D is doubly wrong. The graph has five edges on four vertices, and a tree can never contain a triangle — the two triangles are cycles. E confuses edges with colours. The five edges force the clashes, but the slot count is a colouring question, and here it is three.',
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
          'The running best starts at 23. It rises to 71 in the row (2, 71, 23, True). It rises again to 88 in the row (5, 88, 71, True) — the last True in the table. So it closes with best = 88 at position 5, option E. A is the interim best after the second reading: 88 later beats it. B fails on the row itself. 45 is less than 71, the update flag is False, and the best stays at 71. C and D read the readings but not the running best. 56 and 34 are each less than the standing 88, so both rows update False and the best never moves after position 5.',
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
            q: 'State the unit’s working definition of an algorithm. Then name and distinguish the three roles the definition quietly contains. Use the shelf hunt as your running example.',
            solution: [
              'Take the census definition: an algorithm is a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output — a sequence of computational steps that transforms the input into the output.',
              'So, the first role: a computational problem states the desired input/output relationship in general terms. Given a sorted shelf and a wanted call number, report the position or the honest absence.',
              'Now, the second role: an instance is one particular input satisfying the constraints. Here it is the shelf of 16 sorted titles with one torn slip — exactly as one six-key array is an instance of the sorting problem.',
              'Check the third role: correctness is counted over every instance. The hunt is correct only if, for every sorted shelf and slip, it halts with the right position or the honest absence.',
              'Hence the three roles ride one sentence. The problem is the wish. The instance is the filled-in wish. The algorithm is the worker, correct on every wish filled in.',
            ],
            answer:
              'Problem = the general wish; instance = one particular input; correct = halts with the right output on every instance.',
          },
          {
            q: 'Price each of the five properties on the halving shelf hunt. Give one line per tollgate. Then name the condition the correctness claim must carry.',
            solution: [
              'Take the hunt as pinned. Open the middle of the live range. Compare once. Discard the half that cannot hold the wanted call number.',
              'So, finiteness: the live range halves every look — $16 \\to 8 \\to 4 \\to 2 \\to 1$ — so at most 5 looks, and the hunt halts. Definiteness: every step is an assignment, a comparison or a return, each precise.',
              'Now, input and output. Input: the wanted call number and the 16 sorted titles. Output: the position, or the honest report NOT-ON-SHELF. Effectiveness: comparing two call numbers and moving along a shelf are basic acts, performable exactly and in finite time.',
              'Check the condition: every discard is honest only because the shelf is sorted. So the claim must read “correct for every SORTED shelf instance”.',
              'Hence all five tollgates clear. The precondition rides inside the claim — the discipline the unit stamped in its warn.',
            ],
            answer:
              'All five clear: finiteness by the halving ladder (at most 5 looks), definiteness by exact steps, input the slip and shelf, output position or absence, effectiveness by basic acts — the claim carries the sortedness condition.',
          },
          {
            q: 'Name the four approaches of the computational-thinking census. Say which of them the roster’s throwaway list exemplifies. Then give the topper witness’s final numbers.',
            solution: [
              'Take the census. Decomposition breaks the problem into smaller subproblems. Pattern recognition spots similarities among them and with solved problems. Abstraction strips detail to keep only what matters. Algorithm design assembles the ordered steps that solve it — the destination of the other three.',
              'So, the throwaway list is abstraction. Subject names, roll numbers and seating stripped away. Only the (name, total) pairs kept.',
              'Now, the topper witness. 40 students, each scored in five subjects, decompose into four subproblems: read one student’s five marks, total them, keep a running best, compare and update. The first three repeat per student — that repetition is the pattern.',
              'Check the close on the roster. Meera 438, Arjun 433, Sara 439. The running best ends at Sara.',
              'Hence the four approaches end at one answer. The topper is Sara, 439 out of 500.',
            ],
            answer:
              'Decomposition, pattern recognition, abstraction, algorithm design; the throwaway list is abstraction; the topper is Sara with 439 out of 500.',
          },
          {
            q: 'The modeller’s shelf holds eight combinatorial objects. Name the census. Then match three unit stories to their objects — the film festival, the exam clashes, the courier’s day — with a reason for each.',
            solution: [
              'Take the shelf as pinned. Permutations, subsets, trees, graphs, points, polygons, strings and sets. And choosing the object is the modelling decision itself.',
              'So, the films. 8 films with (start, end) hours model as intervals on a line. Each is a positioned span of time.',
              'Now, the clashes. 5 students, each enrolled in two of four subjects, model as a graph. The vertices are subjects. An edge joins two that share a student. Five edges in all.',
              'Check the courier. 6 stops from a fixed depot model as a permutation question. 120 orderings — brute-forceable. At 50 stops the count is already 254,251,200.',
              'Hence three stories, three objects. And the roster was a list of (name, total) pairs. The objects shelf is the first decision, never the last.',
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
            q: 'Sorting is the book’s running example. State its formal shape. Name the unit’s witness instance. Say why sorting was chosen. Then give the two counted totals.',
            solution: [
              'Take the formal statement. Input: a sequence of numbers. Output: a permutation of the input in nondecreasing order.',
              'So, the unit’s witness instance is [47, 33, 91, 28, 55, 12]. Insertion sort walks it key by key, under the invariant discipline.',
              'Now, the honesty. So many programs use sorting as an intermediate step that the book keeps returning to it. But our own arrays walk every example. The full census is chapter 4’s ground, previewed only.',
              'Check the count. 12 comparisons and 10 element shifts across the walk. The walk closes at [12, 28, 33, 47, 55, 91].',
              'Hence problem and instance shake hands. The wish is the nondecreasing permutation. The filled-in wish is our six keys. One algorithm pays it off at a counted price.',
            ],
            answer:
              'Input a sequence, output a nondecreasing permutation; the witness is [47, 33, 91, 28, 55, 12]; the walk costs 12 comparisons and 10 shifts, closing at [12, 28, 33, 47, 55, 91].',
          },
          {
            q: 'State the insertion-sort loop invariant. Prove it with the three-step discipline. Then reconcile the two counts: why 12 comparisons but only 10 shifts on the unit’s array?',
            solution: [
              'Take the invariant: at the start of each iteration of the for loop, the subarray A[1..j−1] consists of the elements originally in A[1..j−1] but in sorted order.',
              'So, initialization: the one-element subarray is trivially sorted. Maintenance: each iteration sorts the new key in, preserving the invariant. Termination: the loop ends at j = n+1, so the sorted subarray is the entire array. Invariant plus termination yields correctness.',
              'Now, the counts. Each while-iteration costs one comparison AND one shift together. An insertion that stops interior ends on one failing comparison. One that falls off the left edge costs neither.',
              'Check the arithmetic. The keys 91 and 55 stop interior — each one failing comparison beyond its compare-and-shift iterations. The keys 33, 28 and 12 fall off the left edge. Hence 12 comparisons = 10 shifts + 2 failing stops.',
              'Hence the census reconciles, on a walk that closes at [12, 28, 33, 47, 55, 91].',
            ],
            answer:
              'Invariant: A[1..j−1] sorted, initially true, maintained per iteration, terminating at j = n+1; 12 = 10 + 2, the two failing interior stops being the keys 91 and 55.',
          },
          {
            q: 'Write the trace table for the maximum hunt over [23, 71, 45, 9, 88, 56, 34]. Put identifiers in the header, one row per iteration. Read off the close. Then name every column’s data type.',
            solution: [
              'Take the census. Identifiers in the header: i, reading, currentMax, update. One row per iteration. The columns carry the values after the step.',
              'So, the rows run: (2, 71, 23, True), (3, 45, 71, False), (4, 9, 71, False), (5, 88, 71, True), (6, 56, 88, False), (7, 34, 88, False) — six traced iterations.',
              'Now, read the updates. Only 71 and 88 raise the running best. It climbs from 23 to 71, then from 71 to 88 at i = 5.',
              'Check the close. The last update sits in the row (5, 88, 71, True). So the table closes with best = 88 at position 5.',
              'Hence the types ride along. Reading, best and i are INTEGER. The update flag is BOOLEAN. And the audit is the evidence the invariant proof marshals.',
            ],
            answer:
              'Six iterations; updates only at 71 and 88; the close is best = 88 at position 5; the columns are INTEGER, INTEGER, INTEGER, BOOLEAN.',
          },
          {
            q: 'Audit four expression claims against the house census. (i) The loop header “for j = 2 to A.length” skips the final index. (ii) In the 9618 census, assignment is written with the equals sign. (iii) A decision diamond has two flows in and one out. (iv) AND and OR short-circuit. Mark each TRUE or FALSE, and correct the false ones.',
            solution: [
              'Take claim (i). FALSE — the for header iterates inclusive of the bound. So j runs through A.length itself, with downto named as the reverse header.',
              'So, claim (ii). FALSE in the 9618 census. Assignment takes the left arrow or :=, never the equals sign of comparison.',
              'Now, claim (iii). FALSE — the decision diamond has ONE flow in and TWO out. The question is written inside it.',
              'Check claim (iv). TRUE — AND and OR short-circuit. The second operand is unevaluated when the first settles the answer.',
              'Hence the audit closes with three FALSE and one TRUE. And the corrections are exactly the census lines every mark scheme expects.',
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
            q: 'State Euclid’s argument by contradiction that the primes are unbounded. Run it on the six primes [2, 3, 5, 7, 11, 13]. Give the exact wording of the licensed conclusion. Then say what the engine’s factorisation adds.',
            solution: [
              'Take the argument’s shape. Assume the hypothesis false: finitely many primes p1 through pm. Build N as their product. Then examine N + 1.',
              'So, run it. N = 2 × 3 × 5 × 7 × 11 × 13 = 30,030. And N + 1 = 30,031 leaves remainder 1 against every listed prime. None of the six divides it.',
              'Now, the licensed conclusion. N + 1 is either prime itself or has a prime factor OUTSIDE the list. Never the stronger claim.',
              'Check the engine’s addition. 30,031 = 59 × 509 — composite, both factors outside the list. The composite case is real. Only the careful wording survives it.',
              'Hence the contradiction closes. The assumption that the list held every prime cannot stand. The primes are unbounded — and the wording is the lesson.',
            ],
            answer:
              'N = 30,030, N + 1 = 30,031; the licensed conclusion is “a prime factor not on the list”; the engine adds 30,031 = 59 × 509 — composite.',
          },
          {
            q: 'Five students each enrol in two of Biology, Chemistry, Maths and Physics. Build the clash graph. Find its triangles. Then decide whether two exam slots can ever suffice — drawing the decisive structure.',
            solution: [
              'Take the modelling step. The vertices are the four subjects. An edge joins two that share a student. Five edges: Biology–Chemistry, Biology–Maths, Biology–Physics, Chemistry–Maths, Chemistry–Physics.',
              'So, read the adjacencies. Biology carries the largest: Chemistry, Maths and Physics. Every pair except Maths–Physics clashes.',
              'Now, find the triangles. Biology, Chemistry and Maths clash pairwise. Biology, Chemistry and Physics clash pairwise. Two triangles, drawn below.',
              'Check the colouring question. A triangle is an odd cycle. An odd cycle cannot be 2-coloured. So the graph is not 2-colourable, and two slots never suffice.',
              'Hence three exam slots are forced. A triangle demands three colours, and three suffice here. The bipartite machinery belongs to chapter 6 and the Data Structures book — named only.',
            ],
            answer:
              'Five edges, two triangles — Biology–Chemistry–Maths and Biology–Chemistry–Physics; not 2-colourable, so three exam slots are forced.',
            figures: [
              {
                caption:
                  'The clash graph for the five enrolments. Four subject vertices, five edges. The two tinted triangles force three exam slots.',
                svg: alg1RClashTrianglesSvg(),
              },
            ],
          },
          {
            q: 'Design your drill week for this unit. Assign the three ladder rungs to days. Name what each rung drills. Then justify the order with the map’s edges.',
            solution: [
              'Take the ladder as drawn. L1 drills recall. L2 combines two seats per question. L3 owns the trades and the doorstep. One rung at a time, lowest first.',
              'So, days 1 and 2 ride L1. Write the censuses cold: the five properties, the CT four, the objects shelf. Recall is the cheapest rung. Every higher rung stands on it.',
              'Now, days 3 and 4 ride L2. Pair the invariant three steps with the 12-and-10 census. Pair the 30031 wording with its engine check. Pair the trace row with the update flag. Combination walks the map’s edges.',
              'Check day 5 on L3. Argue the four trades aloud. Find the clash-graph triangles. Price the doorstep. Ownership runs the return edge from audit back to proof.',
              'Hence the week climbs bottom to top, one rung a day. The census stays warm — the whole point of a completion review.',
            ],
            answer:
              'Days 1–2 the L1 recall rung; days 3–4 the L2 combination rung; day 5 the L3 ownership rung — recall, combine, own.',
            figures: [
              {
                caption:
                  'The drill-week ladder. L1 recall at the bottom, L2 combination in the middle, L3 ownership at the top. One rung a day, lowest first.',
                svg: alg1RDrillLadderSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep. At n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps. The $n \\lg n$ method costs 19,000,000. Price both methods on both laptops. Then hand the four numbers to chapter 2 as asymptotics-in-waiting.',
            solution: [
              'Take the rates. The fast laptop runs 10⁹ steps per second. The slow one runs 10⁸ — a factor of ten.',
              'So, the quadratic bill on the fast laptop. 1,000,000,000,000 steps at 10⁹ per second is 1,000 s — seventeen minutes.',
              'Now, the better method on the slow laptop. 19,000,000 steps at 10⁸ per second is 190 ms. The method beats the machine by four orders of magnitude.',
              'Check the losing corner. The same trillion steps at 10⁸ per second would run 10,000 s on the slow laptop. The wrong method is hopeless on either machine.',
              'Hence the doorstep. Chapter 2’s RAM model prices every step alike. Big-Oh names the growth classes. The counts become $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$. Growth, not gigahertz, decides.',
            ],
            answer:
              'Fast + quadratic: 1,000 s (seventeen minutes); slow + n lg n: 190 ms; quadratic on the slow laptop 10,000 s — the counts grow into $\\Theta(n^2)$ versus $\\Theta(n \\lg n)$ in chapter 2.',
            figures: [
              {
                caption:
                  'The doorstep strip. The unit’s priced counts on the left, and what each grows into in chapter 2 — from binary search to Big-Oh.',
                svg: alg1RDoorstepStripSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

