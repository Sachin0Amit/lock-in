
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
