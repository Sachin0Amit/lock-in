import type { Block } from '../../../src/data/library/types'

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
<text x="285" y="34" font-size="11" font-style="italic" fill="#64748b" ${halo}>Unit 4 — combinational design</text>
${nodeSvg}${edgeSvg}${labelSvg}
</g>
</svg>`
}

export const blocks4Ra: Block[] = [
  {
    kind: 'heading',
    text: 'Where the Unit Sits: The First Circuits That Genuinely Compute',
  },
  {
    kind: 'para',
    text: "Unit 4 was the chapter in which this book's quiet accumulations turned into circuits that genuinely compute. Chapter 1 taught representations: the complement methods of section 1.3, the parity and Hamming ideas of section 1.5, and the code lands of section 1.6 — BCD, excess-3 and Gray. Chapter 2 taught the algebra of switching circuits, from minterms and Σ-lists to the NAND and NOR universality that made a single gate species sufficient. Chapter 3 taught simplification: the map readings, the two-level NAND/NOR law, the don't-cares, the tabulation method. What none of those chapters could claim was a circuit that adds, translates, votes or checks. Unit 4 claimed exactly that. Seat 4.1 installed the design procedure as a discipline; seat 4.2 aimed that procedure at addition and subtraction; seat 4.3 raised multiplication and division on top of the adder; seat 4.4 mapped the code translators and pushed two-level logic into multilevel NAND and NOR territory; seat 4.5 closed the XOR family album. Five seats, one arc: from *simplify this expression* to *this machine computes*.",
  },
  {
    kind: 'para',
    text: "It is worth being honest about where that leaves you. The tools are now spent: every map reading, every universality trick and every don't-care from chapter 3 was cashed in somewhere in this unit, and the receipts are the circuits themselves. What chapter 5 will do is industrialise the spend — the adder you wired by hand becomes a catalogue line item, the code converter becomes a stored table, and whole families of unit 4 circuits arrive as MSI and LSI blocks: decoders, multiplexers, magnitude comparators, ROM and PLA. Between the spending and the industrialisation sits this review, whose only job is to make sure nothing you paid for in unit 4 leaks away before chapter 5 collects the dividend. That is also the honest reason a review seat exists at all: the GATE paper's digital-logic section draws its combinational-design and arithmetic questions from exactly this material, and Computer Organization and Architecture will assume every adder and every parity trick below without re-explaining a single one.",
  },
  {
    kind: 'para',
    text: "One rule governs everything you are about to read: this review introduces no new material. Every cover, table, trace and rule below re-derives or re-censuses something a seat 4.1-through-4.5 lesson already shipped, and every number is an engine-verified pin from the chapter's verification run — the same pins the original lessons printed. Where a derivation appears, it is one you have already seen; where a census appears, it counts witnesses you already own. The review's added value is the linking: the census lines the seats up side by side, the concept map wires them together, the self-test at the very end asks you to produce — not recognise — the unit's flagships from memory, and the closing schedule tells you which of them to re-practise before they fade.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A review re-derives; it does not reread',
    text: "There is a comfortable way to read this lesson — nodding as each witness scrolls past — and it is worth almost nothing, because recognition fades within days. The lesson is built for production instead: say the covers aloud before you look, re-trace the ladders with your own pencil, and let the ten questions at the end tell you the truth about what you own. Everything below is engineered for that second, harder, durable kind of reading.",
  },
  {
    kind: 'para',
    text: "A word about the unit's title, because it is the quietest important fact in the chapter. Combinational design means the outputs are functions of the inputs alone: no clock, no memory, no state. Every circuit in this unit, from the voter to the parity tree, answers the same instant it is asked, and answers the same way every time it is asked the same question. That is why the truth table is the unit's native document, and why the procedure's truth-table step is the hinge the whole discipline turns on. Chapter 5 stays on this side of the line with bigger blocks; the sequential half of the machine waits in a later chapter, and when it arrives it will assume this unit cold. The review you are holding is the insurance policy that it arrives cold and stays cold.",
  },
  {
    kind: 'heading',
    text: 'The Unit Census: Five Seats, Five Flagships',
  },
  {
    kind: 'para',
    text: "A census is a roll call with receipts. The table below lines up the unit's five seats, gives each a one-sentence contribution, names the engine-verified flagship witness each seat shipped, and says why the GATE examination cares. Read it as the unit's balance sheet: the contributions are what the seats did, the witnesses are what they left behind, and the verification engine checked every witness on every row before any lesson was allowed to print it. Nothing in the table is new; everything in it is load-bearing. The illustration walks the five flagships in one pass before the table freezes them into rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the five flagships in one pass',
    steps: [
      "Take seat 4.1's witness first: the majority voter $M = ab + ac + bc$, three terms with each naming one way a pair of inputs can agree. Run the design procedure honestly — state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram — and this cover is where the simplify step lands.",
      "So, move to seat 4.2's full adder: two half adders and an OR gate, sharing the signal $S_1 = x \\oplus y$ between them. The engine's receipt is the sum column $[0, 1, 1, 0, 1, 0, 0, 1]$, confirmed on all eight rows of the truth table.",
      "Now, seat 4.3's ladder: $55 = 1011 \\times 0101$, built by shift-and-add. The multiplier bits read LSB first as 1, 0, 1, 0, so the rungs are the partial products 1011, 0, 101100 and 0 — the zero rungs are the multiplier's 0 bits doing their honest nothing. The Booth pair rule reads the very same product off run boundaries instead: 01 adds, 10 subtracts.",
      "Now, seat 4.4's translator: BCD → excess-3 is digit + 3, ten care rows running from 0000 → 0011 up to 1001 → 1100, and the map quartet that reads them off lands $w = BD + BC + A$ with its three partners close behind.",
      "Check seat 4.5's census: the 4-input XOR is the odd function, firing on exactly 8 of the 16 input words — the family's formal portrait, and the reason a parity checker is a tree of these gates rather than a pile of clauses.",
      "Hence the unit in one sentence: a procedure, an engine, a translator and a parity gate — five seats, five witnesses, one discipline.",
    ],
    answer:
      "The five flagships: $M = ab + ac + bc$; the two-half-adder full adder sharing $S_1 = x \\oplus y$; $55 = 1011 \\times 0101$ with the Booth pair rule; the digit + 3 quartet led by $w = BD + BC + A$; and the odd function's 8-of-16 census.",
  },
  {
    kind: 'table',
    caption: 'The unit 4 census — five seats, their contributions, their engine-verified flagship witnesses, and the GATE angle on each.',
    head: ['Seat', 'Contribution in one sentence', 'Flagship witness (engine-verified)', 'GATE relevance'],
    rows: [
      [
        '4.1 — the design procedure',
        "Turned *design a circuit* into a six-step discipline: state the problem, count inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram.",
        'The voter $M = ab + ac + bc$',
        'Minimal-cover items ask for exactly this kind of two-level reading.',
      ],
      [
        '4.2 — adders and subtractors',
        "Aimed the procedure at $x + y$ and $x - y$, from the half adder through the ripple chain to the 2's-complement reading of subtraction.",
        'The full adder from two half adders, sharing $S_1 = x \\oplus y$',
        'Arithmetic circuits are the most-asked GATE combinational skills.',
      ],
      [
        '4.3 — multiply and divide',
        'Composed multiplication and division from add, subtract and shift sequences — plus one all-combinational array that needs no cycles at all.',
        '$55 = 1011 \\times 0101$ by shift-and-add, plus the Booth pair rule (01 adds, 10 subtracts)',
        'Array and recoding items trace these very ladders and rules.',
      ],
      [
        '4.4 — codes and multilevel circuits',
        "Mapped code converters onto don't-care-rich maps and pushed two-level logic into multilevel NAND and NOR networks.",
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
        def: "Seat 4.1's six-step discipline: state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram.",
      },
      {
        term: 'Majority voter',
        def: 'A circuit whose output is 1 exactly when at least two of its three inputs are 1 — the unit\u2019s first witness, $M = ab + ac + bc$.',
      },
      {
        term: 'Half adder and full adder',
        def: 'The two-bit and three-bit meeting rooms: the half adder reports $x \\oplus y$ and $xy$; the full adder chains two of them to swallow the incoming carry.',
      },
      {
        term: 'Ripple carry',
        def: 'The wiring that feeds each full adder\u2019s carry-out into the next stage\u2019s carry-in, so the carry climbs from the LSB stage to the MSB stage.',
      },
      {
        term: 'Shift-and-add',
        def: "The multiplier's discipline: read the multiplier LSB first, add the shifted multiplicand on a 1, shift along on a 0.",
      },
      {
        term: 'Booth recoding',
        def: 'Reading a run of ones as its top minus its bottom, so each run costs one add and one subtract instead of one add per bit — the pair rule 01 adds, 10 subtracts.',
      },
      {
        term: 'Code converter',
        def: 'A combinational circuit that translates one encoding into another — the unit\u2019s example moved BCD to excess-3, digit + 3 at every position of the decade.',
      },
      {
        term: "Don't-care",
        def: "An input combination whose output is left unspecified — for the converter, the six words outside the BCD decade, and exactly what lets the minimal covers shrink.",
      },
      {
        term: 'Multilevel circuit',
        def: "A network whose gates cascade beyond two levels; seat 4.4's block method converts it to NAND-only or NOR-only form by substitution and inverter cancellation.",
      },
      {
        term: 'Odd function',
        def: 'The XOR of several variables — 1 exactly when an odd number of inputs is 1; the 4-input version fires on 8 of the 16 words.',
      },
    ],
  },
  {
    kind: 'para',
    text: "Two patterns are worth pulling out of the census before you move on. First, every seat pairs a procedure with a witness: the design procedure with the voter's cover, the adder construction with the shared XOR signal, the shift-and-add discipline with the 55 ladder and the Booth pair rule, the map method with the excess-3 quartet, the XOR algebra with the odd-function census. Procedures are how the seats worked; witnesses are what they left — and witnesses are what you carry forward, which is why the self-test at the end of this lesson asks for them by name. Second, the witnesses are portable. The voter's cover is a two-level minimisation pattern that reappears in any majority-flavoured question; the two-half-adder construction is the inside of every catalogue adder ever shipped; the Booth rule is the recoding behind hardware multiplication; the converter quartet is the shape of every don't-care-rich map you will ever be handed; and the odd function is a parity checker waiting to be asked for.",
  },
  {
    kind: 'para',
    text: "The census is also honest about provenance. These flagships are this book's own: the engine checked the voter's cover row by row, confirmed the full adder's sum column on all eight rows, re-computed the 55 ladder and the Booth rule's cycle behaviour, matched the excess-3 quartet against its ten care rows, and counted the odd function's eight words of sixteen. Where a classic construction exists in every textbook — the half adder, the Booth rule, the BCD-to-excess-3 converter — this book composed its own derivation paths and pinned its own numbers on purpose, so that when you rehearse a witness below you are rehearsing a checked fact, not a folk memory. That is also why the review can afford to be confident: it re-censuses only what the engine already verified.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the census leans GATE-ward',
    text: "Combinational design and arithmetic are the most-asked GATE circuit skills, and the census's right-hand column says so seat by seat. Notice the pattern: GATE items rarely ask for a procedure by name — they hand you the procedure's output and ask you to recognise where it came from. That is exactly the recognition-versus-production gap the self-test trains, and exactly why the witnesses, not the seat narratives, are the things to keep.",
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Six Bridges Between the Seats',
  },
  {
    kind: 'para',
    text: "The census lists the seats; the concept map explains why they had to meet. The diagram below draws the unit as a labelled graph: the five seats sit inside the dashed unit container, chapter 3 and chapter 1's code lands feed in from the left, and chapter 5 with Computer Organization and Architecture receive at the bottom. Every edge carries a label naming the bridge it stands for — there are no decorative lines and no arrows without cargo. If you can narrate each edge aloud, saying what travels across it and why the destination needs it, then the unit is yours as a structure rather than as a list of five unrelated lessons.",
  },
  {
    kind: 'para',
    text: "Three reading paths through the map repay the walk. The arithmetic path runs left to right along the top: the design procedure meets $x + y$ in seat 4.2, and the adder then feeds seat 4.3's shift-and-add ladder along with the 2's-complement reading of subtraction. The translation path crosses the middle: chapter 1's codes return as seat 4.4's converters, the converters lean on seat 4.5's XOR family, and the XOR family pays the favour back three times — into the adder's sum bits, into the Booth pair test, and into the Gray chains. The industrial path runs out of the bottom: the whole container drains into chapter 5's MSI blocks and into the ALU of Computer Organization and Architecture. The next section walks all six bridges slowly, one paragraph each, because the bridges are the review.",
  },
  {
    kind: 'figure',
    caption:
      "The unit 4 concept map: the five seats inside the dashed container, chapter 1's code lands and chapter 3 feeding in from the left, chapter 5 and COA receiving at the bottom — every edge labelled with the bridge it carries.",
    svg: dld4RConceptMapSvg(),
  },
]
