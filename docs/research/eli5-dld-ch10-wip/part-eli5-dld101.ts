export const blocks101a: Block[] = [
  {
    kind: 'heading',
    text: 'One page that holds the whole book',
  },
  {
    kind: 'para',
    text: 'This book began with the smallest honest thing a circuit can say. A wire is at one of two levels, and never anything else (1.1). The book ends with a machine that computes — registers feeding an arithmetic unit, and a controller sequencing the transfers between them. Now look at everything standing between those two sentences. It is a lot: ten chapters, fifty-two lessons — ch.1 with eight, ch.2 and ch.3 with five each, ch.4 through ch.7 with six, six, five and six, ch.8 and ch.9 with four each, and ch.10, this chapter, with three. This lesson is the first of the three. It is the map — and a map is a picture of the whole land, so this one is a picture of the whole book. It walks the book’s seven **layers** in order. A layer is one big stretch of the book that answers one big question. For each layer it says exactly two things. What the layer added. And what it honestly left for the next layer to finish.',
  },
  {
    kind: 'para',
    text: 'Is a layer the same thing as a chapter? No — a layer is a rung on a ladder. Two chapters can share one rung when they answer one question together. The census — a counted list the book can prove — runs like this: binary systems (ch.1), Boolean algebra (ch.2), simplification (ch.3), combinational design (ch.4-5), sequential logic (ch.6-7), the clockless edge (ch.8), the modern arc (ch.9) — and then, standing on all seven, the machine of ch.10. Why do two chapters share a rung? Look at the pairs. ch.4 and ch.5 both ask how to build combination, one at gate scale and one at block scale. ch.6 and ch.7 both ask what a circuit that remembers costs, one at circuit scale and one at system scale. Learn this census by heart now, while the book is still small. Can you say it out loud without peeking? The rest of this chapter — the craft census of 10.2, the doorstep machine of 10.3 — assumes you can produce it on demand.',
  },
  {
    kind: 'figure',
    caption: 'The book as seven stacked layers, like floors in a building: chapter numbers on the left, each layer’s addition on the right, one bridge arrow between every pair of layers, ending in the ch.10 chip — the assembly, not an eighth layer. Read it bottom to top. That is the order the floors were built in.',
    svg: dld101SevenLayerSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure the way you will read the whole lesson: bottom to top. Each band is one layer, coloured by its stretch of the book — blue for the foundations, violet for the craft, green for memory, amber for the honest edge, red for the modern arc. Now look at the arrows between the bands. They are the lesson’s real content. Each one is a **bridge sentence** — an honest statement of what the lower layer handed up and what it could not finish. The sections that follow simply say all seven bridge sentences out loud, with the lesson numbers attached. By the end, the stack stops being a table of contents. It becomes a **reading order**: a dependency chain you can audit, and an exam shape you can predict.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why seven, not ten',
    text: 'Because layers are questions, not chapters. One question — what can a signal say? — takes ch.1 eight lessons to answer in full. Another — what happens when you remove the clock? — takes ch.8 only four. So count the questions, not the chapters, and the layer census falls out as the honest shape of the subject: binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc, then the machine. Seven rungs, ten chapters, fifty-two lessons. In five-year-old words: each layer is one big question the book answers, and the answers stack up like blocks in a tower — every new block sits on the ones below it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Layer',
        def: 'One rung of the map. It is a stretch of the book that answers one question and hands the next question to the rung above. Seven layers carry the whole book; ch.10 assembles rather than adds.',
      },
      {
        term: 'Bridge sentence',
        def: 'The map’s unit of reasoning. It is one honest sentence saying what a layer added and what it left unfinished. Every arrow in the layer figure is a bridge sentence waiting to be said aloud.',
      },
      {
        term: 'Census',
        def: 'A counted summary the book can prove. Counting it is like counting your toys before bedtime: the fifty-two-lesson table of contents, the $2^k$-cell count of the map, the gate list of 2.4. This lesson argues mostly in censuses.',
      },
      {
        term: 'Reading order',
        def: 'The map’s deepest claim. The layers form a dependency chain — each assumes the one below, like socks before shoes — so the book reads in exactly one direction: bottom to top.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'One word on how the next sections work, so nothing can surprise you. Each stretch of the map gets the same treatment three times over. The layer’s lessons are named with their numbers. Its flagship craft is shown in one worked line. Its bridge sentence closes the section. The section after those assembles all the layers into a single machine diagram — the lesson’s flagship figure. The close argues that the map is a reading order rather than a convention, then hands you to 10.2’s craft census and 10.3’s doorstep. Can you guess the finish line? If, at the end, you can say every bridge sentence from memory and mean it, you own the book. The two remaining lessons of the chapter only test that ownership.',
  },
  {
    kind: 'heading',
    text: 'Layers one and two — wires you can count, and their algebra',
  },
  {
    kind: 'para',
    text: 'Begin at the bottom rung, because everything above stands on it. Lesson 1.1 made the book’s first promise: a signal is at one of two levels — and never anything else. Think of a light switch at home. It is on or off. Nothing in between. That restraint is not a limitation; it is the source of all the value. A wire that can hold only two values is a wire you can count on, and a bundle of such wires is a number. Chapter 1 spent its eight lessons making the countable wire useful. 1.2 gave bases, so four wires can name ten as 1010. 1.3 gave complements, so subtraction can ride the adder. 1.4 gave floating point, so the same wires carry magnitudes. 1.5 gave parity, so a flipped bit announces itself. 1.6 gave codes, so a bundle can mean a digit, a letter, or a command. The bridge out of layer 1 is one clause: the two levels make signals arithmetic-safe — but nothing yet governs the arithmetic.',
  },
  {
    kind: 'para',
    text: 'The layer’s craft fits in one worked line. Want to subtract 3 from 7 in 4-bit two’s complement? Do it in two small steps. First negate the 3: invert 0011 to 1100 and add 1, giving 1101. Then add: $0111 + 1101 = (1)0100$. The leading carry is discarded by the method’s own rule, and 0100 reads as 4, which is $7 - 3$. The same craft negates any nibble on demand — the two’s complement of 0101 is 1011, and the two’s complement of 1010 is 0110. Every bit of that paragraph is layer 1’s arithmetic. Every later chapter assumes you can do it in your sleep. That is what a foundation is: not the easiest material, just the material you are never allowed to think about again.',
  },
  {
    kind: 'para',
    text: 'Layer 2 is the law. Lesson 2.1 laid down Huntington’s postulates — six of them, arranged in pairs. Every one is stated in two forms: once for the join $+$ and once for the meet $\\cdot$. And there is a guarantee: the dual of every postulate is also a postulate. Lesson 2.2 turned that pairing into the duality craft. Prove any theorem. Swap $+$ with $\\cdot$ and 0 with 1 throughout. You have now proved the theorem’s twin for free. Lesson 2.4 counted the gates: AND, OR and NOT as voltages. That census is the moment the book crossed from mathematics into engineering. The algebra became physical — something a breadboard can obey. The table below is our own arrangement of the six, in the join–meet pairs the pins describe.',
  },
  {
    kind: 'table',
    caption: 'Huntington’s postulates (2.1) in join–meet pairs — our arrangement. Swap + with · and 0 with 1, and every row reads its own twin. That is why the dual of every postulate is also a postulate. P6 is layer 1 returning: the alphabet is the two levels of 1.1.',
    head: ['Postulate', 'Join form (+)', 'Meet form (·)'],
    rows: [
      ['P1 · closure', '$x + y$ is a level again', '$x \\cdot y$ is a level again'],
      ['P2 · identity', '$x + 0 = x$', '$x \\cdot 1 = x$'],
      ['P3 · commutative', '$x + y = y + x$', '$x \\cdot y = y \\cdot x$'],
      ['P4 · distributive', '$x + y \\cdot z = (x + y)(x + z)$', '$x(y + z) = x \\cdot y + x \\cdot z$'],
      ['P5 · complement', "$x + x' = 1$", "$x \\cdot x' = 0$"],
      ['P6 · two levels', 'the alphabet holds 0 and 1', 'with $0 \\neq 1$ — 1.1 again'],
    ],
  },
  {
    kind: 'para',
    text: 'Now watch the duality craft work once, because the whole chapter leans on it. Take a theorem from 2.2’s shelf — the domination law in its join form: $x + 1 = 1$. Swap $+$ for $\\cdot$ and 1 for 0, and the meet form appears: $x \\cdot 0 = 0$. Also a law. Also provable. Free of charge. The gate census of 2.4 makes the pair physical. An OR gate with one input tied high outputs high forever. An AND gate with one input tied low outputs low forever. Two theorems, two wiring facts, one swap. So duality is not a curiosity of the algebra. It is a theorem factory — and it is why every minimisation rule in layer 3 comes in symmetric pairs.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Huntington, 1904',
    text: 'The six postulates are older than every gate in this book. E. V. Huntington published the axiomatisation in 1904, when a switching circuit was a switch and a relay. So the map’s order is not pedagogy alone. The law really did come first, and the hardware grew up underneath it. By the time 2.4’s census made the algebra physical, every postulate already had a wire waiting for it.',
  },
  {
    kind: 'para',
    text: 'What did layer 2 leave unfinished? Two things — and they are the same thing. The algebra knows nothing of size. A circuit with four inputs has sixteen rows in its truth table, and Huntington’s laws will not tell you that sixteen is already a lot of law to check by hand. And the algebra knows nothing of time. No postulate mentions delay. A wire that is lawful at the end of the day may still be unlawful for a nanosecond on the way. Lawful but large: that is the state of the book at the end of ch.2. Making large lawful things small is the next layer’s whole job — and it is done by drawing a picture.',
  },
  {
    kind: 'heading',
    text: 'Layers three and four — the craft of building combination',
  },
  {
    kind: 'para',
    text: 'Layer 3 turns algebra into craft by drawing it. The map method (3.1-3.2) takes a function’s truth table and lays the rows out as cells, like a board game with every move printed. A k-variable map holds $2^k$ cells — eight for three variables, sixteen for four, thirty-two for five, drawn as two sixteen-cell layers. Adjacent cells differ in one variable. And the wrap law of 3.1 makes the drawing a torus: cells on opposite edges are neighbours, and so are the four corners. Then the grouping law does the minimisation by counting: a group of $2^g$ cells eliminates g variables — a pair kills one, a quad kills two, an octuple kills three. The bigger the circle you draw, the fewer labels you need. NAND and NOR universality (3.3) said one gate type suffices to build anything. Don’t-cares (3.4) said some cells are free to be either value, and freedom is fuel. The bridge out of layer 3: the map makes small what the algebra made lawful. But small circuits are still answers, and nobody has yet asked how to ask the questions.',
  },
  {
    kind: 'formula',
    name: 'The grouping law',
    latex: '2^{g}\\ \\text{cells in one group} \\;\\Rightarrow\\; g\\ \\text{variables eliminated}',
    note: 'The whole of 3.2 in one line. One cell keeps all k variables. Two cells kill one variable. Four kill two. Eight kill three. Sixteen kill four. The map’s arithmetic is just counting powers of two — the census layer 1 taught, now drawn as a picture.',
  },
  {
    kind: 'derivation',
    title: 'The flagship map, made small',
    statement: 'Minimize the pinned flagship $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$ and read off exactly what the map killed.',
    steps: [
      {
        label: 'Count the census',
        formula: 'k = 4 \\Rightarrow 2^{4} = 16\\ \\text{cells}',
        explanation: 'A 4-variable map holds sixteen cells, one per minterm. The eight listed minterms are the 1-cells. The other eight are 0-cells. Nothing can be eliminated until cells are grouped.',
      },
      {
        label: 'Spot the two groups',
        formula: 'm(0,2,8,10)\\ \\text{and}\\ m(5,7,13,15)',
        explanation: 'One 4-cell group sits on the map’s corners and edges — cells 0, 2, 8 and 10. It is lawful only because 3.1’s wrap law makes edges and corners adjacent. The second 4-cell group, cells 5, 7, 13 and 15, sits squarely inside the map.',
      },
      {
        label: 'Apply the grouping law',
        formula: 'g = 2 \\Rightarrow A, C\\ \\text{eliminated}',
        explanation: 'Each group of $2^2 = 4$ cells eliminates $g = 2$ variables. Both groups kill the same pair, A and C. That is why the answer can drop to two literals.',
      },
      {
        label: 'Write the two-literal answer',
        formula: "F = B'D' + BD",
        explanation: 'The wrapped group reads $B’D’$. The inner group reads BD. The sum of the two groups is the whole function — no 1-cell is left uncovered, and no group can be enlarged.',
      },
    ],
    result: "Hence $F = B'D' + BD$ — four variables collapsed into a two-variable statement. Read as a single gate, that is $F = B \\odot D$ (B XNOR D), engine-verified on all sixteen rows. The map's census, grouping law and wrap law, working as one craft.",
  },
  {
    kind: 'para',
    text: 'Layer 4 turns method into discipline. The six-step procedure of 4.1 is the book’s assembly line: spec to table, table to expression, expression to map, map to circuit, circuit to verification. Its worked objects fill the chapter. The adders of 4.2 — the half-adder, with its sum $A \\oplus B$ and carry $A \\cdot B$, is the two-gate seed of every adder chain, and it returns as this lesson’s walking example. The shift-and-add multipliers of 4.3. The converters of 4.4. The XOR craft of 4.5. The discipline matters more than any single object. It is a procedure a stranger can repeat, check, and trust. That is exactly what makes it automatable in layer 7 — and worth automating.',
  },
  {
    kind: 'algorithm',
    title: 'The six-step design discipline (4.1)',
    lines: [
      { code: 'fix the inputs and outputs from the spec', note: 'step 1 — a spec sentence names the pins' },
      { code: 'derive the truth table', note: 'step 2 — every input combination earns a row' },
      { code: 'write the sum of products', note: 'step 3 — the table reads off as minterms' },
      { code: 'minimize on the map', note: 'step 4 — the grouping law of 3.2 does the shrinking' },
      { code: 'draw the two-level circuit', note: 'step 5 — AND plane into OR plane, or NAND-only by 3.3' },
      { code: 'verify against the table', note: 'step 6 — the table you began from is the test; 9.3 will automate exactly this' },
    ],
  },
  {
    kind: 'para',
    text: 'Chapter 5 completes the layer with a shelf of larger blocks — the MSI census. Picture a shelf of ready-made toys, each built once and reused forever. Decoders turn an address into a one-hot line. Multiplexers turn selection into routing, and 5.2’s law is the shelf’s theorem: any function of n + 1 variables is reachable from an n-variable multiplexer. Comparators answer the order question — is A below B? And 5.4’s ROM and PLA store the truth table itself: logic as memory, a phrase to hold onto. The shelf matters for two opposite reasons. Downward, it is honest reuse — each block is layer-4 combination designed once by the six steps and then banked. Upward, it is foreshadowing — a ROM that stores a function’s table is one step from the LUT of 9.2, where the whole map layer lives again as addressed bits.',
  },
  {
    kind: 'table',
    caption: 'The MSI census of layer 4 — combinational building blocks that the assembled data path will bolt together. Every one of them is stateless. Present inputs decide present outputs, and the past is invisible.',
    head: ['Block', 'Lesson', 'What it gives the data path'],
    rows: [
      ['decoder', 'ch.5', 'one-hot selection from an address'],
      ['multiplexer', '5.2', 'the law: any function of n + 1 variables from an n-variable mux'],
      ['comparator', 'ch.5', 'the order question — is A below B?'],
      ['ROM · PLA', '5.4', 'the truth table stored — logic as memory'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One census, three readings',
    text: 'Count it once, read it three ways. A 4-variable map lays out $2^4 = 16$ cells. 5.2’s law reaches a 4-variable function with an 8-input, 3-select multiplexer. And 9.2’s LUT will store a 4-input function as $2^4 = 16$ addressed bits. Geometry in layer 3. Routing in layer 4. Memory in layer 7. One power-of-two census wearing three costumes. The modern arc’s punchline is that the costumes are the same suit.',
  },
  {
    kind: 'para',
    text: 'What layer 4 leaves is stated in one word: statelessness. Every block in the census is a pure function — present inputs determine present outputs, and yesterday is invisible. The ROM of 5.4 flirts with memory, since it stores a pattern, but it cannot change what it stores while running. A machine that computes must remember where it is. Which operand came first? Which step is next? What is the running total? Layer 5 supplies exactly that, and pays for it with the book’s first genuine engineering trade — a price measured in nanoseconds. Before climbing, notice what the stack has become. Signals that count. Laws that govern. Drawings that shrink. Procedures that repeat. Everything a computer is will be built from those four abilities plus one more, which arrives with the next layer.',
  },
]

// ==================== seat 101 — part-dld101-b.ts ====================

function dld101LayerDetailSvg(): string {
  const boxes: { x: number; lines: [string, string, string][] }[] = [
    {
      x: 60,
      lines: [
        ['flip-flop', '#1e293b', 'bold'],
        ['ch.6.1 — one bit of state', '#64748b', 'plain'],
        ['held by feedback', '#64748b', 'plain'],
        ['edge-clocked', '#64748b', 'plain'],
      ],
    },
    {
      x: 300,
      lines: [
        ['register', '#1e293b', 'bold'],
        ['ch.7.1 — n bits', '#64748b', 'plain'],
        ['clocked as one word', '#64748b', 'plain'],
        ['the bus rides it (7.4)', '#64748b', 'plain'],
      ],
    },
    {
      x: 540,
      lines: [
        ['register transfer', '#1e293b', 'bold'],
        ['ch.7.4 — the notation', '#64748b', 'plain'],
        ['ACC ← ACC + MDR', '#1e293b', 'plain'],
        ['the sentence the CU speaks', '#64748b', 'plain'],
      ],
    },
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 340" role="img" aria-label="Layer five blown up: a frame around the sequential-logic layer of chapters six and seven showing the chain flip-flop to register to register transfer, with the layer’s other lessons listed beneath.">`)
  parts.push(`<defs><marker id="dld101bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<rect x="30" y="36" width="700" height="288" rx="10" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="50" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">LAYER 5 — the circuit that remembers (ch.6-7)</text>`)
  parts.push(`<text x="730" y="60" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">from below: ch.3-5's gates</text>`)
  boxes.forEach((B) => {
    parts.push(`<rect x="${B.x}" y="100" width="160" height="110" rx="6" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-width="1.5"/>`)
    B.lines.forEach((L, j) => {
      const fy = 132 + j * 19
      const weight = L[2] === 'bold' ? ' font-weight="600" font-size="13"' : ' font-size="10.5"'
      parts.push(`<text x="${B.x + 15}" y="${fy}" font-family="ui-sans-serif, system-ui, sans-serif"${weight} fill="${L[1]}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${L[0]}</text>`)
    })
  })
  parts.push(`<line x1="224" y1="155" x2="296" y2="155" stroke="#059669" stroke-width="1.5" marker-end="url(#dld101bArrow)"/>`)
  parts.push(`<text x="260" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">banked: 6.4</text>`)
  parts.push(`<text x="260" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">counts them</text>`)
  parts.push(`<line x1="464" y1="155" x2="536" y2="155" stroke="#059669" stroke-width="1.5" marker-end="url(#dld101bArrow)"/>`)
  parts.push(`<text x="500" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">named moves:</text>`)
  parts.push(`<text x="500" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">the 7.4 craft</text>`)
  parts.push(`<text x="60" y="252" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">also on this layer — 6.2 the analysis discipline · 6.3 state assignment · 6.4 the counter procedure</text>`)
  parts.push(`<text x="60" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">7.2 the 200-vs-70 ns law · 7.3 the memory unit · 7.5 the mod-6 timing audit</text>`)
  parts.push(`<text x="60" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b">what the layer hands upward: state — the machine can now remember where it is</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function dld101AxiomGateSvg(): string {
  const tags: { c: string; l1: string; l2: string }[] = [
    { c: '#64748b', l1: 'P1 · closure — the gate’s answer', l2: 'is a level again, not a third thing' },
    { c: '#2563eb', l1: 'P2 · identity — A·1 = A: an', l2: 'enabled pin passes through' },
    { c: '#2563eb', l1: 'P3 · commutative — A·B = B·A:', l2: 'the crossed input pins are lawful' },
    { c: '#7c3aed', l1: 'P4 · distributive — the sum', l2: 'rides as a distributed A′B + AB′' },
    { c: '#7c3aed', l1: 'P5 · complement — A·A′ = 0 and', l2: 'A + A′ = 1: the primes are lawful' },
    { c: '#64748b', l1: 'P6 · two levels — the alphabet', l2: 'holds 0 and 1, 0 ≠ 1 — 1.1 again' },
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 356" role="img" aria-label="The axioms under the gates: a half-adder drawn as an XOR gate and an AND gate with inputs A and B, outputs sum and carry, and the six postulates P1 to P6 annotated as tags on the right.">`)
  parts.push(`<text x="30" y="28" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">the half-adder — two gates of 2.4's census, six postulates of 2.1 beneath</text>`)
  parts.push(`<text x="48" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">A</text>`)
  parts.push(`<text x="48" y="160" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">B</text>`)
  parts.push(`<line x1="60" y1="112" x2="272" y2="112" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<line x1="60" y1="156" x2="272" y2="156" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<circle cx="150" cy="112" r="3" fill="#1e293b"/>`)
  parts.push(`<circle cx="210" cy="156" r="3" fill="#1e293b"/>`)
  parts.push(`<path d="M 150,112 V 256 H 280" fill="none" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 210,156 V 228 H 280" fill="none" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 280 92 C 314 98 344 112 368 134 C 344 156 314 170 280 176 C 294 158 294 110 280 92 Z" fill="#7c3aed" fill-opacity="0.15" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 270 92 C 284 110 284 158 270 176" fill="none" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 280 214 L 326 214 A 39 39 0 0 1 326 292 L 280 292 Z" fill="#2563eb" fill-opacity="0.15" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="318" y="193" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">XOR — the sum gate</text>`)
  parts.push(`<text x="322" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">AND — the carry gate</text>`)
  parts.push(`<line x1="368" y1="134" x2="440" y2="134" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="448" y="139" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">S = A ⊕ B</text>`)
  parts.push(`<line x1="365" y1="253" x2="440" y2="253" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="448" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">C = A · B</text>`)
  tags.forEach((T, i) => {
    const y = 64 + i * 48
    parts.push(`<rect x="540" y="${y}" width="204" height="40" rx="4" fill="${T.c}" fill-opacity="0.06" stroke="${T.c}" stroke-width="1.2"/>`)
    parts.push(`<text x="550" y="${y + 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${T.l1}</text>`)
    parts.push(`<text x="550" y="${y + 31}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${T.l2}</text>`)
  })
  parts.push(`<text x="60" y="338" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">two gates of 2.4's census — every row they compute is a theorem of 2.1's six postulates</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks101b: Block[] = [
  {
    kind: 'heading',
    text: 'Layer five — the circuit that remembers',
  },
  {
    kind: 'para',
    text: 'Layer 5 begins with a move that used to be forbidden: feed a circuit’s output back to its own input. Combination (layer 4) plus feedback (the move layer 4 never made) is memory. 6.1’s **flip-flop** is the box that does it. It holds one bit indefinitely, like one cubby that keeps one yes-or-no note. It changes its bit only on a clock edge. And it does so with gates you already own: cross-coupled latches built from the NAND pairs of 2.4’s census. The bridge from below is exact, and it is the map’s favourite kind of bridge: nothing new is invented, yet something new emerges. The flip-flop is layer-4 combination wrapped in a loop. Its excitation equations — the gates that steer it to its next state — are minimised by layer 3’s map, exactly as the six steps of 4.1 demand. What emerges is **state**: a circuit’s ability to remember where it is.',
  },
  {
    kind: 'para',
    text: 'Why does memory need a clock at all? Here is the trouble. Raw feedback makes a flop’s next value a function of its own present value at every instant — a circuit arguing with itself at the speed of its own delay. 6.1’s answer is edge-triggering. The flip-flop samples its inputs only at the clock’s edge, and between edges it holds. So the clock is not an ornament of layer 5. It is a load-bearing wall. Every promise the layer makes — a clean state transition, a register that updates all at once, a counter that steps in order — is a promise the clock underwrites. Hold that thought for two sections, because ch.8 removes the wall on purpose and watches what breaks.',
  },
  {
    kind: 'para',
    text: 'Why do chapters 6 and 7 share one rung? Because they ask one question in two voices: what does memory cost? Chapter 6 answers in circuit terms — the flip-flop, the state diagram, the code a state lives on. Chapter 7 answers in system terms — banks of flip-flops as **registers**, banks of registers as memory, and the transfers between them timed by the clock. The five lessons of ch.6 and the six of ch.7 are one craft at two scales. The map insists you see them as one: the transfer line you will write in 9.1’s HDL is meaningless unless both halves are already yours.',
  },
  {
    kind: 'para',
    text: 'Two disciplines grow around the new state. Analysis (6.2) runs the design procedure backwards: from a wired circuit, recover the state diagram it secretly implements — the same skill the control unit of our assembled machine will need, at machine scale. State assignment (6.3) chooses the codes: how many bits per state, which binary words to spend, and what to do with the words left over. Counter design (6.4) is the six steps of 4.1 run forwards from a count instead of a table. Pick the used states. Assign codes. Derive the excitation for each flip-flop. Minimise on the map of layer 3. Wire the cells of 6.1. The discipline did not change when memory arrived; it gained a column.',
  },
  {
    kind: 'para',
    text: 'Chapter 7 banks the bits. A register (7.1) is n flip-flops clocked as one word. The **accumulator** of our data path is a bank of 6.1’s cells sharing one clock edge — and everything 7.1 taught about shifting, loading and holding is that bank’s instruction set. The memory unit (7.3) is the register’s big brother: an address in, a word out, the read micro-operation answered by the register file’s census. And register-transfer notation (7.4) is the layer’s quiet revolution. The sentence ACC ← ACC + MDR names an entire circuit in one line — a source, an operation, a destination. That notation is the direct ancestor of 9.1’s RTL. When you write HDL, you are writing 7.4 with a keyboard. The map says so now, so that ch.9 will feel like a homecoming rather than a new subject.',
  },
  {
    kind: 'para',
    text: 'The layer’s price is time, and the book states it as a law. A ripple counter walks its carry from flip-flop to flip-flop like a bucket line — people passing buckets hand to hand. Simple wiring, no common clock. But the delays stack: about 200 ns to settle in the census example. Its synchronous cousin clocks every flip-flop together and waits only for the slowest single stage — about 70 ns. Ripple is simpler to build. Synchronous is faster to settle. That is the 200-vs-70 law, and it is the first trade in the book where “it works” is not enough — you must also ask “when?”. Every timing question in the rest of the book, down to the synthesis report of 9.3, is this one law with different constants.',
  },
  {
    kind: 'formula',
    name: 'The ripple-versus-synchronous law',
    latex: 't_{\\text{ripple}} \\approx 200\\ \\text{ns} \\;\\gg\\; t_{\\text{sync}} \\approx 70\\ \\text{ns}',
    note: 'Simplicity in the wiring against speed in the settle — that is the trade the whole discipline prices. The same arithmetic reappears at gate scale in 9.3’s timing report. A path through one inverter (1.2 ns), two AND stages (2.4 ns each) and a register setup (0.8 ns) totals 6.8 ns.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unused states are uninitialised futures',
    text: 'A circuit with more codes than states has states it never intends. And a power-on glitch does not know which states are intended. So an unused state is not a saving. It is an uninitialised future that must be herded back to the used set, usually by a reset path. The counter census below counts the used states. The honest design also counts the unused ones.',
  },
  {
    kind: 'para',
    text: 'The layer’s flagship audit is the mod-6 counter of 7.5. A binary mod-6 uses six states, 000 through 101, and needs three flip-flops — because two hold only four states and $\\lceil \\log_2 6 \\rceil = 3$ — leaving 110 and 111 as the unused pair. The banked ch.7 cousin, the mod-6 Johnson counter, even has a stuck pair, 010 ↔ 101, cured by a forced reset. That is the honest lesson: the cure is part of the design, not an afterthought. The exercises return to this counter with the map in hand. The unused states enter the excitation tables as 3.4’s don’t-cares. So the minimisation gets cheaper precisely where the risk was hiding.',
  },
  {
    kind: 'table',
    caption: 'Layer five’s census — the five lessons of ch.6 and the six of ch.7. Every one shows up again on the assembled data path of section six.',
    head: ['Craft', 'Lesson', 'What it adds to the machine'],
    rows: [
      ['flip-flop', '6.1', 'one bit, held by feedback, changed on the clock edge'],
      ['analysis', '6.2', 'from wired circuit back to state diagram — the controller’s skill'],
      ['state assignment', '6.3', 'states to codes — and what to do with the words left over'],
      ['counter design', '6.4', 'the six steps run forwards from a count'],
      ['register', '7.1', 'n flip-flops clocked as one word'],
      ['settle-time trade', '7.2', 'ripple ~200 ns against synchronous ~70 ns'],
      ['memory unit', '7.3', 'the register’s big brother — address in, word out'],
      ['register transfer', '7.4', 'the ← notation that grows into 9.1’s RTL'],
      ['mod-6 audit', '7.5', 'the timing example the whole census reuses'],
    ],
  },
  {
    kind: 'para',
    text: 'Layer five’s bridge sentence, said plainly: it added memory — the machine can now remember where it is — and it left a load-bearing assumption exposed: the clock. Every register, every transfer, every micro-operation of 7.4 assumes one global heartbeat that everyone can hear. Remove the clock, and the feedback that made memory possible becomes the hazard that makes machines lie. The next layer removes it deliberately, on a small scale, to find out exactly what the clock had been paying for. The answer is why the modern arc’s tools check timing before anything else.',
  },
  {
    kind: 'heading',
    text: 'Layers six and seven — the honest edge and the modern arc',
  },
  {
    kind: 'para',
    text: 'Chapter 8 is the book’s honest chapter. Remove the clock (8.1) and you remove the coordinator that made layer 5 safe. Signals now race, and whichever path is shortest wins. Races and hazards (8.2) are the resulting pathologies, and a hazard is worth seeing once in slow motion. A static-1 hazard is a spurious glitch on an output that should be steady. Watch it happen. An input changes. The short path carries the news quickly. The long path arrives a few gate delays late. For that gap, the output — which should read 1 throughout — dips to 0, because neither path’s contribution covers the interval. The machine is not broken. It is merely faster than its own arithmetic, and it lies for a nanosecond.',
  },
  {
    kind: 'para',
    text: 'The cure is not mystery but method. Analysis (8.3) finds the offending path pairs. Redundant grouping — an extra term that holds the output steady across the transition — closes the gap. Notice what the cure is made of: it is the grouping law of 3.2, applied to a timing problem. And notice where the map places this chapter: above the stack, not beside it. Asynchronous design is not an alternative to the seven layers. It is the seven layers with the safety net removed — which is exactly why it is the discipline’s stress test. Every hazard 8.3 finds is minimised by the same map, built from the same 2.4 gates, obeying the same P1-P6. The audit’s verdict — keep the clock, but time everything — is the trade that makes the modern arc’s tools necessary rather than merely convenient.',
  },
  {
    kind: 'para',
    text: 'Chapter 9 is the modern arc: the book’s layers re-entered at industrial scale. HDL and RTL (9.1) take 7.4’s transfer notation and make it a language. You describe registers and the transfers between them — not gates. And the description is simultaneously the spec, the schematic and the input to the tools. The programmable ladder (9.2) climbs from the one-time-programmable device to the FPGA. Its top rung is the LUT law: an n-input function is a $2^n$-bit memory read by an n-bit address. Any function. Any truth table. Stored rather than built. If that sentence felt familiar, it should: 5.4’s ROM said it first at the block level, and the LUT is the census scaled down to the cell.',
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: 'n\\ \\text{inputs} \\;\\Rightarrow\\; 2^{n}\\ \\text{stored bits} \\;\\Rightarrow\\; \\text{any function of } n\\ \\text{variables}',
    note: 'The map of 3.1 and the LUT of 9.2 are one census read two ways. The k-variable map’s $2^k$ cells and the n-input LUT’s $2^n$ bits count the same rows. The tool that “does the minimisation for you” is doing 3.2’s craft at this scale.',
  },
  {
    kind: 'para',
    text: 'Say the census echo out loud, because it is the arc’s punchline. Take a 4-variable function. The map lays out $2^4 = 16$ cells. 5.2’s mux law reaches it with an 8-input, 3-select multiplexer. The LUT stores it as $2^4 = 16$ addressed bits. Geometry, routing, memory — the same table in three costumes, as the earlier insight promised. The modern arc did not replace the craft layers; it stored them. When the tool reports “four LUTs, one carry chain”, it is quoting 3.2’s grouping law and 4.2’s adder architecture back to you in its own dialect.',
  },
  {
    kind: 'para',
    text: 'The synthesis flow (9.3) is the six-step discipline of 4.1, automated end to end. RTL in. Elaborate and lint. A netlist of LUTs out. Place and route on the fabric. Timing closure. Bitstream. Verification on a testbench. The step that gives the flow its teeth is timing closure: the tool totals every register-to-register path and compares it to the clock’s budget. The census’s own witness is a path through one inverter at 1.2 ns, two 2-input AND stages at 2.4 ns each, and a register setup at 0.8 ns — a 6.8 ns total that passes or fails the design. That is the 200-vs-70 law again, priced per path, with the machine doing the bookkeeping you once did by hand.',
  },
  {
    kind: 'algorithm',
    title: 'The synthesis flow (9.3)',
    lines: [
      { code: 'write the RTL — registers and transfers', note: '9.1’s language; 7.4’s notation grown up' },
      { code: 'elaborate and lint', note: 'the tool checks the description is a machine at all' },
      { code: 'synthesize to a netlist of LUTs', note: 'the grouping law of 3.2 runs inside this step' },
      { code: 'place and route the fabric', note: 'the 9.2 ladder’s top rung, now a map of cells' },
      { code: 'close timing against the budget', note: 'the 6.8 ns witness pattern: 1.2 + 2.4 + 2.4 + 0.8' },
      { code: 'program the bitstream and verify', note: 'simulation against the table — 4.1’s step six, automated' },
    ],
  },
  {
    kind: 'para',
    text: 'Verification is the flow’s conscience, and it deserves its own paragraph because it is where the disciplines all meet. A testbench is 4.1’s step six with a clock generator attached. Drive the inputs. Watch the outputs. Compare against the truth table the spec began from. Simulation catches the wrong function. The timing report catches the wrong physics: it prints the 6.8 ns-style budget per path, with a slack column that says how close each register pair came to failing. Nothing here is new law. The tool is doing 3.2’s minimisation, 4.1’s verification and 7.2’s timing arithmetic — at speed, with perfect bookkeeping, and without getting tired. That is what “modern” means in this book: not new law, but old law kept automatically.',
  },
  {
    kind: 'para',
    text: 'Layer seven’s bridge: it added a description craft — the ability to say the machine in a language a tool can check — and it left nothing below unfinished. That is why ch.9 is the last rung. The HDL does not repeal the algebra. The LUT does not repeal the map. The flow does not repeal the discipline. Every one of them is the layers below, automated. What remains is not another layer but an assembly: put the whole stack on one page, look at it, and ask what it all was for. That page is the next section’s figure. And the answer to the question is the one that opened the book — a machine that computes.',
  },
]

// ==================== seat 101 — part-dld101-c.ts ====================

// Seat 10.1 part c — 'The Map: from Axioms to Data Paths', the LAST third
// (arc sections 6-7): the assembled data path and its walk, the three
// vertical bridges, the close. Registry: dld101DataPathSvg() is defined in
// part a; dld101LayerDetailSvg() and dld101AxiomGateSvg() are defined in
// part b — all three are CALLED here. dld101ReadingOrderSvg() is this part's
// own builder. The orchestrator inlines the three parts together.

function dld101ReadingOrderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const chips: { ch: string; name: string[]; add: string | null; color: string; dashed?: boolean }[] = [
    { ch: 'ch.1', name: ['binary systems'], add: 'countable wires', color: '#2563eb' },
    { ch: 'ch.2', name: ['Boolean algebra'], add: 'the six laws', color: '#2563eb' },
    { ch: 'ch.3', name: ['simplification'], add: 'the picture', color: '#7c3aed' },
    { ch: 'ch.4-5', name: ['combinational', 'design'], add: null, color: '#7c3aed' },
    { ch: 'ch.6-7', name: ['sequential', 'logic'], add: null, color: '#059669' },
    { ch: 'ch.8', name: ['clockless edge'], add: 'the audit', color: '#d97706' },
    { ch: 'ch.9', name: ['modern arc'], add: 'HDL and flow', color: '#dc2626' },
    { ch: 'ch.10', name: ['the machine'], add: 'the assembly', color: '#64748b', dashed: true },
  ]
  const bridges: { label: string; text: string; color: string }[] = [
    { label: 'L1 → L2', color: '#2563eb', text: 'the two levels make signals arithmetic-safe — nothing yet governs the arithmetic' },
    { label: 'L2 → L3', color: '#2563eb', text: 'the laws make circuits lawful but large — the map makes them small' },
    { label: 'L3 → L4', color: '#7c3aed', text: 'small circuits are still answers — nobody has yet asked how to ask the questions' },
    { label: 'L4 → L5', color: '#7c3aed', text: 'every block is stateless — a machine that computes must remember where it is' },
    { label: 'L5 → L6', color: '#059669', text: 'every register assumes one global heartbeat — remove it and memory becomes hazard' },
    { label: 'L6 → L7', color: '#d97706', text: 'keep the clock, but time everything — the tools are now necessary, not optional' },
    { label: 'L7 → ch.10', color: '#dc2626', text: 'nothing below is left unfinished — what remains is an assembly, not an eighth layer' },
  ]
  const marker: Record<string, string> = {
    '#2563eb': 'dld101cArrA',
    '#7c3aed': 'dld101cArrB',
    '#059669': 'dld101cArrC',
    '#d97706': 'dld101cArrD',
    '#dc2626': 'dld101cArrE',
  }
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 324" role="img" aria-label="The map as a reading order: seven layer chips read left to right — binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc — ending at the dashed chapter-ten machine, with one honest bridge sentence per arrow listed beneath.">`)
  parts.push(`<defs><marker id="dld101cArrA" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="dld101cArrB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker><marker id="dld101cArrC" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="dld101cArrD" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker><marker id="dld101cArrE" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="440" y="24" text-anchor="middle" font-family="${sans}" font-size="11" fill="${muted}">the dependency chain as a reading order — seven rungs, seven bridges, one machine</text>`)
  chips.forEach((C, i) => {
    const x = 16 + i * 108
    const dash = C.dashed ? ' stroke-dasharray="5 3"' : ''
    const fillOp = C.dashed ? '0.06' : '0.12'
    parts.push(`<rect x="${x}" y="48" width="92" height="56" rx="8" fill="${C.color}" fill-opacity="${fillOp}" stroke="${C.color}" stroke-width="1.5"${dash}/>`)
    parts.push(`<text x="${x + 46}" y="63" text-anchor="middle" font-family="${sans}" font-size="9" fill="${muted}">${C.ch}</text>`)
    if (C.name.length === 1) {
      parts.push(`<text x="${x + 46}" y="82" text-anchor="middle" font-family="${sans}" font-size="10" font-weight="600" fill="${ink}" ${halo}>${C.name[0]}</text>`)
      if (C.add) {
        parts.push(`<text x="${x + 46}" y="96" text-anchor="middle" font-family="${sans}" font-size="9" fill="${muted}">${C.add}</text>`)
      }
    } else {
      parts.push(`<text x="${x + 46}" y="80" text-anchor="middle" font-family="${sans}" font-size="10" font-weight="600" fill="${ink}" ${halo}>${C.name[0]}</text>`)
      parts.push(`<text x="${x + 46}" y="93" text-anchor="middle" font-family="${sans}" font-size="10" font-weight="600" fill="${ink}" ${halo}>${C.name[1]}</text>`)
    }
    if (i < 7) {
      const c = chips[i].color
      parts.push(`<line x1="${x + 94}" y1="76" x2="${x + 104}" y2="76" stroke="${c}" stroke-width="1.5" marker-end="url(#${marker[c]})"/>`)
    }
  })
  parts.push(`<text x="16" y="140" font-family="${sans}" font-size="10.5" fill="${muted}">the seven bridge sentences — one honest line per arrow: what each layer added, and what it honestly left</text>`)
  bridges.forEach((B, i) => {
    const y = 162 + i * 21
    parts.push(`<circle cx="24" cy="${y - 3.5}" r="3.5" fill="${B.color}"/>`)
    parts.push(`<text x="36" y="${y}" font-family="${sans}" font-size="9.5" font-weight="600" fill="${ink}">${B.label}</text>`)
    parts.push(`<text x="94" y="${y}" font-family="${sans}" font-size="10" fill="${ink}">${B.text}</text>`)
  })
  parts.push(`<text x="440" y="312" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">shuffle any two rungs and some sentence below loses its subject — the order is the content, not the packaging</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks101c: Block[] = [
  {
    kind: 'heading',
    text: 'The map assembled — the data path',
  },
  {
    kind: 'para',
    text: 'The last section ended with a promise: no more layers, but an assembly. Here is the assembly. The figure below is one honest machine — two input registers, an arithmetic unit with the adder of 4.2 at its heart, an accumulator for the results, and a control unit sequencing the traffic. The walk this section gives it has one rule: not one box, not one wire, not one arrow may appear that some earlier lesson did not already make unremarkable. Read the page as the book’s table of contents wearing silicon. Then read the walk that follows as that claim’s audit. If the audit passes, the map is no longer a diagram you have seen. It is a machine you can build.',
  },
  {
    kind: 'figure',
    caption: 'The map assembled as one honest machine. Input registers A and B (7.1) load from the internal bus (7.4). The ALU carries 4.2’s adder in its heart, with a 5.2 mux tree for steering and 2.4’s gates for law — the postulates P1-P6 beneath. The accumulator ACC is a 7.1 register over a 6.1 flip-flop bank. And the control unit — a 6.2 state machine, its fetch and exec loop — sequences 7.4’s register transfers down the dashed control lines. Top left, the same page in 9.1’s HDL: ACC <= ACC + MDR.',
    svg: dld101DataPathSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Data path',
        def: 'The registers and the arithmetic between them — the parts of the machine that do the computing. Everything on the flagship page except the control unit: registers, bus, ALU, accumulator.',
      },
      {
        term: 'Control unit',
        def: 'The state machine that decides which register transfer happens at each clock edge. It speaks 7.4’s micro-operations down the control lines. It never touches the data itself.',
      },
      {
        term: 'Accumulator',
        def: 'The register the ALU’s results park in — 7.1’s bank with a name and a job. It is the machine’s running total, and its next value depends on its own present value.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Walk it as layers, not parts. Start at the two blue boxes on the left. Input registers A and B are 7.1’s definition made physical: n flip-flops of 6.1, clocked as one word, each with a load enable waiting on its dashed line. They load from the internal bus — 7.4’s discipline of one shared set of wires that all the transfers ride. Why share one bus? Because wiring every register to every other register directly is a wire count nobody pays. And notice, before moving on, what is *not* drawn. Every register on this page — A, B, ACC, and the control unit’s own state register — is the same object underneath: a bank of edge-clocked cells. The clock that paces them all is the rail the page never draws, exactly as the figure’s footer admits.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The half-adder seed, audited on the axioms',
    steps: [
      'Start with the smallest arithmetic the book allows: two inputs A and B, two outputs — the sum $S = A \\oplus B$ and the carry $C = A \\cdot B$ — and two gates. This is 4.2’s seed. Every adder on the flagship page grows from it.',
      'So enumerate the four rows a 2-input function owns: $A = 0, B = 0$ gives $S = 0$ and $C = 0$; $A = 0, B = 1$ gives $S = 1$ and $C = 0$; $A = 1, B = 0$ gives $S = 1$ and $C = 0$; $A = 1, B = 1$ gives $S = 0$ and $C = 1$.',
      'Now audit each row against 2.1. Closure (P1) licenses every answer being a level again. Commutativity (P3) is why swapping A and B leaves the table unchanged — rows two and three agree. The complement law (P5) underwrites the XOR’s flip. The distributive law (P4) is the shape of the carry’s AND. No row computes anything the six postulates do not license.',
      'Check the census: two inputs, $2^2 = 4$ rows, two gates, one bit of arithmetic — the smallest honest adding the book can do.',
      'Hence the seed passes the audit: one-bit addition, lawful all the way down, which is why it may sit inside the assembled machine’s ALU without an apology.',
    ],
    answer: 'Every row of the half-adder is a theorem of P1-P6. Across the four input rows the sums are 0, 1, 1, 0 and the carries are 0, 0, 0, 1 — one-bit addition, licensed by the axioms.',
  },
  {
    kind: 'para',
    text: 'Step inside the violet box. The ALU’s heart is 4.2’s adder — Illustration 1’s two-gate seed, chained bit slice after bit slice exactly as the chapter drew it. And the arithmetic it was born with still rides there. Subtraction is addition wearing layer 1’s complement trick, so the same adder does both jobs and no subtractor ever gets built. Around the heart sits 5.2’s steering: which operation the ALU performs is a routing question, a multiplexer question, and the mux law answers it. And every gate in the box — the ones the figure abbreviates and the ones it leaves to your imagination — is 2.4’s census obeying 2.1’s law, the audit you just watched Illustration 1 run. The ALU is not a new component. It is four chapters of combination standing in a row.',
  },
  {
    kind: 'para',
    text: 'Results park in the accumulator. ACC is 7.1 again — a bank of 6.1 flip-flops, one word wide, clocked as one unit — distinguished from input register A only by its job. It is the running total. It is the register whose next value depends on its own present value. That dependence is the whole idea of an accumulator, and it is why the machine’s central sentence, ACC ← ACC + MDR, is a loop of the page onto itself: the ALU’s output rides back to become the next input. Zoom in on the machine’s memory layer and the chain inside that sentence appears — one flip-flop, banked into a register, speaking a transfer. The next figure draws the zoom.',
  },
  {
    kind: 'figure',
    caption: 'The machine’s memory layer blown open: one flip-flop (6.1) banked into a register (7.1), the register speaking transfers (7.4) — ACC ← ACC + MDR is the control unit’s daily sentence. The layer’s other lessons line up beneath, from 6.2’s analysis discipline to 7.5’s mod-6 audit. What it hands upward is state itself: the machine can now remember where it is.',
    svg: dld101LayerDetailSvg(),
  },
  {
    kind: 'para',
    text: 'The amber box at the bottom is the machine’s decider. The control unit is a state machine in exactly 6.2’s sense: a bank of flip-flops holding a present state, and a cloud of excitation logic choosing the next. Because 6.2’s analysis discipline runs backwards from wiring to diagram, it is a box you could audit from its circuit alone. Its codes are 6.3’s question at machine scale. The two-state fetch and exec loop drawn in the figure needs $\\lceil \\log_2 2 \\rceil = 1$ state flip-flop. And a fuller controller with more states spends more bits by the same ceiling arithmetic. What it emits is 7.4’s micro-operations down the dashed lines — load enables, ALU selects, bus routing — one honest verb per state. The data path supplies the nouns. The control unit is the grammar.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One instruction, end to end',
    steps: [
      'Here is the machine’s day job: execute one transfer — fetch, then add — under the control unit’s two-state loop.',
      'So fetch: at the first clock edge the controller, sitting in its fetch state, raises the memory select. The bus carries one operand word into input register B — a 7.1 load over 7.4’s bus. In the fuller machine this box is the memory-data register, which is why the census’s sentence names MDR. Our abbreviated page lets input register B play the role.',
      'Now execute: at the next edge the controller steps to exec. The steering mux routes the operand and ACC into the ALU. 4.2’s adder makes the new total, and the result parks in the accumulator — the transfer ACC ← ACC + MDR, one loop of the page onto itself.',
      'Check the bookkeeping: two edges, one instruction. The controller is a two-state machine, so its state register is one flip-flop wide. Nothing the walk did outran the slowest register-to-register path — 7.2’s law, priced per path by 9.3’s timing station.',
      'Hence one instruction is four chapters walking in step: 7.1’s banks, 4.2’s adder, 6.2’s controller, 7.4’s transfers — paced by the clock rail the page never draws.',
    ],
    answer: 'Fetch parks the operand on edge one. Execute adds it into ACC on edge two — ACC ← ACC + MDR — sequenced by a two-state controller whose state register is one flip-flop wide.',
  },
  {
    kind: 'para',
    text: 'Say the machine in 9.1’s HDL and the whole page collapses into text. The line the flagship figure whispers in its top-left corner, ACC <= ACC + MDR, is 7.4’s notation with a keyboard — and one such line per register transfer is the whole machine. Then hand the text to 9.2 and 9.3’s flow, and the page comes back as fabric. The seven stations walk it: elaborate, synthesise, map to LUTs, place, route, close timing, program the bitstream. Each station is an earlier layer automated. The mapping step stores what the map of 3.1 drew: an n-input cloud becomes $2^n$ addressed bits — the LUT law. The timing station prices what 7.2’s law warned about: every register-to-register path gets the witness arithmetic — the 1.2 + 2.4 + 2.4 + 0.8 ns budget — and the design passes or fails on the clock it chose. Nothing in the flow is new law. It is the seven layers, executed.',
  },
  {
    kind: 'table',
    caption: 'The assembled machine part by part — a census a stranger could rebuild the page from. Not one row is new. Every row is an earlier lesson doing its job at machine scale.',
    head: ['Part of the machine', 'Lesson', 'What it contributes to the page'],
    rows: [
      ['input registers A, B', '7.1', 'n flip-flops clocked as one word — the machine’s hands, loading via the bus'],
      ['internal bus', '7.4', 'the shared wiring the transfers ride — one set of wires, many speakers, never two at once'],
      ['the ALU’s adder', '4.2', 'the half-adder seed chained — sum $A \\oplus B$, carry $A \\cdot B$, slice after slice'],
      ['the ALU’s steering', '5.2', 'the mux law — "which operation?" is a routing question'],
      ['the gates', '2.4 and 3.3', 'the census itself — AND, OR, NOT, or NAND alone if you insist'],
      ['accumulator ACC', '7.1 over 6.1', 'the register results park in — a flip-flop bank wearing a name'],
      ['control unit', '6.2 with 6.3', 'a state machine sequencing the transfers; its codes are the state-assignment question'],
      ['load enables', '7.4', 'the dashed verbs — which register loads at the next edge'],
      ['the description', '9.1', 'ACC <= ACC + MDR — the page said in a language tools read'],
      ['the mapping', '9.2 and 9.3', 'LUTs, the seven stations, timing closure — the page built by the flow'],
    ],
  },
  {
    kind: 'heading',
    text: 'What the machine is standing on',
  },
  {
    kind: 'para',
    text: 'The walk keeps promising that nothing is new, and the three paragraphs that follow make the promise precise — they are the bridge sentences, said vertically. First: the axioms P1-P6 sit under the ALU’s gates. This is not a metaphor about origins. It is a fact about every row the gates compute. When the adder’s XOR answers 1 for inputs 1 and 0, closure has licensed the answer being a level at all, and the complement law has licensed the flip. Illustration 1 audited the half-adder on exactly this basis, and the audit scales without limit. The figure below tags all six postulates on the two-gate seed, and a data path is that seed repeated until the counting stops. Delete 2.1 from the stack and the ALU does not become slower. It becomes meaningless — a box of voltages with no licence to be arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The first bridge, said vertically: the half-adder as two gates — XOR for the sum, AND for the carry, inputs A and B, outputs $S = A \\oplus B$ and $C = A \\cdot B$ — with the six postulates P1 to P6 tagged at the right, each one a licence the gates cash on every row they compute.',
    svg: dld101AxiomGateSvg(),
  },
  {
    kind: 'para',
    text: 'Second: the K-map sat under every minimisation the tools now do. The census echo said it once — a 4-variable function is sixteen map cells, an 8-input 3-select multiplexer, or sixteen LUT bits. Geometry, routing, memory — and the modern arc’s punchline was that the costumes are one suit. Now say the working version. When the synthesis station of 9.3 shrinks your clouds, the algorithm it runs is 3.2’s grouping law wearing an industrial engine. A group of $2^g$ cells still eliminates g variables, whether the group is drawn by your pencil on a sixteen-cell map or found by a tool in a netlist of a hundred thousand nodes. The map of 3.1 is the tool’s native data structure, the truth table. The tool is you, at a scale you could not sit still for. Every time it reports a LUT count, it is quoting the grouping law back at you in its own dialect.',
  },
  {
    kind: 'para',
    text: 'Third: the flip-flop sits under every register. Every blue box on the flagship page — A, B, ACC, the state register inside the control unit — resolves under the zoom into banks of 6.1’s cells. And every cell is layer-4 gates wrapped in the loop layer 4 never made. Under the flip-flops, one level lower still, sits the thing the figure’s footer names: the clock. It is the rail the page never draws, the load-bearing wall that 8.1’s audit taught you to respect by removing. That is the machine’s full verticality — axioms under gates, map under minimisations, flip-flops under registers, clock under everything. And it is why the machine can be honest: nothing in it is standing on nothing.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Three under-statements',
    text: 'The machine’s verticality in three sentences. The postulates P1-P6 sit under every gate the ALU computes. The K-map of 3.2 sits under every minimisation the tools run. The flip-flop of 6.1 sits under every register on the page. A fourth sits under those three, silent by nature: the clock, under everything. When an examiner asks what a data path is made of, the honest answer is a reading of this stack — silicon at the top, axioms at the bottom, and not one layer that can be removed without the sentence above it losing its subject. In five-year-old words: the machine is a tower of little helpers, each one standing on the helper below — take one away, and everything above it wobbles.',
  },
  {
    kind: 'heading',
    text: 'The close — the map as a reading order',
  },
  {
    kind: 'para',
    text: 'And so the map’s deepest claim, waiting since the first section said it: the seven layers are not an arrangement — they are a reading order, a dependency chain in which each layer assumes the one below. Think of getting dressed: socks before shoes, coat last. The strip below is the claim drawn. Seven chips, one per layer. Arrows between them. And the machine at the end as the assembly rather than an eighth rung. Beneath the chips sit the seven bridge sentences — one honest line per arrow, the same sentences this lesson’s sections said aloud. Read the strip left to right and you are reading the book the only way it can be read. Audit any arrow and you have proved the order, because each sentence names what the lower rung left unfinished and the upper rung finished.',
  },
  {
    kind: 'figure',
    caption: 'The map as a reading order: the seven layers as chips read left to right — binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc — ending at the dashed ch.10 machine. Beneath, the seven bridge sentences, one honest line per arrow: what each layer added, and what it honestly left.',
    svg: dld101ReadingOrderSvg(),
  },
  {
    kind: 'para',
    text: 'The proof is the shuffle test. Try to teach the layers in any other order, and count the dangling references — the sentences whose subjects have not been introduced. The starkest version is the shortest sentence the modern arc owns, and the list walks it downward, rung by rung.',
  },
  {
    kind: 'list',
    items: [
      'ACC <= ACC + MDR is 9.1’s HDL for a register transfer — and 7.4 defined what a transfer is: a source, an operation, a destination, timed by the clock.',
      'The transfer moves a register, and 7.1 defined that: n flip-flops clocked as one word.',
      'The register is made of 6.1’s flip-flops — feedback around gates, changed only at the clock’s edge.',
      'The + inside is 4.2’s adder, seeded by the half-adder of Illustration 1: sum $A \\oplus B$, carry $A \\cdot B$.',
      'The adder’s gates are 2.4’s census, and every row they compute is licensed by 2.1’s P1-P6.',
      'And the postulates presuppose 1.1’s two levels — the alphabet the whole stack is written in.',
    ],
  },
  {
    kind: 'para',
    text: 'That is six rungs under one line of code, and the line does not even mention the clock. Teach 9.1 first — the "most modern first" proposal the exercises audit — and every one of those references dangles in the air. The order is not pedagogy’s convenience. It is the subject’s shape. This is also, quietly, why the map is an exam prediction: a syllabus that tests digital logic is testing these dependencies, and a paper that respects the subject will walk its questions up the same seven rungs. The callout below says what that means when the paper is the GATE.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the map is the syllabus’s shape',
    text: 'The GATE paper’s Digital Logic section walks the map’s rungs in order: number systems and codes (layer 1), Boolean algebra and minimisation (layers 2-3), combinational circuits (layer 4), sequential circuits and FSM timing (layers 5-6), and — named in the modern syllabus outright — HDL basics, programmable architectures and the design flow (layer 7). Nothing in that list surprises a reader of this book, because the syllabus and the dependency chain have the same shape: both are the subject. Study the rungs in order, then read the paper as a walk you have already taken. The quick marks are the censuses, and every "new" topic hangs on a rung you own.',
  },
  {
    kind: 'para',
    text: 'Two lessons remain in the book, and both exist to test the ownership the opening promised. Lesson 10.2 takes the craft census: every skill the ten chapters taught — counting, proving, minimising, designing, timing, describing, mapping — counted, priced, and quizzed until the census is yours on demand. Lesson 10.3 builds the doorstep machine: the smallest honest machine the map supports, put together part by part until it runs. It is the assembly you have been reading about since this section opened, made real on a bench. Beyond the book, the doorway opens on computer architecture, where this same data path grows a program counter and becomes a processor — but that is another shelf. The book opened with a wire that could say one of two things. It closes with a machine that adds — lawfully, that remembers where it is, and that finishes on time. The distance between those two sentences is the map you just walked. Walk it once more from memory, and it is yours.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The close says the map is a reading order, not just a habit. What makes the seven layers a chain rather than a choice?',
        options: [
          'The chapters happen to be numbered in teaching order, and tradition keeps them there.',
          'Each layer’s tools only compile after the layer above is described.',
          'An examination board fixed the sequence, and the book follows the ruling.',
          'The layers are ordered by page count, longest rung first.',
          'Each layer assumes the one below — delete a lower rung and every sentence above it loses its subject.',
        ],
        answer: 4,
        explain:
          'The chain is logical, not administrative. Each layer assumes the one below, so deleting a lower rung strands the ones above. Remove layer 5 and 9.1’s HDL has no registers to describe. Remove layer 2 and nothing licenses a gate’s truth table. The numbering is not tradition keeping a seat warm: chapters share and split rungs (ch.4-5, ch.6-7) precisely because the layers, not the chapters, are the units. No tool constrains the teaching order — the constraint is meaning. And no board fixed the sequence: Huntington’s postulates date from 1904, decades before any syllabus cared. Page count is not the key either: ch.1 carries eight lessons and ch.8 four, and neither length nor its reverse gives the order — the dependencies do.',
      },
      {
        q: 'Look at the assembled data path. What does the map say sits under the ALU’s gates — under every gate on the page?',
        options: [
          'The clock, coordinating every switch it permits.',
          'The bitstream, configuring the fabric before it runs.',
          'The six postulates P1-P6 — every row the gates compute is a theorem of 2.1.',
          'The testbench, checking each output as it appears.',
          'The LUT, storing the function before it is built.',
        ],
        answer: 2,
        explain:
          'Under every gate sits the law it computes. Each row a gate produces is a theorem of the six postulates — closure licenses the answer being a level, the complement law underwrites the XOR’s flip, and Illustration 1 audited the half-adder on exactly that basis. The clock coordinates registers (layer 5), not gate law — a combinational cloud is lawful between edges and ignorant of them. The bitstream configures the programmable fabric (layer 7); the same gates obey the same algebra whether the function is wired once or configured nightly. The testbench is verification — 4.1’s step six grown into the 9.3 flow — it checks the law, it is not the law. And the LUT stores a function’s table rather than building gates, but what it stores is still a table the postulates govern: memory is a costume, not a repeal.',
      },
      {
        q: 'Look at input register A, input register B and the accumulator of the flagship figure. The map says all three are the same object underneath. What object?',
        options: [
          'A bank of 6.1 flip-flops — n cells sharing one clock edge, clocked as one word.',
          'A 5.2 multiplexer tree steering one-hot selects.',
          'A 4-LUT holding 16 stored configuration bits.',
          'A ripple counter walking its carry stage by stage.',
          'A 5.4 ROM, addressed by the instruction word.',
        ],
        answer: 0,
        explain:
          'A register is n flip-flops clocked as one word — 7.1’s definition — and 6.1’s cell is the flip-flop. So A, B and ACC are three costumes over the same object, differing only in width and in who drives their load enables. The mux tree is combinational steering — it lives between the registers, inside the ALU, and holds nothing. The 4-LUT is the modern costume of a cloud: its 16 stored bits answer a function call, but they do not update on a clock edge. The ripple counter is a register bank wired to count — a special case, not the general thing, and its ripple is the settle-time warning rather than the definition. The ROM stores a fixed table and cannot change it while running — 5.4’s flirt with memory that never became state.',
      },
      {
        q: 'The book counts one 4-variable function three ways — as geometry, as routing, as memory. Which triple is the honest census?',
        options: [
          'Eight map cells; a 4-input mux with 2 selects; eight LUT bits.',
          'Thirty-two map cells; a 16-input mux with 4 selects; thirty-two LUT bits.',
          'Sixteen gates; an 8-input mux with no selects; four LUT bits.',
          'Four map cells; a 2-input mux with 1 select; four LUT bits.',
          'Sixteen map cells; an 8-input, 3-select mux; sixteen LUT bits.',
        ],
        answer: 4,
        explain:
          'Count the census once and read it three ways. A 4-variable map lays out $2^4 = 16$ cells — geometry. 5.2’s law reaches any 4-variable function with an 8-input, 3-select multiplexer — routing. And the LUT stores the same function as $2^4 = 16$ addressed bits — memory. The wrong triples miscount the census. Eight cells with a 4-input mux is the 3-variable story. Thirty-two cells with a 16-input, 4-select mux is the 5-variable story — the two-layer map. Four cells with a 2-input mux is the 2-variable one. Sixteen gates is nobody’s census, because the map counts rows, not gates; and four bits is the 2-LUT, not the 4-LUT. One table, three costumes, exactly as the insight callout promised.',
      },
      {
        q: 'The map is drawn. Where do the chapter’s two remaining lessons take it?',
        options: [
          '10.2 redraws the map with more layers; 10.3 replaces it with a bigger one.',
          '10.2 takes the craft census — every skill counted and priced; 10.3 builds the doorstep machine.',
          '10.2 repeats ch.8’s races at length; 10.3 repeats ch.9’s flow with vendor tools.',
          '10.2 and 10.3 leave digital logic for computer architecture, map behind.',
          '10.2 quizzes the census in reverse order; 10.3 dismantles the data path part by part.',
        ],
        answer: 1,
        explain:
          'Lesson 10.2 takes the craft census — every skill the book taught, counted, priced and tested: the ownership audit the opening promised. 10.3 builds the doorstep machine — the smallest honest machine you can put on a bench, where the map stops being a diagram and starts running. The map does not grow new layers: seven rungs carry the book, and ch.10 assembles rather than adds — which is why its chip is dashed in the strip. The chapter does not repeat ch.8 or ch.9: those were the last two rungs, and the remaining lessons test ownership rather than re-teach. Nor does the book abandon the map — computer architecture is where this data path goes next, and the doorstep machine is the doorway, not the farewell. And neither lesson runs the census backwards: the reading order is the one direction the subject has.',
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
            q: 'Recite the layer census in reading order: the seven layers, the chapters that answer each, and the lesson count of every chapter. Close with the book’s total.',
            solution: [
              'Take the reading order one rung at a time, saying the chapter and its weight with each rung.',
              'So: binary systems — ch.1, eight lessons; Boolean algebra — ch.2, five; simplification — ch.3, five; combinational design — ch.4 and ch.5 together, six and six; sequential logic — ch.6 and ch.7 together, five and six; the clockless edge — ch.8, four; the modern arc — ch.9, four.',
              'Now the assembly: ch.10 is not an eighth rung but the stack stood upright — three lessons that test ownership rather than add a layer.',
              'Check the addition: $8 + 5 + 5 + 6 + 6 + 5 + 6 + 4 + 4 + 3 = 52$.',
              'Hence the census: seven layers, ten chapters, fifty-two lessons — the table of contents you can now recite on demand.',
            ],
            answer:
              'Seven layers over ten chapters and 52 lessons: ch.1 (8), ch.2 (5), ch.3 (5), ch.4 (6), ch.5 (6), ch.6 (5), ch.7 (6), ch.8 (4), ch.9 (4), ch.10 (3) — the assembly.',
          },
          {
            q: 'Run the layer-1 drill three times: negate 0101; negate 1010; then subtract 3 from 7 in 4-bit two’s complement, naming the rule that discards the leading carry.',
            solution: [
              'Take negation as the two-step it is: invert every bit, then add 1.',
              'So 0101 inverts to 1010 and adds 1 to give 1011; 1010 inverts to 0101 and adds 1 to give 0110.',
              'Now the subtraction: $7 - 3$ rides the adder as 7 plus the negation of 3. Write $7 = 0111$; negate 3 by writing $0011$, inverting to 1100, and adding 1 to get 1101.',
              'Check the sum: $0111 + 1101 = (1)0100$; the method’s own rule discards the leading carry in fixed width, and 0100 reads as 4, which is $7 - 3$.',
              'Hence layer 1’s whole gift to layer 4: negation is invert-and-add-one, and subtraction rides the adder — no subtractor ever gets built.',
            ],
            answer:
              '1011; 0110; and $0111 + 1101 = (1)0100$, the leading carry discarded by the method’s rule, leaving 0100 = 4.',
          },
          {
            q: 'State the grouping law, then use it on the flagship map $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$: count the cells, name the two quads, and give the two-literal answer.',
            solution: [
              'Take the law: a group of $2^g$ cells in one group eliminates g variables — one cell keeps all k, a pair kills one, a quad kills two, an octuple kills three.',
              'So count the board: $k = 4$ gives $2^4 = 16$ cells, of which the eight listed minterms are the 1-cells.',
              'Now the quads: m(0, 2, 8, 10) sits on the corners and edges — neighbours only because 3.1’s wrap law makes the map a torus — and m(5, 7, 13, 15) sits squarely inside.',
              'Check the arithmetic: each quad holds $2^2 = 4$ cells, so $g = 2$ variables die; both quads kill the same pair, A and C.',
              "Hence $F = B'D' + BD$, four variables collapsed into two literals — read as one gate, $B \\odot D$, the XNOR, verified on all sixteen rows.",
            ],
            answer:
              "Two quads — m(0, 2, 8, 10) by the wrap law and m(5, 7, 13, 15) inside — each killing A and C, so $F = B'D' + BD = B \\odot D$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The mod-6 counter of 7.5 returns with the map in hand: how many flip-flops does the binary mod-6 need, which codes go unused, what does 3.4’s don’t-care craft do with them, and which stuck pair does the Johnson cousin cure?',
            solution: [
              'Take the state census: a binary mod-6 walks six used states, 000 through 101.',
              'So size the bank: two flip-flops hold $2^2 = 4$ states, which is too few; three hold $2^3 = 8$, which is enough — $\\lceil \\log_2 6 \\rceil = 3$ flip-flops.',
              'Now the leftovers: the code space has eight words, so 110 and 111 are unused — uninitialised futures, not savings.',
              'Check what 3.4 does with them: unused states enter the excitation tables as don’t-cares, so the minimisation gets cheaper exactly where the risk was hiding — and the honest design still herds the strays home with a reset, just as the Johnson cousin’s stuck pair 010 ↔ 101 is cured by a forced reset.',
              'Hence the audit: 3 flip-flops, unused 110 and 111 as don’t-care fuel, and the cure counted as part of the design, not an afterthought.',
            ],
            answer:
              'Three flip-flops, since $\\lceil \\log_2 6 \\rceil = 3$; unused codes 110 and 111 become don’t-cares; the Johnson stuck pair is 010 ↔ 101, cured by a forced reset.',
          },
          {
            q: 'State the 200-vs-70 law in one sentence, then price the 9.3 witness path — one inverter, two 2-input AND stages, one register setup — and name the two lessons whose law the witness repeats.',
            solution: [
              'Take the law in one sentence: ripple trades settle time for wiring simplicity — roughly 200 ns against roughly 70 ns — and it is the first trade in the book where "it works" is not enough; you must also ask when.',
              'So price the witness, stage by stage: the inverter contributes 1.2 ns, each AND stage 2.4 ns, and the register setup 0.8 ns.',
              'Now add: $1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns — the register-to-register budget the timing station compares against the clock.',
              'Check the lineage: the arithmetic is 7.2’s trade priced per path, automated by 9.3’s static timing analysis — the same law with different constants, exactly as the modern arc promised.',
              'Hence the witness: 6.8 ns, one line of a report the flow prints for every register pair in the machine.',
            ],
            answer:
              'Ripple takes roughly 200 ns against the synchronous bank’s 70 ns; the witness totals $1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns — 7.2’s law, re-priced by 9.3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A colleague proposes teaching 9.1’s HDL first, "because it is the most modern topic". Audit the proposal with the map: walk the dependencies the sentence ACC <= ACC + MDR stands on, and deliver the honest verdict.',
            solution: [
              'Take the sentence apart as the map reads it: it names a register, an adder, a transfer and the clock edge that paces them — four artefacts, at least four lessons.',
              'So walk downward: 9.1’s RTL is 7.4’s notation as code; the transfer moves 7.1’s register; the register is a bank of 6.1’s flip-flops; the flip-flop is layer-4 gates wrapped in a loop; the adder is 4.2’s, seeded by the half-adder with sum $A \\oplus B$ and carry $A \\cdot B$; the gates are 2.4’s census obeying 2.1’s P1-P6; and the postulates presuppose 1.1’s two levels.',
              'Now score the proposal: teach 9.1 first and every reference on that walk dangles — "most modern" describes the last rung, not the first.',
              'Check against the strip: six rungs of dependency stand under one line of code, and the strip is the proposal’s refutation drawn to scale.',
              'Hence the verdict: the reading order is logical, not fashionable — the honest first lesson is 1.1, and the map is the proof.',
            ],
            answer:
              'The sentence stands on 9.1 ← 7.4 ← 7.1 ← 6.1 ← 4.2 and 2.4 ← 2.1 ← 1.1; taught first, every reference dangles — the proposal fails the audit, and the honest order is the map’s.',
          },
          {
            q: 'Walk the flagship figure part by part and name the lesson that owns each: input registers A and B; the internal bus; the ALU’s adder; the ALU’s steering; the accumulator; the control unit; the transfers it speaks; the description the page collapses into; and the flow that maps it. Close with the three vertical bridges.',
            solution: [
              'Take the parts in the order the data meets them: input registers A and B are 7.1’s banks, loading over the bus; the bus is 7.4’s shared wiring discipline.',
              'So continue into the arithmetic: the ALU’s heart is 4.2’s adder — the half-adder seed chained — and its steering is 5.2’s mux law, the routing answer to "which operation?".',
              'Now the memory and the decider: ACC is 7.1 again, a bank of 6.1’s cells clocked as one word; the control unit is a 6.2 state machine with its codes chosen by 6.3, speaking 7.4’s transfers down the dashed enables.',
              'Check the modern rungs: the page said in 9.1’s HDL is one line — ACC <= ACC + MDR — and the flow that builds it is 9.2’s LUTs through 9.3’s seven stations, timed by the 200-vs-70 law priced per path.',
              'Hence close with the bridges: under the ALU’s gates, P1-P6; under every minimisation the tools do, the K-map of 3.2; under every register, the flip-flop of 6.1 — one machine, seven layers, no new parts.',
            ],
            answer:
              'Registers 7.1; bus 7.4; adder 4.2; steering 5.2; ACC 7.1 over 6.1; control unit 6.2 with 6.3’s codes; transfers 7.4; description 9.1; mapping 9.2 and 9.3. Bridges: the axioms under the gates, the K-map under the minimisations, the flip-flop under the registers.',
            figures: [
              {
                caption: 'The data path walked part by part for the audit: the register banks, the shared bus, the ALU with its adder and mux steering, the accumulator, and the control unit — every block tagged with the chapter that owns it.',
                svg: dld101DataPathSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 10.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson101: Lesson = {
  id: 'dld-the-map-from-axioms-to-data-paths',
  number: '10.1',
  title: 'The Map: from Axioms to Data Paths',
  concepts: ['the whole-book census: 10 chapters, 52 lessons, each layer named with its own lesson numbers', 'the layer census: binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc, the machine', 'the bridge sentences: what each layer added and what it left for the next', 'Huntington’s postulates P1-P6 under the ALU’s gates', 'the K-map under every minimisation the tools now do', 'the flip-flop under every register on the page', 'the map as a reading order: each layer assumed the one below'],
  objectives: ['say the seven layers in order and name each one’s home chapters', 'walk any one layer’s census with its own lesson numbers', 'say the bridge sentence between any two neighbouring layers', 'audit a half-adder down all seven layers, from P1-P6 to a data-path slice', 'explain why the map is a reading order, not a menu'],
  prerequisites: ['dld-boolean-algebra-axioms', 'dld-register-transfer-language', 'dld-synthesis-flow-verification'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-proglogic-census'],
  blocks: [...blocks101a, ...blocks101b, ...blocks101c],
}
