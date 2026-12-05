// ---------------------------------------------------------------------------
// Seat 5.5 — part A (arc sections 1-2): the catalogue opening; the binary
// parallel adder as the MSI archetype. CS RUN 26 staged sub-deliverable
// (v9.1 single-part authoring; task 4-5a). Builder registry: this file
// defines dld55AdderCascadeSvg(); parts b and c call it by name if needed.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'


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
  { kind: 'heading', text: 'The catalogue as an engineering object' },
  { kind: 'para', text: 'Chapter 5 opened with an inversion, and every section since has lived inside it. In 5.1 the cost model of combinational design changed currencies: once several gates share one integrated-circuit package, and once many of their interconnections become wires the factory drew in silicon, the price of a design stops being the gate count and becomes the number and type of packages you buy plus the external wires running between them. Chapter 3’s craft did not become worthless — it moved inside the package, where the factory spends it to make each part cheap and fast — while the board-level designer took up a new craft: arranging a small number of packages so that the wanted function emerges through their pins. This closing seat of the chapter does the accounting that inversion demands. It takes the cast the chapter has assembled, function by function, and prices each one as an orderable part.' },
  { kind: 'para', text: 'So assemble the cast, because by now it is complete. The decoder and the encoder came first (5.1): minterm generation on one-hot rails, the one-cold polarity the factory actually ships, the enable that lets narrow parts grow into wide ones, and the priority rule that tames the encoder’s many-hot lie. The multiplexer followed (5.2) with the select law and the residual method that routes any function’s table through data pins. Then 5.3 delivered the magnitude comparator with its cascade inputs and the decimal adder with its correction rule, and 5.4 sold logic as memory — the ROM as a programmed truth table, the PLA as a programmable product-term plane. Every one of these is a circuit you could have built by hand with chapter 4’s six-step procedure; that was the point of building them here first. The claim this seat cashes in is that each also exists as one package — standardized, documented, stocked — and that thinking in packages is how real machines get designed.' },
  { kind: 'para', text: 'To cash the economics out part by part, the seat asks the same three questions of every piece of the cast it prices. First, function: what law does the package hold at its terminals, stated so that a board full of parts can be reasoned about without opening a single one up. Second, honest cost: what does the construction inside the package imply for delay and for width, because a catalogue part is not free — it is a trade the factory froze into silicon, and the designer’s job is to make that trade consciously rather than inherit it blind. Third, composition: how copies of a part, or allies from other families in the catalogue, combine into machines wider than any single package. We begin with addition, and not by accident: the binary parallel adder answers all three questions at their cleanest, and it is the part every other part of the chapter ends up leaning on.' },
  { kind: 'para', text: 'There is also a quiet way to say what the whole seat is about: the unit of design moved up a level. Chapter 4’s discipline did not die when the catalogue arrived — the six-step procedure, the map readings, the don’t-cares — it moved inside the package, where the factory runs it once, carefully, for a function that millions of boards will reuse without rebuilding. What remains for the board designer is a different but equally disciplined craft: knowing each part’s law cold, respecting its delay, and composing along its exposed seams. Chapter 6 will run the same move again for circuits that remember, and the computer-organization book will assemble register-level machines from precisely the parts priced here. Even the GATE examination’s digital-logic section tests the move directly — count the packages, count the levels, know which function the part number holds.' },
  { kind: 'terms', items: [
    { term: 'MSI (medium-scale integration)', def: 'The complexity class of packages that hold one whole small function rather than a handful of gates: the decoders, encoders, multiplexers, adders and comparators of this chapter are its standard citizens. The chapter title’s “MSI” names exactly this class.' },
    { term: 'LSI (large-scale integration)', def: 'The class above MSI, where one package holds an entire subsystem. The ROM and the PLA of 5.4 live here — a whole decoded word-store, or a whole programmable AND–OR plane, inside a single part.' },
    { term: 'Package boundary', def: 'The line where the factory’s internal wiring ends and the board designer’s begins. Everything inside it is the factory’s cost advantage; everything crossing it — inputs, outputs, enables, cascade pins — is what the design pays for and what the designer controls.' },
    { term: 'Catalogue part', def: 'A function the industry has standardized into a package with a part number, a datasheet and a price. Catalogue parts are designed once and consumed forever; the skill this chapter builds is choosing them well and composing them honestly.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Insight — two currencies, two audiences', text: 'Minimization never stopped mattering; it changed hands. Inside the package boundary, chapter 3’s craft governs: the factory minimizes gates and logic levels to make the part cheap, fast and manufacturable. Outside the boundary, the new currency governs: the board designer minimizes package count and external wiring, and will happily accept more total logic if it arrives inside packages already bought. So when a datasheet shows a part whose internal logic looks larger than strictly necessary, that is not inefficiency — it is the two-currency system working as intended, the factory spending internal logic to save you a package.' },
  { kind: 'heading', text: 'The binary parallel adder as the MSI archetype' },
  { kind: 'para', text: 'Addition is the load-bearing operation of binary arithmetic. Subtraction rides on it through the complement method of 1.3, multiplication compounds it in shift-and-add steps, and every address calculation, counter increment and index offset in every machine bottoms out in a binary adder. The specification is the one chapter 4 posed: given two $n$-bit words $A$ and $B$ and an incoming carry $C_0$, produce the $n$-bit sum word and the outgoing carry $C_n$. Section 4.2 built the 4-bit version by hand — a ripple chain of full adders, each stage passing its carry to the next. This section re-reads that construction as a catalogue move: the same structure, designed once by the factory, sold as one medium-scale package.' },
  { kind: 'para', text: 'Confront the construction the way chapter 2 taught you to confront any combinational function: write the flat truth table. The object is absurd on its face. Two 4-bit words and one carry line make nine input variables, and the flat table over nine variables owns $2^9 = 512$ rows — a document nobody would write, check or teach from, and one that states nothing about how the addition actually proceeds. The absurdity is not merely clerical, either. The flat view hides the very structure that makes addition tractable: the fact that column $i$ of the sum talks to the rest of the word only through the single carry wire leaving column $i - 1$. A function that looks monolithic flattened is really a chain of nearly independent small problems, and the design idea that exploits this has a name worth learning.' },
  { kind: 'derivation', title: 'How the flat table explodes — and what replaces it', statement: 'A flat truth table doubles in length with every added input line; an $n$-bit parallel adder exposes $2n + 1$ of them.', steps: [
    { label: 'Count the input lines', formula: '2n + 1', explanation: 'Two $n$-bit operand words plus one carry-in line: for the 4-bit package, $4 + 4 + 1$ inputs.' },
    { label: 'Double per line', formula: '2^{2n+1}', explanation: 'Each additional input line doubles the row count, so the flat table grows exponentially in the word width.' },
    { label: 'Evaluate the package', formula: '2^9 = 512', explanation: 'At $n = 4$, the classical write-every-case table needs 512 rows — and states none of the structure.' },
    { label: 'Evaluate the cell', formula: '2^3 = 8', explanation: 'The full adder of 4.2 has three inputs and an eight-row table — the only table the designer ever writes.' },
  ], result: 'The flat 512-row object factors into an eight-row cell iterated along one carry wire: the iterative method replaces size with structure.' },
  { kind: 'para', text: 'The repair is the **iterative method**: solve the one-bit column problem once, then cascade copies of the solution. The cell is chapter 4’s full adder reused wholesale — nothing about it changes, and that is the point. Its inputs are the column’s operand bits $a_i$ and $b_i$ plus the carry $C_i$ arriving from the column on its right; its outputs are the sum bit $s_i$ and the carry $C_{i+1}$ leaving toward the column on its left. The sum is the odd-parity bit of the three cell inputs — the same $\\Sigma m(1, 2, 4, 7)$ odd-parity function pinned by chapter 1’s parity work and by 5.1’s decoder flagship, which built this very cell from one decoder and two collector gates — and the carry is the at-least-two-of-three vote:' },
  { kind: 'formula', name: 'The full-adder cell (chapter 4’s 4.2, reused wholesale)', latex: 's_i = a_i \\oplus b_i \\oplus C_i, \\qquad C_{i+1} = a_i\\,b_i + (a_i \\oplus b_i)\\,C_i', note: 'The sum is the three-input odd-parity bit; the carry is the at-least-two-of-three vote. Both were derived and verified in 4.2 — the cascade re-derives nothing.' },
  { kind: 'table', caption: 'The cell’s whole truth table — eight rows, the only table the iterative method ever writes. The sum bit is high on the odd-weight rows; the carry bit is high whenever two or more inputs are high.', head: ['aᵢ', 'bᵢ', 'Cᵢ', 'sᵢ (sum)', 'Cᵢ₊₁ (carry)'], rows: [
    ['0', '0', '0', '0', '0'],
    ['0', '0', '1', '1', '0'],
    ['0', '1', '0', '1', '0'],
    ['0', '1', '1', '0', '1'],
    ['1', '0', '0', '1', '0'],
    ['1', '0', '1', '0', '1'],
    ['1', '1', '0', '0', '1'],
    ['1', '1', '1', '1', '1'],
  ] },
  { kind: 'para', text: 'Read the cell’s table as the column of arithmetic it serves. Each row computes $a_i + b_i + C_i$, a value that can only be nothing, one, two or three, and splits that value into its two ends: the low bit is the sum the column contributes, the high bit is the carry the column passes on. Row $111$ is the whole story — one plus one plus one is three, written in binary as carry-then-sum $11$, so the column contributes sum $1$ and hands carry $1$ to its neighbour. Every one of the 512 rows of the flat table is just eight such column verdicts concatenated along the chain, which is why nobody writes the flat table and everybody teaches the cell.' },
  { kind: 'para', text: 'Now wire the copies in a row and let one wire do the threading. $C_0$ enters the least significant stage; each stage hands its $C_{i+1}$ to its neighbour; each stage drops its sum bit $s_i$ toward the package pins; the final carry $C_n$ reports whether the addition overflowed the $n$-bit word — for the 4-bit package, $C_4$. Nothing else joins stage to stage: no shared logic, no global broadcast, just the carry walking the chain from the low end to the high end. Notice where the action therefore lives. Each sum bit is a local verdict over exactly three wires and settles almost immediately; everything interesting — everything that makes the adder a design problem rather than a routed parity tree — concentrates in the carry, the one wire per stage that connects the stages and sets the pace of the whole circuit. Hold that thought: when the next section prices the adder’s delay, the staircase it climbs is the carry chain’s, and the flat look-ahead form is an attack on exactly this wire.' },
  { kind: 'figure', caption: 'The 4-bit parallel adder inside one 74283 package (violet boundary): four full-adder stages FA₀–FA₃, each consuming its operand bits aᵢ, bᵢ; the carry chain C₀ → C₁ → C₂ → C₃ → C₄ walks left to right along the stages; sum bits s₀–s₃ drop out of their stages and cross the package boundary; the carry-in and carry-out are exposed pins for cascading packages.', svg: dld55AdderCascadeSvg() },
  { kind: 'para', text: 'Is the construction correct — not plausibly, but provably? The engine pinned the census: the 4-bit ripple construction is correct on all $256$ of its $256$ census rows over $(a, b, c_{in})$, sums read modulo 16 with the carry-out exact on every row. That sweep is a machine’s way of executing an argument you should also make by hand, and the argument is induction along the chain. Stage 0 is correct on its eight local rows — it is chapter 4’s verified full adder. If a stage receives the true carry into its column, then its sum bit and its outgoing carry are true by the same eight-row table; so one true stage forces the next stage true, and by induction the whole chain is correct, with $C_n$ the true overflow. The iterative method does not just build circuits cheaply — it shapes their proofs, letting the correctness of one small cell lift to a chain of any length.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the iterative method', text: 'When an $n$-wide problem is $n$ copies of a one-bit problem threaded by a single state wire, design the cell once and cascade it: the flat $2^{2n+1}$-row table collapses to the cell’s eight-row table plus wiring. The thread carries the only information that crosses column boundaries — for the adder, the carry — so every cell stays a small, fully verifiable function of its few inputs. The idea travels: the magnitude comparator of 5.3 cascades cell beside cell with its equality and ordering flags as the threading wires, which is why comparator packages ship cascade inputs. Wherever you can name the thread, the flat table is dead and the cell is born.' },
  { kind: 'para', text: 'And so to the catalogue fact that pays for the section: the **74283** is the 4-bit full adder — the whole cascade of the figure factory-wired inside one package, with the two operand words, the carry-in and the carry-out exposed at its pins. In the currency 5.1 established, this is what MSI means concretely. Chapter 4’s hand-built ripple scattered its gates across several small-scale packages, and every gate-to-gate wire between them was an external wire the board paid for in space and assembly; the 74283 collapses the entire chain into one purchase, and the factory’s internal wires — the carry hops, the sum taps — cost the board nothing. The carry pins matter most of all: carry-in and carry-out are the composition seam, so wider adders are made by chaining packages, one carry hop per package, along the seam this figure already draws.' },
  { kind: 'para', text: 'Two honest questions remain open, and the rest of the seat lives on them. First, the price of the chain: elegant structure is not free delay, because the final verdict waits for the carry to walk every stage — the next section measures that walk with a stated model and shows how the look-ahead form flattens the walk into three levels, and what that flattening costs in width. Second, the surplus value of the primitive: an adder fed the right constant stops behaving like an adder — a later section turns one 4-bit package into a BCD-to-excess-3 converter and then re-reads 5.3’s decimal adder as a composition of adder packages. The archetype earns its title twice over: once for the iterative structure that beat the 512-row table, and once for the range of catalogue functions that turn out to be an adder wearing a different specification.' },
  { kind: 'list', items: [
    'Structure: the iterative method — one eight-row full-adder cell, cascaded along a carry wire; the flat classical table would need $2^9 = 512$ rows and states nothing the cascade does not.',
    'Census: the 4-bit ripple construction is faithful on 256/256 census rows over $(a, b, c_{in})$ — sums masked to four bits (modulo 16), carry-out exact — the exhaustive form of the induction along the chain.',
    'Package: the 74283 is the 4-bit full adder; its carry-in and carry-out pins are the seam along which wider adders compose in the sections ahead.',
  ] },
]
