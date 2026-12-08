import type { Block } from '../../../src/data/library/types'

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
    text: 'The last section ended with a promise: no more layers, but an assembly. Here is the assembly. The figure below is one honest machine — two input registers, an arithmetic unit with the adder of 4.2 at its heart, an accumulator for the results, and a control unit sequencing the traffic — and the walk this section gives it has one rule: not one box, not one wire, not one arrow may appear that some earlier lesson did not already make unremarkable. Read the page as the book’s table of contents wearing silicon, and read the walk that follows as that claim’s audit. If the audit passes, the map is no longer a diagram you have seen. It is a machine you can build.',
  },
  {
    kind: 'figure',
    caption: 'The map assembled as one honest machine: input registers A and B (7.1) load from the internal bus (7.4); the ALU carries 4.2’s adder in its heart with a 5.2 mux tree for steering and 2.4’s gates for law, the postulates P1-P6 beneath; the accumulator ACC is a 7.1 register over a 6.1 flip-flop bank; and the control unit — a 6.2 state machine, its fetch and exec loop — sequences 7.4’s register transfers down the dashed control lines. Top left, the same page in 9.1’s HDL: ACC <= ACC + MDR.',
    svg: dld101DataPathSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Data path',
        def: 'The registers and the arithmetic between them — the parts of the machine that compute. Everything on the flagship page except the control unit: registers, bus, ALU, accumulator.',
      },
      {
        term: 'Control unit',
        def: 'The state machine that decides which register transfer happens at each clock edge. It speaks 7.4’s micro-operations down the control lines; it never touches the data itself.',
      },
      {
        term: 'Accumulator',
        def: 'The register the ALU’s results park in — 7.1’s bank with a name and a job: the machine’s running total, whose next value depends on its own present value.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Walk it as layers, not parts. Start at the two blue boxes on the left. Input registers A and B are 7.1’s definition made physical: n flip-flops of 6.1, clocked as one word, each with a load enable waiting on its dashed line. They load from the internal bus — 7.4’s discipline of one shared set of wires that all the transfers ride, because wiring every register to every other register directly is a wire count nobody pays. And notice, before moving on, what is *not* drawn: every register on this page — A, B, ACC, and the control unit’s own state register — is the same object underneath, a bank of edge-clocked cells, and the clock that paces them all is the rail the page never draws, exactly as the figure’s footer admits.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The half-adder seed, audited on the axioms',
    steps: [
      'Take the smallest arithmetic the book allows: two inputs A and B, two outputs — the sum $S = A \\oplus B$ and the carry $C = A \\cdot B$ — and two gates. This is 4.2’s seed, and every adder on the flagship page grows from it.',
      'So enumerate the four rows a 2-input function owns: $A = 0, B = 0$ gives $S = 0$ and $C = 0$; $A = 0, B = 1$ gives $S = 1$ and $C = 0$; $A = 1, B = 0$ gives $S = 1$ and $C = 0$; $A = 1, B = 1$ gives $S = 0$ and $C = 1$.',
      'Now audit each row against 2.1: closure (P1) licenses every answer being a level again; commutativity (P3) is why swapping A and B leaves the table unchanged — rows two and three agree; the complement law (P5) underwrites the XOR’s flip; and the distributive law (P4) is the shape of the carry’s AND. No row computes anything the six postulates do not license.',
      'Check the census: two inputs, $2^2 = 4$ rows, two gates, one bit of arithmetic — the smallest honest adding the book can do.',
      'Hence the seed passes the audit: one-bit addition, lawful all the way down, which is why it may sit inside the assembled machine’s ALU without an apology.',
    ],
    answer: 'Every row of the half-adder is a theorem of P1-P6: across the four input rows the sums are 0, 1, 1, 0 and the carries are 0, 0, 0, 1 — one-bit addition, licensed by the axioms.',
  },
  {
    kind: 'para',
    text: 'Step inside the violet box. The ALU’s heart is 4.2’s adder — Illustration 1’s two-gate seed, chained bit slice after bit slice exactly as the chapter drew it — and the arithmetic it was born with still rides there: subtraction is addition wearing layer 1’s complement trick, so the same adder does both jobs and no subtractor ever gets built. Around the heart sits 5.2’s steering: which operation the ALU performs is a routing question, a multiplexer question, and the mux law answers it. And every gate in the box — the ones the figure abbreviates and the ones it leaves to your imagination — is 2.4’s census obeying 2.1’s law, the audit you just watched Illustration 1 run. The ALU is not a new component. It is four chapters of combination standing in a row.',
  },
  {
    kind: 'para',
    text: 'Results park in the accumulator. ACC is 7.1 again — a bank of 6.1 flip-flops, one word wide, clocked as one unit — distinguished from input register A only by its job: it is the running total, the register whose next value depends on its own present value. That dependence is the whole idea of an accumulator, and it is why the machine’s central sentence, ACC ← ACC + MDR, is a loop of the page onto itself: the ALU’s output rides back to become the next input. Zoom in on the machine’s memory layer and the chain inside that sentence appears — one flip-flop, banked into a register, speaking a transfer. The next figure draws the zoom.',
  },
  {
    kind: 'figure',
    caption: 'The machine’s memory layer blown open: one flip-flop (6.1) banked into a register (7.1), the register speaking transfers (7.4) — ACC ← ACC + MDR is the control unit’s daily sentence. The layer’s other lessons line up beneath, from 6.2’s analysis discipline to 7.5’s mod-6 audit, and what it hands upward is state itself: the machine can now remember where it is.',
    svg: dld101LayerDetailSvg(),
  },
  {
    kind: 'para',
    text: 'The amber box at the bottom is the machine’s decider. The control unit is a state machine in exactly 6.2’s sense: a bank of flip-flops holding a present state, a cloud of excitation logic choosing the next, and — because 6.2’s analysis discipline runs backwards from wiring to diagram — a box you could audit from its circuit alone. Its codes are 6.3’s question at machine scale: the two-state fetch and exec loop drawn in the figure needs $\\lceil \\log_2 2 \\rceil = 1$ state flip-flop, and a fuller controller with more states spends more bits by the same ceiling arithmetic. What it emits is 7.4’s micro-operations down the dashed lines — load enables, ALU selects, bus routing — one honest verb per state. The data path supplies the nouns; the control unit is the grammar.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One instruction, end to end',
    steps: [
      'Take the machine’s day job: execute one transfer — fetch, then add — under the control unit’s two-state loop.',
      'So fetch: at the first clock edge the controller, sitting in its fetch state, raises the memory select, and the bus carries one operand word into input register B — a 7.1 load over 7.4’s bus. In the fuller machine this box is the memory-data register, which is why the census’s sentence names MDR; our abbreviated page lets input register B play the role.',
      'Now execute: at the next edge the controller steps to exec, the steering mux routes the operand and ACC into the ALU, 4.2’s adder makes the new total, and the result parks in the accumulator — the transfer ACC ← ACC + MDR, one loop of the page onto itself.',
      'Check the bookkeeping: two edges, one instruction; the controller is a two-state machine, so its state register is one flip-flop wide; and nothing the walk did outran the slowest register-to-register path — 7.2’s law, priced per path by 9.3’s timing station.',
      'Hence one instruction is four chapters walking in step: 7.1’s banks, 4.2’s adder, 6.2’s controller, 7.4’s transfers — paced by the clock rail the page never draws.',
    ],
    answer: 'Fetch parks the operand on edge one; execute adds it into ACC on edge two — ACC ← ACC + MDR — sequenced by a two-state controller whose state register is one flip-flop wide.',
  },
  {
    kind: 'para',
    text: 'Say the machine in 9.1’s HDL and the whole page collapses into text — the line the flagship figure whispers in its top-left corner, ACC <= ACC + MDR, is 7.4’s notation with a keyboard, and one such line per register transfer is the whole machine. Then hand the text to 9.2 and 9.3’s flow and the page comes back as fabric: the seven stations walk it — elaborate, synthesise, map to LUTs, place, route, close timing, program the bitstream — and each station is an earlier layer automated. The mapping step stores what the map of 3.1 drew: an n-input cloud becomes $2^n$ addressed bits, the LUT law. The timing station prices what 7.2’s law warned about: every register-to-register path gets the witness arithmetic — the 1.2 + 2.4 + 2.4 + 0.8 ns budget — and the design passes or fails on the clock it chose. Nothing in the flow is new law. It is the seven layers, executed.',
  },
  {
    kind: 'table',
    caption: 'The assembled machine part by part — a census a stranger could rebuild the page from. Not one row is new; every row is an earlier lesson doing its job at machine scale.',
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
    text: 'The walk keeps promising that nothing is new, and the three paragraphs that follow make the promise precise — they are the bridge sentences, said vertically. First: the axioms P1-P6 sit under the ALU’s gates. This is not a metaphor about origins; it is a fact about every row the gates compute. When the adder’s XOR answers 1 for inputs 1 and 0, closure has licensed the answer being a level at all, and the complement law has licensed the flip. Illustration 1 audited the half-adder on exactly this basis, and the audit scales without limit: the figure below tags all six postulates on the two-gate seed, and a data path is that seed repeated until the counting stops. Delete 2.1 from the stack and the ALU does not become slower — it becomes meaningless, a box of voltages with no licence to be arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The first bridge, said vertically: the half-adder as two gates — XOR for the sum, AND for the carry, inputs A and B, outputs $S = A \\oplus B$ and $C = A \\cdot B$ — with the six postulates P1 to P6 tagged at the right, each one a licence the gates cash on every row they compute.',
    svg: dld101AxiomGateSvg(),
  },
  {
    kind: 'para',
    text: 'Second: the K-map sat under every minimisation the tools now do. The census echo said it once — a 4-variable function is sixteen map cells, an 8-input 3-select multiplexer, or sixteen LUT bits; geometry, routing, memory — and the modern arc’s punchline was that the costumes are one suit. Now say the working version: when the synthesis station of 9.3 shrinks your clouds, the algorithm it runs is 3.2’s grouping law wearing an industrial engine — a group of $2^g$ cells still eliminates g variables, whether the group is drawn by your pencil on a sixteen-cell map or found by a tool in a netlist of a hundred thousand nodes. The map of 3.1 is the tool’s native data structure, the truth table; the tool is you, at a scale you could not sit still for. Every time it reports a LUT count, it is quoting the grouping law back at you in its own dialect.',
  },
  {
    kind: 'para',
    text: 'Third: the flip-flop sits under every register. Every blue box on the flagship page — A, B, ACC, the state register inside the control unit — resolves under the zoom into banks of 6.1’s cells, and every cell is layer-4 gates wrapped in the loop layer 4 never made. Under the flip-flops, one level lower still, sits the thing the figure’s footer names: the clock, the rail the page never draws, the load-bearing wall that 8.1’s audit taught you to respect by removing. That is the machine’s full verticality — axioms under gates, map under minimisations, flip-flops under registers, clock under everything — and it is why the machine can be honest: nothing in it is standing on nothing.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Three under-statements',
    text: 'The machine’s verticality in three sentences: the postulates P1-P6 sit under every gate the ALU computes; the K-map of 3.2 sits under every minimisation the tools run; the flip-flop of 6.1 sits under every register on the page. A fourth sits under those three, silent by nature: the clock, under everything. When an examiner asks what a data path is made of, the honest answer is a reading of this stack — silicon at the top, axioms at the bottom, and not one layer that can be removed without the sentence above it losing its subject.',
  },
  {
    kind: 'heading',
    text: 'The close — the map as a reading order',
  },
  {
    kind: 'para',
    text: 'And so the map’s deepest claim, waiting since the first section said it: the seven layers are not an arrangement, they are a reading order — a dependency chain in which each layer assumes the one below. The strip below is the claim drawn: seven chips, one per layer, arrows between them, and the machine at the end as the assembly rather than an eighth rung. Beneath the chips sit the seven bridge sentences — one honest line per arrow, the same sentences this lesson’s sections said aloud. Read the strip left to right and you are reading the book the only way it can be read; audit any arrow and you have proved the order, because each sentence names what the lower rung left unfinished and the upper rung finished.',
  },
  {
    kind: 'figure',
    caption: 'The map as a reading order: the seven layers as chips read left to right — binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc — ending at the dashed ch.10 machine. Beneath, the seven bridge sentences, one honest line per arrow: what each layer added, and what it honestly left.',
    svg: dld101ReadingOrderSvg(),
  },
  {
    kind: 'para',
    text: 'The proof is the shuffle test: try to teach the layers in any other order and count the dangling references — the sentences whose subjects have not been introduced. The starkest version is the shortest sentence the modern arc owns, and the list walks it downward, rung by rung.',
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
    text: 'That is six rungs under one line of code, and the line does not even mention the clock. Teach 9.1 first — the "most modern first" proposal the exercises audit — and every one of those references dangles in the air. The order is not pedagogy’s convenience; it is the subject’s shape. This is also, quietly, why the map is an exam prediction: a syllabus that tests digital logic is testing these dependencies, and a paper that respects the subject will walk its questions up the same seven rungs. The callout below says what that means when the paper is the GATE.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the map is the syllabus’s shape',
    text: 'The GATE paper’s Digital Logic section walks the map’s rungs in order: number systems and codes (layer 1), Boolean algebra and minimisation (layers 2-3), combinational circuits (layer 4), sequential circuits and FSM timing (layers 5-6), and — named in the modern syllabus outright — HDL basics, programmable architectures and the design flow (layer 7). Nothing in that list surprises a reader of this book, because the syllabus and the dependency chain have the same shape: both are the subject. Study the rungs in order, then read the paper as a walk you have already taken — the quick marks are the censuses, and every "new" topic hangs on a rung you own.',
  },
  {
    kind: 'para',
    text: 'Two lessons remain in the book, and both exist to test the ownership the opening promised. Lesson 10.2 takes the craft census: every skill the ten chapters taught — counting, proving, minimising, designing, timing, describing, mapping — counted, priced, and quizzed until the census is yours on demand. Lesson 10.3 builds the doorstep machine: the smallest honest machine the map supports, put together part by part until it runs — the assembly you have been reading about since this section opened, made real on a bench. Beyond the book, the doorway opens on computer architecture, where this same data path grows a program counter and becomes a processor; but that is another shelf. The book opened with a wire that could say one of two things. It closes with a machine that adds — lawfully, that remembers where it is, and that finishes on time. The distance between those two sentences is the map you just walked; walk it once more from memory, and it is yours.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The close argues the map is a reading order, not a convention. What makes the seven layers a dependency chain rather than a preference?',
        options: [
          'The chapters happen to be numbered in teaching order, and tradition keeps them there.',
          'Each layer’s tools only compile after the layer above is described.',
          'An examination board fixed the sequence, and the book follows the ruling.',
          'The layers are ordered by page count, longest rung first.',
          'Each layer assumes the one below — delete a lower rung and every sentence above it loses its subject.',
        ],
        answer: 4,
        explain:
          'The chain is logical, not administrative: each layer assumes the one below, so deleting a lower rung strands the ones above — remove layer 5 and 9.1’s HDL has no registers to describe; remove layer 2 and nothing licenses a gate’s truth table. The numbering is not tradition keeping a seat warm: chapters share and split rungs (ch.4-5, ch.6-7) precisely because the layers, not the chapters, are the units. No tool constrains the teaching order — the constraint is meaning. And no board fixed the sequence: Huntington’s postulates date from 1904, decades before any syllabus cared. Page count is not the key either — ch.1 carries eight lessons and ch.8 four, and neither length nor its reverse gives the order; the dependencies do.',
      },
      {
        q: 'In the assembled data path, what does the map say sits under the ALU’s gates — under every gate on the page?',
        options: [
          'The clock, coordinating every switch it permits.',
          'The bitstream, configuring the fabric before it runs.',
          'The six postulates P1-P6 — every row the gates compute is a theorem of 2.1.',
          'The testbench, checking each output as it appears.',
          'The LUT, storing the function before it is built.',
        ],
        answer: 2,
        explain:
          'Under every gate sits the law it computes: each row a gate produces is a theorem of the six postulates — closure licenses the answer being a level, the complement law underwrites the XOR’s flip, and Illustration 1 audited the half-adder on exactly that basis. The clock coordinates registers (layer 5), not gate law — a combinational cloud is lawful between edges and ignorant of them. The bitstream configures the programmable fabric (layer 7); the same gates obey the same algebra whether the function is wired once or configured nightly. The testbench is verification — 4.1’s step six grown into the 9.3 flow — it checks the law, it is not the law. And the LUT stores a function’s table rather than building gates, but what it stores is still a table the postulates govern: memory is a costume, not a repeal.',
      },
      {
        q: 'Look at input register A, input register B and the accumulator of the flagship figure. At bottom, the map says, all three are the same object. What object?',
        options: [
          'A bank of 6.1 flip-flops — n cells sharing one clock edge, clocked as one word.',
          'A 5.2 multiplexer tree steering one-hot selects.',
          'A 4-LUT holding 16 stored configuration bits.',
          'A ripple counter walking its carry stage by stage.',
          'A 5.4 ROM, addressed by the instruction word.',
        ],
        answer: 0,
        explain:
          'A register is n flip-flops clocked as one word — 7.1’s definition — and 6.1’s cell is the flip-flop: A, B and ACC are three costumes over the same object, differing only in width and in who drives their load enables. The mux tree is combinational steering — it lives between the registers, inside the ALU, and holds nothing. The 4-LUT is the modern costume of a cloud: its 16 stored bits answer a function call, but they do not update on a clock edge. The ripple counter is a register bank wired to count — a special case, not the general thing, and its ripple is the settle-time warning rather than the definition. The ROM stores a fixed table and cannot change it while running — 5.4’s flirt with memory that never became state.',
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
          'Count the census once and read it three ways: a 4-variable map lays out $2^4 = 16$ cells — geometry; 5.2’s law reaches any 4-variable function with an 8-input, 3-select multiplexer — routing; and the LUT stores the same function as $2^4 = 16$ addressed bits — memory. The wrong triples miscount the census: eight cells with a 4-input mux is the 3-variable story, thirty-two cells with a 16-input, 4-select mux is the 5-variable story — the two-layer map — and four cells with a 2-input mux is the 2-variable one. Sixteen gates is nobody’s census, because the map counts rows, not gates; and four bits is the 2-LUT, not the 4-LUT. One table, three costumes, exactly as the insight callout promised.',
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
          'Lesson 10.2 takes the craft census — every skill the book taught, counted, priced and tested, the ownership audit the opening promised; 10.3 builds the doorstep machine — the smallest honest machine you can put on a bench, where the map stops being a diagram and starts running. The map does not grow new layers: seven rungs carry the book, and ch.10 assembles rather than adds — which is why its chip is dashed in the strip. The chapter does not repeat ch.8 or ch.9: those were the last two rungs, and the remaining lessons test ownership rather than re-teach. Nor does the book abandon the map — computer architecture is where this data path goes next, and the doorstep machine is the doorway, not the farewell. And neither lesson runs the census backwards: the reading order is the one direction the subject has.',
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
