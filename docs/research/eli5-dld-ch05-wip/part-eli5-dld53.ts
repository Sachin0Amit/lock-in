
// ==================== seat 53 — part-dld53-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.3 — part A (sections 1-2): the two judgement jobs; the comparator
// cell by cell — the 1-bit cell, the equality bits, the 2-bit ladder in full.
// CS RUN 26 whole-chapter swarm — single-part authoring (retry, v9.1 law).
// Builder registry: this part DEFINES dld53ComparatorLadderSvg() only; parts
// b/c define dld53BcdAdderBlocksSvg, dld53Trace75Svg, dld53TwoBitPanelSvg,
// dld53Trace4735Svg and dld53Trace5978Svg (declarations hoist; any part may
// call any builder).
// ---------------------------------------------------------------------------


export function dld53ComparatorLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 222" role="img" aria-label="The 2-bit comparator ladder: on the left two XNOR equality-bit pairs produce x1 over the top pair and x0 over the low pair; on the right the verdict lattice shows E, G and L with their deciding and deferred products, and the L row is highlighted for the witness A=10 versus B=11">`
  // the two XNOR equality-bit pairs
  s += `<rect x="18" y="40" width="178" height="44" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="26" y="57" font-size="12" fill="${ink}" ${halo}>bit 1 (top) · XNOR</text>`
  s += `<text x="26" y="74" font-size="13" fill="${ink}" ${halo}>x₁ = A₁B₁ + A₁′B₁′</text>`
  s += `<rect x="18" y="104" width="178" height="44" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="26" y="121" font-size="12" fill="${ink}" ${halo}>bit 0 (low) · XNOR</text>`
  s += `<text x="26" y="138" font-size="13" fill="${ink}" ${halo}>x₀ = A₀B₀ + A₀′B₀′</text>`
  // the verdict lattice: E, G, and the highlighted L witness row
  s += `<rect x="222" y="40" width="240" height="36" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-width="1.3"></rect>`
  s += `<rect x="222" y="96" width="240" height="36" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-width="1.3"></rect>`
  s += `<rect x="222" y="152" width="240" height="36" rx="8" fill="${accent2}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1.6"></rect>`
  // x1 agreement rail: from the top pair into E, and down into the deferred terms of G and L
  s += `<line x1="196" y1="62" x2="222" y2="62" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="62" x2="212" y2="170" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="114" x2="222" y2="114" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="170" x2="222" y2="170" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<circle cx="212" cy="62" r="2.5" fill="${ink}"></circle>`
  s += `<circle cx="212" cy="114" r="2.5" fill="${ink}"></circle>`
  s += `<circle cx="212" cy="170" r="2.5" fill="${ink}"></circle>`
  // x0 route into the equal row (crosses the rail once; no dot there — not a junction)
  s += `<line x1="196" y1="126" x2="204" y2="126" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="204" y1="126" x2="204" y2="72" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="204" y1="72" x2="222" y2="72" stroke="${muted}" stroke-width="1.3"></line>`
  // labels and row texts
  s += `<text x="199" y="55" font-size="12" fill="${ink}" ${halo}>x₁</text>`
  s += `<text x="197" y="140" font-size="12" fill="${ink}" ${halo}>x₀</text>`
  s += `<text x="232" y="57" font-size="13" fill="${ink}" ${halo}>E = x₁ · x₀</text>`
  s += `<text x="232" y="71" font-size="12" fill="${muted}" ${halo}>equal — both cells agree</text>`
  s += `<text x="232" y="113" font-size="13" fill="${ink}" ${halo}>G = A₁B₁′ + x₁ A₀B₀′</text>`
  s += `<text x="232" y="127" font-size="12" fill="${muted}" ${halo}>greater — decide here, else defer</text>`
  s += `<text x="232" y="169" font-size="13" fill="${accent2}" ${halo}>L = A₁′B₁ + x₁ A₀′B₀</text>`
  s += `<text x="232" y="183" font-size="12" fill="${accent2}" ${halo}>witness: A = 10, B = 11 → L</text>`
  s += `<text x="240" y="206" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>exactly one verdict high per row — verified on all 16 rows</text>`
  s += `</svg>`
  return s
}

export const blocks53a: Block[] = [
  { kind: 'heading', text: 'Two judges: one compares, one counts in tens' },
  { kind: 'para', text: 'Two blocks sit at the centre of this lesson. Both answer questions a machine hears every day. Question one is about order. You have two binary numbers, $A$ and $B$. Which is bigger? Is $A > B$? Is $A = B$? Is $A < B$? The circuit that answers is the **magnitude comparator**. In five-year-old words: it is the friend at the seesaw who looks at two children and says which end is down. Question two is about counting the way people count: in tens. You have two decimal digits, each encoded in binary as chapter 1.6 taught. What is their sum? What carry does it make? The circuit that answers is the **decimal adder**, built on the BCD code. Judgement and tens. The comparator decides order. The decimal adder counts in base ten. Between them, they cover a large share of what an arithmetic unit does.' },
  { kind: 'para', text: 'Both jobs are functions — the word this course has used since chapter 2. A magnitude comparator with $n$-bit operands is a Boolean function of $2n$ input variables with three outputs. The minterm notation of section 2.3 could write each output as a $\\Sigma$-list, because a minterm list exists for any function. The trouble is size. The honest truth table behind those lists has $2^{2n}$ rows. That is 256 rows already at four bits, and $2^{16}$ rows at eight. Chapter 4.1 made the truth table the first step of design. Here the table itself is the obstacle. The escape is the one this whole chapter keeps finding. Not a bigger sheet of paper — structure inside the function, an algorithm the silicon can follow. For the comparator, that algorithm is: compare from the most significant end.' },
  { kind: 'para', text: 'The decimal adder faces the same wall, with a sharper edge. Chapter 1.6 supplied the code: each decimal digit rides in its own 4-bit group. The foundations course added multi-digit numbers cell by cell, one decimal place per cell. Mechanize that habit and you must add two BCD digits with a carry-in — a function of nine input bits. The classical route writes the complete truth table before choosing any gate. That route would need $2^9 = 512$ entries. Five hundred rows of hand labour, and the minimization afterwards would be hopeless. This chapter takes the iterative escape instead. Build on the full adder of section 4.2, which already adds three bits correctly. Then patch the code where plain binary disagrees with decimal — a correction rule the middle of this lesson derives and verifies. Structure again: not one giant table, but a small circuit plus a rule.' },
  { kind: 'para', text: 'Why do these two belong in the catalogue chapter at all? Because the catalogue admits exactly one kind of part: a well-defined function with fixed terminals, whose whole behaviour fits on an input-output contract. Think of a vending machine button: press it, get the same snack, every time. Decoders, encoders and multiplexers earned their places that way in 5.1 and 5.2. The comparator and the decimal adder earn theirs the same way. Each has fixed inputs, fixed outputs, and a verdict that depends on nothing but the present inputs — no memory, no choices, no history. That is what lets a factory cast the function into silicon once and sell it forever after. The 7485: a packaged 4-bit magnitude comparator with cascade inputs for chaining. The 82S83: a complete BCD digit-adder cast into a single package. The functions are old — you could have built both by hand at the end of chapter 4. What is new is the casting.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — the catalogue entry ticket', text: 'A block deserves a part number exactly when its behaviour is a function: fixed inputs, fixed outputs, a complete contract. Run the test on anything proposed. Can every input combination be assigned its output, once and for all? Decoders, multiplexers, comparators and adders all pass. A circuit whose output depends on what happened earlier — a counter, a register — fails the test. That failure is precisely the border between this chapter and chapter 6, where sequential logic begins.' },
  { kind: 'para', text: 'Beneath the two blocks runs one design lesson. It is the deepest idea this seat of chapter 5 has to offer. When the honest table explodes, do not abandon the function — find the structure inside it, and let the structure be the circuit. The comparator finds its structure in the order of judgement. Scan the operands from the most significant end. The first cell that disagrees settles the whole question. The decimal adder finds its structure in correction. Add in plain binary first. Then repair the result where the code demands it. Chapter 4 rehearsed both moves at bench scale. The ripple-carry chain of section 4.2 trusted one full adder and passed a single carry bit along. The BCD-to-excess-3 converter of section 4.4 computed first and corrected afterwards. This lesson runs the same moves at industrial scale, with the parts catalogued instead of hand-built.' },
  { kind: 'heading', text: 'The comparator, cell by cell' },
  { kind: 'para', text: 'Strip the comparator down to its smallest living cell: one bit against one bit. Call the inputs $x$ and $y$. The cell pronounces three verdicts on three outputs. $G$ goes high exactly when $x = 1$ and $y = 0$ — the first bit is greater. $L$ goes high exactly when $x = 0$ and $y = 1$ — the first bit is less. $E$ goes high when the two bits agree. Each verdict is a two-variable Boolean function, and section 2.3 already taught the way to write one: read the 1-rows off the table and sum the minterms. That gives $G = xy′$, $L = x′y$, and — spanning the two rows where the bits match — $E = x \\equiv y$, the XNOR of $x$ and $y$. Three small expressions. Everything in this lesson grows from them.' },
  { kind: 'table', caption: 'The 1-bit comparator cell — four rows, exactly one verdict high per row (engine-pinned 4/4). The E column claims the two agreement rows; G and L are single-minterm verdicts.', head: ['x', 'y', 'G ($x > y$)', 'E ($x = y$)', 'L ($x < y$)'], rows: [
    ['0', '0', '0', '1', '0'],
    ['0', '1', '0', '0', '1'],
    ['1', '0', '1', '0', '0'],
    ['1', '1', '0', '1', '0'],
  ] },
  { kind: 'para', text: 'Read the table as chapter 2 would. In the standard minterm numbering of the variables $(x, y)$, the greater verdict occupies exactly one row, so $G = \\Sigma m(2)$. The less verdict is $L = \\Sigma m(1)$. Equality claims the two rows where the bits agree: $E = \\Sigma m(0, 3)$. The striking property is that no row ever shows two 1s. The three outputs partition every input row into exactly one verdict — a three-way echo of the one-hot law the decoder obeyed in 5.1. And note the family tie to section 4.5. $E$ is the XNOR, the agreement detector. The XOR of the same two bits is the disagreement detector. One complementation apart, two census favourites.' },
  { kind: 'terms', items: [
    { term: 'magnitude comparator', def: 'A combinational block that takes two binary operands of the same width and asserts, on separate output lines, which of the three relations $A > B$, $A = B$, $A < B$ holds. In five-year-old words: a tiny judge that only ever says greater, equal, or less.' },
    { term: '1-bit comparator cell', def: 'The smallest comparator: inputs $x$ and $y$, verdicts $G = xy′$, $L = x′y$, $E = x \\equiv y$, with exactly one verdict high on each of the 4 input rows.' },
    { term: 'equality bit', def: 'The XNOR signal $x_i = A_iB_i + A_i′B_i′$, high exactly when the two bits of cell $i$ agree. It is the silence signal: as long as it stays 1, the question is still open for the lower cells.' },
    { term: 'MSB-first comparison', def: 'The comparison algorithm: scan bit positions from the most significant end. The first position where the bits differ settles the verdict. Lower positions matter only while every higher position agrees.' },
  ] },
  { kind: 'heading', text: 'From cell to ladder: the MSB-first method' },
  { kind: 'para', text: 'Now climb from the cell to the ladder — and climb by algorithm, not by table. How do you actually compare two long numbers written side by side? You look at the leftmost digits first. The first place they differ ends the argument. Everything to the right could be anything without changing the verdict. Write that habit down for binary operands and you have the **MSB-first method**: scan the bit positions from the most significant end; the highest position where $A_i$ and $B_i$ differ decides, and if no position differs the numbers are equal. In five-year-old words: it is a spelling bee — the first letter where two names differ wins the game; after that, nobody listens to the rest. Why is the first disagreement trustworthy? Positional weight. Bit $i$ carries weight $2^i$, which outweighs every lower position combined. So once a higher cell has spoken, the lower cells have lost their vote.' },
  { kind: 'para', text: 'The method needs a workhorse signal, and the 1-bit cell already built it: the **equality bit**. For each position $i$, define $x_i = A_iB_i + A_i′B_i′$ — the XNOR of the two cell bits, 1 exactly when they agree. The deciding products $A_iB_i′$ and $A_i′B_i$ say: this cell settles the question. The equality bit says: this cell is silent — the question is still open, look one cell lower. In the ladder logic the equality bits act as gates on the defer path. A decision made at a lower cell is allowed to count only if every higher cell passed silence down the line. One signal, two sentences, and the whole multi-bit construction follows.' },
  { kind: 'para', text: 'Build the two-bit ladder in full, by hand. It is small enough to check and large enough to show the pattern that scales. The operands are $A = A_1A_0$ and $B = B_1B_0$; the equality bits are $x_1$ over the top pair and $x_0$ over the low pair. Equal, greater, less: each verdict becomes a short sum of products. Each product is one clause of the MSB-first algorithm, written as gates. The derivation that follows is the central design exercise of the whole lesson. Watch how every term comes from a sentence of the algorithm, not from a map.' },
  { kind: 'derivation', title: 'The 2-bit comparator ladder, derived from the MSB-first algorithm', statement: 'Two-bit operands $A = A_1A_0$ and $B = B_1B_0$, with equality bits $x_1$ (top pair) and $x_0$ (low pair). Derive the three verdicts $G$ ($A > B$), $E$ ($A = B$) and $L$ ($A < B$).', steps: [
    { label: 'Step 1 — the equality bits', formula: 'x_1 = A_1B_1 + A_1\'B_1\' \\qquad x_0 = A_0B_0 + A_0\'B_0\'', explanation: 'The XNOR identity applied cell by cell: an equality bit is 1 exactly when its two bits agree. Two cells yield two silence signals.' },
    { label: 'Step 2 — equal means every cell agrees', formula: 'E = x_1 x_0', explanation: 'The numbers are equal only if the top pair agrees AND the low pair agrees — a single disagreement anywhere destroys equality. The equal verdict is the conjunction of the two silence signals.' },
    { label: 'Step 3 — greater: decide at the top, else defer', formula: 'G = A_1B_1\' + x_1 A_0 B_0\'', explanation: 'Two disjoint ways to win. Case a: the top cell decides at once, with $A_1 = 1$ and $B_1 = 0$. Case b: the top cell stays silent ($x_1 = 1$) and the low cell decides ($A_0 = 1$, $B_0 = 0$) — the defer path, gated by the top equality bit.' },
    { label: 'Step 4 — less is the mirror image', formula: 'L = A_1\'B_1 + x_1 A_0\' B_0', explanation: 'Exchange every $A$ and $B$ in the greater expression. The structure is unchanged; only the winning bit patterns flip.' },
    { label: 'Step 5 — the exclusivity check', formula: 'G + E + L = 1 \\quad \\text{on every input row}', explanation: 'The deciding products of $G$ and $L$ demand opposite low cells and their top products opposite top cells, while $E$ demands silence everywhere — no two verdicts can fire together, and on every row one must. The engine verified exactly one verdict high on all 16 rows.' },
  ], result: 'The 2-bit ladder: $E = x_1x_0$, $G = A_1B_1′ + x_1A_0B_0′$ and $L = A_1′B_1 + x_1A_0′B_0$ — three short sums of products, one per verdict, with exactly one verdict high on all 16 input rows.' },
  { kind: 'para', text: 'Read the greater expression aloud — it is the algorithm wearing algebra. $A$ is greater if the top cell decides now ($A_1B_1′$), or if the top cell stays silent ($x_1$) and the low cell decides ($A_0B_0′$). Now walk one witness and watch the defer path earn its keep. Let $A = 10_2$ and $B = 11_2$. The top pair $1, 1$ agrees, so $x_1 = 1$ and the top deciding product $A_1B_1′$ is dead. The low pair $0, 1$ kills the low greater product $A_0B_0′$ too. But the mirrored defer product fires — $x_1A_0′B_0 = 1 \\cdot 1 \\cdot 1 = 1$ — so $L$ alone is high. The verdict less is delivered entirely by the pass-down term. The figure below draws exactly this: the two XNOR pairs, the three verdict rows, and the highlighted witness path.' },
  { kind: 'figure', caption: 'The 2-bit comparator ladder. Left: the two XNOR equality-bit pairs — x₁ over the top pair (A₁, B₁) and x₀ over the low pair (A₀, B₀). Right: the verdict lattice — E = x₁·x₀, G = A₁B₁′ + x₁A₀B₀′, L = A₁′B₁ + x₁A₀′B₀ — with the x₁ agreement rail fanning from the top pair down into the deferred terms of G and L. The L row is highlighted for the witness A = 10₂, B = 11₂, where only the deferred less-than term fires.', svg: dld53ComparatorLadderSvg() },
  { kind: 'para', text: 'Pause on the method — it is the part you should carry to the exam. The two-bit comparator has four inputs, so the Karnaugh map of chapter 3 could handle it. Four variables, sixteen cells — and it would return the same three expressions. Crossing one small pond, you can hop the stones; a real river needs a bridge-building rule. But the map did not produce them here, and for good reason: the map does not scale. At three bits the table has six inputs. At four, eight inputs and the 256 rows already mentioned. At eight, $2^{16}$. The ladder was derived instead from the structure of the problem. Specify the three verdicts. Formulate the MSB-first algorithm as cases. Synthesize each case as a product term. Verify the whole. That is the design procedure of section 4.1, with the giant table skipped in favour of the algorithm. The algorithm IS the circuit — and that is why the same derivation repeats verbatim at any width.' },
  { kind: 'para', text: 'Nothing in the derivation mentioned the number two. Add a third cell and the greater verdict gains one more clause. Decide at bit 2. Else agree at bit 2 and decide at bit 1. Else agree at bits 2 and 1 and decide at bit 0. One deferred product per additional bit, each gated by the AND of all higher equality bits. The circuit that results is multilevel, regular and extendable. The same shape repeats at every cell, so the pattern casts into silicon at whatever width a design needs. The next section writes the four-bit identity in full, checks it on three pinned witness pairs, and then meets the package that sells the ladder by part number — the 7485 with its cascade contract.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle — the two comparator questions', text: 'Two forms dominate. First, derive: reproduce the 2-bit ladder from the MSB-first algorithm. Remember that the deferred product $x_1A_0B_0′$ is where the marks live — omitting the equality-bit gate is the classic error, because without it the low cell could outvote a decided top cell. Second, evaluate: given the ladder, walk a witness pair and name the one term that fires. The GATE paper asks both forms year after year. In both, the closing sentence is the same: exactly one of $G$, $E$, $L$ is high on every input row.' },
  { kind: 'list', items: [
    'The 1-bit cell is the alphabet: $G = xy′$, $L = x′y$, $E = x \\equiv y$ — three two-variable functions with exactly one verdict high on each of the 4 rows.',
    'The equality bit is the hinge: $x_i = A_iB_i + A_i′B_i′$ converts "this cell agrees" into a gate signal that hands the decision to the next cell down.',
    'The ladder pattern — decide here, else defer along the equality rail — adds one product term per extra bit, which is exactly why the algorithm can be cast as a circuit of any width.',
  ] },
  { kind: 'para', text: 'The lesson now splits down the two jobs it opened with. The comparator job continues: four bits of ladder, three witnesses, and the cascade contract that lets packaged comparators chain into wider ones. The tens job follows: the decimal adder, its 512-row temptation, and the correction rule that turns two 4-bit binary adders and a detector into a base-ten digit machine. Both parts reappear later in the computer-organization course, where the ALU and its decimal aids are priced in packages — and both, by the end of this lesson, will have earned their catalogue entries the same way the decoder did in 5.1: by being functions whose structure the factory could afford.' },
]

// ==================== seat 53 — part-dld53-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.3 — part B (sections 3-5): the 4-bit comparator identity, the 7485
// and the cascade contract, and the decimal adder's tabulate-or-iterate turn.
// Also defines the two seat-wide builders that part C's prose calls:
//   dld53BcdAdderBlocksSvg() — BCD adder block diagram (top adder → detector
//     C = K + Z₈Z₄ + Z₈Z₂ → bottom adder adding 0110, 7+5 trace annotated)
//   dld53Trace75Svg() — the 7+5 correction trace strip
// CS RUN 25/26 orchestrator-solo pattern. No HTML entities in RichText.
// ---------------------------------------------------------------------------

export function dld53BcdAdderBlocksSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 580 460" role="img" aria-label="BCD adder block diagram: a top 4-bit binary adder feeds its raw sum Z and carry K into a correction detector computing C = K + Z8Z4 + Z8Z2; a bottom adder adds 0110 when C is 1; the annotated 7 plus 5 trace yields digit 0010 with carry 1">`
  s += `<text x="290" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the BCD adder as three blocks</text>`
  // top adder
  s += `<rect x="48" y="64" width="176" height="88" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="136" y="86" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>top 4-bit adder</text>`
  s += `<text x="136" y="104" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>binary addition</text>`
  // inputs A, B, carry-in
  s += `<line x1="16" y1="92" x2="48" y2="92" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="48" cy="92" r="3" fill="${ink}"></circle>`
  s += `<text x="14" y="86" font-size="11" fill="${ink}" ${halo}>A₃A₂A₁A₀</text>`
  s += `<line x1="16" y1="120" x2="48" y2="120" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="48" cy="120" r="3" fill="${ink}"></circle>`
  s += `<text x="14" y="114" font-size="11" fill="${ink}" ${halo}>B₃B₂B₁B₀</text>`
  s += `<line x1="16" y1="140" x2="48" y2="140" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<circle cx="48" cy="140" r="3" fill="${ink}"></circle>`
  s += `<text x="14" y="134" font-size="11" fill="${muted}" ${halo}>carry in</text>`
  // Z bus to detector; K to detector
  s += `<line x1="224" y1="92" x2="300" y2="92" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<polygon points="300,92 293,88.5 293,95.5" fill="${accent}"></polygon>`
  s += `<text x="230" y="86" font-size="11.5" fill="${ink}" ${halo}>Z₈Z₄Z₂Z₁</text>`
  s += `<path d="M224 132 L262 132 L262 118 L300 118" fill="none" stroke="${accent}" stroke-width="1.6"></path>`
  s += `<polygon points="300,118 293,114.5 293,121.5" fill="${accent}"></polygon>`
  s += `<text x="248" y="126" font-size="12" fill="${ink}" ${halo}>K</text>`
  // detector
  s += `<rect x="300" y="64" width="216" height="72" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="408" y="88" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>correction detector</text>`
  s += `<text x="408" y="112" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>C = K + Z₈Z₄ + Z₈Z₂</text>`
  // C out: branch to next digit stage + branch down to bottom adder
  s += `<line x1="408" y1="136" x2="408" y2="168" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<circle cx="408" cy="168" r="3.2" fill="${accent2}"></circle>`
  s += `<line x1="408" y1="168" x2="548" y2="168" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="548,168 541,164.5 541,171.5" fill="${accent2}"></polygon>`
  s += `<text x="478" y="160" text-anchor="middle" font-size="11.5" fill="${accent2}" ${halo}>C → next digit stage</text>`
  s += `<path d="M408 168 L408 280 L224 280" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<polygon points="224,280 231,276.5 231,283.5" fill="${accent2}"></polygon>`
  s += `<text x="416" y="190" font-size="12" fill="${accent2}" ${halo}>C</text>`
  s += `<text x="316" y="272" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>0 C C 0</text>`
  // Z down to bottom adder
  s += `<line x1="136" y1="152" x2="136" y2="240" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<polygon points="136,240 132.5,233 139.5,233" fill="${accent}"></polygon>`
  s += `<text x="144" y="196" font-size="11.5" fill="${ink}" ${halo}>Z₈Z₄Z₂Z₁</text>`
  s += `<text x="144" y="212" font-size="11" fill="${muted}" ${halo}>raw sum</text>`
  // bottom adder
  s += `<rect x="48" y="240" width="176" height="96" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="136" y="262" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>bottom adder</text>`
  s += `<text x="136" y="282" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>adds 0110 when C = 1</text>`
  s += `<text x="136" y="300" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>own carry-out ignored</text>`
  // S output
  s += `<line x1="136" y1="336" x2="136" y2="368" stroke="${success}" stroke-width="1.6"></line>`
  s += `<polygon points="136,368 132.5,361 139.5,361" fill="${success}"></polygon>`
  s += `<text x="146" y="362" font-size="12" fill="${success}" ${halo}>S = BCD digit</text>`
  // trace strip
  s += `<rect x="48" y="392" width="484" height="56" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="64" y="412" font-size="12" fill="${ink}" ${halo}>trace 7 + 5: A = 0111, B = 0101 → Z = 1100 (raw), K = 1</text>`
  s += `<text x="64" y="432" font-size="11.5" fill="${accent2}" ${halo}>C = 1 → 1100 + 0110 = 1 0010 → digit 0010, carry 1</text>`
  s += `</svg>`
  return s
}

export function dld53Trace75Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 680 184" role="img" aria-label="Stage by stage correction trace for 7 plus 5: inputs 0111 and 0101 give raw sum 1100 with carry 1, the detector fires C = 1, 1100 plus 0110 gives 1 0010, so the digit is 0010 with carry 1">`
  s += `<text x="340" y="28" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the 7 + 5 correction trace, stage by stage</text>`
  // five cards, left to right
  const cards = [16, 148, 280, 412, 544]
  const strokes = [accent, accent, accent2, warn, success]
  const fills = [0.10, 0.10, 0.12, 0.10, 0.12]
  for (let i = 0; i < 5; i++) {
    s += `<rect x="${cards[i]}" y="52" width="120" height="104" rx="8" fill="${strokes[i]}" fill-opacity="${fills[i]}" stroke="${strokes[i]}" stroke-width="1.4"></rect>`
  }
  // arrows in the gaps
  const gaps = [142, 274, 406, 538]
  for (const gx of gaps) {
    s += `<polygon points="${gx + 5},104 ${gx - 5},99.5 ${gx - 5},108.5" fill="${muted}"></polygon>`
  }
  // card 1: inputs
  s += `<text x="76" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>inputs</text>`
  s += `<text x="76" y="96" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>A = 0111</text>`
  s += `<text x="76" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>B = 0101</text>`
  s += `<text x="76" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>carry in = 0</text>`
  // card 2: top adder
  s += `<text x="208" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>top adder</text>`
  s += `<text x="208" y="96" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>Z = 1100</text>`
  s += `<text x="208" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>carry K = 1</text>`
  s += `<text x="208" y="136" text-anchor="middle" font-size="11.5" fill="${warn}" ${halo}>12: invalid digit</text>`
  // card 3: detector
  s += `<text x="340" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>detector</text>`
  s += `<text x="340" y="96" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>C = 1</text>`
  s += `<text x="340" y="116" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>K + Z₈Z₄ + Z₈Z₂</text>`
  s += `<text x="340" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>fires the patch</text>`
  // card 4: correction
  s += `<text x="472" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>correction</text>`
  s += `<text x="472" y="96" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>1100 + 0110</text>`
  s += `<text x="472" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>= 1 0010</text>`
  s += `<text x="472" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>own carry ignored</text>`
  // card 5: verdict
  s += `<text x="604" y="74" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>verdict</text>`
  s += `<text x="604" y="96" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>S = 0010</text>`
  s += `<text x="604" y="116" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>digit 2, carry 1</text>`
  s += `<text x="604" y="136" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>valid BCD digit</text>`
  s += `</svg>`
  return s
}

export const blocks53b: Block[] = [
  { kind: 'heading', text: 'The 4-bit comparator identity: the algorithm is the circuit' },
  { kind: 'para', text: 'Two bits were enough to exhibit the pattern. Four bits are enough to trust it. Recall the cell machinery of the previous section. At each position $i$, the equality bit $x_i = A_iB_i + A_i\'B_i\'$ certifies that the operands tie there. The pair $A_iB_i\'$ and $A_i\'B_i$ certifies a local win for $A$ or for $B$. The 2-bit ladder stitched two positions into verdicts, and nothing in the stitching cared that there were only two positions — so let there be four. The greater-than verdict becomes a four-rung lattice: a win at one position, gated by the ties of every more significant position. Before displaying that lattice formally, verify it on the three pinned witnesses — one per verdict.' },
  { kind: 'example', title: 'Illustration 1. The 4-bit identity verified on the three witnesses', steps: [
    'Take the first witness, $A = 1011$ against $B = 0111$: the top pair already differs — $A_3 = 1$, $B_3 = 0$ — so the first rung of the greater-than lattice, $A_3B_3\' = 1 \\cdot 1 = 1$, fires outright.',
    'So, $A \\gt B$ is decided at the very top: $G = 1$, every deeper rung is idle because the failed tie $x_3 = 0$ zeroes their common prefix, the mirror lattice is equally dead, and $E = x_3x_2x_1x_0 = 0$.',
    'Now take the second witness, $A = 0101$ against $B = 0110$: the top two pairs tie, $x_3 = 1$ and $x_2 = 1$, and the third pair decides for $B$, since $A_1 = 0$ while $B_1 = 1$.',
    'Check the mirror lattice rung by rung: its first two rungs have zero local wins, and its third rung is $x_3x_2A_1\'B_1 = 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$, so $L = 1$ — five loses to six — while $G$ and $E$ both sit at 0.',
    'Hence the three witnesses exercise all three verdicts, one apiece: the top rung gives $G$ on eleven versus seven, a middle rung gives $L$ on five versus six, and the third witness, $A = 1001$ against $B = 1001$, ties everywhere and fires $E = x_3x_2x_1x_0 = 1$ alone — exactly one high output per pair, as the 256-pair census demands.',
  ], answer: '11 v 7 → G = 1 from the top rung; 5 v 6 → L = 1 from the third rung; 9 v 9 → E = 1 from the all-ties product — one verdict each.' },
  { kind: 'equation', latex: '(A \\gt B) = A_3B_3\' + x_3 A_2 B_2\' + x_3 x_2 A_1 B_1\' + x_3 x_2 x_1 A_0 B_0\'', note: 'Each rung is a local win at one position, gated by the ties of every more significant position.' },
  { kind: 'equation', latex: '(A \\lt B) = A_3\'B_3 + x_3 A_2\' B_2 + x_3 x_2 A_1\' B_1 + x_3 x_2 x_1 A_0\' B_0', note: 'The mirror of the greater-than lattice: every local win flipped, every tie certificate shared.' },
  { kind: 'para', text: 'Displayed formally, the lattice needs no further proof — each rung is one cell\'s local win wearing the ties of everything above it. But its census deserves the sentence the engine pinned: across all 256 input pairs, exactly one of the three outputs is high. The scan argument shows why. Take the highest position where the operands differ. Every rung above it carries a zero local win. The winning side\'s rung at that position carries a full tie prefix and fires. Every rung below it — together with the equality product — is strangled by the failed tie bit $x_i$. If no position differs, all local wins are zero, all four ties hold, and $(A = B) = x_3x_2x_1x_0$ fires alone. Three rung groups decide, one product confirms, and the three outputs partition the whole input space without consulting each other.' },
  { kind: 'para', text: 'Extendability is the quiet payoff of this shape. To compare five bits, add one more rung at the top of each lattice and prefix the new tie bit $x_4$ to every existing rung. Nothing else moves. A new, more significant position can only ever speak first, and every older verdict must now wait for its permission. The structure is regular because the algorithm is regular. And the algorithm is regular because comparing by positional weight — chapter 1.3\'s way of reading place value — is itself a uniform scan from the top. Multilevel, regular, extendable. When a circuit and its algorithm share one skeleton, growth is repetition rather than redesign — and that observation is about to become a purchase order.' },
  { kind: 'para', text: 'The silicon reading of the lattice is just as instructive as the algebra. Each equality bit $x_i$ is computed once — one XNOR per position — and then shared by all three verdicts. It gates up to three greater-than rungs, three mirror rungs and the equality product. A flat sum-of-products reading would instead recompute each tie chain inside every product term; the fourth rung alone would cost a six-input product. Chapter 4.4\'s multilevel transformations were exactly about this move — factor what repeats, share what factors. Here the factoring is not an optimisation trick but the natural statement of the algorithm. The ladder is what the identity looks like when you let common subexpressions be wires.' },
  { kind: 'callout', tone: 'insight', title: 'The algorithm IS the circuit', text: 'A human comparing two numbers does exactly what the lattice does. Look at the most significant pair first. Let the first difference decide. Call the numbers equal only after every position has tied. The circuit is not a computation of that procedure — it IS the procedure, each rung one step of the scan. This is the chapter\'s deepest design lesson so far, and it generalises. The next section sells the same scan as a catalogue part whose extra inputs let one scan defer to another. When algorithm and circuit share a skeleton, the design is finished the moment it is understood.' },
  { kind: 'heading', text: 'The 7485 and the cascade contract' },
  { kind: 'para', text: 'Everything so far was our own derivation. The industry\'s move was to cast that derivation in silicon and sell it by part number. The 7485 is a 4-bit magnitude comparator — the ladder of this section and the last, packaged — with three extra inputs for cascading. Alongside the eight data lines and the three verdict outputs sit three more inputs: incoming less-than, equal and greater-than lines. The catalogue fact is easy to state. In five-year-old words: the part number is the factory vouching for the whole ladder, boxed. The real question is what those three lines are for — and answering that is our job, not the datasheet\'s. The answer, it turns out, is the 4-bit identity wearing one more level of exactly the same idea.' },
  { kind: 'para', text: 'Suppose two 8-bit numbers must be compared. Split each operand into a high nibble and a low nibble. In five-year-old words: the high nibble is the big brother, the low nibble the little brother — big brother decides first, and little brother only speaks when big brother shrugs. The high nibble\'s ladder issues three verdicts about the top four positions. But a verdict about the whole number needs the low half too — and the low half can never bully the high half, because more significant bits dominate. So the high stage may overrule only when its own four positions decide. When its own nibble ties completely, it must defer, and the vehicle of that deferral is the incoming equal line. The incoming verdicts therefore join the decision at the least-significant end of the high stage\'s lattice, behind the all-ties gate — the same gate position the $x_i$ occupy inside the 4-bit identity.' },
  { kind: 'derivation', title: 'The cascade contract, derived from the ladder', statement: 'Let $G_h$, $L_h$, $E_h$ be the high stage\'s own verdicts on its four positions, let $x_h = x_3x_2x_1x_0$ be its all-ties certificate, and let $G_{in}$, $E_{in}$, $L_{in}$ be the verdicts arriving from the lower stage.', steps: [
    { label: 'Tie means defer', formula: 'x_h = 1 \\Rightarrow \\text{defer to the lower stage}', explanation: 'When all four high positions tie, no local win fires inside the high stage; the whole pair must be settled by whatever the lower stage reports.' },
    { label: 'Decide means overrule', formula: 'G_h + L_h + E_h = 1', explanation: 'Exactly one high-stage verdict is high — the same 256-pair census the 4-bit ladder always satisfies — and when it is $G_h$ or $L_h$, the lower nibble cannot contradict it.' },
    { label: 'Stitch the three lines', formula: 'G = G_h + x_h G_{in}, \\qquad L = L_h + x_h L_{in}, \\qquad E = x_h E_{in}', explanation: 'Each incoming verdict may promote its output only through the all-ties gate $x_h$ — precisely the role each $x_i$ played inside the 4-bit identity.' },
  ], result: 'A wider comparator is a chain of 4-bit verdicts: each stage defers through its own equality certificate exactly as each bit defers through its $x_i$.' },
  { kind: 'para', text: 'The contract needs one more sentence at its foot. What does the lowest stage believe about the bits below it? There are no bits below it. So the honest incoming report is that they tie — its equal line is held high and its two inequality lines are held low, a termination that can never fire. With that convention fixed, expansion is pure wiring. Feed each stage\'s three verdict outputs into the next stage\'s three cascade inputs, least significant stage first. The engine checked the composition on sampled 8-bit pairs — the high stage\'s equal-in driven by the low stage\'s equal-out. The chain read faithfully everywhere it sampled: the contract does the work the wiring suggests.' },
  { kind: 'table', caption: 'The cascade contract at a glance — every incoming verdict enters only behind the all-ties gate, so a decisive high nibble always overrules.', head: ['Cascade input', 'Carries', 'How it joins the decision'], rows: [
    ['greater-than in', 'the lower stage reports that $A$ won below', 'OR-ed into $G$ behind the gate $x_h$'],
    ['equal in', 'the lower stage reports a tie below', 'becomes $E$ outright, gated by $x_h$'],
    ['less-than in', 'the lower stage reports that $B$ won below', 'OR-ed into $L$ behind the gate $x_h$'],
  ] },
  { kind: 'para', text: 'A standalone part obeys the same contract. A 7485 used alone — four bits, no neighbours — still owns its three cascade inputs, and they still join its decision at the least-significant end. The termination convention is not optional wiring etiquette but the part\'s neutral setting: the honest report that nothing exists below. Read the three verdict outputs the same way. They are the stage\'s report upward, waiting for a higher stage either to overrule them or to defer to them. Once the part is seen as one rung of a larger lattice, its pin-out stops being datasheet furniture and becomes the interface of the algorithm.' },
  { kind: 'terms', items: [
    { term: 'all-ties certificate', def: 'The AND of the equality bits over a span — $x_3x_2x_1x_0$ for a 4-bit stage. It is the only door through which lower-stage information may enter: true means the span decided nothing and must defer.' },
    { term: 'cascade contract', def: 'The chaining rule for comparator stages: each stage\'s three verdict outputs feed the next stage\'s three cascade inputs, and the receiving stage lets them act only behind its all-ties certificate.' },
    { term: 'termination convention', def: 'The lowest stage of a chain has no lower neighbour, so its equal input is held high and its two inequality inputs low — the neutral report that cannot fire.' },
    { term: '4-bit slice', def: 'The catalogued width of the comparator ladder: one 7485-class part compares four positions and exposes the cascade lines by which slices grow.' },
  ] },
  { kind: 'para', text: 'Stitch the pinned witnesses together and the contract comes alive. Compare $A = 1011\\,0101$ against $B = 0111\\,0101$. The high nibbles are eleven and seven, so the high stage fires its top greater-than rung and the low nibbles never matter — overrule. Compare instead $A = 1001\\,0101$ against $B = 1001\\,0110$. The high nibbles are both nine, the all-ties certificate $x_h$ equals 1, and the low stage\'s five-versus-six verdict climbs through the gate to settle the whole comparison — defer. The structure is self-similar at every scale. Bits defer through $x_i$. Nibbles defer through $x_h$. A wider machine would let bytes defer through the same pattern one level up. The price of the chain is delay: a low-stage verdict must climb every stage to matter — the ripple discipline chapter 4.2 met in the carry chain. What the catalogue does about that is a story for later in this chapter.' },
  { kind: 'heading', text: 'The decimal adder: tabulate or iterate' },
  { kind: 'para', text: 'Chapter 1.6 left the machine holding its numbers in BCD — one 4-bit cell per decimal digit. A decimal machine must therefore add in decimal: given two digit cells and an incoming carry, emit one digit cell and one outgoing carry. The binary adder of chapter 4 answers a different question. It adds 4-bit patterns modulo 16 and is entirely content to emit the patterns 1010 through 1111 — the six cells BCD declared invalid and chapter 3.4 exploited as don\'t-cares. Those patterns are not decimal digits. A decimal machine cannot print them. So decimal arithmetic needs its own block: the same job description as the binary adder, a different alphabet to answer in. And because numbers are strings of such cells, the block must also chain. Each stage\'s carry-out becomes the next stage\'s incoming carry — the digit-serial ripple that chapter 4.2 taught at bit level, replayed at digit level.' },
  { kind: 'para', text: 'Apply chapter 4.1\'s six-step procedure naively and the very first step — write the truth table — collapses under its own weight. Count the inputs. Two BCD digits are eight bits, and the incoming carry makes nine. Count the outputs. The corrected digit is four bits, and the outgoing carry makes five. The classical truth table therefore needs $2^9 = 512$ rows with five output columns each. No human minimises such a table, on maps that were never drawn for nine variables. The 512-row census is worth printing once — precisely to see what the industrial method is escaping from.' },
  { kind: 'table', caption: 'The decimal adder\'s interface census — the arithmetic behind the 512-row classical table.', head: ['Side', 'Signals', 'Count'], rows: [
    ['input: first digit', '$A_3A_2A_1A_0$', '4'],
    ['input: second digit', '$B_3B_2B_1B_0$', '4'],
    ['input: incoming carry', 'one bit', '1'],
    ['output: sum digit', '$S_3S_2S_1S_0$', '4'],
    ['output: carry out', 'one bit', '1'],
    ['truth-table rows', '$2^9$', '512'],
  ] },
  { kind: 'para', text: 'The escape is iterative, and it reuses everything the course has already proved. Do not tabulate — compose. Let the top block be chapter 4.2\'s 4-bit ripple adder, doing honest binary arithmetic on the two digit cells plus the incoming carry. The raw answer is five bits wide, because $9 + 9 + 1 = 19$ outruns four positions. Call the carry-out $K$ and the four sum bits $Z_8Z_4Z_2Z_1$, weighted by position. When the raw result lands from 0 to 9, the digit is already correct and no carry is due. When it reaches 10 or beyond, it has left the decimal alphabet — and the repair is additive rather than logical. Add 0110, which is six, to push the answer back onto the digit grid and raise the decimal carry. So the block shape writes itself. In five-year-old words: the top adder guesses in binary; the little detector spots the answers that fell off the ten-grid; the bottom adder nudges them back on. A top adder. Then a small detector watching $K$ and the raw sum bits. Then a bottom adder adding either 0000 or 0110 at the detector\'s command — and the bottom adder\'s own carry-out is ignored, because the carry decision was made upstream. Three cheap blocks stand where 512 rows would have stood.' },
  { kind: 'para', text: 'Why six, and why additive? The two alphabets are the clue. A 4-bit cell counts to sixteen. A decimal digit stops at nine. The gap between the codes is exactly the six forbidden cells. A raw sum that lands in or past them sits six too high for the decimal grid — adding six is the rescale that brings it home. Patching by addition also preserves the block discipline. The patch is itself an adder, the most proven primitive in chapter 4\'s catalogue — the decimal adder is assembled from adders, an artefact built out of its own atoms. Chapter 4.1\'s six-step procedure still governs; what changed is the unit of construction. The steps no longer minimise gates against a table. They compose blocks whose correctness was established once and for all, then verify the composition on the composition\'s own inputs.' },
  { kind: 'callout', tone: 'insight', title: 'Tabulate or iterate — the method lesson of the chapter', text: 'The 512-row table is the classical method\'s honest answer, and it is a dead end. Nine variables will never fit a human-drawn map, and a machine-walked table teaches nothing reusable. The industrial method asks a different question — which proven blocks already compute pieces of this function? — and wires them together with the smallest possible glue. That question scales; tables do not. It is the same move this chapter made with the decoder, the multiplexer and the comparator ladder. The next section finishes the job here: the detector is pinned, the traces are pinned, and the whole decimal adder comes down to three blocks and one algebraic sentence.' },
]

// ==================== seat 53 — part-dld53-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 5.3 — part C (sections 6-7 + quiz + exercises): the BCD adder closes
// the judgement half of the seat; quiz key V-DLD53 = [2, 0, 4, 1, 3].
// CS RUN 27 orchestrator-solo (gateway-death precedent, two failed waves).
// ---------------------------------------------------------------------------

export function dld53TwoBitPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 260" role="img" aria-label="A four by four verdict panel for the 2-bit comparator: rows are A from 00 to 11, columns are B from 00 to 11, each cell spells G, E or L for greater, equal or less, and exactly one verdict per row pair">`
  s += `<text x="235" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>2-bit comparator verdicts — 16/16 rows</text>`
  const labels = ['00', '01', '10', '11']
  // column headers (B values)
  for (let c = 0; c < 4; c++) {
    const x = 150 + c * 78
    s += `<text x="${x + 28}" y="52" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>B=${labels[c]}</text>`
  }
  s += `<text x="60" y="52" font-size="12" fill="${muted}" ${halo}>A ↓ · B →</text>`
  const verdict = (a: number, b: number): { t: string; col: string } => {
    if (a > b) return { t: 'G', col: success }
    if (a < b) return { t: 'L', col: accent2 }
    return { t: 'E', col: accent }
  }
  for (let r = 0; r < 4; r++) {
    const y = 62 + r * 46
    s += `<text x="112" y="${y + 26}" text-anchor="end" font-size="12" fill="${muted}" ${halo}>A=${labels[r]}</text>`
    for (let c = 0; c < 4; c++) {
      const x = 150 + c * 78
      const v = verdict(r, c)
      s += `<rect x="${x}" y="${y}" width="56" height="38" rx="6" fill="${v.col}" fill-opacity="0.12" stroke="${v.col}" stroke-width="1.3"></rect>`
      s += `<text x="${x + 28}" y="${y + 24}" text-anchor="middle" font-size="13" fill="${v.col}" ${halo}>${v.t}</text>`
    }
  }
  s += `<text x="235" y="248" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>G green · E blue · L violet — one verdict per cell, no ties outside E</text>`
  s += `</svg>`
  return s
}

export function dld53Trace4735Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 220" role="img" aria-label="Two stage strip for 47 plus 35: stage one adds 7 plus 5 producing binary 1100, the detector fires, adding 0110 gives digit 2 carry 1; stage two adds 4 plus 3 plus 1 giving digit 8; the result reads 82">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>47 + 35 — the digit-serial ripple, two stages</text>`
  // stage 1
  s += `<rect x="24" y="44" width="240" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="144" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 1: ones digits</text>`
  s += `<text x="144" y="90" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>7 + 5 → 1100₂ = 12</text>`
  s += `<text x="144" y="114" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>C = 1 (s ≥ 10) → +0110</text>`
  s += `<text x="144" y="140" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>digit 0010 (2), carry 1</text>`
  // arrow
  s += `<line x1="270" y1="104" x2="296" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<polygon points="296,104 288,100 288,108" fill="${muted}"></polygon>`
  // stage 2
  s += `<rect x="302" y="44" width="234" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="419" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 2: tens digits</text>`
  s += `<text x="419" y="90" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4 + 3 + 1 → 1000₂ = 8</text>`
  s += `<text x="419" y="114" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>C = 0 — no correction</text>`
  s += `<text x="419" y="140" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>digit 1000 (8), carry 0</text>`
  s += `<text x="280" y="196" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: tens 8, ones 2 → 82</text>`
  s += `</svg>`
  return s
}

export function dld53Trace5978Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 236" role="img" aria-label="Three stage strip for 59 plus 78: stage one 9 plus 8 gives carry 1 digit 7, stage two 5 plus 7 plus 1 gives carry 1 digit 3, and the final carry is a new hundreds digit, result 137">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>59 + 78 — the double carry</text>`
  const stages = [
    { x: 20, t: 'stage 1: ones', l1: '9 + 8 → 10001₂ = 17', l2: 'C = 1 → +0110', l3: 'digit 0111 (7), carry 1' },
    { x: 196, t: 'stage 2: tens', l1: '5 + 7 + 1 → 1101₂ = 13', l2: 'C = 1 → +0110', l3: 'digit 0011 (3), carry 1' },
    { x: 372, t: 'the final carry', l1: 'carry 1 leaves stage 2', l2: 'no stage 3 exists,', l3: 'so it IS the hundreds digit' },
  ]
  for (const st of stages) {
    s += `<rect x="${st.x}" y="44" width="168" height="120" rx="8" fill="${st.x > 300 ? accent2 : accent}" fill-opacity="0.08" stroke="${st.x > 300 ? accent2 : accent}" stroke-width="1.5"></rect>`
    s += `<text x="${st.x + 84}" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.t}</text>`
    s += `<text x="${st.x + 84}" y="90" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.l1}</text>`
    s += `<text x="${st.x + 84}" y="114" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>${st.l2}</text>`
    s += `<text x="${st.x + 84}" y="140" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.l3}</text>`
  }
  s += `<line x1="188" y1="104" x2="196" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<line x1="364" y1="104" x2="372" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<text x="280" y="212" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: hundreds 1, tens 3, ones 7 → 137</text>`
  s += `</svg>`
  return s
}

export const blocks53c: Block[] = [
  { kind: 'heading', text: 'The BCD adder: correct the code, not the table' },
  { kind: 'para', text: 'Section 5 ended with the escape from the 512-entry table: build on full adders and patch the **code**. Now we cash that plan out in full. The inputs are two BCD digits $A_3A_2A_1A_0$ and $B_3B_2B_1B_0$ plus an incoming carry $K$ — nine input lines, exactly the count that made the classical table absurd. The binary sum $s$ of two BCD digits and a carry lies in the range $0..19$. So four sum bits $Z_8Z_4Z_2Z_1$ plus the top adder\'s carry-out $K$ after the first addition cover every case. When $s \\le 9$, the binary pattern is already a legal BCD digit and nothing needs to happen. When $s \\ge 10$, the pattern has left the decimal alphabet and must be pulled back by adding six.' },
  { kind: 'derivation', title: 'The correction detector C = K + Z₈Z₄ + Z₈Z₂ equals s ≥ 10 on all 200 rows', statement: 'Nine input lines give $2^9 = 512$ combinations, but only the 200 rows where both digits are valid BCD (ten choices each) and $K \\in \\{0,1\\}$ can ever occur: $10 \\times 10 \\times 2 = 200$. The engine enumerated all 200 and compared the detector against $s \\ge 10$ — agreement on ALL 200 rows.', steps: [
    { label: 'Rows with s ≥ 10', explanation: 'The binary sum leaves the decimal alphabet exactly at ten: $10_{10} = 1010_2$ is the smallest invalid pattern.' },
    { label: 'Spot the 1010 and 1011 rows', formula: 'C \\text{ gets } Z_8 Z_4', explanation: 'Both $1010$ and $1011$ carry $Z_8 = 1$, $Z_4 = 1$ — the $Z_8Z_4$ term catches them.' },
    { label: 'Spot the 1100 and 1111 rows', formula: 'C \\text{ gets } Z_8 Z_2', explanation: 'Every pattern from $1100$ to $1111$ carries $Z_8 = 1$, $Z_2 = 1$ — the $Z_8Z_2$ term sweeps the whole upper band.' },
    { label: 'Spot the carry-out rows', formula: 'C \\text{ gets } K', explanation: 'When the top adder itself carries ($K = 1$), $s \\ge 16 \\ge 10$ — the $K$ line catches $16..19$ without reading any sum bit.' },
    { label: 'Check the low band', explanation: 'For $s \\le 9$ no term fires: either $Z_8 = 0$ (patterns $0000..1001$ with $Z_8$ only on $8, 9$ — where $Z_4 = Z_2 = 0$), or the pattern stays inside BCD. The engine verified all 200 rows agree.' },
  ], result: 'C = K + Z₈Z₄ + Z₈Z₂ — one OR of three products, exact on all 200 rows' },
  { kind: 'figure', caption: 'The BCD adder as three blocks: the top 4-bit adder forms the binary sum; the detector C = K + Z₈Z₄ + Z₈Z₂ fires exactly on s ≥ 10; the bottom adder adds 0110 when corrected. The 7+5 trace is annotated on the carry line, and the bottom adder\'s own carry-out is marked as ignored.', svg: dld53BcdAdderBlocksSvg() },
  { kind: 'para', text: 'The **three-block structure** deserves a slow read. The top adder is chapter 4\'s ripple chain reused wholesale — its sum $Z_8Z_4Z_2Z_1$ and carry $K$ are honest binary. The detector is two AND gates and a three-input OR. The bottom adder adds either $0000$ or $0110$ depending on $C$. And here is the honest subtlety: the bottom adder produces a carry-out of its own, and the design **ignores it**. That is not sloppiness. The correction can push the digit past fifteen — for instance $1100 + 0110 = 1\\;0010$. In every such case the carry that escapes the bottom adder is exactly the decimal carry into the next digit position, which the detector already announced through $C$. The two carries are the same fact read twice. The design keeps the $C$ copy and discards the redundant one.' },
  { kind: 'example', title: 'Illustration 2. The 47 + 35 digit-serial walkthrough', steps: [
    'Take the ones stage first: the digits are 7 and 5, incoming carry 0, so the top adder forms $7 + 5 = 1100_2 = 12$.',
    'So, the detector reads $Z_8 = 1$ and $Z_4 = 1$ — correction fires, $C = 1$.',
    'Now the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$ — the ignored carry-out is 1, the corrected digit is $0010$, that is decimal 2.',
    'Check the arithmetic by hand: $7 + 5 = 12 = $ digit 2 with carry 1 — matches $s \\operatorname{div} 10 = 1$, $s \\bmod 10 = 2$.',
    'Take the tens stage: digits 4 and 3, incoming carry 1 — the top adder forms $4 + 3 + 1 = 1000_2 = 8$.',
    'So, the detector stays silent ($C = 0$), the bottom adder passes the digit through, and the outgoing carry is 0.',
    'Hence the digit-serial verdict: tens 8, ones 2 — the two-stage machine has computed $47 + 35 = 82$, stage by stage, with the correction rule doing all the decimal work.',
  ] },
  { kind: 'figure', caption: 'The 7+5 correction trace as a strip: 0111 + 0101 → 1100, the detector fires on Z₈Z₄, the bottom adder adds 0110 → 1 0010, giving digit 0010 (2) and carry 1.', svg: dld53Trace75Svg() },
  { kind: 'para', text: 'One more single-digit trace seals the pattern. Add $9 + 8$. The top adder forms $10001_2$ — sum bits $0001$, carry $K = 1$. The $K$ term alone fires the detector. The bottom adder adds six to $0001$, giving $0111$. The verdict is digit 7, carry 1 — indeed $9 + 8 = 17$. Notice how the two detector terms split the work. $Z_8Z_4$ and $Z_8Z_2$ catch the ten-to-fifteen band by reading the sum bits. $K$ catches sixteen to nineteen without reading anything. The engine verified the whole rule on all 200 valid rows.' },
  { kind: 'para', text: 'Wired digit by digit, the blocks become a **digit-serial ripple**. Stage $i$\'s correction carry walks into stage $i{+}1$\'s top adder, exactly like the bit-level ripple of chapter 4 walked between full adders. Two traces pin the behaviour. $47 + 35$: stage 1 gives digit 2 carry 1; stage 2 takes $4 + 3 + 1 = 8$ carry 0 — the result is **82**. $59 + 78$: stage 1 gives digit 7 carry 1; stage 2 takes $5 + 7 + 1 = 13$, corrects to digit 3 carry 1. That final carry has no stage 3 to land in, so it becomes the hundreds digit outright — the result is **137**. The catalogue even sells this whole chain as one part. 82S83 is a one-package BCD adder with the look-ahead already inside, so a three-digit machine is three packages, not nine.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — the correction rule is the whole question', text: 'The Digital Logic paper asks the BCD adder in exactly two shapes. State the correction rule ($C = K + Z_8Z_4 + Z_8Z_2$, fire exactly when $s \\ge 10$). Run a digit-serial trace ($47 + 35 = 82$, $59 + 78 = 137$). Both are one-step applications of the pinned rule — but the why matters for the distractors. The correction adds **6**, not 10, because the binary alphabet counts 16 while the decimal alphabet counts 10, and the six skipped patterns $1010..1111$ are precisely the gap. Practise the two traces until the stage table is reflex.' },
  { kind: 'heading', text: 'Closing the middle: from judging data to remembering it' },
  { kind: 'para', text: 'The seat\'s two halves rhyme. The comparator judges magnitude by an MSB-first algorithm cast into gates. The decimal adder counts in tens by an add-then-correct algorithm cast into three blocks. Neither needed a truth-table pilgrimage. The 512-entry and 512-entry-class censuses were defeated the same way chapter 4 defeated its explosions: reuse a known cell, add one honest patch, and let the engine count the rows. Both circuits now exist as catalogue parts — 7485 for the comparison, 82S83 for the decimal addition. And that is the chapter\'s deeper sentence: **every well-defined function the factory can cast, it will**.' },
  { kind: 'para', text: 'Next seat the catalogue goes one level lower in effort and one level higher in ambition. The decoder + OR pattern of 5.1, the select bank of 5.2 and the correction fabric of this seat all still *wire* gates by hand. The ROM and the PLA stop wiring altogether. The truth table itself becomes the part, and logic turns into memory. The judging is done; what remains is to purchase the answers.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In the 1-bit comparator cell with inputs $x = 0$, $y = 1$, which output fires?', options: ['$G = x \\cdot y′$ — greater', '$E = x \\equiv y$ — equal', '$L = x′ \\cdot y$ — less', 'all three outputs fire', 'none of the outputs fire'], answer: 2, explain: 'With $x = 0$ and $y = 1$: $L = x′y = 1 \\cdot 1 = 1$ — the cell says A-side is less, which is option index 2. $G = xy′ = 0 \\cdot 0 = 0$ (distractor 1 fails), $E = x \\equiv y = 0$ since the bits differ (distractor 2 fails), and the cell\'s defining property is that EXACTLY ONE output is high per row — so "all three" and "none" both contradict the pinned 4/4 census (distractors 4 and 5 fail).' },
    { q: 'Which expression is the 2-bit comparator ladder\'s L (A < B) output?', options: ['$L = A_1′B_1 + x_1A_0′B_0$', '$L = x_1 x_0$', '$L = A_1B_1′ + x_1A_0B_0′$', '$L = x_1 + x_0$', '$L = A_0′B_0$ alone'], answer: 0, explain: 'The pinned ladder reads $L = A_1′B_1 + x_1A_0′B_0$ — the high-bit loss decided now, or a tie upstairs ($x_1$) with a low-bit loss — which is option index 0. Option 2 is the E output ($E = x_1x_0$), option 3 is the G output with its roles swapped, option 4 is an OR of tie-bits that no derivation produces, and option 5 drops the defer structure — losing at bit 0 only matters when bit 1 tied, which the bare term ignores.' },
    { q: 'In the 4-bit comparator identity (engine-verified on all 256 pairs), the equality output (A = B) is:', options: ['$A_3B_3′ + x_3A_2B_2′$', '$x_3x_2x_1 + x_0$', '$G + L$', '$x_3 + x_2 + x_1 + x_0$', '$x_3x_2x_1x_0$'], answer: 4, explain: 'Equality needs ALL four bit positions to tie — the AND of the four equality bits, $x_3x_2x_1x_0$, which is option index 4. Option 1 is the first product of the G identity, option 2 mixes a three-bit tie with a raw bit (an OR, not the required AND), option 3 is tautologically false — G and L are mutually exclusive and both zero exactly when E is one, so G + L = 0 precisely on equality, not 1 — and option 4 fires on any single tie, far too loose.' },
    { q: 'The BCD adder\'s correction detector $C = K + Z_8Z_4 + Z_8Z_2$ fires exactly when:', options: ['the top adder overflows 4 bits, always', 'the binary sum $s \\ge 10$ — the pattern left the decimal alphabet', 'either input digit equals 9', 'the bottom adder produces a carry-out', 'the incoming carry K is 1'], answer: 1, explain: 'The engine verified the detector against $s \\ge 10$ on all 200 valid rows — that is option index 1. Option 2 fails because $K$ fires only from $s \\ge 16$; the $Z_8Z_4$/$Z_8Z_2$ terms catch $10..15$ without any carry. Option 3 fails — digits of 9 with a small partner (say $9 + 0$) need no correction. Option 4 is the carry the design deliberately IGNORES, and option 5 fails because $K = 1$ is just one of the three firing ways (and never fires alone when $s \\le 15$... when K = 1, s ≥ 16, so it does fire — but the point is the detector is not K alone; rows with s = 10..15 fire without K).' },
    { q: 'Adding $47 + 35$ digit-serially with the pinned BCD adder, the stages produce:', options: ['stage 1: digit 2 carry 0; stage 2: digit 8 — result 80', 'stage 1: digit 1 carry 1; stage 2: digit 7 — result 71', 'stage 1: digit 3 carry 0; stage 2: digit 7 — result 73', 'stage 1: digit 2 carry 1; stage 2: digit 8 — result 82', 'stage 1: digit 2 carry 1; stage 2: digit 9 — result 92'], answer: 3, explain: 'The pinned trace: stage 1 takes $7 + 5 = 12$ → correction fires → digit 2, carry 1; stage 2 takes $4 + 3 + 1 = 8$, no correction → digit 8; result 82 — option index 3. Option 1 drops the stage-1 carry (then 4 + 3 = 7, not 8 — its own stage 2 contradicts its carry claim). Option 2 mis-corrects the ones digit (7 + 5 = 12 gives digit 2, not 1). Option 3 loses the carry AND misreads the tens. Option 5 invents a correction that never fires in stage 2 ($4 + 3 + 1 = 8 \\le 9$).' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Walk $A = 1011$ against $B = 0111$ through the 4-bit comparator identity and state the verdict.', solution: [
        'Take the equality bits: $x_3 = 1 \\equiv 0 = 0$, so the top bits already differ.',
        'So, every deferred term dies ($x_3 = 0$ kills $x_3A_2B_2′$ and its cousins), and the verdict is decided by the top product alone.',
        'Now evaluate $G$: its first term is $A_3B_3′ = 1 \\cdot 1 = 1$ — G fires.',
        'Check the mirror: $L$ needs $A_3′B_3 = 0 \\cdot 0 = 0$ at its top product, and no deferred term can revive it.',
        'Hence $G = 1$, $E = 0$, $L = 0$ — exactly the pinned witness: $1011$ (eleven) beats $0111$ (seven).',
      ], answer: 'G = 1 (A > B)' },
      { q: 'Evaluate the correction detector for the single-digit addition $9 + 8$ and give the BCD verdict.', solution: [
        'Take the binary sum: $9 + 8 = 17 = 10001_2$ — sum bits $Z_8Z_4Z_2Z_1 = 0001$, top-adder carry $K = 1$.',
        'So, test the detector: $K = 1$ fires the $K$ term directly; $Z_8Z_4 = 0 \\cdot 0 = 0$ and $Z_8Z_2 = 0$ contribute nothing.',
        'Now $C = 1$, so the bottom adder adds $0110$ to the sum bits: $0001 + 0110 = 0111$.',
        'Check: $17 = $ digit 7 with carry 1 — and $0111$ is indeed 7.',
        'Hence the verdict is digit 7, carry 1 — the pinned trace, and $C$ fired from $K$ alone because $17 \\ge 16$.',
      ], answer: 'C = 1; digit 7, carry 1' },
    ] },
    { level: 'L2', questions: [
      { q: 'Use the 2-bit ladder to decide $A = 10$ against $B = 01$, and confirm the verdict on the 16-row panel.', figures: [{ caption: 'The 2-bit comparator verdict panel: rows A = 00..11, columns B = 00..11, each cell spelling G, E or L — the A = 10, B = 01 cell reads G.', svg: dld53TwoBitPanelSvg() }], solution: [
        'Take the equality bits: $x_1 = 1 \\equiv 0 = 0$, $x_0 = 0 \\equiv 1 = 0$ — no position ties.',
        'So, both deferred products in the ladder ($x_1$-gated) die, and the top products decide alone.',
        'Now $G = A_1B_1′ + x_1A_0B_0′ = 1 \\cdot 1 + 0 = 1$ — greater fires at the top bit.',
        'Check $L = A_1′B_1 + x_1A_0′B_0 = 0 \\cdot 0 + 0 = 0$ and $E = x_1x_0 = 0$ — exactly one verdict, as the 4/4 cell law demands.',
        'Hence G = 1: ten beats one, and the panel\'s row A = 10, column B = 01 reads the same.',
      ], answer: 'G = 1 (A > B)' },
      { q: 'Run the digit-serial ripple for $47 + 35$ and show both stages agree with the pinned result 82.', figures: [{ caption: 'The 47 + 35 two-stage trace strip: stage 1 corrects 1100 to digit 2 carry 1; stage 2 passes 1000 through as digit 8.', svg: dld53Trace4735Svg() }], solution: [
        'Take stage 1: $7 + 5 + 0 = 12 = 1100_2$; the detector sees $Z_8 = Z_4 = 1$ and fires.',
        'So, the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$ — corrected digit $0010$ (2), carry 1 (the ignored carry-out equals C).',
        'Now stage 2: $4 + 3 + 1 = 8 = 1000_2$; the detector stays silent ($Z_8 = 1$ but $Z_4 = Z_2 = 0$, $K = 0$).',
        'Check the detector honestly: $C = 0 + 1 \\cdot 0 + 1 \\cdot 0 = 0$ — no correction, digit 8 passes through.',
        'Hence tens 8, ones 2 — result 82, matching the pinned two-stage trace digit for digit.',
      ], answer: '82' },
      { q: 'Explain why the bottom adder\'s carry-out may be safely ignored in the three-block BCD adder.', solution: [
        'Take the case where the bottom adder carries: its input sum is at least $1010$, so $1010 + 0110 = 1\\;0000$ or beyond — the carry-out is 1 exactly when $C = 1$ caused a correction that overflows the nibble.',
        'So, ask what that escaped carry MEANS: the corrected digit kept its low four bits, and the overflow bit is the carry into the NEXT decimal position.',
        'Now compare with the detector: $C = 1$ also means $s \\ge 10$, i.e. the decimal carry into the next digit is 1 — the same fact.',
        'Check the agreement: both signals are 1 precisely on the corrected rows ($s \\ge 10$) and 0 elsewhere, on all 200 valid input rows — the two carries are one fact read twice.',
        'Hence the design keeps the C copy (it is already routed to the next stage) and discards the redundant bottom carry — no information is lost.',
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Run the digit-serial ripple for $59 + 78$ and explain what becomes of the final carry.', figures: [{ caption: 'The 59 + 78 double-carry strip: stage 1 gives digit 7 carry 1; stage 2 corrects to digit 3 carry 1; the final carry has no stage 3 and becomes the hundreds digit.', svg: dld53Trace5978Svg() }], solution: [
        'Take stage 1: $9 + 8 + 0 = 17 = 10001_2$ — the K term fires, correction adds $0110$ to $0001$ → digit $0111$ (7), carry 1.',
        'So, stage 2 inherits the carry: $5 + 7 + 1 = 13 = 1101_2$ — the detector fires on $Z_8Z_4$.',
        'Now the bottom adder adds $0110$: $1101 + 0110 = 1\\;0011$ — corrected digit $0011$ (3), carry 1.',
        'Check stage 3: there IS no stage 3 — a two-digit BCD adder ends here, so the escaping carry cannot be handed onward.',
        'Hence the final carry IS the hundreds digit of the answer: hundreds 1, tens 3, ones 7 — result 137, the pinned double-carry trace.',
      ], answer: '137' },
      { q: 'The classical BCD addition table needs $2^9 = 512$ rows. Show how the iterative method replaces that table with structure, and count what the machine really costs.', solution: [
        'Take the naive route first: nine inputs (two 4-bit digits + carry-in) and five outputs (four sum bits + carry) — the honest classical census is $2^9 = 512$ rows, each needing a five-bit verdict.',
        'So, replace the table with chapter 4\'s cell: the top 4-bit ripple adder computes the honest binary sum for every row at once — no table, just four full adders.',
        'Now add the ONE patch the decimal alphabet demands: the detector $C = K + Z_8Z_4 + Z_8Z_2$ (exact on all 200 valid rows) and the bottom adder adding $0000$ or $0110$.',
        'Check the bookkeeping: the structure is three blocks — top adder, detector, bottom adder — versus a 512-row read-only verdict list; the engine re-verified the composition on all 200 rows and the digit-serial chain on $47+35 = 82$ and $59+78 = 137$.',
        'Hence the catalogue price: the whole three-block machine is one package (82S83, with internal look-ahead) — the iterative escape traded a 512-row table for three reusable blocks and then cast them into silicon.',
      ] },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 5.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson53: Lesson = {
  id: 'dld-magnitude-comparators-decimal-adders',
  number: '5.3',
  title: 'Magnitude Comparators and Decimal Adders',
  concepts: ['two jobs of judgement: compare and count in tens', 'the 1-bit comparator cell and the exactly-one law', 'the MSB-first algorithm and the equality bits', 'the 2-bit ladder and the 4-bit identity (256/256)', 'the 7485 and the cascade contract', 'the decimal adder: the 512-row table and the iterative escape', 'the BCD correction rule C = K + Z8Z4 + Z8Z2 on all 200 rows', 'the digit-serial ripple and the double carry'],
  objectives: ['derive the 1-bit cell and verify the exactly-one law on all four rows', 'derive the 2-bit ladder and the 4-bit identity from the MSB-first algorithm', 'state the 7485 cascade contract and expand a wider comparator from 4-bit verdicts', 'explain the iterative escape from the 512-entry classical table', 'apply the correction rule on single-digit and digit-serial traces (47+35 = 82, 59+78 = 137)', 'read the 3-block structure and justify the ignored bottom carry'],
  prerequisites: ['dld-decoders-encoders', 'dld-adders-subtractors', 'dld-design-procedure-discipline'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-nptel-comb'],
  blocks: [...blocks53a, ...blocks53b, ...blocks53c],
}
