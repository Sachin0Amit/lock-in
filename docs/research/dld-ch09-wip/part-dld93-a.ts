import type { Block } from '../../../src/data/library/types'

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
    text: 'The Synthesis Flow: Code In, Configuration Out',
  },
  {
    kind: 'para',
    text: 'Lesson 9.1 taught us to *write* the circuit: registers plus the combinational clouds between them, captured in a hardware description language — Verilog under IEEE 1364, SystemVerilog under IEEE 1800, VHDL under IEEE 1076 — with every *always @(posedge clk)* block standing for a bank of flip-flops. Lesson 9.2 taught us to *buy* the circuit: the field-programmable gate array and the whole ladder of programmable logic that climbs to it, whose configurable element is the lookup table — the LUT — surrounded by flip-flops, a sea of programmable wires, and input/output blocks. Between the writing and the buying stands the question this lesson answers in full: **who turns the code into configuration, and why can you trust them?** The answer is the *synthesis flow* — the industrial, tool-driven discipline that reads register-transfer level code at one end and streams a configuration bitstream out the other, seven stations later.',
  },
  {
    kind: 'para',
    text: 'The framing we will use is deliberately honest, because it is the framing the tools themselves enforce: **every station of the flow is a mapping problem with a verifier behind it.** A *mapping* takes a description in one form and re-expresses it in another without changing the machine it describes — source text becomes a bound design, RTL becomes a netlist of gates, a netlist becomes LUTs and flip-flops, blocks become physical sites, nets become routed wires, and the finished design becomes a stream of configuration bits. A *verifier* then asks a sharp question about that mapping: is it legal, is it equivalent to what came before, does it meet the timing budget, does it fit the fabric? A mapping without its verifier is a rumour; a verifier without its mapping is a question about nothing. The seven stations ahead are seven such pairings, and the habit of pairing them is what lets a design with a hundred thousand logic elements be trusted at all.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Map, then verify — the habit that scales',
    text: 'Elaboration maps text to a design, and lint verifies it against the synthesizable subset. Synthesis maps RTL to a netlist, and an equivalence checker verifies the netlist against the RTL. Technology mapping maps the netlist to LUTs and flip-flops, and the budget verifies the cost. Placement and routing map to sites and wires, and the legality and connectivity checks verify them. Static timing analysis prices the result, and the sign-off enforces the clock. Seven mappings, seven verifiers — the flow is not a pipeline of magic boxes but a chain of small, checkable claims.',
  },
  {
    kind: 'para',
    text: 'Nothing here is new in kind — only in scale, and in who does the work. In chapter 5 you *were* the synthesis flow: K-map in hand, you minimised Boolean equations and computed a program table — a ROM word table, or the fuse pattern for a PLA plane like the 82S100’s 16 × 48 × 8 array of inputs, product terms, and outputs. That computation is exactly what stations 2 and 3 perform, at a scale no hand can reach, and the verifiers are what let you trust a result nobody checked line by line. The lineage runs the other way too: the register-transfer notation of 7.4 — destination ← source, register by register — is precisely the RTL that 9.1 wrote as code. The synthesis flow is that notation’s compiler, and this lesson is its user manual.',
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
    text: 'Before we walk the stations one by one, recall the two readers from 9.1, because the whole flow hangs on their two questions. The *simulator* executes the code event by event — in zero time, for RTL — and answers: **does it behave?** The *synthesiser* maps the code onto the target’s primitives and answers: **what does it cost?** Stations 1 through 7 are the cost question’s industrial machinery; the verification craft of section 5 is the behaviour question’s. A designer who confuses the two ships a cheap design that does not work, or a correct design that cannot be built — and the flow, properly read, refuses to let either happen quietly.',
  },
  {
    kind: 'para',
    text: '**Station 1 — elaboration and lint.** The tool first *elaborates* the design: it reads the source module by module, binds parameters, resolves the instance hierarchy, and produces one coherent design database — text becomes structure. Then it *lints*: the design is checked against the synthesizable subset, the contract IEEE 1364.1-2002 fixes for Verilog. Testbench constructs — delays, initial-value side effects, file input and output, while-loops without a clock bound — simulate happily but will not synthesise, and lint says so now, in seconds, where a fix costs one line. The verifier of this station is the lint itself, and its gift is cheap failure: reject the unmappable before anything is built.',
  },
  {
    kind: 'para',
    text: '**Station 2 — synthesis.** The heart of the flow. RTL is mapped to a *technology-independent netlist*: a plain list of generic gates and registers, deliberately unfinished — no LUTs yet, no fabric, just Boolean logic and state. Here the tool re-derives the equations of chapters 2 and 4 at a scale no K-map can reach. The 9.1 counter is the miniature case: from *if (count == 3’b111) count <= 0; else count <= count + 1;* the tool derives $D_0 = Q_0\'$, $D_1 = Q_1 \oplus Q_0$, $D_2 = Q_2 \oplus (Q_1 \cdot Q_0)$ — the very next-state equations your K-maps produced in 6.4, now inferred from code. Every posedge block infers flip-flops: 6.1’s devices reborn as inference. Behind the station stands its verifier — formal equivalence checking, section 5’s theorem that the netlist is the same machine as the RTL.',
  },
  {
    kind: 'para',
    text: '**Station 3 — technology mapping.** The generic netlist is re-expressed in the fabric’s own primitives — LUTs and flip-flops — and the pieces are packed into the fabric’s logic blocks. This is where 9.2’s LUT law turns into an invoice: a k-input LUT holds $2^k$ configuration bits — 16 for a 4-LUT — and any one function of up to four inputs fits a single such LUT, any one of the 65,536 four-input functions in the census. The mapper’s art is packing: cover every gate of the netlist with as few LUTs and flip-flops as the fabric allows. Section 3 turns this station into arithmetic you can do on paper — a full adder, a 32-bit ripple flagship, a five-state controller, a register bank — because the counting is genuinely that simple. The verifier here is the budget: how many LUTs, how many flip-flops — and equivalence once more, since re-expression must not change the machine.',
  },
  {
    kind: 'para',
    text: '**Station 4 — placement.** Every packed logic block is assigned a physical site on the die. Placement is optimisation under constraint: blocks that talk to each other should sit near each other, because every wire the next station must close costs delay, and the die’s area is finite. A placement that scatters a 64-LUT adder across the fabric is routable but slow; a placement that packs too greedily may be unroutable at all. The verifier is the *legality check*: every block on exactly one real site, no two blocks on one site, nothing hanging off the edge of the die.',
  },
  {
    kind: 'para',
    text: '**Station 5 — routing.** The programmable wires are poured through the switch boxes of 9.2’s routing sea until every net in the netlist is physically closed. Routing prices the wires as surely as mapping priced the logic — the bitstream will carry configuration bits for connections as well as for LUT contents, so a design’s bill is logic plus wire. The verifier is the *connectivity check*: every net closed from driver to load, no opens, no shorts, every promised connection a real wire in the sea.',
  },
  {
    kind: 'para',
    text: '**Station 6 — static timing analysis.** Now every register-to-register path in the placed, routed design is priced with real delays, and the worst one is named the *critical path*. This is the frequency question, and it is the one question the simulator cannot answer: RTL simulation runs in zero time and has no delays to add up. Section 4 performs this station’s arithmetic by hand for the 32-bit ripple flagship and arrives at the lesson’s other headline number: 18.0 ns. The verifier is the *sign-off*: every path meets the clock’s budget, or the design loops back — placement again, routing again, or the RTL itself.',
  },
  {
    kind: 'para',
    text: '**Station 7 — bitstream generation.** The final mapping: the placed, routed design becomes a bitstream — a long file of configuration bits, 16 for the truth table of every 4-LUT, plus the bits that set the wires and the input/output blocks. This is 5.4’s fuse map reborn as SRAM cells: where the 82S100’s user blew fuses to program a plane, the FPGA’s user streams bits to configure a sea. The verifier is the *configuration check*: the stream must describe exactly the placed, routed design — nothing more, nothing less.',
  },
  {
    kind: 'figure',
    caption:
      'The synthesis flow as a pipeline: HDL enters at the left and a configuration bitstream leaves at the right. Each box is a mapping; the pill beneath it names the verifier that checks it. Technology mapping (blue) is the station section 3 prices; static timing analysis (violet) is the station section 4 sums.',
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
      { term: 'Elaboration', def: 'The flow’s first reading pass: the tool loads the design module by module, binds parameters, and resolves the hierarchy into one coherent design — text becomes structure.' },
      { term: 'Lint', def: 'The verifier of elaboration: a rule set that rejects constructs outside the synthesizable subset — delays, initial-value side effects, file I/O, unbounded loops — before any hardware is built.' },
      { term: 'Netlist', def: 'A list of gates, registers, and their connections. Station 2 emits a technology-independent netlist; station 3 re-expresses it in the fabric’s LUTs and flip-flops.' },
      { term: 'Technology mapping', def: 'The station that re-expresses the netlist in the fabric’s own primitives — LUTs and flip-flops — and packs them into logic blocks.' },
      { term: 'Placement', def: 'The assignment of every packed logic block to one physical site on the die.' },
      { term: 'Routing', def: 'The pouring of every net through the programmable switch boxes so that each connection is physically realised.' },
      { term: 'Static timing analysis', def: 'The station that walks every register-to-register path, prices each one, and names the critical path — the frequency answer simulation cannot give.' },
      { term: 'Bitstream', def: 'The file of configuration bits — 16 for every 4-LUT, plus the routing bits — streamed to the chip to make it become the design.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From fuse maps to bitstreams',
    text: 'In 5.4 you were the entire flow. You took two Boolean equations, minimised them with a K-map, and computed a program table: which ROM words to fill, or which fuses to blow on a 16 × 48 × 8 PLA plane — our own three-input, five-product-term, two-output teaching array was a solid afternoon’s work. A 32-bit adder would have meant 64 functions and a week of hand checking. The modern flow performs the same program-table computation in seconds — and the verifiers are what let you believe a result nobody checked by hand. That, and not raw speed, is the industrial revolution.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the flow in order',
    text: 'The modern Digital Logic syllabus names HDL basics, PLD architectures, and the design flow as examinable territory. Expect order questions — which station follows which, what each one consumes and produces — and the numerical marks this lesson drills twice over: the LUT-count arithmetic of section 3 and the 18.0 ns timing budget of section 4. If you can list the seven stations with their verifiers and reproduce both arithmetic tables, the flow questions are free marks.',
  },
  {
    kind: 'para',
    text: 'Two of the seven stations, though, are not merely stops on a tour — they are where a designer’s judgement lives, and each earns its own section. Station 3, technology mapping, is where the fabric’s arithmetic bites: section 3 maps a full adder, a 32-bit ripple-carry flagship, its 4-bit cousin, a five-state controller, and a register bank — by hand, with numbers you can reproduce on paper. Station 6, static timing analysis, is where the discipline’s price is named: section 4 sums the flagship’s budget to 18.0 ns and prices the two classic cures in a sentence each. Cost first, then speed — the engineer’s oldest pair of questions, now in the mapper’s own numbers.',
  },
]
