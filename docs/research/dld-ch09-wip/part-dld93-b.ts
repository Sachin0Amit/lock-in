import type { Block } from '../../../src/data/library/types'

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
    text: 'The Arithmetic of Mapping',
  },
  {
    kind: 'para',
    text: 'Station 3’s question is the oldest one in logic design — *what does it cost?* — asked at LUT granularity, and 9.2’s LUT law is the whole tariff. A k-input LUT holds $2^k$ configuration bits, and because those bits *are* a truth table, any one of the $2^{2^k}$ Boolean functions of k variables fits: all 16 two-input functions, all 256 three-input functions, all 65,536 four-input functions, one 4-LUT each. Mapping is therefore mostly an exercise in counting inputs — and when a function’s inputs are few, the arithmetic is honest, exact, and small enough to do on paper. We start with the smallest useful datapath there is: one bit of an adder.',
  },
  {
    kind: 'equation',
    latex: 's = a \\oplus b \\oplus c_{\\mathrm{in}}, \\qquad c_{\\mathrm{out}} = a \\cdot b + c_{\\mathrm{in}} \\cdot (a \\oplus b)',
    note: 'The full adder of chapter 4, arranged as two functions of the same three inputs — the arrangement that decides its LUT bill.',
  },
  {
    kind: 'para',
    text: 'Read the two functions as the mapper reads them. The sum $s = a \oplus b \oplus c_{\mathrm{in}}$ depends on exactly three inputs — the two operand bits and the incoming carry — so it is one three-input function. The carry-out $c_{\mathrm{out}} = a \cdot b + c_{\mathrm{in}} \cdot (a \oplus b)$ also reads exactly three inputs: it too is one three-input function. Neither needs more than three, so neither needs two LUTs; neither is a constant, so neither needs fewer than one. One bit slice of a ripple-carry adder therefore costs **exactly two 4-LUTs** — one for the sum, one for the carry — with an input pin to spare on each. The fabric also keeps a dedicated carry path beside the general-purpose LUTs for exactly this chain, but the honest census prices the general route: two LUTs, no discount.',
  },
  {
    kind: 'derivation',
    title: 'Why one full-adder slice costs exactly two 4-LUTs',
    statement: 'Price one bit of a ripple-carry adder on 4-LUTs, from the LUT law alone.',
    steps: [
      {
        label: 'Count the sum’s inputs',
        formula: 's = a \\oplus b \\oplus c_{\\mathrm{in}}',
        explanation: 'The sum reads exactly three signals: the two operand bits and the incoming carry. It is one three-input Boolean function.',
      },
      {
        label: 'Apply the LUT law',
        formula: '2^4 = 16 \\text{ configuration bits}',
        explanation: 'A 4-LUT holds 16 configuration bits — its truth table — so any one of the 256 three-input functions fits a single 4-LUT, with one input pin unused.',
      },
      {
        label: 'Count the carry’s inputs',
        formula: 'c_{\\mathrm{out}} = a \\cdot b + c_{\\mathrm{in}} \\cdot (a \\oplus b)',
        explanation: 'The carry-out reads the same three signals: a second three-input function, hence a second 4-LUT.',
      },
      {
        label: 'Total the slice',
        formula: '1 + 1 = 2 \\text{ LUTs}',
        explanation: 'No function in the slice needs more than three inputs, so nothing forces a second LUT per function; neither output is free, so nothing removes one. The bill is exact.',
      },
    ],
    result: 'One full-adder bit slice = **2 LUTs** — the unit every wider number in this section is built from.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Map one full-adder slice by hand',
    steps: [
      'Take the full adder of chapter 4 as the mapper meets it: $s = a \oplus b \oplus c_{\mathrm{in}}$ and $c_{\mathrm{out}} = a \cdot b + c_{\mathrm{in}} \cdot (a \oplus b)$, two functions of the same three inputs.',
      'So fill the sum LUT: its 16 configuration bits hold the truth table of three-input XOR — 000 gives 0, 011 gives 0, 111 gives 1, and so on for all eight rows; the fourth input pin simply never steers.',
      'Now fill the carry LUT: its 16 bits hold the truth table of the majority-style carry — 011, 101, 110, and 111 all give 1, and the other four rows give 0.',
      'Check the bill: two three-input functions, two 4-LUTs, one spare pin each — and zero flip-flops, because an adder slice is pure combinational logic.',
      'Hence the unit price: 2 LUTs per bit slice, with the fabric’s dedicated carry path available when speed matters more than the general-purpose route.',
    ],
    answer: 'One bit slice = 2 LUTs; each LUT’s 16 configuration bits are literally the function’s truth table, read out exactly as 5.4 read a ROM.',
  },
  {
    kind: 'para',
    text: 'Now replicate the slice. A 32-bit ripple-carry adder is 32 such slices chained carry to carry, so the LUT bill is $32 \times 2 = 64$ LUTs — and the *carry depth* is 32, because the carry-out of slice i is the carry-in of slice i+1, and the last carry cannot arrive until the 31 before it have. Depth, not LUT count, is what station 6 will price. The small cousin behaves identically in miniature: a 4-bit ripple adder costs $4 \times 2 = 8$ LUTs at a carry depth of 4. Both numbers fall out of the one slice law — an n-bit ripple-carry adder costs $2n$ LUTs and ripples with carry depth $n$: linear cost, linear depth, one law.',
  },
  {
    kind: 'figure',
    caption:
      'The 32-bit ripple flagship, mapped. Every slice holds the two LUTs of Illustration 1, and the carry chain walks all 32 slices — the highlighted critical path, launched by the operand registers’ 1.2 ns clk-to-Q, staged at 0.5 ns per carry, and landed at the sum registers’ 0.8 ns setup. The budget line at the bottom sums to 18.0 ns.',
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
    text: 'Sequential designs price by a second law, and 6.3’s state-assignment question returns in modern dress: *how many encoding bits?* Our flagship controller has five states — idle, load, count, verify, done — and a binary encoding needs $b = \lceil \log_2 5 \rceil = 3$ state flip-flops, because two flip-flops offer only $2^2 = 4$ codes, one state short, while three offer $2^3 = 8$. Five of those eight codes are visited; three are never reached, and the mapper treats them as don’t-cares — chapter 4’s don’t-care lessons, folded automatically into smaller next-state equations. The one-hot alternative spends a flip-flop per state — 5 flip-flops, no decoding — trading register width for decode logic, the same trade 6.3 set for hand design. Hence the census line: the state register is 3 flip-flops. The next-state *logic* is priced by the mapper from the state table, which is why the honest LUT entry for the controller is a dash: that count depends on the state diagram’s detail, not on the encoding width.',
  },
  {
    kind: 'para',
    text: 'The register bank is the degenerate case that proves the law: n bits of pure storage are n flip-flops and *zero* LUTs — a 32-bit bank is 32 flip-flops and no logic at all, exactly 7.1’s registers and 6.1’s devices with nothing left to map. This is why RTL discipline matters: every posedge block infers a register, so every accidentally re-registered signal quietly adds a column of flip-flops to the bill. The census reads like an accountant’s ledger, and the accountant’s rule is one line: combinational cloud, count the LUTs; state, count the flip-flops.',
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
    text: 'Every number in the census table came from one of four one-line laws: the slice law (2 LUTs per adder bit), the ripple law ($2n$ LUTs at depth $n$), the encoding law ($\lceil \log_2 s \rceil$ flip-flops for s states), and the storage law (n bits, n flip-flops, no LUTs). A designer who prices a design before running the tools reads a synthesis report the way an accountant reads a ledger: the only surprises left are the interesting ones.',
  },
  {
    kind: 'heading',
    text: 'The Timing Budget',
  },
  {
    kind: 'para',
    text: 'Station 6 walks every register-to-register path in the placed, routed design and prices it with real delays; the slowest walk is named the critical path, and the clock must respect it. For the 32-bit ripple flagship the walk is short to describe. The path launches at the operand registers: the clock edge appears at the register output after the clk-to-Q delay of 1.2 ns. It then traverses the carry chain — 32 stages at 0.5 ns per stage, the depth the census promised — arriving at the last slice after $32 \times 0.5 = 16.0$ ns. And it must land: the sum registers require their inputs stable 0.8 ns before the next clock edge, the setup time. The clock period must exceed the total — 7.5’s timing law, now in the mapper’s own numbers.',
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
        explanation: 'The path begins when the clock edge drives a and b out of the operand registers — the clk-to-Q delay every launch pays exactly once.',
      },
      {
        label: 'Traverse',
        formula: '32 \\times 0.5 = 16.0 \\ \\mathrm{ns}',
        explanation: 'The carry ripples through 32 stages, one per slice, at 0.5 ns each — the depth-32 chain the mapping census drew.',
      },
      {
        label: 'Land',
        formula: 't_{\\mathrm{su}} = 0.8 \\ \\mathrm{ns}',
        explanation: 'The arriving sum must be stable 0.8 ns before the next edge — the setup requirement at the sum registers.',
      },
      {
        label: 'Total',
        formula: '1.2 + 16.0 + 0.8 = 18.0 \\ \\mathrm{ns}',
        explanation: 'Three terms, no others: the path holds nothing but the launch, the carry chain, and the landing.',
      },
    ],
    result: 'The clock period must exceed **18.0 ns** — the ripple discipline’s honest price, and the number station 6 reports as the critical path.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the path, then question it',
    steps: [
      'Take the flagship: 64 LUTs, carry depth 32, launched at 1.2 ns, staged at 0.5 ns, landed at 0.8 ns.',
      'So sum the budget: $1.2 + 32 \times 0.5 + 0.8 = 18.0$ ns — the period must exceed it, which is to say the frequency must stay below about 55.6 MHz.',
      'Now check the 4-bit cousin with the same launch and landing: $1.2 + 4 \times 0.5 + 0.8 = 4.0$ ns — the same fixed register overhead wrapped around a quarter of the carry.',
      'Check the overhead itself: the cousin’s $1.2 + 0.8 = 2.0$ ns is half its whole 4.0 ns budget, but only a ninth of the flagship’s 18.0 ns — depth dominates as n grows.',
      'Hence the ceiling scales with the adder’s *discipline*, not its LUT count: the flagship holds eight times the cousin’s logic but pays four and a half times its budget, because depth grows linearly while the overhead stays fixed.',
    ],
    answer: 'The 32-bit ripple needs T > 18.0 ns (below about 55.6 MHz); the 4-bit cousin needs T > 4.0 ns — and the difference is depth, not logic.',
  },
  {
    kind: 'para',
    text: 'Chapter 4’s cost law chose ripple-carry for its small gate count, and the fabric honours that judgement: 64 LUTs is a modest bill. But the fabric re-prices the other half of the trade, because the timing budget is a *depth* charge, not a logic charge — and ripple’s depth is its discipline. The two classic cures, priced in a sentence each. *Pipelining* registers the middle of the chain: cut the 32-bit carry with a pipeline register after 16 slices and the worst stage becomes $1.2 + 16 \times 0.5 + 0.8 = 10.0$ ns — roughly half the ceiling, bought with 32 more flip-flops and one extra cycle of latency. *Carry-look-ahead* computes blocks of carries in parallel instead of waiting for the ripple: the depth falls from 32 stages to a handful of wide functions, and the LUT bill rises to pay for the width — 4.2’s trade, unchanged since chapter 4, now invoiced in LUTs. In both cures the two laws of this lesson move in opposite directions: the depth falls; the station count does not — the flow runs all seven stations identically either way.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The tool maps what you wrote — including its discipline',
    text: 'Synthesis will cheerfully hand you 64 LUTs of ripple-carry and then report an 18.0 ns ceiling, because the tool’s loyalty is to your RTL, not to your intent. The arithmetic of section 3 told you the LUT bill before the tools ran; the sum of this section told you the speed before the tools ran. A designer who cannot predict either number is not reading a synthesis report — merely admiring it.',
  },
  {
    kind: 'para',
    text: 'Notice, though, what the budget argument quietly assumed: that the mapped netlist is *the same machine* as the RTL, and that the behaviour you simulated is the behaviour the fabric will show. Both assumptions are exactly that — assumptions — until something verifies them. That something is the verification craft, and it is the last system this chapter has to teach: five verifiers, five different questions, one habit.',
  },
]
