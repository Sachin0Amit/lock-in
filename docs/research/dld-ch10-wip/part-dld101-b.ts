import type { Block } from '../../../src/data/library/types'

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
    text: 'Layer 5 begins with a forbidden move: feed a circuit’s output back to its own input. Combination (layer 4) plus feedback (the move layer 4 never made) is memory — 6.1’s flip-flop holds one bit indefinitely, changes it only on a clock edge, and does so with gates you already own: cross-coupled latches built from the NAND pairs of 2.4’s census. The bridge from below is exact, and it is the map’s favourite kind of bridge: nothing new is invented, yet something new emerges. The flip-flop is layer-4 combination wrapped in a loop, and its excitation equations — the gates that steer it to its next state — are minimised by layer 3’s map exactly as the six steps of 4.1 demand. What emerges is state: a circuit’s ability to remember where it is.',
  },
  {
    kind: 'para',
    text: 'Why does memory need a clock at all? Because raw feedback makes a flop’s next value a function of its own present value at every instant — a circuit arguing with itself at the speed of its own delay. 6.1’s answer is edge-triggering: the flip-flop samples its inputs only at the clock’s edge, and between edges it holds. The clock is therefore not an ornament of layer 5; it is a load-bearing wall. Every promise the layer makes — a clean state transition, a register that updates all at once, a counter that steps in order — is a promise the clock underwrites. Hold that thought for two sections, because ch.8 removes the wall on purpose and watches what breaks.',
  },
  {
    kind: 'para',
    text: 'Why do chapters 6 and 7 share one rung? Because they ask one question in two voices: what does memory cost? Chapter 6 answers in circuit terms — the flip-flop, the state diagram, the code a state lives on. Chapter 7 answers in system terms — banks of flip-flops as registers, banks of registers as memory, and the transfers between them timed by the clock. The five lessons of ch.6 and the six of ch.7 are one craft at two scales, and the map insists you see them as one: the transfer line you will write in 9.1’s HDL is meaningless unless both halves are already yours.',
  },
  {
    kind: 'para',
    text: 'Two disciplines grow around the new state. Analysis (6.2) runs the design procedure backwards: from a wired circuit, recover the state diagram it secretly implements — the same skill the control unit of our assembled machine will need, at machine scale. State assignment (6.3) chooses the codes: how many bits per state, which binary words to spend, and what to do with the words left over. Counter design (6.4) is the six steps of 4.1 run forwards from a count instead of a table — pick the used states, assign codes, derive the excitation for each flip-flop, minimise on the map of layer 3, wire the cells of 6.1. The discipline did not change when memory arrived; it gained a column.',
  },
  {
    kind: 'para',
    text: 'Chapter 7 banks the bits. A register (7.1) is n flip-flops clocked as one word — the accumulator of our data path is a bank of 6.1’s cells sharing one clock edge, and everything 7.1 taught about shifting, loading and holding is that bank’s instruction set. The memory unit (7.3) is the register’s big brother: an address in, a word out, the read micro-operation answered by the register file’s census. And register-transfer notation (7.4) is the layer’s quiet revolution. The sentence ACC ← ACC + MDR names an entire circuit in one line — a source, an operation, a destination — and that notation is the direct ancestor of 9.1’s RTL. When you write HDL, you are writing 7.4 with a keyboard; the map says so now so that ch.9 will feel like a homecoming rather than a new subject.',
  },
  {
    kind: 'para',
    text: 'The layer’s price is time, and the book states it as a law. A ripple counter walks its carry from flip-flop to flip-flop like a bucket line: simple wiring, no common clock, but the delays stack — about 200 ns to settle in the census example. Its synchronous cousin clocks every flip-flop together and waits only for the slowest single stage — about 70 ns. Ripple is simpler to build; synchronous is faster to settle. That is the 200-vs-70 law, and it is the first trade in the book where “it works” is not enough — you must also ask “when?”. Every timing question in the rest of the book, down to the synthesis report of 9.3, is this one law with different constants.',
  },
  {
    kind: 'formula',
    name: 'The ripple-versus-synchronous law',
    latex: 't_{\\text{ripple}} \\approx 200\\ \\text{ns} \\;\\gg\\; t_{\\text{sync}} \\approx 70\\ \\text{ns}',
    note: 'Simplicity in the wiring against speed in the settle — the trade the whole discipline prices. The same arithmetic reappears at gate scale in 9.3’s timing report, where a path through one inverter (1.2 ns), two AND stages (2.4 ns each) and a register setup (0.8 ns) totals 6.8 ns.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unused states are uninitialised futures',
    text: 'A circuit with more codes than states has states it never intends — and a power-on glitch does not know which states are intended. An unused state is not a saving; it is an uninitialised future that must be herded back to the used set, usually by a reset path. The counter census below counts the used states; the honest design also counts the unused ones.',
  },
  {
    kind: 'para',
    text: 'The layer’s flagship audit is the mod-6 counter of 7.5. A binary mod-6 uses six states, 000 through 101, and needs three flip-flops — because two hold only four states and $\\lceil \\log_2 6 \\rceil = 3$ — leaving 110 and 111 as the unused pair. The banked ch.7 cousin, the mod-6 Johnson counter, even has a stuck pair, 010 ↔ 101, cured by a forced reset — the honest lesson that the cure is part of the design, not an afterthought. The exercises return to this counter with the map in hand, because the unused states enter the excitation tables as 3.4’s don’t-cares, and the minimisation gets cheaper precisely where the risk was hiding.',
  },
  {
    kind: 'table',
    caption: 'Layer five’s census — the five lessons of ch.6 and the six of ch.7, every one visible again on the assembled data path of section six.',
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
    text: 'Layer five’s bridge sentence, said plainly: it added memory — the machine can now remember where it is — and it left a load-bearing assumption exposed: the clock. Every register, every transfer, every micro-operation of 7.4 assumes one global heartbeat that everyone can hear. Remove the clock and the feedback that made memory possible becomes the hazard that makes machines lie. The next layer removes it deliberately, on a small scale, to find out exactly what the clock had been paying for — and the answer is why the modern arc’s tools check timing before anything else.',
  },
  {
    kind: 'heading',
    text: 'Layers six and seven — the honest edge and the modern arc',
  },
  {
    kind: 'para',
    text: 'Chapter 8 is the book’s honest chapter. Remove the clock (8.1) and you remove the coordinator that made layer 5 safe: signals now race, and whichever path is shortest wins. Races and hazards (8.2) are the resulting pathologies, and a hazard is worth seeing once in slow motion. A static-1 hazard is a spurious glitch on an output that should be steady: an input changes, the short path carries the news quickly, the long path arrives a few gate delays late, and for that gap the output — which should read 1 throughout — dips to 0 because neither path’s contribution covers the interval. The machine is not broken; it is merely faster than its own arithmetic, and it lies for a nanosecond.',
  },
  {
    kind: 'para',
    text: 'The cure is not mystery but method: analysis (8.3) finds the offending path pairs, and redundant grouping — an extra term that holds the output steady across the transition — closes the gap. Notice what the cure is made of: it is the grouping law of 3.2, applied to a timing problem. And notice where the map places this chapter: above the stack, not beside it. Asynchronous design is not an alternative to the seven layers; it is the seven layers with the safety net removed, which is exactly why it is the discipline’s stress test. Every hazard 8.3 finds is minimised by the same map, built from the same 2.4 gates, obeying the same P1-P6. The audit’s verdict — keep the clock, but time everything — is the trade that makes the modern arc’s tools necessary rather than merely convenient.',
  },
  {
    kind: 'para',
    text: 'Chapter 9 is the modern arc: the book’s layers re-entered at industrial scale. HDL and RTL (9.1) take 7.4’s transfer notation and make it a language — you describe registers and the transfers between them, not gates, and the description is simultaneously the spec, the schematic and the input to the tools. The programmable ladder (9.2) climbs from the one-time-programmable device to the FPGA, and its top rung is the LUT law: an n-input function is a $2^n$-bit memory read by an n-bit address — any function, any truth table, stored rather than built. If that sentence felt familiar, it should: 5.4’s ROM said it first at the block level, and the LUT is the census scaled down to the cell.',
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: 'n\\ \\text{inputs} \\;\\Rightarrow\\; 2^{n}\\ \\text{stored bits} \\;\\Rightarrow\\; \\text{any function of } n\\ \\text{variables}',
    note: 'The map of 3.1 and the LUT of 9.2 are one census read two ways: the k-variable map’s $2^k$ cells and the n-input LUT’s $2^n$ bits count the same rows. The tool that “does the minimisation for you” is doing 3.2’s craft at this scale.',
  },
  {
    kind: 'para',
    text: 'Say the census echo out loud, because it is the arc’s punchline. A 4-variable function: the map lays out $2^4 = 16$ cells; 5.2’s mux law reaches it with an 8-input, 3-select multiplexer; the LUT stores it as $2^4 = 16$ addressed bits. Geometry, routing, memory — the same table in three costumes, as the earlier insight promised. The modern arc did not replace the craft layers; it stored them. When the tool reports “four LUTs, one carry chain”, it is quoting 3.2’s grouping law and 4.2’s adder architecture back to you in its own dialect.',
  },
  {
    kind: 'para',
    text: 'The synthesis flow (9.3) is the six-step discipline of 4.1, automated end to end. RTL in; elaborate and lint; a netlist of LUTs out; place and route on the fabric; timing closure; bitstream; verification on a testbench. The step that gives the flow its teeth is timing closure: the tool totals every register-to-register path and compares it to the clock’s budget. The census’s own witness is a path through one inverter at 1.2 ns, two 2-input AND stages at 2.4 ns each, and a register setup at 0.8 ns — a 6.8 ns total that passes or fails the design. That is the 200-vs-70 law again, priced per path, with the machine doing the bookkeeping you once did by hand.',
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
    text: 'Verification is the flow’s conscience, and it deserves its own paragraph because it is where the disciplines all meet. A testbench is 4.1’s step six with a clock generator attached: drive the inputs, watch the outputs, compare against the truth table the spec began from. Simulation catches the wrong function; the timing report catches the wrong physics, printing the 6.8 ns-style budget per path with a slack column that says how close each register pair came to failing. Nothing here is new law. The tool is doing 3.2’s minimisation, 4.1’s verification and 7.2’s timing arithmetic — at speed, with perfect bookkeeping, and without getting tired. That is what “modern” means in this book: not new law, but old law kept automatically.',
  },
  {
    kind: 'para',
    text: 'Layer seven’s bridge: it added a description craft — the ability to say the machine in a language a tool can check — and it left nothing below unfinished. That is why ch.9 is the last rung. The HDL does not repeal the algebra; the LUT does not repeal the map; the flow does not repeal the discipline; every one of them is the layers below, automated. What remains is not another layer but an assembly: put the whole stack on one page, look at it, and ask what it all was for. That page is the next section’s figure, and the answer to the question is the one that opened the book — a machine that computes.',
  },
]
