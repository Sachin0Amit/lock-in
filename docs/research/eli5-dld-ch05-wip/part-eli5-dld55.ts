
// ==================== seat 55 — part-dld55-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.5 — part A (arc sections 1-2): the catalogue opening; the binary
// parallel adder as the MSI archetype. CS RUN 26 staged sub-deliverable
// (v9.1 single-part authoring; task 4-5a). Builder registry: this file
// defines dld55AdderCascadeSvg(); parts b and c call it by name if needed.
// ---------------------------------------------------------------------------


export function dld55AdderCascadeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const sub = ['₀', '₁', '₂', '₃', '₄']
  let s = ''
  s += `<svg viewBox="0 0 560 300" role="img" aria-label="The 4-bit binary parallel adder drawn as one 74283 package: four full-adder stages FA0 to FA3 in cascade, the carry chain C0 to C4 walking left to right through the stages, operand bits a and b entering each stage from above, sum bits s leaving below through the package boundary">`
  // the 74283 package boundary around everything
  s += `<rect x="60" y="54" width="460" height="184" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="290" y="72" text-anchor="middle" font-size="13" fill="${accent2}" ${halo}>74283 · 4-bit full adder (one MSI package)</text>`
  const boxX = [70, 190, 310, 430]
  for (let i = 0; i < 4; i++) {
    const x = boxX[i]
    const cx = x + 40
    // full-adder stage
    s += `<rect x="${x}" y="116" width="80" height="56" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"></rect>`
    s += `<text x="${cx}" y="148" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>FA${sub[i]}</text>`
    // operand stubs from above
    s += `<line x1="${x + 24}" y1="96" x2="${x + 24}" y2="116" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<line x1="${x + 56}" y1="96" x2="${x + 56}" y2="116" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="${x + 24}" y="92" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>a${sub[i]}</text>`
    s += `<text x="${x + 56}" y="92" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>b${sub[i]}</text>`
    // sum stub crossing the package edge, sum label below
    s += `<line x1="${cx}" y1="172" x2="${cx}" y2="240" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="${cx}" y="256" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>s${sub[i]}</text>`
  }
  // carry-in arrow
  s += `<line x1="20" y1="144" x2="61" y2="144" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<polygon points="70,144 61,139.5 61,148.5" fill="${accent}"></polygon>`
  s += `<text x="34" y="134" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>C${sub[0]}</text>`
  // inter-stage carry arrows (left to right)
  for (let i = 0; i < 3; i++) {
    const x0 = boxX[i] + 80
    const x1 = boxX[i + 1]
    s += `<line x1="${x0}" y1="144" x2="${x1 - 9}" y2="144" stroke="${accent}" stroke-width="1.8"></line>`
    s += `<polygon points="${x1},144 ${x1 - 9},139.5 ${x1 - 9},148.5" fill="${accent}"></polygon>`
    s += `<text x="${(x0 + x1) / 2}" y="134" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>C${sub[i + 1]}</text>`
  }
  // carry-out arrow crossing the package edge
  s += `<line x1="510" y1="144" x2="531" y2="144" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<polygon points="540,144 531,139.5 531,148.5" fill="${accent}"></polygon>`
  s += `<text x="529" y="134" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>C${sub[4]}</text>`
  s += `<text x="280" y="282" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>the carry ripples left to right: C₀ → C₁ → C₂ → C₃ → C₄</text>`
  s += `</svg>`
  return s
}

export const blocks55a: Block[] = [
  { kind: 'heading', text: 'The parts catalogue: circuits you can buy' },
  { kind: 'para', text: 'Chapter 5 opened with a big flip, and every section since has lived inside it. Picture a toy shop that sells sets in sealed boxes. You buy whole boxes, not single bricks — that is the flip. In 5.1 the cost model of combinational design changed currencies. Once several gates share one integrated-circuit package — one sealed chip from the factory — and once many of their interconnections become wires the factory drew in silicon, the bill changes shape. The price of a design stops being the gate count. It becomes the number and type of packages you buy, plus the external wires running between them. Chapter 3’s craft did not become worthless. It moved inside the package, where the factory spends it to make each part cheap and fast. You, the board designer, took up a new craft: arrange a small number of packages so that the wanted function emerges through their pins. This closing seat does the accounting that flip demands. It takes the cast the chapter has assembled, function by function, and prices each one as an orderable part.' },
  { kind: 'para', text: 'So assemble the cast, because by now it is complete — and you know every member. Walk the shelf with me once. The decoder and the encoder came first (5.1): minterm generation on one-hot rails, the one-cold polarity the factory actually ships, the enable that lets narrow parts grow into wide ones, and the priority rule that tames the encoder’s many-hot lie. The multiplexer followed (5.2) with the select law and the residual method that routes any function’s table through data pins. Then 5.3 delivered the magnitude comparator with its cascade inputs and the decimal adder with its correction rule, and 5.4 sold logic as memory — the ROM as a programmed truth table, the PLA as a programmable product-term plane. Every one of these is a circuit you could have built by hand with chapter 4’s six-step procedure. That was the point of building them here first. The claim this seat cashes in is that each also exists as one package — standardized, documented, stocked — and that thinking in packages is how real machines get designed.' },
  { kind: 'para', text: 'To cash the economics out part by part, the seat asks the same three questions of every piece of the cast it prices. Every good shopper asks the same three things: what does it do, what does it really cost, and what does it connect to. First, function: what law does the package hold at its terminals — stated so that a board full of parts can be reasoned about without opening a single one up. Second, honest cost: what does the construction inside the package imply for delay and for width. A catalogue part is not free. It is a trade the factory froze into silicon, and the designer’s job is to make that trade consciously rather than inherit it blind. Third, composition: how copies of a part, or allies from other families in the catalogue, combine into machines wider than any single package. We begin with addition — and not by accident. The binary parallel adder answers all three questions at their cleanest, and it is the part every other part of the chapter ends up leaning on.' },
  { kind: 'para', text: 'There is also a quiet way to say what the whole seat is about: the unit of design moved up a level. Chapter 4’s discipline did not die when the catalogue arrived — the six-step procedure, the map readings, the don’t-cares. It moved inside the package, where the factory runs it once, carefully, for a function that millions of boards will reuse without rebuilding. What remains for the board designer is a different but equally disciplined craft: know each part’s law cold, respect its delay, and compose along its exposed seams. Chapter 6 will run the same move again for circuits that remember. The computer-organization book will assemble register-level machines from precisely the parts priced here. Even the GATE examination’s digital-logic section tests the move directly — count the packages, count the levels, know which function the part number holds.' },
  { kind: 'terms', items: [
    { term: 'MSI (medium-scale integration)', def: 'Packages that hold one whole small function, not just a handful of gates. The decoders, encoders, multiplexers, adders and comparators of this chapter are its standard citizens. The chapter title’s “MSI” names exactly this class.' },
    { term: 'LSI (large-scale integration)', def: 'One step above MSI: a single package holds an entire small subsystem. The ROM and the PLA of 5.4 live here — a whole decoded word-store, or a whole programmable AND–OR plane, inside one part.' },
    { term: 'Package boundary', def: 'The line where the factory’s internal wiring ends and the board designer’s begins. Everything inside it is the factory’s cost advantage. Everything crossing it — inputs, outputs, enables, cascade pins — is what the design pays for and what the designer controls.' },
    { term: 'Catalogue part', def: 'A function the industry has standardized into a package with a part number, a datasheet and a price. A catalogue part is designed once and bought forever. The skill this chapter builds is choosing these parts well and composing them honestly.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Insight — two currencies, two audiences', text: 'Making logic small never stopped mattering. It just changed hands. Inside the package boundary, chapter 3’s craft governs: the factory minimizes gates and logic levels to make the part cheap, fast and manufacturable. Outside the boundary, the new currency governs: the board designer minimizes package count and external wiring, and will happily accept more total logic if it arrives inside packages already bought. So when a datasheet shows a part whose internal logic looks larger than strictly necessary, that is not inefficiency. It is the two-currency system working as intended — the factory spending internal logic to save you a package.' },
  { kind: 'heading', text: 'The binary parallel adder: the MSI archetype' },
  { kind: 'para', text: 'Addition carries the whole weight of binary arithmetic. Think of a till totting up prices, one small sum at a time — machines do that trick millions of times a second, in ones and zeros. Subtraction rides on it through the complement method of 1.3. Multiplication compounds it in shift-and-add steps. And every address calculation, counter increment and index offset in every machine bottoms out in a binary adder. The specification is the one chapter 4 posed: given two $n$-bit words $A$ and $B$ and an incoming carry $C_0$, produce the $n$-bit sum word and the outgoing carry $C_n$. Section 4.2 built the 4-bit version by hand — a ripple chain of full adders, each stage passing its carry to the next. This section re-reads that construction as a catalogue move: the same structure, designed once by the factory, sold as one medium-scale package.' },
  { kind: 'para', text: 'Meet the construction the way chapter 2 taught you to meet any combinational function: try to write the flat truth table. The object is absurd on its face, and it is fun to see why. Two 4-bit words and one carry line make nine input variables. The flat table over nine variables owns $2^9 = 512$ rows — a document nobody would write, check or teach from, and one that says nothing about how the addition actually proceeds. The absurdity is not merely clerical, either. The flat view hides the very structure that makes addition easy: the fact that column $i$ of the sum talks to the rest of the word only through the single carry wire leaving column $i - 1$. A function that looks monolithic flattened is really a chain of nearly independent small problems. The design idea that exploits this has a name worth learning. Can you guess it?' },
  { kind: 'derivation', title: 'How the flat table explodes — and what replaces it', statement: 'A flat truth table doubles in length with every added input line; an $n$-bit parallel adder exposes $2n + 1$ of them.', steps: [
    { label: 'Count the input lines', formula: '2n + 1', explanation: 'Two $n$-bit operand words plus one carry-in line: for the 4-bit package, $4 + 4 + 1$ inputs.' },
    { label: 'Double per line', formula: '2^{2n+1}', explanation: 'Every extra input line doubles the row count. So the flat table explodes as the word gets wider.' },
    { label: 'Evaluate the package', formula: '2^9 = 512', explanation: 'At $n = 4$, the write-every-case table needs 512 rows. It states none of the structure.' },
    { label: 'Evaluate the cell', formula: '2^3 = 8', explanation: 'The full adder of 4.2 has three inputs and an eight-row table — the only table you ever write.' },
  ], result: 'The flat 512-row object factors into an eight-row cell iterated along one carry wire: the iterative method replaces size with structure.' },
  { kind: 'para', text: 'The repair is the **iterative method**: solve the one-bit column problem once, then cascade copies of the solution. The cell is chapter 4’s full adder reused wholesale — nothing about it changes, and that is the point. You already know it. You built it. Now you copy it. Its inputs are the column’s operand bits $a_i$ and $b_i$ plus the carry $C_i$ arriving from the column on its right. Its outputs are the sum bit $s_i$ and the carry $C_{i+1}$ leaving toward the column on its left. The sum is the odd-parity bit of the three cell inputs — the same $\\Sigma m(1, 2, 4, 7)$ odd-parity function pinned by chapter 1’s parity work and by 5.1’s decoder flagship, which built this very cell from one decoder and two collector gates — and the carry is the at-least-two-of-three vote:' },
  { kind: 'formula', name: 'The full-adder cell (chapter 4’s 4.2, reused wholesale)', latex: 's_i = a_i \\oplus b_i \\oplus C_i, \\qquad C_{i+1} = a_i\\,b_i + (a_i \\oplus b_i)\\,C_i', note: 'The sum is the three-input odd-parity bit. The carry is the at-least-two-of-three vote. Both were derived and verified in 4.2 — the cascade re-derives nothing.' },
  { kind: 'table', caption: 'The cell’s whole truth table — eight rows, the only table the iterative method ever writes. The sum bit is high on the odd-weight rows. The carry bit is high whenever two or more inputs are high.', head: ['aᵢ', 'bᵢ', 'Cᵢ', 'sᵢ (sum)', 'Cᵢ₊₁ (carry)'], rows: [
    ['0', '0', '0', '0', '0'],
    ['0', '0', '1', '1', '0'],
    ['0', '1', '0', '1', '0'],
    ['0', '1', '1', '0', '1'],
    ['1', '0', '0', '1', '0'],
    ['1', '0', '1', '0', '1'],
    ['1', '1', '0', '0', '1'],
    ['1', '1', '1', '1', '1'],
  ] },
  { kind: 'para', text: 'Read the cell’s table as the bit of arithmetic it serves. Each row computes $a_i + b_i + C_i$, a value that can only be nothing, one, two or three, and splits that value into its two ends: the low bit is the sum the column keeps, the high bit is the carry the column passes on. Row $111$ is the whole story in one line. One plus one plus one is three, written in binary as carry-then-sum $11$. So the column keeps sum $1$ and hands carry $1$ to its neighbour. Every one of the 512 rows of the flat table is just eight such column verdicts, linked along the chain. That is why nobody writes the flat table — and everybody teaches the cell.' },
  { kind: 'para', text: 'Now wire the copies in a row and let one wire do the threading. $C_0$ enters the least significant stage. Each stage hands its $C_{i+1}$ to its neighbour. Each stage drops its sum bit $s_i$ toward the package pins. The final carry $C_n$ reports whether the addition overflowed the $n$-bit word — for the 4-bit package, $C_4$. Nothing else joins stage to stage: no shared logic, no global broadcast, just the carry walking the chain from the low end to the high end. Now notice where the action lives. Each sum bit is a local verdict over exactly three wires, so it settles almost immediately. Everything interesting concentrates in the carry — the one wire per stage that connects the stages and sets the pace of the whole circuit. Hold that thought. When the next section prices the adder’s delay, the staircase it climbs is the carry chain’s, and the flat look-ahead form is an attack on exactly this wire.' },
  { kind: 'figure', caption: 'The 4-bit parallel adder inside one 74283 package (violet boundary): four full-adder stages FA₀–FA₃, each taking its operand bits aᵢ, bᵢ from above; the carry chain C₀ → C₁ → C₂ → C₃ → C₄ walks left to right along the stages; sum bits s₀–s₃ drop out of their stages and cross the package boundary; the carry-in and carry-out sit outside as pins, ready for cascading packages.', svg: dld55AdderCascadeSvg() },
  { kind: 'para', text: 'Is the construction correct — not plausibly, but provably? The engine pinned the census: the 4-bit ripple construction is correct on all $256$ of its $256$ census rows over $(a, b, c_{in})$, sums read modulo 16 with the carry-out exact on every row. That sweep is a machine’s way of running an argument you should also make by hand. The argument is induction along the chain. Stage 0 is correct on its eight local rows — it is chapter 4’s verified full adder. If a stage receives the true carry into its column, then its sum bit and its outgoing carry are true by the same eight-row table. So one true stage forces the next stage true, and by induction the whole chain is correct, with $C_n$ the true overflow. The iterative method does not just build circuits cheaply. It shapes their proofs, letting the correctness of one small cell lift to a chain of any length.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the iterative method', text: 'When an $n$-wide problem is $n$ copies of a one-bit problem threaded by a single state wire, design the cell once and cascade it: the flat $2^{2n+1}$-row table collapses to the cell’s eight-row table plus wiring. In five-year-old words: when a big job is many copies of one tiny job, joined by a single message handed along a line, build the tiny job once and let copies pass the message down the line. The thread carries the only information that crosses column boundaries — for the adder, the carry — so every cell stays a small, fully checkable function of its few inputs. The idea travels. The magnitude comparator of 5.3 cascades cell beside cell, with its equality and ordering flags as the threading wires — which is why comparator packages ship cascade inputs. Wherever you can name the thread, the flat table is dead and the cell is born.' },
  { kind: 'para', text: 'And so to the catalogue fact that pays for the section: the **74283** is the 4-bit full adder. The whole cascade of the figure — factory-wired inside one package, with the two operand words, the carry-in and the carry-out exposed at its pins. In the currency 5.1 established, this is what MSI means concretely. Chapter 4’s hand-built ripple scattered its gates across several small-scale packages, and every gate-to-gate wire between them was an external wire the board paid for in space and assembly. The 74283 collapses the entire chain into one purchase. The factory’s internal wires — the carry hops, the sum taps — cost the board nothing. The carry pins matter most of all. Carry-in and carry-out are the composition seam, so wider adders are made by chaining packages along that seam — one carry hop per package, exactly as the figure already draws.' },
  { kind: 'para', text: 'Two honest questions stay open, and the rest of the seat lives on them. First, the price of the chain. Elegant structure is not free delay: the final verdict waits for the carry to walk every stage. The next section measures that walk with a stated model and shows how the look-ahead form flattens the walk into three levels — and what that flattening costs in width. Second, the surplus value of the primitive. An adder fed the right constant stops behaving like an adder. A later section turns one 4-bit package into a BCD-to-excess-3 converter, then re-reads 5.3’s decimal adder as a composition of adder packages. The archetype earns its title twice over: once for the iterative structure that beat the 512-row table, and once for the range of catalogue functions that turn out to be an adder wearing a different specification.' },
  { kind: 'list', items: [
    'Structure: the iterative method — one eight-row full-adder cell, cascaded along a carry wire. The flat classical table would need $2^9 = 512$ rows, and it states nothing the cascade does not.',
    'Census: the 4-bit ripple construction is faithful on 256/256 census rows over $(a, b, c_{in})$ — sums masked to four bits (modulo 16), carry-out exact. That is the induction along the chain, checked exhaustively.',
    'Package: the 74283 is the 4-bit full adder. Its carry-in and carry-out pins are the seam along which wider adders compose in the sections ahead.',
  ] },
]

// ==================== seat 55 — part-dld55-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.5 — part B (arc sections 3-4): carry propagation and the ripple's
// price (the stated delay model, the look-ahead, the four carry expansions);
// then the adder as a universal primitive (BCD → excess-3 in one package) and
// the decimal adder re-read as an IC composition. CS RUN 26 staged
// sub-deliverable (v9.1 single-part authoring; task 4-5b). Builder registry:
// this file DEFINES dld55DelayModelSvg() and dld55Excess3WiringSvg(); it may
// CALL dld55AdderCascadeSvg() (defined in part-a, same module after assembly).
// No HTML entities in RichText; entities only ever inside SVG strings.
// ---------------------------------------------------------------------------

export function dld55DelayModelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 640 332" role="img" aria-label="Stated delay model, not a datasheet: on the left the ripple adder's staircase with four risers, one per carry stage, so the verdict waits n = 4 stages; on the right the carry look-ahead's flat bar of three levels — generate/propagate, AND plane, OR plane — the same three levels for any width within one block; both panels share the level scale 1 to 4.">`
  s += `<text x="320" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the stated delay model — ripple vs look-ahead at n = 4</text>`
  s += `<text x="320" y="46" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>both constructions agree on all 256 census rows — the model prices delay only</text>`
  // left panel: level gridlines behind the staircase
  for (const gy of [222, 192, 162, 132]) {
    s += `<line x1="64" y1="${gy}" x2="300" y2="${gy}" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  // the ripple staircase: one riser per carry stage, four risers at n = 4
  s += `<path d="M64 252 L64 222 L116 222 L116 192 L168 192 L168 162 L220 162 L220 132 L272 132 L272 252 Z" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.6"></path>`
  s += `<line x1="48" y1="252" x2="300" y2="252" stroke="${ink}" stroke-width="1.4"></line>`
  const stepX = [90, 142, 194, 246]
  const stepN = ['1', '2', '3', '4']
  const stageL = ['C₁', 'C₂', 'C₃', 'C₄']
  for (let i = 0; i < 4; i++) {
    s += `<text x="${stepX[i]}" y="${214 - 30 * i}" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>${stepN[i]}</text>`
    s += `<text x="${stepX[i]}" y="268" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>${stageL[i]}</text>`
  }
  s += `<text x="170" y="290" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>ripple: one riser per carry stage</text>`
  // right panel: the look-ahead's flat three-level bar
  for (const gy of [222, 192, 162, 132]) {
    s += `<line x1="356" y1="${gy}" x2="588" y2="${gy}" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<line x1="352" y1="252" x2="592" y2="252" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<rect x="368" y="162" width="208" height="90" rx="4" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="472" y="241" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>generate / propagate</text>`
  s += `<text x="472" y="211" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>AND plane</text>`
  s += `<text x="472" y="181" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR plane</text>`
  s += `<text x="472" y="150" text-anchor="middle" font-size="11.5" fill="${accent2}" ${halo}>3 levels — any n in the block</text>`
  s += `<text x="472" y="290" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>look-ahead: every carry in 3 levels</text>`
  // shared level scale on the right edge
  s += `<text x="598" y="226" font-size="11" fill="${muted}" ${halo}>1</text>`
  s += `<text x="598" y="196" font-size="11" fill="${muted}" ${halo}>2</text>`
  s += `<text x="598" y="166" font-size="11" fill="${muted}" ${halo}>3</text>`
  s += `<text x="598" y="136" font-size="11" fill="${muted}" ${halo}>4</text>`
  s += `<text x="586" y="116" font-size="11" fill="${muted}" ${halo}>levels</text>`
  // the honesty band
  s += `<rect x="48" y="302" width="544" height="20" rx="6" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.2"></rect>`
  s += `<text x="320" y="316" text-anchor="middle" font-size="11.5" fill="${warn}" ${halo}>stated model — model arithmetic, not a datasheet number</text>`
  s += `</svg>`
  return s
}

export function dld55Excess3WiringSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 640 320" role="img" aria-label="BCD to excess-3 as one adder package plus wiring: the B inputs are hard-wired to the constant 0011, the A inputs carry the witness digit 5 = 0101, the sum outputs read 1000 — the excess-3 code of 5 — the carry-in is tied to 0 and the carry-out is 0, as it is on all ten digits.">`
  s += `<text x="320" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>BCD → excess-3: one adder package plus a wired constant</text>`
  // the adder package
  s += `<rect x="250" y="100" width="180" height="140" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="340" y="128" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4-bit adder</text>`
  s += `<text x="340" y="148" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>74283-class package</text>`
  s += `<text x="340" y="176" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0101 + 0011 = 1000</text>`
  s += `<text x="340" y="196" text-anchor="middle" font-size="11" fill="${accent}" ${halo}>the witness digit: 5</text>`
  // A inputs: the witness digit 0101 annotated
  const aY = [130, 154, 178, 202]
  const aL = ['a₃ = 0', 'a₂ = 1', 'a₁ = 0', 'a₀ = 1']
  for (let i = 0; i < 4; i++) {
    s += `<line x1="180" y1="${aY[i]}" x2="250" y2="${aY[i]}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="176" y="${aY[i] + 4}" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>${aL[i]}</text>`
  }
  s += `<text x="150" y="104" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>A = 0101 — BCD digit 5</text>`
  s += `<line x1="180" y1="226" x2="250" y2="226" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="176" y="230" text-anchor="end" font-size="11.5" fill="${muted}" ${halo}>C₀ = 0 (tied)</text>`
  // sum outputs: 1000, the excess-3 code of 5
  const sY = [130, 154, 178, 202]
  const sL = ['s₃ = 1', 's₂ = 0', 's₁ = 0', 's₀ = 0']
  for (let i = 0; i < 4; i++) {
    s += `<line x1="430" y1="${sY[i]}" x2="500" y2="${sY[i]}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<text x="504" y="${sY[i] + 4}" font-size="11.5" fill="${ink}" ${halo}>${sL[i]}</text>`
  }
  s += `<line x1="430" y1="226" x2="468" y2="226" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="472" y="230" font-size="11.5" fill="${muted}" ${halo}>C₄ = 0</text>`
  s += `<text x="504" y="250" font-size="12.5" fill="${accent}" ${halo}>S = 1000</text>`
  s += `<text x="504" y="268" font-size="11" fill="${muted}" ${halo}>excess-3 code of 5</text>`
  // the B inputs hard-wired to 0011
  const bX = [277, 319, 361, 403]
  const bL = ['b₃ = 0', 'b₂ = 0', 'b₁ = 1', 'b₀ = 1']
  for (let i = 0; i < 4; i++) {
    s += `<line x1="${bX[i]}" y1="240" x2="${bX[i]}" y2="272" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<text x="${bX[i] + 4}" y="264" font-size="11" fill="${accent2}" ${halo}>${bL[i]}</text>`
  }
  s += `<rect x="268" y="272" width="144" height="36" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4" stroke-dasharray="4 3"></rect>`
  s += `<text x="340" y="294" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>wired constant: 0011</text>`
  s += `</svg>`
  return s
}

export const blocks55b: Block[] = [
  { kind: 'heading', text: 'Carry propagation: the price the ripple pays' },
  { kind: 'para', text: 'The iterative method bought its miracle with a wire, and the wire charges rent. In the cascade of the previous section every stage is a small, honest circuit — but stage $i$ cannot settle until its incoming carry $C_i$ arrives. And $C_i$ is not an input of the package: it is the output of the stage before. Walk the chain as the machine does. It is a relay race: the baton reaches the last runner only after every hand before it has run. The carry-in $C_0$ arrives from outside. FA₀ eats it and produces $C_1$. Only then can FA₁ produce $C_2$. And so on, one hop at a time, until the outgoing carry $C_4$ — the overflow verdict of the whole word — is settled at last by FA₃, with the top sum bit waiting on $C_3$ the same way. The final verdict waits for the carry to walk the chain. And the walk is exactly as long as the word.' },
  { kind: 'para', text: 'Before pricing that walk, state the pricing scheme honestly, because this is where a textbook most often cheats. Our delay accounting is a **stated model**, not a datasheet number. It counts carry stages and logic levels — the construction’s own arithmetic. It claims no nanoseconds and no part-specific gate speeds. The model says: an $n$-bit ripple needs $n$ carry stages, because the verdict at $C_n$ waits one hop per stage. At $n = 4$ the staircase owns four risers. Which flavour of carry logic a given part number hides inside its plastic is a datasheet question, and we deliberately print none. What a stated model does honestly is compare constructions — same function, different shape, different depth. And the two shapes worth comparing are now on the table.' },
  { kind: 'para', text: 'The look-ahead idea begins with bookkeeping so small it looks like nothing: give the two terms of the full adder’s carry equation names. Chapter 4.2’s cell computes $C_{i+1} = a_ib_i + (a_i \\oplus b_i)C_i$ — and both terms want a name. Call $G_i = A_iB_i$ the **generate** bit: column $i$ makes a carry all by itself whenever both operand bits are high — like a column that prints its own carry without asking anyone. Call $P_i = A_i \\oplus B_i$ the **propagate** bit: whenever exactly one operand bit is high, an incoming carry survives the column and walks on — like a hallway that lets a visitor pass through. The recurrence reads $C_{i+1} = G_i + P_iC_i$, and the first expansion is already telling: $C_1 = G_0 + P_0C_0$ is a direct function of the operands and the outside carry — no stage waits on any other to compute it.' },
  { kind: 'terms', items: [
    { term: 'generate bit', def: 'The signal $G_i = A_iB_i$ of column $i$: high exactly when the column makes a carry on its own, regardless of what arrives. One term of the full adder’s carry equation, promoted to a named signal.' },
    { term: 'propagate bit', def: 'The signal $P_i = A_i \\oplus B_i$ of column $i$: high exactly when one operand bit is high, so an incoming carry survives the column and walks on. The other named term of the cell’s carry equation.' },
    { term: 'carry look-ahead', def: 'The construction that computes every carry as a flat function of the operand bits and $C_0$ — through generate/propagate signals, an AND plane and an OR plane — instead of letting each carry wait for the previous one to ripple in.' },
    { term: 'fan-in', def: 'The number of input lines one physical gate can accept. Finite fan-in caps a look-ahead block’s width, because the longest expansion term grows a literal per position.' },
  ] },
  { kind: 'derivation', title: 'Flattening the second carry: substitute, group, read off', statement: 'The ripple writes $C_2$ as a function of $C_1$ — and $C_1$ as a function of the operands and $C_0$. Substituting removes the middleman, and with it the stage wait.', steps: [
    { label: 'Start from the cell recurrence', formula: 'C_2 = G_1 + P_1C_1', explanation: 'Stage 1 makes a carry for either reason: it generated one ($G_1$), or it passed on the carry that arrived at its door ($P_1C_1$).' },
    { label: 'Substitute the C₁ expansion', formula: 'C_2 = G_1 + P_1(G_0 + P_0C_0)', explanation: '$C_1$ is itself only a function of stage 0’s operands and the outside carry. So the substitution is total: no earlier carry survives as a middleman.' },
    { label: 'Distribute and group', formula: 'C_2 = G_1 + P_1G_0 + P_1P_0C_0', explanation: 'Multiply $P_1$ through. Read the result as two gate levels: an AND plane forming the product terms, an OR plane summing them.' },
    { label: 'Read off the three routes', explanation: 'Three terms are three ways a carry can reach position 2. Born at stage 1 ($G_1$). Born at stage 0 and walked one stage ($P_1G_0$). Or carried in from outside and walked twice ($P_1P_0C_0$). Every term is a route, and every route is a term.' },
  ], result: 'Every carry is a flat, three-level function of the operands and $C_0$ alone: $C_2 = G_1 + P_1G_0 + P_1P_0C_0$, with no stage waiting on any earlier carry.' },
  { kind: 'equation', latex: 'C_1 = G_0 + P_0\\,C_0', note: 'The first expansion: born at stage 0, or the incoming carry passed through once. One generate term, plus the carry-in term.' },
  { kind: 'equation', latex: 'C_2 = G_1 + P_1G_0 + P_1P_0\\,C_0', note: 'The witness expansion — the engine verified it faithful on all 32 two-bit rows over $(a_1a_0, b_1b_0, C_0)$. Every route accounted for.' },
  { kind: 'equation', latex: 'C_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0\\,C_0', note: 'The pattern continues: each new position adds its own generate term up front, and one more propagate literal to every older route.' },
  { kind: 'equation', latex: 'C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0\\,C_0', note: 'Four generate-born terms plus the $C_0$ term. The longest term wears four propagate literals plus $C_0$ — the width that prices the construction below.' },
  { kind: 'formula', name: 'The look-ahead sum bit', latex: 'S_i = P_i \\oplus C_i', note: 'With every carry flat, each sum bit sits one XOR behind its carry. The propagate signal already computed $A_i \\oplus B_i$ for free.' },
  { kind: 'para', text: 'Now read all four expansions as one shape, because the shape is the whole claim. Level one: the generate/propagate layer, one gate deep in the operands. Level two: the **AND plane** — the gates forming every product term: $P_1G_0$, $P_2P_1G_0$, $P_3P_2P_1P_0C_0$ and all their siblings. Level three: the **OR plane**, summing each carry’s terms into one signal. Three floors, built once, serving every carry in the block. Three levels, flat, and — within one block — independent of $n$. $C_4$ is no deeper than $C_1$ in this model, which is precisely what the ripple could never say. The banked NPTEL combinational-logic course prices exactly this flatness in lecture L19 of cs-dld-nptel-comb: look-ahead carries settle in a fixed small number of gate levels no matter how wide the block, while the ripple’s depth grows with the word. Level-counting, not gate-counting, is the examined skill — the GATE examination’s digital-logic section asks it as a staple.' },
  { kind: 'example', title: 'Illustration 1. The three routes into position 2, each fired alone', steps: [
    'Take the first route, born at stage 1, and make it fire alone: $A = 10$, $B = 10$, $C_0 = 0$. Both operand bits high at position 1 give $G_1 = 1$, while $P_1 = 1 \\oplus 1 = 0$ strangles both longer terms: $C_2 = 1 + 0 + 0 = 1$.',
    'So, take the second route, born at 0 and walked once: $A = 11$, $B = 01$, $C_0 = 0$. Now position 1 propagates ($P_1 = 1$) but does not generate ($G_1 = 0$), while position 0 generates ($G_0 = 1$) and cannot propagate ($P_0 = 0$): $C_2 = 0 + 1 \\cdot 1 + 1 \\cdot 0 \\cdot 0 = 1$.',
    'Now the third route, carried in from outside and walked twice: $A = 10$, $B = 01$, $C_0 = 1$. Every generate is low and every propagate is high — $G_1 = G_0 = 0$, $P_1 = P_0 = 1$ — so only the long product can fire: $C_2 = 0 + 0 + 1 \\cdot 1 \\cdot 1 = 1$.',
    'Check the quiet row: $A = 00$, $B = 00$, $C_0 = 0$ leaves every generate and every propagate low, and $C_2 = 0$ — no route, no carry.',
    'Hence three different stories reach one verdict: $2 + 2$, $3 + 1$ and $2 + 1 + 1$ all total $4 = 100_2$, so a carry arrives at position 2 every time. The engine confirms the expansion on all 32 two-bit rows, and $C_3$ and $C_4$ continue the pattern exactly as the display equations state them — one new generate term, one new propagate literal, per position.',
  ], answer: 'Three routes, one verdict: $G_1$ fires alone on $10 + 10$; $P_1G_0$ fires alone on $11 + 01$; $P_1P_0C_0$ fires alone on $10 + 01 + 1$ — and all three sums equal 4, the carry into position 2.' },
  { kind: 'para', text: 'Is the flattened circuit still the adder? The engine answers exhaustively: the look-ahead construction is faithful on all 256 census rows over $(a, b, c_{in})$ — the same 256/256 sweep the ripple passed. The two constructions compute the same function, identical sums and carries on every row. That equivalence is the whole point and its limit at once. The 512-row flat table this seat refused to write could never have told them apart. A truth table prices function alone; delay is a property of the construction, visible only to a stated model of it. Same function, flatter delay — the entire trade, stated honestly.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the truth table is blind to delay', text: 'Two circuits that agree on all 256 rows are interchangeable to a truth table — and wildly different to a clock. The ripple and the look-ahead compute one function at two depths. No exhaustive census — 256 rows, 512 rows, any number of rows — can tell them apart, because a census interrogates outputs while delay lives in the wiring between them. This is why the catalogue lists one function per part number, yet the designer still counts levels. The part number tells you what a package computes. Only the construction tells you when. Function is priced in rows; time is priced in levels.' },
  { kind: 'figure', caption: 'The stated delay model at $n = 4$ — model arithmetic, not a datasheet: the ripple’s staircase (left) owns one riser per carry stage, with the verdict waiting all four; the look-ahead (right) settles every carry in three flat levels — generate/propagate, AND plane, OR plane — the same three for any width inside one block. Both constructions compute the same function on all 256 census rows.', svg: dld55DelayModelSvg() },
  { kind: 'para', text: 'The flatness is bought, and the currency is width. Wide things cost more — true of cloth, true of gates. Count the $C_4$ expansion honestly: four generate-born terms plus the $C_0$ term, the longest wearing four propagate literals beside $C_0$ — five input lines in the model’s count, where $C_1$’s longest term needed two. The AND plane grows a term per position and a literal per term; the OR plane widens in step. And physical gates have finite **fan-in** — a real gate accepts only so many inputs before the factory refuses to build it. Fan-in caps the block: past some width, the flat expansions demand gates wider than any that exist. So real machines do not escape arithmetic. They chain look-ahead blocks, each flat inside, the blocks themselves rippled along their carry seams — block-level propagation, the ripple’s price one level up. The look-ahead does not abolish the walk. It shortens the walk to the distance between blocks.' },
  { kind: 'table', caption: 'The stated model’s price list — what each construction pays, and where.', head: ['Construction', 'Stated model delay', 'What grows with the width'], rows: [
    ['ripple carry', '$n$ carry stages — 4 risers at $n = 4$', 'the walk: the verdict at $C_n$ waits one stage per position'],
    ['carry look-ahead, one block', '3 flat levels — G/P, AND plane, OR plane', 'the planes: $C_4$ owns 4 generate terms plus the $C_0$ term, longest 4 literals + $C_0$'],
  ] },
  { kind: 'para', text: 'Notice what the delay story did not change: the function. The shape changed. The sum did not. Every construction here — ripple, look-ahead, chained blocks — computes the adder whose 512-row table the seat’s opening refused to write. The iterative method holds throughout: one eight-row cell doing all the arithmetic. The archetype has now paid both debts — structure (one cell, cascaded) and delay (flatten the carry, pay in width, chain the blocks). What remains is the surplus-value question the opening promised. An adder fed the right constant stops behaving like an adder at all. That is the next section’s discovery, and it re-reads one of chapter 4’s hand-built circuits as a single package plus wiring.' },
  { kind: 'heading', text: 'The adder as a universal primitive' },
  { kind: 'para', text: 'Chapter 4.4 ends with a circuit this section is going to embarrass — gently, and on purpose. The task there was code conversion: BCD in, excess-3 out. Recall from 1.6 that excess-3 writes each decimal digit as its value plus three — the self-complementing code chapter 1 sketched. We built the converter the chapter-4 way: six-step procedure, maps, gates, and the don’t-cares of the six never-occurring input words spent as discounts. It was honest work, and it is about to become one package. One small box will swallow all those gates. The observation that dissolves the circuit is arithmetic, not logic. Excess-3 is not merely related to BCD — it **is** BCD plus three. And adding three is the one thing an adder does without being asked. Feed the constant $0011$ into the B inputs of a 4-bit adder package, put the BCD digit on the A inputs, and the sum outputs become, digit by digit, the excess-3 code.' },
  { kind: 'para', text: 'The engine pinned the whole conversion: all ten digits faithful, and the carry-out — the one signal that could betray us — low on every one of them. The reason it never fires is one honest step from the largest witness. The digit 9, $1001$, plus $0011$ gives $1100$ — twelve, still inside the four-bit word, no fifth bit to report. The witnesses print themselves: $0 \\to 0011$ (the code’s namesake offset — zero is written as three), $5\ (0101) + 0011 = 1000$ (five is written as eight), and $9\ (1001) \\to 1100$ (nine is written as twelve). Ten rows, one constant, zero carries. The converter is an adder with its B word hard-wired.' },
  { kind: 'example', title: 'Illustration 2. Digit 5 walked through the converter, column by column', steps: [
    'Take the witness digit $5 = 0101$ on the A inputs, the wired constant $0011$ on the B inputs, and the carry-in tied to $0$ — the package is asked exactly one question: $0101 + 0011$.',
    'So the units column adds $1 + 1 = 2 = 10_2$: sum bit $s_0 = 0$, and carry $C_1 = 1$ walks left.',
    'Now the twos column: $0 + 1 + 1 = 2 = 10_2$ again — $s_1 = 0$, $C_2 = 1$.',
    'Check the fours column: $1 + 0 + 1 = 2 = 10_2$ a third time — $s_2 = 0$, $C_3 = 1$ — and the signature of adding three to five shows itself: three identical columns, each splitting into a zero sum bit and a walking carry.',
    'Hence the eights column settles it: $0 + 0 + 1 = 1$, so $s_3 = 1$ and $C_4 = 0$ — the sum word reads $1000$, the pinned witness $5 \\to 1000$, with the carry-out low as on all ten digits.',
  ], answer: '$0101 + 0011 = 1000$ with $C_4 = 0$: digit 5 converts to $1000$, the excess-3 code word — five written as eight.' },
  { kind: 'figure', caption: 'BCD → excess-3 as a wiring decision: one 74283-class adder package (violet), the B inputs hard-wired to the constant $0011$ (dashed violet), the witness digit $5 = 0101$ annotated on the A inputs, the sum $1000$ — the excess-3 code of 5 — on the outputs, carry-in tied to 0 and carry-out low as on all ten digits.', svg: dld55Excess3WiringSvg() },
  { kind: 'para', text: 'Price the re-read in 5.1’s two currencies and the chapter 4 circuit retires in the most instructive way. The hand-built converter cost several small-scale gate packages and — worse in the new currency — a scatter of external board wires, one per gate-to-gate connection the maps dictated. The re-read costs one MSI package, the B pins bent to fixed levels, and nothing else. The factory’s internal wiring does the rest, invisible and free. Even the don’t-cares change hands. The hand-built version needed 3.4’s discipline, spending the six never-occurring words as map discounts. The adder never asks, because it computes total arithmetic — fed an invalid $1010$ it answers $1101$ quite happily, behaviour the maps were free to leave open, now defined for free by a part that does not know BCD exists. The don’t-cares were the gate-buyer’s discount. The package buyer does not need one, because it is not buying gates.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the catalogue re-reads your old work', text: 'Every hand-built circuit of chapter 4 that happens to compute a catalogue function re-reads as one package plus wiring — and recognising your own functions inside the part numbers is a learned skill, not luck. The BCD→excess-3 converter is the first re-read: a chapter-4 gate network collapses into a constant on an adder’s B inputs. The skill runs both directions. Meeting a part number, you ask which of your hand-built functions it secretly is. Meeting your own circuit, you ask whether the industry already sells it. The next re-read is bigger — a chapter-5 composition, not a chapter-4 circuit, collapses into a single part number.' },
  { kind: 'heading', text: 'The decimal adder re-read: a composition becomes a part' },
  { kind: 'para', text: 'Section 5.3 built the decimal adder as a composition, before this seat ever said the word IC. Its shape: a top 4-bit binary adder doing honest binary arithmetic on the two digit cells, producing the raw sum $Z_8Z_4Z_2Z_1$ and carry $K$; a correction detector computing $C = K + Z_8Z_4 + Z_8Z_2$, firing exactly when the raw answer has left the decimal alphabet; and a bottom adder adding $0110$ when told to. Re-read through the catalogue, the composition is two purchases and some glue. The top and bottom blocks are each a 74283-class 4-bit adder package, and the detector is a handful of external gates. The two-digit decimal monster that 5.3 refused to tabulate as 512 rows stands on a board as two packages wired together. The engine pinned the composition faithful on 200/200 rows — one hundred digit pairs, each with the incoming carry both ways.' },
  { kind: 'para', text: 'And then the catalogue plays its best card: the composition already exists as one package. The 82S83 is a BCD adder — 5.3’s entire three-block construction, correction rule and all, cast in silicon. It carries its carries the modern way, with internal look-ahead: this section’s flat three-level trick lives inside the very part that sells the composition. So the lesson lands with full weight: catalogue parts compose into catalogue parts. The industry ran precisely this chapter’s move — build with proven parts, verify the composition on its own inputs — once, carefully, in a factory. Then it sold the result as a part number, with the composition hidden inside. Yesterday’s subsystem is today’s catalogue row. The catalogue is closed under composition, and it grows by eating its own compositions.' },
  { kind: 'para', text: 'The re-reads cascade from here, and the cascade is the seat’s real subject. A code converter is an adder wearing a constant. A decimal adder is two adders and a detector — which is itself one part. Wider binary adders are packages chained along the carry seam, as the wider builds ahead will show. And every machine still runs on 4.2’s eight-row cell. Nothing about the arithmetic moved — only the unit of purchase, from gates to packages to compositions of packages. That is the economics 5.1 promised to cash out, and it deserves a receipt. The next section prints the census: the chapter’s whole cast priced as orderable part numbers, one row apiece, each with the seat that built its core.' },
]

// ==================== seat 55 — part-dld55-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.5 — part C (arc sections 5-7 + quiz + exercises): the package census
// (the title moment — the chapter's cast priced part by part); wider builds
// (the sixteen-bit adder from four 74283s, the block-level ripple); the unit's
// doorstep (5.R, ch.6, the COA book); quiz key V-DLD55 = [3, 2, 1, 4, 0].
// CS RUN 26 staged sub-deliverable (v9.1 single-part authoring; task 4-5c).
// Builder registry: this file DEFINES dld55BcdCompositionSvg() and
// dld55SixteenBitChainSvg(); it may CALL dld55AdderCascadeSvg(),
// dld55DelayModelSvg() and dld55Excess3WiringSvg() (defined in parts a/b,
// same module after assembly). No HTML entities in RichText; entities only
// ever inside SVG strings.
// ---------------------------------------------------------------------------

export function dld55BcdCompositionSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arrowDown = (x: number, y: number): string =>
    `<polygon points="${x},${y} ${x - 4.5},${y - 9} ${x + 4.5},${y - 9}" fill="${accent}"></polygon>`
  let s = ''
  s += `<svg viewBox="0 0 640 462" role="img" aria-label="The three-block BCD adder re-read as an IC composition: a top 74283-class adder package computes 0111 plus 0101 giving raw sum 1100 with carry K = 0; the correction gates compute C = K + Z8Z4 + Z8Z2 and fire on Z8Z4 alone; a bottom 74283-class package adds 0110 giving 1 0010, so the kept digit is 0010 with decimal carry 1 — the 7 + 5 witness.">`
  s += `<text x="320" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The 3-block BCD adder as an IC composition — trace 7 + 5</text>`
  // the top adder package (first 74283 boundary)
  s += `<rect x="170" y="46" width="300" height="92" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="320" y="68" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>top adder — 74283-class package</text>`
  s += `<text x="320" y="94" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0111 + 0101 = 1100₂</text>`
  s += `<text x="320" y="116" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>raw sum Z₈Z₄Z₂Z₁ = 1100 · K = 0</text>`
  // the digit inputs from the left
  s += `<text x="100" y="88" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>A = 0111 (7)</text>`
  s += `<line x1="104" y1="84" x2="170" y2="84" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="100" y="112" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>B = 0101 (5)</text>`
  s += `<line x1="104" y1="108" x2="170" y2="108" stroke="${ink}" stroke-width="1.4"></line>`
  // wire 1: the raw sum routed down to the bottom adder's A inputs
  s += `<line x1="195" y1="138" x2="195" y2="291" stroke="${ink}" stroke-width="1.4"></line>`
  s += arrowDown(195, 300)
  s += `<text x="188" y="225" text-anchor="end" font-size="11.5" fill="${ink}" ${halo}>Z = 1100 → A inputs</text>`
  // wire 2: the raw verdict down into the correction gates
  s += `<line x1="350" y1="138" x2="350" y2="171" stroke="${ink}" stroke-width="1.4"></line>`
  s += arrowDown(350, 180)
  s += `<text x="362" y="160" font-size="11.5" fill="${ink}" ${halo}>Z, K</text>`
  // the correction gates
  s += `<rect x="240" y="180" width="220" height="72" rx="8" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="350" y="202" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>correction gates</text>`
  s += `<text x="350" y="222" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>C = K + Z₈Z₄ + Z₈Z₂</text>`
  s += `<text x="350" y="244" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>here Z₈Z₄ = 1·1 fires → C = 1</text>`
  // the decimal carry leaves the detector to the right (kept copy)
  s += `<line x1="460" y1="216" x2="516" y2="216" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<polygon points="524,216 515,211.5 515,220.5" fill="${accent}"></polygon>`
  s += `<text x="530" y="220" font-size="11.5" fill="${accent}" ${halo}>carry C = 1</text>`
  s += `<text x="530" y="238" font-size="11" fill="${muted}" ${halo}>next digit up</text>`
  // wire 3: C commands the bottom adder's B inputs
  s += `<line x1="350" y1="252" x2="350" y2="291" stroke="${accent}" stroke-width="1.6"></line>`
  s += arrowDown(350, 300)
  s += `<text x="362" y="280" font-size="11.5" fill="${accent}" ${halo}>C = 1 → add 0110</text>`
  // the bottom adder package (second 74283 boundary)
  s += `<rect x="170" y="300" width="300" height="92" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="320" y="322" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>bottom adder — 74283-class package</text>`
  s += `<text x="320" y="348" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1100 + 0110 = 1 0010₂</text>`
  s += `<text x="320" y="370" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>digit 0010 (2) — the decimal carry is C = 1</text>`
  // the corrected digit leaves to the right
  s += `<line x1="470" y1="332" x2="495" y2="332" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="504,332 495,327.5 495,336.5" fill="${ink}"></polygon>`
  s += `<text x="510" y="336" font-size="11.5" fill="${ink}" ${halo}>digit 0010 (2)</text>`
  // the bottom adder's own carry-out: the same fact as C, deliberately ignored
  s += `<line x1="470" y1="372" x2="496" y2="372" stroke="${muted}" stroke-width="1.2"></line>`
  s += `<text x="504" y="368" font-size="11" fill="${muted}" ${halo}>own carry-out</text>`
  s += `<text x="504" y="384" font-size="11" fill="${muted}" ${halo}>= C, ignored</text>`
  s += `<text x="320" y="424" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>the 7 + 5 witness: raw 1100 → Z₈Z₄ fires → +0110</text>`
  s += `<text x="320" y="444" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>digit 0010, decimal carry 1 — pinned 200/200</text>`
  s += `</svg>`
  return s
}

export function dld55SixteenBitChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arrowRight = (x: number, y: number): string =>
    `<polygon points="${x},${y} ${x - 9},${y - 4.5} ${x - 9},${y + 4.5}" fill="${accent}"></polygon>`
  const boxX = [52, 198, 344, 490]
  const groups = ['bits 0–3', 'bits 4–7', 'bits 8–11', 'bits 12–15']
  const aL = ['A₀–A₃', 'A₄–A₇', 'A₈–A₁₁', 'A₁₂–A₁₅']
  const bL = ['B₀–B₃', 'B₄–B₇', 'B₈–B₁₁', 'B₁₂–B₁₅']
  const sL = ['S₀–S₃', 'S₄–S₇', 'S₈–S₁₁', 'S₁₂–S₁₅']
  let s = ''
  s += `<svg viewBox="0 0 652 300" role="img" aria-label="A 16-bit adder built from four 74283 packages chained carry-out to carry-in: the first package handles bits 0 to 3, the second bits 4 to 7, the third bits 8 to 11, the fourth bits 12 to 15; operand nibbles A and B enter each package from above, sum nibbles S leave below; the carry enters as C0 and is handed off at package grain — C4, C8, C12 — before the verdict C16 leaves the last package: the block-level ripple.">`
  s += `<text x="326" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The 16-bit adder: four 74283 packages, one carry chain</text>`
  s += `<text x="326" y="44" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the carry crosses four packages — four hand-offs: the block-level ripple</text>`
  for (let i = 0; i < 4; i++) {
    const x = boxX[i]
    const cx = x + 55
    // the package box
    s += `<rect x="${x}" y="104" width="110" height="92" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></rect>`
    s += `<text x="${cx}" y="126" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>74283</text>`
    s += `<text x="${cx}" y="146" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>${groups[i]}</text>`
    // operand nibble stubs from above
    s += `<line x1="${cx - 28}" y1="82" x2="${cx - 28}" y2="104" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<line x1="${cx + 28}" y1="82" x2="${cx + 28}" y2="104" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${cx - 28}" y="78" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>${aL[i]}</text>`
    s += `<text x="${cx + 28}" y="78" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>${bL[i]}</text>`
    // the sum nibble out of the bottom
    s += `<line x1="${cx}" y1="196" x2="${cx}" y2="220" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${cx}" y="238" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>${sL[i]}</text>`
  }
  // the carry line at package mid-height: entry, three seam hops, the verdict exit
  const seamX = [198, 344, 490]
  const seamC = ['C₄', 'C₈', 'C₁₂']
  const seamH = ['hop 1', 'hop 2', 'hop 3']
  const gapFrom = [162, 308, 454]
  for (let i = 0; i < 3; i++) {
    s += `<line x1="${gapFrom[i]}" y1="150" x2="${seamX[i] - 9}" y2="150" stroke="${accent}" stroke-width="1.8"></line>`
    s += arrowRight(seamX[i], 150)
    s += `<text x="${(gapFrom[i] + seamX[i]) / 2}" y="140" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>${seamC[i]}</text>`
    s += `<text x="${(gapFrom[i] + seamX[i]) / 2}" y="166" text-anchor="middle" font-size="9.5" fill="${accent}" ${halo}>${seamH[i]}</text>`
  }
  s += `<line x1="18" y1="150" x2="43" y2="150" stroke="${accent}" stroke-width="1.8"></line>`
  s += arrowRight(52, 150)
  s += `<text x="30" y="140" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>C₀</text>`
  s += `<line x1="600" y1="150" x2="621" y2="150" stroke="${accent}" stroke-width="1.8"></line>`
  s += arrowRight(630, 150)
  s += `<text x="619" y="140" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>C₁₆</text>`
  s += `<text x="619" y="166" text-anchor="middle" font-size="9.5" fill="${accent}" ${halo}>hop 4</text>`
  s += `<text x="326" y="262" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>the verdict C₁₆ waits for four hand-offs — C₄, C₈, C₁₂, C₁₆ — one per package</text>`
  s += `<text x="326" y="284" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>each package flat inside (3 levels); the seams ripple — same price, higher scale</text>`
  s += `</svg>`
  return s
}

export const blocks55c: Block[] = [
  { kind: 'heading', text: 'The package census: the chapter’s cast, priced' },
  { kind: 'para', text: 'A chapter that opens by changing the currency of cost owes its reader a price list on the way out. Here is the receipt, in full. The table below prints the unit’s whole cast as orderable part numbers — one row per function, seven rows, nothing held back. The seat’s title was a promise: combinational functions available as ICs. This table is the promise kept. Every function the unit built by hand, argument by argument, is for sale as a standardized package with a part number and a datasheet. Read it slowly. This is the seat’s title moment, and it is what the whole chapter was for.' },
  { kind: 'para', text: 'Read the census honestly, which means three readings at once. First, book facts only. These seven rows are the only part numbers this book prints, and the discipline is absolute — an invented part number would be a fabricated datasheet, and no row here speculates about speed, price or pinout. Second, each part number is a chapter section wearing a number. The 74138 row is 5.1’s decoder law. The 7485 row is 5.3’s comparator identity. The 82S100 row is 5.4’s program table with its 4 shared product terms. You have already built every core in this table by hand — which is exactly why you may now buy the parts with a clear conscience: a designer who could not have built the cell could not be said to have chosen the package. Third, the census is closed. What is listed is what the book’s world contains, and the matching skill — part number to function to home seat — is the one the examination will ask for.' },
  { kind: 'table', caption: 'The package census — the unit’s cast as orderable part numbers, book facts only. Each core was built by hand earlier in the book; that is what makes the purchase honest.', head: ['Part', 'What the package does', 'Core built in'], rows: [
    ['74283', 'The 4-bit full adder: two 4-bit words plus a carry-in in, the sum word and the carry-out exposed at the pins for chaining.', '4.2’s full-adder cell; priced throughout this seat (5.5)'],
    ['74138', 'The 3-to-8 decoder, NAND-built with complemented outputs: the addressed minterm line reads low while all others read high.', '5.1 — decoders and encoders'],
    ['74148', 'The 8-to-3 priority encoder: the highest set input wins the code, and a validity flag reports whether any input was set.', '5.1 — decoders and encoders'],
    ['74157-class', 'The quadruple 2-to-1 multiplexer: four two-line-to-one-line data selectors sharing one select input.', '5.2 — multiplexers'],
    ['7485', 'The 4-bit magnitude comparator with cascade inputs: exactly one of greater, equal, less — and the pins to widen the verdict.', '5.3 — comparators'],
    ['82S83', 'The BCD adder: 5.3’s three-block decimal composition with internal look-ahead, cast as one package.', '5.3 — decimal adders'],
    ['82S100', 'The PLA: 16 inputs × 48 product terms × 8 outputs of programmable AND–OR plane.', '5.4 — ROM and PLA'],
  ] },
  { kind: 'para', text: 'The census is a working tool, not a trophy list — a toolbox, not a medal shelf. The designer’s first move on meeting a function is to scan the table. If the function is a row, buy the row. If it is wider than a row, compose rows along their exposed seams — carry pins, cascade inputs, enables — exactly as the sixteen-bit build ahead composes four adders. Only when the function is neither a row nor a composition of rows does gate-level design return. And even then 5.4’s rows stand ready to absorb it. The last column of the table is the map back into the book: part number → function → the seat that built it. That triple is the exam’s favourite question about this chapter. It is also the working engineer’s reflex — a catalogue is read by function first, number second.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — a census is closed, a catalogue is not', text: 'Real catalogues run to thousands of rows; this census has seven, and that is the honesty. Every claim in this book is either engine-verified or a stated model, and a real catalogue’s bulk is neither ours to verify nor ours to copy — so the book prints exactly what it earned. What transfers to the real catalogue is not the list but the reading: function to part number, part number to function, the seams between rows, and the habit of asking which hand-built circuit each stranger secretly is. Learn to read seven rows honestly, and you will read seven thousand the same way.' },
  { kind: 'heading', text: 'Wider builds: the sixteen-bit adder' },
  { kind: 'para', text: 'The last composition question of the unit is width. Small boxes make big machines, the way small bricks make big towers. The 74283 adds four bits. Machines add sixteen, thirty-two, sixty-four — and no census row is infinitely wide. The seam is already drawn: carry-out to carry-in, the pins the archetype exposed for exactly this job. Split the word into nibble groups — bits 0–3, 4–7, 8–11, 12–15 — give each group its own package, and chain the packages along the carry seam. The operand groups A and B, fifteen down to zero, enter their packages from the board. The sum nibbles leave them. And one wire joins the whole story into a single machine: the carry chain, now walking at package grain.' },
  { kind: 'para', text: 'Walk one carry across the seams the way the machine does, and take the worst case the model can pose: $A = 1111\\,1111\\,1111\\,1111$ against $B = 0000\\,0000\\,0000\\,0001$. Every propagate bit in the word is high, and bit 0 generates ($1 + 1$), so a carry is born at the very bottom with sixteen turnstiles to pass. Inside the first package the news travels flat — generate/propagate, AND plane, OR plane, three levels — and the carry-out $C_4$ is ready: hand-off one. The second package’s propagates are all high, so it relays the carry up as $C_8$ — hand-off two. The third produces $C_{12}$ — hand-off three. The fourth produces $C_{16}$, the overflow verdict — hand-off four. The sum word reads all zeros with the verdict high, because adding one to all-ones overflows the word. Every one of the sixteen sum bits had to wait for the walking carry before it could settle on 0.' },
  { kind: 'para', text: 'Now price the walk, and price it per block, because the stated model of part B applies to each package unchanged. The internal carries are flat — three levels, independent of the block’s width. Across the seams, nothing is flat. Each package’s carry-out waits on the package before it, so the verdict at $C_{16}$ waits for all four hand-offs. This is the block-level ripple: the ripple’s price at a higher scale, the same law at coarser grain, with sixteen bit-stages collapsed to four block hops — exactly the trade part B’s close promised when it said real machines chain look-ahead blocks rather than escape arithmetic. And the standing honesty still stands: whether any specific part number’s plastic actually hides look-ahead is a datasheet question this book has already declined to answer. The model prices the construction, never the silicon.' },
  { kind: 'figure', caption: 'The 16-bit adder as a composition: four 74283 packages, one per nibble group (bits 0–3, 4–7, 8–11, 12–15), chained carry-out to carry-in. Operand nibbles of A and B enter their packages from above, sum nibbles S leave below; the carry enters as C₀ and is handed off at package grain — C₄, C₈, C₁₂ — before the verdict C₁₆ leaves the last package: four hand-offs, the block-level ripple. Each package is flat inside under the stated model; the seams ripple between.', svg: dld55SixteenBitChainSvg() },
  { kind: 'callout', tone: 'theorem', title: 'Theorem — the block-level ripple law', text: 'Chain $k$ flat blocks of width $w$ and the word is $n = kw$ bits wide. Under the stated model the final verdict waits $k$ block-grain hand-offs — each block flat at three levels inside, the seams rippling between blocks. In five-year-old words: a message handed across $k$ rooms costs one wait per room, no matter how big each room is inside. The instance of the figure: $n = 16$, $w = 4$, $k = 4$ — the hand-offs $C_4$, $C_8$, $C_{12}$, $C_{16}$. The look-ahead never abolished the walk; it shortened the walk to the distance between blocks.' },
  { kind: 'para', text: 'Here, then, is the honest closing trade, in our words: gate count, package count, delay — a three-way exchange every real design makes, and no design wins all three at once. You cannot have everything; every shopper knows that. Price the same sixteen-bit addition three ways. Hand-ripple sixteen of 4.2’s cells: the cheapest logic and the longest wait — sixteen carry stages. Build one flat sixteen-bit look-ahead: still three levels, but the $C_{16}$ expansion’s longest term wears sixteen propagate literals beside $C_0$, and the AND plane owns a term per position — fan-in forbids the shape long before sixteen, so it is not even a purchasable build. Chain four packages: four block hops with flat internals, at the cost of four packages and the external carry wires between them. Cheapest gates, fewest levels, fewest packages — pick at most two. The third is the price you pay.' },
  { kind: 'para', text: 'Notice what did not happen on the way to that trade: chapter 4’s design discipline did not die — it moved up a level of abstraction. The six-step procedure, the map readings, the don’t-care spending: all of it still runs, once per part, inside the factory, where engineers ran it carefully so that millions of boards never have to run it again. What remains at board level is a smaller discipline of the same shape. Know each row’s law cold. Respect its delay model. Compose along the exposed seams. And verify the composition on its own inputs — the engine’s 256/256 and 200/200 sweeps were exactly that verification habit, applied to compositions. The craft was never abolished. It was purchased, packaged, and moved inside the boundary.' },
  { kind: 'heading', text: 'The unit’s doorstep' },
  { kind: 'para', text: 'The unit stands complete. Look back down the path for a moment. Five seats built the cast function by function — decoders, encoders and priority in 5.1; the multiplexer and its residual method in 5.2; the comparator and the decimal adder in 5.3; memory as logic in 5.4 — and this seat priced the cast part by part. The next lesson, 5.R, is the review: the whole cast assembled one last time, every law and every census row in one place, before the book changes subject entirely. If this seat was the receipt, 5.R is the inventory.' },
  { kind: 'para', text: 'Two doors open from this doorstep. The first is forward in this book: chapter 6, sequential logic — circuits that remember. Everything in chapter 5 was combinational: outputs as functions of inputs alone, history-free, with delay as the only notion of time. State changes that. A latch holds. A register stores. A counter walks. And the combinational blocks priced here become the datapaths that remembered state will steer — the adder inside the incrementer, the comparator inside the branch decision. The second door is sideways, into the Computer Organization and Architecture book: register-level design, where the ALU you will meet is exactly this chapter’s census assembled on one operand bus — the adder, the comparator and the look-ahead fabric sharing operands and reporting flags. That book’s unit of design is the register; its parts are the rows you just learned to read.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — count levels, count packages', text: 'The examination’s digital-logic paper asks this chapter two kinds of counting. Level counting: how many gate levels does a look-ahead carry need? Three flat — generate/propagate, AND plane, OR plane — independent of width within the block. How deep is the ripple’s verdict? $n$ stages, one per bit. Package counting: how many 74283s make a 16-bit adder? Four — divide the word by the part’s width. How many carry hops across the chain? Four — one per package. And the matching question: which part number is which function. State the model when you state the count — “under the stated model” is the phrase that keeps every answer honest.' },
  { kind: 'para', text: 'And so, warmly: you began this book building a full adder from gates, one eight-row truth table at a time. You end the unit able to buy that same cell as a line item. You can flatten its carries in three levels. You can convert codes by wiring a constant. You can chain packages into any width a machine asks for. And you can read a catalogue row and see, behind the part number, a chapter section you have already lived through. That double vision — build it, then buy it — is what the whole chapter wanted to hand you. The cast is priced, the seams are known, the census is yours. Next stop: circuits that remember.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The classical truth table for a 4-bit parallel adder would run to $2^9 = 512$ rows. What does the iterative method put in the table’s place?', options: [
      'A 256-row table of census rows, written out by hand',
      'A ROM holding the whole function as stored words',
      'Sixteen four-variable maps, one per output bit',
      'One eight-row full-adder cell, cascaded four deep along a single carry wire',
      'A decoder-plus-OR network, as in 5.1’s full-adder flagship',
    ], answer: 3, explain: 'Correct is option 3 — the seat’s whole first move. The flat 512-row object factors into chapter 4.2’s eight-row full-adder cell, iterated four times along the one wire that carries information between columns: the carry. Option 0 mistakes the engine’s verification census for a design artifact. 256/256 is the machine’s proof that the cascade is faithful — not a table any human writes. Option 1 is buying the table, not replacing it. 5.4’s ROM could store the function, but that purchases memory where structure was free. Option 2 reaches for chapter 3’s maps, but nine input variables drown the map method. The exponential is the disease, and maps are its victim, not its cure. Option 4 names 5.1’s flagship, which builds one cell — the very cell the cascade consumes. So it constructs a piece of the answer, not the table’s replacement.' },
    { q: 'Under the seat’s stated delay model, how do the ripple and the carry look-ahead compare on an $n$-bit word?', options: [
      'Both pay $n$ carry stages — same function, same depth, different names',
      'The ripple pays $n$ stages; the look-ahead pays $2n$ levels',
      'The ripple pays $n$ carry stages; the look-ahead settles every carry in three flat levels — generate/propagate, AND plane, OR plane — independent of $n$ within one block',
      'The ripple pays $n$ stages; the look-ahead pays $n/3$ levels',
      'The ripple pays three stages; the look-ahead pays $n$',
    ], answer: 2, explain: 'Correct is option 2. The model counts the ripple’s verdict at $C_n$ as $n$ carry stages — one hop per position, four risers at $n = 4$ — while the look-ahead computes every carry through the generate/propagate layer, the AND plane and the OR plane: three flat levels, and $C_4$ is no deeper than $C_1$ within one block. Option 0 is the truth-table error part B named. The two constructions agree on all 256 census rows as functions yet differ wildly in depth — a census is blind to delay. Option 1 invents a $2n$ count no derivation produces. Option 3 misreads the three levels as one level per few bits — the flatness is total within the block; nothing is being divided. Option 4 inverts the model outright. The honest footnote: the flatness is bought with width — $C_4$’s longest term wears four propagate literals beside $C_0$ — so fan-in caps the block, and real machines chain blocks.' },
    { q: 'One 4-bit adder package is to be wired as a BCD→excess-3 converter. Which wiring is the conversion?', options: [
      'The constant 0110 on the B inputs — the decimal-adder correction word',
      'The constant 0011 on the B inputs, the BCD digit on the A inputs, and the carry-in tied to 0',
      'The constant 1100 on the B inputs — the largest code word as the offset',
      'Nothing on the B inputs; the conversion is a re-routing of the sum outputs',
      'The constant 0011 on the B inputs, with the carry-in left free to arrive from a neighbour',
    ], answer: 1, explain: 'Correct is option 1. Excess-3 is BCD plus three — the code’s namesake offset — so the constant 0011 is hard-wired to the B inputs, the digit rides the A inputs, and the carry-in is tied to 0 so nothing adds a fourth one. The engine pinned all ten digits faithful with the carry-out low on every one. The largest witness, $9 = 1001$, gives $1100$ — twelve, still four bits, so no fifth bit exists to report. Option 0 wires 5.3’s correction word instead: add-six belongs to the decimal adder, and it would send digit 5 to $1011$, which is no digit’s excess-3 code. Option 2 confuses a code word with the offset: 1100 is nine’s excess-3 code, and wiring it would turn digit 0 into twelve. Option 3 unties the constant entirely — an adder plus nothing computes the digit unchanged. Option 4 has the right constant but floats the carry-in: a stray 1 there shifts every code word, and the conversion is exactly plus three.' },
    { q: 'In the package census, which part number is the 8-to-3 priority encoder?', options: [
      '74138',
      '74157-class',
      '7485',
      '82S83',
      '74148',
    ], answer: 4, explain: 'Correct is option 4. The 74148 is the census’s 8-to-3 priority encoder — 5.1’s core, where the highest set input wins the code and the validity flag reports whether anything was set, taming the simple encoder’s many-hot lie. Option 0, the 74138, is the mirror-direction part: the 3-to-8 decoder, NAND-built with complemented outputs. The decoder expands an address to a one-cold rail where the encoder compresses many rails into a code. Option 1, the 74157-class, is 5.2’s quadruple 2-to-1 multiplexer. Option 2, the 7485, is the 4-bit magnitude comparator with cascade inputs — 5.3’s exactly-one-of-greater/equal/less as a package. Option 3, the 82S83, is the one-package BCD adder with internal look-ahead — 5.3’s three blocks cast in silicon. The census holds one row per function; part-number-to-function matching is this chapter’s exam staple.' },
    { q: 'A 16-bit adder is built from 74283 packages. Under the stated model, what does the carry chain look like?', options: [
      'Four packages, four carry hand-offs at package grain — $C_4$, $C_8$, $C_{12}$, $C_{16}$ — the block-level ripple',
      'Four packages, with every carry settling in three flat levels end to end — no hops at all',
      'Sixteen packages — one per bit position',
      'One package — the 74283 is internally 16 bits wide',
      'Two packages — eight bits each',
    ], answer: 0, explain: 'Correct is option 0. Sixteen bits at four bits per package is four packages — bits 0–3, 4–7, 8–11, 12–15 — chained carry-out to carry-in, and the entering carry’s walk to the top verdict costs four hand-offs at package grain: $C_4$ from the first package, $C_8$ from the second, $C_{12}$ from the third, $C_{16}$ the verdict from the fourth. Option 1 overclaims the flatness — the three levels hold inside a block, never across the seams; part B’s close said it exactly: real machines chain look-ahead blocks, they do not escape arithmetic. Option 2 miscounts the grain: a 74283 is four bits wide, so sixteen packages would be a 64-bit machine. Option 3 contradicts the census — the 74283 is the 4-bit full adder, not a 16-bit one. Option 4 fails the division: $16 / 4 = 4$, not 2.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Pick a row of the $C_2$ witness census where the generate term fires alone, and read all three routes of $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ on it.', solution: [
        'Take the route-firing row of part B’s Illustration 1: $A = 10$, $B = 10$, $C_0 = 0$ — position 1 holds two high operand bits, so $G_1 = A_1B_1 = 1$, and position 0 holds two low bits, so $G_0 = 0$.',
        'So, compute the propagates: $P_1 = 1 \\oplus 1 = 0$ and $P_0 = 0 \\oplus 0 = 0$. Both walking routes are strangled at birth — a column of two equal bits never passes a carry on.',
        'Now evaluate the expansion term by term: $C_2 = 1 + 0 \\cdot 0 + 0 \\cdot 0 \\cdot 0 = 1$ — the generate term decides alone, exactly as the route reading predicts.',
        'Check the arithmetic it verdicts: $2 + 2 = 4 = 100_2$, so a carry must arrive at position 2 — and the engine pinned this expansion faithful on all 32 two-bit witness rows, this row among them.',
        'Hence the reading: each term is a route — born at 1, born at 0 and walked once, or carried in and walked twice — and when the birth happens at position 1, no walking is needed at all.',
      ], answer: '$C_2 = 1$ on $A = 10$, $B = 10$, $C_0 = 0$: $G_1$ fires alone' },
      { q: 'Walk digit 9 through the one-package BCD→excess-3 converter column by column, and confirm the carry-out stays low.', solution: [
        'Take the wiring: digit $9 = 1001$ on the A inputs, the hard-wired constant $0011$ on the B inputs, and the carry-in tied to 0 — the package is asked exactly $1001 + 0011$.',
        'So, the units column: $1 + 1 + 0 = 2 = 10_2$ — sum bit $s_0 = 0$, and carry $C_1 = 1$ walks left.',
        'Now the twos column: $0 + 1 + 1 = 2 = 10_2$ again — $s_1 = 0$, $C_2 = 1$.',
        'Check the fours column: $0 + 0 + 1 = 1$ — $s_2 = 1$, $C_3 = 0$ — the carry dies here, so the eights column inherits nothing: $1 + 0 + 0 = 1$, giving $s_3 = 1$ and $C_4 = 0$.',
        'Hence the sum word reads $1100$ — the pinned witness $9 \\to 1100$ — and the carry-out is 0: twelve still fits in four bits, so no fifth bit exists to report. The engine pinned all ten digits faithful with the carry low on every one. Nine is the largest, and it just fits.',
      ], answer: '$1001 + 0011 = 1100$ with $C_4 = 0$: digit 9 converts to 1100' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-read 5.3’s three-block BCD adder as an IC composition — two 74283-class packages and the correction gates — and trace it on $7 + 5$.', figures: [{ caption: 'The $7+5$ trace on the three-block composition: the top 74283-class package produces raw $1100$ with $K = 0$; the correction gates fire on $Z_8Z_4$ alone; the bottom package adds $0110$ and yields digit $0010$ with decimal carry 1.', svg: dld55BcdCompositionSvg() }], solution: [
        'Take the composition as purchases: the top block is a 74283-class 4-bit adder doing honest binary arithmetic on the digit cells — here $0111 + 0101 = 1100$, raw sum $Z_8Z_4Z_2Z_1 = 1100$ with top carry $K = 0$.',
        'So, the correction gates read the raw verdict: $C = K + Z_8Z_4 + Z_8Z_2 = 0 + 1 \\cdot 1 + 1 \\cdot 0 = 1$ — the detector fires on $Z_8Z_4$ alone, the pattern $1100$ having left the decimal alphabet.',
        'Now the bottom package adds the correction word: $1100 + 0110 = 1\\;0010$ — its escaped carry-out is the same fact as $C$ (one fact read twice, one copy ignored), and the kept digit is $0010$.',
        'Check the arithmetic: $7 + 5 = 12$, which is digit 2 with decimal carry 1 — $s \\ge 10$ and $s \\bmod 10 = 2$, exactly what the blocks produced.',
        'Hence the verdict: digit $0010$, decimal carry 1 — and the engine pinned this composition faithful on all 200/200 valid rows. The re-read’s punchline lands: the whole composition is also census row 82S83, the same rule with internal look-ahead cast in one package.',
      ], answer: 'digit 0010, decimal carry 1 — the 200/200-pinned composition' },
      { q: 'Count the carry hand-offs in the 16-bit adder built from four 74283 packages, and state the block-level ripple the stated model prices.', figures: [{ caption: 'The 16-bit chain read for the hop count: the carry enters as $C_0$ and is handed off at package grain — $C_4$, $C_8$, $C_{12}$ — before the verdict $C_{16}$ leaves the last package: four hand-offs, one per package.', svg: dld55SixteenBitChainSvg() }], solution: [
        'Take the grain first: sixteen bits at four bits per package is four packages — bits 0–3, 4–7, 8–11, 12–15 — chained carry-out to carry-in along the exposed seam.',
        'So, walk the worst case: a carry born at bit 0 with every propagate bit high must be handed up through every package — the first computes its internals flat and produces $C_4$ (hand-off 1).',
        'Now the middle packages only relay it: the second produces $C_8$ (hand-off 2), the third $C_{12}$ (hand-off 3), and the fourth produces $C_{16}$, the overflow verdict (hand-off 4).',
        'Check the count: four hand-offs at package grain — $C_4$, $C_8$, $C_{12}$, $C_{16}$ — one per package, and $16 / 4 = 4$ agrees.',
        'Hence the block-level ripple: under the stated model each package is flat inside (three levels) while the seams ripple. The ripple did not die — it changed grain from bits to blocks, the same price at a higher scale.',
      ], answer: 'four hand-offs — C₄, C₈, C₁₂, C₁₆ — the block-level ripple' },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the SAME 16-bit addition three ways under the stated model — one 16-bit ripple, one flat 16-bit look-ahead, four chained look-ahead packages — and label the pricing honestly.', solution: [
        'Take build one: a hand-rippled chain of sixteen of 4.2’s cells. The stated model prices the verdict at $C_{16}$: sixteen carry stages, one per bit — the cheapest logic, the longest wait.',
        'So, build two: one flat sixteen-bit look-ahead would settle every carry in the same three levels — but its $C_{16}$ expansion’s longest term wears sixteen propagate literals beside $C_0$, and the AND plane owns a generate term per position; finite fan-in forbids gates that wide, so this build is not a purchasable shape at all.',
        'Now build three: four look-ahead packages chained along the seam — flat three levels inside each block, and four block-grain hand-offs ($C_4$, $C_8$, $C_{12}$, $C_{16}$) between them: 4 block hops plus flat internals.',
        'Check the exchange: sixteen bit-grain stages versus four block-grain hops — the walk shrank fourfold — bought with four packages and the external carry wires between them, where the ripple needed sixteen cells and the flat build needed impossible gates.',
        'Hence the honest label: all three prices are stated-model arithmetic — stage counts and level counts, no nanoseconds, no datasheet claims; which carry flavour any real part number hides in its plastic is a question this book deliberately leaves to the datasheet.',
      ], answer: '16 stages vs a not-purchasable flat build vs 4 block hops — stated model only' },
      { q: 'State the cost law the census teaches: when does buying the 82S83 beat building 5.3’s three blocks, and when does an 82S100 PLA beat every gate-wiring of a function?', solution: [
        'Take the two currencies of part a: outside the package boundary the designer pays in packages bought plus external wires drawn; inside, the factory spends gates freely to save you both.',
        'So, price the decimal adder both ways. Built: a 74283-class package for the top adder, another for the bottom, external correction gates, and the board wires stitching the three blocks — the 200/200-pinned composition assembled by hand. Bought: one 82S83 — the same rule, internal look-ahead, zero composition wires. Buying wins as soon as the composition crosses a package boundary at all — and this composition always crosses. One package beats two-plus-glue in both outside currencies at once.',
        'Now the PLA: the 82S100 offers 16 inputs × 48 product terms × 8 outputs — not one function but a programmable AND–OR plane. For a function that is not a census row, the gate-wiring alternative is a scatter of small-scale packages plus the external wires between them; one PLA package replaces the scatter outright, provided the Σ-lists fit the pinned 16 × 48 × 8 budget — as 5.4’s $(G_1, G_0)$ pair did, needing only 4 shared product terms and leaving forty-four of the forty-eight spare.',
        'Check the boundaries honestly. If the function is a census row, the dedicated part usually wins — a row is a factory’s optimized verdict, not a programmable compromise. If the function exceeds 48 product terms, 16 inputs or 8 outputs, the PLA cannot hold it either, and gate-level design returns.',
        'Hence the cost law: buy the row when the function is a row; program the PLA when it is not a row but fits the plane; build with gates only at the margins where neither purchase covers you — and know which currency you are spending: gates inside the boundary, packages and wires outside it.',
      ], answer: 'buy the row; else program the PLA within 16 × 48 × 8; else build' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 5.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson55: Lesson = {
  id: 'dld-combinational-ics',
  number: '5.5',
  title: 'Combinational Functions Available as ICs',
  concepts: ['the iterative method and the escape from the 512-row classical table', 'the 74283 as the MSI archetype', 'the stated delay model: the ripple’s n stages vs the look-ahead’s three flat levels', 'generate and propagate signals and the four carry expansions', 'the adder as a universal primitive: BCD-to-excess-3 by a wired constant', 'the three-block BCD adder as an IC composition and the 82S83', 'the package census: seven parts, book facts only', 'the 16-bit chain and the block-level ripple'],
  objectives: ['swap the 512-row table for the eight-row cell and trust the 256/256 census', 'state the delay model honestly and weigh ripple stages against look-ahead levels', 'derive the C2 expansion and walk its three routes on all 32 witness rows', 'convert BCD to excess-3 with one adder and the constant 0011 (all ten digits, carry always 0)', 're-read the 3-block BCD adder as two 74283-class packages plus correction gates (200/200)', 'print the package census and price the wider builds in packages plus wires'],
  prerequisites: ['dld-magnitude-comparators-decimal-adders', 'dld-rom-pla-logic-as-memory', 'dld-adders-subtractors'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks55a, ...blocks55b, ...blocks55c],
}
