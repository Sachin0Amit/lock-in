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
