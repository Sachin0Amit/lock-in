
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
