import type { Block } from '../../../src/data/library/types'

function dld9RWeekPlanSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const success = '#059669'
  const warn = '#d97706'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'

  const kinds: Record<string, { fill: string; stroke: string; opacity: number }> = {
    keeper: { fill: success, stroke: success, opacity: 0.1 },
    forgettable: { fill: warn, stroke: warn, opacity: 0.1 },
    rest: { fill: muted, stroke: muted, opacity: 0.07 },
  }

  const days = [
    {
      label: 'Day 1',
      kind: 'keeper',
      drill: 're-read the three flagships: 2 LUTs per full adder · 64 LUTs at depth 32 · 18.0 ns',
    },
    {
      label: 'Day 2',
      kind: 'forgettable',
      drill: 'the standards drill: Verilog 1364 · subset 1364.1-2002 · SystemVerilog 1800 · VHDL 1076',
    },
    {
      label: 'Day 3',
      kind: 'keeper',
      drill: 'the ladder and the LUT law: 2-LUT 4 bits · 4-LUT 16 · 6-LUT 64 · 65,536 functions',
    },
    {
      label: 'Day 4',
      kind: 'keeper',
      drill: "walk the seven stations in order — name each station's one job",
    },
    {
      label: 'Day 5',
      kind: 'keeper',
      drill: 're-run the self-test cold — beat 8 of 10 before you stop',
    },
    {
      label: 'Day 6',
      kind: 'forgettable',
      drill: 'the mux-tree counts: 15 muxes read a 4-LUT · 63 read a 6-LUT · the fracturable pair',
    },
    {
      label: 'Day 7',
      kind: 'rest',
      drill: "rest — then preview ch.10's whole-book map, axiom to data path",
    },
  ]

  const parts: string[] = []
  parts.push(
    `<svg viewBox="0 0 840 440" role="img" aria-label="One-week drill calendar: seven days, keeper walks in green, forgettable drills in amber, and a rest day that previews chapter 10.">`,
  )
  parts.push(
    `<text x="420" y="26" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}">the one-week drill — forgettables on a schedule</text>`,
  )
  parts.push(
    `<text x="70" y="56" ${font} font-size="11.5" font-weight="600" fill="${muted}">day</text>`,
  )
  parts.push(
    `<text x="170" y="56" ${font} font-size="11.5" font-weight="600" fill="${muted}">the drill</text>`,
  )
  days.forEach((d, i) => {
    const y = 66 + i * 46
    const k = kinds[d.kind]
    parts.push(
      `<rect x="40" y="${y}" width="770" height="42" rx="6" fill="${k.fill}" fill-opacity="${k.opacity}" stroke="${k.stroke}" stroke-width="1"/>`,
    )
    parts.push(
      `<text x="70" y="${y + 26}" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>${d.label}</text>`,
    )
    parts.push(
      `<text x="170" y="${y + 26}" ${font} font-size="11.5" fill="${ink}" ${halo}>${d.drill}</text>`,
    )
  })
  parts.push(`<circle cx="64" cy="408" r="4" fill="${success}"/>`)
  parts.push(
    `<text x="74" y="412" ${font} font-size="11" fill="${muted}">keeper — holds by use</text>`,
  )
  parts.push(`<circle cx="250" cy="408" r="4" fill="${warn}"/>`)
  parts.push(
    `<text x="260" y="412" ${font} font-size="11" fill="${muted}">forgettable — needs the schedule</text>`,
  )
  parts.push(`<circle cx="470" cy="408" r="4" fill="${muted}"/>`)
  parts.push(
    `<text x="480" y="412" ${font} font-size="11" fill="${muted}">rest — then preview ch.10</text>`,
  )
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks9Rc: Block[] = [
  {
    kind: 'heading',
    text: "The self-test ladder: grade yourself",
  },
  {
    kind: 'para',
    text: "Here is the deal the review closes with. Ten questions, three ladder levels, taken cold — no notes, no scrolling back — and graded by you, against the worked answers that follow. L1 is recall: name what was named. L2 is combine: compute what the census arithmetic implies, in one step from a pinned number. L3 is synthesize: plan what a professional would plan. The grading is honest in both directions — no partial credit for vibes, and no trick questions either: every answer below is either a pinned number or exactly one step from one. Score one point per question, ten maximum, then place yourself on the bands in the grading exercise.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      "Name the seven stations of the synthesis flow in order, from HDL in to bitstream out.",
      "How many SRAM configuration bits does a 4-LUT hold — and how many distinct Boolean functions of four variables exist?",
      "Name the two readers of one HDL text, and the one question each reader answers.",
      "Give the four standards numbers: Verilog, the RTL synthesis subset, SystemVerilog, VHDL.",
      "An 8-bit ripple-carry adder is built from full-adder slices on 4-LUTs. How many LUTs does it use, and what is its carry depth?",
      "A controller has nine states. How many state flip-flops does a binary encoding need?",
      "A 32-bit ripple-carry adder runs on a fabric where each carry stage costs 0.5 ns, clk-to-Q is 1.2 ns and setup is 0.8 ns. What is the register-to-register critical path?",
      "The teaching PLA implements F1 = A·B + A′·C and F2 = A′ + B′·C. How many distinct product terms must the shared AND plane hold?",
      "Plan the testbench for the 4-bit register with synchronous reset: name the driver, the checker, and one coverage question you would report.",
      "Your nine-state controller must meet an 18.0 ns budget. Which flow station certifies that budget, and what does that station check that the RTL simulator cannot?",
    ],
  },
  {
    kind: 'table',
    caption: "The honest answer key — grade yourself strictly, then read the illustration.",
    head: ["Question", "The worked answer"],
    rows: [
      [
        "Q1 · the stations",
        "HDL in → elaboration and lint → synthesis to a technology-independent netlist → technology mapping to LUTs and flip-flops, plus packing → placement → routing → static timing analysis → bitstream generation — seven stations, in exactly that order.",
      ],
      [
        "Q2 · the bits and the census",
        "$2^4 = 16$ SRAM bits in a 4-LUT; four-variable functions number $2^{2^4} = 2^{16} = 65{,}536$, and any one of them fits those sixteen bits.",
      ],
      [
        "Q3 · the two readers",
        "The simulator executes the text event by event, in zero time for RTL — *does it behave?* The synthesiser maps it onto the target's primitives — *what does it cost?*",
      ],
      [
        "Q4 · the standards",
        "Verilog is IEEE 1364 (its 2005 revision is 1364-2005); the RTL synthesis subset is IEEE 1364.1-2002; SystemVerilog is IEEE 1800; VHDL is IEEE 1076 — born 1987, revised through 2008.",
      ],
      [
        "Q5 · the 8-bit adder",
        "Two LUTs per bit slice — the sum and the carry-out are each three-input functions — so $2 \\times 8 = 16$ LUTs, carry depth 8.",
      ],
      [
        "Q6 · the encoding",
        "$\\lceil \\log_2 9 \\rceil = 4$ state flip-flops — the same arithmetic that gives 5 states → 3.",
      ],
      [
        "Q7 · the path",
        "$32 \\times 0.5 = 16.0$ ns of carry chain, plus 1.2 ns of clk-to-Q, plus 0.8 ns of setup: $16.0 + 1.2 + 0.8 = 18.0$ ns.",
      ],
      [
        "Q8 · the shared plane",
        "F1 = A·B + A′·C needs two product terms, F2 = A′ + B′·C needs two, and none coincide — 4 distinct terms in the shared AND plane. The honest teaching census grants 5 slots: a 3-input × 5-PT × 2-out array.",
      ],
      [
        "Q9 · the testbench plan",
        "Instantiate the register, generate the clock, hold the synchronous reset, release it, then walk the sixteen data values; after each posedge, check q against what you drove; report code coverage — did both branches of the always block (reset taken, data taken) execute?",
      ],
      [
        "Q10 · the station",
        "Station 6 — static timing analysis — certifies the 18.0 ns budget; the RTL simulator runs in zero time and cannot price a path. If the budget slips, the cures are a pipeline or a carry-look-ahead, at 4.2's cost law.",
      ],
    ],
  },
  {
    kind: 'example',
    title: "Illustration 2. The self-test worked — three ladder rungs, end to end",
    steps: [
      "Take question 5, the 8-bit ripple-carry adder on 4-LUTs. One bit slice costs 2 LUTs — the sum $a \\oplus b \\oplus c_{in}$ and the carry-out $a \\cdot b + c_{in} \\cdot (a \\oplus b)$ are each functions of three inputs, one 4-LUT apiece.",
      "So scale by width: $2 \\times 8 = 16$ LUTs, with the carry rippling through all eight slices — depth 8, sitting exactly between the 4-bit cousin at 8 LUTs and depth 4 and the 32-bit flagship at 64 LUTs and depth 32.",
      "Now question 6, the nine-state controller: a binary encoding needs $\\lceil \\log_2 9 \\rceil = 4$ flip-flops, the same arithmetic that gives 5 states → 3 — 6.3's state-assignment question, asked at code level.",
      "Check question 7, the path: $32 \\times 0.5 = 16.0$ ns of carry chain, plus 1.2 ns of clk-to-Q, plus 0.8 ns of setup, and $16.0 + 1.2 + 0.8 = 18.0$ ns — the budget station 6 certifies and the zero-time RTL simulator never could.",
      "Hence the grading rule the worked ladder hands you: if all three computations fell out of your pen without notes, you live on the L2 rung — spend the week on the forgettables, not the keepers.",
    ],
    answer:
      "16 LUTs at depth 8; 4 flip-flops; 18.0 ns — the three computed rungs, each one step from the census.",
  },
  {
    kind: 'para',
    text: "Three bands, and be strict about which one you are in. Eight to ten: exam-ready — the week ahead is maintenance, not repair. Five to seven: the structure holds; the week should target the forgettables — the standards census and the mux-tree counts, the numbers nothing in your weekly practice re-cements. Zero to four: re-walk the census of section 1 and the concept map before drilling anything, because the ladder's lower rungs carry the upper ones. The grading panel in the exercises draws the same three bands with the ladder levels beneath them, so you can see not just your score but your shape — which level lost you the points, and therefore which section of this lesson owes you a second reading.",
  },
  {
    kind: 'heading',
    text: "The one-week drill, and the doorstep",
  },
  {
    kind: 'para',
    text: "Spaced repetition is the review's last gift, and it begins by sorting the unit's contents into two species. Keepers are what weekly use re-cements anyway: the trio of description styles — structural, dataflow, behavioural — the ladder census of PLA, PAL, CPLD and FPGA, and the seven stations in their fixed order. Forgettables are numbers with no friction and no handle: the standards census (1364, 1364.1-2002, 1800, 1076), the mux-tree counts (15 muxes read a 4-LUT; 63 read a 6-LUT), and the fracturable pair's 64 shared bits. The rule is blunt — keepers get used, forgettables get scheduled — and here is the schedule, one week long, run against the unit's censuses.",
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      "Day 1 — a keeper walk: re-read the three flagships — 2 LUTs per full adder, 64 LUTs at depth 32, and the 18.0 ns ceiling.",
      "Day 2 — a forgettable drill: the standards census — Verilog 1364, subset 1364.1-2002, SystemVerilog 1800, VHDL 1076, born 1987, revised 2008.",
      "Day 3 — a keeper walk: the ladder and the LUT law — a 2-LUT holds 4 bits, a 4-LUT 16, a 6-LUT 64, and four variables give 65,536 functions.",
      "Day 4 — a keeper walk: the seven stations in order, one job each.",
      "Day 5 — a keeper walk: re-run the self-test cold and beat 8 of 10 before you stop.",
      "Day 6 — a forgettable drill: the mux-tree counts — 15 muxes read a 4-LUT, 63 read a 6-LUT — plus the fracturable pair's 64 shared bits.",
      "Day 7 — rest, then preview chapter 10's whole-book map, from axiom to data path.",
    ],
  },
  {
    kind: 'para',
    text: "Run the drill as written, not as mood permits: the whole point of writing forgettables on a calendar is that the calendar does not forget. Each day is short. The standards drill is four numbers and two dates, 1987 and 2008; the mux drill is two counts and one pair; the keeper days are walks you could give from memory by Wednesday. If Day 5's cold re-run beats eight of ten, the week has done its work — and if it does not, the calendar already names the culprit: Day 2 or Day 6 skipped.",
  },
  {
    kind: 'para',
    text: "And so to the doorstep. Unit 9 was the modern arc: specify in an HDL, map onto programmable fabric, certify with the flow. Chapter 10 now steps back and maps the whole book — the axioms at its beginning, the gates and minimisations, the combinational blocks, the sequential machines, the registers and transfers, the HDL and the fabric you have just reviewed — as one continuous story running from axiom to data path. The map is not a victory lap; it is the scaffold you will hang the next book on.",
  },
  {
    kind: 'para',
    text: "Because computer organisation and architecture receives you exactly where this one leaves off: at register-level machines. The registers and clouds of 9.1 are a register file and the ALU's combinational logic; the 7.4 notation is the notation of data-path description; the 18.0 ns discipline is why pipelining exists as an architectural idea and not merely a logical one. The GATE exam's modern syllabus makes the same hand-off official — HDL basics, PLD architectures and the design flow are named topics — and this unit's censuses are precisely the recall, compute and ordering questions those topics examine.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "On the GATE syllabus",
    text: "Expect three shapes of question from this unit. Recall: which standard numbers name which languages — 1364, 1364.1-2002, 1800, 1076. Compute: LUT bits from k ($2^k$), functions from k ($2^{2^k}$), flip-flops from states (the ceiling of the log), LUTs from width (2 per bit). Order: the seven stations, in sequence, each with its one job. Every one of those is answered by a census row in section 1 — which is the quiet argument for why this review exists.",
  },
  {
    kind: 'para',
    text: "One last walk, then, over the three flagship numbers, the way you would check a toolbox before closing it. The full adder: 2 LUTs, because each of its two outputs is a three-input function. The ripple: 64 LUTs at depth 32, because 2 per bit times 32 bits is arithmetic, not opinion. The ceiling: 18.0 ns, because 16.0 of chain plus 1.2 of launch plus 0.8 of landing is an invoice the timing analyser prints. Close the toolbox. The same logic you built by hand is now specified, mapped and certified — and the whole book, from axiom to data path, is yours to walk.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "How many SRAM configuration bits does a 4-input LUT hold?",
        options: ["4 bits", "8 bits", "16 bits", "32 bits", "64 bits"],
        answer: 2,
        explain:
          "The LUT law is arithmetic: a k-input LUT holds $2^k$ SRAM configuration bits, and $2^4 = 16$. Four bits is the 2-LUT's census (k = 2) — a smaller cell from the same law. Eight bits would be a 3-input LUT, a size the fabric census never shipped as a flagship. Thirty-two is not a LUT bit count at all: it is the ripple flagship's carry depth, a number imported from seat 9.3 to trap the half-remembering. Sixty-four is the 6-LUT's census — and also the 32-bit adder's LUT count, two different 64s living one seat apart.",
      },
      {
        q: "Which station of the 7-station flow prices the design's critical path?",
        options: [
          "Elaboration and lint",
          "Synthesis to a netlist",
          "Static timing analysis",
          "Placement",
          "Bitstream generation",
        ],
        answer: 2,
        explain:
          "Static timing analysis is station 6: it walks the critical path with real delays and closes the frequency question — the 18.0 ns budget of the ripple flagship is its printout. Elaboration and lint, station 1, only reads and checks the text. Synthesis, station 2, maps RTL to a technology-independent netlist — the phrase *technology-independent* itself promises that no delays are known yet. Placement, station 4, fixes where the blocks sit: it feeds timing but certifies nothing. Bitstream generation, station 7, streams the configuration bits and presumes timing already closed — it is the flow's farewell, not its audit.",
      },
      {
        q: "A 32-bit ripple-carry adder is mapped onto 4-LUTs. What is the LUT count, and what is the carry depth?",
        options: [
          "32 LUTs, carry depth 16",
          "64 LUTs, carry depth 64",
          "16 LUTs, carry depth 8",
          "64 LUTs, carry depth 32",
          "128 LUTs, carry depth 64",
        ],
        answer: 3,
        explain:
          "One bit slice costs 2 LUTs — the three-input sum in one 4-LUT, the three-input carry-out in another — so 32 bits take $2 \\times 32 = 64$ LUTs, and the carry must ripple through all 32 slices: depth 32. Halving both numbers, 32 LUTs at depth 16, has no arithmetic behind it. Sixty-four of anything at depth 64 confuses the LUT count with the depth. Sixteen LUTs at depth 8 is the 8-bit adder's mapping — a real census row, but the wrong width. Doubling to 128 LUTs prices a fabric the pins never shipped.",
      },
      {
        q: "Which construct makes a synthesiser infer a register?",
        options: [
          "An always @(posedge clk) block",
          "A continuous assign",
          "An initial block",
          "A while-loop without a clock bound",
          "A gate instance",
        ],
        answer: 0,
        explain:
          "Every always @(posedge clk) block infers a register — the 4-bit register flagship is four such flip-flops, inferred and never drawn. A continuous assign builds the combinational clouds: no clock edge, no memory. An initial block sets up simulation and sits outside the IEEE 1364.1-2002 subset — initial-value side effects simulate but do not synthesize. A while-loop without a clock bound is the subset's other famous outlaw, for the same reason: the synthesiser cannot bound the hardware it would need. A gate instance is structural description — a netlist in code — and a plain gate holds no state.",
      },
      {
        q: "Which verification method proves the mapped netlist equals the RTL — a theorem, not a test?",
        options: [
          "The testbench",
          "Code coverage",
          "Gate-level simulation",
          "Static timing analysis",
          "Formal equivalence checking",
        ],
        answer: 4,
        explain:
          "Formal equivalence checking proves the mapped netlist equals the RTL — every input, no sampling — which is why the census calls it a theorem, not a test. The testbench checks only the vectors you thought to drive. Code coverage measures which lines and states the tests exercised — a fact about the tests, not a claim of correctness. Gate-level simulation re-runs those same finite vectors against the post-route netlist with real delays — still finite. Static timing analysis answers the frequency question, which was never a functional question at all.",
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
            q: "List the seven stations of the synthesis flow in order, and give one phrase for each station's single job — from HDL in to bitstream out.",
            solution: [
              "Take the flow as a staircase you could climb blindfolded: text enters, configuration bits leave, and every station has exactly one job.",
              "So, station by station: elaboration and lint reads the design and checks it; synthesis maps the RTL to a technology-independent netlist; technology mapping re-derives that netlist onto LUTs and flip-flops and packs the cells; placement fixes where the blocks sit; routing fixes the wires between them; static timing analysis prices the critical path; bitstream generation streams the $2^k$ configuration bits per LUT to the chip.",
              "Now check the count — seven stations after HDL in, none skipped and none doubled, and the order is forced because each station consumes the previous station's output.",
              "Hence the memory hook: read it, unbuild it to generic logic, rebuild it in LUTs, place it, wire it, price it, stream it.",
            ],
            answer:
              "elaboration and lint → synthesis → technology mapping + packing → placement → routing → static timing analysis → bitstream generation.",
          },
          {
            q: "The LUT census, end to end. How many SRAM configuration bits live in a 2-LUT, a 4-LUT and a 6-LUT? How many Boolean functions of four variables exist, how many of them fit a single 4-LUT, and how many two-input muxes read the 4-LUT's table out?",
            solution: [
              "Take the LUT law: a k-input LUT holds $2^k$ SRAM configuration bits.",
              "So, the census runs 4 bits for the 2-LUT, 16 for the 4-LUT and 64 for the 6-LUT.",
              "Now the function census: functions of k variables number $2^{2^k}$, so four variables give $2^{2^4} = 2^{16} = 65{,}536$ — and the LUT's promise is that any one of them fits.",
              "Check the readout: a k-input table is read out by a mux tree of $2^k - 1$ two-input muxes steered by the inputs, so the 4-LUT needs $16 - 1 = 15$ — 5.2's mux law returning inside the fabric.",
              "Hence the triplet worth keeping together: 16 bits, 65,536 functions, 15 muxes.",
            ],
            answer:
              "4, 16 and 64 bits; 65,536 functions of four variables, any one of which fits a single 4-LUT; a 15-mux tree reads it out.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Map an 8-bit ripple-carry adder onto 4-LUTs. How many LUTs does it use, and what is its carry depth? Place the design between its 4-bit cousin and the 32-bit flagship.",
            solution: [
              "Take the slice: the sum $a \\oplus b \\oplus c_{in}$ and the carry-out $a \\cdot b + c_{in} \\cdot (a \\oplus b)$ are each functions of three inputs, so each fits one 4-LUT — 2 LUTs per bit.",
              "So, scaling by width: $2 \\times 8 = 16$ LUTs, and the carry must ripple through all eight slices — carry depth 8.",
              "Now set it in the family: the 4-bit cousin maps to 8 LUTs at depth 4, and the 32-bit flagship to 64 LUTs at depth 32, so the 8-bit design lands exactly between them, as the arithmetic says it must.",
              "Check the pattern, because it is the real lesson: the LUT count scales with width at 2 per bit, and so does the depth you pay for — width is bought twice.",
              "Hence: 16 LUTs, carry depth 8.",
            ],
            answer:
              "16 LUTs and carry depth 8 — between the cousin (8 LUTs, depth 4) and the flagship (64 LUTs, depth 32).",
          },
          {
            q: "The state-encoding question returns at code level. How many state flip-flops does a five-state controller need, and how many does a nine-state controller need? Whose chapter-section question is this, returning?",
            solution: [
              "Take the encoding arithmetic: n states need $\\lceil \\log_2 n \\rceil$ flip-flops under a binary encoding.",
              "So, five states: $\\lceil \\log_2 5 \\rceil = 3$; nine states: $\\lceil \\log_2 9 \\rceil = 4$.",
              "Now name the ancestor: this is 6.3's state-assignment question — how many encoding bits — asked by the synthesiser instead of by the K-map.",
              "Check the waste honestly: four flip-flops encode sixteen states for nine, so seven codes go unused — the standard price of binary encoding.",
              "Hence the pair to keep: 3 and 4.",
            ],
            answer: "3 flip-flops for 5 states; 4 for 9 states — 6.3's question at code level.",
          },
          {
            q: "A 32-bit ripple-carry adder runs on a fabric where each carry stage costs 0.5 ns, clk-to-Q is 1.2 ns and setup is 0.8 ns. Compute the register-to-register critical path, name the flow station that certifies it, and name the two cures if the budget slips — together with the law they pay under.",
            solution: [
              "Take the three costs: the chain, the launch, the landing.",
              "So, the chain first: $32 \\times 0.5 = 16.0$ ns of carry ripple through the depth-32 path.",
              "Now add the ends: clk-to-Q launches the first sum at 1.2 ns, and setup must be met at the landing flip-flop for another 0.8 ns — $16.0 + 1.2 + 0.8 = 18.0$ ns.",
              "Check who certifies it: station 6, static timing analysis — the RTL simulator runs in zero time and cannot price a path at all.",
              "Hence the cures: a pipeline or a carry-look-ahead buys the speed back, and 4.2's cost law prints the new invoice — speed is bought with area.",
            ],
            answer:
              "18.0 ns; certified by static timing analysis (station 6); cured by pipelining or carry-look-ahead at 4.2's cost law.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Plan the testbench for the 3-bit up counter — the one whose next-state equations end in $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$. Name the driver, the checker and one coverage question you would report, and say which parts of the plan are simulation-only by the subset law.",
            solution: [
              "Take the DUT as the synthesiser sees it: three flip-flops and three next-state equations, written behaviourally as if (count == 3'b111) count <= 0; else count <= count + 1;.",
              "So, build the driver: a clock generator toggles the clock; the driver holds reset, releases it, and then lets the counter run long enough to wrap.",
              "Now build the checker: after each posedge, compare count against the expected sequence 0, 1, 2, …, 7, 0 — the wrap at 3'b111 is the corner that matters, so drive at least one full cycle past it.",
              "Check the coverage question: did the tests execute both branches of the if — the increment branch and the wrap branch? Code coverage answers; formal equivalence is not yet in play, because nothing has been mapped.",
              "Hence the subset point: the testbench's initial blocks, its delays and its file output simulate but do not synthesize — that is the 1364.1 contract working as designed, since the testbench is for the simulator and only the counter itself is for the synthesiser.",
            ],
            answer:
              "driver: clock plus reset plus run; checker: count follows 0…7 with a clean wrap past 3'b111; coverage: both if-branches executed; the testbench itself stays simulation-only — the honest 1364.1 contract.",
          },
          {
            q: "Grade-and-plan. Score your ten-question self-test cold, place yourself on the grading panel, and lay out your seven-day drill — say which days are forgettable drills, which are keeper walks, and what Day 7 is for.",
            figures: [
              {
                caption:
                  "The self-test grading panel: three score bands — 0-4 re-walk the census, 5-7 drill the forgettables, 8-10 exam-ready — over the three ladder levels, L1 recall (Q1-4), L2 combine (Q5-8) and L3 synthesize (Q9-10).",
                svg: dld9RSelfTestSvg(),
              },
              {
                caption:
                  "The one-week drill calendar: keeper days walk the flagships, the ladder and the stations; forgettable days drill the standards numbers and the mux-tree counts on a schedule; Day 7 rests and previews ch.10.",
                svg: dld9RWeekPlanSvg(),
              },
            ],
            solution: [
              "Take your cold score honestly — no notes, no partial credit, one point per question.",
              "So, place yourself on the panel: 0-4 of 10 means re-walk the census of section 1 and the concept map before drilling anything; 5-7 means the structure holds and the week should target the forgettables; 8-10 means exam-ready, and the week is maintenance.",
              "Now set the drill from the calendar: Day 1 re-reads the three flagships (2 LUTs per full adder, 64 LUTs at depth 32, the 18.0 ns ceiling); Day 2 drills the standards numbers (1364, 1364.1-2002, 1800, 1076); Day 3 re-walks the ladder and the LUT law (4, 16 and 64 bits; 65,536 functions); Day 4 walks the seven stations; Day 5 re-runs the self-test cold, beating 8 of 10; Day 6 drills the mux-tree counts (15 and 63) and the fracturable pair; Day 7 rests, then previews ch.10.",
              "Check the spacing logic: the forgettables are scheduled precisely because nothing in ordinary practice re-cements them, while the keepers — the three styles, the ladder census, the station order — hold by weekly use.",
              "Hence the panel and the calendar together: one says where you are, the other tells the week what to do about it.",
            ],
            answer:
              "bands: 0-4 re-walk, 5-7 drill the forgettables, 8-10 maintain; forgettable days 2 and 6; keeper days 1, 3, 4 and 5; Day 7 rests and previews ch.10.",
          },
        ],
      },
    ],
  },
]
