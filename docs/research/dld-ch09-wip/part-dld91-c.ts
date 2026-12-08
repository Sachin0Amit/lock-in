import type { Block } from '../../../src/data/library/types'

// Seat 9.1 — 'Hardware Description Languages: the RTL idea'.
// Part c: SVG builders dld91SubsetSvg() and dld91TwoReadersSvg() (registry
// assignment) plus the LAST third of the lesson (arc sections 6-7), ending
// with the quiz and the exercises. The builders dld91RegisterSvg() and
// dld91CounterOrbitSvg() are defined in part b and are called here as
// solution figures — the orchestrator inlines the three parts together.

export function dld91SubsetSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 800 360" role="img" aria-label="Two code panels: the synthesizable subset on the left and the simulation-only constructs on the right, every line tagged.">
<text x="400" y="28" text-anchor="middle" font-family="${sans}" font-size="13" font-weight="600" fill="${ink}">the honest contract — what the synthesiser will and will not build</text>
<rect x="20" y="44" width="372" height="268" rx="10" fill="${success}" fill-opacity="0.06" stroke="${success}" stroke-width="1.5"/>
<rect x="131" y="58" width="150" height="26" rx="13" fill="${success}" fill-opacity="0.14" stroke="${success}" stroke-width="1"/>
<text x="206" y="75" text-anchor="middle" font-family="${sans}" font-size="12" font-weight="600" fill="${success}" ${halo}>SYNTHESIZABLE</text>
<text x="206" y="102" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">the IEEE 1364.1-2002 subset</text>
<text x="40" y="126" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">always</tspan> @(posedge clk)</text>
<text x="384" y="126" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">infers flops</text>
<text x="40" y="146" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  q &lt;= d;</text>
<text x="384" y="146" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">the register load</text>
<text x="40" y="166" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">assign</tspan> y = a &amp; ~b;</text>
<text x="384" y="166" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">a cloud</text>
<text x="40" y="186" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">always</tspan> @(*) <tspan fill="${accent}">begin</tspan></text>
<text x="384" y="186" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">a cloud</text>
<text x="40" y="206" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  <tspan fill="${accent}">if</tspan> (s) y = b; <tspan fill="${accent}">else</tspan> y = a;</text>
<text x="384" y="206" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">the mux, again</text>
<text x="40" y="226" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">end</tspan></text>
<text x="206" y="260" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">posedge blocks, assigns, @(*) —</text>
<text x="206" y="276" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">the RTL trio the tools trust</text>
<rect x="408" y="44" width="372" height="268" rx="10" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="1.5"/>
<rect x="519" y="58" width="150" height="26" rx="13" fill="${muted}" fill-opacity="0.14" stroke="${muted}" stroke-width="1"/>
<text x="594" y="75" text-anchor="middle" font-family="${sans}" font-size="12" font-weight="600" fill="${muted}" ${halo}>SIMULATION-ONLY</text>
<text x="594" y="102" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">fine in the testbench, no gates</text>
<text x="428" y="126" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">initial</tspan> <tspan fill="${accent}">begin</tspan></text>
<text x="768" y="126" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">testbench only</text>
<text x="428" y="146" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  #10 clk = ~clk;</text>
<text x="768" y="146" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">a delay — no gate</text>
<text x="428" y="166" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  $display("q = %b", q);</text>
<text x="768" y="166" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">display I/O</text>
<text x="428" y="186" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  <tspan fill="${accent}">while</tspan> (!done)</text>
<text x="768" y="186" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">no clock bound</text>
<text x="428" y="206" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>    tick;</text>
<text x="428" y="226" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">reg</tspan> [3:0] t = 4'd5;</text>
<text x="768" y="226" text-anchor="end" font-family="${sans}" font-size="10.5" fill="${muted}">an initial value</text>
<text x="594" y="260" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">testbench, # delay, display and file I/O,</text>
<text x="594" y="276" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">clock-less while-loops, initial values</text>
<text x="400" y="344" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${muted}">one language, two readers — the simulator runs both columns; the synthesiser trusts only the left</text>
</svg>`
}

export function dld91TwoReadersSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 800 400" role="img" aria-label="One RTL excerpt read by two tools: the simulator executing it event by event, and the synthesiser mapping it onto the target's primitives.">
<defs><marker id="dld91ReadArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${ink}"/></marker></defs>
<rect x="210" y="20" width="380" height="106" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.5"/>
<text x="400" y="38" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}" ${halo}>the same lines of RTL, read twice</text>
<text x="232" y="58" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">always</tspan> @(posedge clk)</text>
<text x="232" y="76" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  <tspan fill="${accent}">if</tspan> (count == 3'b111) count &lt;= 0;</text>
<text x="232" y="94" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  <tspan fill="${accent}">else</tspan> count &lt;= count + 1;</text>
<line x1="320" y1="128" x2="210" y2="168" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld91ReadArrow)"/>
<line x1="480" y1="128" x2="590" y2="168" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld91ReadArrow)"/>
<rect x="60" y="172" width="300" height="168" rx="10" fill="${success}" fill-opacity="0.06" stroke="${success}" stroke-width="1.5"/>
<text x="210" y="196" text-anchor="middle" font-family="${sans}" font-size="12.5" font-weight="600" fill="${success}" ${halo}>reader 1 — the simulator</text>
<text x="210" y="220" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>executes the code event by event</text>
<text x="210" y="238" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>the testbench drives inputs,</text>
<text x="210" y="256" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>checks outputs — for RTL each</text>
<text x="210" y="274" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>statement runs in zero time</text>
<rect x="95" y="288" width="230" height="28" rx="14" fill="${success}" fill-opacity="0.14" stroke="${success}" stroke-width="1"/>
<text x="210" y="306" text-anchor="middle" font-family="${sans}" font-size="11" font-weight="600" fill="${success}" ${halo}>its question: does it behave?</text>
<rect x="440" y="172" width="300" height="168" rx="10" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1.5"/>
<text x="590" y="196" text-anchor="middle" font-family="${sans}" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>reader 2 — the synthesiser</text>
<text x="590" y="220" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>maps the RTL onto the target's</text>
<text x="590" y="238" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>primitives — flops, LUTs, wires</text>
<text x="590" y="256" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>re-derives 6.4's equations</text>
<text x="590" y="274" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${ink}" ${halo}>and prices the critical path</text>
<rect x="475" y="288" width="230" height="28" rx="14" fill="${accent2}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1"/>
<text x="590" y="306" text-anchor="middle" font-family="${sans}" font-size="11" font-weight="600" fill="${accent2}" ${halo}>its question: what does it cost?</text>
<text x="400" y="372" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${muted}">same code, two readers, two questions — behaviour now, cost after synthesis</text>
</svg>`
}

export const blocks91c: Block[] = [
  {
    kind: 'heading',
    text: 'Two readers: the simulator and the synthesiser'
  },
  {
    kind: 'para',
    text: "The deepest habit change in HDL work is that your text now has two readers, and they ask different questions. The simulator executes the code event by event: it never builds gates, it works out what the signals do as time passes — and for RTL, each statement runs in zero simulated time, so time advances only at events such as clock edges and input changes. The synthesiser reads the same text as a construction order: it maps the RTL onto the target fabric's primitives — flip-flops, look-up tables, wires. Same code, two readers, two questions: does it behave, and what does it cost."
  },
  {
    kind: 'figure',
    caption: "The two readers: the simulator executes the counter excerpt event by event — the testbench drives inputs and checks outputs — while the synthesiser maps the same lines onto the target's primitives and prices the result.",
    svg: dld91TwoReadersSvg()
  },
  {
    kind: 'para',
    text: "Simulation is where designs are debugged, and the driving is done by a testbench — a second module that exists only in simulation. The bench instantiates the design under test, manufactures the clock, waves the inputs, and checks the outputs against expectations. Notice what the bench is made of: an initial block that runs once, a forever loop toggling the clock every #5 time units, a display task reporting what happened. Every one of those constructs is honest and useful in simulation — and not one of them is a gate. Which brings us to the contract."
  },
  {
    kind: 'algorithm',
    title: 'A testbench skeleton for reg4 (simulation-only)',
    lines: [
      { code: 'module tb_reg4;', note: 'the bench — never meant to become hardware' },
      { code: '  reg clk, rst;  reg [3:0] d;  wire [3:0] q;', note: 'bench-side drivers, design-side wire' },
      { code: '  reg4 dut (.clk(clk), .rst(rst), .d(d), .q(q));', note: 'the design under test, instantiated structurally' },
      { code: '  initial begin clk = 0; forever #5 clk = ~clk; end', note: 'the clock factory: a # delay and a loop, both simulation-only' },
      { code: '  initial begin', note: '' },
      { code: "    rst = 1; d = 4'b1011; #12 rst = 0; d = 4'b0110;", note: 'drive: clear first, then load a value' },
      { code: "    #20 if (q !== 4'b0110) $display(\"mismatch\");", note: 'check: by the edge after the #20 wait, the bank must hold 0110' },
      { code: '    $finish;', note: '' },
      { code: '  end', note: '' },
      { code: 'endmodule', note: 'the whole bench lives outside the synthesis subset' }
    ]
  },
  {
    kind: 'para',
    text: "The contract has a standard number: IEEE 1364.1-2002, the RTL synthesis subset. Its content is a short, honest list of what simulates but does not synthesise — constructs whose meaning is about running a simulation, not about being a machine. Testbenches as a whole sit outside it: nothing that manufactures stimuli belongs in silicon. The # delay is the simulator's wait — no synchronous circuit contains a gate that waits a fixed time; the circuit's timing comes from the fabric's real delays, which 9.3's static timing analysis prices after mapping, not from the code. Initial values assigned at declaration, file and display I/O, and while-loops without a clock bound: all meaningful to the simulator, all meaningless to a bank of flip-flops."
  },
  {
    kind: 'list',
    items: [
      'Testbenches — the whole stimulus-and-check apparatus, from module tb_reg4 down to its final finish task.',
      'Delays — #10 and its kin ask the simulator to wait; no gate waits.',
      'Initial-value side effects — reg [3:0] t = 4\u2019d5; initialises a simulation variable, not a power-up state.',
      'File and display I/O — $display, $fopen and their friends talk to the operator, not to the circuit.',
      'Clock-less while-loops — an unbounded while (!done) has no clock edge to pace it, so it has no hardware meaning.'
    ]
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The classic trap: it simulates, so it must build',
    text: "A design can simulate beautifully and synthesise to nothing — or, worse, to something else. The # delay mistaken for timing is the standard failure: the simulation appears to work because the bench waits, while the synthesiser either ignores the delay or rejects the design outright. Keep two vocabularies: the synthesizable trio — posedge blocks, continuous assigns, @(*) blocks — for the design, and the full language for the bench that tests it. When an examination asks whether a construct is synthesizable, ask one question: what gate could this be? If no gate can wait, print, or loop forever, no gate will."
  },
  {
    kind: 'para',
    text: "Between the two readers stands the whole modern flow, and it is the next lesson's map: elaboration and lint, synthesis to a technology-independent netlist, technology mapping to the fabric's LUTs, placement, routing, static timing analysis, and the bitstream — seven stations from your text to the chip, walked in 9.3. The fabric itself is 9.2's subject: the look-up tables that hold your clouds as $2^k$-bit truth tables, the same law that lets a single 4-LUT hold any one of the 65,536 four-input functions. And in COA you will meet the payoff: the data path of a processor is described exactly this way — register banks, clouds, and one clock — by engineers who have never drawn a gate."
  },
  {
    kind: 'heading',
    text: 'A specification, not a program'
  },
  {
    kind: 'para',
    text: "Hold on to the deepest distinction, because every confusion in HDL thinking traces back to violating it: an HDL is a specification, not a program. It runs on no CPU, and it executes in no order — first this line, then that one is the simulator's convenience, not a property of the machine. When you write always @(posedge clk) q <= d; you are not instructing anything; you are describing a bank of flip-flops that will exist, wired so that each rising edge captures d. The text is the machine the way a score is the music — the synthesiser is the orchestra that realises it, and the fabric of 9.2 is the hall it plays in."
  },
  {
    kind: 'para',
    text: "The chapter so far, in one breath. A circuit is registers and the clouds between them — 7.4's transfers, now code. One posedge block per bank, and every posedge block is k flip-flops wide. Three styles say one device: structure promises wiring, dataflow promises equations, behaviour promises rules — the 2-to-1 mux of 5.2 said all three. The register flagship infers 4 D flip-flops and one reset-select cloud, with the reset sampled inside the edge. The counter flagship re-derives D0 = Q0′, D1 = Q1 ⊕ Q0, D2 = Q2 ⊕ (Q1·Q0) — 6.4's K-map results, machine-made. And the two readers split the labour, with IEEE 1364.1-2002 drawing the honest line between what runs and what builds."
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The specification mindset',
    text: "Ask of every line you write: what hardware is this? If the answer is a register bank, it belongs in a posedge block, and its width is its flop count. If it is a cloud, it belongs in an assign or an @(*) block. If the answer is nothing — it is about running the test — it belongs in the bench, and only in the bench. That one question, asked line by line, is the entire synthesis subset in practice."
  },
  {
    kind: 'para',
    text: "Where the road goes next. Lesson 9.2 descends into the fabric itself: the look-up tables your clouds become, their $2^k$ configuration bits, and the PLA and CPLD ancestors they grew from — 5.4's program tables were already configuration data wearing a different hat. Lesson 9.3 walks the seven stations between your text and the bitstream, with the open tools — Yosys, nextpnr, Verilator, and Icarus Verilog — riding the same rails as the vendor suites. In COA, every data path you will ever analyse is an RTL description wearing a processor; and ch.10's whole-book map shows this chapter as the hinge where drawing became describing. For the GATE paper, the modern syllabus names HDL basics and the design flow outright — and this lesson's counting habits are the quick marks."
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which standard pins down the RTL synthesis subset of Verilog — the honest contract between what simulates and what builds?',
        options: [
          'IEEE 1364.1-2002',
          'IEEE 1364-2005',
          'IEEE 1800',
          'IEEE 1076-1987',
          'IEEE 1076-2008'
        ],
        answer: 0,
        explain: "IEEE 1364.1-2002 is the separate standard that defines the synthesizable subset. IEEE 1364-2005 is the language revision itself — the grammar, not the contract. IEEE 1800 is SystemVerilog, the verification-era extension of the family. IEEE 1076 is VHDL in both its 1987 birth and its 2008 revision — a different family altogether. Only the .1 standard says what a synthesiser will build."
      },
      {
        q: 'In the register flagship, one always @(posedge clk) block assigns the 4-bit signal q. How many D flip-flops does the synthesiser infer?',
        options: [
          '1 — the block, not the width, is counted',
          '4 — one flop per bit of the assigned signal',
          '8 — two per bit, one for the reset branch',
          '0 — a reg is only a variable, never hardware',
          '16 — one flop per truth-table row'
        ],
        answer: 1,
        explain: "Every posedge block infers a register bank whose width is the assigned signal's: 4 bits means 4 D flip-flops — 6.1's devices, inferred by pattern. Counting one flop per always block forgets the width. Doubling for the reset branch double-counts, because the reset is a select cloud in front of each flop, not extra flops. And a reg guarded by a clock edge is precisely hardware — it is a reg without a clock that builds nothing. 16 confuses a register with a truth table."
      },
      {
        q: 'For the 3-bit up counter, what next-state equation does the synthesiser derive for bit 1?',
        options: [
          "$D_1 = Q_1'$",
          '$D_1 = Q_1 \\cdot Q_0$',
          '$D_1 = Q_1 \\oplus Q_0$',
          '$D_1 = Q_2 \\oplus (Q_1 \\cdot Q_0)$',
          "$D_1 = Q_0'$"
        ],
        answer: 2,
        explain: "Bit 1 flips exactly when bit 0 was 1 — the incoming carry — so $D_1 = Q_1 \\oplus Q_0$, the XOR flip-on-condition. A bare complement $D_1 = Q_1'$ would flip bit 1 every step, which is the low bit's job; the AND form $Q_1 \\cdot Q_0$ is the carry itself, not the next state; the three-input expression is bit 2's equation, which waits for the carry $Q_1 \\cdot Q_0$; and $Q_0'$ is not a next-state function of bit 1 at all. The trio the tool derives is $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$, $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ — 6.4's K-map results."
      },
      {
        q: 'Which of these constructs simulates but does NOT synthesise — outside the 1364.1 subset?',
        options: [
          'A #10 delay inside an initial block',
          'An always @(posedge clk) block assigning a register',
          'A continuous assign describing a cloud',
          'An always @(*) block containing a case statement',
          'A module instance wiring a mux into a datapath'
        ],
        answer: 0,
        explain: "A # delay asks the simulator to wait a fixed time, and no gate waits — the circuit's timing comes from the fabric's real delays, priced after mapping — so delays sit outside the subset. The posedge block, the continuous assign, and the @(*) case are the synthesizable trio: register bank, cloud, cloud. The module instance is structural description, and hierarchy is exactly what synthesis handles. The subset's census of outsiders: testbenches, delays, initial-value side effects, file I/O, and clock-less while-loops."
      },
      {
        q: "The register flagship clears its bank with if (rst) q <= 4'b0000; written inside always @(posedge clk). What kind of reset is that?",
        options: [
          'An asynchronous reset — it acts the moment rst rises',
          'A combinational clear — it needs no clock at all',
          'A dataflow-style description of the reset',
          'A simulation-only construct — resets are bench business',
          'A synchronous reset — it acts only at edges that sample rst high'
        ],
        answer: 4,
        explain: "The reset is sampled inside the clock edge, so it is synchronous: the bank clears on the first rising edge that sees rst high, and never between edges. An asynchronous reset would name rst in the wake-up list — always @(posedge clk or posedge rst) — acting without a clock. It is not combinational, because it changes state and so must be clocked; it is not a style name, because any style can express a hardware classification; and it is emphatically synthesizable — a reset is part of the machine, not the bench. The rule: where the reset is sampled decides its species."
      }
    ]
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Two excerpts are handed to you. Excerpt A: and g1(w1, a, sn); and g2(w2, b, s); or g3(y, w1, w2); — the structural mux of Illustration 1. Excerpt B: the reg4 module of this lesson. For each excerpt, name the description style and state how many flip-flops a synthesiser infers.',
            solution: [
              "Take excerpt A and hunt for an edge guard: there is no always block and no clock, only gate instances threaded on named wires.",
              'So nothing in A holds state — it is a netlist in code, the structural style, and the inferred flop count is 0; the three gates form one small combinational cloud computing y = a·s′ + b·s.',
              'Now excerpt B: it has exactly one always @(posedge clk) block, and the signal it assigns, q, is 4 bits wide.',
              "So B infers 4 D flip-flops — one per bit — plus the small AND-OR cloud computing the reset select q ← rst′·d; its body's if/else makes its style behavioural.",
              'Check by counting, the examination way: posedge blocks × assigned width. A gives 0 × anything = 0; B gives 1 block × 4 bits = 4.',
              'Hence A builds a cloud and B builds a bank: the clock guard is the whole difference.'
            ],
            answer: 'A: structural, 0 flip-flops (a cloud). B: behavioural, 4 flip-flops (a register bank) plus its reset-select cloud.'
          },
          {
            q: '7.4 wrote an accumulator transfer as: at every clock edge, ACC ← ACC + X, with ACC and X both 4 bits wide. Write the Verilog skeleton for this transfer, and state what the synthesiser infers.',
            solution: [
              'Take the transfer and split it into its two halves: the register is ACC, and the cloud is the + X — an addition of two 4-bit operands.',
              'So write one posedge block for the register and keep the addition inside its body: always @(posedge clk) acc <= acc + x; with acc declared as a 4-bit reg.',
              'Now count what the tool builds: one posedge block assigning a 4-bit signal infers 4 D flip-flops; the addition stands outside the edge guard, so it becomes a combinational cloud — a 4-bit adder feeding the flops\u2019 D inputs.',
              'Check the width of the arithmetic: 4-bit storage discards the carry out, so the sum wraps around its orbit of 16 values — $2^4 = 16$, one step from the pinned 4.',
              'Hence the skeleton is three lines — ports, the posedge block, the transfer — and the hardware is 4 flops plus one adder cloud: 7.4\u2019s notation, executable.'
            ],
            answer: 'module acc4 (input clk, input [3:0] x, output reg [3:0] acc); always @(posedge clk) acc <= acc + x; endmodule — 4 flip-flops and a 4-bit adder cloud.'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The register flagship is driven across eight rising edges E1 to E8: rst is high across E3 only, and D presents 1011, 0110, 1101, 1010, 0011, 1110, 0101, 1000 at E1 through E8. Give q after each edge.',
            solution: [
              'Take the specification first: the reset is synchronous — sampled inside the edge — so q changes only at edges, and rst matters only at the edges it spans.',
              'So at E1 and E2 rst is low and the bank simply loads: after E1, q = 1011; after E2, q = 0110.',
              'Now E3: rst is high across that edge, so the clear branch wins and the load is ignored — after E3, q = 0000, even though D presented 1101.',
              'Check the remaining edges with rst low: after E4, q = 1010 (the D present at E4); after E5, q = 0011; after E6, q = 1110; after E7, q = 0101; after E8, q = 1000.',
              'Hence the strip reads 1011, 0110, 0000, 1010, 0011, 1110, 0101, 1000 — one edge stolen by the clear, seven faithful loads.'
            ],
            answer: 'q after E1..E8: 1011, 0110, 0000, 1010, 0011, 1110, 0101, 1000 — the 0000 at E3 is the synchronous clear.',
            figures: [
              {
                caption: 'The register strip: eight clock edges, reset high across E3 only, the D value ignored at E3, and the Q3..Q0 traces showing the clear to 0000 and the reload at E4.',
                svg: dld91RegisterSvg()
              }
            ]
          },
          {
            q: 'Verify the counter flagship against its own code for two edges: 101 → 110 and 011 → 100. For each edge, evaluate the pinned next-state equations bit by bit, and explain why exactly two edges of the orbit flip all three bits.',
            solution: [
              'Take the equations the tool derives from count3: D0 = Q0′, D1 = Q1 ⊕ Q0, D2 = Q2 ⊕ (Q1·Q0).',
              'So for 101 → 110: D0 = 1′ = 0; D1 = 0 ⊕ 1 = 1; D2 = 1 ⊕ (0·1) = 1. Next state 110 — the orbit agrees.',
              'Now for 011 → 100: D0 = 1′ = 0; D1 = 1 ⊕ 1 = 0; D2 = 0 ⊕ (1·1) = 1. Next state 100 — the carry reached the top bit.',
              'Check which edges flip all three bits: Q0 always flips (D0 = Q0′); Q1 flips when Q0 = 1; Q2 flips when Q1·Q0 = 1 — and that product is 1 only in states 011 and 111.',
              'Hence the all-flip edges are exactly 011 → 100 and 111 → 000, the two places on the ring where the carry climbs to bit 2 — the two red edges in the orbit figure.'
            ],
            answer: '101 → 110 checks out (D = 0, 1, 1); 011 → 100 checks out (D = 0, 0, 1); the all-flip edges are 011 → 100 and 111 → 000, where Q1·Q0 = 1.',
            figures: [
              {
                caption: 'The eight-state orbit of the 3-bit up counter: one posedge per arrow, the flipping bits tagged on each edge, and the two red all-flip edges where the carry Q1·Q0 reaches bit 2.',
                svg: dld91CounterOrbitSvg()
              }
            ]
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Sort these six constructs into synthesizable and simulation-only: (a) always @(posedge clk) q <= d; with q four bits wide; (b) assign y = a & ~s; (c) always @(*) with a case selecting y; (d) #10 clk = ~clk; inside an initial block; (e) a display task reporting a mismatch; (f) reg [3:0] t = 4'd5; at declaration. For each synthesizable construct, say what the tool builds.",
            solution: [
              'Take the one-question test from the warn callout: what gate could this be?',
              'So (a) is a register bank — a 4-bit target inside one posedge block infers 4 D flip-flops; (b) is a continuous assign, a combinational cloud — one AND with an inverter; (c) is an @(*) case, another cloud — the behavioural style of the same mux 5.2 drew.',
              'Now the outsiders: (d) is a delay — no gate waits — though it is exactly how a bench manufactures a clock; (e) is display I/O, talking to the operator; (f) is an initial-value side effect on a declaration, which initialises a simulation variable, not silicon.',
              'Check against the 1364.1 census: testbenches, delays, initial-value side effects, file and display I/O, and clock-less while-loops sit outside the subset — (d), (e), (f) are three of them — while the posedge block, the assign, and the @(*) case are the trusted trio.',
              'Hence the sorter has two columns: left, (a), (b), (c) — flops and clouds; right, (d), (e), (f) — bench language that simulates and never builds.'
            ],
            answer: 'Synthesizable: (a) 4 D flip-flops; (b) an AND-inverter cloud; (c) a case-selected cloud. Simulation-only: (d) a delay, (e) display I/O, (f) an initial value.',
            figures: [
              {
                caption: 'The two columns of the contract: the synthesizable trio on the left — posedge block, assign, @(*) — and the simulation-only constructs on the right, from delays to display I/O to initial values.',
                svg: dld91SubsetSvg()
              }
            ]
          },
          {
            q: 'Graft the two flagships: extend count3 with a synchronous reset, so that rst high at an edge loads 0000, and otherwise the counter counts as before. Write the always block, state the flop count, and show that the pinned equations are unchanged whenever rst is low.',
            solution: [
              'Take the reset branch from reg4 — it lived inside the edge guard — and graft it in front of the counter\u2019s own logic.',
              "So the block becomes: always @(posedge clk) if (rst) count <= 3'b000; else if (count == 3'b111) count <= 3'b000; else count <= count + 1;",
              'Now classify: one posedge block, a 3-bit target — 3 D flip-flops, as before; and the reset test sits inside the edge, so the clear is synchronous, riding the clock exactly as 8.1\u2019s discipline demands.',
              'Check the equations with rst low: the else branch is the original code, so the tool derives the same next-state equations D0 = Q0′, D1 = Q1 ⊕ Q0, D2 = Q2 ⊕ (Q1·Q0); with rst high, the select forces the D inputs to 0 and the next state is 000.',
              'Hence the graft costs nothing in flops — the reset is a select cloud in front of the bank, rst′ choosing between the increment cloud and the constant 000, the same AND-OR shape reg4\u2019s clear used.'
            ],
            answer: 'Three lines inside the posedge block; 3 flip-flops; the pinned equations hold whenever rst = 0, and rst = 1 selects 000.'
          }
        ]
      }
    ]
  }
]
