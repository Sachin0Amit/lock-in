import type { Block } from '../../../src/data/library/types'

function dld9RSelfTestSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const danger = '#dc2626'
  const warn = '#d97706'
  const success = '#059669'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'

  const bands = [
    { x: 60, w: 272, color: danger, label: '0-4 of 10', sub: 're-walk the census (sections 1-2)' },
    { x: 332, w: 164, color: warn, label: '5-7', sub: 'solid — drill the forgettables' },
    { x: 496, w: 164, color: success, label: '8-10', sub: 'exam-ready — ch.10 awaits' },
  ]

  const levels = [
    {
      x: 60,
      w: 180,
      color: accent,
      title: 'L1 recall · Q1-4',
      lines: ['the seven stations', 'bit counts · standards', 'the two readers'],
    },
    {
      x: 270,
      w: 180,
      color: accent2,
      title: 'L2 combine · Q5-8',
      lines: ['16 LUTs — 8-bit adder', '4 FFs — 9 states', '18.0 ns path sum'],
    },
    {
      x: 480,
      w: 160,
      color: success,
      title: 'L3 synth · Q9-10',
      lines: ['plan a testbench', 'name the station', 'that prices the path'],
    },
  ]

  const parts: string[] = []
  parts.push(
    `<svg viewBox="0 0 720 370" role="img" aria-label="Self-test grading panel: score bands zero to four, five to seven, eight to ten, over the three ladder levels L1 recall, L2 combine and L3 synthesize.">`,
  )
  parts.push(
    `<text x="360" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}">the self-test grading panel — where ten answers land</text>`,
  )
  for (const b of bands) {
    parts.push(
      `<rect x="${b.x}" y="80" width="${b.w}" height="40" fill="${b.color}" fill-opacity="0.12" stroke="${b.color}" stroke-width="1.2"/>`,
    )
    parts.push(
      `<text x="${b.x + b.w / 2}" y="105" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${b.color}" ${halo}>${b.label}</text>`,
    )
    parts.push(
      `<text x="${b.x + b.w / 2}" y="144" text-anchor="middle" ${font} font-size="11.5" fill="${b.color}">${b.sub}</text>`,
    )
  }
  for (const l of levels) {
    parts.push(
      `<rect x="${l.x}" y="190" width="${l.w}" height="120" rx="8" fill="${l.color}" fill-opacity="0.08" stroke="${l.color}" stroke-width="1.2"/>`,
    )
    parts.push(
      `<text x="${l.x + l.w / 2}" y="214" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>${l.title}</text>`,
    )
    let ty = 240
    for (const line of l.lines) {
      parts.push(
        `<text x="${l.x + l.w / 2}" y="${ty}" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>${line}</text>`,
      )
      ty += 19
    }
  }
  parts.push(
    `<text x="360" y="345" text-anchor="middle" ${font} font-size="11.5" fill="${muted}">grade it cold, re-run it after the week drill — beat your own score</text>`,
  )
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks9Rb: Block[] = [
  {
    kind: 'heading',
    text: "The three bloodlines",
  },
  {
    kind: 'para',
    text: "Three stories run the length of this unit, and calling them bloodlines is deliberate: each is a lineage of ideas in which every generation answers a pressure the previous one created. The abstraction line climbs — gates, then RTL, then netlist, then bitstream — and each level hides the one below it. The economics line marches — fixed IC, then PLA, then PAL, then CPLD, then FPGA — and every rung renegotiates unit cost against NRE, the design-mask trade. The verification line armours up — the eyeball check of 6.5, then the testbench, then coverage, then formal equivalence — because the machines outgrew the eyeball. None of the three is optional reading for the exam either: the modern syllabus's named topics — HDL basics, PLD architectures, the design flow — draw one question from each bloodline.",
  },
  {
    kind: 'para',
    text: "Walk the abstraction line first. At the bottom sit the gates — the book's axioms made silicon. One level up, the RTL of 9.1 describes registers and clouds and refuses to mention gates at all: an always @(posedge clk) block is a register because the synthesiser says so, not because you drew four flip-flops. One level up again, the netlist of stations 2 and 3 names only LUTs, flip-flops and wires: the counter's three next-state equations have become three configuration problems of at most three inputs each — one 4-LUT per equation, 16 bits to a cell. At the top, the bitstream is pure configuration, sixteen bits per LUT streamed at station 7, with no memory of the code it came from. Each level is useful precisely because it cannot see the level below it — the hiding is a service, not a loss, and it is what lets a million-gate design be discussed in a page of text.",
  },
  {
    kind: 'para',
    text: "The economics line tells a money story with a circuit diagram attached. A fixed IC pays the whole NRE — masks, setup, the frozen design — for one product, so its unit cost is glorious at huge volumes and ruinous below them. The PLA amortises the masks across every customer: the vendor freezes the die, you program the fuses, and the 82S100's 16 × 48 × 8 plane serves any sixteen-input, eight-output sum-of-products need that walks in. The PAL trades sharing for speed and silicon: freeze the OR plane as well, give each output its allotted terms, and the die is cheaper and the path faster — with no term borrowing across outputs. The CPLD prints many macrocells on one die and lets a programmable interconnect wire outputs back to inputs. The FPGA abandons the AND-OR core for LUTs — any function of k inputs, not just sums of products — and surrounds them with flip-flops, a routing sea, IO blocks and block RAM/DSP slices. Every rung is the same negotiation: what you pay once versus what you pay per part.",
  },
  {
    kind: 'para',
    text: "Notice what the economics ladder never renegotiates: the logic itself. F1 = A·B + A′·C fits a PLA's shared plane, a PAL macrocell's allotted terms, or a 4-LUT's sixteen bits — the same function at every rung; only the bill changes. That is why the unit could teach the ladder as economics rather than as new circuit theory: once a function is specified, the rung is a purchase decision. The bloodlines braid at exactly this point — abstraction made the function portable, and portability is what makes the economics line shoppable at all.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: "One die, many customers",
    text: "The economics bloodline begins with a bargain like the 82S100: sixteen inputs, forty-eight product terms, eight outputs, both planes programmable. The vendor paid for the die once, and every customer's design was a fuse pattern in a 5.4-style program table — the mask cost shared across all of them. An FPGA fabric is the same bargain scaled to a routing sea: the chip ships blank, the whole design arrives later as a bitstream, and nobody's logic requires anybody's masks. That is the design-mask trade in one paragraph.",
  },
  {
    kind: 'para',
    text: "The verification line is the unit's conscience. In 6.5 you checked a counter by eyeball: one timing diagram, one wraparound, one satisfied squint. That method does not survive contact with a 64-LUT, depth-32 adder on an 18.0 ns budget — no eyeball prices a critical path, and no eyeball can watch every state of a machine with thousands of them. So the modern census armours up in five layers: the testbench drives inputs and checks outputs in simulation; code coverage reports which RTL lines and states the tests actually exercised; formal equivalence checking proves the mapped netlist equals the RTL — a theorem, not a test; static timing analysis closes the frequency question the simulator cannot answer, because RTL simulation runs in zero time; and gate-level simulation re-runs the testbench against the post-route netlist with real delays.",
  },
  {
    kind: 'para',
    text: "Read the census as a chain of blind-spot patches and it stops being a list to memorise. The testbench is finite, so coverage audits it. Coverage says nothing about post-mapping correctness, so formal equivalence proves it. Equivalence says nothing about time, so static timing analysis prices it. The analyser assumes the netlist behaves as routed, so gate-level simulation re-runs the tests with real delays. No layer trusts the layer below — and that structural distrust, not any single tool, is what verification means in the modern flow. It is also how the flow catches at scale the hazards 8.2 taught you to hunt by hand: the races that live between your test vectors are exactly what a timing analyser is for.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "A theorem, not a test",
    text: "A testbench can show that a bug is present; it can never show that bugs are absent, because it checks only the vectors you thought to drive. Formal equivalence checking changes the verb: it proves that the mapped netlist computes the same functions as the RTL — every input, no sampling, no luck. That is why the census lists it separately from every kind of testing, and why a proof is the only honest answer to the question *did the mapping change my logic?*",
  },
  {
    kind: 'para',
    text: "One design makes all three lines visible at once — the counter again, the unit's smallest complete citizen. Watch it walk.",
  },
  {
    kind: 'example',
    title: "Illustration 1. The bloodlines walked — one counter, three stories",
    steps: [
      "Take the 3-bit up counter of 6.4 — the one whose K-maps gave $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$. At the gate level it is a page of drawing; that page is the ground floor of the abstraction line.",
      "So climb one level: the always @(posedge clk) text if (count == 3'b111) count <= 0; else count <= count + 1; says the same machine in behavioural style, and the synthesiser infers the identical equations. The code hides the gates — the first act of abstraction, performed by a semicolon.",
      "Now let the synthesiser ask its question — what does it cost? Each next-state equation is a function of at most three inputs, so each fits one 4-LUT with 16 configuration bits, and the three state bits ride three flip-flops that 6.1 drew and the code only implied. The netlist level has now hidden the RTL; the bitstream — those 16-bit columns, streamed at station 7 — hides the netlist.",
      "Check the economics: in the CPLD era this counter would have ridden a single PAL macrocell — a cheap die with a fixed OR plane; on a modern FPGA it costs a few LUTs out of a routing sea, with block RAM and DSP slices idling beside it. The rung is a unit-cost-versus-NRE decision — the logic never changed.",
      "Hence the audit: in 6.5 you eyeballed this counter's timing diagram; here a testbench drives the wrap at 3'b111, code coverage reports whether that branch ever executed, formal equivalence proves the mapping faithful, and static timing analysis — not the simulator — certifies the register-to-register path.",
    ],
    answer:
      "One design, three bloodlines: every level of abstraction was paid for on an economics rung and audited by a verification machine — and the equations never changed. That last clause is the whole unit's alibi.",
  },
  {
    kind: 'heading',
    text: "The honest trades, re-tallied",
  },
  {
    kind: 'para',
    text: "Every seat in this unit ended by confessing what it gave up, and a review that skipped the confessions would be advertising rather than engineering. Four trades are worth re-tallying, and they share one shape: a discipline you keep, a convenience you buy, a price you sign for. The unit's honesty was never that the tools make it easy; it was always that here is the invoice — and the invoice is where the learning lives.",
  },
  {
    kind: 'para',
    text: "First trade: hand-drawn versus synthesised. The modern flow's claim is not that 4.1's six-step discipline is obsolete — it is that the tool now performs the discipline's drawing steps at a scale no hand can match. But the discipline's thinking steps — specify the behaviour, state the constraints, choose an architecture, know what the equations mean — cannot be delegated, because the synthesiser will faithfully map a bad equation onto beautiful fabric. The K-maps of 6.4 and the mapper's re-derivation at station 2 are the same mathematics pointed in opposite directions, and an engineer who cannot do one cannot check the other. The tool removes the drawing, not the understanding — write that on the workshop wall.",
  },
  {
    kind: 'para',
    text: "Second trade: simulation versus synthesis — the two readers again, now standing as a design decision. One text faces two readers with different questions: the simulator asks whether it behaves, executing event by event in zero time for RTL; the synthesiser asks what it costs, mapping the text onto LUTs and flip-flops. The subset law is the peace treaty between them: testbenches, delays, initial-value side effects, file I/O and while-loops without a clock bound belong to the simulator's world and are refused at the IEEE 1364.1-2002 border. The professional habit is keeping the border visible — the testbench is allowed to be unbuildable, because its job is to imagine; the synthesised core is obliged to be buildable, because its job is to exist.",
  },
  {
    kind: 'para',
    text: "Third trade: PLA sharing versus PAL speed, with the unit's own teaching array as witness. F1 = A·B + A′·C needs two product terms; F2 = A′ + B′·C needs two more; none coincide, so the shared AND plane must hold 4 distinct terms — and the honest teaching census grants the plane five slots: a 3-input × 5-PT × 2-out array. That sharing is the PLA's whole personality: on an 82S100-style plane, any of the eight outputs can OR any of the forty-eight terms. The PAL spends the flexibility deliberately — freeze the OR plane, wire each output to its allotted terms, and the die gets cheaper and the path gets faster, but F1 can no longer borrow a term F2 is already using. The census numbers make the trade concrete instead of nostalgic: sharing costs silicon and speed; fixing saves both and loses reuse.",
  },
  {
    kind: 'derivation',
    title: "The ripple ceiling, re-priced",
    statement:
      "The fourth trade's invoice. A 32-bit ripple-carry adder on 4-LUTs pays 2 LUTs per bit — 64 LUTs — and pays again in time, because the carry must walk all 32 slices. Price the register-to-register path from the three pinned costs.",
    steps: [
      {
        label: "the chain",
        formula: "32 \\times 0.5\\ \\text{ns} = 16.0\\ \\text{ns}",
        explanation:
          "Thirty-two carry stages at half a nanosecond each: the ripple depth is the discipline's bill, and depth is exactly what the timing analyser walks.",
      },
      {
        label: "the launch",
        formula: "+\\ 1.2\\ \\text{ns}",
        explanation:
          "clk-to-Q launches the sum out of the first register's flip-flop — nothing on the path moves before the clock does.",
      },
      {
        label: "the landing",
        formula: "+\\ 0.8\\ \\text{ns}",
        explanation:
          "Setup must still be met at the last flip-flop that receives the final carry — the path's last obligation, and the budget's last cost.",
      },
    ],
    result:
      "$16.0 + 1.2 + 0.8 = 18.0$ ns — the honest ceiling price of the ripple discipline. A pipeline or a carry-look-ahead buys the speed back, and 4.2's cost law prints the new invoice: speed is bought with area.",
  },
  {
    kind: 'para',
    text: "The cures deserve their own sentence of honour. Pipelining cuts the path by inserting registers along it — each added register is added area and added latency, 4.2's cost law verbatim. Carry-look-ahead cuts the path by computing the carries in parallel trees instead of waiting for the ripple — the classic space-for-time exchange the same law prices. Neither cure is free, and that is the review's point: the trade is never slow versus fast but which invoice you prefer to sign. The 18.0 ns ceiling is simply the price of refusing both cures, and the 4-bit cousin — 8 LUTs at carry depth 4 — shows the same arithmetic at a scale you can check entirely in your head.",
  },
  {
    kind: 'table',
    caption: "The four honest trades — what each one costs, and what it buys.",
    head: ["The trade", "What you sign away", "What you buy"],
    rows: [
      [
        "hand-drawn vs synthesised",
        "the drawing steps of 4.1's six-step discipline",
        "tool-scale mapping — and the duty to keep the thinking steps",
      ],
      [
        "simulation vs synthesis",
        "buildability: the core must obey the 1364.1 subset",
        "a testbench world where imagining is free and delays are allowed",
      ],
      [
        "PLA vs PAL",
        "the shared plane — 4 distinct terms in a 5-slot array",
        "the fixed-OR die: cheaper and faster, no term borrowing",
      ],
      [
        "ripple vs the cures",
        "18.0 ns of depth-32 carry",
        "speed bought back with area — 4.2's cost law",
      ],
    ],
  },
  {
    kind: 'para',
    text: "Read the four trades together and one pattern shows: Unit 9 never sold progress as a free lunch. Behavioural code, blank fabric, machine verification — every modern convenience arrived with an invoice attached, and the unit's habit of printing the invoice is itself the habit to carry into the next chapter. The self-test that follows asks whether you can pay these invoices from memory: compute the counts, name the stations, plan the checks. Grade yourself honestly — the next section hands you the ladder.",
  },
]
