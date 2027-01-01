
// ==================== seat 4R — part-dld4R-a.ts ====================

function dld4RConceptMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const nodes: Array<{ x: number; y: number; w: number; h: number; l1: string; l2: string; outer?: boolean }> = [
    { x: 30, y: 70, w: 150, h: 54, l1: 'Ch. 3', l2: 'simplification', outer: true },
    { x: 30, y: 330, w: 150, h: 54, l1: 'Ch. 1 · §1.6', l2: 'the code lands', outer: true },
    { x: 285, y: 40, w: 140, h: 50, l1: '4.1 · Design', l2: 'procedure' },
    { x: 285, y: 235, w: 140, h: 50, l1: '4.4 · Converters', l2: '+ multilevel' },
    { x: 285, y: 405, w: 140, h: 50, l1: '4.5 · XOR', l2: 'family' },
    { x: 535, y: 40, w: 140, h: 50, l1: '4.2 · Adders', l2: '+ subtractors' },
    { x: 535, y: 200, w: 140, h: 50, l1: '4.3 · Multiply', l2: '/ divide' },
    { x: 300, y: 505, w: 150, h: 54, l1: 'Ch. 5 — MSI blocks', l2: 'decoders · MUX · ROM', outer: true },
    { x: 530, y: 505, w: 150, h: 54, l1: 'COA', l2: "the ALU's arithmetic", outer: true },
  ]
  const nodeSvg = nodes
    .map((n) => {
      const cx = n.x + n.w / 2
      const col = n.outer ? '#7c3aed' : '#2563eb'
      return (
        `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8" fill="${col}" fill-opacity="0.08" stroke="${col}" stroke-width="1.4"></rect>` +
        `<text x="${cx}" y="${n.y + n.h / 2 - 5}" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${n.l1}</text>` +
        `<text x="${cx}" y="${n.y + n.h / 2 + 13}" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${n.l2}</text>`
      )
    })
    .join('')
  const edges: Array<[number, number, number, number]> = [
    [180, 88, 282, 69],
    [180, 112, 282, 247],
    [180, 345, 282, 264],
    [425, 65, 532, 65],
    [585, 90, 585, 197],
    [425, 420, 552, 93],
    [425, 435, 532, 247],
    [352, 402, 352, 287],
    [358, 287, 358, 402],
    [375, 474, 375, 502],
    [605, 474, 605, 502],
  ]
  const edgeSvg = edges
    .map(
      (e) =>
        `<line x1="${e[0]}" y1="${e[1]}" x2="${e[2]}" y2="${e[3]}" stroke="#64748b" stroke-width="1.3" marker-end="url(#dld4RcmArr)"></line>`
    )
    .join('')
  const labels: Array<[number, number, string, string]> = [
    [222, 62, 'simplify step', 'middle'],
    [225, 237, 'two-level law', 'middle'],
    [225, 353, 'codes return', 'middle'],
    [479, 45, 'the procedure', 'middle'],
    [479, 58, 'meets x + y', 'middle'],
    [592, 128, 'shift-and-add', 'start'],
    [592, 144, 'x−y = x+y′+1', 'start'],
    [505, 122, 'sum bits', 'middle'],
    [490, 400, 'Booth pairs', 'middle'],
    [363, 352, 'codes ↔ XOR', 'start'],
    [365, 484, 'hand-built circuits', 'end'],
    [365, 497, 'become catalogue parts', 'end'],
    [615, 492, 'ALU arithmetic', 'start'],
  ]
  const labelSvg = labels
    .map(
      (l) =>
        `<text x="${l[0]}" y="${l[1]}" font-size="11" fill="#64748b" text-anchor="${l[3]}" ${halo}>${l[2]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 710 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of unit 4: five seat nodes inside a dashed unit container, chapter 3 and chapter 1 section 1.6 feeding in from the left, chapter 5 and computer organization and architecture receiving below, and every edge labelled with the bridge it carries.">
<defs><marker id="dld4RcmArr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"></path></marker></defs>
<g font-family="ui-sans-serif, system-ui, sans-serif">
<rect x="270" y="16" width="420" height="456" rx="10" fill="#2563eb" fill-opacity="0.05" stroke="#2563eb" stroke-opacity="0.45" stroke-width="1.1" stroke-dasharray="5 4"></rect>
<text x="285" y="29" font-size="11" font-style="italic" fill="#64748b" ${halo}>Unit 4 — combinational design</text>
${nodeSvg}${edgeSvg}${labelSvg}
</g>
</svg>`
}

export const blocks4Ra: Block[] = [
  {
    kind: 'heading',
    text: 'Where the Unit Sits: The First Circuits That Really Compute',
  },
  {
    kind: 'para',
    text: "Picture a toy box filling up, chapter by chapter. Chapter 1 dropped in ways to write numbers and codes: the complement methods of section 1.3, the parity and Hamming ideas of section 1.5, and the code lands of section 1.6 — BCD, excess-3 and Gray. Chapter 2 dropped in the algebra of switching circuits: minterms and Σ-lists, plus NAND and NOR gates. Those gates are so universal that one gate kind alone can build any circuit. Chapter 3 dropped in the shrinking tricks: the map readings, the two-level NAND/NOR law, the don't-cares (inputs whose answer the problem never asks for), and the tabulation method. Now count the machines in the box. Zero. Not one circuit that adds, translates, votes or checks. Unit 4 changed that — it built circuits that really compute. Seat 4.1 installed the **design procedure** — a six-step recipe for building any circuit. Seat 4.2 aimed that recipe at addition and subtraction. Seat 4.3 raised multiplication and division on top of the adder. Seat 4.4 mapped the code translators and pushed two-level logic into multilevel NAND and NOR territory. Seat 4.5 closed the XOR family album. Five seats, one arc: from *simplify this expression* to *this machine computes*.",
  },
  {
    kind: 'para',
    text: "Let us be honest about where this leaves you. The tools are now spent. Every map reading, every universality trick and every don't-care from chapter 3 was cashed in somewhere in this unit. The receipts are the circuits themselves. Chapter 5 will industrialise the spend — think hand-made becoming shop-bought. The adder you wired by hand becomes a catalogue line item. The **code converter** (a circuit that translates one code into another) becomes a stored table. Whole families of unit 4 circuits arrive as MSI and LSI blocks: decoders, multiplexers, magnitude comparators, ROM and PLA. This review sits between the spending and the industrialisation. Its only job is to make sure nothing you paid for in unit 4 leaks away before chapter 5 collects the dividend. Why does a review seat exist at all? The honest answer has two halves. The GATE paper's digital-logic section draws its combinational-design and arithmetic questions from exactly this material. And Computer Organization and Architecture will assume every adder and every parity trick below without re-explaining a single one.",
  },
  {
    kind: 'para',
    text: "One rule governs everything you are about to read, and it is short: this review introduces no new material. Not one new fact. Every cover, table, trace and rule below re-derives or re-censuses something a seat 4.1-through-4.5 lesson already shipped. Every number is an engine-verified pin from the chapter's verification run — the same pins the original lessons printed. A derivation below? You have seen it already. A census below? It counts witnesses you already own. So what does the review add? The linking. The census lines the seats up side by side. The concept map wires them together. The self-test at the very end asks you to produce — not recognise — the unit's flagships from memory. And the closing schedule tells you which of them to re-practise before they fade.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A review re-derives. It does not reread.',
    text: "There is a comfy way to read this lesson: nod as each witness scrolls past. That way is worth almost nothing. Recognition fades within days. This lesson is built for doing instead. Say the covers aloud before you look. Re-trace the ladders with your own pencil. Then let the ten questions at the end tell you the truth about what you really own. Everything below is built for that second, harder, longer-lasting kind of reading.",
  },
  {
    kind: 'para',
    text: "One quiet fact hides in the unit's title, and it matters. **Combinational** design means the outputs are functions of the inputs alone: no clock, no memory, no state. Think of a vending machine. Press the same buttons twice. It gives you the same snack twice — right away, every time. Every circuit in this unit, from the voter to the parity tree, answers like that. It answers the same instant it is asked. And it answers the same way every time it is asked the same question. That is why the truth table is the unit's native document. And that is why the procedure's truth-table step is the hinge the whole discipline turns on. Chapter 5 stays on this side of the line with bigger blocks. The sequential half of the machine — the half that remembers — waits in a later chapter. When it arrives, it will assume this unit cold. The review you are holding is the insurance policy that it arrives cold and stays cold.",
  },
  {
    kind: 'heading',
    text: 'The Unit Census: Five Seats, Five Flagships',
  },
  {
    kind: 'para',
    text: "First, a word this lesson leans on: a **census**. In this book a census is a roll call with receipts. Remember the teacher calling names at school? Each child answers, and a list proves it. The table below does that for the unit. It lines up the five seats. It gives each a one-sentence contribution. It names the engine-verified flagship witness each seat shipped. And it says why the GATE examination cares. Read it as the unit's balance sheet. The contributions are what the seats did. The witnesses are what they left behind. And the verification engine checked every witness on every row before any lesson was allowed to print it. Nothing in the table is new. Everything in it is load-bearing. The illustration walks the five flagships in one pass, before the table freezes them into rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the five flagships in one pass',
    steps: [
      "Take seat 4.1's witness first: the **majority voter** $M = ab + ac + bc$ — three terms, each naming one way a pair of inputs can agree. Run the design procedure honestly — state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram. And this cover is where the simplify step lands.",
      "So, move to seat 4.2's full adder: two half adders and an OR gate, sharing the signal $S_1 = x \\oplus y$ between them. The engine's receipt is the sum column $[0, 1, 1, 0, 1, 0, 0, 1]$, confirmed on all eight rows of the truth table.",
      "Now, seat 4.3's ladder: $55 = 1011 \\times 0101$, built by **shift-and-add**. The multiplier bits read LSB first as 1, 0, 1, 0. So the rungs are the partial products 1011, 0, 101100 and 0. The zero rungs are the multiplier's 0 bits doing their honest nothing. The **Booth pair rule** reads the very same product off run boundaries instead: 01 adds, 10 subtracts.",
      "Now, seat 4.4's translator: BCD → excess-3 is digit + 3. Ten care rows run from 0000 → 0011 up to 1001 → 1100. And the map quartet that reads them off lands $w = BD + BC + A$, with its three partners close behind.",
      "Check seat 4.5's census: the 4-input XOR is the **odd function**, firing on exactly 8 of the 16 input words. That is the family's formal portrait. It is also the reason a parity checker is a tree of these gates rather than a pile of clauses.",
      "Hence the unit in one sentence: a procedure, an engine, a translator and a parity gate — five seats, five witnesses, one discipline.",
    ],
    answer:
      "The five flagships: $M = ab + ac + bc$; the two-half-adder full adder sharing $S_1 = x \\oplus y$; $55 = 1011 \\times 0101$ with the Booth pair rule; the digit + 3 quartet led by $w = BD + BC + A$; and the odd function's 8-of-16 census.",
  },
  {
    kind: 'table',
    caption: 'The unit 4 census — five seats, what each seat did, the engine-verified witness each shipped, and the GATE angle on each.',
    head: ['Seat', 'Contribution in one sentence', 'Flagship witness (engine-verified)', 'GATE relevance'],
    rows: [
      [
        '4.1 — the design procedure',
        "Made *design a circuit* a six-step recipe: state the problem, count inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram.",
        'The voter $M = ab + ac + bc$',
        'Minimal-cover items ask for exactly this kind of two-level reading.',
      ],
      [
        '4.2 — adders and subtractors',
        "Aimed the procedure at $x + y$ and $x - y$: half adder, then ripple chain, then the 2's-complement reading of subtraction.",
        'The full adder from two half adders, sharing $S_1 = x \\oplus y$',
        'Arithmetic circuits are the most-asked GATE combinational skills.',
      ],
      [
        '4.3 — multiply and divide',
        'Built multiplication and division out of add, subtract and shift sequences — plus one all-combinational array that needs no cycles at all.',
        '$55 = 1011 \\times 0101$ by shift-and-add, plus the Booth pair rule (01 adds, 10 subtracts)',
        'Array and recoding items trace these very ladders and rules.',
      ],
      [
        '4.4 — codes and multilevel circuits',
        "Read code converters off don't-care-rich maps, and pushed two-level logic into multilevel NAND and NOR networks.",
        'BCD → excess-3 = digit + 3, with $w = BD + BC + A$ leading the quartet',
        "Code-converter maps are standard fare; the block method extends chapter 3's law.",
      ],
      [
        '4.5 — XOR and equivalence',
        'Closed the XOR family album: odd functions, parity, controlled inversion, equality detection.',
        'The odd function — 8 of the 16 words',
        'XOR identities make fast one-mark items.',
      ],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Design procedure',
        def: "Seat 4.1's six-step recipe: state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram.",
      },
      {
        term: 'Majority voter',
        def: 'A little voting circuit: its output is 1 exactly when at least two of its three inputs are 1 — majority wins. The unit\u2019s first witness, $M = ab + ac + bc$.',
      },
      {
        term: 'Half adder and full adder',
        def: 'Two meeting rooms for bits. The half adder seats two bits and reports $x \\oplus y$ and $xy$. The full adder seats three: it chains two half adders to swallow the incoming carry.',
      },
      {
        term: 'Ripple carry',
        def: 'The wiring that hands each full adder\u2019s carry-out to the next stage\u2019s carry-in. The carry climbs stage by stage, from the LSB stage to the MSB stage.',
      },
      {
        term: 'Shift-and-add',
        def: "The multiplier's discipline: read the multiplier LSB first, add the shifted multiplicand on a 1, just shift along on a 0.",
      },
      {
        term: 'Booth recoding',
        def: 'A shortcut for runs of ones: a run is worth its top minus its bottom. So each run costs one add and one subtract instead of one add per bit — the pair rule 01 adds, 10 subtracts.',
      },
      {
        term: 'Code converter',
        def: 'A circuit that translates one code into another — like a friend who speaks both languages. The unit\u2019s example moved BCD to excess-3: digit + 3 at every position of the decade.',
      },
      {
        term: "Don't-care",
        def: "An input whose output the problem never asks about — the circuit may answer either way. For the converter, the six words outside the BCD decade. They are exactly what lets the minimal covers shrink.",
      },
      {
        term: 'Multilevel circuit',
        def: "A circuit whose gates stack more than two levels deep. Seat 4.4's block method converts it to NAND-only or NOR-only form, by substitution and inverter cancellation.",
      },
      {
        term: 'Odd function',
        def: 'The XOR of several variables — output 1 exactly when an odd number of inputs is 1. The 4-input version fires on 8 of the 16 words.',
      },
    ],
  },
  {
    kind: 'para',
    text: "Two patterns hide in the census. Spot them before you move on. First: every seat pairs a procedure with a witness. The design procedure with the voter's cover. The adder construction with the shared XOR signal. The shift-and-add discipline with the 55 ladder and the Booth pair rule. The map method with the excess-3 quartet. The XOR algebra with the odd-function census. Procedures are how the seats worked. Witnesses are what they left behind. And witnesses are what you carry forward — which is why the self-test at the end of this lesson asks for them by name. Second: the witnesses are portable — you can carry them to new problems. The voter's cover is a two-level minimisation pattern that reappears in any majority-flavoured question. The two-half-adder construction is the inside of every catalogue adder ever shipped. The Booth rule is the recoding behind hardware multiplication. The converter quartet is the shape of every don't-care-rich map you will ever be handed. And the odd function is a parity checker waiting to be asked for.",
  },
  {
    kind: 'para',
    text: "The census is also honest about where its facts came from. These flagships are this book's own. The engine checked the voter's cover row by row. It confirmed the full adder's sum column on all eight rows. It re-computed the 55 ladder and the Booth rule's cycle behaviour. It matched the excess-3 quartet against its ten care rows. It counted the odd function's eight words of sixteen. Where a classic construction exists in every textbook — the half adder, the Booth rule, the BCD-to-excess-3 converter — this book composed its own derivation paths. And it pinned its own numbers on purpose. Why? So that when you rehearse a witness below, you rehearse a checked fact, not a folk memory. That is also why the review can afford to be confident: it re-censuses only what the engine already verified.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the census leans GATE-ward',
    text: "Combinational design and arithmetic are the most-asked GATE circuit skills. The census's right-hand column says so, seat by seat. Notice the pattern: GATE items rarely ask for a procedure by name. They hand you the procedure's output and ask you to recognise where it came from. That is exactly the recognition-versus-production gap the self-test trains. And that is exactly why the witnesses — not the seat stories — are the things to keep.",
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Six Bridges Between the Seats',
  },
  {
    kind: 'para',
    text: "The census lists the seats. The concept map explains why they had to meet. Think of the unit as a little town with five workshops — the map below is its street plan. The five seats sit inside the dashed unit container. Chapter 3 and chapter 1's code lands feed in from the left. Chapter 5 with Computer Organization and Architecture receive at the bottom. Every edge carries a label naming the bridge it stands for. There are no decorative lines here. There are no arrows without cargo. Try this: narrate each edge aloud. Say what travels across it, and why the destination needs it. If you can do that, the unit is yours as a structure — not as a list of five unrelated lessons.",
  },
  {
    kind: 'para',
    text: "Three reading paths through the map repay the walk. The arithmetic path runs left to right along the top. The design procedure meets $x + y$ in seat 4.2. The adder then feeds seat 4.3's shift-and-add ladder, along with the 2's-complement reading of subtraction. The translation path crosses the middle. Chapter 1's codes return as seat 4.4's converters. The converters lean on seat 4.5's XOR family. And the XOR family pays the favour back three times — into the adder's sum bits, into the Booth pair test, and into the Gray chains. The industrial path runs out of the bottom. The whole container drains into chapter 5's MSI blocks and into the ALU of Computer Organization and Architecture. The next section walks all six bridges slowly, one paragraph each. The bridges are the review.",
  },
  {
    kind: 'figure',
    caption:
      "The unit 4 concept map: the five seats inside the dashed container. Chapter 1's code lands and chapter 3 feed in from the left. Chapter 5 and COA receive at the bottom. Every edge is labelled with the bridge it carries.",
    svg: dld4RConceptMapSvg(),
  },
]

// ==================== seat 4R — part-dld4R-b.ts ====================

function dld4RCensusBarSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const levels: Record<string, string> = { L1: '#059669', L2: '#2563eb', L3: '#7c3aed' }
  const rows = [
    { seat: '4.1', a: 'R1', la: 'L1', b: 'R10', lb: 'L1', note: 'L1 + L1 — voter cover + the six steps' },
    { seat: '4.2', a: 'R2', la: 'L2', b: 'R6', lb: 'L3', note: 'L2 + L3 — FA sum column + ripple trace' },
    { seat: '4.3', a: 'R3', la: 'L3', b: 'R7', lb: 'L2', note: 'L3 + L2 — Booth pair rule + array ANDs' },
    { seat: '4.4', a: 'R4', la: 'L2', b: 'R8', lb: 'L2', note: 'L2 + L2 — excess-3 quartet + Gray chain' },
    { seat: '4.5', a: 'R5', la: 'L1', b: 'R9', lb: 'L3', note: 'L1 + L3 — odd census + equivalence form' },
  ]
  let body = ''
  rows.forEach((r, i) => {
    const y = 56 + i * 40
    body += `<text x="130" y="${y + 17}" font-size="12" fill="#1e293b" text-anchor="end" ${halo}>${r.seat}</text>`
    body += `<rect x="150" y="${y}" width="60" height="24" rx="3" fill="${levels[r.la]}" fill-opacity="0.16" stroke="${levels[r.la]}" stroke-width="1.2"></rect>`
    body += `<text x="180" y="${y + 16}" font-size="11" fill="#1e293b" text-anchor="middle" ${halo}>${r.a}</text>`
    body += `<rect x="214" y="${y}" width="60" height="24" rx="3" fill="${levels[r.lb]}" fill-opacity="0.16" stroke="${levels[r.lb]}" stroke-width="1.2"></rect>`
    body += `<text x="244" y="${y + 16}" font-size="11" fill="#1e293b" text-anchor="middle" ${halo}>${r.b}</text>`
    body += `<text x="290" y="${y + 16}" font-size="11" fill="#64748b" ${halo}>${r.note}</text>`
  })
  const legend: Array<[number, string, string]> = [
    [150, '#059669', 'L1 — recall · apply'],
    [330, '#2563eb', 'L2 — combine'],
    [470, '#7c3aed', 'L3 — synthesize'],
  ]
  const legendSvg = legend
    .map(
      (l) =>
        `<rect x="${l[0]}" y="260" width="16" height="12" rx="2" fill="${l[1]}" fill-opacity="0.16" stroke="${l[1]}" stroke-width="1.2"></rect>` +
        `<text x="${l[0] + 22}" y="270" font-size="11" fill="#64748b" ${halo}>${l[2]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 620 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of the whole-unit self-test census: five rows, one per seat, each with two question segments coloured by level, plus a legend for L1, L2 and L3.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>The whole-unit self-test — ten questions, two per seat</text>
${body}${legendSvg}
<text x="150" y="302" font-size="11" fill="#64748b" ${halo}>3 × L1 + 4 × L2 + 3 × L3 — ten questions, every answer a pinned witness</text>
</g>
</svg>`
}

export const blocks4Rb: Block[] = [
  {
    kind: 'para',
    text: "Here is the first bridge, and it is the plainest on the map: seat 4.1's procedure feeds seat 4.2's adder. The adder was the procedure's first real customer. The problem was small enough to tabulate by hand. Yet it was rich enough to reward the simplify step — exactly where chapter 3's map readings go to work inside chapter 4. What came out of the far end of the procedure? The two-half-adder construction, with its shared signal $S_1 = x \\oplus y$. Now the second bridge: it runs from the adder into seat 4.3. **Shift-and-add** is just adders under a shifting discipline. Every rung of the $55 = 1011 \\times 0101$ ladder is the same adder, re-employed. The rungs are worth naming again: partial products 1011, 0, 101100 and 0. They match the multiplier bits 1, 0, 1, 0, read LSB first. The same edge carries a second cable: the 2's-complement reading of subtraction. That cable is why one adder can serve both $x + y$ and $x - y$. And it deserves its own re-derivation:",
  },
  {
    kind: 'derivation',
    title: 'Why subtraction rides the adder',
    statement:
      "Re-derive the trick that lets a single ripple adder serve both $x + y$ and $x - y$ — the second cable on the map's adder-to-multiplier edge.",
    steps: [
      {
        label: 'Complement',
        formula: "y \\rightarrow y'",
        explanation:
          "When subtraction is ordered, the add/subtract control line complements every bit of y. Which gate does that job? Seat 4.5's controlled inverter — a word XORed with all ones — is precisely the gate for it.",
      },
      {
        label: 'Add one',
        explanation:
          "The same control line injects a 1 into the ripple chain's initial carry-in. That completes the two's complement of y on the fly. Complement first, then plus one.",
      },
      {
        label: 'Add',
        formula: "x + y' + 1",
        explanation:
          'The adder now performs an ordinary ripple addition of x, the complemented subtrahend and the injected one. Nothing about the hardware has changed at all.',
      },
      {
        label: 'Discard',
        explanation:
          "The final carry-out is dropped. The bits that remain equal $x - y$ whenever the answer fits the word. The adder never even knew it was subtracting.",
      },
    ],
    result:
      "$x - y = x + y' + 1$ with the carry-out discarded — one adder, two operations, and the XOR family doing the switching.",
  },
  {
    kind: 'para',
    text: "The third and fourth bridges cross the map's middle. Both pass through seat 4.4. Run the codes bridge backwards and you reach chapter 1: BCD, excess-3 and Gray are section 1.6's residents. Seat 4.4's converters are what happens when chapter 3's map machinery is aimed at chapter 1's code table. The six words outside the BCD decade become don't-cares. And those don't-cares are precisely what let the quartet's covers shrink to their minimal sizes. Run it forwards and the converters bridge to seat 4.5's XOR family. Why? A Gray converter is an XOR cascade wearing a code's name. The recovery link $B_2 = B_3 \\oplus G_2$ is a two-input XOR job, nothing more. And the XOR family repays the bridge three separate times across the map. The adder's sum bits are XORs. The Booth window's test is an XOR — the cycle acts exactly when $Q_0 \\oplus Q_{-1} = 1$. And the Gray chains are XOR links all the way down. One gate family, three engines:",
  },
  {
    kind: 'equation',
    latex: 'S_1 = x \\oplus y \\qquad Q_0 \\oplus Q_{-1} \\qquad B_2 = B_3 \\oplus G_2',
    note: 'The XOR spine in three seats: the half adder\u2019s shared sum signal, the Booth window\u2019s difference test, and the Gray chain\u2019s recovery link. One little two-input gate, three engines — the thickest bundle of edges on the concept map.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The XOR spine',
    text: "Every seat in the unit except the first leans on the same two-input gate. In five-year-old words: one tiny gate, asked the same small question everywhere — are these two different? The adder's sums are XORs. The Booth test is an XOR of the window pair. The Gray converters are XOR cascades. Parity is XOR all the way down. Chapter 2 built the gate from NANDs alone. Chapter 3 met it again in the map cells. Unit 4 gave it a job in every engine it shipped. When a circuit in this book genuinely computes, an XOR is usually near the centre of the drawing.",
  },
  {
    kind: 'para',
    text: "The fifth bridge runs from chapter 3 straight into seat 4.4. It gets its own paragraph because it is the unit's one explicit extension of earlier law. Chapter 3's two-level NAND/NOR law covers two-level circuits: an AND-OR network becomes a NAND-NAND network in a single substitution stroke. And that is where chapter 3 stopped. Seat 4.4 went beyond it. Some circuits stack gates more than two levels deep — the book calls them **multilevel circuits**. Seat 4.4's block method converts them to NAND-only or NOR-only form. Draw the network with normal and complemented inputs. Substitute the NAND or NOR equivalents gate by gate. Then cancel cascaded inverter pairs, and absorb single-input inverters by complementing their input variables. The cancellation steps are where the multilevel economy actually lives. So when the concept map labels this edge *two-level law*, it is labelling an extension, not a repetition. The law grew a storey in this unit. Chapter 5 will keep building on the upper floor.",
  },
  {
    kind: 'para',
    text: "The sixth bridge is the exit, and the map draws it twice. The whole unit drains downwards into chapter 5 and into Computer Organization and Architecture. What crosses? The hand-built adder becomes the ALU's heart. The array multiplier's 16 AND gates and its carry-save tree become a datapath component. The converter quartet becomes the shape of a decoder's truth table or a ROM's stored pattern. The parity tree becomes an error-checking line item. Chapter 5 will hand you all of this as MSI and LSI catalogue parts — decoders, multiplexers, magnitude comparators, ROM and PLA. The courses beyond this book will assume them without comment. The map's bottom edges are labelled *hand-built circuits become catalogue parts* and *ALU arithmetic*. That is the entire transaction: unit 4 builds, chapter 5 buys, and Computer Organization and Architecture moves in. Walking the map aloud — every node, every edge, every label — remains the best short review the unit offers. If an edge refuses to be narrated, that edge is your revision homework.",
  },
  {
    kind: 'heading',
    text: 'The Whole-Unit Self-Test: Ten Questions, Three Levels',
  },
  {
    kind: 'para',
    text: "The self-test is the unit's exit examination, and it is built to be audited. Ten questions, labelled R1 through R10. Each is pinned to one seat witness from the chapter's verification run. The first five: the voter's cover, the full adder's sum column, the Booth pair rule, the digit + 3 quartet, and the odd-function census. The last five: the ripple trace, the array's AND census, the Gray chain link, the equivalence form, and the six-step procedure itself. The levels split three ways. Three L1 items ask you to recall or apply a witness directly. Four L2 items ask you to combine two ideas from inside one seat. Three L3 items ask you to synthesise across seats. And the census is perfectly even: every seat owns exactly two questions. The bar chart below is the census at a glance. The roster beneath it is the whole test on one screen.",
  },
  {
    kind: 'figure',
    caption:
      'The self-test census: ten questions, exactly two per seat, coloured by level — green L1 recall · apply, blue L2 combine, violet L3 synthesise. Every answer is a pinned seat witness.',
    svg: dld4RCensusBarSvg(),
  },
  {
    kind: 'list',
    items: [
      'R1 — seat 4.1: produce the voter\u2019s minimal cover from memory.',
      'R2 — seat 4.2: rebuild the full adder from two half adders and name the shared signal.',
      'R3 — seat 4.3: state the Booth pair rule and say why 10 subtracts while 01 adds.',
      'R4 — seat 4.4: verify digit + 3 at the endpoints and write the output quartet.',
      'R5 — seat 4.5: give the odd function\u2019s census and prove the count.',
      'R6 — seat 4.2: trace the ripple $0111 + 0011$ stage by stage, LSB first.',
      'R7 — seat 4.3: justify the array\u2019s 16 AND gates at 4 × 4.',
      'R8 — seat 4.4: write the Gray → binary chain and prove $B_2 = B_3 \\oplus G_2$.',
      'R9 — seat 4.5: derive $xy + x\'y\'$ from the XOR.',
      'R10 — seat 4.1: recite the six steps and name chapter 3\u2019s.',
    ],
  },
  {
    kind: 'para',
    text: "Take it honestly. No notes. No scrolling back. No half-answers. Write each response down before you unfold its solution. Why so strict? The solutions below do not merely state answers. They re-derive them — in the Take / So, / Now, / Check / Hence chains this book has used since chapter 1. And a solution that surprises you is a witness you do not yet own. Grade yourself on the chain, not the final line. An answer that arrives without its derivation is a coin flip wearing a verdict. And note which three questions carry solution figures: the ripple re-trace, the Booth decision box and the excess-3 map. Those three artefacts are the unit's most forgettable — which is precisely why they get pictures.",
  },
  {
    kind: 'para',
    text: "Before you begin, one full solution is narrated below at L3 depth. Read it to see what full credit looks like. It is the ripple trace — question R6 in the set at the end of this lesson. Why narrate this one? It is the unit's most representative synthesis item. It demands a stage-by-stage production, not a recalled sentence. Read the narration once. Then take the whole test cold anyway. The narration is the model, not the memory.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. A full-credit L3 solution, narrated — the ripple trace',
    steps: [
      'Take what the question actually demands. Not the answer — the answer is a single addition. It wants the stage-by-stage proof that a ripple adder produces it. Full credit lives in the stages, and the stages must be written in order.',
      'So, set the stage order LSB first. The carry is born at the bottom and climbs. The operands read $a = 1, 1, 1, 0$ and $b = 1, 1, 0, 0$ from bit 0 upward, with carry-in 0.',
      'Now, stage bit 0: $1 + 1 + 0$ gives sum 0 and carry-out 1. Write the row before moving on. The next stage\u2019s input depends on it.',
      'Now, stage bit 1: $1 + 1 + 1$ gives sum 1 and carry-out 1. The absorbed carry does not silence the stage\u2019s own overflow.',
      'Now, stage bit 2: $1 + 0 + 1$ gives sum 0 and carry-out 1. Then stage bit 3: $0 + 0 + 1$ gives sum 1 and carry-out 0. The ripple dies at the top.',
      'Check: reading the sum column from bit 3 down to bit 0 gives 1010. And the final carry-out 0 says the four result bits hold the entire answer.',
      'Hence $0111 + 0011 = 1010$ — and when question R6 asks for exactly this trace below, you already know what full credit looks like.',
    ],
    answer: '$0111 + 0011 = 1010$ with carry-out 0 — four stages, three riding carries, one dying at the top.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Recognition is not recall',
    text: "The self-test will feel easy while you read this lesson — every witness sits one paragraph away. But the feeling is not the passing. Write each answer before unfolding its solution. If the solution's chain surprises you, the witness was never yours. And the spaced-repetition schedule in the next section is aimed at exactly those surprises.",
  },
]

// ==================== seat 4R — part-dld4R-c.ts ====================

function dld4RRipplePanelSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const colX = [140, 240, 340, 440]
  const colW = 85
  const colHeads = ['bit 0', 'bit 1', 'bit 2', 'bit 3']
  const rows = [
    { label: 'a', y: 56, h: 28, vals: ['1', '1', '1', '0'], tint: '' },
    { label: 'b', y: 84, h: 28, vals: ['1', '1', '0', '0'], tint: '' },
    { label: 'carry in', y: 112, h: 32, vals: ['0', '1', '1', '1'], tint: '#d97706' },
    { label: 'sum S', y: 144, h: 32, vals: ['0', '1', '0', '1'], tint: '#059669' },
    { label: 'carry out', y: 176, h: 32, vals: ['1', '1', '1', '0'], tint: '#d97706' },
  ]
  let body = ''
  colX.forEach((x, i) => {
    body += `<text x="${x + colW / 2}" y="50" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${colHeads[i]}</text>`
  })
  rows.forEach((r) => {
    if (r.tint) {
      body += `<rect x="140" y="${r.y}" width="385" height="${r.h}" fill="${r.tint}" fill-opacity="0.10"></rect>`
    }
    body += `<text x="130" y="${r.y + r.h / 2 + 4}" font-size="11" fill="#64748b" text-anchor="end" ${halo}>${r.label}</text>`
    colX.forEach((x, i) => {
      body += `<rect x="${x}" y="${r.y}" width="${colW}" height="${r.h}" fill="none" stroke="#64748b" stroke-opacity="0.4" stroke-width="0.9"></rect>`
      body += `<text x="${x + colW / 2}" y="${r.y + r.h / 2 + 4.5}" font-size="13" fill="#1e293b" text-anchor="middle" ${halo}>${r.vals[i]}</text>`
    })
  })
  return `<svg viewBox="0 0 550 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panel re-tracing the ripple addition of 0111 and 0011: five rows of four columns running from bit 0 to bit 3, with the carry-in, sum and carry-out rows tinted, and the final sum 1010 with carry-out 0.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>Ripple re-trace — 0111 + 0011, columns run LSB → MSB</text>
${body}
<text x="20" y="232" font-size="11" fill="#64748b" ${halo}>each stage\u2019s carry-out becomes the next stage\u2019s carry-in — the ripple rides right</text>
<text x="20" y="248" font-size="11" fill="#64748b" ${halo}>it dies at bit 3: the sum reads 1010 with final carry-out 0</text>
</g>
</svg>`
}

function dld4RBoothBoxSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const cells = [
    { x: 160, y: 66, pair: '00', act: 'shift only', kind: 'neutral' },
    { x: 290, y: 66, pair: '10', act: 'subtract B', kind: 'warn' },
    { x: 160, y: 156, pair: '01', act: 'add B', kind: 'ok' },
    { x: 290, y: 156, pair: '11', act: 'shift only', kind: 'neutral' },
  ]
  const cellSvg = cells
    .map((c) => {
      const cx = c.x + 55
      const stroke = c.kind === 'warn' ? '#d97706' : c.kind === 'ok' ? '#059669' : '#64748b'
      const fill = c.kind === 'warn' ? '#d97706' : c.kind === 'ok' ? '#059669' : '#2563eb'
      const actFill = c.kind === 'neutral' ? '#64748b' : stroke
      const sw = c.kind === 'neutral' ? 1.1 : 1.5
      const fop = c.kind === 'neutral' ? 0.06 : 0.14
      return (
        `<rect x="${c.x}" y="${c.y}" width="110" height="80" rx="8" fill="${fill}" fill-opacity="${fop}" stroke="${stroke}" stroke-width="${sw}"></rect>` +
        `<text x="${cx}" y="${c.y + 38}" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${c.pair}</text>` +
        `<text x="${cx}" y="${c.y + 60}" font-size="11" fill="${actFill}" text-anchor="middle" ${halo}>${c.act}</text>`
      )
    })
    .join('')
  return `<svg viewBox="0 0 560 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Booth decision box: a two-by-two grid indexed by the multiplier bit Q0 and the history bit Q minus one, with cells 00 shift only, 10 subtract B, 01 add B and 11 shift only.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>The Booth decision box — the (Q0, Q−1) pair rules the cycle</text>
<text x="215" y="56" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>Q0 = 0</text>
<text x="345" y="56" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>Q0 = 1</text>
<text x="170" y="110" font-size="11" fill="#64748b" text-anchor="end" ${halo}>Q−1 = 0</text>
<text x="170" y="200" font-size="11" fill="#64748b" text-anchor="end" ${halo}>Q−1 = 1</text>
${cellSvg}
<text x="20" y="262" font-size="11" fill="#64748b" ${halo}>the pair watches run boundaries: 01 opens a run of ones (add B), 10 closes it (subtract B)</text>
<text x="20" y="278" font-size="11" fill="#64748b" ${halo}>00 and 11 sit inside or outside a run — nothing to correct, so the cycle just shifts</text>
</g>
</svg>`
}

function dld4RQuartetSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const colX = [120, 158, 196, 234]
  const rowY = [60, 98, 136, 174]
  const cw = 38
  const ch = 38
  const colLab = ['00', '01', '11', '10']
  const rowLab = ['00', '01', '11', '10']
  const idx = [
    ['0', '1', '3', '2'],
    ['4', '5', '7', '6'],
    ['12', '13', '15', '14'],
    ['8', '9', '11', '10'],
  ]
  const val = [
    ['0', '0', '0', '0'],
    ['0', '1', '1', '1'],
    ['X', 'X', 'X', 'X'],
    ['1', '1', 'X', 'X'],
  ]
  let body = ''
  colX.forEach((x, i) => {
    body += `<text x="${x + cw / 2}" y="54" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${colLab[i]}</text>`
  })
  rowY.forEach((y, i) => {
    body += `<text x="112" y="${y + ch / 2 + 5}" font-size="11" fill="#64748b" text-anchor="end" ${halo}>${rowLab[i]}</text>`
  })
  body += `<text x="139" y="40" font-size="11" font-style="italic" fill="#64748b" text-anchor="middle" ${halo}>CD</text>`
  body += `<text x="112" y="70" font-size="11" font-style="italic" fill="#64748b" text-anchor="end" ${halo}>AB</text>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      body += `<rect x="${colX[c]}" y="${rowY[r]}" width="${cw}" height="${ch}" fill="none" stroke="#64748b" stroke-opacity="0.4" stroke-width="0.9"></rect>`
    }
  }
  body += `<rect x="156" y="96" width="82" height="80" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.6"></rect>`
  body += `<rect x="194" y="96" width="82" height="80" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1.6"></rect>`
  body += `<rect x="118" y="134" width="158" height="82" rx="6" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.6"></rect>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const vcol = val[r][c] === 'X' ? '#d97706' : '#1e293b'
      body += `<text x="${colX[c] + 4}" y="${rowY[r] + 11}" font-size="10" fill="#64748b" ${halo}>${idx[r][c]}</text>`
      body += `<text x="${colX[c] + cw / 2}" y="${rowY[r] + 28}" font-size="13" fill="${vcol}" text-anchor="middle" ${halo}>${val[r][c]}</text>`
    }
  }
  const legend: Array<[number, string, string, string]> = [
    [66, '#2563eb', 'BD', 'B = 1 rows · D = 1 cols'],
    [111, '#7c3aed', 'BC', 'B = 1 rows · C = 1 cols'],
    [156, '#059669', 'A', 'A = 1 rows — the bottom half'],
  ]
  legend.forEach((l) => {
    body += `<rect x="310" y="${l[0]}" width="18" height="12" rx="2" fill="${l[1]}" fill-opacity="0.14" stroke="${l[1]}" stroke-width="1.4"></rect>`
    body += `<text x="336" y="${l[0] + 10}" font-size="12" font-weight="600" fill="#1e293b" ${halo}>${l[2]}</text>`
    body += `<text x="336" y="${l[0] + 25}" font-size="11" fill="#64748b" ${halo}>${l[3]}</text>`
  })
  body += `<text x="310" y="218" font-size="13" font-weight="600" fill="#1e293b" ${halo}>w = BD + BC + A</text>`
  body += `<text x="310" y="234" font-size="11" fill="#64748b" ${halo}>the care-set ones sit at 5, 6, 7, 8, 9</text>`
  body += `<text x="310" y="250" font-size="11" fill="#64748b" ${halo}>each group borrows don\u2019t-cares</text>`
  return `<svg viewBox="0 0 560 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Karnaugh map for output w of the BCD to excess-3 converter: a four by four grid with row and column headers in Gray order, cell values of 0, 1 and X, and three overlaid groups labelled BD, BC and A landing the cover w equals BD plus BC plus A.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>R4\u2019s map — output w of the BCD → excess-3 converter</text>
${body}
</g>
</svg>`
}

export const blocks4Rc: Block[] = [
  {
    kind: 'heading',
    text: 'Spaced Repetition: What to Re-Practise, and When',
  },
  {
    kind: 'para',
    text: "Every unit leaves two kinds of residue behind: keepers and forgettables. Think of learning to ride a bike. You learn it once, and it stays for years. Now think of memorising a shopping list. Leave it alone for a week, and it fades. The unit's knowledge splits the same way. The keepers are the identities and covers that re-derive in seconds — the XOR identities, the majority cover, the equivalence form, the six steps in their order. Learned once, they survive neglect. Why? Each is a short sentence with a logical anchor holding it down. The forgettables are different in kind. The Booth traces and the don't-care-rich map quartets are procedures with state. Register windows, run boundaries, care-sets — groups that lean on don't-cares to stay minimal. Procedures with state are what human memory lets fade first. There is a sequence to lose, not just a sentence. This unit has exactly two forgettables — the Booth pair rule with its traces, and the excess-3 quartet with its map. And the self-test knows it: they are the subjects of two of the three solution figures, with the ripple trace as their close cousin.",
  },
  {
    kind: 'para',
    text: "The schedule is the simple part, and it is deliberately unglamorous. Take the quiz in this lesson today. It is the recognition check: five items, fast. It warms the witnesses without straining them. Take the self-test the same day, cold. Mark every question whose solution chain surprised you. Those surprises are the week's entire homework. Before the week is out, re-take only the surprised items. When chapter 5 opens, re-take all ten. The spacing is the point. A witness re-produced after a gap is worth several re-readings at zero gap. And the two forgettables are exactly the ones the gaps will steal, if you let them. The roster below is the priority order.",
  },
  {
    kind: 'list',
    items: [
      'Re-run the Booth pair rule until the 01-adds / 10-subtracts reading is a reflex. Say the recoding witness $0111 = 1000 - 0001$ out loud.',
      "Re-draw the excess-3 quartet's w-map from memory. Ones at 5, 6, 7, 8 and 9; don't-cares on the six words outside the decade. Then read off $w = BD + BC + A$.",
      'Re-walk the six design steps on a problem you have never seen. The procedure is the unit\u2019s spine, and it must survive outside its home examples.',
      "Re-derive $xy + x'y\'$ from the XOR with De Morgan. The equivalence form is a keeper — but only if you can rebuild it.",
      'Re-trace the ripple $0111 + 0011$ once more, stage by stage, and watch the carry die at bit 3.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two forgettables are the GATE\u2019s favourites',
    text: "Be honest about the stakes. The GATE paper loves precisely the two things this unit lets fade: Booth-style recoding questions and don't-care-rich converter maps. The identities will carry you through the quick items. The forgettables are what separate the strong papers from the rest. Re-practise them first. Re-practise them often. Let the keepers look after themselves.",
  },
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 5 and the Catalogue',
  },
  {
    kind: 'para',
    text: "Chapter 5 is titled *Combinational MSI and LSI Blocks*. Its promise is exactly the concept map's bottom edge: the circuits you built by hand in this unit arrive as catalogue parts. Decoders — your code converter's truth table, packaged and pinned. Multiplexers — the selector circuits the design procedure kept producing whenever a problem asked one wire to choose among many. Magnitude comparators — the equality detector's bigger sibling, with the equivalence cell $xy + x'y'$ at the heart of each bit pair. ROM and PLA — the converter quartet's covers, frozen into a stored pattern and an AND plane. The hand-wired adder, the array's 16 AND gates, the parity tree: all of it becomes line items with datasheets. And the design question shifts from *how do I build this gate by gate* to *which part do I select*.",
  },
  {
    kind: 'para',
    text: "But feel the step down with your foot before you take it. The catalogue does not retire the hand-built understanding. The GATE paper still asks what is inside the package. Computer Organization and Architecture still needs you to know why a carry climbs a ripple chain stage by stage. And every MSI block's behaviour is nothing but a unit 4 truth table wearing a catalogue label. You are not graduating from this material. You are being handed the means of production for it. The quiz below is the last gate before the door. The ten questions after it are the unit signing its name. Take both cold. Grade yourself honestly. And carry the two forgettables into next week on purpose.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Catalogue parts do not retire the hand-built ones',
    text: 'Every MSI block in chapter 5 is a unit 4 circuit that someone else wired for you. The exam questions still ask what is inside the package. The architecture course still asks why the delay is what it is. Buying from the catalogue is cheap — and you already own the factory that makes everything in it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Look at this unit's concept map. Which edge carries the Booth pair test?",
        options: [
          '4.1 → 4.2 — the procedure meets the adder',
          '4.2 → 4.3 — adders feed shift-and-add',
          '4.3 → 4.4 — arrays feed the converters',
          '4.5 → 4.2 — XOR as the sum bit',
          '4.5 → 4.3 — XOR as the pair test',
        ],
        answer: 4,
        explain:
          "The Booth window's test is an XOR. The cycle acts exactly when $Q_0$ and $Q_{-1}$ differ. So the bridge runs from the XOR family of seat 4.5 into the multiply/divide engine of seat 4.3 — the last option. The first option names the procedure-to-adder edge, where 4.1's six steps meet $x + y$. The second names the adder-to-multiplier edge, which carries shift-and-add and the 2's-complement reading. The third is not an edge of the map at all — the array never feeds the converters. And the fourth is the XOR family's other bridge: the sum-bit signal $S_1 = x \\oplus y$ that lives inside every half adder.",
      },
      {
        q: "Seat 4.1's design procedure has six steps. Which step is the fourth?",
        options: [
          'Derive the truth table',
          'Simplify each output',
          'Draw the logic diagram',
          'Count the inputs and outputs',
          'Assign input and output symbols',
        ],
        answer: 0,
        explain:
          "The six steps run: state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram. So the truth table is the fourth step — the first option, and the hinge every later step hangs from. Simplify-each-output is the fifth step, and it is the one chapter 3 owns. Drawing the diagram is the sixth and last. Counting the inputs and outputs is the second. Assigning symbols is the third. Miss the order and you miss the discipline: the truth table must exist before anything can be simplified.",
      },
      {
        q: 'Watch the ripple trace $0111 + 0011$. The carry-out of bit 1 becomes…',
        options: [
          'the sum bit $S_2$',
          'the final carry-out of the whole adder',
          'the carry-in of bit 2',
          'a don\u2019t-care for the next stage',
          'the overflow flag of the COA reading',
        ],
        answer: 2,
        explain:
          "Ripple wiring is the whole point of the trace: each full adder's carry-out is soldered to the next stage's carry-in. So the carry minted at bit 1 arrives as bit 2's carry-in — the third option. Check the pinned trace: its bit 2 row indeed reads carry-in 1. The sum bit $S_2$ is bit 2's own output, produced after that carry lands — not the carry itself. The final carry-out is bit 3's carry-out, which reads 0 in this trace. No carry in a ripple chain is ever a don't-care — every one is consumed by the next stage. And an overflow flag belongs to the processor-level story, not to a wire inside this four-stage adder.",
      },
      {
        q: 'The Booth window reads $(Q_0, Q_{-1}) = 10$. What does the cycle do?',
        options: [
          'Shift only',
          'Add the multiplicand B',
          'Add B, then shift twice',
          'Subtract the multiplicand B',
          'Halt — the product is complete',
        ],
        answer: 3,
        explain:
          'The window 10 means the algorithm is sliding out of a run of ones. The run\u2019s bottom is leaving. So the cycle subtracts the multiplicand B — the fourth option. It is paying for the single add that will settle the whole run. The recoding witness $0111 = 1000 - 0001$ says exactly that: a run is its top minus its bottom. Shift-only is the 00 and 11 answer, for windows inside or outside a run. Add-B is the 01 answer, for a run opening at its top. Add-then-shift-twice invents a rule that does not exist — every acting cycle adds or subtracts once, then shifts once. And the algorithm stops on a cycle count, never on a pair reading.',
      },
      {
        q: 'Output $w$ of the BCD → excess-3 converter simplifies to…',
        options: ['$BD + BC$', '$BD + BC + A$', '$A + B + C$', "$C'D' + CD$", "$D'$"],
        answer: 1,
        explain:
          "The engine-verified cover of the high output is $w = BD + BC + A$ — the second option. The two product terms catch the mid-decade rows where B is high together with D or C. The single-literal term A catches the decade's whole top end. So the cover fires exactly on the care-set ones at 5, 6, 7, 8 and 9. $BD + BC$ alone misses the rows 1000 and 1001, where B is 0 but the output must still be 1. $A + B + C$ is neither minimal nor correct — it fires on rows where w is 0. $C'D\' + CD$ is a real cover from the same converter, but it belongs to output y. And $D\'$ likewise belongs to output z — both honest quartet members, offered as the wrong answer.",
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
            q: "(R1 · seat 4.1) State the majority voter's minimal cover. Then justify, in one sentence, why each term earns its place.",
            solution: [
              "Take the voter's specification: $M$ must be 1 exactly when at least two of the three inputs are 1. Majority rules. And with an odd panel, no tie is possible.",
              'So, list the ways a majority can form: $ab$ when a and b agree on 1, $ac$ when a and c agree, $bc$ when b and c agree. Three patterns — and there are no others.',
              'Now, check the unanimous case: $a = b = c = 1$ fires all three terms at once. That is fine — an OR never overcounts.',
              'Check the sparse cases: whenever two or more inputs sit at 0, no product of two uncomplemented literals can survive. So $M$ correctly stays 0.',
              'Hence the minimal cover $M = ab + ac + bc$ — the engine\u2019s unique minimal form. Each term is one two-way agreement, and the three terms together exhaust every majority.',
            ],
            answer: '$M = ab + ac + bc$ — three agreement terms, the unique minimal cover.',
          },
          {
            q: '(R5 · seat 4.5) The 4-input exclusive-OR is the odd function. State its census and prove the count.',
            solution: [
              'Take the 4-input XOR, $f = a \\oplus b \\oplus c \\oplus d$. By associativity, it fires exactly when an odd number of inputs is 1.',
              'So, pair up the 16 input words by flipping the first bit. Every word of the form $0bcd$ pairs with $1bcd$, and no word pairs with itself.',
              'Now, within each pair the weights differ by exactly one. So precisely one member carries odd weight — the flip changes the count by one, never by zero or two.',
              'Check that the pairing covers everything. The 16 words split into 8 disjoint pairs. So the odd population is exactly 8.',
              'Hence the census: the odd function fires on 8 of the 16 words — the engine\u2019s count, and the reason a parity checker is just a tree of XOR gates.',
            ],
            answer: '8 of the 16 words — one odd word per first-bit pair.',
          },
          {
            q: '(R10 · seat 4.1) Recite the six steps of the design procedure in order, and name the step that chapter 3 owns.',
            solution: [
              'Take the procedure as seat 4.1 shipped it — a discipline with six named steps, not a suggestion.',
              'So, recite in order: state the problem; count the inputs and outputs; assign symbols; derive the truth table; simplify each output; draw the diagram.',
              'Now, ask which step could not exist before chapter 3. The simplify step — map readings and the tabulation method are precisely the tools that step spends.',
              'Check the ordering logic. Nothing downstream can begin before the truth table exists. And nothing upstream cares how minimal the final circuit turns out to be.',
              'Hence the six steps — state, count, assign, tabulate, simplify, draw — with simplify-each-output as chapter 3\u2019s contribution and chapter 4\u2019s constant companion.',
            ],
            answer: 'State, count, assign, tabulate, simplify, draw — the simplify step belongs to chapter 3.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "(R2 · seat 4.2) Rebuild the full adder from two half adders, name the signal they share, and give the engine's sum column.",
            solution: [
              'Take the half adder\u2019s two confessions: sum $S_1 = x \\oplus y$ and carry $C_1 = xy$. That is everything a two-bit meeting can say.',
              'So, stand a second half adder on top of the first. Feed it the partial sum and the incoming carry. The final sum is $S = S_1 \\oplus z$.',
              'Now, the second half adder mints its own carry $C_2 = S_1 z$. It fires when the partial sum already overflowed and the incoming carry piles on.',
              'Check that the merge is honest: $C_1$ and $C_2$ can never fire together. Why? $C_1$ demands $x = y = 1$, which forces $S_1 = 0$ and kills $C_2$. So a plain OR suffices: $C = C_1 + C_2$.',
              'Hence the construction: two half adders and one OR, sharing $S_1 = x \\oplus y$. The engine\u2019s sum column down the eight rows reads $[0, 1, 1, 0, 1, 0, 0, 1]$.',
            ],
            answer: 'Two half adders plus one OR; the shared signal is $S_1 = x \\oplus y$; sum column $[0, 1, 1, 0, 1, 0, 0, 1]$.',
          },
          {
            q: '(R4 · seat 4.4) BCD → excess-3 is digit + 3. Check the rule at both endpoints of the care set, then write the full output quartet.',
            solution: [
              'Take the rule as a code sentence: excess-3 is BCD pushed up by 3. So the ten care words run from 0011 to 1100 — digit + 3, at every position of the decade.',
              'So, check the endpoints: BCD 0000 maps to 0011, and BCD 1001 maps to 1100. Three added at both ends of the care set, exactly as promised.',
              "Now, drop the ten rows onto four output maps. Read the minimal covers off the don't-care-rich grid: $w = BD + BC + A$, $x = B'D + B'C + BC'D\'$, $y = C'D\' + CD$, $z = D\'$.",
              'Check the cheapest output by hand. Adding three flips the low bit\u2019s parity every single time — an odd amount added to the digit. So $z = D\'$ is the rule made visible in one literal.',
              'Hence the quartet — four outputs, four covers, one rule — with $w = BD + BC + A$ leading and the other three one map away.',
            ],
            answer:
              "Endpoints 0000 → 0011 and 1001 → 1100; the quartet $w = BD + BC + A$, $x = B'D + B'C + BC'D\'$, $y = C'D\' + CD$, $z = D\'$.",
            figures: [
              {
                caption:
                  "The R4 map for output w: ones at 5, 6, 7, 8 and 9. Don't-cares on the six words outside the decade. The three groups — BD in blue, BC in violet, A in green — land the engine-verified cover $w = BD + BC + A$.",
                svg: dld4RQuartetSvg(),
              },
            ],
          },
          {
            q: '(R7 · seat 4.3) Why does the all-combinational 4 × 4 multiplier need 16 AND gates for its partial products? And what does the array trade for its speed?',
            solution: [
              'Take the shift-and-add view: a product is a sum of shifted multiplicands, one offered by each multiplier bit.',
              'So, go combinational: let every multiplier bit meet every multiplicand bit at once, each meeting gated by an AND.',
              'Now, count the meetings: 4 multiplier bits × 4 multiplicand bits = 16 AND gates. Each produces one partial-product bit in its proper position.',
              'Check what the ANDs buy. With all partial products present simultaneously, a carry-save adder tree compresses them in one propagation. No accumulator loop. No shift cycles. No cycle counter.',
              'Hence the trade the array makes: 16 AND gates plus the adder tree, spent to turn a sequence of cycles into a single combinational delay.',
            ],
            answer: '16 AND gates — the 4 × 4 meetings — feeding a carry-save tree: one propagation instead of a cycle sequence.',
          },
          {
            q: '(R8 · seat 4.4) Write the Gray → binary decoding chain and prove its key link, $B_2 = B_3 \\oplus G_2$.',
            solution: [
              'Take the encoder\u2019s chain as shipped: $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$. Each Gray bit is the XOR of neighbouring binary bits.',
              'So, start the recovery at the top: $B_3 = G_3$, because the encoder passes the leading bit through untouched.',
              'Now, use XOR\u2019s self-inverse law on the next link. From $G_2 = B_3 \\oplus B_2$, XOR both sides with $B_3$. The two $B_3$s annihilate, leaving $B_2 = B_3 \\oplus G_2$ — the R8 link.',
              'Check that the pattern cascades: $B_1 = B_2 \\oplus G_1$ and $B_0 = B_1 \\oplus G_0$. Each binary bit is recovered by XORing the running binary value with the next Gray bit.',
              'Hence the decoding chain $B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ — the encoder run backwards, an XOR cascade exactly of the family seat 4.5 catalogued.',
            ],
            answer:
              '$B_3 = G_3$, then $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ — self-inverse XOR undoes the encoder link by link.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: '(R3 · seat 4.3) State the Booth pair rule and justify it: why does the window 10 subtract while 01 adds?',
            solution: [
              'Take the window the algorithm watches: the current multiplier bit $Q_0$ and the one-bit history $Q_{-1}$. A two-bit glance at where the multiplier string is going and where it has been.',
              'So, the rule as shipped: 00 and 11 shift only; 10 subtracts the multiplicand B; 01 adds B — and every acting cycle shifts afterwards.',
              'Now, the justification is a recoding fact. A run of ones is worth its top minus its bottom — the pinned witness $0111 = 1000 - 0001$.',
              'So, when the window reads 01, the string is entering a run. The run\u2019s top bit is arriving now. So the cycle adds B once, at the top — one add standing for the whole run.',
              'Now, when the window reads 10, the string is leaving the run. The run\u2019s bottom must be paid back. So the cycle subtracts B once — the correction that makes the single top-add honest.',
              'Check on the longer pinned witness: $01110 = 10000 - 00010$. Even a run buried mid-string is one top minus one bottom. So the rule needs no special cases.',
              'Hence the economy: at most one add and one subtract per run instead of one add per one-bit — and no sign correction when the string ends.',
            ],
            answer: '00 and 11 shift; 01 adds B at a run\u2019s opening top; 10 subtracts B at its closing bottom — run recoding, one correction per run.',
            figures: [
              {
                caption:
                  'The R3 decision box: the $(Q_0, Q_{-1})$ window rules every cycle — 01 adds B as a run of ones opens, 10 subtracts B as it closes, and 00 or 11 shifts only. The recoding underneath: a run is worth its top minus its bottom, $0111 = 1000 - 0001$.',
                svg: dld4RBoothBoxSvg(),
              },
            ],
          },
          {
            q: '(R6 · seat 4.2) Trace the ripple addition $0111 + 0011$ stage by stage, LSB first, and give the sum and the final carry-out.',
            solution: [
              'Take the operands apart LSB first: $a = 1, 1, 1, 0$ and $b = 1, 1, 0, 0$, with the initial carry-in 0. The ripple is born at the bottom.',
              'So, stage bit 0: $1 + 1 + 0$ gives sum 0 and carry-out 1 — the very first stage overflows.',
              'Now, stage bit 1: $1 + 1 + 1$ gives sum 1 and carry-out 1. The incoming carry is absorbed, and a fresh one is minted.',
              'Now, stage bit 2: $1 + 0 + 1$ gives sum 0 and carry-out 1. The ripple rides on through a column with no new operands of its own.',
              'Now, stage bit 3: $0 + 0 + 1$ gives sum 1 and carry-out 0. The last carry is absorbed, and the ripple dies at the top.',
              'Check against the engine\u2019s trace: the carry column reads 1, 1, 1, 0 riding right, exactly the four rows the panel redraws.',
              'Hence $0111 + 0011 = 1010$ with final carry-out 0 — the sum assembled one stage at a time, which is the entire meaning of ripple.',
            ],
            answer: '$0111 + 0011 = 1010$, carry-out 0.',
            figures: [
              {
                caption:
                  'The R6 ripple re-trace of $0111 + 0011$: columns run LSB → MSB, and the tinted rows are the carry river. Each stage\u2019s carry-out becomes the next stage\u2019s carry-in, dying at bit 3 to leave sum 1010 and carry-out 0.',
                svg: dld4RRipplePanelSvg(),
              },
            ],
          },
          {
            q: "(R9 · seat 4.5) Derive the equivalence function's sum form $xy + x'y'$ from the XOR, and say what the function detects.",
            solution: [
              'Take equivalence as XOR\u2019s mirror: $x \\odot y = (x \\oplus y)\u2019$. It is the function that fires when two bits agree.',
              "So, expand the XOR into its two disagreement patterns: $x \\oplus y = x'y + xy\'$.",
              "Now, complement with De Morgan, factor by factor: $(x'y + xy\')' = (x'y)' \\cdot (xy\')' = (x + y\')(x\' + y)$. Each factor flips only its own literals.",
              "Now, multiply out: $(x + y\')(x\' + y) = xy + x'y\'$ — the two agreement patterns remain, with the annihilating terms $xx\'$ and $y'y$ falling to zero.",
              'Check the reading: the result is 1 exactly when both bits are 1 or both are 0. Agreement! That is why an equality detector XNORs each bit pair and ANDs the verdicts together.',
              "Hence $x \\odot y = xy + x'y\'$: the equivalence form as a two-pattern sum, the exact mirror of XOR's two disagreements.",
            ],
            answer: "$(x \\oplus y)' = xy + x'y'$ — it detects agreement, the equality detector\u2019s per-bit cell.",
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson4R: Lesson = {
  id: 'dld-unit-4-completion-review',
  number: '4.R',
  title: 'Unit 4 Completion Review',
  concepts: ['the unit census', 'the concept map', 'the whole-unit self-test', 'spaced repetition for the two forgettables', 'the GATE lens on unit 4'],
  objectives: ['re-derive the five seats\u2019 flagship witnesses from memory', 'connect every cross-link of the unit concept map', 'score yourself honestly on the ten-question self-test with its worked solutions', 'plan a revision week around the Booth traces and the map quartets'],
  prerequisites: ['dld-design-procedure-discipline', 'dld-adders-subtractors', 'dld-multiplication-division-shift-add', 'dld-code-converters-multilevel', 'dld-xor-equivalence-functions'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-mano-ch8', 'cs-dld-stallings-ch11', 'cs-dld-nptel-comb'],
  blocks: [...blocks4Ra, ...blocks4Rb, ...blocks4Rc],
}
