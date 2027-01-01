import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 9 "Programmable and Modern Logic"
 * (whole-chapter 4-of-4: CS RUN 32, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the swarm: twelve part files across two waves, all
 * green). The pins engine ALL GREEN first (scripts/pins_dld9.py ->
 * pins-dld9.txt): the LUT law (2-LUT: 4 bits, 4-LUT: 16 bits, 6-LUT: 64
 * bits) with the mux-tree readout census (15/63 muxes) and the function
 * census (2^(2^k): 65,536 functions of 4 variables), the fracturable pair,
 * the small-PLA flagship (F1 = A·B + A'C, F2 = A' + B'C — 4 distinct PTs,
 * the 3-in x 5-PT x 2-out census) beside the banked 82S100 16 x 48 x 8,
 * the standards census (Verilog 1364-2005 + the 1364.1-2002 synthesis
 * subset, SystemVerilog 1800, VHDL 1076), the register and counter
 * flagships (4 D-FFs; D0 = Q0', D1 = Q1 XOR Q0, D2 = Q2 XOR (Q1·Q0)), the
 * 7-station synthesis flow, the 2-LUT full-adder slice, the 64-LUT
 * depth-32 ripple flagship, the 5-state/3-FF encoding, the 18.0 ns timing
 * budget and the verification census (testbench, coverage, equivalence,
 * STA, gate-level). Chapter 9 COMPLETE: 9.1, 9.2, 9.3, 9.R = 49 lessons
 * in the book. Chapter 10 "The Synthesis and the Doorstep" is next per
 * the CS pointer.
 *
 * PROVENANCE: ground = cs-dld-proglogic-census (the programmable-logic /
 * HDL / synthesis-flow web census — the LUT law, the standards roster, the
 * 7-station flow, the open-tool roster; URLs logged in SOURCE_LOG.md) and
 * cs-dld-mano-ch5 (Mano, Digital Logic and Computer Design, the banked
 * ch.5 extract: the PLA program-table discipline and the 82S100 array).
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_dld9.py and
 * closed per-lesson by the Z census (verify-cs-dld-ch09.ts).
 */
// ==================== seat 91 — part-dld91-a.ts ====================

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
    text: "Look back at what your own hands have built. Set the machines of chapters 1 through 8 on the desk, like little toys you made yourself. You wired the gates of the 2.4 census into every shape ch.2 asked for. You steered data through the 2-to-1 **multiplexer** of 5.2 — a tiny gate that lets one select bit choose between two roads. You stored bits in the **flip-flops** of 6.1 — tiny one-bit memory seats. You made them count in 6.4, and marched whole bytes through the registers of 7.1. You drew the state diagrams of 6.2. You priced paths with the timing budget of 7.5. And in 5.4 you even programmed logic directly, writing a PLA's AND-OR plane as a table of product terms. Every one of those machines fit on a page, and in your head. That was deliberate. You were learning the craft one little machine at a time."
  },
  {
    kind: 'para',
    text: "Now ask the honest question. It is the question this whole chapter exists to answer. A modern chip does not hold four flip-flops, or one little 3-bit counter. It holds millions of gates. Could you draw millions of gates, one symbol at a time? Nobody could — not one engineer, not a whole drafting department. And suppose the drawing did get finished. It would be unreadable: a million-gate schematic cannot be checked, modified, or reused by any human reader. So the schematic method that carried you from ch.1 to ch.8 collapses under its own weight — exactly when the machines become interesting."
  },
  {
    kind: 'para',
    text: "So the industry did something surprising. It stopped drawing, and it wrote. You describe the hardware in a **hardware description language** — an HDL. The name is long, so people just say HDL. It is like a recipe, but for gates: text that says what a circuit is made of and what it must do. Then two helpful readers look at your text. A **simulator** runs it, so behaviour can be checked before anything exists. A **synthesiser** reads the same text and produces a gate-level netlist from it. Two families dominate the practice — Verilog and VHDL. Both are old enough to have grown standards and revisions, and a settled division of labour: the humans who specify, and the tools that build."
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The standards census',
    text: "Both families are pinned down by IEEE standards, and the numbers are worth memorising, because examiners quote them. Verilog is the IEEE 1364 family. Its 2005 revision is 1364-2005. The RTL synthesis subset — the honest contract between what the code says and what a tool will build — is a standard of its own: IEEE 1364.1-2002. SystemVerilog, the verification-era extension of the family, is IEEE 1800. VHDL is IEEE 1076. It was born in 1987 and revised through 2008. Two families, four standards, one idea. Hardware described as text."
  },
  {
    kind: 'table',
    caption: 'The two HDL families at a glance',
    head: ['Family', 'Standard', 'Flavour'],
    rows: [
      ['Verilog', 'IEEE 1364 — the 2005 revision is 1364-2005; the synthesis subset is IEEE 1364.1-2002', 'Short and C-shaped; few keywords, casual types'],
      ['SystemVerilog', 'IEEE 1800', 'The Verilog family grown for verification — testbench vocabulary on top of RTL'],
      ['VHDL', 'IEEE 1076 — born 1987, revised through 2008', 'Long-winded and strongly typed; the compiler refuses to guess']
    ]
  },
  {
    kind: 'para',
    text: "One word on flavour, because the two families feel different when you type them. Verilog is the compact one. It writes begin and end where other languages put braces. But the semicolons, the operators, and the general casualness come from C — it feels friendly and loose. VHDL has the opposite temperament. Every port must carry a declared type. Every process must say what wakes it up. Nothing is left for the tool to guess if it could have been written out. Neither flavour changes the hardware. The same mux, the same register, the same counter can be said in either tongue — one story, two languages. This lesson writes its flagship excerpts in Verilog and walks the VHDL twin alongside. The ideas — registers, clouds, styles, readers — are identical. And the examinations may quote either family."
  },
  {
    kind: 'para',
    text: "Here is the deeper shift: a change in what you are asked to write. In ch.2 you derived Boolean equations and simplified them by hand. In ch.4 you priced two-level forms against 4.2's cost law. In 6.4 you filled K-maps to pull out a counter's next-state equations. In the HDL world, those jobs change employer. You just state the behaviour: on every clock edge, load this register, unless reset is high. The synthesiser re-derives the equations for you. It simplifies them. It maps them onto whatever the target fabric provides. Does the craft of ch.1 through ch.8 become obsolete? No — it becomes the tool's inner machinery. And your hard-won ability to read a circuit is exactly what lets you check what the machine produced."
  },
  {
    kind: 'para',
    text: "The lesson walks the idea in seven strides. First comes the RTL idea itself. It will look familiar, because it is exactly the register-transfer notation of 7.4, now written as code. Then come the three description styles. Each one gets a small flagship device to show off on — the 2-to-1 multiplexer of 5.2. Then come two machines you have already built by hand: the register of 7.1 and the counter of 6.4. We rebuild them as code, so you can watch the tool infer precisely what you once drew. Last come the two readers of every HDL text — the simulator and the synthesiser — and the honest contract drawn between them: IEEE 1364.1-2002."
  },
  {
    kind: 'terms',
    items: [
      { term: 'Hardware description language', def: 'A text language for describing the structure and the behaviour of digital hardware. It is written to be read by simulation and synthesis tools, not run as a program on a processor.' },
      { term: 'Register-transfer level', def: 'The abstraction that sees a synchronous circuit as register banks — the state — with combinational clouds computing between them. It is the level at which modern digital design is written.' },
      { term: 'Verilog', def: 'The IEEE 1364 family of hardware description languages. Its 2005 revision is 1364-2005, and IEEE 1364.1-2002 defines the RTL synthesis subset.' },
      { term: 'VHDL', def: 'The IEEE 1076 hardware description language, born in 1987 and revised through 2008. It is the long-winded, strongly typed member of the pair.' },
      { term: 'SystemVerilog', def: 'The IEEE 1800 extension of the Verilog family. It carries the verification vocabulary on top of RTL.' },
      { term: 'Testbench', def: 'The simulation-only harness that instantiates a design, manufactures its clock, drives its inputs, and checks its outputs. It is never meant to become hardware.' }
    ]
  },
  {
    kind: 'heading',
    text: 'The RTL idea: registers and the clouds between them'
  },
  {
    kind: 'para',
    text: "Here is the whole idea in one sentence. Everything else in this lesson is a consequence of it. A synchronous digital circuit is registers — the state — plus the **combinational clouds** between them. Picture little boxes that hold numbers between tick and tock: those are the registers. Picture the busy workers between the boxes, computing the next number: those are the clouds. You have met this decomposition before. In 7.4 you described machines as register transfers, writing B ← F(A) to mean: at the guarded clock edge, register bank B captures the value that the logic F computes from bank A. That notation was already an abstraction — it refused to say what F was made of. And it is exactly the abstraction the HDL world adopted and named: the **register-transfer level**, RTL. An RTL description names the banks, states the transfers, and leaves the insides of the clouds to the tools."
  },
  {
    kind: 'equation',
    latex: 'B \\leftarrow F(A)',
    note: "7.4's register transfer, whole: at every clock edge, bank B captures the cloud's output F(A). The RTL idea is this very line, written as code."
  },
  {
    kind: 'para',
    text: "In code the translation is nearly word for word, and Verilog's spelling is worth memorising. A register bank becomes one always @(posedge clk) block. Read it aloud as: whenever clk rises, do the following. The block's body states the transfer. A cloud becomes either a continuous assign or a combinational always @(*) block. It is called combinational because it re-evaluates whenever any input it reads changes. One piece of 7.4 notation, two code shapes: posedge blocks for the registers, assigns and @(*) blocks for the clouds. And notice what you never write: the word flip-flop. The tool sees the pattern — a signal assigned only inside a posedge block — and infers 6.1's D flip-flops for you. In RTL the register is inferred, never instantiated."
  },
  {
    kind: 'para',
    text: "A note on vocabulary, because it trips everyone exactly once. A **netlist** names structure: this gate, that wire, this instance — a picture of the finished machine, typed out. An RTL description names behaviour: this bank, that transfer, this cloud — a promise about what the machine does at each edge. The synthesiser's whole job is to cross from the second language to the first. Lesson 9.3 will walk that crossing, station by station. When an examination hands you code and asks netlist or RTL, here is the tell: look for the clock. Netlists have no posedge blocks. RTL lives on them."
  },
  {
    kind: 'figure',
    caption: "The RTL picture: input data d3..d0 enters register bank A on the left; the combinational cloud computes F between the banks; register bank B captures the result on the right. One clock rail drives both banks, entering through the wedge 6.1 drew on every flip-flop. The dashed corner carries 7.4's register-transfer notation — B ← F(A) at every posedge — now written as code.",
    svg: dld91RtlSvg()
  },
  {
    kind: 'para',
    text: "Read the picture from left to right, like a sentence. The input data d3..d0 enters register bank A. The cloud computes F from the bank's contents. Bank B captures the cloud's output at the next edge. The results leave on the right as b3..b0. One clock rail serves both banks. Note the wedge where it enters each box — the same wedge 6.1 drew on the control input of every flip-flop. And the dashed corner carries the entire story in one line: 7.4's transfer, now code. Want a game? Substitute F = add one and bank A = the count register, and the picture becomes 6.4's counter. Substitute F = the reset-selected data, and it becomes this lesson's register flagship."
  },
  {
    kind: 'derivation',
    title: "From 7.4's transfer to a posedge block",
    statement: "Every register transfer 7.4 ever wrote — B ← F(A), guarded by the clock — converts to RTL code by a fixed ritual. The ritual is worth running once by hand, slowly.",
    steps: [
      { label: 'Name the transfer', formula: 'B \\leftarrow F(A)', explanation: "Decide what the edge does: bank B takes the value the cloud F computes from bank A. Nothing is said about gates. 7.4's notation already refused that detail, and RTL keeps the refusal." },
      { label: 'Guard it with the clock edge', formula: 'clk: 0 \\to 1 \\;\\Rightarrow\\; B \\leftarrow F(A)', explanation: "The transfer fires only at a rising edge of clk. That is precisely the guard 7.4's control functions supplied — now carried by the clock signal itself." },
      { label: 'Write the bank as a posedge block', explanation: "One always @(posedge clk) block per bank. Its body assigns B from the cloud's output, using the nonblocking assignment. The cloud F is written separately — an assign or an @(*) block — and never inside the clock guard." },
      { label: 'Count what the tool infers', formula: '\\text{flops} = \\text{width of } B', explanation: "Every posedge block infers flip-flops, one per bit of the signal it assigns. A 4-bit bank is 4 D flip-flops; a 3-bit counter is 3. This count is the examiner's favourite question." }
    ],
    result: "One bank, one posedge block: $b \\le F(a)$ at every rising edge of clk, with F living in its own cloud. 7.4's transfer, now text the tools can read."
  },
  {
    kind: 'para',
    text: "Now notice what the picture insists upon: the clock. In 8.1 you saw what happens to a machine that drops the discipline. Ripple counters whose stages fire one after another, like dominoes. The asynchronous zoo, where behaviour depends on gate delays instead of on a ruling edge. The RTL world takes the opposite default. An always @(posedge clk) block is meaningless without a clock. Every register in a description is edge-triggered unless you fight the language. Clouds are given zero delay in simulation. The synchronous discipline you priced in 7.5 — one clock, one setup-and-hold budget per path — is not an option you select here. It is the water the language swims in."
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Every posedge block is a bank of flip-flops',
    text: "Read RTL by counting, not by parsing. One always @(posedge clk) block that assigns a k-bit signal infers exactly k D flip-flops — 6.1's devices, produced by pattern rather than by name. This lesson's register flagship infers 4. The counter flagship infers 3. No posedge block, no flops: assigns and @(*) blocks are clouds, and clouds remember nothing. Twenty seconds of counting turns any examination excerpt into a flop census. Count first, understand second — that is the whole trick."
  },
  {
    kind: 'list',
    items: [
      'A signal assigned only inside an always @(posedge clk) block is a register. The bank\u2019s flop count is the signal\u2019s width in bits.',
      'Continuous assigns and always @(*) blocks build the combinational clouds between the banks. They hold no state and need no clock.',
      'Nonblocking assignments (<=) sequence the registers. Blocking assignments (=) and continuous assigns serve the clouds. Mixing the two inside one posedge block is a classic design bug.',
      'The clock reaches every bank by name. The synchronous discipline of 8.1 is the language\u2019s default, not an afterthought.'
    ]
  },
  {
    kind: 'para',
    text: "Why does this one abstraction carry million-gate designs? Because it splits the labour cleanly. The cloud's interior — the one place where minimisation, technology, and the hazards of 8.2 live — is handed to the synthesiser. Lesson 9.3 will follow it through a seven-station flow, from your text down to the configuration bitstream. Your code states the transfers. The tool sweats the gates. But before the tools can be trusted with anything, you must be able to say a circuit in more than one register of speech. How many registers does an HDL offer? Generously, exactly three."
  }
]

// ==================== seat 91 — part-dld91-b.ts ====================

// Seat 9.1 — 'Hardware Description Languages: the RTL idea'.
// Part b: SVG builders dld91RegisterSvg() and dld91CounterOrbitSvg() (registry
// assignment; both are called as SOLUTION figures from part c) plus the MIDDLE
// third of the lesson (arc sections 3-5).

export function dld91RegisterSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const danger = '#dc2626'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"'
  const edges = [140, 220, 300, 380, 460, 540, 620, 700]
  const edgeLines = edges
    .map((x, i) => `<line x1="${x}" y1="36" x2="${x}" y2="372" stroke="${i === 2 ? danger : muted}" stroke-width="1" stroke-dasharray="3 4" opacity="${i === 2 ? 0.85 : 0.55}"/>`)
    .join('')
  const edgeLabels = edges
    .map((x, i) => `<text x="${x}" y="30" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${i === 2 ? danger : muted}">E${i + 1}</text>`)
    .join('')
  const bus: Array<[number, number, string]> = [
    [100, 160, '1011'], [160, 240, '0110'], [240, 320, '1101'], [320, 400, '1010'],
    [400, 480, '0011'], [480, 560, '1110'], [560, 640, '0101'], [640, 720, '1000'], [720, 770, '0111']
  ]
  const busRows = bus
    .map(([x1, x2, v]) => `<path d="M${x1} 156 L${x1 + 5} 149 L${x2 - 5} 149 L${x2} 156 L${x2 - 5} 163 L${x1 + 5} 163 Z" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.5"/><text x="${(x1 + x2) / 2}" y="160" text-anchor="middle" font-family="${mono}" font-size="10" fill="${ink}" ${halo}>${v}</text>`)
    .join('')
  const qBits: Array<{ name: string; hi: number; lo: number; vals: number[] }> = [
    { name: 'Q3', hi: 192, lo: 212, vals: [0, 1, 0, 0, 1, 0, 1, 0, 1] },
    { name: 'Q2', hi: 240, lo: 260, vals: [0, 0, 1, 0, 0, 0, 1, 1, 0] },
    { name: 'Q1', hi: 288, lo: 308, vals: [0, 1, 1, 0, 1, 1, 1, 0, 0] },
    { name: 'Q0', hi: 336, lo: 356, vals: [0, 1, 0, 0, 0, 1, 0, 1, 0] }
  ]
  const ix = [100, 140, 220, 300, 380, 460, 540, 620, 700, 770]
  const qRows = qBits
    .map((b) => {
      let d = `M${ix[0]} ${b.vals[0] ? b.hi : b.lo}`
      for (let k = 1; k < ix.length; k++) {
        d += ` H${ix[k]}`
        if (b.vals[k] !== b.vals[k - 1]) d += ` V${b.vals[k] ? b.hi : b.lo}`
      }
      return `<path d="${d}" fill="none" stroke="${accent}" stroke-width="2"/>`
    })
    .join('')
  const rowLabels: Array<[string, number]> = [['clk', 64], ['rst', 112], ['D[3:0]', 160], ['Q3', 208], ['Q2', 256], ['Q1', 304], ['Q0', 352]]
  const labels = rowLabels
    .map(([n, y]) => `<text x="88" y="${y}" text-anchor="end" font-family="${mono}" font-size="12" fill="${ink}">${n}</text>`)
    .join('')
  return `<svg viewBox="0 0 800 400" role="img" aria-label="Timing strip of the 4-bit register with synchronous reset: the clock, the reset pulse, the D bus, and the Q3 to Q0 traces across eight rising edges.">
${edgeLines}
${edgeLabels}
<path d="M100 72 H140 V48 H180 V72 H220 V48 H260 V72 H300 V48 H340 V72 H380 V48 H420 V72 H460 V48 H500 V72 H540 V48 H580 V72 H620 V48 H660 V72 H700 V48 H740 V72 H770" fill="none" stroke="${warn}" stroke-width="2"/>
<path d="M100 120 H250 V96 H330 V120 H770" fill="none" stroke="${danger}" stroke-width="2"/>
${busRows}
${qRows}
${labels}
<text x="300" y="388" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${danger}">E3: rst = 1 inside the edge → Q ← 0000 (the D = 1101 present is ignored)</text>
</svg>`
}

export function dld91CounterOrbitSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const danger = '#dc2626'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const cx = 250
  const cy = 225
  const R = 130
  const states = ['000', '001', '010', '011', '100', '101', '110', '111']
  const tags = ['Q0', 'Q0 Q1', 'Q0', 'Q0 Q1 Q2', 'Q0', 'Q0 Q1', 'Q0', 'Q0 Q1 Q2']
  const pos = (deg: number, rad: number): [number, number] => {
    const t = (deg * Math.PI) / 180
    return [cx + rad * Math.sin(t), cy - rad * Math.cos(t)]
  }
  const fmt = (n: number): string => n.toFixed(1)
  const arcs: string[] = []
  const nodes: string[] = []
  const edgeTags: string[] = []
  states.forEach((s, k) => {
    const hot = s === '011' || s === '111'
    const col = hot ? danger : ink
    const [x1, y1] = pos(45 * k + 14, R)
    const [x2, y2] = pos(45 * (k + 1) - 14, R)
    arcs.push(`<path d="M${fmt(x1)} ${fmt(y1)} A${R} ${R} 0 0 1 ${fmt(x2)} ${fmt(y2)}" fill="none" stroke="${col}" stroke-width="${hot ? 2 : 1.5}" marker-end="url(#${hot ? 'dld91OrbHot' : 'dld91OrbArrow'})"/>`)
    const [lx, ly] = pos(45 * k + 22.5, 170)
    edgeTags.push(`<text x="${fmt(lx)}" y="${fmt(ly)}" text-anchor="middle" font-family="${sans}" font-size="10.5" font-weight="600" fill="${hot ? danger : muted}">${tags[k]}</text>`)
    const [nx, ny] = pos(45 * k, R)
    nodes.push(`<circle cx="${fmt(nx)}" cy="${fmt(ny)}" r="24" fill="${accent}" fill-opacity="0.12" stroke="${ink}" stroke-width="1.5"/>`)
    nodes.push(`<text x="${fmt(nx)}" y="${fmt(ny + 5)}" text-anchor="middle" font-family="${mono}" font-size="13.5" fill="${ink}" ${halo}>${s}</text>`)
  })
  return `<svg viewBox="0 0 800 400" role="img" aria-label="The eight states of the 3-bit up counter arranged in a ring, one clock edge per arrow, with the flipping bits tagged on each edge and the next-state equations at the side.">
<defs>
<marker id="dld91OrbArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${ink}"/></marker>
<marker id="dld91OrbHot" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${danger}"/></marker>
</defs>
${arcs.join('')}
${nodes.join('')}
${edgeTags.join('')}
<text x="250" y="30" text-anchor="middle" font-family="${sans}" font-size="13" font-weight="600" fill="${ink}">the 3-bit up counter of 6.4 — one orbit, eight states</text>
<text x="250" y="219" text-anchor="middle" font-family="${sans}" font-size="11" fill="${muted}">each arrow:</text>
<text x="250" y="235" text-anchor="middle" font-family="${sans}" font-size="11" fill="${muted}">one posedge clk</text>
<rect x="470" y="110" width="300" height="190" rx="10" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.5"/>
<text x="620" y="136" text-anchor="middle" font-family="${sans}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>what the tool infers</text>
<text x="500" y="170" font-family="${mono}" font-size="12.5" fill="${ink}" ${halo}>D2 = Q2 ⊕ (Q1·Q0)</text>
<text x="500" y="194" font-family="${mono}" font-size="12.5" fill="${ink}" ${halo}>D1 = Q1 ⊕ Q0</text>
<text x="500" y="218" font-family="${mono}" font-size="12.5" fill="${ink}" ${halo}>D0 = Q0′</text>
<text x="620" y="248" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}" ${halo}>the same next-state equations</text>
<text x="620" y="264" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}" ${halo}>the K-maps of 6.4 produced —</text>
<text x="620" y="280" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}" ${halo}>inferred from four lines of code</text>
</svg>`
}

export const blocks91b: Block[] = [
  {
    kind: 'heading',
    text: 'Three styles, one device'
  },
  {
    kind: 'para',
    text: "An HDL lets you describe one circuit at three depths, and the census has stable names for them. **Structural** code names instances: gates and modules wired together. It is the 2.5-style block diagram, typed out as text. **Dataflow** code writes equations: the Boolean algebra of ch.2 and ch.4, expressed as continuous assigns. **Behavioural** code states rules: always blocks and processes whose if and case sentences say what must happen, never how to wire it — the spirit 6.2 used for state diagrams. The three styles are not three languages. They are three registers of speech. And working designers mix them freely inside a single module."
  },
  {
    kind: 'table',
    caption: 'The three description styles',
    head: ['Style', 'What you write', 'What it says', 'Where you met it'],
    rows: [
      ['Structural', 'Gate and module instances with named wires', 'A netlist in code — the wiring itself', "2.5's pictures, as text"],
      ['Dataflow', 'Continuous assigns', 'Boolean equations, written directly', 'ch.2 and ch.4 algebra'],
      ['Behavioural', 'always / process with if and case', 'Rules of behaviour — intent, not wiring', "6.2's state diagrams, as code"]
    ]
  },
  {
    kind: 'para',
    text: "To see the three depths at work we need a flagship. It should be small enough to hold in one glance, and rich enough to contain a choice. The natural candidate is 5.2's own: the 2-to-1 multiplexer, y = a·s′ + b·s. Watch it work. When s = 0, the a-term survives. When s = 1, the b-term does. That little select equation is the mux law, and it grew into every bigger multiplexer. Lesson 9.2 will grow it one stage further, into the readout tree of a look-up table. For now it gives us one device and three ways to say it."
  },
  {
    kind: 'figure',
    caption: "One device, three descriptions: the 2-to-1 multiplexer of 5.2 drawn as a structural netlist of named gates (left), written as a single continuous assign carrying the Boolean equation (centre), and stated as a behavioural always block — just the selection rule (right).",
    svg: dld91StylesSvg()
  },
  {
    kind: 'para',
    text: "The structural style is 5.2's schematic, typed line by line. First name the wires: w1 for the a-product, w2 for the b-product, sn for the inverted select. Then instantiate one inverter, two ANDs, and one OR: and g1(w1, a, sn); and g2(w2, b, s); or g3(y, w1, w2);. The text is a netlist. It says exactly what exists and how it is wired, and nothing about why. That honesty has a price and a value. The price: you are drawing by typing. This way of writing does not scale down to human effort any better than the schematic scaled up to machine size. The value: hierarchy. Structural code is how modules instantiate modules — exactly how the fabric-level IP blocks of 9.2 are stitched into real designs."
  },
  {
    kind: 'para',
    text: "The dataflow style drops the netlist and keeps the mathematics. One continuous assign — assign y = (a & ~s) | (b & s); — states the entire ch.2 equation for the mux. The tool takes the algebra from there. It will simplify, restructure, and map the expression onto the target's primitives, with 4.2's cost law quietly working for the machine instead of against you. And continuous means continuous. An assign is not a statement that runs once. It is a standing equivalence: whenever a, b, or s changes, y is recomputed. No clock involved. No memory kept. Every assign is a cloud. No assign is a bank."
  },
  {
    kind: 'para',
    text: "The behavioural style refuses to mention wiring at all. always @(*) begin if (s) y = b; else y = a; end says only the rule of selection: when s is 1 the answer is b, otherwise a. This is the register of 6.2. You described state machines there by states and transitions, never by gates. It scales the same way. The designer states what the machine must do. The synthesiser chooses how. The cloud that implements the rule is the tool's invention. Your code never names a single gate — and that is the point."
  },
  {
    kind: 'example',
    title: 'Illustration 1. Say the 2-to-1 mux in all three styles',
    steps: [
      "Take the structural excerpt first. One inverter, two AND gates, and one OR, threaded on three named wires — the 2.5-style picture typed as text, only four sentences long.",
      "So, the dataflow excerpt compresses the same fact into one standing equation, $y = a\\cdot s' + b\\cdot s$, written as a single assign. No instances, no wire names — just the algebra of ch.2.",
      "Now the behavioural excerpt refuses even the equation. if (s) y = b; else y = a; states the rule of selection, and leaves both the netlist and the Boolean form for the tool to choose.",
      "Check all three against the device's two-line table. With s = 0, every excerpt yields y = a. With s = 1, every excerpt yields y = b. One truth table, three ways to say it.",
      "Hence the styles differ in what they promise, not in what they build. The synthesiser is free to draw the same gates for all three, and 9.3's equivalence checkers can prove that it did."
    ],
    answer: "All three excerpts specify the same multiplexer. The style chooses what your text promises — wiring, equation, or rule. The hardware is free to be identical."
  },
  {
    kind: 'para',
    text: "Which style, when? Structural, when structure is the point: boundaries, hierarchy, the instantiation of bought or reused blocks — the places where you must promise exact wiring. Dataflow, when the design is equations: datapaths, arithmetic, the assign-per-signal style that reads like a page of ch.4. Behavioural, when the design is rules: controllers, FSMs, the 6.2 territory of states and transitions. Real modules mix all three. A datapath of assigns, wrapped in a controller written as case statements, the whole instantiated inside a structural shell. That mixture is idiomatic, not sloppy — it is how working designers actually write."
  },
  {
    kind: 'terms',
    items: [
      { term: 'Structural style', def: 'Description by instance: gates and modules named and wired in code. It is a netlist in text — the 2.5-style picture, typed out.' },
      { term: 'Dataflow style', def: 'Description by continuous assignment: the Boolean equations of ch.2 and ch.4, written as standing assigns.' },
      { term: 'Behavioural style', def: 'Description by procedural rule: always blocks and processes with if and case. They state what must happen, not how to wire it.' },
      { term: 'Combinational cloud', def: 'The logic a tool builds between registers, from assigns and always @(*) blocks. It holds no state and needs no clock.' },
      { term: 'Inference', def: "The synthesiser's act of creating hardware from a code pattern. A posedge block infers flip-flops, though no flip-flop is ever named." },
      { term: 'Synchronous reset', def: 'A reset sampled inside the clock edge, so the clear happens only at an edge. The register flagship follows this rule.' },
      { term: 'Asynchronous reset', def: 'A reset named in the sensitivity list. It acts the moment it rises, with no clock involved.' }
    ]
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Style is a description choice, not a hardware choice',
    text: "The three mux excerpts above can synthesise to the same gates. And when a mapping differs, 9.3's formal equivalence checking can prove the netlists equal anyway. What the styles change is what your text promises. Structure promises wiring. Dataflow promises equations. Behaviour promises rules. Choose the weakest promise that still carries your intent — the strongest description that stays easy to change."
  },
  {
    kind: 'heading',
    text: 'The register flagship: code that becomes flops'
  },
  {
    kind: 'para',
    text: "The first flagship is a machine you drew in 7.1: a 4-bit register with parallel load, upgraded with one modern necessity — a reset that can clear the bank. The specification is behavioural and short. At every rising clock edge, if rst is high, the bank takes 0000. Otherwise it takes the input d. Two sentences of intent — and the synthesiser turns them into exactly the hardware you should expect. Here is the intent, in Verilog:"
  },
  {
    kind: 'algorithm',
    title: 'The 4-bit register with synchronous reset, in Verilog',
    lines: [
      { code: 'module reg4 (input clk, input rst,', note: 'the boundary: ports only' },
      { code: '            input [3:0] d, output reg [3:0] q);', note: 'q is a reg because procedural code assigns it — the keyword promises no register' },
      { code: '  always @(posedge clk)', note: 'the clock-edge guard — this line is what infers flip-flops' },
      { code: "    if (rst)  q <= 4'b0000;", note: 'synchronous clear: rst is sampled inside the edge' },
      { code: '    else      q <= d;', note: 'the load: nonblocking <= for a register bank' },
      { code: 'endmodule', note: 'the boundary closes' }
    ]
  },
  {
    kind: 'para',
    text: "Read it the RTL way. The module line is the boundary: inputs, outputs, nothing else — exactly the interface a structural parent would instantiate. Inside there is exactly one posedge block. So the register file is one bank: 4 bits wide, hence 4 inferred D flip-flops. The body is a two-way select. q takes 0000 when rst is sampled high at the edge; otherwise it takes d. Now note the honesty about reg. The keyword on the port line says only that procedural code assigns this signal. It does not say that this becomes a register. What makes hardware is the pattern — the posedge guard — not the keyword. Write reg without a clock, and you have built nothing but a variable the simulator can poke."
  },
  {
    kind: 'para',
    text: "The same machine in VHDL wears the same skeleton, with more ceremony. The entity states the interface as a unit of its own. The architecture states the body. A process woken by clk guards its whole interior with if rising_edge(clk); and inside that guard sits the same two-way select. Where Verilog wrote always @(posedge clk), VHDL writes the rising_edge test — the same edge guard in a different spelling. To keep the excerpt self-contained we use the simple bit and bit_vector types, not the richer standard-logic libraries:"
  },
  {
    kind: 'algorithm',
    title: 'The same register in VHDL',
    lines: [
      { code: 'entity reg4 is', note: 'the interface, stated as its own unit' },
      { code: '  port (clk, rst : in bit;', note: 'the simple bit type keeps the excerpt self-contained' },
      { code: '        d : in bit_vector(3 downto 0);', note: 'four data bits in' },
      { code: '        q : out bit_vector(3 downto 0));', note: 'four bits out' },
      { code: 'end entity;', note: '' },
      { code: 'architecture synth of reg4 is', note: 'the body begins' },
      { code: 'begin', note: '' },
      { code: '  process (clk)', note: 'woken by the clock' },
      { code: '  begin', note: '' },
      { code: '    if rising_edge(clk) then', note: 'the edge guard — the posedge block\u2019s twin' },
      { code: "      if rst = '1' then q <= \"0000\";", note: 'the synchronous clear, inside the edge' },
      { code: '      else q <= d; end if;', note: 'the load' },
      { code: '    end if;', note: '' },
      { code: '  end process;', note: '' },
      { code: 'end architecture;', note: 'the body closes' }
    ]
  },
  {
    kind: 'para',
    text: "Now hand reg4 to the synthesiser, and read its output the way you once read schematics. One posedge block assigning a 4-bit signal: a bank of 4 D flip-flops — 6.1's devices, inferred wholesale. The if/else in the body is not control flow to be executed. It is a per-bit select. Each flip-flop's D input must see d when rst is 0, and 0 when rst is 1. So the tool builds one small AND-OR cloud to compute that select — the mux law of 5.2, once per bit — and wires the cloud's output in front of all four flops. The bank of 7.1 plus a reset gate: that is the whole machine."
  },
  {
    kind: 'equation',
    latex: "q \\leftarrow rst' \\cdot d + rst \\cdot 0",
    note: "The reset select the tool builds in front of each flop: a two-way choose collapsed to one AND-OR cloud. The mux law of 5.2, once per bit, with the rst branch wired to the constant 0."
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Synchronous versus asynchronous reset',
    text: "The reset's species is decided by where it is sampled, not by its name. Sampled inside the clock edge — if (rst) written under always @(posedge clk), or nested inside if rising_edge(clk) — the reset is synchronous: it acts only at edges, and the bank clears on the first edge that sees it. Named in the wake-up list — always @(posedge clk or posedge rst), or a process sensitive to rst with the clear outside the edge test — it is asynchronous: it acts the moment rst rises, clock or no clock. In five-year-old words: a synchronous reset is an eraser that waits for the teacher's tick — the clock edge — before wiping the board clean; an asynchronous reset wipes the board the instant you pick it up, tick or no tick. The register flagship keeps the reset inside the edge, so that every change of state, the clear included, rides the clock."
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk reg4 through the synthesiser',
    steps: [
      "Take the module and count the posedge blocks: one. Every posedge block infers a register bank, and its target q is 4 bits wide.",
      "So the flop count is 4 — 6.1's D flip-flops, inferred by pattern. The tool never saw the word flip-flop anywhere in the text.",
      "Now read the body as hardware. if (rst) q <= 4'b0000; else q <= d; is a two-way select feeding each flop's D input. So each bit sees the cloud q ← rst′·d + rst·0.",
      "Check against the specification. At an edge where rst = 1, the bank captures 0000. At every other edge it captures d. The L2 exercises trace the whole eight-edge strip, reset included.",
      "Hence reg4 costs 4 D flip-flops plus one AND-OR reset-select cloud — the machine 7.1 drew by hand, produced here by four lines of pattern."
    ],
    answer: "Four D flip-flops and one reset-select cloud: the register of 7.1, inferred rather than drawn."
  },
  {
    kind: 'para',
    text: "Why insist that the reset ride the clock? Because 8.1 taught the price of machines whose parts change state on different triggers. Behaviour that depends on delays. Races that no diagram can settle. A synchronous clear keeps every state change — load and clear alike — on the one discipline carrier. So the timing story stays the 7.5 story: one clock, one setup-and-hold budget per path. Asynchronous reset earns its keep mainly at power-up. There, a bank must come up cleared before any clock exists at all. Even then, its release is steered back inside the clock's discipline before the machine is allowed to run."
  },
  {
    kind: 'heading',
    text: 'The counter flagship: the K-map returns as an inference'
  },
  {
    kind: 'para',
    text: "The second flagship needs no introduction. It is 6.4's 3-bit up counter — the machine whose next-state equations you once derived from K-maps, walking 000, 001, 010 around to 111 and back to 000. In RTL the whole orbit is four lines:"
  },
  {
    kind: 'algorithm',
    title: 'The 3-bit up counter, in Verilog',
    lines: [
      { code: 'module count3 (input clk, output reg [2:0] count);', note: 'a 3-bit target — three flops to be' },
      { code: '  always @(posedge clk)', note: 'one bank, one clock' },
      { code: "    if (count == 3'b111) count <= 3'b000;", note: 'the wrap test: the orbit closes at the top' },
      { code: '    else                 count <= count + 1;', note: 'the increment — the cloud\u2019s job' },
      { code: 'endmodule', note: 'no gates, no equations — intent only' }
    ]
  },
  {
    kind: 'para',
    text: "Read it the same way. One posedge block, a 3-bit target: three inferred flip-flops, holding the state you used to call Q2 Q1 Q0. Everything else — the comparison with 111, the '+ 1' — stands outside the edge guard. So it is cloud: combinational logic the tool must construct to feed the flops' D inputs. And here is the quietly remarkable part. You never wrote a next-state equation. You never filled a K-map. You never chose a state encoding. You wrote 'count + 1' and one wrap test — and the synthesiser derives, entirely on its own, the same equations the K-maps of 6.4 produced:"
  },
  {
    kind: 'derivation',
    title: 'Why count + 1 yields the pinned equations',
    statement: 'Adding one to a stored 3-bit count is a Boolean function of the stored bits. The tool unrolls it into per-bit next-state equations, and lands on 6.4\u2019s K-map results.',
    steps: [
      { label: 'Bit 0 toggles unconditionally', formula: "D_0 = Q_0'", explanation: "Adding 1 flips the low bit, whatever it was. A NOT gate and nothing more. No condition, no carry — the cheapest bit in every counter." },
      { label: 'Bit 1 flips on a carry from bit 0', formula: 'D_1 = Q_1 \\oplus Q_0', explanation: 'Bit 1 changes exactly when bit 0 was 1. The XOR is the flip-on-condition operator, and the condition is the incoming carry.' },
      { label: 'Bit 2 flips on a carry from both', formula: 'D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)', explanation: 'Bit 2 changes only when bits 1 and 0 were both 1. Q1·Q0 is the carry into the top bit — the very product term the K-map of 6.4 surfaced.' },
      { label: 'The wrap test closes the orbit', formula: 'Q_2Q_1Q_0 = 111', explanation: "The comparison with 3'b111 fires only at the top of the orbit. Three-bit storage already discards the carry out: 111 + 1 is 000 with or without the test. So the test mostly says the orbit's shape out loud." }
    ],
    result: "The tool re-derives $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$, $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ — the same equations the K-maps of 6.4 produced, now inferred from four lines of intent."
  },
  {
    kind: 'para',
    text: "Pause on what just happened. It is the pivot of the whole chapter. The K-map did not stop mattering. It changed employer. In 6.4 you were the minimiser: you drew the map, grouped the ones, and extracted D2 = Q2 ⊕ (Q1·Q0) by hand. In the HDL world the tool runs that derivation in microseconds, at a scale no map could hold. Your job moves up a level: specifying the orbit, and checking the tool's reading of it. The L2 exercises put you back on the checking side. Verify the equations transition by transition, around the eight-state ring."
  },
  {
    kind: 'para',
    text: "What does '+ 1' cost? The full answer belongs to 9.2 and 9.3, but the shape of it starts here. The increment is a Boolean function of three inputs feeding each flop. 9.2's fabric computes such functions in look-up tables — the LUT law says a k-input LUT holds $2^k$ configuration bits, so a 3-input function fits with room to spare. The counter's orbit deserves a picture too. Eight states in a ring, one posedge per arrow, with the bits that flip tagged on every edge. Two edges flip all three bits — 011 → 100 and 111 → 000. Both are exactly the states where Q1·Q0 = 1, where the carry reaches the top. That ring is the L2 exercise's figure."
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Quick marks: read code the RTL way',
    text: "The examination lens loves this lesson, because the marks are mechanical once you own the reading. Given a short excerpt, first find the always @(posedge clk) blocks. Each one is a register bank, and its flop count is the width of the signal it assigns (reg4 → 4, count3 → 3). Then find the assigns and @(*) blocks — clouds, holding nothing. Then name the style from the shapes: instances → structural, assigns → dataflow, if/case → behavioural. Twenty seconds of counting, three safe marks. The modern syllabus's HDL item is precisely this reading."
  }
]

// ==================== seat 91 — part-dld91-c.ts ====================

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
    text: "The deepest habit change in HDL work is that your text now has two readers, and they ask different questions. Think of two friends reading the same recipe. One cooks it in a pretend kitchen, just to see whether it works. The other lists the real kitchen it needs — every pot, every pan. The simulator executes the code event by event. It never builds gates. It works out what the signals do as time passes. For RTL, each statement runs in zero simulated time, so time advances only at events such as clock edges and input changes. The synthesiser reads the same text as a construction order. It maps the RTL onto the target fabric's primitives — flip-flops, look-up tables, wires. Same code, two readers, two questions. Does it behave? And what does it cost?"
  },
  {
    kind: 'figure',
    caption: "The two readers: the simulator executes the counter excerpt event by event — the testbench drives the inputs and checks the outputs — while the synthesiser maps the same lines onto the target's primitives and prices the result.",
    svg: dld91TwoReadersSvg()
  },
  {
    kind: 'para',
    text: "Simulation is where designs get debugged, and the driving is done by a **testbench** — a second module that exists only in simulation. The bench instantiates the design under test. It manufactures the clock. It waves the inputs, and checks the outputs against expectations. Notice what the bench is made of: an initial block that runs once, a forever loop toggling the clock every #5 time units, a display task reporting what happened. Every one of those constructs is honest and useful in simulation. And not one of them is a gate. Which brings us to the contract."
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
    text: "The contract has a standard number: IEEE 1364.1-2002, the RTL synthesis subset. Its content is a short, honest list of what simulates but does not synthesise — constructs whose meaning is about running a simulation, not about being a machine. Testbenches as a whole sit outside it. Nothing that manufactures stimuli belongs in silicon. The # delay is the simulator's wait. No synchronous circuit contains a gate that waits a fixed time. The circuit's timing comes from the fabric's real delays, which 9.3's static timing analysis prices after mapping — not from the code. Initial values assigned at declaration, file and display I/O, and while-loops without a clock bound: all meaningful to the simulator, all meaningless to a bank of flip-flops."
  },
  {
    kind: 'list',
    items: [
      'Testbenches — the whole stimulus-and-check apparatus, from module tb_reg4 down to its final finish task.',
      'Delays — #10 and its kin ask the simulator to wait. No gate waits.',
      'Initial-value side effects — reg [3:0] t = 4\u2019d5; initialises a simulation variable, not a power-up state.',
      'File and display I/O — $display, $fopen and their friends talk to the operator, not to the circuit.',
      'Clock-less while-loops — an unbounded while (!done) has no clock edge to pace it. So it has no hardware meaning.'
    ]
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The classic trap: it simulates, so it must build',
    text: "A design can simulate beautifully and synthesise to nothing — or, worse, to something else. The # delay mistaken for timing is the standard failure. The simulation appears to work because the bench waits. Meanwhile the synthesiser either ignores the delay or rejects the design outright. Keep two vocabularies. The synthesizable trio — posedge blocks, continuous assigns, @(*) blocks — belongs to the design. The full language belongs to the bench that tests it. When an examination asks whether a construct is synthesizable, ask one question: what gate could this be? If no gate can wait, print, or loop forever, no gate will."
  },
  {
    kind: 'para',
    text: "Between the two readers stands the whole modern flow, and it is the next lesson's map. Elaboration and lint. Synthesis to a technology-independent netlist. Technology mapping to the fabric's LUTs. Placement. Routing. Static timing analysis. The bitstream. Seven stations from your text to the chip, walked in 9.3. The fabric itself is 9.2's subject: the look-up tables that hold your clouds as $2^k$-bit truth tables — the same law that lets a single 4-LUT hold any one of the 65,536 four-input functions. And in COA you will meet the payoff. The data path of a processor is described exactly this way — register banks, clouds, and one clock — by engineers who have never drawn a gate."
  },
  {
    kind: 'heading',
    text: 'A specification, not a program'
  },
  {
    kind: 'para',
    text: "Hold on to the deepest distinction, because every confusion in HDL thinking traces back to breaking it. An HDL is a specification, not a program. It runs on no CPU. It executes in no order — first this line, then that one is the simulator's convenience, not a property of the machine. When you write always @(posedge clk) q <= d; you are not instructing anything. You are describing a bank of flip-flops that will exist, wired so that each rising edge captures d. The text is the machine the way a score is the music. The synthesiser is the orchestra that plays it. The fabric of 9.2 is the hall it plays in."
  },
  {
    kind: 'para',
    text: "Here is the chapter so far, in one breath. A circuit is registers and the clouds between them — 7.4's transfers, now code. One posedge block per bank. Every posedge block is k flip-flops wide. Three styles say one device: structure promises wiring, dataflow promises equations, behaviour promises rules — the 2-to-1 mux of 5.2 said all three. The register flagship infers 4 D flip-flops and one reset-select cloud, with the reset sampled inside the edge. The counter flagship re-derives D0 = Q0′, D1 = Q1 ⊕ Q0, D2 = Q2 ⊕ (Q1·Q0) — 6.4's K-map results, machine-made. And the two readers split the labour, with IEEE 1364.1-2002 drawing the honest line between what runs and what builds."
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The specification mindset',
    text: "Ask of every line you write: what hardware is this? If the answer is a register bank, it belongs in a posedge block, and its width is its flop count. If it is a cloud, it belongs in an assign or an @(*) block. If the answer is nothing — the line is about running the test — it belongs in the bench, and only in the bench. That one question, asked line by line, is the entire synthesis subset in practice."
  },
  {
    kind: 'para',
    text: "Where does the road go next? Lesson 9.2 descends into the fabric itself: the look-up tables your clouds become, their $2^k$ configuration bits, and the PLA and CPLD ancestors they grew from — 5.4's program tables were already configuration data wearing a different hat. Lesson 9.3 walks the seven stations between your text and the bitstream. The open tools — Yosys, nextpnr, Verilator, and Icarus Verilog — ride the same rails as the vendor suites. In COA, every data path you will ever analyse is an RTL description wearing a processor. And ch.10's whole-book map shows this chapter as the hinge where drawing became describing. For the GATE paper, the modern syllabus names HDL basics and the design flow outright — and this lesson's counting habits are the quick marks."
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
        explain: "IEEE 1364.1-2002 is the separate standard that defines the synthesizable subset. IEEE 1364-2005 is the language revision itself — the grammar, not the contract. IEEE 1800 is SystemVerilog, the verification-era extension of the family. IEEE 1076 is VHDL, in both its 1987 birth and its 2008 revision — a different family altogether. So only the .1 standard says what a synthesiser will build."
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
        explain: "Every posedge block infers a register bank whose width is the assigned signal's. So 4 bits means 4 D flip-flops — 6.1's devices, inferred by pattern. Counting one flop per always block forgets the width. Doubling for the reset branch double-counts: the reset is a select cloud in front of each flop, not extra flops. And a reg guarded by a clock edge is precisely hardware — it is a reg without a clock that builds nothing. The 16 answer confuses a register with a truth table."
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
        explain: "Bit 1 flips exactly when bit 0 was 1 — the incoming carry — so $D_1 = Q_1 \\oplus Q_0$, the XOR flip-on-condition. A bare complement $D_1 = Q_1'$ would flip bit 1 every step; that is the low bit's job. The AND form $Q_1 \\cdot Q_0$ is the carry itself, not the next state. The three-input expression is bit 2's equation, which waits for the carry $Q_1 \\cdot Q_0$. And $Q_0'$ is not a next-state function of bit 1 at all. The trio the tool derives is $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$, $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ — 6.4's K-map results."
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
        explain: "A # delay asks the simulator to wait a fixed time, and no gate waits. The circuit's timing comes from the fabric's real delays, priced after mapping. So delays sit outside the subset. The posedge block, the continuous assign, and the @(*) case are the synthesizable trio: register bank, cloud, cloud. The module instance is structural description, and hierarchy is exactly what synthesis handles. The subset's census of outsiders: testbenches, delays, initial-value side effects, file I/O, and clock-less while-loops."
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
        explain: "The reset is sampled inside the clock edge, so it is synchronous. The bank clears on the first rising edge that sees rst high, and never between edges. An asynchronous reset would name rst in the wake-up list — always @(posedge clk or posedge rst) — acting without a clock. It is not combinational, because it changes state and so must be clocked. It is not a style name, because any style can express a hardware classification. And it is emphatically synthesizable — a reset is part of the machine, not the bench. The rule: where the reset is sampled decides its species."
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
              'So nothing in A holds state. It is a netlist in code — the structural style — and the inferred flop count is 0. The three gates form one small combinational cloud computing y = a·s′ + b·s.',
              'Now excerpt B: it has exactly one always @(posedge clk) block, and the signal it assigns, q, is 4 bits wide.',
              "So B infers 4 D flip-flops — one per bit — plus the small AND-OR cloud computing the reset select q ← rst′·d. Its body's if/else makes its style behavioural.",
              'Check by counting, the examination way: posedge blocks × assigned width. A gives 0 × anything = 0. B gives 1 block × 4 bits = 4.',
              'Hence A builds a cloud and B builds a bank: the clock guard is the whole difference.'
            ],
            answer: 'A: structural, 0 flip-flops (a cloud). B: behavioural, 4 flip-flops (a register bank) plus its reset-select cloud.'
          },
          {
            q: '7.4 wrote an accumulator transfer as: at every clock edge, ACC ← ACC + X, with ACC and X both 4 bits wide. Write the Verilog skeleton for this transfer, and state what the synthesiser infers.',
            solution: [
              'Take the transfer and split it into two halves. The register is ACC. The cloud is the + X — an addition of two 4-bit operands.',
              'So write one posedge block for the register, and keep the addition inside its body: always @(posedge clk) acc <= acc + x; with acc declared as a 4-bit reg.',
              'Now count what the tool builds. One posedge block assigning a 4-bit signal infers 4 D flip-flops. The addition stands outside the edge guard, so it becomes a combinational cloud — a 4-bit adder feeding the flops\u2019 D inputs.',
              'Check the width of the arithmetic. 4-bit storage discards the carry out, so the sum wraps around its orbit of 16 values — $2^4 = 16$, one step from the pinned 4.',
              'Hence the skeleton is three lines — ports, the posedge block, the transfer — and the hardware is 4 flops plus one adder cloud. 7.4\u2019s notation, executable.'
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
              'Take the specification first. The reset is synchronous — sampled inside the edge. So q changes only at edges, and rst matters only at the edges it spans.',
              'So at E1 and E2 rst is low and the bank simply loads: after E1, q = 1011; after E2, q = 0110.',
              'Now E3: rst is high across that edge, so the clear branch wins and the load is ignored. After E3, q = 0000, even though D presented 1101.',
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
              'Check which edges flip all three bits. Q0 always flips (D0 = Q0′). Q1 flips when Q0 = 1. Q2 flips when Q1·Q0 = 1 — and that product is 1 only in states 011 and 111.',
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
              'So (a) is a register bank — a 4-bit target inside one posedge block infers 4 D flip-flops. (b) is a continuous assign, a combinational cloud — one AND with an inverter. (c) is an @(*) case, another cloud — the behavioural style of the same mux 5.2 drew.',
              'Now the outsiders. (d) is a delay — no gate waits — though it is exactly how a bench manufactures a clock. (e) is display I/O, talking to the operator. (f) is an initial-value side effect on a declaration: it initialises a simulation variable, not silicon.',
              'Check against the 1364.1 census. Testbenches, delays, initial-value side effects, file and display I/O, and clock-less while-loops sit outside the subset — (d), (e), (f) are three of them. The posedge block, the assign, and the @(*) case are the trusted trio.',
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
              'Now classify. One posedge block, a 3-bit target — 3 D flip-flops, as before. The reset test sits inside the edge, so the clear is synchronous, riding the clock exactly as 8.1\u2019s discipline demands.',
              'Check the equations with rst low. The else branch is the original code, so the tool derives the same next-state equations D0 = Q0′, D1 = Q1 ⊕ Q0, D2 = Q2 ⊕ (Q1·Q0). With rst high, the select forces the D inputs to 0, and the next state is 000.',
              'Hence the graft costs nothing in flops — the reset is a select cloud in front of the bank, rst′ choosing between the increment cloud and the constant 000, the same AND-OR shape reg4\u2019s clear used.'
            ],
            answer: 'Three lines inside the posedge block; 3 flip-flops; the pinned equations hold whenever rst = 0, and rst = 1 selects 000.'
          }
        ]
      }
    ]
  }
]

// ---------------------------------------------------------------------------
// Lesson 9.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson91: Lesson = {
  id: 'dld-hardware-description-languages',
  number: '9.1',
  title: 'Hardware Description Languages: the RTL Idea',
  concepts: ['the RTL idea: registers and the combinational clouds between them, written as code', 'the standards census: Verilog IEEE 1364 with the 1364.1 synthesis subset, SystemVerilog IEEE 1800, VHDL IEEE 1076', 'the three description styles: structural, dataflow, behavioural', 'the register flagship: a 4-bit register with synchronous reset inferred as 4 D flip-flops', 'the counter flagship: the 3-bit up counter’s next-state equations re-derived from code', 'the two readers: simulator and synthesiser, the synthesizable-subset law', 'HDL as specification, not program'],
  objectives: ['state the RTL trio and match it to 7.4’s register-transfer notation', 'classify any HDL excerpt as structural, dataflow or behavioural', 'read a posedge block and count the flip-flops it infers', 'derive the counter’s next-state equations from the always block', 'separate the synthesizable subset from the simulation-only constructs', 'explain why an HDL is a specification of hardware, not a program'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-counter-design-procedure', 'dld-register-transfer-language'],
  sources: ['cs-dld-proglogic-census', 'cs-dld-mano-ch5'],
  blocks: [...blocks91a, ...blocks91b, ...blocks91c],
}

// ==================== seat 92 — part-dld92-a.ts ====================

function dld92PlaPlaneSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const rails: { x: number; t: string }[] = [
    { x: 150, t: 'A' },
    { x: 178, t: 'A′' },
    { x: 206, t: 'B' },
    { x: 234, t: 'B′' },
    { x: 262, t: 'C' },
    { x: 290, t: 'C′' },
  ]
  const pts: { y: number; label: string; expr: string; dots: string[] }[] = [
    { y: 130, label: 'P1', expr: 'A·B', dots: ['A', 'B'] },
    { y: 180, label: 'P2', expr: 'A′·C', dots: ['A′', 'C'] },
    { y: 230, label: 'P3', expr: 'A′', dots: ['A′'] },
    { y: 280, label: 'P4', expr: 'B′·C', dots: ['B′', 'C'] },
    { y: 330, label: 'P5', expr: 'unused', dots: [] },
  ]
  const outs: { x: number; t: string; sum: string[] }[] = [
    { x: 460, t: 'F1', sum: ['P1', 'P2'] },
    { x: 520, t: 'F2', sum: ['P3', 'P4'] },
  ]
  let s = ''
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="92" x2="${r.x}" y2="352" stroke="${muted}" stroke-width="1"/>`
    s += `<text x="${r.x}" y="86" text-anchor="middle" font-size="12" fill="${muted}">${r.t}</text>`
  }
  for (const p of pts) {
    const spare = p.dots.length === 0
    s += `<line x1="118" y1="${p.y}" x2="598" y2="${p.y}" stroke="${spare ? muted : ink}" stroke-width="1.4"${spare ? ' stroke-dasharray="4 3"' : ''}/>`
    s += `<text x="112" y="${p.y + 4}" text-anchor="end" font-size="12" fill="${spare ? muted : ink}">${p.label}</text>`
    s += `<text x="612" y="${p.y + 4}" font-size="12" fill="${spare ? muted : ink}"${spare ? ' font-style="italic"' : ''}>${p.expr}</text>`
  }
  for (const r of rails) {
    for (const p of pts) {
      s += p.dots.includes(r.t)
        ? `<circle cx="${r.x}" cy="${p.y}" r="4" fill="${accent}"/>`
        : `<circle cx="${r.x}" cy="${p.y}" r="3" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  for (const o of outs) {
    s += `<line x1="${o.x}" y1="112" x2="${o.x}" y2="348" stroke="${muted}" stroke-width="1"/>`
    s += `<polygon points="${o.x - 5},348 ${o.x + 5},348 ${o.x},364" fill="${muted}"/>`
    s += `<text x="${o.x}" y="386" text-anchor="middle" font-size="13" fill="${ink}">${o.t}</text>`
  }
  for (const o of outs) {
    for (const p of pts) {
      s += o.sum.includes(p.label)
        ? `<circle cx="${o.x}" cy="${p.y}" r="4" fill="${accent}"/>`
        : `<circle cx="${o.x}" cy="${p.y}" r="3" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  s += `<line x1="360" y1="96" x2="360" y2="352" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>`
  s += `<text x="68" y="32" font-size="13" fill="${ink}">The 3 × 5 × 2 teaching PLA — the flagship pair poured in</text>`
  s += `<text x="220" y="64" text-anchor="middle" font-size="11.5" fill="${muted}">programmable AND plane</text>`
  s += `<text x="490" y="64" text-anchor="middle" font-size="11.5" fill="${muted}">programmable OR plane</text>`
  s += `<text x="68" y="414" font-size="12.5" fill="${ink}">F1 = P1 + P2 = A·B + A′·C</text>`
  s += `<text x="68" y="436" font-size="12.5" fill="${ink}">F2 = P3 + P4 = A′ + B′·C</text>`
  s += `<circle cx="440" cy="410" r="4" fill="${accent}"/>`
  s += `<text x="452" y="414" font-size="11.5" fill="${muted}">programmed fuse</text>`
  s += `<circle cx="440" cy="432" r="3" fill="none" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="452" y="436" font-size="11.5" fill="${muted}">unprogrammed site</text>`
  return `<svg viewBox="0 0 700 470" role="img" aria-label="The three by five by two teaching PLA drawn as a fuse map"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92LutAnatomySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const bits: number[] = []
  for (let i = 0; i < 16; i++) {
    let ones = 0
    let v = i
    while (v > 0) {
      ones += v % 2
      v = Math.floor(v / 2)
    }
    bits.push(ones % 2)
  }
  const st1y: number[] = []
  for (let k = 0; k < 8; k++) st1y.push(88 + 40 * k)
  const st2y: number[] = []
  for (let m = 0; m < 4; m++) st2y.push((st1y[2 * m] + st1y[2 * m + 1]) / 2)
  const st3y: number[] = []
  for (let n = 0; n < 2; n++) st3y.push((st2y[2 * n] + st2y[2 * n + 1]) / 2)
  const st4y = (st3y[0] + st3y[1]) / 2
  let s = ''
  for (let i = 0; i < 16; i++) {
    const cy = 78 + 20 * i
    const hot = i === 11
    s += `<rect x="88" y="${cy - 9}" width="64" height="18" rx="3" fill="${hot ? accent2 : ink}" fill-opacity="${hot ? 0.12 : 0.05}" stroke="${hot ? accent2 : muted}" stroke-width="${hot ? 2 : 1}"/>`
    s += `<text x="120" y="${cy + 4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="${hot ? accent2 : ink}">c[${i}] = ${bits[i]}</text>`
  }
  const thin = `stroke="${muted}" stroke-width="1"`
  for (let k = 0; k < 8; k++) {
    s += `<line x1="152" y1="${78 + 40 * k}" x2="246" y2="${st1y[k]}" ${thin}/>`
    s += `<line x1="152" y1="${98 + 40 * k}" x2="246" y2="${st1y[k]}" ${thin}/>`
  }
  for (let m = 0; m < 4; m++) {
    s += `<line x1="286" y1="${st1y[2 * m]}" x2="356" y2="${st2y[m]}" ${thin}/>`
    s += `<line x1="286" y1="${st1y[2 * m + 1]}" x2="356" y2="${st2y[m]}" ${thin}/>`
  }
  for (let n = 0; n < 2; n++) {
    s += `<line x1="396" y1="${st2y[2 * n]}" x2="466" y2="${st3y[n]}" ${thin}/>`
    s += `<line x1="396" y1="${st2y[2 * n + 1]}" x2="466" y2="${st3y[n]}" ${thin}/>`
  }
  s += `<line x1="506" y1="${st3y[0]}" x2="576" y2="${st4y}" ${thin}/>`
  s += `<line x1="506" y1="${st3y[1]}" x2="576" y2="${st4y}" ${thin}/>`
  s += `<line x1="616" y1="${st4y}" x2="656" y2="${st4y}" ${thin}/>`
  const muxBox = (x: number, y: number, hot: boolean) =>
    `<rect x="${x}" y="${y - 9}" width="40" height="18" rx="3" fill="${hot ? success : 'none'}" fill-opacity="${hot ? 0.1 : 0}" stroke="${hot ? success : ink}" stroke-width="${hot ? 2 : 1.1}"/>` +
    `<text x="${x + 20}" y="${y + 4}" text-anchor="middle" font-size="12" fill="${hot ? success : ink}">MUX</text>`
  for (let k = 0; k < 8; k++) s += muxBox(246, st1y[k], k === 5)
  for (let m = 0; m < 4; m++) s += muxBox(356, st2y[m], m === 2)
  for (let n = 0; n < 2; n++) s += muxBox(466, st3y[n], n === 1)
  s += muxBox(576, st4y, true)
  const hotPath = [
    `M 152 298 L 246 ${st1y[5]}`,
    `M 286 ${st1y[5]} L 356 ${st2y[2]}`,
    `M 396 ${st2y[2]} L 466 ${st3y[1]}`,
    `M 506 ${st3y[1]} L 576 ${st4y}`,
    `M 616 ${st4y} L 656 ${st4y}`,
  ]
  for (const d of hotPath) s += `<path d="${d}" fill="none" stroke="${success}" stroke-width="2"/>`
  s += `<polygon points="656,${st4y - 4} 656,${st4y + 4} 666,${st4y}" fill="${muted}"/>`
  s += `<text x="674" y="${st4y + 5}" font-size="12.5" font-weight="600" fill="${success}">F = 1</text>`
  s += `<text x="68" y="30" font-size="13" fill="${ink}">A 4-LUT — 16 SRAM cells read out by a 15-mux tree</text>`
  s += `<text x="68" y="50" font-size="11.5" fill="${muted}">the column holds the 4-input odd-parity function; the traced address is A3 A2 A1 A0 = 1011</text>`
  s += `<text x="266" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A0 steers 8</text>`
  s += `<text x="376" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A1 steers 4</text>`
  s += `<text x="486" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A2 steers 2</text>`
  s += `<text x="596" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A3 steers 1</text>`
  s += `<text x="370" y="434" text-anchor="middle" font-size="11.5" fill="${muted}">the readout census: 8 + 4 + 2 + 1 = 15 two-input muxes</text>`
  s += `<line x1="68" y1="452" x2="90" y2="452" stroke="${success}" stroke-width="2"/>`
  s += `<text x="96" y="456" font-size="11.5" fill="${muted}">the traced path: address 1011 selects cell c[11] — the tree delivers its bit, 1</text>`
  return `<svg viewBox="0 0 740 480" role="img" aria-label="A four-input LUT with sixteen SRAM cells and a fifteen-mux readout tree"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92a: Block[] = [
  {
    kind: 'heading',
    text: 'The programmable question',
  },
  {
    kind: 'para',
    text: "Think of a plain cookie before any icing goes on. The cookie is bought first. The icing is chosen later. Chips can work the same way. Chapter 5 ended every minimisation story the same way: here is the truth table, here is the two-level netlist, go and buy the gates. Even 5.4's programmable logic array, which let you trade a gate drawing for a program table, arrived as a circuit technique — a fixed part doing one flexible job. This lesson turns that question inside out. What if the chip is bought first — blank, general, identical to ten thousand siblings on the same reel — and the function is poured in afterwards, as data? That single inversion, chip before function, is the whole of programmable logic. It deserves a careful climb. Each rung of the ladder buys the same inversion at a different price in speed, density and honest engineering.",
  },
  {
    kind: 'para',
    text: 'Why would anyone manufacture a blank chip at all? Because variety is expensive. Imagine a toy factory that must build a new mould for every toy it sells. It needs a whole warehouse just for moulds. Now imagine a factory that makes one plain toy and lets you paint it at home. It keeps one mould — and still sells every toy at once. Chips work the same way. A factory that must stock a mask set for every function sells a warehouse of part numbers; a factory that stocks one blank part and a programming fixture sells one part number and every function at once. The same economy serves the bench: a mistake in a fixed part is scrap metal, while a mistake in a programmable part is an edit and a refill. Inventory, iteration and repair all pull in one direction — towards silicon whose function is decided after the silicon exists. That is the commercial engine under the whole ladder, and it has been running for half a century without slowing down.',
  },
  {
    kind: 'para',
    text: 'The honest ladder from PLA to FPGA has four rungs, and each rung answers one question: what, exactly, is programmable? On the first rung the **PLA** programs both of its logic planes, buying the most general two-level form money can purchase. On the second, the **PAL** fixes one plane and programs only the other, trading generality for speed and price. On the third, the **CPLD** scatters whole PAL-family blocks across one die and programs the wiring between them. On the fourth, the **FPGA** replaces the AND-OR structure itself with a sea of **look-up tables**, flip-flops and routing switches, and the function stops being a netlist at all — it becomes a column of bits. Each climb trades some raw speed for scope. And — this is the honest part — no rung retires the rung beneath it.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'PLA — both planes programmable: the most general two-level form money buys, with product terms shared by every output.',
      'PAL — programmable AND, fixed OR: cheaper and faster, but each output sees only its allotted product terms.',
      'CPLD — many PAL-family macrocell blocks plus a programmable interconnect: glue logic at predictable speed.',
      'FPGA — a sea of look-up tables, flip-flops and routing switches: the function itself becomes data.',
    ],
  },
  {
    kind: 'para',
    text: "Two old friends will carry most of the weight. 5.2's mux law — steer a multiplexer with some inputs and feed it constants, and it implements any function of those inputs — returns as the readout mechanism inside every look-up table in this lesson. 5.4's program table, the discipline that mapped a truth table onto a PLA's fuses, returns unchanged as the pin map of every plane we program. When registers appear, they are 6.1's flip-flops wearing macrocell clothes. When speed is priced, it is 7.5's budget arithmetic. When real wires carry real delay, 8.2's hazards are waiting, exactly as before. Nothing in this chapter is new logic. It is the logic you already own, re-housed so that the housing is bought and the logic is poured.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The one question behind the ladder',
    text: 'Every programmable-logic architecture is an answer to a single question: what does the manufacturer ship blank, and what does the user pour in? A PLA pours two planes of fuses. A PAL pours one. A CPLD pours macrocell choices and the wiring between blocks. An FPGA pours the truth tables themselves — the function is data. In five-year-old words: the shop sells an empty lunchbox, and you choose what goes inside — a small snack box (the PLA), one shelf of treats (the PAL), several small boxes with strings between them (the CPLD), or the whole menu written out as a list (the FPGA). Hold that question steady and every architecture you meet, in this chapter or in a datasheet, reads like a sentence you already know.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Programmable logic device',
        def: 'a chip that arrives with its logic not yet decided — you configure it after it is made; the PLA, the PAL and its GAL descendants, the CPLD and the FPGA are all members of the family.',
      },
      {
        term: 'Configuration bit',
        def: 'one unit of the data you pour into a blank part: one fuse choice, one switch setting, or one SRAM cell of a look-up table.',
      },
      {
        term: 'Sum-of-products form',
        def: "a function written as an OR of ANDed literals, like $A\\cdot B + A'\\cdot C$ — the native shape of every AND-OR array in this lesson.",
      },
      {
        term: 'Plane',
        def: 'a regular grid of programmable crossings inside an AND-OR array: the AND plane builds the product terms, and the OR plane sums them into outputs.',
      },
      {
        term: 'Fuse site',
        def: 'one programmable crossing of an input rail and a product line — you leave it open, or the programming step makes it connected.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The PLA rung: two planes you can program',
  },
  {
    kind: 'para',
    text: "A PLA is two grids and nothing more. Picture two wire fences crossed over each other, with a tiny choice waiting at every crossing. Each input is buffered into both polarities, so input A enters the **AND plane** on two rails, A and A′, and B and C do the same. Horizontal product lines cross all the rails, and at every crossing sits a **fuse site**. Leave it open, and that rail does not exist for that line. Program it, and the literal joins the product. A line fused to A and B computes $A\\cdot B$. A line fused to A′ alone computes $A'$, ignoring B and C entirely. The product lines then cross a second grid, the **OR plane**, where each output's OR gate is fused to whichever terms its function names. That is the whole machine. One plane manufactures a shared pool of product terms. The other sums selected terms into every output at once.",
  },
  {
    kind: 'para',
    text: "This is 5.4's program table, read as a fuse map. The table's inputs columns tell the AND plane which rails to fuse. Its outputs columns tell the OR plane which lines each OR gate takes. Nothing about the discipline changed between the textbook page and the banked flagship part — only the scale, and we will price that honestly in a page. The pair we will program everywhere in this lesson is the one the census arithmetic hangs on:",
  },
  {
    kind: 'equation',
    latex: "F_1 = A\\cdot B + A'\\cdot C, \\qquad F_2 = A' + B'\\cdot C",
    note: 'the teaching flagship pair — two outputs over three inputs; every census in this lesson is priced against this pair.',
  },
  {
    kind: 'para',
    text: "Count with me, because counting is the whole discipline. $F_1$ is a sum of two products, so it occupies two product lines: $A\\cdot B$ and $A'\\cdot C$. $F_2$ likewise occupies two: $A'$ and $B'\\cdot C$. The shared plane must hold the DISTINCT terms — the union of what the outputs need, not the sum of their needs. Here all four are different: $A'\\cdot C$ is a narrower term than $A'$, and neither equals $A\\cdot B$ or $B'\\cdot C$. So the plane needs exactly four product lines. That fills a four-line plane to the brim, with nothing to spare. The honest census adds one more column and specifies the teaching array as 3 inputs × 5 product terms × 2 outputs. That fifth line is not padding. It is the PLA's whole argument carried in a single slot, as the PAL rung will presently demonstrate.",
  },
  {
    kind: 'figure',
    caption:
      'The teaching PLA drawn as a fuse map. Six input rails — A, A′, B, B′, C, C′ — cross five shared product lines in the programmable AND plane. Seven filled dots tie in the four distinct terms A·B, A′·C, A′ and B′·C, and the programmable OR plane sums P1 + P2 into F1 and P3 + P4 into F2. The fifth column stands unprogrammed — the honest census’s spare slot.',
    svg: dld92PlaPlaneSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Program the teaching PLA',
    steps: [
      'Take the pair above and the 3 × 5 × 2 array of the figure. It has six input rails (A, A′, B, B′, C, C′), five product lines P1 to P5, and two OR gates F1 and F2 waiting on the right.',
      "So, fuse the AND plane line by line: P1 takes A and B; P2 takes A′ and C; P3 takes A′ alone; P4 takes B′ and C. Every other crossing on those lines stays open. A rail that is not fused simply does not exist for that term.",
      "Now, the OR plane: F1's gate is fused to P1 and P2, giving $F_1 = A\\cdot B + A'\\cdot C$. F2's gate is fused to P3 and P4, giving $F_2 = A' + B'\\cdot C$.",
      'Check the fuse count against the drawing: seven AND-plane dots (two + two + one + two) and four OR-plane dots. That is eleven programmed fuses, on a field of thirty AND sites and ten OR sites.',
      'Hence the program table is the pin map: the same table 5.4 taught, one dot per entry, with the fifth line left untouched as the census’s spare.',
    ],
    answer: 'Eleven fuses: seven in the AND plane, four in the OR plane; P5 stays blank.',
  },
  {
    kind: 'table',
    caption:
      'The teaching PLA’s program table: 1 fuses the true rail, 0 fuses the complement rail, – leaves the rail untouched; the outputs columns name each sum.',
    head: ['Product line', 'A', 'B', 'C', 'Term', 'F1', 'F2'],
    rows: [
      ['P1', '1', '1', '–', 'A·B', '1', '0'],
      ['P2', '0', '–', '1', 'A′·C', '1', '0'],
      ['P3', '0', '–', '–', 'A′', '0', '1'],
      ['P4', '–', '0', '1', 'B′·C', '0', '1'],
      ['P5', '–', '–', '–', 'spare', '0', '0'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'Pouring a pair of functions into a PLA',
    lines: [
      { code: 'for each output: write the function as a sum of products', note: 'two-level form is the array’s native tongue' },
      { code: 'collect the DISTINCT product terms across all outputs', note: 'the shared plane keeps one line per distinct term' },
      { code: 'count the lines and size the plane', note: 'four terms fill a four-line plane, so the honest census buys five' },
      { code: 'for each line, fuse the rails its term names — 1 for true, 0 for complement, – for untouched', note: 'the inputs columns of the program table' },
      { code: 'for each output, fuse its OR gate to the lines its sum names', note: 'the outputs columns' },
      { code: 'leave the spare lines untouched', note: 'growth room is capacity, not waste' },
    ],
  },
  {
    kind: 'para',
    text: "Notice what the A′ line quietly teaches: a product term does not have to name every input. P3 ignores B and C entirely — for that term they are don't-cares. So a one-literal term lives happily in a three-input plane. Which terms to form at all is the minimisation question of chapters 3 through 5: the K-map or the algebra picks the cheapest term set, and the PLA merely hosts whatever set you bring. That is why the program table, not the fuse pattern, is the real design document. It is the minimised function written in the array's own handwriting. And two different fuse maps can carry the same table.",
  },
  {
    kind: 'para',
    text: "Now the scale. The banked flagship of 5.4's extract is the 82S100-class array: 16 inputs, 48 product terms, 8 outputs. Read those numbers as a census of the machine we just built. Sixteen inputs arrive on thirty-two true-and-complement rails. Forty-eight shared product lines cross them. Eight OR gates wait on the right. Our flagship pair would cost the big part almost nothing — four of the forty-eight lines and two of the eight OR gates, leaving the plane forty-four lines deep for every other function the board needs. The program table that filled five lines fills forty-eight with the same discipline: one more column of dots, that is all.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 82S100 and the one-time fuse',
    text: 'The classic PLA flagship was a bipolar part with real fuses: programming literally blew the unwanted links open, and a mistake on line one meant a new chip. The discipline this demanded is worth admiring. The program table was checked twice, because it was the only copy of the function, and the fuse map was burned once, forever. Later eras made the fuse a stored charge that could be erased and rewritten. But the census that sizes an array is unchanged to this day: inputs, product terms, outputs — the three numbers that open every datasheet in the family.',
  },
  {
    kind: 'para',
    text: "Honesty about the price, before the next rung attacks it. Two programmable planes in series mean two fuse arrays on every input-to-output path. They mean longer shared lines driven across the whole die, and more silicon spent per function than a fixed part would ever pay. The PLA buys the most general two-level form available — arbitrary products, arbitrary sums, terms shared across every output — and pays for that generality in speed and in cost per function. 7.5's arithmetic applies without modification: every series structure a signal crosses charges its delay to the path budget, and two programmed planes are two structures. The economy is real, and so is the bill. That bill, not fashion, is what the PAL rung sets out to cut.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'AND plane',
        def: "the programmable grid where input rails cross product lines; each programmed fuse adds one literal to that line's product.",
      },
      {
        term: 'OR plane',
        def: "the programmable grid where product lines cross output gates; each programmed fuse adds one term to that output's sum.",
      },
      {
        term: 'Program table',
        def: 'the truth-table-shaped worksheet that maps a function onto a PLA’s fuses: the input columns name literals, and the output columns name sums.',
      },
      {
        term: 'Shared product term',
        def: 'a product line that any output’s OR gate may fuse to — one line serves many sums. That sharing is the PLA’s whole economy.',
      },
    ],
  },
]

// ==================== seat 92 — part-dld92-b.ts ====================

function dld92LadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  let s = ''
  s += `<line x1="130" y1="64" x2="130" y2="436" stroke="${muted}" stroke-width="2"/>`
  s += `<line x1="560" y1="64" x2="560" y2="436" stroke="${muted}" stroke-width="2"/>`
  const rungs: { y: number; tag: string; name: string; sub: string; kind: string }[] = [
    { y: 84, tag: 'rung 4', name: 'FPGA', sub: 'LUT + flip-flop sea + routing + IO + RAM/DSP', kind: 'fpga' },
    { y: 178, tag: 'rung 3', name: 'CPLD', sub: 'macrocell blocks + programmable interconnect', kind: 'cpld' },
    { y: 272, tag: 'rung 2', name: 'PAL', sub: 'programmable AND, fixed OR — cheaper, faster', kind: 'pal' },
    { y: 366, tag: 'rung 1', name: 'PLA', sub: 'both planes programmable — one plane, many ORs', kind: 'pla' },
  ]
  for (const r of rungs) {
    s += `<rect x="130" y="${r.y}" width="430" height="64" rx="8" fill="${ink}" fill-opacity="0.03" stroke="${ink}" stroke-width="1.4"/>`
    s += `<text x="150" y="${r.y + 16}" font-size="11" fill="${muted}">${r.tag}</text>`
    s += `<text x="150" y="${r.y + 37}" font-size="15" font-weight="600" fill="${ink}">${r.name}</text>`
    s += `<text x="150" y="${r.y + 53}" font-size="11" fill="${muted}">${r.sub}</text>`
    if (r.kind === 'pla') {
      for (const c of [
        { x: 424, t: 'AND' },
        { x: 490, t: 'OR' },
      ]) {
        s += `<rect x="${c.x}" y="${r.y + 20}" width="58" height="26" rx="4" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.2"/>`
        s += `<text x="${c.x + 29}" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${ink}">${c.t}</text>`
      }
    } else if (r.kind === 'pal') {
      s += `<rect x="424" y="${r.y + 20}" width="58" height="26" rx="4" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.2"/>`
      s += `<text x="453" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${ink}">AND</text>`
      s += `<rect x="490" y="${r.y + 20}" width="58" height="26" rx="4" fill="none" stroke="${muted}" stroke-width="1.2"/>`
      s += `<text x="519" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${muted}">fixed OR</text>`
    } else if (r.kind === 'cpld') {
      for (let i = 0; i < 3; i++) {
        s += `<rect x="${428 + 22 * i}" y="${r.y + 16}" width="16" height="16" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.2"/>`
      }
      s += `<rect x="424" y="${r.y + 42}" width="118" height="8" rx="2" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="1"/>`
    } else {
      for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 2; k++) {
          const tx = 430 + 20 * j
          const ty = r.y + 12 + 20 * k
          s += `<rect x="${tx}" y="${ty}" width="16" height="16" fill="${ink}" fill-opacity="0.04" stroke="${muted}" stroke-width="1"/>`
          s += `<rect x="${tx}" y="${ty}" width="16" height="6" fill="${accent}" fill-opacity="0.3"/>`
          s += `<rect x="${tx + 3}" y="${ty + 9}" width="10" height="5" fill="none" stroke="${ink}" stroke-width="1"/>`
        }
      }
    }
  }
  s += `<line x1="76" y1="400" x2="76" y2="92" stroke="${accent2}" stroke-width="1.6"/>`
  s += `<polygon points="70,96 82,96 76,84" fill="${accent2}"/>`
  s += `<text transform="rotate(-90 60 245)" x="60" y="245" text-anchor="middle" font-size="12" fill="${accent2}">the programmable element generalises</text>`
  s += `<line x1="650" y1="400" x2="650" y2="92" stroke="${accent}" stroke-width="1.6"/>`
  s += `<polygon points="644,96 656,96 650,84" fill="${accent}"/>`
  s += `<text transform="rotate(-90 636 245)" x="636" y="245" text-anchor="middle" font-size="12" fill="${accent}">logic per chip grows</text>`
  s += `<text x="360" y="456" text-anchor="middle" font-size="11.5" fill="${muted}">all four rungs still ship — the ladder is a trade, not a timeline</text>`
  return `<svg viewBox="0 0 720 470" role="img" aria-label="The programmable ladder from PLA to FPGA with each rung's programmable element highlighted"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92FracturableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  let s = ''
  s += `<text x="68" y="30" font-size="13" fill="${ink}">The fracturable pair — two 4-LUTs and a steering mux cover any 5-input function</text>`
  const ins = ['a', 'b', 'c', 'd']
  for (let i = 0; i < 4; i++) {
    const y = 100 + 20 * i
    s += `<text x="68" y="${y + 4}" font-size="12" fill="${ink}">${ins[i]}</text>`
    s += `<circle cx="92" cy="${y}" r="3" fill="${ink}"/>`
    s += `<line x1="95" y1="${y}" x2="150" y2="${y}" stroke="${muted}" stroke-width="1.2"/>`
  }
  s += `<line x1="150" y1="100" x2="150" y2="244" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="150" y1="124" x2="210" y2="124" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="150" y1="244" x2="210" y2="244" stroke="${muted}" stroke-width="1.2"/>`
  s += `<text x="180" y="114" text-anchor="middle" font-size="11.5" fill="${ink}">a b c d</text>`
  const luts = [
    { y: 96, sub: 'F0 = F(a,b,c,d,0)' },
    { y: 216, sub: 'F1 = F(a,b,c,d,1)' },
  ]
  for (const l of luts) {
    s += `<rect x="210" y="${l.y}" width="140" height="56" rx="6" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"/>`
    s += `<text x="280" y="${l.y + 22}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}">4-LUT — 16 bits</text>`
    s += `<text x="280" y="${l.y + 42}" text-anchor="middle" font-size="11" fill="${muted}">${l.sub}</text>`
  }
  s += `<polyline points="350,124 412,124 412,170 440,170" fill="none" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polyline points="350,244 412,244 412,198 440,198" fill="none" stroke="${muted}" stroke-width="1.2"/>`
  s += `<rect x="440" y="156" width="80" height="56" rx="6" fill="${ink}" fill-opacity="0.04" stroke="${ink}" stroke-width="1.5"/>`
  s += `<text x="480" y="182" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}">2:1 MUX</text>`
  s += `<text x="480" y="200" text-anchor="middle" font-size="11" fill="${muted}">steered by e</text>`
  s += `<text x="68" y="304" font-size="12" fill="${ink}">e</text>`
  s += `<circle cx="92" cy="300" r="3" fill="${ink}"/>`
  s += `<line x1="95" y1="300" x2="480" y2="300" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="480" y1="300" x2="480" y2="222" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polygon points="474,222 486,222 480,212" fill="${muted}"/>`
  s += `<text x="250" y="290" font-size="11.5" fill="${muted}">e — the steering input</text>`
  s += `<line x1="520" y1="184" x2="588" y2="184" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polygon points="588,180 588,188 598,184" fill="${muted}"/>`
  s += `<text x="612" y="189" font-size="13.5" font-weight="600" fill="${ink}">F</text>`
  s += `<text x="68" y="348" font-size="12" fill="${ink}">Shannon expansion on the fifth input: F = e′·F0 + e·F1</text>`
  s += `<text x="68" y="372" font-size="11.5" fill="${muted}">the pair spends 32 configuration bits — the count a true 5-LUT needs; a 6-LUT re-slices its 64 bits the same way</text>`
  return `<svg viewBox="0 0 720 400" role="img" aria-label="Two four-input LUTs feeding a two-to-one mux steered by the fifth input"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92b: Block[] = [
  {
    kind: 'heading',
    text: 'The PAL rung: programmable AND, fixed OR',
  },
  {
    kind: 'para',
    text: 'The PAL keeps the PLA’s first grid and deletes the second one’s freedom. Think of it as a worksheet with the answer blanks glued shut. The AND plane remains a sea of programmable crossings, but each output’s OR gate is now wired at manufacture to a fixed allotment of product lines — the metal, not a fuse map, decides which terms each output may ever see. One plane to program instead of two. Shorter wires. A smaller die. The PAL is cheaper and faster than the PLA it economises, and for a very large class of functions nobody misses what was deleted. The name says it precisely: a programmable array logic part is an array whose logic is half bought, half poured.',
  },
  {
    kind: 'para',
    text: 'The census of our flagship pair shows exactly what was lost. On a PAL, F1 gets its own slots and F2 gets its own — two and two, four slots in all, and the pair fits with every slot used. But the fit is brittle. Suppose F2 grew a third product term while F1 still needed only one. The fixed allotment is helpless, because F2’s extra term has nowhere to go while F1’s unused capacity sits stranded on the wrong output. The PLA shrugs at the same change — the shared plane holds the union of terms, so the growth lands in the fifth column, which is precisely why the honest census bought it. Product terms are not shared across outputs on a PAL. That single sentence is the whole trade.',
  },
  {
    kind: 'table',
    caption: 'The PLA–PAL trade, stated once.',
    head: ['The question', 'PLA', 'PAL'],
    rows: [
      ['What is programmable?', 'the AND plane and the OR plane', 'the AND plane only — the OR wiring is fixed at manufacture'],
      ['Product-term sharing?', 'yes — one shared plane serves every output', 'no — each output sees only its allotted slots'],
      ['Path speed', 'two programmed planes in series — the slower rung', 'one programmed plane, shorter wires — faster'],
      ['Cost per function', 'two fuse arrays — dearer silicon', 'one fuse array — cheaper'],
      ['Where it wins', 'wide two-level logic whose outputs share terms', 'fixed-shape sums of products, cheap and fast at volume'],
    ],
  },
  {
    kind: 'para',
    text: 'One refinement kept the PAL idea alive through generations of parts: make the **macrocell** programmable. The output cell — the OR tap, an optional flip-flop, a polarity choice, and a feedback path back into the AND plane — became itself a small configuration word. And the blown fuse became an electrically erasable stored charge, so the part could be reprogrammed instead of thrown away. Generic array logic, the GAL, is remembered for exactly this move: not a new logic architecture, but a PAL whose output cell forgives you. The macrocell, born here, is the atom the next rung will copy by the dozen.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The macrocell borrows a register',
    text: 'The moment an optional flip-flop sits inside the output cell, 6.1’s device list becomes a catalogue of configuration choices: registered or combinational, true or complemented polarity, feedback from the pin or from the flop. Sequential design stops being a separate chip family. A counter’s next-state equations from 6.4 — one flip-flop per state bit, feedback wired through the plane — collapse onto one macrocell per bit. And the state machine of 6.3 becomes a routing decision rather than a board full of parts.',
  },
  {
    kind: 'heading',
    text: 'The CPLD rung: many PALs on one chip',
  },
  {
    kind: 'para',
    text: 'Scale the PAL idea past one output bank and you reach the third rung. Picture a street of small PAL houses, with roads between them you can re-draw at will. A **CPLD** is several PAL-family macrocell blocks fabricated on one die, plus the new programmable thing: an **interconnect** that can wire any block’s output to any block’s inputs. Each block keeps its AND-OR speed and structure — the rung below is not discarded, it is replicated — and the interconnect adds the PLA’s old trick at a different level. Where the PLA shared product terms between OR gates, the CPLD shares whole functions between blocks, routing decoder outputs and state registers wherever the design wants them.',
  },
  {
    kind: 'para',
    text: "This is where the register earns its keep. A CPLD macrocell is a PAL slice with 6.1's flip-flop inside. The combinational cloud of 7.4's register-transfer view becomes the block's AND-OR plane, and the register becomes the macrocell's flop. A 3-bit up counter maps onto three macrocells exactly. 6.4's next-state equations $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ are three sums of products, one per bit, and the interconnect closes the loop from each Q back into the planes. What 7.1 called a register, the CPLD calls a column of macrocells. The state machine that once needed a chip boundary now needs a routing choice.",
  },
  {
    kind: 'para',
    text: 'The honest verdict on the rung: CPLDs win at glue logic and wide fan-in decoding. A macrocell’s wide AND plane eats a wide address decoder in one pass. The paths are short and predictable — 7.5’s budget arithmetic stays honest because the interconnect’s delays are few and known, which is also why 8.2’s hazard discipline remains tractable here. When a board needs a handful of interfaces glued, a bus decoded, a reset sequenced — logic that is wide, shallow and timing-critical — the CPLD is still the right rung, and it still ships in enormous volume.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The interconnect is the rung’s real invention',
    text: 'A CPLD is not “a bigger PAL” any more than a city is “a bigger house”. The blocks are deliberately small and fast. What is new is that every block output is also a routing resource — any output can feed any input across the die. The third rung is the first where the wires, not the gates, are the scarce resource the tools fight over. The FPGA rung will raise that fact to a whole discipline.',
  },
  {
    kind: 'heading',
    text: 'The FPGA rung: the LUT law',
  },
  {
    kind: 'para',
    text: 'The fourth rung changes the logic itself. A macrocell computes sums of products because its AND-OR structure cannot compute anything else. A **look-up table** computes whatever its memory says. The idea is 5.4’s ROM, shrunk to a single cell: a ROM holding an n-input function’s table has $2^n$ words, and a 4-input function needs 16 words — exactly the 16 **configuration bits** of a 4-LUT. The same sixteen words that were once a memory part are now one logic cell. State the law for every k and you have the arithmetic of the whole rung: the bits are the function, the silicon is bought, and the pouring is data.',
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: '\\text{configuration bits} = 2^{k}',
    note: 'a k-input LUT is a $2^k$-bit SRAM holding the truth table — a 2-LUT: 4 bits, a 4-LUT: 16 bits, a 6-LUT: 64 bits — read out by a mux tree of $2^k - 1$ two-input muxes steered by the inputs.',
  },
  {
    kind: 'derivation',
    title: 'Why the LUT law holds',
    statement:
      'A k-input LUT must hold any Boolean function of k inputs and present one selected bit of it at the output. Count what that takes, one resource at a time.',
    steps: [
      {
        label: 'Count the rows',
        formula: '2^{k}',
        explanation: 'A truth table of a k-input function has $2^k$ rows — one per input combination, as every K-map since chapter 3 has shown.',
      },
      {
        label: 'Store one bit per row',
        formula: '\\text{bits} = 2^{k}',
        explanation: 'Each row’s output value is a single bit, so the whole function is a $2^k$-bit column: 4 bits at k = 2, 16 at k = 4, 64 at k = 6.',
      },
      {
        label: 'Select the addressed row',
        formula: '2^{k} \\text{ to } 1',
        explanation: 'The inputs, read as a binary word, must pick one cell of that column — a $2^k$-to-1 selection, no more and no less.',
      },
      {
        label: 'Build the selector from pairs',
        formula: '2^{k} - 1 \\text{ muxes}',
        explanation: 'A binary tree of two-input muxes halves the candidates at each level: for k = 4 the stages hold 8, 4, 2 and 1 muxes, totalling 15 — the readout census.',
      },
    ],
    result:
      'A k-input LUT is $2^k$ configuration bits plus $2^k - 1$ two-input muxes: 4 bits and 3 muxes at k = 2, 16 and 15 at k = 4, 64 and 63 at k = 6. The cell count and the mux count differ by exactly one.',
  },
  {
    kind: 'figure',
    caption:
      'The anatomy of a 4-LUT. Sixteen SRAM cells hold the odd-parity column — one bit per truth-table row — and a tree of 8 + 4 + 2 + 1 = 15 two-input muxes, steered by A0, A1, A2 and A3, reads out the addressed cell. The success-coloured path traces the readout for the address 1011: cell c[11] is selected and the output settles at 1.',
    svg: dld92LutAnatomySvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bit-count arithmetic on a 6-LUT',
    steps: [
      'Take a 6-LUT and apply the law: $2^6 = 64$ configuration bits, one per truth-table row, and $2^6 - 1 = 63$ two-input muxes to steer the readout — stages of 32, 16, 8, 4, 2 and 1.',
      'So the ladder of sizes reads: a 2-LUT holds 4 bits behind 3 muxes; a 4-LUT holds 16 behind 15; the 6-LUT holds 64 behind 63. The bit count doubles with each input. The mux count is always exactly one less than the cell count.',
      'Now price the other side — how many functions there are to hold. The census of Boolean functions counts $2^{2^k}$ of them: k = 2 gives 16, k = 3 gives 256, k = 4 gives 65,536, and each extra input squares the catalogue — $256 = 16^2$ and $65{,}536 = 256^2$.',
      'Check the imbalance, because it is the rung’s whole economy: adding an input doubles the bits a LUT must hold, but it squares the functions it might be asked to hold. At k = 4, the 16-bit column is one of 65,536 possible columns.',
      'Hence the LUT pays for generality in memory, not in gate structure: one cell design, reprogrammed, covers the entire catalogue one function at a time.',
    ],
    answer: 'A 6-LUT: 64 bits and 63 muxes; the 4-LUT’s 16 bits are one column out of 65,536.',
  },
  {
    kind: 'formula',
    name: 'The function census',
    latex: '2^{2^{k}}',
    note: 'Boolean functions of k inputs number $2^{2^k}$ — 16 at k = 2, 256 at k = 3, 65,536 at k = 4; a single 4-LUT can hold any one of them at a time.',
  },
  {
    kind: 'para',
    text: 'Watch the readout do 5.2’s mux law four times over. A 4-to-1 mux, its selects driven by two inputs and its data pins wired to constants, implements any function of two variables — sixteen functions from one wiring. The 4-LUT is the same construction with the ladder climbed: a 16-to-1 selection, built as a tree of fifteen 2-to-1 muxes, steered by all four inputs at once, with the constants promoted to a writable column of SRAM. Illustration 3 traces one address all the way through the anatomy figure. Then the tree stops being a diagram and becomes a mechanism.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Trace one readout of the 4-LUT',
    steps: [
      'Take the anatomy figure’s column: the cells are loaded with the 4-input odd-parity function, $F = A_3 \\oplus A_2 \\oplus A_1 \\oplus A_0$, so cell c[i] holds 1 exactly when the binary spelling of i contains an odd number of 1s. The column reads 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0 from c[0] to c[15].',
      'So apply the word $A_3 A_2 A_1 A_0 = 1011$: read as a binary address it selects cell c[11], whose bit is 1 — three of the four inputs are high, an odd count.',
      'Now walk the tree of the figure: $A_0 = 1$ makes every leaf mux take its odd-numbered input, so the sixth leaf — the one serving c[10] and c[11] — passes c[11]’s 1; $A_1 = 1$ picks the second input of the third stage-2 mux, which that leaf feeds; $A_2 = 0$ takes the first input of the second stage-3 mux, the one our stage-2 mux feeds; and $A_3 = 1$ settles the final mux on its second input.',
      'Check: four steered choices — 1, 1, 0, 1 — walk the path c[11] → leaf 6 → stage-2 mux 3 → stage-3 mux 2 → the final mux → F, and the output is 1, the odd parity of three high inputs.',
      'Hence the census made visible: the tree is a 16-to-1 mux built from fifteen 2-to-1 muxes, and the inputs are its select lines — the mux law of 5.2, cascaded.',
    ],
    answer: 'F = 1 — the odd parity of 1011, delivered by four mux choices in sequence.',
  },
  {
    kind: 'algorithm',
    title: 'Reading a k-LUT',
    lines: [
      { code: 'word ← the k inputs, most significant first', note: 'A3 A2 A1 A0 = 1011 spells the word eleven' },
      { code: 'cell ← SRAM[word]', note: 'the addressed configuration bit — c[11] above' },
      { code: 'level ← the leaf muxes', note: 'the widest stage, half the cell count' },
      { code: 'while the level holds more than one mux:', note: 'each pass halves the candidates' },
      { code: '  steer every mux by its input bit', note: 'A0 first at the leaves, the MSB at the final mux' },
      { code: '  level ← the muxes it feeds', note: '8 → 4 → 2 → 1 for the 4-LUT' },
      { code: 'return the last mux’s output', note: 'the selected cell’s bit, at F' },
    ],
    note: 'The 4-LUT walks 8 + 4 + 2 + 1 = 15 muxes; the 6-LUT walks 63. The loop runs k times, once per input.',
  },
  {
    kind: 'para',
    text: 'Sit with that census for a moment, because it is the philosophical hinge of the chapter. A 4-input function IS a 16-bit number — the column — and loading a LUT is nothing but writing that number into SRAM. There are 65,536 possible columns, and the fabric does not care which one arrives. In five-year-old words: a LUT is a little answer book with 16 lines. You write the answers once. The inputs just pick which line to read out. The same cell is a NAND gate in the morning and a BCD decoder in the afternoon. Reconfiguration is just rewriting a number. Lower rungs poured fuse choices. This rung pours the function itself, and the function has become small enough to fit in a register.',
  },
  {
    kind: 'para',
    text: "One more census closes the rung's arithmetic: the **fracturable pair**. Two 4-LUTs feeding one 2:1 mux, steered by a fifth input e, implement any 5-input function. The argument is Shannon's expansion — the mux law one last time — with the fifth input split out: $F = e'\\cdot F_0 + e\\cdot F_1$, where $F_0 = F(a,b,c,d,0)$ and $F_1 = F(a,b,c,d,1)$ are the two cofactors. Each is an ordinary 4-input function, so each is at home in one 4-LUT. The pair spends $16 + 16 = 32$ bits — exactly what a true 5-LUT would hold. And a 6-LUT's 64 bits re-slice the same way into two 5-LUTs sharing one configuration memory: the standard 6-LUT-as-two-5-LUTs split that makes the part fracturable. One die, chosen by configuration: a single 6-input function, or two 5-input functions and a mux.",
  },
  {
    kind: 'para',
    text: "Wrap the LUT with its register and you have the fabric's atom, the **basic logic element**. A **BLE** is one LUT plus 6.1's D flip-flop, so every site can be combinational or registered, and the 7.1 register of old is now one configuration choice among thousands of neighbours. Around that atom grows the **fabric** itself — a sea of BLEs in a programmable routing grid, ringed by IO blocks, with **block RAM** and **DSP slices** waiting at the edges for the tables and multipliers that would smother a LUT sea. The census of what is programmable has quietly become everything: each LUT's bits, each flip-flop's use, every routing switch, every IO's direction.",
  },
  {
    kind: 'list',
    items: [
      'the BLE sea — one LUT plus one flip-flop per site, combinational or registered by choice;',
      'the programmable routing — wires and switch points between every neighbour, configured by the bitstream;',
      'the IO blocks — pads whose direction and standard are configuration, not solder;',
      'block RAM — memory columns for the tables and buffers that would drown a LUT sea;',
      'DSP slices — hard arithmetic beside the sea for the multipliers LUTs do badly.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'The FPGA fabric census. A sea of BLE tiles — each a LUT strip over a flip-flop — fills a grid of routing channels with switch points at the crossings, while IO blocks ring the die and block RAM and DSP slices wait at the edge of the sea. One routed net is drawn from tile to tile to show the channels at work.',
    svg: dld92FabricSvg(),
  },
  {
    kind: 'para',
    text: 'Notice what the fabric does to the design act itself. On the lower rungs you bought structure — a plane, a macrocell, an interconnect — and poured a fuse map into its gaps. On the fourth rung the structure is uniform and the function is a **bitstream**: a file of configuration bits, poured through the flow 9.3 will walk station by station, from HDL to placed-and-routed netlist. 9.1’s two readers return here in force. The simulator asks whether the HDL behaves. The synthesiser asks what it costs in LUTs. And both answers are priced in this section’s census — bits, muxes, cells. Even 8.2’s hazards have not left; they moved into the routing sea, where static timing analysis catches them at a scale no oscilloscope could.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Generality is not free',
    text: 'A 6-LUT spends 64 configuration bits and a six-level mux tree on a function a PAL might have finished with two product terms and one plane. The fabric’s answer is honest arithmetic: a BLE site is cheap because millions of them ship, and the mapping tools pack functions to fit. But the rung’s speed story is exactly this trade. It is why the wide decoder stayed a CPLD job, and why the ladder keeps all four rungs alive.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Look-up table (LUT)',
        def: 'a small SRAM of $2^k$ bits holding a k-input function’s truth table, read out by a mux tree steered by the inputs.',
      },
      {
        term: 'Readout tree',
        def: 'the $2^k - 1$ two-input muxes that select one configuration bit: 15 muxes for a 4-LUT, 63 for a 6-LUT.',
      },
      {
        term: 'Fracturable pair',
        def: 'two 4-LUTs and a steering 2:1 mux that together implement any 5-input function; a 6-LUT splits into two 5-LUTs the same way, sharing its 64 bits.',
      },
      {
        term: 'Basic logic element (BLE)',
        def: 'the fabric’s atom: one LUT plus a flip-flop, so each site can be combinational or registered.',
      },
      {
        term: 'Fabric',
        def: 'the FPGA’s whole census: the BLE sea, the programmable routing, the IO blocks, block RAM and DSP slices.',
      },
      {
        term: 'Block RAM',
        def: 'dedicated memory on the fabric, used for tables and buffers too wide for LUTs.',
      },
    ],
  },
]

// ==================== seat 92 — part-dld92-c.ts ====================

function dld92FabricSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  let s = ''
  s += `<rect x="70" y="60" width="600" height="340" rx="10" fill="none" stroke="${ink}" stroke-width="1.6"/>`
  s += `<text x="68" y="30" font-size="13" fill="${ink}">The FPGA fabric — a sea of BLEs in a programmable routing grid</text>`
  s += `<text x="86" y="82" font-size="11.5" fill="${muted}">the FPGA die</text>`
  const pitch = 36
  for (let j = 0; j < 10; j++) {
    for (let k = 0; k < 7; k++) {
      const x = 100 + pitch * j
      const y = 100 + pitch * k
      s += `<rect x="${x}" y="${y}" width="24" height="24" rx="3" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1"/>`
      s += `<rect x="${x}" y="${y}" width="24" height="9" fill="${accent}" fill-opacity="0.28"/>`
      s += `<rect x="${x + 5}" y="${y + 13}" width="14" height="7" fill="none" stroke="${ink}" stroke-width="1"/>`
    }
  }
  for (let m = 0; m < 6; m++) {
    s += `<line x1="96" y1="${130 + pitch * m}" x2="452" y2="${130 + pitch * m}" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let n = 0; n < 9; n++) {
    s += `<line x1="${130 + pitch * n}" y1="96" x2="${130 + pitch * n}" y2="344" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let n = 0; n < 9; n++) {
    for (let m = 0; m < 6; m++) {
      s += `<rect x="${127 + pitch * n}" y="${127 + pitch * m}" width="6" height="6" fill="${accent}" fill-opacity="0.55"/>`
    }
  }
  s += `<polyline points="184,160 184,166 346,166 346,202 292,202 292,208" fill="none" stroke="${success}" stroke-width="2"/>`
  s += `<circle cx="184" cy="160" r="3" fill="${success}"/>`
  s += `<circle cx="292" cy="208" r="3" fill="${success}"/>`
  for (let k = 0; k < 6; k++) {
    const y = 110 + 38 * k
    for (const x of [74, 648]) {
      s += `<rect x="${x}" y="${y}" width="18" height="26" rx="3" fill="${ink}" fill-opacity="0.08" stroke="${ink}" stroke-width="1"/>`
      s += `<text x="${x + 9}" y="${y + 17}" text-anchor="middle" font-size="11" fill="${ink}">IO</text>`
    }
  }
  s += `<rect x="470" y="100" width="170" height="72" rx="6" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.5"/>`
  s += `<text x="555" y="134" text-anchor="middle" font-size="13" fill="${ink}">block RAM</text>`
  s += `<text x="555" y="156" text-anchor="middle" font-size="11" fill="${muted}">wide tables, buffers</text>`
  s += `<rect x="470" y="190" width="170" height="56" rx="6" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="555" y="214" text-anchor="middle" font-size="12.5" fill="${ink}">DSP slice</text>`
  s += `<text x="555" y="232" text-anchor="middle" font-size="11" fill="${muted}">fast arithmetic</text>`
  s += `<rect x="470" y="258" width="170" height="56" rx="6" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="555" y="282" text-anchor="middle" font-size="12.5" fill="${ink}">DSP slice</text>`
  s += `<text x="555" y="300" text-anchor="middle" font-size="11" fill="${muted}">fast arithmetic</text>`
  s += `<text x="274" y="374" text-anchor="middle" font-size="11.5" fill="${muted}">the BLE sea — each tile pairs a LUT strip with a flip-flop</text>`
  s += `<rect x="70" y="424" width="16" height="16" fill="${ink}" fill-opacity="0.04" stroke="${muted}" stroke-width="1"/>`
  s += `<rect x="70" y="424" width="16" height="6" fill="${accent}" fill-opacity="0.3"/>`
  s += `<text x="94" y="436" font-size="11.5" fill="${muted}">BLE = LUT + flip-flop</text>`
  s += `<rect x="250" y="428" width="6" height="6" fill="${accent}" fill-opacity="0.55"/>`
  s += `<text x="262" y="436" font-size="11.5" fill="${muted}">routing switch</text>`
  s += `<line x1="400" y1="432" x2="422" y2="432" stroke="${success}" stroke-width="2"/>`
  s += `<circle cx="400" cy="432" r="2.5" fill="${success}"/>`
  s += `<text x="428" y="436" font-size="11.5" fill="${muted}">one routed net</text>`
  return `<svg viewBox="0 0 700 480" role="img" aria-label="The FPGA fabric with a BLE sea, routing grid, IO blocks, block RAM and DSP slices"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92RungCompareSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  let s = ''
  s += `<text x="68" y="30" font-size="13" fill="${ink}">Two PLAs of the same rung — the banked flagship and the teaching array</text>`
  s += `<text x="68" y="58" font-size="12.5" fill="${ink}">the 82S100-class flagship — 16 × 48 × 8</text>`
  s += `<text x="420" y="58" font-size="12.5" fill="${ink}">our teaching array — 3 × 5 × 2</text>`
  s += `<rect x="110" y="88" width="93" height="212" fill="${accent}" fill-opacity="0.06"/>`
  s += `<rect x="250" y="88" width="63" height="212" fill="${accent2}" fill-opacity="0.06"/>`
  for (let i = 0; i < 32; i++) {
    s += `<line x1="${110 + 3 * i}" y1="88" x2="${110 + 3 * i}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let j = 0; j < 48; j++) {
    s += `<line x1="96" y1="${88 + 4.5 * j}" x2="330" y2="${88 + 4.5 * j}" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let i = 0; i < 8; i++) {
    s += `<line x1="${250 + 9 * i}" y1="88" x2="${250 + 9 * i}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (const j of [0, 4, 9, 15, 22, 30, 41, 47]) {
    s += `<circle cx="${110 + 3 * (j % 16)}" cy="${88 + 4.5 * j}" r="2.4" fill="${accent}"/>`
  }
  s += `<line x1="226" y1="82" x2="226" y2="308" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>`
  s += `<line x1="110" y1="78" x2="203" y2="78" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="110" y1="74" x2="110" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="203" y1="74" x2="203" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="156" y="72" text-anchor="middle" font-size="11" fill="${muted}">32 rails</text>`
  s += `<line x1="250" y1="78" x2="313" y2="78" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="250" y1="74" x2="250" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="313" y1="74" x2="313" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="281" y="72" text-anchor="middle" font-size="11" fill="${muted}">8 outputs</text>`
  s += `<text x="213" y="326" text-anchor="middle" font-size="11.5" fill="${ink}">AND plane: 32 rails × 48 lines = 1,536</text>`
  s += `<text x="275" y="346" text-anchor="middle" font-size="11.5" fill="${ink}">OR plane: 48 lines × 8 outputs = 384</text>`
  const rails: { x: number; t: string }[] = [
    { x: 430, t: 'A' },
    { x: 446, t: 'A′' },
    { x: 462, t: 'B' },
    { x: 478, t: 'B′' },
    { x: 494, t: 'C' },
    { x: 510, t: 'C′' },
  ]
  const pts: { y: number; label: string; dots: string[] }[] = [
    { y: 110, label: 'P1', dots: ['A', 'B'] },
    { y: 150, label: 'P2', dots: ['A′', 'C'] },
    { y: 190, label: 'P3', dots: ['A′'] },
    { y: 230, label: 'P4', dots: ['B′', 'C'] },
    { y: 270, label: 'P5', dots: [] },
  ]
  const outs: { x: number; t: string; sum: string[] }[] = [
    { x: 560, t: 'F1', sum: ['P1', 'P2'] },
    { x: 590, t: 'F2', sum: ['P3', 'P4'] },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="88" x2="${r.x}" y2="282" stroke="${muted}" stroke-width="1"/>`
    s += `<text x="${r.x}" y="80" text-anchor="middle" font-size="11" fill="${muted}">${r.t}</text>`
  }
  for (const p of pts) {
    const spare = p.dots.length === 0
    s += `<line x1="420" y1="${p.y}" x2="640" y2="${p.y}" stroke="${spare ? muted : ink}" stroke-width="1.4"${spare ? ' stroke-dasharray="4 3"' : ''}/>`
    s += `<text x="414" y="${p.y + 4}" text-anchor="end" font-size="11" fill="${spare ? muted : ink}">${p.label}</text>`
  }
  for (const r of rails) {
    for (const p of pts) {
      s += p.dots.includes(r.t)
        ? `<circle cx="${r.x}" cy="${p.y}" r="3.5" fill="${accent}"/>`
        : `<circle cx="${r.x}" cy="${p.y}" r="2.5" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  for (const o of outs) {
    s += `<line x1="${o.x}" y1="96" x2="${o.x}" y2="286" stroke="${muted}" stroke-width="1"/>`
    s += `<polygon points="${o.x - 4},286 ${o.x + 4},286 ${o.x},298" fill="${muted}"/>`
    s += `<text x="${o.x}" y="316" text-anchor="middle" font-size="11.5" fill="${ink}">${o.t}</text>`
  }
  for (const o of outs) {
    for (const p of pts) {
      s += o.sum.includes(p.label)
        ? `<circle cx="${o.x}" cy="${p.y}" r="3.5" fill="${accent}"/>`
        : `<circle cx="${o.x}" cy="${p.y}" r="2.5" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  s += `<text x="530" y="344" text-anchor="middle" font-size="11.5" fill="${ink}">6 rails × 5 lines = 30 sites</text>`
  s += `<text x="530" y="362" text-anchor="middle" font-size="11.5" fill="${ink}">5 lines × 2 ORs = 10 sites</text>`
  s += `<text x="530" y="380" text-anchor="middle" font-size="11.5" fill="${ink}">40 programmable sites in all</text>`
  s += `<text x="380" y="414" text-anchor="middle" font-size="11.5" fill="${muted}">same rung, two scales: 1,920 sites against 40 — the flagship carries 48 times the teaching array’s sites</text>`
  return `<svg viewBox="0 0 760 440" role="img" aria-label="The 82S100 class sixteen by forty-eight by eight PLA beside the three by five by two teaching array"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92c: Block[] = [
  {
    kind: 'heading',
    text: 'The ladder census, and the honest close',
  },
  {
    kind: 'para',
    text: 'Four rungs, one question, and now one table. Set the architectures side by side and the ladder reads as a sequence of answers to “what is programmable?”. The PLA says both planes. The PAL says one. The CPLD says the wiring between blocks. The FPGA says the truth tables themselves. Keep the census rather than the folklore: it is the honest version of a hundred marketing slides, and every entry in it is a number or a claim this lesson has already earned.',
  },
  {
    kind: 'table',
    caption: 'The programmable ladder census — one row per rung.',
    head: ['Rung', 'Programmable element', 'Speed character', 'Density', 'Where it still wins'],
    rows: [
      [
        'PLA',
        'both planes — fuses in the AND and the OR grid',
        'two programmed planes in series; the general two-level rung',
        'low — tens of shared product lines',
        'wide two-level logic whose outputs share terms',
      ],
      [
        'PAL',
        'the AND plane only; the OR allotment is fixed metal',
        'one plane, short wires — cheaper and faster',
        'low',
        'fixed-shape sums of products at volume',
      ],
      [
        'CPLD',
        'macrocell blocks plus the interconnect between them',
        'fast, predictable paths — glue speed',
        'mid — many blocks on one die',
        'glue logic and wide fan-in decoding',
      ],
      [
        'FPGA',
        'LUT configuration bits, routing switches, IO and RAM/DSP choices',
        'a mux-tree readout on every path; density over raw speed',
        'high — a sea of BLEs',
        'big irregular designs; anything needing block RAM or DSP slices',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The honest footnotes matter more than the table. First, the ladder is not a timeline: all four rungs ship today, and a single board can carry three of them at once — an FPGA for the heavy logic, a CPLD beside it gluing and decoding, and a compact array part holding a fixed function where volume and price argue for it. Second, the rungs nest. The CPLD’s blocks are PAL-family macrocells. The FPGA’s BLEs are look-up tables wrapped with registers. Even the 82S100’s census language — inputs, product terms, outputs — still sizes every datasheet in the family. Third, the trade is real in both directions: climb for scope, descend for speed and predictability. Nobody on this ladder is anybody else’s boss.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ladder is a trade, not a timeline',
    text: 'Do not read the four rungs as generations with winners. The PLA’s shared plane still wins when many outputs must share an expensive pool of product terms. The PAL still wins cheap, fast, fixed sums. The CPLD still wins wide decoding with predictable timing. The FPGA wins whenever the design outgrows all of the above. Choosing a rung is an engineering decision about what should be programmable — not an upgrade ritual.',
  },
  {
    kind: 'para',
    text: 'The ladder also closes the chapter’s opening promise. 9.1 gave you the HDL in which a function is described. This lesson gave you the fabric it will be poured into. 9.3 walks the pouring itself — the seven stations from HDL elaboration to bitstream — and prices the mapping arithmetic: how a full adder’s two equations become two 4-LUTs, how a carry chain’s depth is what the timing analyser walks, how 7.5’s budget becomes static analysis. Chapter 10 climbs one more level over exactly this fabric — the register-level machine — and computer organisation builds its whole data path from the LUTs and carry chains introduced here. Even 8.2’s hazards reappear, tamed: the fabric’s routed wires have delay, and the flow’s timing analysis is hazard discipline at industrial scale.',
  },
  {
    kind: 'para',
    text: 'So end where the lesson began: the chip is bought first, and the function arrives later, as data. On the bottom rung the data is a fuse map — dots on a program table, one per crossing, eleven of them for our flagship pair. On the top rung the data is the column — sixteen bits, one of 65,536, written into a cell that does not care which. Between those two rungs lies the whole idea of programmable logic: structure becomes a commodity, and the engineer’s product becomes the number that is poured in. That is why the census arithmetic — $2^k$ bits, $2^k - 1$ muxes, $2^{2^k}$ functions, 4, 16, 64 — is worth carrying in your head. It is the price list of the modern craft.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on the ladder',
    text: 'Two pieces of this lesson are repeat marks in the exam’s Digital Logic section. First, the LUT arithmetic: given k, produce $2^k$ bits and $2^k - 1$ readout muxes — and inverted, given 64 bits name k = 6; given 15 muxes name the four inputs. Second, the plane distinction: a PLA programs both planes and shares product terms, while a PAL programs only the AND plane and strands unused slots — the question usually hides in a sizing story like our flagship pair. Practise both until the census is reflex.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A 6-input LUT is configured by loading its SRAM cells. How many configuration bits does it hold, and how many two-input muxes steer its readout?',
        options: [
          '32 bits and 31 muxes',
          '48 bits and 47 muxes',
          '12 bits and 6 muxes',
          '64 bits and 63 muxes',
          '64 bits and 64 muxes',
        ],
        answer: 3,
        explain:
          'The LUT law gives $2^6 = 64$ bits — one per truth-table row — and the readout census gives $2^6 - 1 = 63$ two-input muxes, in stages of 32, 16, 8, 4, 2 and 1. “32 bits and 31 muxes” is the 5-LUT’s census, $2^5$ all the way down. “48 and 47” matches no LUT at all — 48 is the 82S100’s product-term count, not a power of two. “12 and 6” confuses bits with inputs. And “64 and 64” forgets that the tree needs one fewer mux than it has cells — the final mux consumes the last pair, leaving 63.',
      },
      {
        q: 'The teaching pair $F_1 = A\\cdot B + A\'\\cdot C$ and $F_2 = A\' + B\'\\cdot C$ is poured into one PLA. How many distinct product terms must the shared AND plane actually provide?',
        options: [
          '2 — one per output',
          '3 — the term $A\'$ can stand in for $A\'\\cdot C$',
          '5 — the honest census size of the array',
          '4 — the terms $A\\cdot B$, $A\'\\cdot C$, $A\'$ and $B\'\\cdot C$',
          '6 — three terms per output',
        ],
        answer: 3,
        explain:
          'Each output needs two product terms, and all four are distinct. A shared plane reuses whole product lines, not fragments, so $A\'\\cdot C$ cannot double for $A\'$ — it is a narrower term with its own line. The union is therefore four, which exactly fills a four-line plane. The honest census then buys the fifth slot that makes the array a 3-input × 5-product-term × 2-output part. “2” invents one term per output. “3” is the trap of merging $A\'$ into $A\'\\cdot C$. “5” quotes the array’s size rather than the pair’s need. “6” double-counts both outputs.',
      },
      {
        q: 'How many two-input multiplexers read out a 4-LUT, and what steers them?',
        options: [
          '15 — the four inputs steer a tree of 8 + 4 + 2 + 1 muxes',
          '16 — one mux per SRAM cell',
          '4 — one mux per input, taken in sequence',
          '63 — the 6-LUT’s readout census',
          '31 — a 5-LUT’s readout census',
        ],
        answer: 0,
        explain:
          'The readout is a 16-to-1 selection, and a binary tree of two-input muxes that selects 1 of 16 needs $2^4 - 1 = 15$ muxes — stages of 8, 4, 2 and 1, steered by the four inputs one level at a time. “16” confuses cells with muxes: each cell is data, not a selector. “4” counts the steering inputs, not the muxes they steer. “63” and “31” are the readout censuses of the 6-LUT and a 5-LUT respectively — one and two sizes up the ladder from the part asked about.',
      },
      {
        q: 'Which sentence states the PAL’s trade exactly?',
        options: [
          'Both planes are programmable, and product terms are shared across outputs',
          'The AND plane is programmable and the OR plane is fixed, so each output sees only its allotted product terms',
          'The OR plane is programmable and the AND plane is fixed, so sums are poured but terms are wired',
          'Neither plane is programmable — only the wires between fixed macrocells are',
          'Both planes are programmable, but only one of them may be used at a time',
        ],
        answer: 1,
        explain:
          'The PAL is the PLA with the OR plane’s freedom deleted. You program the AND crossings while each output’s OR gate is wired at manufacture to a fixed allotment of product lines — cheaper and faster, but terms are not shared and unused slots on one output are stranded. Option 0 is the PLA, stated twice over. Option 2 inverts the rung: no shipped family fixes the AND plane and programs the OR. Option 3 describes no PLD — even the CPLD’s macrocell blocks keep programmable AND planes, and its new programmable piece is the interconnect. Option 4 is a fiction: “both planes programmable” is precisely what the PAL economises away.',
      },
      {
        q: 'Two 4-LUTs whose outputs feed a 2:1 mux steered by a fifth input e implement —',
        options: [
          'any 6-input function, because the two LUTs see six inputs between them',
          'only 5-input functions already written in sum-of-products form',
          'any 5-input function — load the two cofactors on e and let the mux choose',
          'exactly two independent 4-input functions and nothing else',
          'any 5-input function, but only when e is the last input to arrive',
        ],
        answer: 2,
        explain:
          'This is Shannon’s expansion wired up: $F = e\'\\cdot F_0 + e\\cdot F_1$ with $F_0 = F(a,b,c,d,0)$ and $F_1 = F(a,b,c,d,1)$ — two ordinary 4-input functions, each at home in one 4-LUT, chosen by the mux. The pair therefore covers any 5-input function using $16 + 16 = 32$ configuration bits, the same count a true 5-LUT needs. Option 0 is wrong because each LUT still sees only four inputs — the mux steers, it does not widen. Option 1 underrates the LUT, which holds any 4-input function, sum-of-products or not. Option 3 underrates the pair: two independent 4-input functions is what it does with the mux unused, not all it can do. Option 4 confuses an implementability fact with a timing preference — the split works whatever order the inputs arrive in.',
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
            q: 'The size ladder. For a 2-LUT, a 4-LUT and a 6-LUT, state (a) how many configuration bits each holds, and (b) how many two-input muxes steer each readout.',
            solution: [
              'Take the LUT law: a k-input LUT holds $2^k$ bits, so the three parts hold $2^2 = 4$, $2^4 = 16$ and $2^6 = 64$ bits.',
              'So the readout census gives $2^k - 1$ two-input muxes apiece: $4 - 1 = 3$, $16 - 1 = 15$ and $64 - 1 = 63$.',
              'Check the 4-LUT’s stages: 8 + 4 + 2 + 1 = 15 — exactly one fewer than its cells, as the tree law demands.',
              'Hence the ladder reads 4 bits / 3 muxes, 16 / 15, 64 / 63: the bit count doubles with each input, and the mux count trails it by exactly one.',
            ],
            answer: '4 bits and 3 muxes; 16 and 15; 64 and 63.',
          },
          {
            q: 'Name the rung. For each architecture — PLA, PAL, CPLD, FPGA — name the programmable element, the job it still wins, and where the register lives in each.',
            solution: [
              'Take the ladder from the bottom. The PLA programs both planes and shares its product terms across every output. It wins wide two-level logic with shared terms, and it has no register at all — the part is combinational, so state must live elsewhere.',
              'So the PAL programs only the AND plane, the OR allotment being fixed metal. It wins cheap, fast, fixed-shape sums of products, and the register enters as the macrocell’s optional flip-flop.',
              'Now the CPLD: whole PAL-family macrocell blocks plus a programmable interconnect wiring any output to any input. It wins glue logic and wide fan-in decoding, and every macrocell carries its own flip-flop — 6.1’s device as standard equipment.',
              'Check the FPGA: the programmable elements are the LUT configuration bits, the routing switches and the IO choices. It wins big, irregular, dense designs, and the flip-flop sits beside every LUT as the BLE’s second half.',
              'Hence the ladder in one breath: planes, one plane, blocks plus wiring, truth tables plus routing — and the register climbs from absent, to optional, to per-bit, to beside every cell.',
            ],
            answer: 'PLA — both planes; PAL — the AND plane; CPLD — macrocells plus interconnect; FPGA — LUT bits plus routing.',
            figures: [
              {
                caption:
                  'The programmable ladder, bottom rung to top. Each rung highlights what is bought blank and poured later: the PLA’s two fuse planes, the PAL’s one programmable plane beside its fixed OR, the CPLD’s macrocell blocks tied by a programmable interconnect bar, and the FPGA’s sea of LUT-plus-flip-flop tiles. The side arrows record the climb: the programmable element generalises, and the logic per chip grows, rung by rung.',
                svg: dld92LadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Program the teaching PLA. For the pair $F_1 = A\\cdot B + A\'\\cdot C$ and $F_2 = A\' + B\'\\cdot C$: (a) list the distinct product terms the shared AND plane must generate; (b) explain why the honest census is a 3-input × 5-product-term × 2-output array; (c) count the fuses actually programmed.',
            solution: [
              'Take each output as a sum of products: $F_1$ needs $A\\cdot B$ and $A\'\\cdot C$; $F_2$ needs $A\'$ and $B\'\\cdot C$ — two terms each.',
              'So collect the union: $A\\cdot B$, $A\'\\cdot C$, $A\'$, $B\'\\cdot C$ — four distinct terms. The plane shares whole product lines, and $A\'\\cdot C$ can neither replace $A\'$ nor be replaced by it.',
              'Now size the plane: four lines exactly fill a four-line array with zero slack. So the honest census buys one spare column — the 3-input × 5-product-term × 2-output part, the fifth line left for growth.',
              'Check the fuse count against the fuse map: the AND plane dots are 2 + 2 + 1 + 2 = 7, and the OR plane takes 2 dots for $F_1$ plus 2 for $F_2$ — 4.',
              'Hence 7 + 4 = 11 programmed fuses: the pair pours in with the spare column still blank.',
            ],
            answer: 'Four distinct terms; a 3 × 5 × 2 array; 11 programmed fuses.',
          },
          {
            q: 'Price the banked flagship. The 82S100-class PLA offers 16 inputs × 48 product terms × 8 outputs. (a) How many true-and-complement rails cross its AND plane? (b) How many programmable fuse sites does each plane offer? (c) How does the total compare with the teaching array’s?',
            solution: [
              'Take the input structure: every one of the 16 inputs arrives in both polarities, so the AND plane is crossed by 16 × 2 = 32 rails.',
              'So the AND plane offers 32 rails × 48 product lines = 1,536 fuse sites — every crossing is a programmable choice.',
              'Now the OR plane: 48 product lines × 8 output gates = 384 sites.',
              'Check the total: 1,536 + 384 = 1,920 programmable sites on one die.',
              'Hence the comparison of the figure: the teaching array offers 6 rails × 5 lines = 30 AND sites and 5 lines × 2 ORs = 10 OR sites, 40 in all. So the flagship carries 1,920 / 40 = 48 times the teaching array’s programmable sites. Same rung, two scales.',
            ],
            answer: '32 rails; 1,536 AND-plane sites and 384 OR-plane sites; 1,920 in total — 48 times the teaching array.',
            figures: [
              {
                caption:
                  'Two members of the PLA rung. The 82S100-class flagship crosses 32 true-and-complement rails with 48 product lines and 8 output ORs — 1,536 AND-plane fuse sites and 384 OR-plane sites; the 3 × 5 × 2 teaching array offers 30 and 10, forty sites in all. Same rung, two scales: the flagship carries 48 times the teaching array’s programmable sites.',
                svg: dld92RungCompareSvg(),
              },
            ],
          },
          {
            q: 'The function census. (a) How many Boolean functions of four variables exist? (b) How many of them can one 4-LUT hold at once? (c) Give the census for two and three variables, and state the pattern each extra input carves.',
            solution: [
              'Take the shape of a function: a 4-variable function is a column of $2^4 = 16$ output bits, one per row of its truth table.',
              'So count the columns: each of the 16 bits is free, giving $2^{16} = 65{,}536$ functions of four variables — the census $2^{2^k}$ evaluated at k = 4.',
              'Now the LUT: it holds exactly one 16-bit column at a time. So it holds one of the 65,536 — but any one of them, since reconfiguring the SRAM rewrites the column.',
              'Check the smaller rungs: k = 2 gives $2^{4} = 16$ functions, and k = 3 gives $2^{8} = 256$.',
              'Hence the pattern: each extra input doubles the column and squares the catalogue — 16, then 256, then 65,536 — while the LUT’s cost merely doubles its bits.',
            ],
            answer: '65,536 functions of four variables; the 4-LUT holds any one of them at a time; 16 at k = 2 and 256 at k = 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fracturable pair. (a) Show that two 4-LUTs plus a 2:1 mux steered by the fifth input implement any 5-input function. (b) Apply the construction to $F = v\\cdot w + x\\cdot y\\cdot z$, naming what each LUT holds. (c) Compare the pair’s configuration-bit count with a true 5-LUT’s, and with the 6-LUT’s fracturing.',
            solution: [
              'Take Shannon’s expansion on the fifth input: $F = z\'\\cdot F_0 + z\\cdot F_1$, where $F_0 = F(v,w,x,y,0)$ and $F_1 = F(v,w,x,y,1)$ are the two cofactors. Each is an ordinary 4-input function, so each fits one 4-LUT, and the mux steered by z chooses between them.',
              'So apply it to $F = v\\cdot w + x\\cdot y\\cdot z$: with z = 0 the z-term vanishes, giving $F_0 = v\\cdot w$; with z = 1 it is present, giving $F_1 = v\\cdot w + x\\cdot y$. Load LUT0 with the first and LUT1 with the second.',
              'Now check the bits: 16 per LUT, so the pair spends $16 + 16 = 32$ configuration bits — exactly the $2^5 = 32$ a true 5-LUT would need. No economy, but no waste either.',
              'Check the 6-LUT tie: the standard 6-LUT holds $2^6 = 64$ bits and fractures as two 5-LUTs sharing one configuration memory — the same split one size up, 64 bits re-sliced as two 32-bit tables.',
              'Hence any 5-input function is two loaded LUTs and one steering mux away — the census behind the fracturable part.',
            ],
            answer: 'F0 = v·w and F1 = v·w + x·y; 32 bits — the same count a true 5-LUT needs.',
            figures: [
              {
                caption:
                  'The fracturable pair. Inputs a, b, c, d fan out to two 4-LUTs loaded with the cofactors F0 = F(a,b,c,d,0) and F1 = F(a,b,c,d,1), and the fifth input e steers the 2:1 mux that selects between them. The pair spends 32 configuration bits — the same count a true 5-LUT needs — and the 6-LUT re-slices its 64 bits the same way.',
                svg: dld92FracturableSvg(),
              },
            ],
          },
          {
            q: 'Price the pair three ways. The flagship pair (both outputs are 3-input functions) is to be built (a) on the teaching PLA, (b) on a PAL whose two outputs get a fixed two product terms each, and (c) on an FPGA of 4-LUTs. Count the programmable resource each rung spends, and state the census lesson.',
            solution: [
              'Take the PLA: the pair needs four distinct product terms plus the honest spare — the 3-input × 5-product-term × 2-output array. The union of terms is held in one shared plane, and growth lands anywhere it is needed.',
              'So the PAL: two slots per output fits exactly — 2 + 2 = 4 slots, every one used, zero slack. If $F_2$ grew a third term, the fixed allotment would strand $F_1$’s capacity, while the PLA’s fifth column absorbed the change without ceremony.',
              'Now the FPGA: $F_1$ and $F_2$ are functions of three inputs, and a 4-LUT holds any function of up to four — one LUT per output. So two LUTs and $16 + 16 = 32$ configuration bits, with no sum-of-products expansion required at all.',
              'Check the contrast: the planes count product terms — 4, plus the spare — while the fabric counts cells and bits — 2 LUTs, 32 bits. Different currencies for the same function.',
              'Hence the census lesson: rung choice is a pricing decision. The PLA sells shared terms, the PAL sells fixed speed, and the fabric sells generality by the bit.',
            ],
            answer: 'PLA: a 3 × 5 × 2 array; PAL: 4 slots with zero slack; FPGA: 2 LUTs and 32 bits.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 9.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson92: Lesson = {
  id: 'dld-from-pla-to-fpga',
  number: '9.2',
  title: 'From PLA to FPGA: the Programmable Ladder',
  concepts: ['the PLA: programmable AND plane and programmable OR plane, the shared product-term economy', 'the 82S100 census: 16 inputs x 48 product terms x 8 outputs', 'the PAL trade: programmable AND, fixed OR — faster, cheaper, no sharing', 'the CPLD: PAL macrocell blocks plus a programmable interconnect', 'the LUT law: a k-input LUT holds 2^k configuration bits read by 2^k − 1 muxes', 'the FPGA fabric: LUT and flip-flop elements, routing sea, IO blocks, block RAM and DSP', 'the fracturable pair: two 4-LUTs and a mux cover any 5-input function', 'the ladder census: which rung still wins which job'],
  objectives: ['program a small PLA from a two-output function pair, and count the distinct product terms it needs', 'state the PAL trade against the PLA in one sentence each way', 'place the CPLD between the PAL and the FPGA on the ladder', 'compute LUT bit counts and mux-tree sizes with the 2^k laws', 'trace a LUT readout for one input combination', 'walk the ladder census table rung by rung'],
  prerequisites: ['dld-rom-pla-logic-as-memory', 'dld-multiplexers-data-selector', 'dld-memory-unit-logic-level'],
  sources: ['cs-dld-proglogic-census', 'cs-dld-mano-ch5'],
  blocks: [...blocks92a, ...blocks92b, ...blocks92c],
}

// ==================== seat 93 — part-dld93-a.ts ====================

// ---- Seat 9.3 figure builders (registry: dld93FlowSvg and dld93RippleMapSvg are DEFINED here) ----

function dld93FlowSvg(): string {
  const stations = [
    { name: 'Elaboration', sub: 'read + lint', pill: 'subset check', tone: 'm' },
    { name: 'Synthesis', sub: 'RTL to netlist', pill: 'equivalence', tone: 'm' },
    { name: 'Tech mapping', sub: 'netlist to LUTs', pill: 'LUT budget', tone: 'a' },
    { name: 'Placement', sub: 'blocks to sites', pill: 'legality', tone: 'm' },
    { name: 'Routing', sub: 'wires to fabric', pill: 'connectivity', tone: 'm' },
    { name: 'Static timing', sub: 'every path priced', pill: 'sign-off', tone: 'v' },
    { name: 'Bitstream', sub: 'config bits out', pill: 'config check', tone: 'm' },
  ]
  let body = ''
  for (let i = 0; i < 7; i++) {
    const x = 34 + 124 * i
    const cx = x + 52
    const s = stations[i]
    const stroke = s.tone === 'a' ? '#2563eb' : s.tone === 'v' ? '#7c3aed' : '#64748b'
    const fillC = s.tone === 'm' ? '#1e293b' : stroke
    const fo = s.tone === 'm' ? 0.04 : 0.08
    const pc = s.tone === 'v' ? '#7c3aed' : '#2563eb'
    body += `<rect x="${x}" y="78" width="104" height="64" rx="8" fill="${fillC}" fill-opacity="${fo}" stroke="${stroke}" stroke-width="1.4" />`
    body += `<text x="${cx}" y="95" font-size="9.5" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">STATION ${i + 1}</text>`
    body += `<text x="${cx}" y="113" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s.name}</text>`
    body += `<text x="${cx}" y="129" font-size="10" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s.sub}</text>`
    body += `<line x1="${cx}" y1="142" x2="${cx}" y2="166" stroke="#64748b" stroke-width="1" stroke-dasharray="2 2" />`
    body += `<rect x="${cx - 54}" y="166" width="108" height="26" rx="13" fill="${pc}" fill-opacity="0.1" stroke="${pc}" stroke-width="1.2" />`
    body += `<text x="${cx}" y="183" font-size="10.5" fill="${pc}" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s.pill}</text>`
    if (i < 6) {
      const gx = x + 104
      body += `<line x1="${gx + 2}" y1="110" x2="${gx + 10}" y2="110" stroke="#64748b" stroke-width="1.5" />`
      body += `<path d="M ${gx + 10} 106 L ${gx + 17} 110 L ${gx + 10} 114 Z" fill="#64748b" />`
    }
  }
  return `<svg viewBox="0 0 970 206" role="img" aria-label="The synthesis flow as seven stations: HDL enters at the left, each station is a mapping box with its verifier named beneath it, and a bitstream leaves at the right." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="487" y="40" font-size="12" font-style="italic" fill="#64748b" text-anchor="middle">every station is a mapping problem with a verifier behind it</text>
<line x1="10" y1="110" x2="20" y2="110" stroke="#64748b" stroke-width="1.5" />
<path d="M 20 106 L 27 110 L 20 114 Z" fill="#64748b" />
<text x="10" y="96" font-size="10.5" fill="#64748b">HDL in</text>
<line x1="884" y1="110" x2="900" y2="110" stroke="#64748b" stroke-width="1.5" />
<path d="M 900 106 L 907 110 L 900 114 Z" fill="#64748b" />
<text x="960" y="96" font-size="10.5" fill="#64748b" text-anchor="end">bitstream</text>
<text x="960" y="128" font-size="9.5" fill="#64748b" text-anchor="end">to the chip</text>
${body}
</svg>`
}

function dld93RippleMapSvg(): string {
  const slices = [
    { x: 140, label: 'slice 0', stage: 'stage 1 · 0.5 ns' },
    { x: 340, label: 'slice 1', stage: 'stage 2 · 0.5 ns' },
    { x: 720, label: 'slice 31', stage: 'stage 32 · 0.5 ns' },
  ]
  let inner = ''
  for (const s of slices) {
    const cx = s.x + 90
    inner += `<rect x="${s.x}" y="90" width="180" height="150" rx="6" fill="#1e293b" fill-opacity="0.02" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3" />`
    inner += `<text x="${cx}" y="107" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s.label}</text>`
    inner += `<rect x="${s.x + 12}" y="112" width="140" height="34" rx="5" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.3" />`
    inner += `<text x="${s.x + 82}" y="127" font-size="11" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">sum LUT</text>`
    inner += `<text x="${s.x + 82}" y="141" font-size="9.5" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">a ⊕ b ⊕ cin</text>`
    inner += `<rect x="${s.x + 12}" y="168" width="140" height="34" rx="5" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.3" />`
    inner += `<text x="${s.x + 82}" y="183" font-size="11" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">carry LUT</text>`
    inner += `<text x="${s.x + 82}" y="197" font-size="9.5" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">a·b + cin·(a⊕b)</text>`
    inner += `<text x="${cx}" y="224" font-size="10" fill="#dc2626" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s.stage}</text>`
  }
  return `<svg viewBox="0 0 980 380" role="img" aria-label="A 32-bit ripple-carry adder mapped onto LUTs: three representative slices each hold a sum LUT and a carry LUT, the highlighted 32-stage carry chain runs from the operand registers to the sum registers, and the budget line at the bottom reads 18.0 ns." font-family="ui-sans-serif, system-ui, sans-serif">
<rect x="20" y="30" width="104" height="36" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1.4" />
<text x="72" y="48" font-size="11.5" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">a, b regs</text>
<text x="72" y="62" font-size="9.5" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">32 bits each</text>
<text x="72" y="82" font-size="10" fill="#d97706" text-anchor="middle">clk-to-Q 1.2 ns</text>
<path d="M 124 48 L 230 48 L 230 84" fill="none" stroke="#dc2626" stroke-width="2" />
<path d="M 226 84 L 230 90 L 234 84 Z" fill="#dc2626" />
<line x1="230" y1="48" x2="810" y2="48" stroke="#64748b" stroke-width="1.5" />
<line x1="430" y1="48" x2="430" y2="84" stroke="#64748b" stroke-width="1.5" />
<path d="M 426 84 L 430 90 L 434 84 Z" fill="#64748b" />
<line x1="810" y1="48" x2="810" y2="84" stroke="#64748b" stroke-width="1.5" />
<path d="M 806 84 L 810 90 L 814 84 Z" fill="#64748b" />
<text x="310" y="40" font-size="10" fill="#64748b" text-anchor="middle">a[i], b[i]</text>
<text x="246" y="84" font-size="9.5" fill="#dc2626">a0, b0</text>
${inner}
<line x1="292" y1="185" x2="342" y2="185" stroke="#dc2626" stroke-width="2" />
<path d="M 342 181 L 350 185 L 342 189 Z" fill="#dc2626" />
<line x1="492" y1="185" x2="722" y2="185" stroke="#dc2626" stroke-width="2" />
<path d="M 722 181 L 730 185 L 722 189 Z" fill="#dc2626" />
<line x1="812" y1="168" x2="812" y2="152" stroke="#dc2626" stroke-width="2" />
<path d="M 808 153 L 812 147 L 816 153 Z" fill="#dc2626" />
<text x="612" y="168" font-size="11" fill="#64748b" text-anchor="middle">slices 2-30</text>
<text x="612" y="212" font-size="10" fill="#dc2626" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">29 stages × 0.5 ns</text>
<path d="M 292 129 L 312 129 L 312 179 A 6 6 0 0 1 312 191 L 312 268" fill="none" stroke="#64748b" stroke-width="1.5" />
<circle cx="312" cy="268" r="3" fill="#64748b" />
<path d="M 492 129 L 512 129 L 512 179 A 6 6 0 0 1 512 191 L 512 268" fill="none" stroke="#64748b" stroke-width="1.5" />
<circle cx="512" cy="268" r="3" fill="#64748b" />
<path d="M 872 129 L 892 129 L 892 284" fill="none" stroke="#dc2626" stroke-width="2" />
<path d="M 888 284 L 892 291 L 896 284 Z" fill="#dc2626" />
<circle cx="892" cy="268" r="3" fill="#dc2626" />
<line x1="312" y1="268" x2="890" y2="268" stroke="#64748b" stroke-width="1.5" />
<rect x="830" y="292" width="140" height="30" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1.4" />
<text x="900" y="311" font-size="10" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">sum regs — setup 0.8 ns</text>
<text x="490" y="352" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">the budget: 1.2 + 32 × 0.5 + 0.8 = 18.0 ns</text>
<line x1="20" y1="333" x2="44" y2="333" stroke="#dc2626" stroke-width="2" />
<text x="50" y="337" font-size="10" fill="#1e293b">critical path</text>
<line x1="20" y1="353" x2="44" y2="353" stroke="#64748b" stroke-width="1.5" />
<text x="50" y="357" font-size="10" fill="#1e293b">sum rail — all 32 bits</text>
</svg>`
}

// ---- Lesson 9.3, part a: the opening and the seven-station census (arc sections 1-2) ----

export const blocks93a: Block[] = [
  {
    kind: 'heading',
    text: 'The Synthesis Flow: Code Goes In, Configuration Comes Out',
  },
  {
    kind: 'para',
    text: 'Picture a giant kitchen. It has stations: one chops, one cooks, one tastes and checks. This lesson has stations too — seven of them — and it stands on the two lessons behind it. Lesson 9.1 taught us to *write* the circuit: registers plus the combinational clouds between them, captured in a hardware description language — Verilog under IEEE 1364, SystemVerilog under IEEE 1800, VHDL under IEEE 1076. Every *always @(posedge clk)* block stands for a bank of flip-flops. Lesson 9.2 taught us to *buy* the circuit: the field-programmable gate array and the whole ladder of programmable logic that climbs to it. Its configurable element is the lookup table — the LUT — surrounded by flip-flops, a sea of programmable wires, and input/output blocks. Between the writing and the buying stands the question this lesson answers in full: **who turns the code into configuration, and why can you trust them?** The answer is the *synthesis flow*. It is the industrial, tool-driven discipline that reads register-transfer level code at one end. Seven stations later, it streams a configuration bitstream out the other.',
  },
  {
    kind: 'para',
    text: 'Here is our framing. It is honest, because the tools themselves enforce it: **every station of the flow is a mapping problem with a verifier behind it.** What is a *mapping*? It takes a description in one form and says it again in another form, without changing the machine it describes. Source text becomes a bound design. RTL becomes a netlist of gates. A netlist becomes LUTs and flip-flops. Blocks become physical sites. Nets become routed wires. The finished design becomes a stream of configuration bits. What is a *verifier*? It asks a sharp question about that mapping: is it legal? Is it equivalent to what came before? Does it meet the timing budget? Does it fit the fabric? A mapping without its verifier is a rumour. A verifier without its mapping is a question about nothing. The seven stations ahead are seven such pairings. And the habit of pairing them is what lets a design with a hundred thousand logic elements be trusted at all.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Map, then verify — the habit that scales',
    text: 'Elaboration maps text to a design, and lint verifies it against the synthesizable subset. Synthesis maps RTL to a netlist, and an equivalence checker verifies the netlist against the RTL. Technology mapping maps the netlist to LUTs and flip-flops, and the budget verifies the cost. Placement maps blocks to sites; routing maps nets to wires — and the legality and connectivity checks verify them. Static timing analysis prices the result, and the sign-off enforces the clock. Seven mappings, seven verifiers. The flow is not a pipeline of magic boxes. It is a chain of small, checkable claims.',
  },
  {
    kind: 'para',
    text: 'Nothing here is new in kind. Only the scale is new — and who does the work. In chapter 5, you *were* the synthesis flow. You took a K-map in hand. You minimised Boolean equations. You computed a program table: a ROM word table, or the fuse pattern for a PLA plane like the 82S100’s 16 × 48 × 8 array of inputs, product terms, and outputs. Stations 2 and 3 perform that very computation, at a scale no hand can reach. And the verifiers are what let you trust a result nobody checked line by line. The family tree runs the other way too. The register-transfer notation of 7.4 — destination ← source, register by register — is exactly the RTL that 9.1 wrote as code. So the synthesis flow is that notation’s compiler, and this lesson is its user manual.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Elaboration and lint — the design is read, module by module, and checked against the synthesizable subset.',
      'Synthesis — RTL is mapped to a technology-independent netlist of gates and registers.',
      'Technology mapping — the netlist is re-expressed in the fabric’s primitives, LUTs and flip-flops, and packed into logic blocks.',
      'Placement — every logic block is assigned a physical site on the die.',
      'Routing — the programmable wires are poured through the switch boxes until every net is closed.',
      'Static timing analysis — every register-to-register path is priced, and the critical one is named.',
      'Bitstream generation — the configuration bits, 16 for every 4-LUT, are streamed to the chip.',
    ],
  },
  {
    kind: 'para',
    text: 'Before we walk the stations one by one, recall the two readers from 9.1. The whole flow hangs on their two questions. The *simulator* executes the code event by event — in zero time, for RTL — and answers: **does it behave?** The *synthesiser* maps the code onto the target’s primitives and answers: **what does it cost?** Stations 1 through 7 are the cost question’s industrial machinery. The verification craft of section 5 is the behaviour question’s. Mix the two up, and you ship a cheap design that does not work, or a correct design that cannot be built. The flow, properly read, refuses to let either happen quietly.',
  },
  {
    kind: 'para',
    text: '**Station 1 — elaboration and lint.** First the tool *elaborates* the design. It reads the source module by module. It binds parameters. It resolves the instance hierarchy. It produces one coherent design database — text becomes structure. Then it *lints*: the design is checked against the synthesizable subset, the contract IEEE 1364.1-2002 fixes for Verilog. Some testbench constructs — delays, initial-value side effects, file input and output, while-loops without a clock bound — simulate happily but will not synthesise. Lint says so now, in seconds, while a fix still costs one line. The verifier of this station is the lint itself, and its gift is cheap failure: reject the unmappable before anything is built.',
  },
  {
    kind: 'para',
    text: '**Station 2 — synthesis.** This is the heart of the flow. RTL is mapped to a *technology-independent netlist*: a plain list of generic gates and registers, deliberately unfinished. No LUTs yet. No fabric. Just Boolean logic and state. Here the tool re-derives the equations of chapters 2 and 4, at a scale no K-map can reach. The 9.1 counter is the miniature case: from *if (count == 3’b111) count <= 0; else count <= count + 1;* the tool derives $D_0 = Q_0\'$, $D_1 = Q_1 \\oplus Q_0$, $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ — the very next-state equations your K-maps produced in 6.4, now inferred from code. Every posedge block infers flip-flops: 6.1’s devices reborn as inference. Behind the station stands its verifier — formal equivalence checking, section 5’s theorem that the netlist is the same machine as the RTL.',
  },
  {
    kind: 'para',
    text: '**Station 3 — technology mapping.** Now the generic netlist is re-expressed in the fabric’s own primitives — LUTs and flip-flops — and the pieces are packed into the fabric’s logic blocks. This is where 9.2’s LUT law turns into an invoice. A k-input LUT holds $2^k$ configuration bits — 16 for a 4-LUT — and any one function of up to four inputs fits a single such LUT, any one of the 65,536 four-input functions in the census. The mapper’s art is packing: cover every gate of the netlist with as few LUTs and flip-flops as the fabric allows. Section 3 turns this station into arithmetic you can do on paper — a full adder, a 32-bit ripple flagship, a five-state controller, a register bank — because the counting is genuinely that simple. The verifier here is the budget: how many LUTs, how many flip-flops. And equivalence once more, since re-expression must not change the machine.',
  },
  {
    kind: 'para',
    text: '**Station 4 — placement.** Every packed logic block is assigned a physical site on the die. Placement is optimisation under constraint. Blocks that talk to each other should sit near each other, because every wire the next station must close costs delay, and the die’s area is finite. Picture desks in a classroom: friends sit close, so passing notes is quick — but there are only so many desks. A placement that scatters a 64-LUT adder across the fabric is routable but slow; a placement that packs too greedily may be unroutable at all. The verifier is the *legality check*: every block on exactly one real site, no two blocks on one site, nothing hanging off the edge of the die.',
  },
  {
    kind: 'para',
    text: '**Station 5 — routing.** The programmable wires are poured through the switch boxes of 9.2’s routing sea until every net in the netlist is physically closed. Routing prices the wires as surely as mapping priced the logic. The bitstream will carry configuration bits for connections as well as for LUT contents, so a design’s bill is logic plus wire. The verifier is the *connectivity check*: every net closed from driver to load, no opens, no shorts, every promised connection a real wire in the sea.',
  },
  {
    kind: 'para',
    text: '**Station 6 — static timing analysis.** Now every register-to-register path in the placed, routed design is priced with real delays, and the worst one is named the *critical path*. This is the frequency question, and it is the one question the simulator cannot answer: RTL simulation runs in zero time and has no delays to add up. Section 4 performs this station’s arithmetic by hand for the 32-bit ripple flagship and arrives at the lesson’s other headline number: 18.0 ns. The verifier is the *sign-off*: every path meets the clock’s budget, or the design loops back — placement again, routing again, or the RTL itself.',
  },
  {
    kind: 'para',
    text: '**Station 7 — bitstream generation.** The final mapping: the placed, routed design becomes a bitstream — a long file of configuration bits, 16 for the truth table of every 4-LUT, plus the bits that set the wires and the input/output blocks. This is 5.4’s fuse map reborn as SRAM cells. Where the 82S100’s user blew fuses to program a plane, the FPGA’s user streams bits to configure a sea. The verifier is the *configuration check*: the stream must describe exactly the placed, routed design — nothing more, nothing less.',
  },
  {
    kind: 'figure',
    caption:
      'The synthesis flow as a pipeline. HDL enters at the left, and a configuration bitstream leaves at the right. Each box is a mapping; the pill beneath it names the verifier that checks it. Technology mapping (blue) is the station section 3 prices; static timing analysis (violet) is the station section 4 sums.',
    svg: dld93FlowSvg(),
  },
  {
    kind: 'table',
    caption: 'The seven stations of the flow, and the verifier behind each',
    head: ['Station', 'What it maps', 'The verifier behind it'],
    rows: [
      ['1 · Elaboration + lint', 'source text → a bound, module-by-module design', 'the lint: is it inside the synthesizable subset?'],
      ['2 · Synthesis', 'RTL → a technology-independent netlist of gates and registers', 'formal equivalence: is the netlist the same machine?'],
      ['3 · Technology mapping', 'the netlist → LUTs and flip-flops, packed into logic blocks', 'the budget: how many LUTs and flip-flops did it cost?'],
      ['4 · Placement', 'logic blocks → physical sites on the die', 'legality: every block on exactly one real site'],
      ['5 · Routing', 'nets → programmable wires through the switch boxes', 'connectivity: every net closed, nothing dangling'],
      ['6 · Static timing analysis', 'the routed design → a priced set of timing paths', 'the sign-off: does every path meet the clock budget?'],
      ['7 · Bitstream generation', 'the placed, routed design → the configuration bitstream', 'the config check: the stream describes exactly this design'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'The synthesis flow, as the tools run it',
    lines: [
      { code: 'design = elaborate(rtl);    lint(design)', note: 'station 1 — read module by module, then reject what the subset forbids' },
      { code: 'netlist = synthesise(design)', note: 'station 2 — gates and registers, still technology-independent' },
      { code: 'blocks = techmap(netlist, fabric)', note: 'station 3 — LUTs and flip-flops, then packing: 2 LUTs per full-adder slice' },
      { code: 'sites = place(blocks)', note: 'station 4 — one legal physical site per logic block' },
      { code: 'wires = route(sites)', note: 'station 5 — every net closed through the switch boxes' },
      { code: 'report = sta(wires)', note: 'station 6 — price every path, name the critical one' },
      { code: 'bits = genbits(sites, wires)', note: 'station 7 — 16 configuration bits per 4-LUT, plus the wires’ bits' },
    ],
    note: 'Read top to bottom, each line is a mapping; each can fail, which is why each carries its verifier. The flow is not a single program but a relay of small, checkable transformations.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Elaboration', def: 'The flow’s first reading pass: the tool loads the design module by module, binds the parameters, and resolves the hierarchy into one coherent design — text becomes structure.' },
      { term: 'Lint', def: 'The verifier of elaboration: a rule set that rejects anything outside the synthesizable subset — delays, initial-value side effects, file I/O, unbounded loops — before any hardware is built.' },
      { term: 'Netlist', def: 'A plain list of gates, registers, and their connections. Station 2 emits a technology-independent netlist; station 3 re-expresses it in the fabric’s LUTs and flip-flops.' },
      { term: 'Technology mapping', def: 'The station that re-expresses the netlist in the fabric’s own primitives — LUTs and flip-flops — and packs the pieces into logic blocks.' },
      { term: 'Placement', def: 'The assignment that gives every packed logic block one physical site on the die — its own site, no sharing.' },
      { term: 'Routing', def: 'The pouring of every net through the programmable switch boxes, so that each promised connection becomes a real wire.' },
      { term: 'Static timing analysis', def: 'The station that walks every register-to-register path, prices each one, and names the critical path — the frequency answer that simulation cannot give.' },
      { term: 'Bitstream', def: 'The file of configuration bits — 16 for every 4-LUT, plus the routing bits — streamed to the chip to make it become the design.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From fuse maps to bitstreams',
    text: 'In 5.4, you were the entire flow. You took two Boolean equations. You minimised them with a K-map. You computed a program table: which ROM words to fill, or which fuses to blow on a 16 × 48 × 8 PLA plane — our own three-input, five-product-term, two-output teaching array was a solid afternoon’s work. A 32-bit adder would have meant 64 functions and a week of hand checking. The modern flow performs the same program-table computation in seconds — and the verifiers are what let you believe a result nobody checked by hand. That, and not raw speed, is the industrial revolution.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the flow in order',
    text: 'The modern Digital Logic syllabus names HDL basics, PLD architectures, and the design flow as examinable territory. Expect order questions — which station follows which, what each one consumes and produces. Expect the numerical marks too, and this lesson drills them twice over: the LUT-count arithmetic of section 3 and the 18.0 ns timing budget of section 4. Can you list the seven stations with their verifiers? Can you reproduce both arithmetic tables? Then the flow questions are free marks.',
  },
  {
    kind: 'para',
    text: 'Two of the seven stations, though, are not merely stops on a tour — they are where a designer’s judgement lives, and each earns its own section. Station 3, technology mapping, is where the fabric’s arithmetic bites: section 3 maps a full adder, a 32-bit ripple-carry flagship, its 4-bit cousin, a five-state controller, and a register bank — by hand, with numbers you can reproduce on paper. Station 6, static timing analysis, is where the discipline’s price is named: section 4 sums the flagship’s budget to 18.0 ns and prices the two classic cures in a sentence each. Cost first, then speed. They are the engineer’s oldest pair of questions, now in the mapper’s own numbers.',
  },
]

// ==================== seat 93 — part-dld93-b.ts ====================

// ---- Seat 9.3 figure builders (registry: dld93BudgetSvg and dld93FsmEncodingSvg are DEFINED here) ----

function dld93BudgetSvg(): string {
  return `<svg viewBox="0 0 940 270" role="img" aria-label="The timing budget ladder: a 1.2 ns clk-to-Q bar, a 16.0 ns carry-chain bar of 32 stages at 0.5 ns, and an 0.8 ns setup bar, stacked left to right and summing to 18.0 ns." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="460" y="56" font-size="11.5" font-style="italic" fill="#64748b" text-anchor="middle">the clock period must exceed this sum</text>
<line x1="40" y1="66" x2="880" y2="66" stroke="#64748b" stroke-width="1.2" />
<line x1="40" y1="66" x2="40" y2="74" stroke="#64748b" stroke-width="1.2" />
<line x1="880" y1="66" x2="880" y2="74" stroke="#64748b" stroke-width="1.2" />
<text x="68" y="100" font-size="11" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">clk-to-Q</text>
<text x="68" y="114" font-size="10" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">1.2 ns</text>
<line x1="68" y1="118" x2="68" y2="148" stroke="#64748b" stroke-width="1" />
<text x="469" y="100" font-size="11" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">carry chain</text>
<text x="469" y="114" font-size="10" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">32 × 0.5 = 16.0 ns</text>
<line x1="469" y1="118" x2="469" y2="148" stroke="#64748b" stroke-width="1" />
<text x="861" y="100" font-size="11" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">setup</text>
<text x="861" y="114" font-size="10" fill="#64748b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">0.8 ns</text>
<line x1="861" y1="118" x2="861" y2="148" stroke="#64748b" stroke-width="1" />
<rect x="40" y="150" width="56" height="40" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.4" />
<rect x="96" y="150" width="746.7" height="40" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.4" />
<rect x="842.7" y="150" width="37.3" height="40" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.4" />
<text x="469" y="174" font-size="11" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">32 carry stages at 0.5 ns each</text>
<line x1="40" y1="206" x2="880" y2="206" stroke="#64748b" stroke-width="1.2" />
<line x1="40" y1="202" x2="40" y2="210" stroke="#64748b" stroke-width="1.2" />
<line x1="96" y1="202" x2="96" y2="210" stroke="#64748b" stroke-width="1.2" />
<line x1="842.7" y1="202" x2="842.7" y2="210" stroke="#64748b" stroke-width="1.2" />
<line x1="880" y1="202" x2="880" y2="210" stroke="#64748b" stroke-width="1.2" />
<text x="40" y="224" font-size="10.5" fill="#1e293b" text-anchor="middle">0</text>
<text x="96" y="224" font-size="10.5" fill="#1e293b" text-anchor="middle">1.2</text>
<text x="843" y="224" font-size="10.5" fill="#1e293b" text-anchor="middle">17.2</text>
<text x="880" y="224" font-size="10.5" fill="#1e293b" text-anchor="middle">18.0 ns</text>
<text x="460" y="252" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">1.2 + 16.0 + 0.8 = 18.0 ns — the ceiling the ripple discipline buys</text>
</svg>`
}

function dld93FsmEncodingSvg(): string {
  const states = ['S0 · idle', 'S1 · load', 'S2 · count', 'S3 · verify', 'S4 · done']
  const codes = ['000', '001', '010', '011', '100', '101', '110', '111']
  let inner = `<defs><pattern id="dld93hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#dc2626" stroke-width="1" opacity="0.25" /></pattern></defs>`
  for (let i = 0; i < 5; i++) {
    const y = 50 + 34 * i
    inner += `<rect x="40" y="${y}" width="180" height="30" rx="6" fill="#7c3aed" fill-opacity="0.07" stroke="#7c3aed" stroke-width="1.3" />`
    inner += `<text x="130" y="${y + 19}" font-size="11.5" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${states[i]}</text>`
    inner += `<line x1="220" y1="${y + 15}" x2="548" y2="${y + 15}" stroke="#64748b" stroke-width="1.4" />`
    inner += `<path d="M 548 ${y + 11} L 556 ${y + 15} L 548 ${y + 19} Z" fill="#64748b" />`
  }
  for (let i = 0; i < 8; i++) {
    const y = 50 + 34 * i
    if (i < 5) {
      inner += `<rect x="560" y="${y}" width="100" height="30" rx="5" fill="#059669" fill-opacity="0.1" stroke="#059669" stroke-width="1.3" />`
      inner += `<text x="610" y="${y + 20}" font-size="12.5" font-family="ui-monospace, monospace" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${codes[i]}</text>`
      inner += `<text x="672" y="${y + 20}" font-size="10.5" fill="#059669">S${i}</text>`
    } else {
      inner += `<rect x="560" y="${y}" width="100" height="30" rx="5" fill="#dc2626" fill-opacity="0.05" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2" />`
      inner += `<rect x="560" y="${y}" width="100" height="30" rx="5" fill="url(#dld93hatch)" />`
      inner += `<text x="610" y="${y + 20}" font-size="12.5" font-family="ui-monospace, monospace" fill="#1e293b" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke">${codes[i]}</text>`
      inner += `<text x="672" y="${y + 20}" font-size="10" fill="#dc2626">unused — don’t-care</text>`
    }
  }
  return `<svg viewBox="0 0 940 352" role="img" aria-label="FSM encoding: five controller states mapped onto the eight codes of a 3-bit state register; the three never-visited codes are marked as don't-cares." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="470" y="24" font-size="11.5" fill="#64748b" text-anchor="middle">three flip-flops give eight codes — five states fit, three codes are left over</text>
<text x="130" y="42" font-size="11" fill="#64748b" text-anchor="middle">controller states</text>
<text x="610" y="42" font-size="11" fill="#64748b" text-anchor="middle">the 3-bit code register</text>
${inner}
<text x="40" y="262" font-size="12" font-weight="600" fill="#1e293b">ceil(log2 5) = 3</text>
<text x="40" y="278" font-size="10" fill="#64748b">state flip-flops — the encoding width</text>
<text x="470" y="336" font-size="11" fill="#64748b" text-anchor="middle">the never-visited codes are don’t-cares the mapper folds into simpler next-state equations</text>
</svg>`
}

// ---- Lesson 9.3, part b: the arithmetic of mapping and the timing budget (arc sections 3-4) ----

export const blocks93b: Block[] = [
  {
    kind: 'heading',
    text: 'The Arithmetic of Mapping: What Each Piece Costs',
  },
  {
    kind: 'para',
    text: 'Station 3’s question is the oldest one in logic design — *what does it cost?* — now asked at LUT granularity, and 9.2’s LUT law is the whole tariff. A k-input LUT holds $2^k$ configuration bits, and because those bits *are* a truth table, any one of the $2^{2^k}$ Boolean functions of k variables fits: all 16 two-input functions, all 256 three-input functions, all 65,536 four-input functions, one 4-LUT each. So mapping is mostly an exercise in counting inputs. When a function’s inputs are few, the arithmetic is honest, exact, and small enough to do on paper. Where do we start? With the smallest useful datapath there is: one bit of an adder.',
  },
  {
    kind: 'equation',
    latex: 's = a \\oplus b \\oplus c_{\\mathrm{in}}, \\qquad c_{\\mathrm{out}} = a \\cdot b + c_{\\mathrm{in}} \\cdot (a \\oplus b)',
    note: 'The full adder of chapter 4, arranged as two functions of the same three inputs — and that arrangement decides its LUT bill.',
  },
  {
    kind: 'para',
    text: 'Read the two functions the way the mapper reads them. The sum $s = a \\oplus b \\oplus c_{\\mathrm{in}}$ depends on exactly three inputs — the two operand bits and the incoming carry — so it is one three-input function. The carry-out $c_{\\mathrm{out}} = a \\cdot b + c_{\\mathrm{in}} \\cdot (a \\oplus b)$ also reads exactly three inputs, so it too is one three-input function. Neither needs more than three, so neither needs two LUTs. Neither is a constant, so neither needs fewer than one. So one bit slice of a ripple-carry adder costs **exactly two 4-LUTs** — one for the sum, one for the carry — with an input pin to spare on each. The fabric also keeps a dedicated carry path beside the general-purpose LUTs, built for exactly this chain. But the honest census prices the general route: two LUTs, no discount.',
  },
  {
    kind: 'derivation',
    title: 'Why one full-adder slice costs exactly two 4-LUTs',
    statement: 'Price one bit of a ripple-carry adder on 4-LUTs, from the LUT law alone.',
    steps: [
      {
        label: 'Count the sum’s inputs',
        formula: 's = a \\oplus b \\oplus c_{\\mathrm{in}}',
        explanation: 'The sum reads exactly three signals: the two operand bits and the incoming carry. So it is one three-input Boolean function.',
      },
      {
        label: 'Apply the LUT law',
        formula: '2^4 = 16 \\text{ configuration bits}',
        explanation: 'A 4-LUT holds 16 configuration bits — its whole truth table. So any one of the 256 three-input functions fits a single 4-LUT, with one input pin to spare.',
      },
      {
        label: 'Count the carry’s inputs',
        formula: 'c_{\\mathrm{out}} = a \\cdot b + c_{\\mathrm{in}} \\cdot (a \\oplus b)',
        explanation: 'The carry-out reads the same three signals. It is a second three-input function — hence a second 4-LUT.',
      },
      {
        label: 'Total the slice',
        formula: '1 + 1 = 2 \\text{ LUTs}',
        explanation: 'No function in the slice needs more than three inputs, so nothing forces a second LUT per function. Neither output is free, so nothing removes one. The bill is exact.',
      },
    ],
    result: 'One full-adder bit slice = **2 LUTs** — the little unit every wider number in this section is built from.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Map one full-adder slice by hand',
    steps: [
      'Take the full adder of chapter 4, just as the mapper meets it: $s = a \\oplus b \\oplus c_{\\mathrm{in}}$ and $c_{\\mathrm{out}} = a \\cdot b + c_{\\mathrm{in}} \\cdot (a \\oplus b)$ — two functions of the same three inputs.',
      'So fill the sum LUT: its 16 configuration bits hold the truth table of three-input XOR — 000 gives 0, 011 gives 0, 111 gives 1, and so on for all eight rows. The fourth input pin simply never steers.',
      'Now fill the carry LUT: its 16 bits hold the truth table of the majority-style carry — 011, 101, 110, and 111 all give 1, and the other four rows give 0.',
      'Check the bill: two three-input functions, two 4-LUTs, one spare pin each — and zero flip-flops, because an adder slice is pure combinational logic.',
      'Hence the unit price: 2 LUTs per bit slice, with the fabric’s dedicated carry path available when speed matters more than the general-purpose route.',
    ],
    answer: 'One bit slice = 2 LUTs. Each LUT’s 16 configuration bits are literally the function’s truth table, read out exactly as 5.4 read a ROM.',
  },
  {
    kind: 'para',
    text: 'Now replicate the slice. A 32-bit ripple-carry adder is 32 such slices, chained carry to carry, so the LUT bill is $32 \\times 2 = 64$ LUTs — and the *carry depth* is 32. Why 32? The carry-out of slice i is the carry-in of slice i+1, and the last carry cannot arrive until the 31 before it have. Depth, not LUT count, is what station 6 will price. The small cousin behaves the same way in miniature: a 4-bit ripple adder costs $4 \\times 2 = 8$ LUTs at a carry depth of 4. Both numbers fall out of the one slice law. An n-bit ripple-carry adder costs $2n$ LUTs and ripples with carry depth $n$: linear cost, linear depth, one law.',
  },
  {
    kind: 'figure',
    caption:
      'The 32-bit ripple flagship, mapped. Every slice holds the two LUTs of Illustration 1, and the carry chain walks all 32 slices. That highlighted line is the critical path: launched by the operand registers’ 1.2 ns clk-to-Q, staged at 0.5 ns per carry, and landed at the sum registers’ 0.8 ns setup. The budget line at the bottom sums to 18.0 ns.',
    svg: dld93RippleMapSvg(),
  },
  {
    kind: 'table',
    caption: 'The mapping census: five flagship designs, priced',
    head: ['Design', 'LUTs', 'Flip-flops', 'Carry depth'],
    rows: [
      ['One full-adder slice', '2', '0', '1'],
      ['4-bit ripple-carry adder', '8', '0', '4'],
      ['32-bit ripple-carry adder', '64', '0', '32'],
      ['32-bit register bank', '0', '32', '—'],
      ['Five-state controller (state register)', '—', '3', '—'],
    ],
  },
  {
    kind: 'para',
    text: 'Sequential designs price by a second law, and 6.3’s state-assignment question returns in modern dress: *how many encoding bits?* Our flagship controller has five states — idle, load, count, verify, done — and a binary encoding needs $b = \\lceil \\log_2 5 \\rceil = 3$ state flip-flops. Why? Two flip-flops offer only $2^2 = 4$ codes, one state short, while three offer $2^3 = 8$. Five of those eight codes are visited; three are never reached, and the mapper treats them as don’t-cares — chapter 4’s don’t-care lessons, folded automatically into smaller next-state equations. The one-hot alternative spends a flip-flop per state — 5 flip-flops, no decoding — trading register width for decode logic, the same trade 6.3 set for hand design. Hence the census line: the state register is 3 flip-flops. The next-state *logic* is priced by the mapper from the state table, which is why the honest LUT entry for the controller is a dash: that count depends on the state diagram’s detail, not on the encoding width.',
  },
  {
    kind: 'para',
    text: 'The register bank is the case that proves the law: n bits of pure storage are n flip-flops and *zero* LUTs — a 32-bit bank is 32 flip-flops and no logic at all, exactly 7.1’s registers and 6.1’s devices with nothing left to map. This is why RTL discipline matters. Every posedge block infers a register, so every accidentally re-registered signal quietly adds a column of flip-flops to the bill. The census reads like an accountant’s ledger, and the accountant’s rule is one line. Combinational cloud? Count the LUTs. State? Count the flip-flops.',
  },
  {
    kind: 'formula',
    name: 'The ripple-map law',
    latex: 'L = 2n \\ \\text{LUTs}, \\qquad D = n \\ \\text{carry stages} \\qquad \\text{for an } n \\text{-bit ripple-carry adder}',
    note: 'Cost and depth are both linear: 32 bits → 64 LUTs at carry depth 32; 4 bits → 8 LUTs at carry depth 4.',
  },
  {
    kind: 'formula',
    name: 'The encoding-width law',
    latex: 'b = \\lceil \\log_2 s \\rceil',
    note: 's states need b state flip-flops: 5 states → 3 flip-flops, leaving $8 - 5 = 3$ unused codes as don’t-cares; a one-hot encoding spends s flip-flops instead.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census habit',
    text: 'Every number in the census table came from one of four one-line laws. The slice law: 2 LUTs per adder bit. The ripple law: $2n$ LUTs at depth $n$. The encoding law: $\\lceil \\log_2 s \\rceil$ flip-flops for s states. And the storage law: n bits, n flip-flops, no LUTs. A designer who prices a design before running the tools reads a synthesis report the way an accountant reads a ledger. The only surprises left are the interesting ones.',
  },
  {
    kind: 'heading',
    text: 'The Timing Budget: How Fast Can the Clock Run?',
  },
  {
    kind: 'para',
    text: 'Station 6 walks every register-to-register path in the placed, routed design and prices it with real delays; the slowest walk is named the critical path, and the clock must respect it. For the 32-bit ripple flagship the walk is short to describe — think of a relay race. There is a start, a long line of runners, and a finish that must be reached before the whistle blows. The path launches at the operand registers: the clock edge appears at the register output after the clk-to-Q delay of 1.2 ns. It then traverses the carry chain — 32 stages at 0.5 ns per stage, the depth the census promised — arriving at the last slice after $32 \\times 0.5 = 16.0$ ns. And it must land: the sum registers require their inputs stable 0.8 ns before the next clock edge, the setup time. The clock period must exceed the total — 7.5’s timing law, now in the mapper’s own numbers.',
  },
  {
    kind: 'equation',
    latex: 'T_{\\mathrm{clk}} > t_{\\mathrm{co}} + D \\cdot t_{\\mathrm{stage}} + t_{\\mathrm{su}} = 1.2 + 32 \\times 0.5 + 0.8 = 18.0 \\ \\mathrm{ns}',
    note: 'The 32-bit ripple’s ceiling: a 1.2 ns launch, 16.0 ns of carry, and an 0.8 ns landing.',
  },
  {
    kind: 'derivation',
    title: 'Summing the 18.0 ns ceiling',
    statement: 'Price the critical path of the 32-bit ripple-carry adder stage by stage.',
    steps: [
      {
        label: 'Launch',
        formula: 't_{\\mathrm{co}} = 1.2 \\ \\mathrm{ns}',
        explanation: 'The path begins when the clock edge drives a and b out of the operand registers. This is the clk-to-Q delay, and every launch pays it exactly once.',
      },
      {
        label: 'Traverse',
        formula: '32 \\times 0.5 = 16.0 \\ \\mathrm{ns}',
        explanation: 'The carry ripples through 32 stages, one per slice, at 0.5 ns each — the depth-32 chain the mapping census drew. Each stage is one short leg of the relay.',
      },
      {
        label: 'Land',
        formula: 't_{\\mathrm{su}} = 0.8 \\ \\mathrm{ns}',
        explanation: 'The arriving sum must be stable 0.8 ns before the next edge — the setup requirement at the sum registers. The runner is in position before the whistle.',
      },
      {
        label: 'Total',
        formula: '1.2 + 16.0 + 0.8 = 18.0 \\ \\mathrm{ns}',
        explanation: 'Three terms, no others: the path holds nothing but the launch, the carry chain, and the landing. Start, race, finish.',
      },
    ],
    result: 'The clock period must exceed **18.0 ns** — the ripple discipline’s honest price, and the number station 6 reports as the critical path.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the path, then question it',
    steps: [
      'Take the flagship: 64 LUTs, carry depth 32, launched at 1.2 ns, staged at 0.5 ns, landed at 0.8 ns.',
      'So sum the budget: $1.2 + 32 \\times 0.5 + 0.8 = 18.0$ ns — the period must exceed it, which is to say the frequency must stay below about 55.6 MHz.',
      'Now check the 4-bit cousin with the same launch and landing: $1.2 + 4 \\times 0.5 + 0.8 = 4.0$ ns. The same fixed register overhead, wrapped around a quarter of the carry.',
      'Check the overhead itself: the cousin’s $1.2 + 0.8 = 2.0$ ns is half its whole 4.0 ns budget, but only a ninth of the flagship’s 18.0 ns. Depth dominates as n grows.',
      'Hence the ceiling scales with the adder’s *discipline*, not its LUT count. The flagship holds eight times the cousin’s logic but pays four and a half times its budget, because depth grows linearly while the overhead stays fixed.',
    ],
    answer: 'The 32-bit ripple needs T > 18.0 ns (below about 55.6 MHz); the 4-bit cousin needs T > 4.0 ns. The difference is depth, not logic.',
  },
  {
    kind: 'para',
    text: 'Chapter 4’s cost law chose ripple-carry for its small gate count, and the fabric honours that judgement: 64 LUTs is a modest bill. But the fabric re-prices the other half of the trade, because the timing budget is a *depth* charge, not a logic charge — and ripple’s depth is its discipline. Here are the two classic cures, priced in a sentence each. *Pipelining* registers the middle of the chain: cut the 32-bit carry with a pipeline register after 16 slices, and the worst stage becomes $1.2 + 16 \\times 0.5 + 0.8 = 10.0$ ns — roughly half the ceiling, bought with 32 more flip-flops and one extra cycle of latency. *Carry-look-ahead* computes blocks of carries in parallel instead of waiting for the ripple: the depth falls from 32 stages to a handful of wide functions, and the LUT bill rises to pay for the width — 4.2’s trade, unchanged since chapter 4, now invoiced in LUTs. In both cures the two laws of this lesson move in opposite directions. The depth falls. The station count does not — the flow runs all seven stations identically either way.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The tool maps what you wrote — including its discipline',
    text: 'Synthesis will cheerfully hand you 64 LUTs of ripple-carry and then report an 18.0 ns ceiling, because the tool’s loyalty is to your RTL, not to your intent. The arithmetic of section 3 told you the LUT bill before the tools ran. The sum of this section told you the speed before the tools ran. A designer who cannot predict either number is not reading a synthesis report — merely admiring it.',
  },
  {
    kind: 'para',
    text: 'Notice, though, what the budget argument quietly assumed: that the mapped netlist is *the same machine* as the RTL, and that the behaviour you simulated is the behaviour the fabric will show. Both assumptions are exactly that — assumptions — until something verifies them. That something is the verification craft, and it is the last system this chapter has to teach. Five verifiers, five different questions, one habit.',
  },
]

// ==================== seat 93 — part-dld93-c.ts ====================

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
  { kind: 'heading', text: "The Verification Craft: Five Questions, Five Checkers" },
  {
    kind: 'para',
    text: "The seven stations turn RTL into a bitstream, and the arithmetic and the timing budget priced the two stations that dominate the bill. But a mapping you cannot check is a guess wearing a progress bar. So the industrial flow keeps a second census beside the first: five verification witnesses, each answering one question none of the others can. The stations ask *what does it cost?* The witnesses ask *does it behave?*, *did the tests reach everything?*, *is it still the same machine?*, *how fast can the clock run?* and *does it still behave when the delays are real?*.",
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
    text: "Picture a school play. The design under test is the cast on stage. The testbench is the teacher at the side: it rings the bell, hands out the lines, and checks every scene against the script. Now recall the two readers from 9.1: the same Verilog text is read by a *simulator*, which executes it event by event, and by a *synthesiser*, which maps it onto the fabric's primitives. The testbench is a module written for the first reader only. Inside it, everything the IEEE 1364.1 synthesis subset forbids — the number-sign delay, the initial block, file output, the loop without a clock bound — is not merely legal but the whole point. This is the code that makes simulated time happen. The testbench instantiates the device under test (the DUT — our 3-bit up counter from 9.1, the register-transfer notation of 7.4 written as code, whose next-state equations $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ are 6.4's K-map results). It generates the clock. It choreographs the stimulus. And — the organ that separates a testbench from a random number generator — it checks what comes back.",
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
    text: "Three organs, in the order the skeleton shows them. The clock generator is an always block that toggles the clock every 5 ns — a 10 ns period, an infinite loop the simulator runs happily and no synthesiser would ever accept. The stimulus holds reset across two active edges, then releases the counter into twelve free edges. The checker is the interesting one. It compares the DUT's count against a reference written from the specification — reset holds 0, otherwise add 1 modulo 8 — and never against a copy of the DUT's own code. Why not? A bug copied into the reference passes twice. It samples at the falling edge, half a period clear of the active edge, so every comparison reads a settled value. One honest wrinkle deserves its sentence: the count register is unknown until the first active edge clocks the reset through. An unknown value before the first clock is normal Verilog, not a fault — and our checker's first falling edge conveniently arrives only after that edge has done its work.",
  },
  {
    kind: 'figure',
    caption: "The testbench panel. Around the DUT: the stimulus (reset across two edges, then twelve free edges), the clock generator (a 10 ns period) and the checker (the reference law, and the comparison at every negedge). Below sits the run itself — the count reads unknown until the first active edge, rests at 0 through reset, walks the orbit 1…7, wraps to 0 on the eighth free edge, and ends at 4.",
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
      "Hence the testbench's verdict for this run: the machine behaved, for every cycle driven. That last clause is the honesty clause. Fourteen cycles is a sample, not a certificate — and it is exactly why the census continues with coverage, equivalence, timing analysis and the gate-level re-run.",
    ],
    answer: "The checker witnesses the whole free orbit — including the wrap on the eighth free edge — and reports zero mismatches. What it certifies is the fourteen cycles driven, no more.",
  },
  {
    kind: 'para',
    text: "A testbench answers *does it behave?* only for the cycles it actually drove, and a percentage is the honest way to say how much that was. Code coverage instruments the RTL and reports three fractions: the statements that executed at least once, the branch outcomes actually taken, and the states actually visited. Our counter lets us do all three by hand. Its always block has three executable arms — the reset arm, the wrap arm and the increment arm. Its branch points have four outcomes — rst taken and not taken, wrap taken and not taken. Its state register has 8 states.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: "Code coverage, honestly defined",
    text: "Line coverage is the fraction of executable statements that ran at least once; branch coverage, the fraction of if and case directions actually taken; state coverage, the fraction of a machine's states actually visited. In five-year-old words: coverage is the checklist after a treasure hunt — it says which hiding places the searchers actually looked in, never whether the treasure was found. All three are properties of the tests, not of the design: 100% line coverage certifies that every statement ran, not that any statement was right. A checker compared against a wrong reference earns 100% just as happily.",
  },
  {
    kind: 'para',
    text: "Now make the run impatient: shorten the free run from twelve edges to five. The counter walks 001, 010, 011, 100, 101 and stops — six of its eight states. The states 110 and 111 stay dark. Because the count never reaches 111, the wrap arm never executes: 2 of the 3 arms ran. Of the four branch outcomes, three were taken — reset both ways, and the wrap not taken — while the wrap direction never fired: 3 of 4. The tool prints the report shown below: lines 2 of 3 (67%), branches 3 of 4 (75%), states 6 of 8 (75%). Restore the twelve-edge run, and all three bars close to 100% — and the honest sentence survives the change: the report certifies what the tests reached, never what the machine does.",
  },
  {
    kind: 'figure',
    caption: "The impatient five-edge coverage report. The wrap arm never ran (lines 2 of 3). The wrap direction was never taken (branches 3 of 4). And the states 110 and 111 were never visited (states 6 of 8).",
    svg: dld93CoverageSvg(),
  },
  {
    kind: 'para',
    text: "Coverage counts what a sample touched; the flow's middle stations need a stronger witness. After synthesis rewrites the RTL as a netlist of gates, and again after technology mapping re-expresses those gates as LUTs and flip-flops, something must certify that the mapping changed the machine's form without changing its function. Simulation cannot. Our counter's complete transition table has 16 rows — 8 states times 2 values of rst — and a testbench drives 14 of them at best in the run above, while the flagship adder faces two 32-bit operands: $2^{64}$ input combinations, a number no regression run will ever enumerate. Formal equivalence checking takes the other road: it treats both descriptions as functions, and proves them equal.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "Equivalence checking is a theorem, not a test",
    text: "The prover establishes that the RTL and the mapped netlist compute identical next-state and output functions for every input combination and every state — all 16 rows for the counter, all $2^{64}$ for the adder. In five-year-old words: a test tastes a few cookies from the batch; a proof checks the whole recipe, so you know about every cookie without tasting one. A failed test witnesses a bug; a passed test proves only that the sampled cases behaved. A proof needs no samples at all: synthesis may rewrite, restructure or share logic as freely as it likes, and the theorem still holds as long as the functions stay equal.",
  },
  {
    kind: 'para',
    text: "The fourth witness owns the question the simulator cannot touch. An RTL simulation knows simulated time — our clock ticks every 10 ns — but the RTL model itself carries no propagation delays: the count changes the instant the edge fires, as if every gate were infinitely fast. So no number of runs can say how fast the clock may be allowed to run. Static timing analysis answers by arithmetic instead: it walks every register-to-register path in the mapped design and prices the slowest one — the timing law the book has carried since 7.5, now enforced by a tool. On the flagship of the timing-budget section the walk was $32 \\times 0.5 + 1.2 + 0.8 = 18.0$ ns: 32 carry stages at 0.5 ns, launched by a 1.2 ns clk-to-Q and captured against a 0.8 ns setup. Placement and routing then make the answer real. Once station 5 has poured the wires, the walk re-prices every path with the routed wire delays included, and names the critical one. Timing analysis is the verifier standing behind stations 4 through 6.",
  },
  {
    kind: 'para',
    text: "The fifth witness re-runs the same testbench against a different machine. After routing, the design exists as a netlist of the fabric's actual LUTs and flip-flops, and every cell carries the delay the timing walk measured. In this gate-level simulation the model finally has physics: signals take time to travel, and a cloud of logic does not land all at once. Here — and only here — chapter 8's hazards surface. The static hazard of 8.2: one input change reaches a gate by two paths of different length, and the output pulses briefly before settling to the value it held all along. The zero-delay RTL model could not show it, because in that model every path has the same length, namely zero. Our checker's falling-edge discipline is what keeps the pulse from being read as a failure. A glitch lives in the first nanoseconds after the active edge, and the checker samples half a period away.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "Where 8.2's hazards live",
    text: "Chapter 8 met the static hazard as a paper exercise on a gate circuit. In the flow it has an exact address: the post-route netlist, run gate-level with real delays. The RTL testbench cannot see the pulse; the gate-level re-run cannot miss it. And at scale — when the design is thousands of LUTs deep — nobody runs the experiment at all, and static timing analysis prices the paths instead. The census's five witnesses divide the labour. No one of them sees the whole machine.",
  },
  { kind: 'heading', text: "The open-tool census: the same flow, no licence" },
  {
    kind: 'para',
    text: "The seven stations and the five witnesses are a method, not a product. And the proof? The whole chain runs on open tools, without a single licence. The open-tool census names four. Yosys reads the design, lints it against the synthesizable subset, synthesises the RTL to a netlist and maps it to LUTs and flip-flops — stations 1 through 3. nextpnr places the mapped blocks, routes the wires through the switch boxes, runs the timing walk and writes the configuration bitstream — stations 4 through 7. Verilator and Icarus Verilog are the simulators — the first reader of the two-readers census — and between them they cover both simulation duties of the verification census: the RTL testbench before mapping, and the gate-level re-run against the annotated netlist after routing.",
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
    text: "Between the two simulators the division is temperament. Verilator compiles the design ahead of time and runs it at speed — that is what a long regression wants, the same tests re-run after every edit. Icarus Verilog interprets event by event — that is what a small design under a desk lamp wants. The vendor suites deserve exactly one sentence, and here it is: they run the same seven stations with their own solvers behind the licences. For the craft, the census carries a quieter moral — the tools are interchangeable because the method is the content. Learn the stations and the witnesses, and any vendor's manual becomes a dictionary, not a textbook. And a student with Yosys, nextpnr and a simulator can drive Verilog to bitstream — write, map, check, prove, price — without asking anyone's permission.",
  },
  { kind: 'heading', text: "The close: a chain of mappings, each with its verifier" },
  {
    kind: 'para',
    text: "Read the lesson's engine one last time, and it compresses to a single sentence: the synthesis flow is a chain of mappings, each followed by a verifier. Synthesis asks *what does it cost?* — and the LUT arithmetic of the mapping section answered in hardware: 2 LUTs a bit slice, 64 for the 32-bit ripple, 8 for the 4-bit cousin, 3 flip-flops for 5 states. The testbench asks *does it behave?* — for the cycles driven, as far as the sample reaches. Equivalence asks *is it still the same machine?* — and answers with a theorem over all inputs. Timing analysis asks *how fast?* — and answers with a sum, 18.0 ns on the flagship. Gate-level simulation asks *does it still behave with real delays?* — and lets chapter 8's hazards testify. Even the bitstream has its arithmetic: $2^k$ configuration bits per LUT, streamed to the chip at station 7. And the 16 bits of the 4-LUT are exactly 5.4's 16 ROM words for a 4-input truth table, now scattered across the fabric.",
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
    text: "The exam's Digital Logic section names HDL basics, PLD architectures and the design flow — and two of this lesson's numbers come up as fast arithmetic. The LUT count: a full adder is two 3-input functions, so 2 LUTs a slice; the 32-bit ripple is 64 LUTs at carry depth 32; the 4-bit cousin is 8 LUTs at depth 4; and 5 controller states need $\\lceil \\log_2 5 \\rceil = 3$ flip-flops — 6.3's state-assignment question returning as an encoding-width question. The timing sum: $32 \\times 0.5 + 1.2 + 0.8 = 18.0$ ns. Drill both until they are reflexes. They are marks, not mysteries.",
  },
  {
    kind: 'para',
    text: "Where does the flow ship? Forward into computer organisation, where this logic becomes architecture: the 64-LUT adder is an ALU slice waiting for a datapath; the $n$-bit register bank — $n$ flip-flops and not one LUT — is a register file; the 3-flip-flop controller is a control unit. The architect is the customer of the flow: somebody hands over a mapped, verified, timed data path and says *make it compute*. And forward to chapter 10, which steps back over the whole staircase the book has climbed — gates, combinational blocks, sequential machines, memory, programmable fabric, and now the flow itself. It shows the whole book as one story with one moral: every layer of the tower is logic, mapped and verified.",
  },
  {
    kind: 'para',
    text: "So the chapter's arc closes: 9.1 wrote the code, 9.2 bought the fabric, 9.3 ran the flow. Every station was a mapping. Behind every mapping stood a verifier. Write, map, check, prove, price — and check again. That is the modern craft of digital logic, and the tools, open or licensed, merely speed it up.",
  },
  {
    kind: 'terms',
    items: [
      { term: "Testbench", def: "a companion module, written in the full language. It generates the clock, drives the stimulus and checks the outputs of a design in simulation — and the synthesiser never reads it." },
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
        explain: "The 1364.1 subset is a contract between the design module and the synthesiser. The testbench is a companion module whose only reader is the simulator — the first of the two readers from 9.1. Option 0 has it backwards: a conforming synthesiser must reject, not absorb, a delay. Option 1 confuses simulated time with hardware — delays do not become gates. Option 2 reverses the instantiation: the testbench instantiates the DUT, never the reverse. Option 3 invents a target distinction. The subset is about constructs, and it is the testbench's non-design status, not its target, that exempts it.",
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
        explain: "Coverage is a reach metric: 100% line coverage means every statement executed at least once. Option 1 is exhaustive verification — the equivalence prover's territory, and no finite test run gets there. Option 2 is the equivalence checker's theorem, which coverage neither states nor implies. Option 3 belongs to static timing analysis, which is indifferent to which lines ran. Option 4 conflates state coverage — states visited — with checking. A run can visit all 8 states and still compare against a wrong reference.",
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
        explain: "Equivalence checking is a proof, not a sample: it establishes function equality over all cases — all 16 transition rows of the counter, not merely the driven ones. Option 0 describes gate-level simulation, which re-runs vectors. The proof needs none. Option 1 is wrong twice: the RTL has no speed to compare against, and equivalence says nothing about timing — that is the timing walk's question. Option 2 is the most a testbench could claim — agreement on a sample — which is precisely what the theorem goes beyond. Option 3 confuses a proof with a cost report. The prover compares functions, not LUT counts, and a correct mapping is free to change them.",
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
              "Check the arms: the reset arm ran during reset, and the increment arm ran on all five edges. But the wrap arm — the one that fires when the count reaches 111 — never ran, because the count never got there.",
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
              "Hence a run cut to five edges never reaches the wrap: the vector shortens to 1 through 5. The wrap direction stays untaken, and the coverage report opens exactly the gaps of the first exercise.",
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
              "Hence 16 rows, closed by proof. The bench samples; the prover certifies. And the frequency question, which neither answers, belongs to static timing analysis.",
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
              "Check the witnesses. The testbench, with coverage behind it, for behaviour. Formal equivalence checking for sameness after mapping. Static timing analysis for frequency. Gate-level simulation for behaviour with real delays.",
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

// ---------------------------------------------------------------------------
// Lesson 9.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson93: Lesson = {
  id: 'dld-synthesis-flow-verification',
  number: '9.3',
  title: 'The Synthesis Flow and Verification Craft',
  concepts: ['the 7-station flow: elaboration, synthesis, technology mapping, placement, routing, static timing, bitstream', 'the arithmetic of mapping: the full adder as a one-bit 2-LUT slice', 'the ripple flagship: 64 LUTs at carry depth 32', 'the timing budget: 32 stages x 0.5 ns + 1.2 + 0.8 = 18.0 ns', 'the verification census: testbench, coverage, equivalence, static timing, gate-level simulation', 'the open-tool roster: Yosys, nextpnr, Verilator, Icarus Verilog', 'mappings followed by verifiers: the flow as a chain of proof obligations'],
  objectives: ['list the seven stations and name each station’s verifier', 'map a full adder onto two 4-LUTs by hand', 'scale the LUT count and carry depth for n-bit ripple adders', 'compute the timing budget of a ripple chain and state the pipelining trade', 'write a testbench skeleton for the counter flagship', 'distinguish what the simulator proves from what equivalence and static timing prove'],
  prerequisites: ['dld-hardware-description-languages', 'dld-from-pla-to-fpga', 'dld-analysis-sequential-circuits'],
  sources: ['cs-dld-proglogic-census', 'cs-dld-mano-ch5'],
  blocks: [...blocks93a, ...blocks93b, ...blocks93c],
}

// ==================== seat 9R — part-dld9R-a.ts ====================

function dld9RUnitMapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'

  const islands = [
    {
      x: 225,
      title: '9.1 · the RTL idea',
      lines: [
        'registers + clouds',
        '3 description styles',
        'two readers: sim · synth',
        'IEEE 1364 · 1800 · 1076',
        '4-bit reg = 4 D FFs',
      ],
    },
    {
      x: 482,
      title: '9.2 · the fabric',
      lines: [
        'PLA 16 × 48 × 8',
        'PAL · CPLD · FPGA',
        '4-LUT: 16 SRAM bits',
        '65,536 functions (k=4)',
        'readout: 15 two-in muxes',
      ],
    },
    {
      x: 739,
      title: '9.3 · the flow',
      lines: ['the 7-station flow', 'full adder: 2 LUTs', '32-bit ripple: 64 LUTs', 'carry depth 32 · 18.0 ns'],
    },
  ]

  const bridges = [
    { cx: 179, top: 'notation', bottom: '→ code' },
    { cx: 436, top: 'code', bottom: '→ fabric' },
    { cx: 693, top: 'fabric', bottom: '→ bitstream' },
  ]

  const threads = [
    {
      y: 312,
      color: accent,
      name: 'abstraction:',
      chain: 'gates → RTL → netlist → bitstream — each level hides the one below',
    },
    {
      y: 362,
      color: accent2,
      name: 'economics:',
      chain: 'fixed-IC → PLA → PAL → CPLD → FPGA — unit cost versus NRE',
    },
    {
      y: 412,
      color: success,
      name: 'verification:',
      chain: 'eyeball check → testbench · coverage · equivalence — machines, because hand-checks do not scale',
    },
  ]

  const parts: string[] = []
  parts.push(
    `<svg viewBox="0 0 1000 450" role="img" aria-label="Unit 9 concept map: the hand craft of chapters 5 to 8 crosses the three seats over bridges into code, fabric and bitstream, with three bloodline threads below.">`,
  )
  parts.push(
    `<text x="500" y="32" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">Unit 9 — the concept map: three seats, three bridges, three bloodlines</text>`,
  )
  parts.push(
    `<rect x="15" y="120" width="118" height="110" rx="8" fill="${muted}" fill-opacity="0.08" stroke="${muted}" stroke-width="1.2"/>`,
  )
  parts.push(
    `<text x="74" y="152" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>ch.5-8</text>`,
  )
  parts.push(
    `<text x="74" y="172" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>the hand craft</text>`,
  )
  parts.push(
    `<text x="74" y="190" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>7.4's notation</text>`,
  )

  for (const isl of islands) {
    const cx = isl.x + 82.5
    parts.push(
      `<rect x="${isl.x}" y="100" width="165" height="160" rx="10" fill="${ink}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.4"/>`,
    )
    parts.push(
      `<text x="${cx}" y="124" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${isl.title}</text>`,
    )
    let ty = 150
    for (const line of isl.lines) {
      parts.push(
        `<text x="${cx}" y="${ty}" text-anchor="middle" ${font} font-size="11" fill="${ink}" ${halo}>${line}</text>`,
      )
      ty += 19
    }
  }

  for (const b of bridges) {
    parts.push(
      `<line x1="${b.cx - 40}" y1="178" x2="${b.cx + 28}" y2="178" stroke="${ink}" stroke-width="1.6"/>`,
    )
    parts.push(
      `<polygon points="${b.cx + 38},178 ${b.cx + 27},173 ${b.cx + 27},183" fill="${ink}"/>`,
    )
    parts.push(
      `<text x="${b.cx}" y="148" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}">${b.top}</text>`,
    )
    parts.push(
      `<text x="${b.cx}" y="164" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${accent}">${b.bottom}</text>`,
    )
  }

  parts.push(`<line x1="908" y1="178" x2="950" y2="178" stroke="${ink}" stroke-width="1.6"/>`)
  parts.push(`<polygon points="960,178 949,173 949,183" fill="${ink}"/>`)
  parts.push(
    `<text x="934" y="156" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}">ch.10 · COA</text>`,
  )

  parts.push(
    `<text x="40" y="284" ${font} font-size="11.5" font-weight="600" fill="${muted}">the three bloodlines — one thread per story, left to right through all three seats:</text>`,
  )
  for (const t of threads) {
    parts.push(`<line x1="40" y1="${t.y}" x2="922" y2="${t.y}" stroke="${t.color}" stroke-width="2"/>`)
    parts.push(`<polygon points="932,${t.y} 921,${t.y - 5} 921,${t.y + 5}" fill="${t.color}"/>`)
    parts.push(
      `<text x="45" y="${t.y - 10}" ${font} font-size="11.5" font-weight="600" fill="${t.color}">${t.name}</text>`,
    )
    parts.push(`<text x="150" y="${t.y + 18}" ${font} font-size="11" fill="${muted}">${t.chain}</text>`)
  }
  parts.push(`</svg>`)
  return parts.join('')
}

function dld9RLadderRecapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'

  const rungs = [
    {
      y: 76,
      name: 'FPGA — the AND-OR core gives way to LUTs',
      d1: 'any function of k inputs · a 4-LUT holds 16 SRAM bits',
      d2: '+ flip-flops · routing sea · IO · block RAM / DSP',
    },
    {
      y: 168,
      name: 'CPLD — many PAL macrocells on one die',
      d1: 'the interconnect wires outputs back to the inputs',
      d2: 'the many-PALs-on-one-chip step of the ladder',
    },
    {
      y: 260,
      name: 'PAL — the OR plane is fixed',
      d1: 'cheaper and faster than the PLA',
      d2: 'each output sees only its allotted terms — no sharing',
    },
    {
      y: 352,
      name: 'PLA — both planes programmable',
      d1: '82S100: 16 inputs × 48 product terms × 8 outputs',
      d2: 'product terms shared across all eight outputs',
    },
  ]

  const parts: string[] = []
  parts.push(
    `<svg viewBox="0 0 760 480" role="img" aria-label="The programmable ladder from the PLA rung up to the FPGA rung, fuse dots marking each rung's programmable element, with the pinned census numbers beside each rung.">`,
  )
  parts.push(
    `<text x="380" y="28" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}">the programmable ladder — four rungs, every number engine-verified</text>`,
  )
  parts.push(`<line x1="72" y1="64" x2="72" y2="436" stroke="${muted}" stroke-width="1.5"/>`)
  parts.push(`<line x1="688" y1="64" x2="688" y2="436" stroke="${muted}" stroke-width="1.5"/>`)
  parts.push(
    `<text x="72" y="54" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${muted}">inputs</text>`,
  )
  parts.push(
    `<text x="688" y="54" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${muted}">outputs</text>`,
  )

  for (const r of rungs) {
    const mid = r.y + 38
    parts.push(
      `<rect x="130" y="${r.y}" width="500" height="76" rx="8" fill="${ink}" fill-opacity="0.05" stroke="${ink}" stroke-width="1.2"/>`,
    )
    parts.push(`<line x1="76" y1="${mid}" x2="118" y2="${mid}" stroke="${muted}" stroke-width="1.4"/>`)
    parts.push(`<polygon points="127,${mid} 116,${mid - 5} 116,${mid + 5}" fill="${muted}"/>`)
    parts.push(`<line x1="636" y1="${mid}" x2="674" y2="${mid}" stroke="${muted}" stroke-width="1.4"/>`)
    parts.push(`<polygon points="683,${mid} 672,${mid - 5} 672,${mid + 5}" fill="${muted}"/>`)
    parts.push(
      `<text x="310" y="${r.y + 26}" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>${r.name}</text>`,
    )
    parts.push(
      `<text x="310" y="${r.y + 46}" ${font} font-size="11" fill="${muted}" ${halo}>${r.d1}</text>`,
    )
    parts.push(
      `<text x="310" y="${r.y + 63}" ${font} font-size="11" fill="${muted}" ${halo}>${r.d2}</text>`,
    )
  }

  parts.push(
    `<rect x="150" y="92" width="64" height="44" rx="4" fill="${accent}" fill-opacity="0.1" stroke="${accent}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="182" y="112" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>LUT</text>`,
  )
  parts.push(
    `<text x="182" y="127" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>16 bits</text>`,
  )
  parts.push(`<line x1="214" y1="114" x2="228" y2="114" stroke="${muted}" stroke-width="1.3"/>`)
  parts.push(
    `<rect x="228" y="92" width="44" height="44" rx="3" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="250" y="112" text-anchor="middle" ${font} font-size="11.5" font-weight="600" fill="${ink}" ${halo}>FF</text>`,
  )
  parts.push(
    `<text x="250" y="127" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>state</text>`,
  )

  parts.push(
    `<rect x="150" y="180" width="58" height="40" rx="4" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="179" y="203" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>PAL blk</text>`,
  )
  parts.push(`<line x1="208" y1="204" x2="228" y2="214" stroke="${muted}" stroke-width="1.3"/>`)
  parts.push(`<circle cx="218" cy="209" r="3" fill="${accent}"/>`)
  parts.push(
    `<rect x="228" y="196" width="58" height="40" rx="4" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="257" y="219" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>PAL blk</text>`,
  )

  parts.push(
    `<rect x="150" y="272" width="58" height="44" rx="4" fill="${accent}" fill-opacity="0.1" stroke="${accent}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="179" y="286" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>AND</text>`,
  )
  parts.push(`<circle cx="166" cy="297" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="192" cy="297" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="166" cy="308" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="192" cy="308" r="2.2" fill="${accent}"/>`)
  parts.push(`<line x1="208" y1="294" x2="220" y2="294" stroke="${muted}" stroke-width="1.3"/>`)
  parts.push(`<polygon points="230,294 221,290 221,298" fill="${muted}"/>`)
  parts.push(
    `<rect x="232" y="272" width="58" height="44" rx="4" fill="${muted}" fill-opacity="0.1" stroke="${muted}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="261" y="286" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>OR</text>`,
  )
  parts.push(
    `<text x="261" y="304" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>(fixed)</text>`,
  )

  parts.push(
    `<rect x="150" y="364" width="58" height="44" rx="4" fill="${accent}" fill-opacity="0.1" stroke="${accent}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="179" y="378" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>AND</text>`,
  )
  parts.push(`<circle cx="166" cy="391" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="192" cy="391" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="166" cy="402" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="192" cy="402" r="2.2" fill="${accent}"/>`)
  parts.push(`<line x1="208" y1="392" x2="220" y2="392" stroke="${muted}" stroke-width="1.3"/>`)
  parts.push(`<polygon points="230,392 221,388 221,396" fill="${muted}"/>`)
  parts.push(
    `<rect x="232" y="364" width="58" height="44" rx="4" fill="${accent}" fill-opacity="0.1" stroke="${accent}" stroke-width="1.3"/>`,
  )
  parts.push(
    `<text x="261" y="378" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>OR</text>`,
  )
  parts.push(`<circle cx="248" cy="391" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="274" cy="391" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="248" cy="402" r="2.2" fill="${accent}"/>`)
  parts.push(`<circle cx="274" cy="402" r="2.2" fill="${accent}"/>`)

  parts.push(
    `<text x="380" y="462" text-anchor="middle" ${font} font-size="11" fill="${muted}">the ladder climbs bottom to top: PLA → PAL → CPLD → FPGA</text>`,
  )
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks9Ra: Block[] = [
  {
    kind: 'heading',
    text: "The unit census: three seats, three flagships",
  },
  {
    kind: 'para',
    text: "This lesson closes Unit 9, and a closing review owes you more than a summary. A summary repeats. A review re-derives. So think of the last day of school. A good teacher does not read the old notes aloud again. She asks you to rebuild each lesson from memory. That is what we do here. We will walk the unit's three seats once more — 9.1 the RTL idea, 9.2 the programmable ladder, 9.3 the synthesis flow — and check that every flagship number still stands: the LUT counts, the plane census, the timing budget. Then the lesson turns outward. There is a concept map that names every bridge. There are the three bloodlines that explain why the craft moved. There is a re-tally of the honest trades. There is a ten-question self-test you grade yourself. And there is a one-week drill plan that schedules the forgetting. Chapter 9's claim was bold. The same logic you built by hand in chapters 4 through 8 can now be written in an **HDL** — a hardware description language, code that describes a circuit. And that code can be mapped onto programmable fabric. This review is where the claim either holds together or falls apart.",
  },
  {
    kind: 'para',
    text: "Seat 9.1 updated how logic is written. The **RTL** idea says a circuit is **registers** plus the **combinational clouds** between them. A register is a little bag that holds one number until the clock's bell rings. The clouds are all the busy thinking that happens between the bags. This is exactly the register-transfer notation of 7.4, now written as code: always @(posedge clk) blocks for the registers, continuous assigns and processes for the clouds. And here is the magic trick. Every posedge block infers a register, which is why a 4-bit register with synchronous reset costs exactly 4 D flip-flops — 6.1's devices, 7.1's gathering, summoned by inference instead of drawn by hand. The same seat then met the two readers. The **simulator** executes the text event by event, in zero time for RTL, and answers one question: *does it behave?* The **synthesiser** maps the same text onto the target's primitives and answers the other: *what does it cost?* One text, two readers, two verdicts.",
  },
  {
    kind: 'para',
    text: "The three description styles deserve one more pass, because professionals choose among them daily. **Structural description** — gate and module instances — is a **netlist** in code: the full list of parts and wires, typed out. It says exactly what hardware you mean and nothing more, which makes it the style of leaf cells and of models that must mirror a known netlist. **Dataflow** — continuous assigns — spells each cloud as equations, and suits the arithmetic edges of a design. **Behavioural** — always blocks with if and case — thinks in intent and lets the synthesiser find the gates, which is where most modern RTL lives. The census is small. The judgement is in feeding the right reader, and the two-readers idea is what keeps that judgement honest.",
  },
  {
    kind: 'para',
    text: "The counter flagship tied the seat to its ancestors. The 3-bit up counter whose K-maps you drew in 6.4 has next-state equations $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$. And the behavioural line if (count == 3'b111) count <= 0; else count <= count + 1; infers precisely those equations — the synthesiser re-derives your K-maps from an if-statement. The standards census framed it all in law. Verilog is IEEE 1364, with its 2005 revision numbered 1364-2005. The RTL synthesis subset is contracted under IEEE 1364.1-2002. SystemVerilog is IEEE 1800. VHDL is IEEE 1076, born in 1987 and revised through 2008. Those numbers are pure recall — nothing about them can be derived. That is exactly why the drill plan at the end of this lesson schedules them for spaced repetition rather than trusting them to chance.",
  },
  {
    kind: 'equation',
    latex: "D_0 = Q_0' \\qquad D_1 = Q_1 \\oplus Q_0 \\qquad D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)",
    note: "6.4's next-state equations for the 3-bit up counter. The K-map answer, now inferred from the if/else count loop instead of drawn by hand.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "The subset law is a contract, not a scolding",
    text: "Testbenches, delays (#), initial-value side effects, file I/O and while-loops without a clock bound all simulate — and none of them synthesize. IEEE 1364.1-2002 draws the line honestly. Simulation is the richer world. Synthesis is the narrower one. The professional move is knowing which world each line of your text belongs to. The two-readers idea and the subset law are the same idea seen from both sides of the border. In five-year-old words: some lines of your text are pretend-play only. They are wonderful for imagining — and they must never be asked to become real gates. The subset law is the list that says which is which.",
  },
  {
    kind: 'para',
    text: "Seat 9.2 updated what logic is written onto. The programmable ladder has four rungs, and every rung is an economics answer wearing a circuit diagram. The **PLA** offers a programmable AND plane feeding a programmable OR plane. Its banked flagship, the 82S100 of 5.4's program tables, is a 16 × 48 × 8 array — sixteen inputs, forty-eight product terms, eight outputs, every term shareable by every output. The **PAL** freezes the OR plane: cheaper and faster, but each output sees only its allotted product terms, with no sharing across outputs. The **CPLD** sets several PAL-family **macrocell** blocks on one die and adds a programmable interconnect that wires outputs back to inputs — the many-PALs-on-one-chip step. And the **FPGA** replaces the AND-OR core entirely: lookup tables plus flip-flops in a routing sea, ringed by IO blocks and block RAM/DSP slices.",
  },
  {
    kind: 'para',
    text: "The **lookup table (LUT)** is the load-bearing idea of the top rung, and its law is pure arithmetic. A LUT is a tiny answer book: its inputs pick the page, and its stored bits hold the answer. A k-input LUT holds $2^k$ **SRAM** configuration bits — SRAM is the little on-chip memory that keeps what you write — so the 2-LUT holds 4 bits, the 4-LUT holds 16 and the 6-LUT holds 64. And any Boolean function of k inputs fits, a promise no AND-OR plane can make. The function census counts what that promise buys. Boolean functions of k variables number $2^{2^k}$, so four variables give $2^{16} = 65{,}536$ functions, and a single 4-LUT — sixteen bits of SRAM — can hold any one of them. Reading the stored function out is a mux tree of $2^k - 1$ two-input **muxes** steered by the k inputs — a mux is a tiny switch that picks one of two roads. That is fifteen muxes for the 4-LUT and sixty-three for the 6-LUT — 5.2's mux law returning at the heart of the fabric. And the **fracturable pair** — two 4-LUTs feeding one 2:1 mux steered by a fifth input — implements any 5-input function on 64 shared bits. It is the standard split by which a 6-LUT is built as two 5-LUTs.",
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: '2^k \\text{ SRAM bits per } k\\text{-input LUT}',
    note: "So k = 2 gives 4 bits, k = 4 gives 16, k = 6 gives 64. And any function of the k inputs fits inside the cell.",
  },
  {
    kind: 'formula',
    name: 'The function census',
    latex: '2^{2^k} \\text{ functions of } k \\text{ variables}',
    note: "At k = 4 that is $2^{16} = 65{,}536$ functions. And a single 4-LUT can hold any one of them.",
  },
  {
    kind: 'figure',
    caption:
      "The programmable ladder, bottom rung to top. Input and output rails sit at left and right, and each rung's programmable element is marked by fuse dots. The PLA fuses both planes — the 82S100's 16 × 48 × 8 census, terms shared across all eight outputs. The PAL fuses only the AND plane — the fixed OR makes it cheaper and faster, with no sharing. The CPLD wires PAL macrocell blocks through a dotted programmable interconnect. The FPGA replaces the AND-OR core with a LUT cell — 16 SRAM bits, any of 65,536 four-input functions — plus flip-flops, routing sea, IO and block RAM/DSP.",
    svg: dld9RLadderRecapSvg(),
  },
  {
    kind: 'para',
    text: "Seat 9.3 updated the journey between the code and the chip, and its flow has seven stations you should be able to recite like a staircase. Picture a car wash: the car goes in muddy, every worker does one small job, and the car comes out shiny. The HDL text enters and is read and checked at elaboration and lint — station 1. Synthesis — station 2 — reduces it to a technology-independent netlist. Technology mapping — station 3 — re-derives the equations onto LUTs and flip-flops and packs them into blocks. Placement — station 4 — fixes where those blocks sit. Routing — station 5 — fixes the wires between them. **Static timing analysis** — station 6 — walks the **critical path** — the slowest road through the machine — with real delays, and prices the frequency question. **Bitstream generation** — station 7 — streams the configuration, the $2^k$ bits per LUT, to the chip. The open-tool census is the same staircase without the vendor licences: Yosys for synthesis, nextpnr for place-and-route, Verilator and Icarus Verilog for simulation.",
  },
  {
    kind: 'para',
    text: "The seat's arithmetic flagship is the full adder. Its sum $a \\oplus b \\oplus c_{in}$ and its carry-out $a \\cdot b + c_{in} \\cdot (a \\oplus b)$ are each functions of three inputs, so each fits one 4-LUT — one bit slice costs 2 LUTs, riding the fabric's carry chain. Scale to 32 bits and the ripple flagship appears: 64 LUTs with a carry depth of 32, and a critical path of 0.5 ns per stage plus 1.2 ns of clk-to-Q plus 0.8 ns of setup — 18.0 ns, the honest ceiling of the ripple discipline. The small cousin checks out at 8 LUTs and carry depth 4, which is the same arithmetic at a size you can verify in your head. The verification census closed the seat with five layers. The **testbench** — a little robot checker you write for your design — drives inputs and checks outputs in simulation. **Code coverage** measures which RTL lines and states the tests exercised. **Formal equivalence** proves the mapped netlist equals the RTL — a theorem, not a test. Static timing analysis closes the frequency question the simulator cannot answer. And **gate-level simulation** re-runs the tests against the post-route netlist with real delays.",
  },
  {
    kind: 'table',
    caption: "The unit census at a glance. Every number was engine-verified before it reached this page.",
    head: ["Seat", "The flagship", "The engine-verified numbers"],
    rows: [
      ["9.1 · the RTL idea", "the 4-bit register with synchronous reset", "4 D flip-flops, inferred — every posedge block is a register"],
      ["9.1 · the RTL idea", "the 3-bit up counter", "$D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ — the K-map equations, inferred from code"],
      ["9.1 · the RTL idea", "the standards census", "Verilog 1364 and 1364-2005 · subset 1364.1-2002 · SystemVerilog 1800 · VHDL 1076"],
      ["9.2 · the fabric", "the 82S100 PLA", "16 inputs × 48 product terms × 8 outputs — both planes programmable"],
      ["9.2 · the fabric", "the LUT and its censuses", "$2^k$ bits per cell — 4, 16, 64 at k = 2, 4, 6 · 65,536 four-input functions · the 15-mux readout"],
      ["9.3 · the flow", "the ripple flagship", "2 LUTs per bit slice · 64 LUTs at depth 32 · the 18.0 ns critical path"],
      ["9.3 · the flow", "the FSM flagship", "5 controller states → 3 state flip-flops — 6.3's question at code level"],
      ["9.3 · the flow", "the open tools", "Yosys · nextpnr · Verilator · Icarus Verilog — the 7 stations, no vendor licences"],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "The unit in one sentence",
    text: "Here is the unit in one breath. The logic you built by hand in chapters 4 through 8 — gates from axioms, minimised by K-maps, sequenced by flip-flops, gathered into registers — is now specified in an HDL and mapped onto programmable fabric. And every number that claim rests on in this lesson was engine-verified before it reached the page. If you keep one sentence from Unit 9, keep that one.",
  },
  {
    kind: 'heading',
    text: "The concept map: one honest edge chain",
  },
  {
    kind: 'para',
    text: "A concept map is honest only if every edge names its bridge, so here is the unit's chain with all bridges named. It begins in 7.4, where register-transfer notation wrote each transfer as an arrow between named registers. The first bridge — notation to code — turns each transfer arrow into an always @(posedge clk) block. The RTL of 9.1 is that notation, written as compilable text. The second bridge — code to fabric — is the synthesiser's cost question answered: the text becomes LUTs and flip-flops on a structure descended from 5.4's program tables. The third bridge — fabric to bitstream — is station 7 of 9.3's flow, where the $2^k$ configuration bits per LUT are streamed onto a blank chip. And the chain runs on past the unit. Chapter 10 maps the whole book, and computer organisation receives the register-level machines this logic becomes.",
  },
  {
    kind: 'figure',
    caption:
      "The unit as one map. 7.4's register-transfer notation leaves the hand craft of ch.5-8 and crosses the three seats — the RTL idea, the fabric, the flow. It crosses the bridges notation → code, code → fabric and fabric → bitstream, then hands on to ch.10 and COA. Beneath the islands, the three bloodlines run left to right through all three seats: abstraction, economics and verification.",
    svg: dld9RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: "The middle bridge deserves a second look, because it is where the unit's oldest and newest ideas shake hands. A PLA program table — 5.4's artifact — is a truth table drawn as fuses: the 82S100's 16 × 48 × 8 plane is programmed by deciding which crossings live and which blow. A LUT is a truth table stored in SRAM — the 4-input table's sixteen rows are the same sixteen words a ROM would hold, and the same sixteen bits a 4-LUT holds. That is the ROM-as-logic bridge in one line: an n-input function table fits a $2^n$-word ROM, and the 4-input table needs 16 words. The program table did not die. It shrank into a cell and multiplied by the hundred thousand.",
  },
  {
    kind: 'para',
    text: "The map's deeper lesson is what each bridge refuses to carry. Notation to code carries structure — registers stay registers, transfers stay transfers — but refuses the gate drawings, and refusing them is the point of abstraction. Code to fabric carries behaviour but refuses the simulation-only constructs: the subset law patrols that bridge, and IEEE 1364.1-2002 is the patrol's written order. Fabric to bitstream carries configuration but refuses intent — once the bits are streamed, the chip neither knows nor cares whether your HDL was elegant. Every bridge drops something on purpose. And being able to say what each bridge drops is the fastest whole-unit review you can run in your head.",
  },
  {
    kind: 'para',
    text: "Walk the chain backwards once, because that is the direction verification faces. From the bitstream, can you recover the RTL? Not by reading it — the bits carry configuration, not intent — which is why formal equivalence checking exists: it proves the mapped netlist still equals the text it came from. From the netlist, can you recover the behaviour? Only by re-running tests against it with real delays — gate-level simulation's job. From the RTL, can you recover the specification? No tool attempts that one at all, which is why the testbench, checked against your own intent, is where professional verification begins. The forward chain builds. The backward chain audits.",
  },
  {
    kind: 'para',
    text: "Use the map as a revision game, not a poster. Cover an island and rebuild it from its neighbours: given only the bridges, what must 9.2 have contained? Given the fabric island and the bitstream bridge, what must station 7 do? Given 7.4's notation and the code bridge, what does an always block infer? Each question is answerable in one step from the census table above, and one step is this review's standard of proof — the same standard the engine used when it verified every number in this lesson.",
  },
  {
    kind: 'para',
    text: "Two habits make the map stick. First, draw it from memory on a blank sheet — the islands hold five lines each, and any line you cannot reproduce names the section to re-read. Second, quiz the bridges: each bridge is a verb phrase — notation to code, code to fabric, fabric to bitstream — and every verb phrase in this unit is also an exam-shaped question. The map is not content. It is a retrieval plan.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'RTL',
        def: "Register-transfer level. A circuit described as registers plus the combinational clouds between them — 7.4's notation, written as code.",
      },
      {
        term: 'Synthesizable subset',
        def: "The fragment of the HDL the synthesiser accepts. It is contracted as IEEE 1364.1-2002. Testbenches, delays, initial-value side effects, file I/O and unbounded while-loops stay outside it — they simulate but do not synthesize.",
      },
      {
        term: 'Lookup table (LUT)',
        def: "A k-input cell holding $2^k$ SRAM configuration bits. It can implement any Boolean function of its inputs — 4 bits at k = 2, 16 at k = 4, 64 at k = 6. A tiny answer book, its page picked by the inputs.",
      },
      {
        term: 'Fracturable pair',
        def: "Two 4-LUTs feeding one 2:1 mux steered by a fifth input. Together they hold any 5-input function on 64 shared bits — how a 6-LUT is really built, as two 5-LUTs.",
      },
      {
        term: 'Macrocell',
        def: "The PAL-family block — programmable AND, fixed OR, a register at its side. A CPLD replicates it many times on one die and wires the copies together with its interconnect.",
      },
      {
        term: 'Program table',
        def: "5.4's artifact. The truth table of a PLA, drawn as fuse decisions at the plane's crossings — the ancestor of the LUT's SRAM bits.",
      },
      {
        term: 'Bitstream',
        def: "The configuration file station 7 streams to the chip — the $2^k$ bits per LUT, made real.",
      },
      {
        term: 'Static timing analysis',
        def: "Station 6 of the flow. It walks the critical path with real delays — 18.0 ns on the ripple flagship — and closes the frequency question the simulator cannot.",
      },
      {
        term: 'Formal equivalence checking',
        def: "The verification step that proves the mapped netlist equals the RTL — a theorem, not a test.",
      },
      {
        term: 'Code coverage',
        def: "The metric reporting which RTL lines and states the tests actually exercised — a fact about the tests, not a proof of correctness.",
      },
      {
        term: 'NRE',
        def: "Non-recurring engineering cost — the one-time masks and setup. The fixed-IC rung pays it alone; the programmable rungs share it across every customer.",
      },
    ],
  },
  {
    kind: 'para',
    text: "The map names the bridges; the next section walks the three threads beneath them. A map tells you where the unit went. The bloodlines tell you why it went there. And the why is what the exam and the profession both examine.",
  },
]

// ==================== seat 9R — part-dld9R-b.ts ====================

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
    text: "Three stories run the length of this unit, and calling them bloodlines is deliberate: each is a lineage of ideas in which every generation answers a pressure the previous one created. The **abstraction** line climbs — gates, then RTL, then netlist, then bitstream — and each level hides the one below it. The **economics** line marches — fixed IC, then PLA, then PAL, then CPLD, then FPGA — and every rung renegotiates unit cost against **NRE**, the design-mask trade. The **verification** line armours up — the eyeball check of 6.5, then the testbench, then coverage, then formal equivalence — because the machines outgrew the eyeball. None of the three is optional reading for the exam either: the modern syllabus's named topics — HDL basics, PLD architectures, the design flow — draw one question from each bloodline.",
  },
  {
    kind: 'para',
    text: "Walk the abstraction line first. At the bottom sit the gates — the book's axioms made silicon. One level up, the RTL of 9.1 describes registers and clouds and refuses to mention gates at all. An always @(posedge clk) block is a register because the synthesiser says so, not because you drew four flip-flops. One level up again, the netlist of stations 2 and 3 names only LUTs, flip-flops and wires. The counter's three next-state equations have become three configuration problems of at most three inputs each — one 4-LUT per equation, 16 bits to a cell. At the top, the bitstream is pure configuration, sixteen bits per LUT streamed at station 7, with no memory of the code it came from. Each level is useful precisely because it cannot see the level below it. The hiding is a service, not a loss. And it is what lets a million-gate design be discussed in a page of text.",
  },
  {
    kind: 'para',
    text: "The economics line tells a money story with a circuit diagram attached. Picture a cake shop. A dragon-shaped cake needs a mould made just for it, and the mould costs a fortune — sensible only if you bake a thousand dragon cakes. A plain cookie cutter costs almost nothing and serves every customer. A fixed IC pays the whole NRE — masks, setup, the frozen design — for one product, so its unit cost is glorious at huge volumes and ruinous below them. The PLA amortises the masks across every customer: the vendor freezes the die, you program the fuses, and the 82S100's 16 × 48 × 8 plane serves any sixteen-input, eight-output sum-of-products need that walks in. The PAL trades sharing for speed and silicon: freeze the OR plane as well, give each output its allotted terms, and the die is cheaper and the path faster — with no term borrowing across outputs. The CPLD prints many macrocells on one die and lets a programmable interconnect wire outputs back to inputs. The FPGA abandons the AND-OR core for LUTs — any function of k inputs, not just sums of products — and surrounds them with flip-flops, a routing sea, IO blocks and block RAM/DSP slices. Every rung is the same negotiation: what you pay once versus what you pay per part.",
  },
  {
    kind: 'para',
    text: "Notice what the economics ladder never renegotiates: the logic itself. F1 = A·B + A′·C fits a PLA's shared plane, a PAL macrocell's allotted terms, or a 4-LUT's sixteen bits — the same function at every rung, and only the bill changes. That is why the unit could teach the ladder as economics rather than as new circuit theory: once a function is specified, the rung is a purchase decision. The bloodlines braid at exactly this point — abstraction made the function portable, and portability is what makes the economics line shoppable at all.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: "One die, many customers",
    text: "The economics bloodline begins with a bargain like the 82S100: sixteen inputs, forty-eight product terms, eight outputs, both planes programmable. The vendor paid for the die once. Every customer's design was a fuse pattern in a 5.4-style program table — the mask cost shared across all of them. An FPGA fabric is the same bargain scaled to a routing sea. The chip ships blank. The whole design arrives later as a bitstream, and nobody's logic requires anybody's masks. That is the design-mask trade in one paragraph.",
  },
  {
    kind: 'para',
    text: "The verification line is the unit's conscience. In 6.5 you checked a counter by eyeball: one timing diagram, one wraparound, one satisfied squint. That method does not survive contact with a 64-LUT, depth-32 adder on an 18.0 ns budget. No eyeball prices a critical path. No eyeball can watch every state of a machine with thousands of them. So the modern census armours up in five layers. The testbench drives inputs and checks outputs in simulation. Code coverage reports which RTL lines and states the tests actually exercised. Formal equivalence checking proves the mapped netlist equals the RTL — a theorem, not a test. Static timing analysis closes the frequency question the simulator cannot answer, because RTL simulation runs in zero time. And gate-level simulation re-runs the testbench against the post-route netlist with real delays.",
  },
  {
    kind: 'para',
    text: "Read the census as a chain of blind-spot patches and it stops being a list to memorise. The testbench is finite, so coverage audits it. Coverage says nothing about post-mapping correctness, so formal equivalence proves it. Equivalence says nothing about time, so static timing analysis prices it. The analyser assumes the netlist behaves as routed, so gate-level simulation re-runs the tests with real delays. No layer trusts the layer below. That structural distrust, not any single tool, is what verification means in the modern flow. It is also how the flow catches at scale the hazards 8.2 taught you to hunt by hand: the races that live between your test vectors are exactly what a timing analyser is for.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "A theorem, not a test",
    text: "A testbench can show that a bug is present. It can never show that bugs are absent, because it checks only the vectors you thought to drive. Formal equivalence checking changes the verb. It proves that the mapped netlist computes the same functions as the RTL — every input, no sampling, no luck. That is why the census lists it separately from every kind of testing, and why a proof is the only honest answer to the question *did the mapping change my logic?* In five-year-old words: tasting one cookie does not prove the whole batch is good. A proof tastes every cookie at once.",
  },
  {
    kind: 'para',
    text: "One design makes all three lines visible at once — the counter again, the unit's smallest complete citizen. Watch it walk.",
  },
  {
    kind: 'example',
    title: "Illustration 1. The bloodlines walked — one counter, three stories",
    steps: [
      "Take the 3-bit up counter of 6.4 — the one whose K-maps gave $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$. At the gate level it is a page of drawing. That page is the ground floor of the abstraction line.",
      "So climb one level: the always @(posedge clk) text if (count == 3'b111) count <= 0; else count <= count + 1; says the same machine in behavioural style. The synthesiser infers the identical equations. The code hides the gates — the first act of abstraction, performed by a semicolon.",
      "Now let the synthesiser ask its question — what does it cost? Each next-state equation is a function of at most three inputs, so each fits one 4-LUT with 16 configuration bits. The three state bits ride three flip-flops that 6.1 drew and the code only implied. The netlist level has now hidden the RTL. And the bitstream — those 16-bit columns, streamed at station 7 — hides the netlist.",
      "Check the economics: in the CPLD era this counter would have ridden a single PAL macrocell — a cheap die with a fixed OR plane. On a modern FPGA it costs a few LUTs out of a routing sea, with block RAM and DSP slices idling beside it. The rung is a unit-cost-versus-NRE decision — the logic never changed.",
      "Hence the audit: in 6.5 you eyeballed this counter's timing diagram. Here a testbench drives the wrap at 3'b111, code coverage reports whether that branch ever executed, formal equivalence proves the mapping faithful, and static timing analysis — not the simulator — certifies the register-to-register path.",
    ],
    answer:
      "One design, three bloodlines. Every level of abstraction was paid for on an economics rung and audited by a verification machine — and the equations never changed. That last clause is the whole unit's alibi.",
  },
  {
    kind: 'heading',
    text: "The honest trades, counted again",
  },
  {
    kind: 'para',
    text: "Every seat in this unit ended by confessing what it gave up, and a review that skipped the confessions would be advertising rather than engineering. Four trades are worth re-tallying, and they share one shape: a discipline you keep, a convenience you buy, a price you sign for. The unit's honesty was never that the tools make it easy. It was always that here is the invoice — and the invoice is where the learning lives.",
  },
  {
    kind: 'para',
    text: "First trade: hand-drawn versus synthesised. The modern flow's claim is not that 4.1's six-step discipline is obsolete. It is that the tool now performs the discipline's drawing steps at a scale no hand can match. But the discipline's thinking steps cannot be delegated: specify the behaviour, state the constraints, choose an architecture, know what the equations mean. The synthesiser will faithfully map a bad equation onto beautiful fabric. The K-maps of 6.4 and the mapper's re-derivation at station 2 are the same mathematics pointed in opposite directions. An engineer who cannot do one cannot check the other. The tool removes the drawing, not the understanding — write that on the workshop wall.",
  },
  {
    kind: 'para',
    text: "Second trade: simulation versus synthesis — the two readers again, now standing as a design decision. One text faces two readers with different questions. The simulator asks whether it behaves, executing event by event in zero time for RTL. The synthesiser asks what it costs, mapping the text onto LUTs and flip-flops. The subset law is the peace treaty between them. Testbenches, delays, initial-value side effects, file I/O and while-loops without a clock bound belong to the simulator's world and are refused at the IEEE 1364.1-2002 border. The professional habit is keeping the border visible. The testbench is allowed to be unbuildable, because its job is to imagine. The synthesised core is obliged to be buildable, because its job is to exist.",
  },
  {
    kind: 'para',
    text: "Third trade: PLA sharing versus PAL speed, with the unit's own teaching array as witness. F1 = A·B + A′·C needs two product terms. F2 = A′ + B′·C needs two more. None coincide, so the shared AND plane must hold 4 distinct terms — and the honest teaching census grants the plane five slots: a 3-input × 5-PT × 2-out array. That sharing is the PLA's whole personality: on an 82S100-style plane, any of the eight outputs can OR any of the forty-eight terms. The PAL spends the flexibility deliberately: freeze the OR plane, wire each output to its allotted terms. The die gets cheaper and the path gets faster, but F1 can no longer borrow a term F2 is already using. The census numbers make the trade concrete instead of nostalgic. Sharing costs silicon and speed. Fixing saves both and loses reuse.",
  },
  {
    kind: 'derivation',
    title: "The ripple ceiling, re-priced",
    statement:
      "The fourth trade's invoice. A 32-bit ripple-carry adder on 4-LUTs pays 2 LUTs per bit — 64 LUTs. It pays again in time, because the carry must walk all 32 slices. Price the register-to-register path from the three pinned costs.",
    steps: [
      {
        label: "the chain",
        formula: "32 \\times 0.5\\ \\text{ns} = 16.0\\ \\text{ns}",
        explanation:
          "Thirty-two carry stages at half a nanosecond each. The ripple depth is the discipline's bill, and depth is exactly what the timing analyser walks.",
      },
      {
        label: "the launch",
        formula: "+\\ 1.2\\ \\text{ns}",
        explanation:
          "clk-to-Q launches the sum out of the first register's flip-flop. Nothing on the path moves before the clock does.",
      },
      {
        label: "the landing",
        formula: "+\\ 0.8\\ \\text{ns}",
        explanation:
          "Setup must still be met at the last flip-flop that receives the final carry. It is the path's last obligation, and the budget's last cost.",
      },
    ],
    result:
      "$16.0 + 1.2 + 0.8 = 18.0$ ns — the honest ceiling price of the ripple discipline. A pipeline or a carry-look-ahead buys the speed back. And 4.2's cost law prints the new invoice: speed is bought with area.",
  },
  {
    kind: 'para',
    text: "The cures deserve their own sentence of honour. Pipelining cuts the path by inserting registers along it — each added register is added area and added latency, 4.2's cost law verbatim. Carry-look-ahead cuts the path by computing the carries in parallel trees instead of waiting for the ripple — the classic space-for-time exchange the same law prices. Neither cure is free. That is the review's point: the trade is never slow versus fast but which invoice you prefer to sign. The 18.0 ns ceiling is simply the price of refusing both cures. And the 4-bit cousin — 8 LUTs at carry depth 4 — shows the same arithmetic at a scale you can check entirely in your head.",
  },
  {
    kind: 'table',
    caption: "The four honest trades. What each one costs, and what it buys.",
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
    text: "Read the four trades together and one pattern shows. Unit 9 never sold progress as a free lunch. Behavioural code, blank fabric, machine verification — every modern convenience arrived with an invoice attached. And the unit's habit of printing the invoice is itself the habit to carry into the next chapter. The self-test that follows asks whether you can pay these invoices from memory: compute the counts, name the stations, plan the checks. Grade yourself honestly — the next section hands you the ladder.",
  },
]

// ==================== seat 9R — part-dld9R-c.ts ====================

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
    text: "Here is the deal the review closes with. Ten questions, three ladder levels, taken cold — no notes, no scrolling back. You grade yourself against the worked answers that follow. L1 is recall: name what was named. L2 is combine: compute what the census arithmetic implies, in one step from a pinned number. L3 is synthesize: plan what a professional would plan. The grading is honest in both directions. No partial credit for vibes, and no trick questions either: every answer below is either a pinned number or exactly one step from one. Score one point per question, ten maximum, then place yourself on the bands in the grading exercise.",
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
    caption: "The honest answer key. Grade yourself strictly, then read the illustration.",
    head: ["Question", "The worked answer"],
    rows: [
      [
        "Q1 · the stations",
        "HDL in → elaboration and lint → synthesis to a technology-independent netlist → technology mapping to LUTs and flip-flops, plus packing → placement → routing → static timing analysis → bitstream generation. Seven stations, in exactly that order.",
      ],
      [
        "Q2 · the bits and the census",
        "$2^4 = 16$ SRAM bits in a 4-LUT. Four-variable functions number $2^{2^4} = 2^{16} = 65{,}536$, and any one of them fits those sixteen bits.",
      ],
      [
        "Q3 · the two readers",
        "The simulator executes the text event by event, in zero time for RTL — *does it behave?* The synthesiser maps it onto the target's primitives — *what does it cost?*",
      ],
      [
        "Q4 · the standards",
        "Verilog is IEEE 1364 (its 2005 revision is 1364-2005). The RTL synthesis subset is IEEE 1364.1-2002. SystemVerilog is IEEE 1800. VHDL is IEEE 1076 — born 1987, revised through 2008.",
      ],
      [
        "Q5 · the 8-bit adder",
        "Two LUTs per bit slice — the sum and the carry-out are each three-input functions. So $2 \\times 8 = 16$ LUTs, carry depth 8.",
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
        "F1 = A·B + A′·C needs two product terms. F2 = A′ + B′·C needs two. None coincide — 4 distinct terms in the shared AND plane. The honest teaching census grants 5 slots: a 3-input × 5-PT × 2-out array.",
      ],
      [
        "Q9 · the testbench plan",
        "Instantiate the register. Generate the clock. Hold the synchronous reset, release it, then walk the sixteen data values. After each posedge, check q against what you drove. Report code coverage: did both branches of the always block (reset taken, data taken) execute?",
      ],
      [
        "Q10 · the station",
        "Station 6 — static timing analysis — certifies the 18.0 ns budget. The RTL simulator runs in zero time and cannot price a path. If the budget slips, the cures are a pipeline or a carry-look-ahead, at 4.2's cost law.",
      ],
    ],
  },
  {
    kind: 'example',
    title: "Illustration 2. The self-test worked — three ladder rungs, end to end",
    steps: [
      "Take question 5, the 8-bit ripple-carry adder on 4-LUTs. One bit slice costs 2 LUTs — the sum $a \\oplus b \\oplus c_{in}$ and the carry-out $a \\cdot b + c_{in} \\cdot (a \\oplus b)$ are each functions of three inputs, one 4-LUT apiece.",
      "So scale by width: $2 \\times 8 = 16$ LUTs, with the carry rippling through all eight slices — depth 8. It sits exactly between the 4-bit cousin at 8 LUTs and depth 4 and the 32-bit flagship at 64 LUTs and depth 32.",
      "Now question 6, the nine-state controller. A binary encoding needs $\\lceil \\log_2 9 \\rceil = 4$ flip-flops — the same arithmetic that gives 5 states → 3. It is 6.3's state-assignment question, asked at code level.",
      "Check question 7, the path: $32 \\times 0.5 = 16.0$ ns of carry chain, plus 1.2 ns of clk-to-Q, plus 0.8 ns of setup. That is $16.0 + 1.2 + 0.8 = 18.0$ ns — the budget station 6 certifies and the zero-time RTL simulator never could.",
      "Hence the grading rule the worked ladder hands you. If all three computations fell out of your pen without notes, you live on the L2 rung. Spend the week on the forgettables, not the keepers.",
    ],
    answer:
      "16 LUTs at depth 8; 4 flip-flops; 18.0 ns — the three computed rungs, each one step from the census.",
  },
  {
    kind: 'para',
    text: "Three bands, and be strict about which one you are in. Eight to ten: exam-ready — the week ahead is maintenance, not repair. Five to seven: the structure holds. The week should target the forgettables — the standards census and the mux-tree counts, the numbers nothing in your weekly practice re-cements. Zero to four: re-walk the census of section 1 and the concept map before drilling anything, because the ladder's lower rungs carry the upper ones. The grading panel in the exercises draws the same three bands with the ladder levels beneath them. So you can see not just your score but your shape — which level lost you the points, and therefore which section of this lesson owes you a second reading.",
  },
  {
    kind: 'heading',
    text: "The one-week drill, and the doorstep",
  },
  {
    kind: 'para',
    text: "Spaced repetition is the review's last gift, and it begins by sorting the unit's contents into two species. Keepers are what weekly use re-cements anyway: the trio of description styles — structural, dataflow, behavioural — the ladder census of PLA, PAL, CPLD and FPGA, and the seven stations in their fixed order. Forgettables are numbers with no friction and no handle: the standards census (1364, 1364.1-2002, 1800, 1076), the mux-tree counts (15 muxes read a 4-LUT; 63 read a 6-LUT), and the fracturable pair's 64 shared bits. The rule is blunt — keepers get used, forgettables get scheduled. And here is the schedule, one week long, run against the unit's censuses.",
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
    text: "Run the drill as written, not as mood permits. The whole point of writing forgettables on a calendar is that the calendar does not forget. Each day is short. The standards drill is four numbers and two dates, 1987 and 2008. The mux drill is two counts and one pair. The keeper days are walks you could give from memory by Wednesday. If Day 5's cold re-run beats eight of ten, the week has done its work. And if it does not, the calendar already names the culprit: Day 2 or Day 6 skipped.",
  },
  {
    kind: 'para',
    text: "And so to the doorstep. Unit 9 was the modern arc: specify in an HDL, map onto programmable fabric, certify with the flow. Chapter 10 now steps back and maps the whole book — the axioms at its beginning, the gates and minimisations, the combinational blocks, the sequential machines, the registers and transfers, the HDL and the fabric you have just reviewed — as one continuous story running from axiom to data path. The map is not a victory lap. It is the scaffold you will hang the next book on.",
  },
  {
    kind: 'para',
    text: "Computer organisation and architecture receives you exactly where this one leaves off: at register-level machines. The registers and clouds of 9.1 are a register file and the ALU's combinational logic. The 7.4 notation is the notation of data-path description. The 18.0 ns discipline is why pipelining exists as an architectural idea and not merely a logical one. The GATE exam's modern syllabus makes the same hand-off official — HDL basics, PLD architectures and the design flow are named topics. And this unit's censuses are precisely the recall, compute and ordering questions those topics examine.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "On the GATE syllabus",
    text: "Expect three shapes of question from this unit. Recall: which standard numbers name which languages — 1364, 1364.1-2002, 1800, 1076. Compute: LUT bits from k ($2^k$), functions from k ($2^{2^k}$), flip-flops from states (the ceiling of the log), LUTs from width (2 per bit). Order: the seven stations, in sequence, each with its one job. Every one of those is answered by a census row in section 1. That is the quiet argument for why this review exists.",
  },
  {
    kind: 'para',
    text: "One last walk, then, over the three flagship numbers — the way you would check a toolbox before closing it. The full adder: 2 LUTs, because each of its two outputs is a three-input function. The ripple: 64 LUTs at depth 32, because 2 per bit times 32 bits is arithmetic, not opinion. The ceiling: 18.0 ns, because 16.0 of chain plus 1.2 of launch plus 0.8 of landing is an invoice the timing analyser prints. Close the toolbox. The same logic you built by hand is now specified, mapped and certified — and the whole book, from axiom to data path, is yours to walk.",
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
          "The LUT law is arithmetic. A k-input LUT holds $2^k$ SRAM configuration bits, and $2^4 = 16$. Four bits is the 2-LUT's census (k = 2) — a smaller cell from the same law. Eight bits would be a 3-input LUT, a size the fabric census never shipped as a flagship. Thirty-two is not a LUT bit count at all. It is the ripple flagship's carry depth — a number imported from seat 9.3 to trap the half-remembering. Sixty-four is the 6-LUT's census, and also the 32-bit adder's LUT count. Two different 64s, living one seat apart.",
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
          "Static timing analysis is station 6. It walks the critical path with real delays and closes the frequency question — the 18.0 ns budget of the ripple flagship is its printout. Elaboration and lint, station 1, only reads and checks the text. Synthesis, station 2, maps RTL to a technology-independent netlist — the phrase *technology-independent* itself promises that no delays are known yet. Placement, station 4, fixes where the blocks sit. It feeds timing but certifies nothing. Bitstream generation, station 7, streams the configuration bits and presumes timing already closed — it is the flow's farewell, not its audit.",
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
          "One bit slice costs 2 LUTs — the three-input sum in one 4-LUT, the three-input carry-out in another. So 32 bits take $2 \\times 32 = 64$ LUTs, and the carry must ripple through all 32 slices: depth 32. Halving both numbers, 32 LUTs at depth 16, has no arithmetic behind it. Sixty-four of anything at depth 64 confuses the LUT count with the depth. Sixteen LUTs at depth 8 is the 8-bit adder's mapping — a real census row, but the wrong width. Doubling to 128 LUTs prices a fabric the pins never shipped.",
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
          "Every always @(posedge clk) block infers a register — the 4-bit register flagship is four such flip-flops, inferred and never drawn. A continuous assign builds the combinational clouds: no clock edge, no memory. An initial block sets up simulation and sits outside the IEEE 1364.1-2002 subset — initial-value side effects simulate but do not synthesize. A while-loop without a clock bound is the subset's other famous outlaw, for the same reason. The synthesiser cannot bound the hardware it would need. A gate instance is structural description — a netlist in code — and a plain gate holds no state.",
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
          "Formal equivalence checking proves the mapped netlist equals the RTL — every input, no sampling. That is why the census calls it a theorem, not a test. The testbench checks only the vectors you thought to drive. Code coverage measures which lines and states the tests exercised — a fact about the tests, not a claim of correctness. Gate-level simulation re-runs those same finite vectors against the post-route netlist with real delays — still finite. Static timing analysis answers the frequency question, which was never a functional question at all.",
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
            q: "List the seven stations of the synthesis flow in order. Give one phrase for each station's single job — from HDL in to bitstream out.",
            solution: [
              "Take the flow as a staircase you could climb blindfolded. Text enters, configuration bits leave, and every station has exactly one job.",
              "So, station by station: elaboration and lint reads the design and checks it; synthesis maps the RTL to a technology-independent netlist; technology mapping re-derives that netlist onto LUTs and flip-flops and packs the cells; placement fixes where the blocks sit; routing fixes the wires between them; static timing analysis prices the critical path; bitstream generation streams the $2^k$ configuration bits per LUT to the chip.",
              "Now check the count — seven stations after HDL in, none skipped and none doubled. The order is forced, because each station consumes the previous station's output.",
              "Hence the memory hook: read it, unbuild it to generic logic, rebuild it in LUTs, place it, wire it, price it, stream it.",
            ],
            answer:
              "elaboration and lint → synthesis → technology mapping + packing → placement → routing → static timing analysis → bitstream generation.",
          },
          {
            q: "The LUT census, end to end. How many SRAM configuration bits live in a 2-LUT, a 4-LUT and a 6-LUT? How many Boolean functions of four variables exist? How many of them fit a single 4-LUT? And how many two-input muxes read the 4-LUT's table out?",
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
              "Now set it in the family: the 4-bit cousin maps to 8 LUTs at depth 4, and the 32-bit flagship to 64 LUTs at depth 32. The 8-bit design lands exactly between them, as the arithmetic says it must.",
              "Check the pattern, because it is the real lesson: the LUT count scales with width at 2 per bit, and so does the depth you pay for — width is bought twice.",
              "Hence: 16 LUTs, carry depth 8.",
            ],
            answer:
              "16 LUTs and carry depth 8 — between the cousin (8 LUTs, depth 4) and the flagship (64 LUTs, depth 32).",
          },
          {
            q: "The state-encoding question returns at code level. How many state flip-flops does a five-state controller need? And how many does a nine-state controller need? Whose chapter-section question is this, returning?",
            solution: [
              "Take the encoding arithmetic: n states need $\\lceil \\log_2 n \\rceil$ flip-flops under a binary encoding.",
              "So, five states: $\\lceil \\log_2 5 \\rceil = 3$; nine states: $\\lceil \\log_2 9 \\rceil = 4$.",
              "Now name the ancestor: this is 6.3's state-assignment question — how many encoding bits — asked by the synthesiser instead of by the K-map.",
              "Check the waste honestly: four flip-flops encode sixteen states for nine. So seven codes go unused — the standard price of binary encoding.",
              "Hence the pair to keep: 3 and 4.",
            ],
            answer: "3 flip-flops for 5 states; 4 for 9 states — 6.3's question at code level.",
          },
          {
            q: "A 32-bit ripple-carry adder runs on a fabric where each carry stage costs 0.5 ns, clk-to-Q is 1.2 ns and setup is 0.8 ns. Compute the register-to-register critical path. Name the flow station that certifies it. And name the two cures if the budget slips — together with the law they pay under.",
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
            q: "Plan the testbench for the 3-bit up counter — the one whose next-state equations end in $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$. Name the driver, the checker and one coverage question you would report. And say which parts of the plan are simulation-only by the subset law.",
            solution: [
              "Take the DUT as the synthesiser sees it: three flip-flops and three next-state equations, written behaviourally as if (count == 3'b111) count <= 0; else count <= count + 1;.",
              "So, build the driver. A clock generator toggles the clock. The driver holds reset, releases it, and then lets the counter run long enough to wrap.",
              "Now build the checker: after each posedge, compare count against the expected sequence 0, 1, 2, …, 7, 0. The wrap at 3'b111 is the corner that matters, so drive at least one full cycle past it.",
              "Check the coverage question: did the tests execute both branches of the if — the increment branch and the wrap branch? Code coverage answers. Formal equivalence is not yet in play, because nothing has been mapped.",
              "Hence the subset point: the testbench's initial blocks, its delays and its file output simulate but do not synthesize — that is the 1364.1 contract working as designed. The testbench is for the simulator, and only the counter itself is for the synthesiser.",
            ],
            answer:
              "driver: clock plus reset plus run; checker: count follows 0…7 with a clean wrap past 3'b111; coverage: both if-branches executed; the testbench itself stays simulation-only — the honest 1364.1 contract.",
          },
          {
            q: "Grade-and-plan. Score your ten-question self-test cold. Place yourself on the grading panel. Then lay out your seven-day drill — say which days are forgettable drills, which are keeper walks, and what Day 7 is for.",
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
              "So, place yourself on the panel. 0-4 of 10 means re-walk the census of section 1 and the concept map before drilling anything. 5-7 means the structure holds, and the week should target the forgettables. 8-10 means exam-ready, and the week is maintenance.",
              "Now set the drill from the calendar: Day 1 re-reads the three flagships (2 LUTs per full adder, 64 LUTs at depth 32, the 18.0 ns ceiling); Day 2 drills the standards numbers (1364, 1364.1-2002, 1800, 1076); Day 3 re-walks the ladder and the LUT law (4, 16 and 64 bits; 65,536 functions); Day 4 walks the seven stations; Day 5 re-runs the self-test cold, beating 8 of 10; Day 6 drills the mux-tree counts (15 and 63) and the fracturable pair; Day 7 rests, then previews ch.10.",
              "Check the spacing logic. The forgettables are scheduled precisely because nothing in ordinary practice re-cements them. The keepers — the three styles, the ladder census, the station order — hold by weekly use.",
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

// ---------------------------------------------------------------------------
// Lesson 9.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson9R: Lesson = {
  id: 'dld-unit-9-completion-review',
  number: '9.R',
  title: 'Unit 9 Completion Review',
  concepts: ['the unit census: three seats, three engine-verified flagships', 'the concept map: notation to code to fabric to bitstream', 'the three bloodlines: abstraction, economics, verification', 'the honest trades recap: hand-drawn versus synthesised, PLA sharing versus PAL speed, ripple depth versus pipeline', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition week plan', 'the doorstep: ch.10’s whole-book map and COA’s data path'],
  objectives: ['say the unit census from memory and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'trace the three bloodlines through the unit and into the shelf', 'take the ten-question self-test cold and grade yourself honestly', 'schedule the week’s drills against the censuses'],
  prerequisites: ['dld-hardware-description-languages', 'dld-from-pla-to-fpga', 'dld-synthesis-flow-verification'],
  sources: ['cs-dld-proglogic-census', 'cs-dld-mano-ch5'],
  blocks: [...blocks9Ra, ...blocks9Rb, ...blocks9Rc],
}

export const chapter9: Chapter = {
  number: 9,
  slug: 'programmable-and-modern-logic',
  title: 'Programmable and Modern Logic',
  summary:
    'The modern workshop. First, a language that describes circuits as text (HDL — the recipe you can test before you bake). Then the programmable ladder: PLA to PAL to CPLD to FPGA, chips that wake up blank and become whatever you write. Then the synthesis flow that turns your words into wired gates — and the verification craft that checks every answer before the chip ships.',
  status: 'complete',
  lessons: [
    lesson91,
  lesson92,
  lesson93,
  lesson9R,
  ],
  plannedLessons: [],
}
