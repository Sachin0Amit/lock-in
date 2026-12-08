import type { Block } from '../../../src/data/library/types'

export function dld93TestbenchSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const danger = '#dc2626'

  const halo = ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  const txt = (
    x: number,
    y: number,
    t: string,
    o: { fill?: string; size?: number; anchor?: string; mono?: boolean; weight?: string; over?: boolean } = {},
  ): string => {
    const fill = o.fill ?? ink
    const size = o.size ?? 12
    const anchor = o.anchor ?? 'start'
    const fam = o.mono ? 'ui-monospace, monospace' : 'ui-sans-serif, system-ui, sans-serif'
    const weight = o.weight ?? '400'
    const h = o.over ? halo : ''
    const safe = t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${h}>${safe}</text>`
  }

  const box = (x: number, y: number, w: number, h: number, stroke: string, fill: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`

  let s = `<svg viewBox="0 0 730 442" role="img" aria-label="Testbench panel: stimulus, clock generator and checker around the counter device under test, with the clock, reset and count waveforms of the run below.">`
  s += `<defs><marker id="tb93a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${muted}"/></marker></defs>`

  s += box(28, 26, 176, 62, accent, accent + '1f')
  s += txt(40, 46, 'stimulus — initial', { size: 12.5, weight: '600', over: true })
  s += txt(40, 64, 'reset across two edges,', { fill: muted, size: 11.5, over: true })
  s += txt(40, 80, 'then twelve free edges', { fill: muted, size: 11.5, over: true })

  s += box(28, 112, 176, 62, accent2, accent2 + '1f')
  s += txt(40, 132, 'clock generator', { size: 12.5, weight: '600', over: true })
  s += txt(40, 150, 'always #5 clk = ~clk;', { fill: muted, size: 11, mono: true, over: true })
  s += txt(40, 166, 'a 10 ns period', { fill: muted, size: 11.5, over: true })

  s += box(300, 69, 170, 66, ink, ink + '14')
  s += txt(385, 92, 'DUT — counter', { size: 13, weight: '600', anchor: 'middle', over: true })
  s += txt(385, 111, 'the 3-bit up counter of 9.1', { fill: muted, size: 11, anchor: 'middle', over: true })
  s += txt(306, 82, 'rst', { fill: muted, size: 10.5, over: true })
  s += txt(306, 128, 'clk', { fill: muted, size: 10.5, over: true })
  s += txt(464, 98, 'count', { fill: muted, size: 10.5, anchor: 'end', over: true })

  s += box(540, 56, 164, 92, success, success + '16')
  s += txt(552, 74, 'checker', { size: 13, weight: '600', over: true })
  s += txt(552, 91, 'awake at every negedge', { fill: muted, size: 11.5, over: true })
  s += txt(552, 107, 'ref = (ref + 1) mod 8', { fill: muted, size: 11, mono: true, over: true })
  s += txt(552, 123, 'count !== ref → error', { fill: muted, size: 11, mono: true, over: true })
  s += txt(552, 140, 'run verdict: 0 mismatches', { fill: success, size: 11.5, over: true })

  const arrow = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${muted}" stroke-width="1.5" marker-end="url(#tb93a)"/>`
  s += arrow(204, 60, 294, 83)
  s += arrow(204, 143, 294, 111)
  s += arrow(470, 102, 534, 102)

  s += txt(28, 196, 'the run, as the simulator prints it', { fill: muted, size: 12.5 })
  s += txt(62, 249, 'clk', { anchor: 'end' })
  s += txt(62, 285, 'rst', { anchor: 'end' })
  s += txt(62, 345, 'count', { anchor: 'end' })

  let cp = 'M 70 252'
  for (let i = 0; i < 14; i++) cp += ' h 22 v -14 h 22 v 14'
  cp += ' h 14'
  s += `<path d="${cp}" fill="none" stroke="${ink}" stroke-width="1.6"/>`

  s += `<path d="M 70 272 H 140 V 288 H 700" fill="none" stroke="${ink}" stroke-width="1.6"/>`
  s += txt(71, 265, 'two reset edges', { fill: muted, size: 10 })

  const yOf = (v: number): number => 372 - 9 * v
  const segs: Array<[number, number]> = [
    [92, 0], [136, 0], [180, 1], [224, 2], [268, 3], [312, 4], [356, 5],
    [400, 6], [444, 7], [488, 0], [532, 1], [576, 2], [620, 3], [664, 4],
  ]
  s += `<rect x="70" y="309" width="22" height="63" fill="${muted}" fill-opacity="0.15"/>`
  s += txt(81, 345, 'x', { fill: muted, size: 12, anchor: 'middle' })
  let bp = `M ${segs[0][0]} ${yOf(segs[0][1])}`
  for (let i = 1; i < segs.length; i++) bp += ` H ${segs[i][0]} L ${segs[i][0]} ${yOf(segs[i][1])}`
  bp += ' H 700'
  s += `<path d="${bp}" fill="none" stroke="${ink}" stroke-width="1.8"/>`

  segs.forEach(([x, v]) => {
    s += txt(Math.min(x + 22, 682), 388, String(v), { fill: muted, size: 10.5, anchor: 'middle' })
  })

  for (let m = 0; m < 14; m++) {
    const nx = 114 + 44 * m
    const seg = segs.find(([x]) => nx >= x && nx < x + 44)
    if (seg) s += `<circle cx="${nx}" cy="${yOf(seg[1])}" r="2.6" fill="${accent}"/>`
  }

  s += `<line x1="488" y1="303" x2="488" y2="394" stroke="${danger}" stroke-width="1.2" stroke-dasharray="4 3"/>`
  s += txt(488, 406, 'the wrap: 111 → 000', { fill: danger, size: 11, anchor: 'middle' })

  s += `<line x1="28" y1="421" x2="54" y2="421" stroke="${danger}" stroke-width="1.2" stroke-dasharray="4 3"/>`
  s += txt(60, 425, 'the wrap edge', { fill: muted, size: 11 })
  s += `<circle cx="148" cy="421" r="2.6" fill="${accent}"/>`
  s += txt(156, 425, 'checker sample — one per negedge', { fill: muted, size: 11 })

  s += '</svg>'
  return s
}

export function dld93CoverageSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'

  const esc = (t: string): string => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')

  type Row = { name: string; got: number; of: number; color: string; pre: string; code?: string; post: string }
  const rows: Row[] = [
    { name: 'lines', got: 2, of: 3, color: accent, pre: 'never ran: the wrap arm ', code: 'count <= 0', post: '' },
    { name: 'branches', got: 3, of: 4, color: accent2, pre: 'never taken: the wrap direction ', code: "count == 3'b111", post: '' },
    { name: 'states', got: 6, of: 8, color: success, pre: 'never visited: the states ', code: '110', post: ' and 111' },
  ]

  let s = `<svg viewBox="0 0 560 292" role="img" aria-label="Coverage report for the five-edge run: three progress bars — lines 2 of 3 at 67 percent, branches 3 of 4 at 75 percent, states 6 of 8 at 75 percent — each annotated with what the run missed.">`
  s += `<text x="28" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13.5" font-weight="600" fill="${ink}">coverage report — the five-edge run</text>`
  s += `<text x="28" y="52" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="${muted}">reset, then only five free edges — the wrap never happens</text>`

  const trackX = 108
  const trackW = 340
  rows.forEach((r, i) => {
    const y = 80 + i * 56
    s += `<text x="100" y="${y + 12.5}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="600" fill="${ink}" text-anchor="end">${esc(r.name)}</text>`
    s += `<rect x="${trackX}" y="${y}" width="${trackW}" height="16" rx="8" fill="${muted}" fill-opacity="0.12"/>`
    const fw = (trackW * r.got) / r.of
    const pct = Math.round((100 * r.got) / r.of)
    s += `<rect x="${trackX}" y="${y}" width="${fw.toFixed(1)}" height="16" rx="8" fill="${r.color}" fill-opacity="0.18" stroke="${r.color}" stroke-width="1.5"/>`
    s += `<text x="458" y="${y + 12.5}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${ink}">${r.got} of ${r.of} · ${pct}%</text>`
    const mono = r.code ? `<tspan font-family="ui-monospace, monospace">${esc(r.code)}</tspan>` : ''
    s += `<text x="${trackX}" y="${y + 33}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${warn}">${esc(r.pre)}${mono}${esc(r.post)}</text>`
  })

  s += `<text x="280" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="${muted}" text-anchor="middle">coverage measures what the tests reached — not what the design does.</text>`
  s += `<text x="280" y="278" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${muted}" text-anchor="middle">the twelve-edge run closes all three bars to 100% — the honesty does not change</text>`
  s += '</svg>'
  return s
}

export const blocks93c: Block[] = [
  { kind: 'heading', text: "The verification craft" },
  {
    kind: 'para',
    text: "The seven stations turn RTL into a bitstream, and the arithmetic and the timing budget priced the two stations that dominate the bill. But a mapping you cannot check is a guess wearing a progress bar, so the industrial flow keeps a second census beside the first: five verification witnesses, each answering one question none of the others can. The stations ask *what does it cost?*; the witnesses ask *does it behave?*, *did the tests reach everything?*, *is it still the same machine?*, *how fast can the clock run?* and *does it still behave when the delays are real?*.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      "**The testbench** — a non-synthesizable companion module that drives the design's inputs and checks its outputs in simulation. It asks *does it behave?* for the cycles it actually drives.",
      "**Code coverage** — a percentage reporting which lines, branch outcomes and states of the RTL the tests actually reached. It asks *did the tests reach everything?*.",
      "**Formal equivalence checking** — a proof that the mapped netlist computes exactly what the RTL computes, over every input combination. It asks *is it still the same machine?*.",
      "**Static timing analysis** — an arithmetic walk over every register-to-register path. It asks *how fast can the clock run?*.",
      "**Gate-level simulation** — the same testbench re-run against the post-route netlist with real delays. It asks *does it still behave when the delays are real?*.",
    ],
  },
  {
    kind: 'para',
    text: "Recall the two readers from 9.1: the same Verilog text is read by a *simulator*, which executes it event by event, and by a *synthesiser*, which maps it onto the fabric's primitives. The testbench is a module written for the first reader only. Inside it, everything the IEEE 1364.1 synthesis subset forbids — the number-sign delay, the initial block, file output, the loop without a clock bound — is not merely legal but the whole point: this is the code that makes simulated time happen. The testbench instantiates the device under test (the DUT — our 3-bit up counter from 9.1, the register-transfer notation of 7.4 written as code, whose next-state equations $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ are 6.4's K-map results). It generates the clock. It choreographs the stimulus. And — the organ that separates a testbench from a random number generator — it checks what comes back.",
  },
  {
    kind: 'algorithm',
    title: "Testbench skeleton for the 3-bit counter",
    lines: [
      { code: 'module tb_counter;', note: "the companion module — no synthesiser ever reads it" },
      { code: 'reg clk = 0, rst = 1;  wire [2:0] count;  integer errors = 0;', note: "the bench owns the clock, the reset and the error count" },
      { code: 'counter dut (.clk(clk), .rst(rst), .count(count));', note: "the device under test, wired by name" },
      { code: 'always #5 clk = ~clk;', note: "the clock generator — a 10 ns period" },
      { code: 'reg [2:0] ref = 0;', note: "the reference register, seeded" },
      { code: 'always @(posedge clk) ref = rst ? 0 : (ref + 1) % 8;', note: "the reference follows the orbit law — written from the spec, never copied from the DUT" },
      { code: 'initial begin', note: "the stimulus" },
      { code: 'repeat (2) @(posedge clk);  rst = 0;', note: "reset held across two active edges" },
      { code: 'repeat (12) @(posedge clk);  @(negedge clk);', note: "twelve free edges, then one last sample" },
      { code: 'report(errors);', note: "the verdict — in real code, a display of the error count" },
      { code: 'end', note: "end of the stimulus" },
      { code: 'always @(negedge clk)', note: "the checker, awake at every falling edge" },
      { code: 'if (count !== ref)  errors = errors + 1;', note: "compare half a period clear of the active edge" },
      { code: 'endmodule', note: "end of the bench" },
    ],
  },
  {
    kind: 'para',
    text: "Three organs, in the order the skeleton shows them. The clock generator is an always block that toggles the clock every 5 ns — a 10 ns period, an infinite loop the simulator runs happily and no synthesiser would ever accept. The stimulus holds reset across two active edges and then releases the counter into twelve free edges. The checker is the interesting one. It compares the DUT's count against a reference written from the specification — reset holds 0, otherwise add 1 modulo 8 — and never against a copy of the DUT's own code, because a bug copied into the reference passes twice. It samples at the falling edge, half a period clear of the active edge, so every comparison reads a settled value. One honest wrinkle deserves its sentence: the count register is unknown until the first active edge clocks the reset through — an unknown value before the first clock is normal Verilog, not a fault — and our checker's first falling edge conveniently arrives only after that edge has done its work.",
  },
  {
    kind: 'figure',
    caption: "The testbench panel. Around the DUT: the stimulus (reset across two edges, then twelve free edges), the clock generator (a 10 ns period) and the checker (the reference law and the comparison at every negedge). Below, the run itself — the count reads unknown until the first active edge, rests at 0 through reset, walks the orbit 1…7, wraps to 0 on the eighth free edge, and ends at 4.",
    svg: dld93TestbenchSvg(),
  },
  {
    kind: 'example',
    title: "Illustration 3. The testbench checks the counter's orbit",
    steps: [
      "Take the flagship of 9.1 — the 3-bit up counter — driven by our skeleton: reset across two active edges, then twelve free edges at a 10 ns period.",
      "So the expected orbit is forced: after reset the count leaves 000, and each free edge adds 1 modulo 8, giving the twelve values $1, 2, 3, 4, 5, 6, 7$, the wrap to $0$, then $1, 2, 3, 4$.",
      "Now watch the eighth free edge: before it the count is $111_2$, and the increment arm computes $111_2 + 1 = 1000_2$ — three bits keep $000_2$, exactly the reference's $(7 + 1) \\bmod 8 = 0$.",
      "Check every falling edge of the run: fourteen comparisons against the reference, and every one of them matched — two during reset, twelve across the free run, the wrap included.",
      "Hence the testbench's verdict for this run: the machine behaved, for every cycle driven. That last clause is the honesty clause — fourteen cycles is a sample, not a certificate — and it is exactly why the census continues with coverage, equivalence, timing analysis and the gate-level re-run.",
    ],
    answer: "The checker witnesses the whole free orbit — including the wrap on the eighth free edge — and reports zero mismatches; what it certifies is the fourteen cycles driven, no more.",
  },
  {
    kind: 'para',
    text: "A testbench answers *does it behave?* only for the cycles it actually drove, and a percentage is the honest way to say how much that was. Code coverage instruments the RTL and reports three fractions: the statements that executed at least once, the branch outcomes actually taken, and the states actually visited. Our counter makes all three census-able by hand. Its always block has three executable arms — the reset arm, the wrap arm and the increment arm. Its branch points have four outcomes — rst taken and not taken, wrap taken and not taken. Its state register has 8 states.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: "Code coverage, honestly defined",
    text: "Line coverage is the fraction of executable statements that ran at least once; branch coverage, the fraction of if and case directions actually taken; state coverage, the fraction of a machine's states actually visited. All three are properties of the tests, not of the design: 100% line coverage certifies that every statement ran, not that any statement was right. A checker compared against a wrong reference earns 100% just as happily.",
  },
  {
    kind: 'para',
    text: "Now make the run impatient: shorten the free run from twelve edges to five. The counter walks 001, 010, 011, 100, 101 and stops — six of its eight states; the states 110 and 111 stay dark. Because the count never reaches 111, the wrap arm never executes: 2 of the 3 arms ran. Of the four branch outcomes, three were taken — reset both ways, and the wrap not taken — while the wrap direction never fired: 3 of 4. The tool prints the report shown below: lines 2 of 3 (67%), branches 3 of 4 (75%), states 6 of 8 (75%). Restore the twelve-edge run and all three bars close to 100% — and the honest sentence survives the change: the report certifies what the tests reached, never what the machine does.",
  },
  {
    kind: 'figure',
    caption: "The impatient five-edge coverage report. The wrap arm never ran (lines 2 of 3), the wrap direction was never taken (branches 3 of 4), and the states 110 and 111 were never visited (states 6 of 8).",
    svg: dld93CoverageSvg(),
  },
  {
    kind: 'para',
    text: "Coverage counts what a sample touched; the flow's middle stations need a stronger witness. After synthesis rewrites the RTL as a netlist of gates, and again after technology mapping re-expresses those gates as LUTs and flip-flops, something must certify that the mapping changed the machine's form without changing its function. Simulation cannot: our counter's complete transition table has 16 rows — 8 states times 2 values of rst — and a testbench drives 14 of them at best in the run above, while the flagship adder faces two 32-bit operands, $2^{64}$ input combinations, a number no regression run will ever enumerate. Formal equivalence checking takes the other road: it treats both descriptions as functions, and proves them equal.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "Equivalence checking is a theorem, not a test",
    text: "The prover establishes that the RTL and the mapped netlist compute identical next-state and output functions for every input combination and every state — all 16 rows for the counter, all $2^{64}$ for the adder. A failed test witnesses a bug; a passed test proves only that the sampled cases behaved. A proof needs no samples at all: synthesis may rewrite, restructure or share logic as freely as it likes, and the theorem still holds as long as the functions stay equal.",
  },
  {
    kind: 'para',
    text: "The fourth witness owns the question the simulator cannot touch. An RTL simulation knows simulated time — our clock ticks every 10 ns — but the RTL model itself carries no propagation delays: the count changes the instant the edge fires, as if every gate were infinitely fast. So no number of runs can say how fast the clock may be allowed to run. Static timing analysis answers by arithmetic instead: it walks every register-to-register path in the mapped design and prices the slowest one — the timing law the book has carried since 7.5, now enforced by a tool. On the flagship of the timing-budget section the walk was $32 \\times 0.5 + 1.2 + 0.8 = 18.0$ ns: 32 carry stages at 0.5 ns, launched by a 1.2 ns clk-to-Q and captured against a 0.8 ns setup. Placement and routing then make the answer real — once station 5 has poured the wires, the walk re-prices every path with the routed wire delays included, and names the critical one. Timing analysis is the verifier standing behind stations 4 through 6.",
  },
  {
    kind: 'para',
    text: "The fifth witness re-runs the same testbench against a different machine. After routing, the design exists as a netlist of the fabric's actual LUTs and flip-flops, and every cell carries the delay the timing walk measured. In this gate-level simulation the model finally has physics: signals take time to travel, and a cloud of logic does not land all at once. Here — and only here — chapter 8's hazards surface. The static hazard of 8.2: one input change reaches a gate by two paths of different length, and the output pulses briefly before settling to the value it held all along. The zero-delay RTL model could not show it, because in that model every path has the same length, namely zero. Our checker's falling-edge discipline is what keeps the pulse from being read as a failure — a glitch lives in the first nanoseconds after the active edge, and the checker samples half a period away.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "Where 8.2's hazards live",
    text: "Chapter 8 met the static hazard as a paper exercise on a gate circuit. In the flow it has an exact address: the post-route netlist, run gate-level with real delays. The RTL testbench cannot see the pulse; the gate-level re-run cannot miss it. And at scale — when the design is thousands of LUTs deep — nobody runs the experiment at all, and static timing analysis prices the paths instead. The census's five witnesses divide the labour; no one of them sees the whole machine.",
  },
  { kind: 'heading', text: "The open-tool census" },
  {
    kind: 'para',
    text: "The seven stations and the five witnesses are a method, not a product, and the proof is that the whole chain runs on open tools, without a single licence. The open-tool census names four. Yosys reads the design, lints it against the synthesizable subset, synthesises the RTL to a netlist and maps it to LUTs and flip-flops — stations 1 through 3. nextpnr places the mapped blocks, routes the wires through the switch boxes, runs the timing walk and writes the configuration bitstream — stations 4 through 7. Verilator and Icarus Verilog are the simulators — the first reader of the two-readers census — and between them they cover both simulation duties of the verification census: the RTL testbench before mapping, and the gate-level re-run against the annotated netlist after routing.",
  },
  {
    kind: 'table',
    caption: "The open-tool census: the same seven stations, no licence required",
    head: ["Tool", "Owns", "What it does"],
    rows: [
      ["Yosys", "stations 1–3", "elaborates and lints the design, synthesises RTL to a netlist, technology-maps to LUTs and flip-flops"],
      ["nextpnr", "stations 4–7", "places the blocks, pours the routing, walks the timing, writes the bitstream"],
      ["Verilator", "simulation", "compiles the RTL into a fast simulator, built for long regression runs"],
      ["Icarus Verilog", "simulation", "interprets design and testbench event by event — the classic choice for small designs"],
    ],
  },
  {
    kind: 'para',
    text: "Between the two simulators the division is temperament: Verilator compiles the design ahead of time and runs it at speed, which is what a long regression — the same tests re-run after every edit — wants; Icarus Verilog interprets event by event, which is what a small design under a desk lamp wants. The vendor suites deserve exactly one sentence, and here it is: they run the same seven stations with their own solvers behind the licences. For the craft, the census carries a quieter moral — the tools are interchangeable because the method is the content. Learn the stations and the witnesses, and any vendor's manual becomes a dictionary, not a textbook; and a student with Yosys, nextpnr and a simulator can drive Verilog to bitstream — write, map, check, prove, price — without asking anyone's permission.",
  },
  { kind: 'heading', text: "The close: a chain of mappings, each with its verifier" },
  {
    kind: 'para',
    text: "Read the lesson's engine one last time and it compresses to a single sentence: the synthesis flow is a chain of mappings, each followed by a verifier. Synthesis asks *what does it cost?* — and the LUT arithmetic of the mapping section answered in hardware: 2 LUTs a bit slice, 64 for the 32-bit ripple, 8 for the 4-bit cousin, 3 flip-flops for 5 states. The testbench asks *does it behave?* — for the cycles driven, as far as the sample reaches. Equivalence asks *is it still the same machine?* — and answers with a theorem over all inputs. Timing analysis asks *how fast?* — and answers with a sum, 18.0 ns on the flagship. Gate-level simulation asks *does it still behave with real delays?* — and lets chapter 8's hazards testify. Even the bitstream has its arithmetic: $2^k$ configuration bits per LUT, streamed to the chip at station 7 — and the 16 bits of the 4-LUT are exactly 5.4's 16 ROM words for a 4-input truth table, now scattered across the fabric.",
  },
  {
    kind: 'table',
    caption: "Every mapping in the flow, and the verifier behind it",
    head: ["The mapping", "The verifier", "The verdict it returns"],
    rows: [
      ["the RTL's behaviour, before any mapping", "testbench and coverage", "pass or fail on the cycles driven, plus a reach percentage"],
      ["RTL → netlist of gates (stations 2–3)", "equivalence checking", "a theorem: identical functions on every input"],
      ["netlist → LUTs and flip-flops (station 3)", "equivalence checking, re-run", "the same theorem, against the fabric's primitives"],
      ["blocks → sites, wires → tracks (stations 4–5)", "static timing analysis", "the critical path priced — 18.0 ns on the flagship"],
      ["post-route netlist, delays included", "gate-level simulation", "the testbench again — now the glitches are visible"],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "The GATE lens: two numerical marks",
    text: "The exam's Digital Logic section names HDL basics, PLD architectures and the design flow — and two of this lesson's numbers come up as fast arithmetic. The LUT count: a full adder is two 3-input functions, so 2 LUTs a slice; the 32-bit ripple is 64 LUTs at carry depth 32; the 4-bit cousin is 8 LUTs at depth 4; and 5 controller states need $\\lceil \\log_2 5 \\rceil = 3$ flip-flops — 6.3's state-assignment question returning as an encoding-width question. The timing sum: $32 \\times 0.5 + 1.2 + 0.8 = 18.0$ ns. Drill both until they are reflexes — they are marks, not mysteries.",
  },
  {
    kind: 'para',
    text: "Where does the flow ship? Forward into computer organisation, where this logic becomes architecture: the 64-LUT adder is an ALU slice waiting for a datapath; the $n$-bit register bank — $n$ flip-flops and not one LUT — is a register file; the 3-flip-flop controller is a control unit. The architect is the customer of the flow: somebody hands over a mapped, verified, timed data path and says *make it compute*. And forward to chapter 10, which steps back over the whole staircase the book has climbed — gates, combinational blocks, sequential machines, memory, programmable fabric, and now the flow itself — and shows the whole book as one narrative with one moral: every layer of the tower is logic, mapped and verified.",
  },
  {
    kind: 'para',
    text: "So the chapter's arc closes: 9.1 wrote the code, 9.2 bought the fabric, 9.3 ran the flow. Every station was a mapping; behind every mapping stood a verifier. Write, map, check, prove, price — and check again. That is the modern craft of digital logic, and the tools, open or licensed, merely speed it up.",
  },
  {
    kind: 'terms',
    items: [
      { term: "Testbench", def: "a companion module, written in the full language, that generates the clock, drives the stimulus and checks the outputs of a design in simulation; the synthesiser never reads it." },
      { term: "Device under test", def: "the design module the testbench instantiates and verifies — here, the 3-bit up counter of 9.1." },
      { term: "Code coverage", def: "the fraction of a design's executable statements, branch outcomes and states that a test suite actually reached — a property of the tests, not of the design." },
      { term: "Equivalence checking", def: "a formal proof that two circuit descriptions compute identical functions over every input combination — a theorem, not a test." },
      { term: "Static timing analysis", def: "an arithmetic walk over every register-to-register path that prices the clock period without simulating a single cycle." },
      { term: "Gate-level simulation", def: "the testbench re-run against the post-route netlist with real delays — where the glitches the zero-delay RTL hid become visible." },
      { term: "Open tools", def: "the licence-free census — Yosys, nextpnr, Verilator and Icarus Verilog — that runs the same seven stations and five witnesses as any vendor flow." },
    ],
  },
  {
    kind: 'quiz',
    title: "Check yourself",
    items: [
      {
        q: "Our testbench freely uses a #5 delay, initial blocks and file output, yet never breaks the IEEE 1364.1 synthesis-subset contract. Why not?",
        options: [
          "The synthesiser silently ignores those constructs after printing a warning.",
          "The constructs are synthesised into delay elements on the clock line.",
          "The testbench is flattened into the design before synthesis reads it.",
          "The contract applies only to modules written for FPGAs, not for simulation.",
          "The testbench is read only by the simulator — the subset governs what the synthesiser must accept in the design, and the testbench is not part of the design.",
        ],
        answer: 4,
        explain: "The 1364.1 subset is a contract between the design module and the synthesiser; the testbench is a companion module whose only reader is the simulator — the first of the two readers from 9.1. Option 0 has it backwards: a conforming synthesiser must reject, not absorb, a delay. Option 1 confuses simulated time with hardware — delays do not become gates. Option 2 reverses the instantiation: the testbench instantiates the DUT, never the reverse. Option 3 invents a target distinction; the subset is about constructs, and it is the testbench's non-design status, not its target, that exempts it.",
      },
      {
        q: "The impatient five-edge run reports line coverage of 2 of 3 — the wrap arm never executed. In general, what does a 100% line-coverage figure certify?",
        options: [
          "Every executable statement in the RTL ran at least once during the tests — a fact about the tests, not about correctness.",
          "Every possible input combination of the design has been exercised.",
          "The mapped netlist computes the same function as the RTL.",
          "The design meets its timing budget on the critical path.",
          "Every state of the design was compared against a reference and matched.",
        ],
        answer: 0,
        explain: "Coverage is a reach metric: 100% line coverage means every statement executed at least once. Option 1 is exhaustive verification — the equivalence prover's territory, and no finite test run gets there. Option 2 is the equivalence checker's theorem, which coverage neither states nor implies. Option 3 belongs to static timing analysis, which is indifferent to which lines ran. Option 4 conflates state coverage — states visited — with checking: a run can visit all 8 states and still compare against a wrong reference.",
      },
      {
        q: "Technology mapping has just re-expressed the counter as LUTs and flip-flops, and formal equivalence checking returns PASS. What has been established?",
        options: [
          "The testbench vectors all pass on the mapped netlist in simulation.",
          "The netlist is guaranteed to run faster than the original RTL description.",
          "The two designs agree on every input the regression suite happens to drive.",
          "The netlist uses no more lookup tables than the RTL description implied.",
          "The netlist and the RTL compute identical next-state and output functions for every input and every state — a theorem over the complete table.",
        ],
        answer: 4,
        explain: "Equivalence checking is a proof, not a sample: it establishes function equality over all cases — all 16 transition rows of the counter, not merely the driven ones. Option 0 describes gate-level simulation, which re-runs vectors; the proof needs none. Option 1 is wrong twice: the RTL has no speed to compare against, and equivalence says nothing about timing — that is the timing walk's question. Option 2 is the most a testbench could claim — agreement on a sample — which is precisely what the theorem goes beyond. Option 3 confuses a proof with a cost report; the prover compares functions, not LUT counts, and a correct mapping is free to change them.",
      },
      {
        q: "On the pinned fabric prices — 1.2 ns clk-to-Q, 0.5 ns per carry stage, 0.8 ns setup — what ceiling does static timing analysis report for the 32-bit ripple flagship's clock period?",
        options: ["16.0 ns", "16.8 ns", "18.0 ns", "19.2 ns", "20.0 ns"],
        answer: 2,
        explain: "The walk prices the critical path: 32 carry stages × 0.5 ns = 16.0 ns, plus the launch term of 1.2 ns clk-to-Q, plus the capture term of 0.8 ns setup, giving 16.0 + 1.2 + 0.8 = 18.0 ns. Option 0 keeps only the stages and drops both register terms. Option 1 adds setup but forgets clk-to-Q. Option 3 charges clk-to-Q at both ends (16.0 + 1.2 + 1.2 + 0.8 = 19.2). Option 4 charges both register terms twice (16.0 + 1.2 + 1.2 + 0.8 + 0.8 = 20.0). Each wrong option is a real bookkeeping slip the exam loves to price.",
      },
      {
        q: "In the open-tool census, which tool owns placement and routing — stations 4 and 5 of the flow?",
        options: ["Verilator", "nextpnr", "Icarus Verilog", "Yosys", "None — placement needs a vendor licence."],
        answer: 1,
        explain: "nextpnr is the open place-and-route: it takes the mapped netlist, assigns each logic block a physical site, pours the wires through the switch boxes, walks the timing and writes the bitstream. Yosys (option 3) owns the earlier stations — elaboration, lint, synthesis and technology mapping. Verilator and Icarus Verilog (options 0 and 2) are the census's simulators — the first of the two readers — not mappers. Option 4 is exactly the claim the open-tool census refutes: the same seven stations run licence-free.",
      },
    ],
  },
  {
    kind: 'exercises',
    title: "Exercises",
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "The impatient run. Shorten the bench's free run from twelve edges to five. (a) List the states the counter visits. (b) Give the state coverage as a fraction of the 8 states. (c) Name the arm of the counter's if chain that never executes, and explain why.",
            solution: [
              "Take the orbit: reset leaves the counter in state 000, and every free edge adds 1 modulo 8.",
              "So five free edges walk through 001, 010, 011, 100 and 101 — six distinct states visited.",
              "Now the fraction: 6 of the 8 states is 75%; the states 110 and 111 stay dark.",
              "Check the arms: the reset arm ran during reset, the increment arm ran on all five edges — but the wrap arm, the one that fires when the count reaches 111, never ran, because the count never got there.",
              "Hence the tool reports: lines 2 of 3 (67%), branch outcomes 3 of 4 (75%), states 6 of 8 (75%) — the coverage panel of this section, printed by hand.",
            ],
            answer: "Visited 000 through 101 — six of eight states (75%); the wrap arm never executes.",
          },
          {
            q: "The small cousin priced. A 4-bit ripple-carry adder runs on the same fabric prices as the flagship: 1.2 ns clk-to-Q, 0.5 ns per carry stage, 0.8 ns setup. Give its LUT count, its carry depth and its clock-period ceiling.",
            solution: [
              "Take the slice census: one full-adder bit is two 3-input functions — sum and carry — so one slice costs 2 LUTs.",
              "So four bits cost $4 \\times 2 = 8$ LUTs, and the carry chain passes through 4 of them — a carry depth of 4.",
              "Now the budget: $4 \\times 0.5 + 1.2 + 0.8 = 2.0 + 2.0 = 4.0$ ns.",
              "Check the scaling against the flagship: the depth fell from 32 to 4 — one eighth — and the carry term from 16.0 ns to 2.0 ns, while the two register terms stayed put.",
              "Hence the cousin maps to 8 LUTs at carry depth 4, under a 4.0 ns ceiling.",
            ],
            answer: "8 LUTs, carry depth 4, clock-period ceiling 4.0 ns.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "The law behind the flagship. Let the ripple adder be $n$ bits wide on the same prices. (a) Give the LUT count and the carry depth as functions of $n$. (b) Give the clock-period ceiling as a function of $n$. (c) Verify all three at $n = 32$.",
            solution: [
              "Take the slice census again: every bit contributes two LUTs and one carry stage, whatever the width.",
              "So an $n$-bit ripple adder costs $2n$ LUTs at carry depth $n$.",
              "Now the budget: $n$ stages at 0.5 ns, plus 1.2 ns clk-to-Q, plus 0.8 ns setup — that is, $0.5n + 2.0$ ns.",
              "Check at $n = 32$: $2 \\times 32 = 64$ LUTs, depth 32, and $16.0 + 2.0 = 18.0$ ns — the flagship census exactly.",
              "Hence the law: $2n$ LUTs, depth $n$, ceiling $0.5n + 2.0$ ns.",
            ],
            answer: "LUT count $2n$, depth $n$, ceiling $(0.5n + 2.0)$ ns; at $n = 32$: 64 LUTs, depth 32, 18.0 ns.",
            figures: [
              {
                caption: "The law checked at $n = 32$: the budget ladder stacks the 1.2 ns clk-to-Q, the 16.0 ns carry chain (32 stages at 0.5 ns) and the 0.8 ns setup, summing to the 18.0 ns flagship ceiling the solution recomputes.",
                svg: dld93BudgetSvg(),
              },
            ],
          },
          {
            q: "The checker's expected vector. For our bench — reset across two active edges, then twelve free edges — (a) write the twelve values the checker must see on the free run; (b) name the edge that exercises the wrap and show the arithmetic the reference performs there; (c) say what changes if the run stops at five edges.",
            solution: [
              "Take the stimulus exactly as written: reset across two active edges, then twelve free edges at a 10 ns period.",
              "So the expected vector is $1, 2, 3, 4, 5, 6, 7$, then the wrap to $0$, then $1, 2, 3, 4$ — twelve values, one and a half orbits of the 8-state cycle.",
              "Now the wrap sits on the eighth free edge: after seven edges the count is $111_2$, and the increment computes $111_2 + 1 = 1000_2$ — three bits keep $000_2$, which is the reference's $(7 + 1) \\bmod 8 = 0$.",
              "Check the checker at that edge: it samples at the negedge, half a period clear, and compares the settled 0 against the reference's 0 — a match.",
              "Hence a run cut to five edges never reaches the wrap: the vector shortens to 1 through 5, the wrap direction stays untaken, and the coverage report opens exactly the gaps of the first exercise.",
            ],
            answer: "$1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4$; the wrap fires on the eighth free edge; a five-edge run never takes it.",
            figures: [
              {
                caption: "The testbench panel again: the eighth free edge is the wrap $111_2 \\to 000_2$, and the checker samples at each negedge, half a period clear of the active edges.",
                svg: dld93TestbenchSvg(),
              },
            ],
          },
          {
            q: "Proof versus sample. Our 3-bit counter has 8 states and one control input, rst. (a) How many transition rows define the machine the equivalence checker must verify? (b) Why does the checker close every row while no testbench can? (c) Which witness owns the frequency question instead?",
            solution: [
              "Take the machine's table: 8 states and 2 values of the control input give $8 \\times 2 = 16$ transition rows.",
              "So the equivalence checker proves 16 of 16 rows: for every state and every input value, the netlist's next state equals the RTL's.",
              "Now the contrast with sampling: our bench drove fourteen active edges — fourteen transitions witnessed, a sample of the table, not a certificate over it.",
              "Check the adder for scale: two 32-bit operands present $2^{64}$ input combinations, and no test run enumerates those — yet the prover closes the case, because it reasons about the functions as a whole, algebraically, not by trying cases.",
              "Hence 16 rows, closed by proof; the bench samples, the prover certifies — and the frequency question, which neither answers, belongs to static timing analysis.",
            ],
            answer: "16 rows; the proof reasons over functions, not samples; static timing analysis owns frequency.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "The capstone census. A small system on one clock: a 32-bit ripple-carry adder and a 5-state controller. (a) How many state flip-flops does the controller need? (b) How many LUTs does the adder cost? (c) What clock-period ceiling does static timing analysis report? (d) Assign each question — behave, same machine, how fast, glitch — to its witness.",
            solution: [
              "Take the two flagships: a controller with 5 states needs $\\lceil \\log_2 5 \\rceil = 3$ encoding flip-flops, leaving $8 - 5 = 3$ of the 8 codes unused — 6.3's state-assignment question returned as an encoding-width question.",
              "So the adder costs $32 \\times 2 = 64$ LUTs at carry depth 32.",
              "Now the budget: $32 \\times 0.5 + 1.2 + 0.8 = 18.0$ ns — the ceiling the ripple discipline buys on this fabric.",
              "Check the witnesses: the testbench, with coverage behind it, for behaviour; formal equivalence checking for sameness after mapping; static timing analysis for frequency; gate-level simulation for behaviour with real delays.",
              "Hence 3 flip-flops, 64 LUTs, an 18.0 ns ceiling — and four different witnesses behind the four questions.",
            ],
            answer: "3 flip-flops; 64 LUTs; 18.0 ns; testbench, equivalence checking, static timing analysis, gate-level simulation.",
          },
          {
            q: "The glitch the RTL hid. An RTL run shows the counter's next-value cloud settling cleanly; the gate-level run of the same bench shows a brief wrong pulse on an internal node just after an active edge. Name the chapter-8 phenomenon, explain why the RTL run hid it, and state the checker discipline that keeps it harmless.",
            solution: [
              "Take the phenomenon from 8.2: a static hazard — when one input change reaches a gate by two paths of different delay, the output pulses briefly before settling to its correct value.",
              "So the pulse just after the active edge is that hazard: the flip-flop outputs change together, but the mapped paths behind them settle at different times.",
              "Now the RTL run could not show it: the RTL model computes with zero delay, every path has the same length — zero — and intermediate states simply do not exist in it.",
              "Check the checker: it samples at the negedge, half a period from the active edge, so a pulse that dies within the first nanoseconds after the edge is never read as the state.",
              "Hence the pulse is the static hazard of 8.2, hidden by zero-delay RTL semantics, exposed by the gate-level re-run — and kept harmless by falling-edge sampling.",
            ],
            answer: "A static hazard (8.2); the zero-delay RTL model hides intermediate states; negedge sampling reads only settled values.",
          },
        ],
      },
    ],
  },
]
