import type { Block } from '../../../src/data/library/types'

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
    text: "This lesson closes Unit 9, and a closing review owes you more than a summary. A summary repeats; a review re-derives. We will walk the unit's three seats once more — 9.1 the RTL idea, 9.2 the programmable ladder, 9.3 the synthesis flow — and check that every flagship number still stands: the LUT counts, the plane census, the timing budget. Then the lesson turns outward: a concept map that names every bridge, the three bloodlines that explain why the craft moved, a re-tally of the honest trades, a ten-question self-test you grade yourself, and a one-week drill plan that schedules the forgetting. Chapter 9's claim was bold — the same logic you built by hand in chapters 4 through 8 can now be specified in an HDL and mapped onto programmable fabric — and this review is where the claim either holds together or falls apart.",
  },
  {
    kind: 'para',
    text: "Seat 9.1 modernised how logic is written. The RTL idea says a circuit is registers plus the combinational clouds between them — exactly the register-transfer notation of 7.4, now written as code: always @(posedge clk) blocks for the registers, continuous assigns and processes for the clouds. Every posedge block infers a register, which is why a 4-bit register with synchronous reset costs exactly 4 D flip-flops — 6.1's devices, 7.1's gathering, summoned by inference instead of drawn by hand. The same seat then met the two readers. The simulator executes the text event by event, in zero time for RTL, and answers one question: *does it behave?* The synthesiser maps the same text onto the target's primitives and answers the other: *what does it cost?* One text, two readers, two verdicts.",
  },
  {
    kind: 'para',
    text: "The three description styles deserve one more pass, because professionals choose among them daily. Structural description — gate and module instances — is a netlist in code: it says exactly what hardware you mean and nothing more, which makes it the style of leaf cells and of models that must mirror a known netlist. Dataflow — continuous assigns — spells each cloud as equations, and suits the arithmetic edges of a design. Behavioural — always blocks with if and case — thinks in intent and lets the synthesiser find the gates, which is where most modern RTL lives. The census is small; the judgement is in feeding the right reader, and the two-readers idea is what keeps that judgement honest.",
  },
  {
    kind: 'para',
    text: "The counter flagship tied the seat to its ancestors. The 3-bit up counter whose K-maps you drew in 6.4 has next-state equations $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$, and the behavioural line if (count == 3'b111) count <= 0; else count <= count + 1; infers precisely those equations — the synthesiser re-derives your K-maps from an if-statement. The standards census framed it all in law: Verilog is IEEE 1364, with its 2005 revision numbered 1364-2005 and the RTL synthesis subset contracted under IEEE 1364.1-2002; SystemVerilog is IEEE 1800; VHDL is IEEE 1076, born in 1987 and revised through 2008. Those numbers are pure recall — nothing about them can be derived — which is exactly why the drill plan at the end of this lesson schedules them for spaced repetition rather than trusting them to chance.",
  },
  {
    kind: 'equation',
    latex: "D_0 = Q_0' \\qquad D_1 = Q_1 \\oplus Q_0 \\qquad D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)",
    note: "6.4's next-state equations for the 3-bit up counter — the K-map answer, now inferred from the if/else count loop instead of drawn by hand.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "The subset law is a contract, not a scolding",
    text: "Testbenches, delays (#), initial-value side effects, file I/O and while-loops without a clock bound all simulate — and none of them synthesize. IEEE 1364.1-2002 draws the line honestly: simulation is the richer world, synthesis the narrower, and the professional move is knowing which world each line of your text belongs to. The two-readers idea and the subset law are the same idea seen from both sides of the border.",
  },
  {
    kind: 'para',
    text: "Seat 9.2 modernised what logic is written onto. The programmable ladder has four rungs, and every rung is an economics answer wearing a circuit diagram. The PLA offers a programmable AND plane feeding a programmable OR plane; its banked flagship, the 82S100 of 5.4's program tables, is a 16 × 48 × 8 array — sixteen inputs, forty-eight product terms, eight outputs, every term shareable by every output. The PAL freezes the OR plane: cheaper and faster, but each output sees only its allotted product terms, with no sharing across outputs. The CPLD sets several PAL-family macrocell blocks on one die and adds a programmable interconnect that wires outputs back to inputs — the many-PALs-on-one-chip step. The FPGA replaces the AND-OR core entirely: lookup tables plus flip-flops in a routing sea, ringed by IO blocks and block RAM/DSP slices.",
  },
  {
    kind: 'para',
    text: "The LUT is the load-bearing idea of the top rung, and its law is pure arithmetic. A k-input LUT holds $2^k$ SRAM configuration bits, so the 2-LUT holds 4 bits, the 4-LUT holds 16 and the 6-LUT holds 64 — and any Boolean function of k inputs fits, a promise no AND-OR plane can make. The function census counts what that promise buys: Boolean functions of k variables number $2^{2^k}$, so four variables give $2^{16} = 65{,}536$ functions, and a single 4-LUT — sixteen bits of SRAM — can hold any one of them. Reading the stored function out is a mux tree of $2^k - 1$ two-input muxes steered by the k inputs: fifteen muxes for the 4-LUT, sixty-three for the 6-LUT — 5.2's mux law returning at the heart of the fabric. And the fracturable pair — two 4-LUTs feeding one 2:1 mux steered by a fifth input — implements any 5-input function on 64 shared bits, the standard split by which a 6-LUT is built as two 5-LUTs.",
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: '2^k \\text{ SRAM bits per } k\\text{-input LUT}',
    note: "So k = 2 gives 4 bits, k = 4 gives 16, k = 6 gives 64 — and any function of the k inputs fits inside the cell.",
  },
  {
    kind: 'formula',
    name: 'The function census',
    latex: '2^{2^k} \\text{ functions of } k \\text{ variables}',
    note: "At k = 4 that is $2^{16} = 65{,}536$ functions — and a single 4-LUT can hold any one of them.",
  },
  {
    kind: 'figure',
    caption:
      "The programmable ladder, bottom rung to top, with input and output rails at left and right and each rung's programmable element marked by fuse dots. The PLA fuses both planes (the 82S100's 16 × 48 × 8 census, terms shared across all eight outputs); the PAL fuses only the AND plane — the fixed OR makes it cheaper and faster, with no sharing; the CPLD wires PAL macrocell blocks through a dotted programmable interconnect; the FPGA replaces the AND-OR core with a LUT cell — 16 SRAM bits, any of 65,536 four-input functions — plus flip-flops, routing sea, IO and block RAM/DSP.",
    svg: dld9RLadderRecapSvg(),
  },
  {
    kind: 'para',
    text: "Seat 9.3 modernised the journey between the code and the chip, and its flow has seven stations you should be able to recite like a staircase. The HDL text enters and is read and checked at elaboration and lint — station 1. Synthesis — station 2 — reduces it to a technology-independent netlist. Technology mapping — station 3 — re-derives the equations onto LUTs and flip-flops and packs them into blocks. Placement — station 4 — fixes where those blocks sit. Routing — station 5 — fixes the wires between them. Static timing analysis — station 6 — walks the critical path with real delays and prices the frequency question. Bitstream generation — station 7 — streams the configuration, the $2^k$ bits per LUT, to the chip. The open-tool census is the same staircase without the vendor licences: Yosys for synthesis, nextpnr for place-and-route, Verilator and Icarus Verilog for simulation.",
  },
  {
    kind: 'para',
    text: "The seat's arithmetic flagship is the full adder. Its sum $a \\oplus b \\oplus c_{in}$ and its carry-out $a \\cdot b + c_{in} \\cdot (a \\oplus b)$ are each functions of three inputs, so each fits one 4-LUT — one bit slice costs 2 LUTs, riding the fabric's carry chain. Scale to 32 bits and the ripple flagship appears: 64 LUTs with a carry depth of 32, and a critical path of 0.5 ns per stage plus 1.2 ns of clk-to-Q plus 0.8 ns of setup — 18.0 ns, the honest ceiling of the ripple discipline. The small cousin checks out at 8 LUTs and carry depth 4, which is the same arithmetic at a size you can verify in your head. The verification census closed the seat with five layers: the testbench drives inputs and checks outputs in simulation; code coverage measures which RTL lines and states the tests exercised; formal equivalence proves the mapped netlist equals the RTL — a theorem, not a test; static timing analysis closes the frequency question the simulator cannot answer; and gate-level simulation re-runs the tests against the post-route netlist with real delays.",
  },
  {
    kind: 'table',
    caption: "The unit census at a glance — every number engine-verified before it reached this page.",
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
    text: "The logic you built by hand in chapters 4 through 8 — gates from axioms, minimised by K-maps, sequenced by flip-flops, gathered into registers — is now specified in an HDL and mapped onto programmable fabric, and every number that claim rests on in this lesson was engine-verified before it reached the page. If you keep one sentence from Unit 9, keep that one.",
  },
  {
    kind: 'heading',
    text: "The concept map: one honest edge chain",
  },
  {
    kind: 'para',
    text: "A concept map is honest only if every edge names its bridge, so here is the unit's chain with all bridges named. It begins in 7.4, where register-transfer notation wrote each transfer as an arrow between named registers. The first bridge — notation to code — turns each transfer arrow into an always @(posedge clk) block: the RTL of 9.1 is that notation, written as compilable text. The second bridge — code to fabric — is the synthesiser's cost question answered: the text becomes LUTs and flip-flops on a structure descended from 5.4's program tables. The third bridge — fabric to bitstream — is station 7 of 9.3's flow, where the $2^k$ configuration bits per LUT are streamed onto a blank chip. And the chain runs on past the unit: chapter 10 maps the whole book, and computer organisation receives the register-level machines this logic becomes.",
  },
  {
    kind: 'figure',
    caption:
      "The unit as one map. 7.4's register-transfer notation leaves the hand craft of ch.5-8 and crosses the three seats — the RTL idea, the fabric, the flow — over the bridges notation → code, code → fabric and fabric → bitstream, handing on to ch.10 and COA. Beneath the islands, the three bloodlines run left to right through all three seats: abstraction, economics and verification.",
    svg: dld9RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: "The middle bridge deserves a second look, because it is where the unit's oldest and newest ideas shake hands. A PLA program table — 5.4's artifact — is a truth table drawn as fuses: the 82S100's 16 × 48 × 8 plane is programmed by deciding which crossings live and which blow. A LUT is a truth table stored in SRAM — the 4-input table's sixteen rows are the same sixteen words a ROM would hold, and the same sixteen bits a 4-LUT holds. That is the ROM-as-logic bridge in one line: an n-input function table fits a $2^n$-word ROM, and the 4-input table needs 16 words. The program table did not die; it shrank into a cell and multiplied by the hundred thousand.",
  },
  {
    kind: 'para',
    text: "The map's deeper lesson is what each bridge refuses to carry. Notation to code carries structure — registers stay registers, transfers stay transfers — but refuses the gate drawings, and refusing them is the point of abstraction. Code to fabric carries behaviour but refuses the simulation-only constructs: the subset law patrols that bridge, and IEEE 1364.1-2002 is the patrol's written order. Fabric to bitstream carries configuration but refuses intent — once the bits are streamed, the chip neither knows nor cares whether your HDL was elegant. Every bridge drops something on purpose, and being able to say what each bridge drops is the fastest whole-unit review you can run in your head.",
  },
  {
    kind: 'para',
    text: "Walk the chain backwards once, because that is the direction verification faces. From the bitstream, can you recover the RTL? Not by reading it — the bits carry configuration, not intent — which is why formal equivalence checking exists: it proves the mapped netlist still equals the text it came from. From the netlist, can you recover the behaviour? Only by re-running tests against it with real delays — gate-level simulation's job. From the RTL, can you recover the specification? No tool attempts that one at all, which is why the testbench, checked against your own intent, is where professional verification begins. The forward chain builds; the backward chain audits.",
  },
  {
    kind: 'para',
    text: "Use the map as a revision instrument, not a poster. Cover an island and reconstruct it from its neighbours: given only the bridges, what must 9.2 have contained? Given the fabric island and the bitstream bridge, what must station 7 do? Given 7.4's notation and the code bridge, what does an always block infer? Each question is answerable in one step from the census table above, and one step is this review's standard of proof — the same standard the engine used when it verified every number in this lesson.",
  },
  {
    kind: 'para',
    text: "Two habits make the map stick. First, draw it from memory on a blank sheet — the islands hold five lines each, and any line you cannot reproduce names the section to re-read. Second, quiz the bridges: each bridge is a verb phrase — notation to code, code to fabric, fabric to bitstream — and every verb phrase in this unit is also an exam-shaped question. The map is not content; it is a retrieval plan.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'RTL',
        def: "Register-transfer level: a circuit described as registers plus the combinational clouds between them — 7.4's notation, written as code.",
      },
      {
        term: 'Synthesizable subset',
        def: "The fragment of the HDL the synthesiser accepts, contracted as IEEE 1364.1-2002; testbenches, delays, initial-value side effects, file I/O and unbounded while-loops stay outside it — they simulate but do not synthesize.",
      },
      {
        term: 'Lookup table (LUT)',
        def: "A k-input cell holding $2^k$ SRAM configuration bits, able to implement any Boolean function of its inputs — 4 bits at k = 2, 16 at k = 4, 64 at k = 6.",
      },
      {
        term: 'Fracturable pair',
        def: "Two 4-LUTs feeding one 2:1 mux steered by a fifth input: any 5-input function on 64 shared bits — how a 6-LUT is really built, as two 5-LUTs.",
      },
      {
        term: 'Macrocell',
        def: "The PAL-family block — programmable AND, fixed OR, a register at its side — that a CPLD replicates many to a die and wires together with its interconnect.",
      },
      {
        term: 'Program table',
        def: "5.4's artifact: the truth table of a PLA drawn as fuse decisions at the plane's crossings — the ancestor of the LUT's SRAM bits.",
      },
      {
        term: 'Bitstream',
        def: "The configuration file station 7 streams to the chip — the $2^k$ bits per LUT, made real.",
      },
      {
        term: 'Static timing analysis',
        def: "Station 6 of the flow: walks the critical path with real delays — 18.0 ns on the ripple flagship — and closes the frequency question the simulator cannot.",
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
        def: "Non-recurring engineering cost — the one-time masks and setup; the fixed-IC rung pays it alone, the programmable rungs share it across every customer.",
      },
    ],
  },
  {
    kind: 'para',
    text: "The map names the bridges; the next section walks the three threads beneath them. A map tells you where the unit went — the bloodlines tell you why it went there, and the why is what the exam and the profession both examine.",
  },
]
