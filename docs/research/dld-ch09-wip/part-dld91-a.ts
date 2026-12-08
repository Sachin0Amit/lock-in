import type { Block } from '../../../src/data/library/types'

// Seat 9.1 — 'Hardware Description Languages: the RTL idea'.
// Part a: SVG builders dld91RtlSvg() and dld91StylesSvg() (registry assignment)
// plus the FIRST third of the lesson (arc sections 1-2).

export function dld91RtlSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ys = [105, 145, 185, 225]
  const bitsA = ['a3', 'a2', 'a1', 'a0']
  const bitsB = ['b3', 'b2', 'b1', 'b0']
  const rows: string[] = []
  ys.forEach((y, i) => {
    const yy = y + 15
    rows.push(`<rect x="110" y="${y}" width="80" height="30" rx="4" fill="${ink}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`)
    rows.push(`<text x="150" y="${y + 19}" text-anchor="middle" font-family="${mono}" font-size="12" fill="${ink}" ${halo}>${bitsA[i]}</text>`)
    rows.push(`<rect x="490" y="${y}" width="80" height="30" rx="4" fill="${ink}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`)
    rows.push(`<text x="530" y="${y + 19}" text-anchor="middle" font-family="${mono}" font-size="12" fill="${ink}" ${halo}>${bitsB[i]}</text>`)
    rows.push(`<line x1="56" y1="${yy}" x2="86" y2="${yy}" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld91Arrow)"/>`)
    rows.push(`<text x="48" y="${yy + 4}" text-anchor="end" font-family="${mono}" font-size="12" fill="${ink}">d${3 - i}</text>`)
    rows.push(`<line x1="214" y1="${yy}" x2="238" y2="${yy}" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld91Arrow)"/>`)
    rows.push(`<line x1="442" y1="${yy}" x2="466" y2="${yy}" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld91Arrow)"/>`)
    rows.push(`<line x1="594" y1="${yy}" x2="644" y2="${yy}" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld91Arrow)"/>`)
    rows.push(`<text x="652" y="${yy + 4}" font-family="${mono}" font-size="12" fill="${ink}">b${3 - i}</text>`)
  })
  return `<svg viewBox="0 0 700 330" role="img" aria-label="The RTL picture: two register banks of inferred D flip-flops with a combinational cloud between them; inputs enter from the left, outputs leave to the right, and one clock rail drives both banks.">
<defs><marker id="dld91Arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${ink}"/></marker></defs>
<rect x="20" y="16" width="330" height="44" rx="8" fill="none" stroke="${muted}" stroke-dasharray="4 3" stroke-width="1"/>
<text x="34" y="32" font-family="${sans}" font-size="11" fill="${muted}">7.4's register-transfer notation, now code:</text>
<text x="34" y="50" font-family="${mono}" font-size="12" fill="${ink}"><tspan fill="${accent}">always @(posedge clk)</tspan>  B ← F(A)</text>
<rect x="90" y="70" width="120" height="190" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>
<text x="150" y="88" text-anchor="middle" font-family="${sans}" font-size="12" font-weight="600" fill="${ink}" ${halo}>Register bank A</text>
<text x="150" y="101" text-anchor="middle" font-family="${sans}" font-size="10" fill="${muted}" ${halo}>4 inferred D-FFs</text>
<rect x="470" y="70" width="120" height="190" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>
<text x="530" y="88" text-anchor="middle" font-family="${sans}" font-size="12" font-weight="600" fill="${ink}" ${halo}>Register bank B</text>
<text x="530" y="101" text-anchor="middle" font-family="${sans}" font-size="10" fill="${muted}" ${halo}>4 inferred D-FFs</text>
${rows.join('')}
<path d="M302 82 C330 64 368 68 388 86 C416 72 446 92 444 120 C462 140 456 176 434 190 C448 218 416 244 388 234 C362 252 312 252 288 236 C252 248 224 220 232 192 C212 172 216 128 240 114 C226 90 268 70 302 82 Z" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"/>
<text x="337" y="150" text-anchor="middle" font-family="${sans}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>combinational cloud</text>
<text x="337" y="168" text-anchor="middle" font-family="${sans}" font-size="11" fill="${muted}" ${halo}>the logic between the flops</text>
<text x="337" y="190" text-anchor="middle" font-family="${mono}" font-size="11" fill="${accent2}" ${halo}>assign · always @(*)</text>
<path d="M142 260 L158 260 L150 250 Z" fill="${warn}"/>
<path d="M522 260 L538 260 L530 250 Z" fill="${warn}"/>
<line x1="150" y1="260" x2="150" y2="298" stroke="${warn}" stroke-width="1.5"/>
<line x1="530" y1="260" x2="530" y2="298" stroke="${warn}" stroke-width="1.5"/>
<line x1="90" y1="298" x2="530" y2="298" stroke="${warn}" stroke-width="1.5"/>
<text x="60" y="302" font-family="${mono}" font-size="12" fill="${warn}">clk</text>
<text x="337" y="318" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">the clock — the discipline carrier of 8.1</text>
</svg>`
}

export function dld91StylesSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 880 300" role="img" aria-label="The 2-to-1 multiplexer described three ways: a structural netlist of named gates, a single continuous assign carrying the Boolean equation, and a behavioural always block stating the selection rule.">
<text x="440" y="24" text-anchor="middle" font-family="${sans}" font-size="13" font-weight="600" fill="${ink}">one device, three descriptions — the 2-to-1 mux of 5.2</text>
<rect x="20" y="44" width="262" height="214" rx="10" fill="none" stroke="${muted}" stroke-width="1"/>
<rect x="309" y="44" width="262" height="214" rx="10" fill="none" stroke="${muted}" stroke-width="1"/>
<rect x="598" y="44" width="262" height="214" rx="10" fill="none" stroke="${muted}" stroke-width="1"/>
<text x="151" y="66" text-anchor="middle" font-family="${sans}" font-size="13" font-weight="600" fill="${accent}">structural</text>
<text x="151" y="82" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">gates and instances — a netlist in code</text>
<text x="440" y="66" text-anchor="middle" font-family="${sans}" font-size="13" font-weight="600" fill="${accent}">dataflow</text>
<text x="440" y="82" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">one continuous assign — the equation itself</text>
<text x="729" y="66" text-anchor="middle" font-family="${sans}" font-size="13" font-weight="600" fill="${accent}">behavioural</text>
<text x="729" y="82" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">always + if/case — intent, not wiring</text>
<text x="44" y="113" text-anchor="end" font-family="${mono}" font-size="11" fill="${ink}">a</text>
<text x="44" y="159" text-anchor="end" font-family="${mono}" font-size="11" fill="${ink}">s</text>
<text x="44" y="169" text-anchor="end" font-family="${mono}" font-size="11" fill="${ink}">b</text>
<line x1="48" y1="109" x2="118" y2="109" stroke="${ink}" stroke-width="1.2"/>
<line x1="48" y1="155" x2="118" y2="155" stroke="${ink}" stroke-width="1.2"/>
<line x1="48" y1="165" x2="118" y2="165" stroke="${ink}" stroke-width="1.2"/>
<circle cx="66" cy="155" r="2.5" fill="${ink}"/>
<line x1="66" y1="155" x2="66" y2="131" stroke="${ink}" stroke-width="1.2"/>
<line x1="66" y1="131" x2="72" y2="131" stroke="${ink}" stroke-width="1.2"/>
<path d="M72 124 L84 131 L72 138 Z" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5"/>
<circle cx="87.5" cy="131" r="3.5" fill="none" stroke="${ink}" stroke-width="1.5"/>
<line x1="91" y1="131" x2="102" y2="131" stroke="${ink}" stroke-width="1.2"/>
<line x1="102" y1="131" x2="102" y2="119" stroke="${ink}" stroke-width="1.2"/>
<line x1="102" y1="119" x2="118" y2="119" stroke="${ink}" stroke-width="1.2"/>
<text x="92" y="146" font-family="${mono}" font-size="10" fill="${muted}">sn</text>
<path d="M118 100 h26 a14 14 0 0 1 0 28 h-26 z" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5"/>
<text x="138" y="96" text-anchor="middle" font-family="${sans}" font-size="10" fill="${muted}">g1</text>
<line x1="158" y1="114" x2="186" y2="114" stroke="${ink}" stroke-width="1.2"/>
<text x="166" y="108" font-family="${mono}" font-size="10" fill="${muted}">w1</text>
<path d="M118 146 h26 a14 14 0 0 1 0 28 h-26 z" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5"/>
<text x="138" y="142" text-anchor="middle" font-family="${sans}" font-size="10" fill="${muted}">g2</text>
<line x1="158" y1="160" x2="186" y2="160" stroke="${ink}" stroke-width="1.2"/>
<text x="166" y="154" font-family="${mono}" font-size="10" fill="${muted}">w2</text>
<line x1="186" y1="114" x2="186" y2="126" stroke="${ink}" stroke-width="1.2"/>
<line x1="186" y1="126" x2="207" y2="126" stroke="${ink}" stroke-width="1.2"/>
<line x1="186" y1="160" x2="186" y2="138" stroke="${ink}" stroke-width="1.2"/>
<line x1="186" y1="138" x2="207" y2="138" stroke="${ink}" stroke-width="1.2"/>
<path d="M206 118 q10 14 0 28 q22 0 34 -14 q-12 -14 -34 -14 z" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5"/>
<text x="223" y="114" text-anchor="middle" font-family="${sans}" font-size="10" fill="${muted}">g3</text>
<line x1="240" y1="132" x2="252" y2="132" stroke="${ink}" stroke-width="1.2"/>
<text x="258" y="136" font-family="${mono}" font-size="11" fill="${ink}">y</text>
<text x="34" y="202" font-family="${sans}" font-size="10.5" fill="${muted}">the same netlist, as code:</text>
<text x="34" y="218" font-family="${mono}" font-size="11" fill="${ink}"><tspan fill="${accent}">and</tspan> g1(w1, a, sn);</text>
<text x="34" y="232" font-family="${mono}" font-size="11" fill="${ink}"><tspan fill="${accent}">and</tspan> g2(w2, b, s);</text>
<text x="34" y="246" font-family="${mono}" font-size="11" fill="${ink}"><tspan fill="${accent}">or</tspan>  g3(y, w1, w2);</text>
<rect x="333" y="98" width="214" height="70" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>
<text x="440" y="124" text-anchor="middle" font-family="${sans}" font-size="14" font-weight="600" fill="${ink}" ${halo}>y = a·s′ + b·s</text>
<text x="440" y="149" text-anchor="middle" font-family="${mono}" font-size="11" fill="${ink}" ${halo}>assign y = (a &amp; ~s) | (b &amp; s);</text>
<text x="440" y="190" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">the Boolean equation of ch.2 and ch.4,</text>
<text x="440" y="206" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">written as one standing assign —</text>
<text x="440" y="222" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">s = 0 keeps a, s = 1 keeps b</text>
<text x="440" y="246" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">no gates are named — the tool draws them</text>
<rect x="622" y="96" width="214" height="104" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"/>
<text x="640" y="118" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">always</tspan> @(*) <tspan fill="${accent}">begin</tspan></text>
<text x="640" y="137" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  <tspan fill="${accent}">if</tspan> (s) y = b;</text>
<text x="640" y="156" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}>  <tspan fill="${accent}">else</tspan>   y = a;</text>
<text x="640" y="175" font-family="${mono}" font-size="11.5" fill="${ink}" ${halo}><tspan fill="${accent}">end</tspan></text>
<text x="729" y="210" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">the 6.2 habit — describe the case,</text>
<text x="729" y="226" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">let the tool build the circuit</text>
<text x="729" y="242" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">intent, not wiring</text>
<text x="440" y="284" text-anchor="middle" font-family="${sans}" font-size="11.5" fill="${muted}">all three describe the same hardware — the synthesiser may draw the same gates for each</text>
</svg>`
}

export const blocks91a: Block[] = [
  {
    kind: 'para',
    text: "Set the book of chapters 1 through 8 on the desk and look at what your own hands have built. You wired the gates of the 2.4 census into every shape ch.2 asked for, and you steered data through the 2-to-1 multiplexer of 5.2. You stored bits in the flip-flops of 6.1, made them count in 6.4, and marched bytes through the registers of 7.1; you drew the state diagrams of 6.2, priced paths with the timing budget of 7.5, and in 5.4 you even programmed logic directly, writing a PLA's AND-OR plane as a table of product terms. Every one of those machines fit on a page and in your head — and that was deliberate: you were learning the craft one machine at a time."
  },
  {
    kind: 'para',
    text: "Now ask the honest question, the one this chapter exists to answer. A modern chip does not hold four flip-flops or one 3-bit counter; it holds millions of gates, and nobody — not an engineer, not a drafting department — draws that many symbols one at a time. Even if the drawing could be finished, the document would be unreadable: a million-gate schematic cannot be checked, modified, or reused by any human reader. The schematic method that carried you from ch.1 to ch.8 collapses under its own weight exactly when the machines become interesting."
  },
  {
    kind: 'para',
    text: "The industry's answer is disarmingly textual. Describe the hardware in a hardware description language — an HDL — and let software do the drawing. You write, in code-like text, what the circuit is made of and what it must do; a simulator reads the text and executes it, so behaviour can be checked before anything exists; a synthesiser reads the same text and produces a gate-level netlist from it. Two families dominate the practice — Verilog and VHDL — and both are old enough to have grown standards, revisions, and a settled division of labour between the humans who specify and the tools that build."
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The standards census',
    text: "Both families are pinned by IEEE standards, and the numbers are worth memorising because examiners quote them. Verilog is the IEEE 1364 family; its 2005 revision is 1364-2005, and the RTL synthesis subset — the honest contract between what the code says and what a tool will build — is a standard of its own, IEEE 1364.1-2002. SystemVerilog, the verification-era extension of the family, is IEEE 1800. VHDL is IEEE 1076, born in 1987 and revised through 2008. Two families, four standards, one idea: hardware described as text."
  },
  {
    kind: 'table',
    caption: 'The two HDL families at a glance',
    head: ['Family', 'Standard', 'Flavour'],
    rows: [
      ['Verilog', 'IEEE 1364 — the 2005 revision is 1364-2005; the synthesis subset is IEEE 1364.1-2002', 'Terse and C-shaped; few keywords, casual types'],
      ['SystemVerilog', 'IEEE 1800', 'The Verilog family grown for verification — testbench vocabulary on top of RTL'],
      ['VHDL', 'IEEE 1076 — born 1987, revised through 2008', 'Verbose and strongly typed; the compiler refuses to guess']
    ]
  },
  {
    kind: 'para',
    text: "A word on flavour, because the two families feel different to type. Verilog is compact: begin and end stand in for braces, but the semicolons, the operators, and the general casualness come from C. VHDL has the opposite temperament — every port carries a declared type, every process declares what wakes it, and nothing is left to inference that could have been written out. Neither flavour changes the hardware: the same mux, the same register, the same counter can be said in either tongue. This lesson writes its flagship excerpts in Verilog and walks the VHDL twin alongside, because the ideas — registers, clouds, styles, readers — are identical, and the examinations may quote either family."
  },
  {
    kind: 'para',
    text: "The deeper shift is in what you are asked to write. In ch.2 you derived Boolean equations and simplified them by hand; in ch.4 you priced two-level forms against 4.2's cost law; in 6.4 you filled K-maps to extract a counter's next-state equations. In the HDL world those derivations change employer: you state the behaviour — on every clock edge, load this register, unless reset is high — and the synthesiser re-derives the equations, simplifies them, and maps them onto whatever the target fabric provides. The craft of ch.1 through ch.8 does not become obsolete; it becomes the tool's inner machinery — and your hard-won ability to read a circuit is exactly what lets you check what the machine produced."
  },
  {
    kind: 'para',
    text: "The lesson walks the idea in seven strides. The RTL idea itself comes first, and it will look familiar, because it is exactly the register-transfer notation of 7.4, now written as code. Then come the three description styles, each demonstrated on one small flagship device — the 2-to-1 multiplexer of 5.2. Then two machines you have already built by hand, the register of 7.1 and the counter of 6.4, rebuilt as code so you can watch the tool infer precisely what you once drew. Finally the two readers of every HDL text — the simulator and the synthesiser — and the honest contract, IEEE 1364.1-2002, drawn between them."
  },
  {
    kind: 'terms',
    items: [
      { term: 'Hardware description language', def: 'A text language for describing the structure and the behaviour of digital hardware, written to be read by simulation and synthesis tools rather than executed as a program on a processor.' },
      { term: 'Register-transfer level', def: 'The abstraction that sees a synchronous circuit as register banks — the state — with combinational clouds computing between them; the level at which modern digital design is written.' },
      { term: 'Verilog', def: 'The IEEE 1364 family of hardware description languages; its 2005 revision is 1364-2005, and IEEE 1364.1-2002 defines the RTL synthesis subset.' },
      { term: 'VHDL', def: 'The IEEE 1076 hardware description language, born in 1987 and revised through 2008; the strongly typed, verbose member of the pair.' },
      { term: 'SystemVerilog', def: 'The IEEE 1800 extension of the Verilog family, carrying the verification vocabulary on top of RTL.' },
      { term: 'Testbench', def: 'The simulation-only harness that instantiates a design, manufactures its clock, drives its inputs, and checks its outputs; it is never intended to become hardware.' }
    ]
  },
  {
    kind: 'heading',
    text: 'The RTL idea: registers and the clouds between them'
  },
  {
    kind: 'para',
    text: "Here is the whole idea in one sentence, and everything else in this lesson is a consequence of it: a synchronous digital circuit is registers — the state — plus the combinational clouds between them. You have met this decomposition before. In 7.4 you described machines as register transfers, writing B ← F(A) to mean: at the guarded clock edge, register bank B captures the value that the logic F computes from bank A. That notation was already an abstraction — it refused to say what F was made of — and it is exactly the abstraction the HDL world adopted and named: the register-transfer level, RTL. An RTL description names the banks, states the transfers, and leaves the interiors of the clouds to the tools."
  },
  {
    kind: 'equation',
    latex: 'B \\leftarrow F(A)',
    note: "7.4's register transfer, whole: at every clock edge, bank B captures the cloud's output F(A). The RTL idea is this line, written as code."
  },
  {
    kind: 'para',
    text: "In code the translation is nearly word for word, and Verilog's spelling is worth memorising. A register bank becomes one always @(posedge clk) block — read it aloud as whenever clk rises, do the following — and the block's body states the transfer. A cloud becomes either a continuous assign or a combinational always @(*) block, so called because it re-evaluates whenever any input it reads changes. One piece of 7.4 notation, two code shapes: posedge blocks for the registers, assigns and @(*) blocks for the clouds. And notice what you never write: the word flip-flop. The tool sees the pattern — a signal assigned only inside a posedge block — and infers 6.1's D flip-flops for you. In RTL the register is inferred, never instantiated."
  },
  {
    kind: 'para',
    text: "A note on vocabulary, because it trips everyone exactly once. A netlist names structure: this gate, that wire, this instance — a picture of the finished machine, typed out. An RTL description names behaviour: this bank, that transfer, this cloud — a promise about what the machine does at each edge. The synthesiser's entire job is to cross from the second language to the first, and 9.3 will walk that crossing station by station. When an examination hands you code and asks netlist or RTL, the tell is the clock: netlists have no posedge blocks, and RTL lives on them."
  },
  {
    kind: 'figure',
    caption: "The RTL picture: input data d3..d0 enters register bank A on the left, the combinational cloud computes F between the banks, and register bank B captures the result on the right; one clock rail drives both banks through the wedge 6.1 drew on every flip-flop, and the dashed corner carries 7.4's register-transfer notation — B ← F(A) at every posedge — now written as code.",
    svg: dld91RtlSvg()
  },
  {
    kind: 'para',
    text: "Read the picture from left to right. The input data d3..d0 enters register bank A; the cloud computes F from the bank's contents; bank B captures the cloud's output at the next edge; the results leave on the right as b3..b0. One clock rail serves both banks — note the wedge where it enters each box, the same wedge 6.1 drew on the control input of every flip-flop — and the dashed corner carries the entire story in one line: 7.4's transfer, now code. Substitute F = add one and bank A = the count register, and the picture becomes 6.4's counter; substitute F = the reset-selected data and it becomes this lesson's register flagship."
  },
  {
    kind: 'derivation',
    title: "From 7.4's transfer to a posedge block",
    statement: "Every register transfer 7.4 ever wrote — B ← F(A), guarded by the clock — converts to RTL code by a fixed ritual, and the ritual is worth running once by hand.",
    steps: [
      { label: 'Name the transfer', formula: 'B \\leftarrow F(A)', explanation: "Decide what the edge does: bank B takes the value the cloud F computes from bank A. Nothing is said about gates — 7.4's notation already refused that detail, and RTL keeps the refusal." },
      { label: 'Guard it with the clock edge', formula: 'clk: 0 \\to 1 \\;\\Rightarrow\\; B \\leftarrow F(A)', explanation: "The transfer fires only at a rising edge of clk — precisely the guard that 7.4's control functions supplied, now carried by the clock signal itself." },
      { label: 'Write the bank as a posedge block', explanation: "One always @(posedge clk) block per bank, its body assigning B from the cloud's output with the nonblocking assignment. The cloud F is written separately — an assign or an @(*) block — and never inside the clock guard." },
      { label: 'Count what the tool infers', formula: '\\text{flops} = \\text{width of } B', explanation: "Every posedge block infers flip-flops, one per bit of the signal it assigns: a 4-bit bank is 4 D flip-flops, a 3-bit counter is 3. This count is the examiner's favourite question." }
    ],
    result: "One bank, one posedge block: $b \\le F(a)$ at every rising edge of clk, with F living in its own cloud — 7.4's transfer, now text the tools can read."
  },
  {
    kind: 'para',
    text: "Notice what the picture insists upon: the clock. In 8.1 you saw what happens to a machine that abandons the discipline — ripple counters whose stages fire one after another, the asynchronous zoo where behaviour depends on gate delays instead of on a ruling edge. The RTL world takes the opposite default: an always @(posedge clk) block is meaningless without a clock, every register in a description is edge-triggered unless you fight the language, and clouds are given zero delay in simulation. The synchronous discipline you priced in 7.5 — one clock, one setup-and-hold budget per path — is not an option you select here; it is the water the language swims in."
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Every posedge block is a bank of flip-flops',
    text: "Read RTL by counting, not by parsing. One always @(posedge clk) block that assigns a k-bit signal infers exactly k D flip-flops — 6.1's devices, produced by pattern rather than by name. This lesson's register flagship infers 4; the counter flagship infers 3. No posedge block, no flops: assigns and @(*) blocks are clouds, and clouds remember nothing. Twenty seconds of counting turns any examination excerpt into a flop census."
  },
  {
    kind: 'list',
    items: [
      'A signal assigned only inside an always @(posedge clk) block is a register; the bank\u2019s flop count is the signal\u2019s width in bits.',
      'Continuous assigns and always @(*) blocks build the combinational clouds between the banks; they hold no state and need no clock.',
      'Nonblocking assignments (<=) sequence the registers; blocking assignments (=) and continuous assigns serve the clouds — and mixing the two inside one posedge block is a classic design bug.',
      'The clock reaches every bank by name: the synchronous discipline of 8.1 is the language\u2019s default, not an afterthought.'
    ]
  },
  {
    kind: 'para',
    text: "Why does this one abstraction carry million-gate designs? Because it splits the labour cleanly. The cloud's interior — the one place where minimisation, technology, and the hazards of 8.2 live — is handed to the synthesiser, which 9.3 will follow through a seven-station flow from your text down to the configuration bitstream. Your code states the transfers; the tool sweats the gates. But before the tools can be trusted with anything, you must be able to say a circuit in more than one register of speech — and an HDL, generously, offers exactly three."
  }
]
