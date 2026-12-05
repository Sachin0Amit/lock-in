// ---------------------------------------------------------------------------
// Seat 5.3 — part B (sections 3-5): the 4-bit comparator identity, the 7485
// and the cascade contract, and the decimal adder's tabulate-or-iterate turn.
// Also defines the two seat-wide builders that part C's prose calls:
//   dld53BcdAdderBlocksSvg() — BCD adder block diagram (top adder → detector
//     C = K + Z₈Z₄ + Z₈Z₂ → bottom adder adding 0110, 7+5 trace annotated)
//   dld53Trace75Svg() — the 7+5 correction trace strip
// CS RUN 25/26 orchestrator-solo pattern. No HTML entities in RichText.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Two bits were enough to exhibit the pattern; four bits are enough to trust it. Recall the cell machinery of the previous section: at each position $i$, the equality bit $x_i = A_iB_i + A_i\'B_i\'$ certifies that the operands tie there, while the pair $A_iB_i\'$ and $A_i\'B_i$ certifies a local win for $A$ or for $B$. The 2-bit ladder stitched two positions into verdicts, and nothing in the stitching cared that there were only two positions — so let there be four. The greater-than verdict becomes a four-rung lattice: a win at one position, gated by the ties of every more significant position. Before displaying that lattice formally, verify it on the three pinned witnesses — one per verdict.' },
  { kind: 'example', title: 'Illustration 1. The 4-bit identity verified on the three witnesses', steps: [
    'Take the first witness, $A = 1011$ against $B = 0111$: the top pair already differs — $A_3 = 1$, $B_3 = 0$ — so the first rung of the greater-than lattice, $A_3B_3\' = 1 \\cdot 1 = 1$, fires outright.',
    'So, $A \\gt B$ is decided at the very top: $G = 1$, every deeper rung is idle because the failed tie $x_3 = 0$ zeroes their common prefix, the mirror lattice is equally dead, and $E = x_3x_2x_1x_0 = 0$.',
    'Now take the second witness, $A = 0101$ against $B = 0110$: the top two pairs tie, $x_3 = 1$ and $x_2 = 1$, and the third pair decides for $B$, since $A_1 = 0$ while $B_1 = 1$.',
    'Check the mirror lattice rung by rung: its first two rungs have zero local wins, and its third rung is $x_3x_2A_1\'B_1 = 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$, so $L = 1$ — five loses to six — while $G$ and $E$ both sit at 0.',
    'Hence the three witnesses exercise all three verdicts, one apiece: the top rung gives $G$ on eleven versus seven, a middle rung gives $L$ on five versus six, and the third witness, $A = 1001$ against $B = 1001$, ties everywhere and fires $E = x_3x_2x_1x_0 = 1$ alone — exactly one high output per pair, as the 256-pair census demands.',
  ], answer: '11 v 7 → G = 1 from the top rung; 5 v 6 → L = 1 from the third rung; 9 v 9 → E = 1 from the all-ties product — one verdict each.' },
  { kind: 'equation', latex: '(A \\gt B) = A_3B_3\' + x_3 A_2 B_2\' + x_3 x_2 A_1 B_1\' + x_3 x_2 x_1 A_0 B_0\'', note: 'Each rung is a local win at one position, gated by the ties of every more significant position.' },
  { kind: 'equation', latex: '(A \\lt B) = A_3\'B_3 + x_3 A_2\' B_2 + x_3 x_2 A_1\' B_1 + x_3 x_2 x_1 A_0\' B_0', note: 'The mirror of the greater-than lattice: every local win flipped, every tie certificate shared.' },
  { kind: 'para', text: 'Displayed formally, the lattice needs no further proof — each rung is one cell\'s local win wearing the ties of everything above it — but its census deserves the sentence the engine pinned: across all 256 input pairs, exactly one of the three outputs is high. The scan argument shows why. Take the highest position where the operands differ: every rung above it carries a zero local win, the winning side\'s rung at that position carries a full tie prefix and fires, and every rung below it — together with the equality product — is strangled by the failed tie bit $x_i$. If no position differs, all local wins are zero, all four ties hold, and $(A = B) = x_3x_2x_1x_0$ fires alone. Three rung groups decide, one product confirms, and the three outputs partition the whole input space without consulting each other.' },
  { kind: 'para', text: 'Extendability is the quiet payoff of this shape. To compare five bits, add one more rung at the top of each lattice and prefix the new tie bit $x_4$ to every existing rung — nothing else moves, because a new, more significant position can only ever speak first, and every older verdict must now wait for its permission. The structure is regular because the algorithm is regular, and the algorithm is regular because comparing by positional weight — chapter 1.3\'s way of reading place value — is itself a uniform scan from the top. Multilevel, regular, extendable: when a circuit and its algorithm share one skeleton, growth is repetition rather than redesign, and that observation is about to become a purchase order.' },
  { kind: 'para', text: 'The silicon reading of the lattice is just as instructive as the algebra. Each equality bit $x_i$ is computed once — one XNOR per position — and then shared by all three verdicts: it gates up to three greater-than rungs, three mirror rungs and the equality product. A flat sum-of-products reading would instead recompute each tie chain inside every product term, so the fourth rung alone would cost a six-input product. Chapter 4.4\'s multilevel transformations were exactly about this move — factor what repeats, share what factors — and here the factoring is not an optimisation trick but the natural statement of the algorithm. The ladder is what the identity looks like when you let common subexpressions be wires.' },
  { kind: 'callout', tone: 'insight', title: 'The algorithm IS the circuit', text: 'A human comparing two numbers does exactly what the lattice does: look at the most significant pair first, let the first difference decide, and call the numbers equal only after every position has tied. The circuit is not a computation of that procedure — it IS the procedure, each rung one step of the scan. This is the chapter\'s deepest design lesson so far, and it generalises: the next section sells the same scan as a catalogue part whose extra inputs let one scan defer to another. When algorithm and circuit share a skeleton, the design is finished the moment it is understood.' },
  { kind: 'heading', text: 'The 7485 and the cascade contract' },
  { kind: 'para', text: 'Everything so far was our own derivation; the industry\'s move was to cast that derivation in silicon and sell it by part number. The 7485 is a 4-bit magnitude comparator — the ladder of this section and the last, packaged — with three extra inputs for cascading. Alongside the eight data lines and the three verdict outputs sit three more inputs: incoming less-than, equal and greater-than lines. The catalogue fact is easy to state; the real question is what those three lines are for, and answering that is our job, not the datasheet\'s. The answer, it turns out, is the 4-bit identity wearing one more level of exactly the same idea.' },
  { kind: 'para', text: 'Suppose two 8-bit numbers must be compared, and split each operand into a high nibble and a low nibble. The high nibble\'s ladder issues three verdicts about the top four positions, but a verdict about the whole number needs the low half too — and the low half can never bully the high half, because more significant bits dominate. So the high stage may overrule only when its own four positions decide; when its own nibble ties completely, it must defer, and the vehicle of that deferral is the incoming equal line. The incoming verdicts therefore join the decision at the least-significant end of the high stage\'s lattice, behind the all-ties gate — the same gate position the $x_i$ occupy inside the 4-bit identity.' },
  { kind: 'derivation', title: 'The cascade contract, derived from the ladder', statement: 'Let $G_h$, $L_h$, $E_h$ be the high stage\'s own verdicts on its four positions, let $x_h = x_3x_2x_1x_0$ be its all-ties certificate, and let $G_{in}$, $E_{in}$, $L_{in}$ be the verdicts arriving from the lower stage.', steps: [
    { label: 'Tie means defer', formula: 'x_h = 1 \\Rightarrow \\text{defer to the lower stage}', explanation: 'When all four high positions tie, no local win fires inside the high stage; the whole pair must be settled by whatever the lower stage reports.' },
    { label: 'Decide means overrule', formula: 'G_h + L_h + E_h = 1', explanation: 'Exactly one high-stage verdict is high — the same 256-pair census the 4-bit ladder always satisfies — and when it is $G_h$ or $L_h$, the lower nibble cannot contradict it.' },
    { label: 'Stitch the three lines', formula: 'G = G_h + x_h G_{in}, \\qquad L = L_h + x_h L_{in}, \\qquad E = x_h E_{in}', explanation: 'Each incoming verdict may promote its output only through the all-ties gate $x_h$ — precisely the role each $x_i$ played inside the 4-bit identity.' },
  ], result: 'A wider comparator is a chain of 4-bit verdicts: each stage defers through its own equality certificate exactly as each bit defers through its $x_i$.' },
  { kind: 'para', text: 'The contract needs one more sentence at its foot: what does the lowest stage believe about the bits below it? There are no bits below it, so the honest incoming report is that they tie — its equal line is held high and its two inequality lines are held low, a termination that can never fire. With that convention fixed, expansion is pure wiring: feed each stage\'s three verdict outputs into the next stage\'s three cascade inputs, least significant stage first. The engine checked the composition on sampled 8-bit pairs — the high stage\'s equal-in driven by the low stage\'s equal-out — and the chain read faithfully everywhere it sampled: the contract does the work the wiring suggests.' },
  { kind: 'table', caption: 'The cascade contract at a glance — every incoming verdict enters only behind the all-ties gate, so a decisive high nibble always overrules.', head: ['Cascade input', 'Carries', 'How it joins the decision'], rows: [
    ['greater-than in', 'the lower stage reports that $A$ won below', 'OR-ed into $G$ behind the gate $x_h$'],
    ['equal in', 'the lower stage reports a tie below', 'becomes $E$ outright, gated by $x_h$'],
    ['less-than in', 'the lower stage reports that $B$ won below', 'OR-ed into $L$ behind the gate $x_h$'],
  ] },
  { kind: 'para', text: 'A standalone part obeys the same contract. A 7485 used alone — four bits, no neighbours — still owns its three cascade inputs, and they still join its decision at the least-significant end; the termination convention is not optional wiring etiquette but the part\'s neutral setting, the honest report that nothing exists below. Read the three verdict outputs the same way: they are the stage\'s report upward, waiting for a higher stage either to overrule them or to defer to them. Once the part is seen as one rung of a larger lattice, its pin-out stops being datasheet furniture and becomes the interface of the algorithm.' },
  { kind: 'terms', items: [
    { term: 'all-ties certificate', def: 'The AND of the equality bits over a span — $x_3x_2x_1x_0$ for a 4-bit stage. It is the only door through which lower-stage information may enter: true means the span decided nothing and must defer.' },
    { term: 'cascade contract', def: 'The chaining rule for comparator stages: each stage\'s three verdict outputs feed the next stage\'s three cascade inputs, and the receiving stage lets them act only behind its all-ties certificate.' },
    { term: 'termination convention', def: 'The lowest stage of a chain has no lower neighbour, so its equal input is held high and its two inequality inputs low — the neutral report that cannot fire.' },
    { term: '4-bit slice', def: 'The catalogued width of the comparator ladder: one 7485-class part compares four positions and exposes the cascade lines by which slices grow.' },
  ] },
  { kind: 'para', text: 'Stitch the pinned witnesses together and the contract comes alive. Compare $A = 1011\\,0101$ against $B = 0111\\,0101$: the high nibbles are eleven and seven, so the high stage fires its top greater-than rung and the low nibbles never matter — overrule. Compare instead $A = 1001\\,0101$ against $B = 1001\\,0110$: the high nibbles are both nine, the all-ties certificate $x_h$ equals 1, and the low stage\'s five-versus-six verdict climbs through the gate to settle the whole comparison — defer. The structure is self-similar at every scale: bits defer through $x_i$, nibbles defer through $x_h$, and a wider machine would let bytes defer through the same pattern one level up. The price of the chain is delay — a low-stage verdict must climb every stage to matter, the ripple discipline chapter 4.2 met in the carry chain — and what the catalogue does about that is a story for later in this chapter.' },
  { kind: 'heading', text: 'The decimal adder: tabulate or iterate' },
  { kind: 'para', text: 'Chapter 1.6 left the machine holding its numbers in BCD — one 4-bit cell per decimal digit — and a decimal machine must therefore add in decimal: given two digit cells and an incoming carry, emit one digit cell and one outgoing carry. The binary adder of chapter 4 answers a different question. It adds 4-bit patterns modulo 16 and is entirely content to emit the patterns 1010 through 1111 — the six cells BCD declared invalid and chapter 3.4 exploited as don\'t-cares. Those patterns are not decimal digits; a decimal machine cannot print them. So decimal arithmetic needs its own block: the same job description as the binary adder, a different alphabet to answer in. And because numbers are strings of such cells, the block must also chain — each stage\'s carry-out becomes the next stage\'s incoming carry, the digit-serial ripple that chapter 4.2 taught at bit level, replayed at digit level.' },
  { kind: 'para', text: 'Apply chapter 4.1\'s six-step procedure naively and the very first step — write the truth table — collapses under its own weight. Count the inputs: two BCD digits are eight bits, and the incoming carry makes nine. Count the outputs: the corrected digit is four bits, and the outgoing carry makes five. The classical truth table therefore needs $2^9 = 512$ rows with five output columns each — a table no human minimises, on maps that were never drawn for nine variables. The 512-row census is worth printing once, precisely to see what the industrial method is escaping from.' },
  { kind: 'table', caption: 'The decimal adder\'s interface census — the arithmetic behind the 512-row classical table.', head: ['Side', 'Signals', 'Count'], rows: [
    ['input: first digit', '$A_3A_2A_1A_0$', '4'],
    ['input: second digit', '$B_3B_2B_1B_0$', '4'],
    ['input: incoming carry', 'one bit', '1'],
    ['output: sum digit', '$S_3S_2S_1S_0$', '4'],
    ['output: carry out', 'one bit', '1'],
    ['truth-table rows', '$2^9$', '512'],
  ] },
  { kind: 'para', text: 'The escape is iterative, and it reuses everything the course has already proved. Do not tabulate — compose. Let the top block be chapter 4.2\'s 4-bit ripple adder, doing honest binary arithmetic on the two digit cells plus the incoming carry; the raw answer is five bits wide, because $9 + 9 + 1 = 19$ outruns four positions: call the carry-out $K$ and the four sum bits $Z_8Z_4Z_2Z_1$, weighted by position. When the raw result lands from 0 to 9 the digit is already correct and no carry is due; when it reaches 10 or beyond it has left the decimal alphabet, and the repair is additive rather than logical — add 0110, which is six, to push the answer back onto the digit grid and raise the decimal carry. So the block shape writes itself: a top adder, then a small detector watching $K$ and the raw sum bits, then a bottom adder adding either 0000 or 0110 at the detector\'s command — and the bottom adder\'s own carry-out is ignored, because the carry decision was made upstream. Three cheap blocks stand where 512 rows would have stood.' },
  { kind: 'para', text: 'Why six, and why additive? The two alphabets are the clue. A 4-bit cell counts to sixteen; a decimal digit stops at nine; the gap between the codes is exactly the six forbidden cells, and a raw sum that lands in or past them sits six too high for the decimal grid — adding six is the rescale that brings it home. Patching by addition also preserves the block discipline: the patch is itself an adder, the most proven primitive in chapter 4\'s catalogue, so the decimal adder is assembled from adders — an artefact built out of its own atoms. Chapter 4.1\'s six-step procedure still governs; what changed is the unit of construction. The steps no longer minimise gates against a table — they compose blocks whose correctness was established once and for all, and then verify the composition on the composition\'s own inputs.' },
  { kind: 'callout', tone: 'insight', title: 'Tabulate or iterate — the method lesson of the chapter', text: 'The 512-row table is the classical method\'s honest answer, and it is a dead end: nine variables will never fit a human-drawn map, and a machine-walked table teaches nothing reusable. The industrial method asks a different question — which proven blocks already compute pieces of this function? — and wires them together with the smallest possible glue. That question scales; tables do not. It is the same move this chapter made with the decoder, the multiplexer and the comparator ladder, and the next section finishes the job here: the detector is pinned, the traces are pinned, and the whole decimal adder comes down to three blocks and one algebraic sentence.' },
]
