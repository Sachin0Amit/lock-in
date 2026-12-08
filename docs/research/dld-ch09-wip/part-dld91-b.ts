import type { Block } from '../../../src/data/library/types'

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
    text: "An HDL lets you describe one circuit at three depths, and the census has stable names for them. Structural code names instances — gates and modules wired together, which is the 2.5-style block diagram typed out as text. Dataflow code writes equations — the Boolean algebra of ch.2 and ch.4, expressed as continuous assigns. Behavioural code states rules — always blocks and processes whose if and case sentences say what must happen, never how to wire it, in the spirit 6.2 used for state diagrams. The three styles are not three languages; they are three registers of speech, and working designers mix them freely inside a single module."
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
    text: "To see the three depths at work we need a flagship small enough to hold in one glance and rich enough to contain a choice, and the natural candidate is 5.2's own: the 2-to-1 multiplexer, y = a·s′ + b·s. When s = 0 the a-term survives; when s = 1 the b-term does. That little select equation is the mux law that grew into every bigger multiplexer — and 9.2 will grow it one stage further, into the readout tree of a look-up table. For now it gives us one device and three ways to say it."
  },
  {
    kind: 'figure',
    caption: "One device, three descriptions: the 2-to-1 multiplexer of 5.2 as a structural netlist of named gates (left), as a single continuous assign carrying the Boolean equation (centre), and as a behavioural always block stating the selection rule (right).",
    svg: dld91StylesSvg()
  },
  {
    kind: 'para',
    text: "The structural style is 5.2's schematic typed line by line. Name the wires — w1 for the a-product, w2 for the b-product, sn for the inverted select — then instantiate one inverter, two ANDs, and one OR: and g1(w1, a, sn); and g2(w2, b, s); or g3(y, w1, w2);. The text is a netlist: it says exactly what exists and how it is wired, and nothing about why. That honesty has a price and a value. The price is that you are drawing by typing — the description does not scale down to human effort any better than the schematic did up to machine size. The value is hierarchy: structural code is how modules instantiate modules, which is exactly how the fabric-level IP blocks of 9.2 are stitched into real designs."
  },
  {
    kind: 'para',
    text: "The dataflow style drops the netlist and keeps the mathematics. One continuous assign — assign y = (a & ~s) | (b & s); — states the entire ch.2 equation for the mux, and the tool takes the algebra from there: it will simplify, restructure, and map the expression onto the target's primitives, with 4.2's cost law quietly working for the machine instead of against you. Continuous means continuous: an assign is not a statement executed once but a standing equivalence — whenever a, b, or s changes, y is recomputed, with no clock involved and no memory kept. Every assign is a cloud; no assign is a bank."
  },
  {
    kind: 'para',
    text: "The behavioural style refuses to mention wiring at all. always @(*) begin if (s) y = b; else y = a; end says only the rule of selection: when s is 1 the answer is b, otherwise a. This is the register of 6.2 — you described state machines there by states and transitions, never by gates — and it scales the same way: the designer states what the machine must do, and the synthesiser chooses how. The cloud that implements the rule is the tool's invention; your code never names a single gate, and that is the point."
  },
  {
    kind: 'example',
    title: 'Illustration 1. Say the 2-to-1 mux in all three styles',
    steps: [
      "Take the structural excerpt first: one inverter, two AND gates, and one OR, threaded on three named wires — the 2.5-style picture typed as text, and only four sentences long.",
      "So, the dataflow excerpt compresses the same fact into one standing equation, $y = a\\cdot s' + b\\cdot s$, written as a single assign — no instances, no wire names, just the algebra of ch.2.",
      "Now the behavioural excerpt refuses even the equation: if (s) y = b; else y = a; states the rule of selection and leaves both the netlist and the Boolean form to the tool's choosing.",
      "Check all three against the device's two-line table: with s = 0 every excerpt yields y = a; with s = 1 every excerpt yields y = b. One truth table, three ways to say it.",
      "Hence the styles differ in what they promise, not in what they build — the synthesiser is free to draw the same gates for all three, and 9.3's equivalence checkers can prove that it did."
    ],
    answer: "All three excerpts specify the same multiplexer; the style chooses what your text promises — wiring, equation, or rule — and the hardware is free to be identical."
  },
  {
    kind: 'para',
    text: "Which style when? Structural when structure is the point: boundaries, hierarchy, the instantiation of bought or reused blocks — the places where you must promise exact wiring. Dataflow when the design is equations: datapaths, arithmetic, the assign-per-signal style that reads like a page of ch.4. Behavioural when the design is rules: controllers, FSMs, the 6.2 territory of states and transitions. Real modules mix all three — a datapath of assigns wrapped in a controller written as case statements, the whole instantiated inside a structural shell — and the mixture is idiomatic, not sloppy."
  },
  {
    kind: 'terms',
    items: [
      { term: 'Structural style', def: 'Description by instance: gates and modules named and wired in code — a netlist in text, the 2.5-style picture typed out.' },
      { term: 'Dataflow style', def: 'Description by continuous assignment: the Boolean equations of ch.2 and ch.4 written as standing assigns.' },
      { term: 'Behavioural style', def: 'Description by procedural rule: always blocks and processes with if and case, stating what must happen rather than how to wire it.' },
      { term: 'Combinational cloud', def: 'The logic a tool builds between registers from assigns and always @(*) blocks; it holds no state and needs no clock.' },
      { term: 'Inference', def: "The synthesiser's act of creating hardware from a code pattern — a posedge block infers flip-flops without any flip-flop ever being named." },
      { term: 'Synchronous reset', def: 'A reset sampled inside the clock edge, so the clear happens only at an edge — the rule the register flagship follows.' },
      { term: 'Asynchronous reset', def: 'A reset named in the sensitivity list, acting the moment it rises, with no clock involved.' }
    ]
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Style is a description choice, not a hardware choice',
    text: "The three mux excerpts above can synthesise to the same gates, and when a mapping differs, 9.3's formal equivalence checking can prove the netlists equal anyway. What the styles change is what your text promises: structure promises wiring, dataflow promises equations, behaviour promises rules. Choose the weakest promise that still carries your intent — the strongest description that remains easy to change."
  },
  {
    kind: 'heading',
    text: 'The register flagship: code that becomes flops'
  },
  {
    kind: 'para',
    text: "The first flagship is a machine you drew in 7.1: a 4-bit register with parallel load, upgraded with one modern necessity — a reset that can clear the bank. The specification is behavioural and brief: at every rising clock edge, if rst is high the bank takes 0000; otherwise it takes the input d. Two sentences of intent — and the synthesiser turns them into exactly the hardware you should expect. Here is the intent, in Verilog:"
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
    text: "Read it the RTL way. The module line is the boundary — inputs, outputs, nothing else, exactly the interface a structural parent would instantiate. Inside there is exactly one posedge block, so the register file is one bank: 4 bits wide, hence 4 inferred D flip-flops. The body is a two-way select — q takes 0000 when rst is sampled high at the edge, d otherwise. And note the honesty about reg: the keyword on the port line says only that procedural code assigns this signal; it does not say that this becomes a register. What makes hardware is the pattern — the posedge guard — not the keyword. Write reg without a clock and you have built nothing but a variable the simulator can poke."
  },
  {
    kind: 'para',
    text: "The same machine in VHDL wears the same skeleton with more ceremony. The entity states the interface as a unit of its own; the architecture states the body; a process woken by clk guards its whole interior with if rising_edge(clk); and inside that guard sits the same two-way select. Where Verilog wrote always @(posedge clk), VHDL writes the rising_edge test — the same edge guard in a different spelling. To keep the excerpt self-contained we use the simple bit and bit_vector types rather than the richer standard-logic libraries:"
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
    text: "Now hand reg4 to the synthesiser and read its output the way you once read schematics. One posedge block assigning a 4-bit signal: a bank of 4 D flip-flops — 6.1's devices, inferred wholesale. The if/else in the body is not control flow to be executed; it is a per-bit select. Each flip-flop's D input must see d when rst is 0 and 0 when rst is 1, so the tool builds one small AND-OR cloud to compute that select — the mux law of 5.2, once per bit — and wires the cloud's output in front of all four flops. The bank of 7.1 plus a reset gate: that is the whole machine."
  },
  {
    kind: 'equation',
    latex: "q \\leftarrow rst' \\cdot d + rst \\cdot 0",
    note: "The reset select the tool builds in front of each flop — a two-way choose collapsed to one AND-OR cloud, the mux law of 5.2 once per bit, with the rst branch wired to the constant 0."
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Synchronous versus asynchronous reset',
    text: "The reset's species is decided by where it is sampled, not by its name. Sampled inside the clock edge — if (rst) written under always @(posedge clk), or nested inside if rising_edge(clk) — the reset is synchronous: it acts only at edges, and the bank clears on the first edge that sees it. Named in the wake-up list — always @(posedge clk or posedge rst), or a process sensitive to rst with the clear outside the edge test — it is asynchronous: it acts the moment rst rises, clock or no clock. The register flagship keeps the reset inside the edge, so that every change of state, the clear included, rides the clock."
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk reg4 through the synthesiser',
    steps: [
      "Take the module and count posedge blocks: one. Every posedge block infers a register bank, and its target q is 4 bits wide.",
      "So the flop count is 4 — 6.1's D flip-flops, inferred by pattern; the tool never saw the word flip-flop anywhere in the text.",
      "Now read the body as hardware: if (rst) q <= 4'b0000; else q <= d; is a two-way select feeding each flop's D input, so each bit sees the cloud q ← rst′·d + rst·0.",
      "Check against the specification: at an edge where rst = 1 the bank captures 0000; at every other edge it captures d — and the L2 exercises trace the whole eight-edge strip, reset included.",
      "Hence reg4 costs 4 D flip-flops plus one AND-OR reset-select cloud — the machine 7.1 drew by hand, produced here by four lines of pattern."
    ],
    answer: "Four D flip-flops and one reset-select cloud: the register of 7.1, inferred rather than drawn."
  },
  {
    kind: 'para',
    text: "Why insist that the reset ride the clock? Because 8.1 taught the price of machines whose parts change state on different triggers: behaviour that depends on delays, races that no diagram can settle. A synchronous clear keeps every state change — load and clear alike — on the one discipline carrier, so the timing story stays the 7.5 story: one clock, one setup-and-hold budget per path. Asynchronous reset earns its keep mainly at power-up, where a bank must come up cleared before any clock exists at all; even then, its release is steered back inside the clock's discipline before the machine is allowed to run."
  },
  {
    kind: 'heading',
    text: 'The counter flagship: the K-map returns as an inference'
  },
  {
    kind: 'para',
    text: "The second flagship needs no introduction — it is 6.4's 3-bit up counter, the machine whose next-state equations you once derived from K-maps, walking 000, 001, 010 around to 111 and back to 000. In RTL the whole orbit is four lines:"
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
    text: "Read it the same way. One posedge block, a 3-bit target: three inferred flip-flops, holding the state you used to call Q2 Q1 Q0. Everything else — the comparison with 111, the '+ 1' — stands outside the edge guard, so it is cloud: combinational logic the tool must construct to feed the flops' D inputs. And here is the quietly remarkable part. You never wrote a next-state equation, never filled a K-map, never chose a state encoding. You wrote 'count + 1' and one wrap test — and the synthesiser derives, entirely on its own, the same equations the K-maps of 6.4 produced:"
  },
  {
    kind: 'derivation',
    title: 'Why count + 1 yields the pinned equations',
    statement: 'Adding one to a stored 3-bit count is a Boolean function of the stored bits; the tool unrolls it into per-bit next-state equations, and lands on 6.4\u2019s K-map results.',
    steps: [
      { label: 'Bit 0 toggles unconditionally', formula: "D_0 = Q_0'", explanation: "Adding 1 flips the low bit whatever it was: a NOT gate and nothing more. No condition, no carry — the cheapest bit in every counter." },
      { label: 'Bit 1 flips on a carry from bit 0', formula: 'D_1 = Q_1 \\oplus Q_0', explanation: 'Bit 1 changes exactly when bit 0 was 1 — the XOR is the flip-on-condition operator, and the condition is the incoming carry.' },
      { label: 'Bit 2 flips on a carry from both', formula: 'D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)', explanation: 'Bit 2 changes only when bits 1 and 0 were both 1 — Q1·Q0 is the carry into the top bit, the very product term the K-map of 6.4 surfaced.' },
      { label: 'The wrap test closes the orbit', formula: 'Q_2Q_1Q_0 = 111', explanation: "The comparison with 3'b111 fires only at the top of the orbit. Three-bit storage already discards the carry out — 111 + 1 is 000 with or without the test — so the test mostly says the orbit's shape out loud." }
    ],
    result: "The tool re-derives $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$, $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ — the same equations the K-maps of 6.4 produced, now inferred from four lines of intent."
  },
  {
    kind: 'para',
    text: "Pause on what just happened, because it is the pivot of the whole chapter. The K-map did not stop mattering; it changed employer. In 6.4 you were the minimiser: you drew the map, grouped the ones, and extracted D2 = Q2 ⊕ (Q1·Q0) by hand. In the HDL world the tool runs that derivation in microseconds, at a scale no map could hold, and your job moves up a level — to specifying the orbit and checking the tool's reading of it. The L2 exercises put you back on the checking side: verify the equations transition by transition, around the eight-state ring."
  },
  {
    kind: 'para',
    text: "What does '+ 1' cost? The full answer belongs to 9.2 and 9.3, but the shape of it starts here. The increment is a Boolean function of three inputs feeding each flop, and 9.2's fabric computes such functions in look-up tables — the LUT law says a k-input LUT holds $2^k$ configuration bits, so a 3-input function fits with room to spare. The counter's orbit, meanwhile, deserves a picture: eight states in a ring, one posedge per arrow, with the bits that flip tagged on every edge. Two edges flip all three bits — 011 → 100 and 111 → 000 — and both are exactly the states where Q1·Q0 = 1, where the carry reaches the top. That ring is the L2 exercise's figure."
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Quick marks: read code the RTL way',
    text: "The examination lens loves this lesson because the marks are mechanical once you own the reading. Given a short excerpt: first find the always @(posedge clk) blocks — each one is a register bank, and its flop count is the width of the signal it assigns (reg4 → 4, count3 → 3). Then find the assigns and @(*) blocks — clouds, holding nothing. Then name the style from the shapes: instances → structural, assigns → dataflow, if/case → behavioural. Twenty seconds of counting, three safe marks — and the modern syllabus's HDL item is precisely this reading."
  }
]
