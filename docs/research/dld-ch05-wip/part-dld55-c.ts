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
import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'A chapter that opens by changing the currency of cost owes its reader a price list on the way out, and here is the receipt in full. The table below prints the unit’s whole cast as orderable part numbers — one row per function, seven rows, nothing withheld. The seat’s title was a promise, combinational functions available as ICs, and this table is the promise kept: every function the unit built by hand, argument by argument, is for sale as a standardized package with a part number and a datasheet. Read it slowly. This is the seat’s title moment, and it is what the whole chapter was for.' },
  { kind: 'para', text: 'Read the census honestly, which means three readings at once. First, book facts only: these seven rows are the only part numbers this book prints, and the discipline is absolute — an invented part number would be a fabricated datasheet, and no row here speculates about speed, price or pinout. Second, each part number is a chapter section wearing a number: the 74138 row is 5.1’s decoder law, the 7485 row is 5.3’s comparator identity, the 82S100 row is 5.4’s program table with its 4 shared product terms. You have already built every core in this table by hand — which is exactly why you may now buy the parts with a clear conscience: a designer who could not have built the cell could not be said to have chosen the package. Third, the census is closed: what is listed is what the book’s world contains, and the matching skill — part number to function to home seat — is the one the examination will ask for.' },
  { kind: 'table', caption: 'The package census — the unit’s cast as orderable part numbers, book facts only. Each core was built by hand earlier in the book; that is what makes the purchase honest.', head: ['Part', 'What the package does', 'Core built in'], rows: [
    ['74283', 'The 4-bit full adder: two 4-bit words plus a carry-in in, the sum word and the carry-out exposed at the pins for chaining.', '4.2’s full-adder cell; priced throughout this seat (5.5)'],
    ['74138', 'The 3-to-8 decoder, NAND-built with complemented outputs: the addressed minterm line reads low while all others read high.', '5.1 — decoders and encoders'],
    ['74148', 'The 8-to-3 priority encoder: the highest set input wins the code, and a validity flag reports whether any input was set.', '5.1 — decoders and encoders'],
    ['74157-class', 'The quadruple 2-to-1 multiplexer: four two-line-to-one-line data selectors sharing one select input.', '5.2 — multiplexers'],
    ['7485', 'The 4-bit magnitude comparator with cascade inputs: exactly one of greater, equal, less — and the pins to widen the verdict.', '5.3 — comparators'],
    ['82S83', 'The BCD adder: 5.3’s three-block decimal composition with internal look-ahead, cast as one package.', '5.3 — decimal adders'],
    ['82S100', 'The PLA: 16 inputs × 48 product terms × 8 outputs of programmable AND–OR plane.', '5.4 — ROM and PLA'],
  ] },
  { kind: 'para', text: 'The census is a working tool, not a trophy list. The designer’s first move on meeting a function is to scan the table: if the function is a row, buy the row; if it is wider than a row, compose rows along their exposed seams — carry pins, cascade inputs, enables — exactly as the sixteen-bit build ahead composes four adders; only when the function is neither a row nor a composition of rows does gate-level design return, and even then 5.4’s rows stand ready to absorb it. The last column of the table is the map back into the book: part number → function → the seat that built it. That triple is the exam’s favourite question about this chapter, and it is also the working engineer’s reflex — a catalogue is read by function first, number second.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — a census is closed, a catalogue is not', text: 'Real catalogues run to thousands of rows; this census has seven, and that is the honesty. Every claim in this book is either engine-verified or a stated model, and a real catalogue’s bulk is neither ours to verify nor ours to copy — so the book prints exactly what it earned. What transfers to the real catalogue is not the list but the reading: function to part number, part number to function, seams between rows, and the habit of asking which hand-built circuit each stranger secretly is. Learn to read seven rows honestly and you will read seven thousand the same way.' },
  { kind: 'heading', text: 'Wider builds: the sixteen-bit adder' },
  { kind: 'para', text: 'The last composition question of the unit is width. The 74283 adds four bits; machines add sixteen, thirty-two, sixty-four — and no census row is infinitely wide. The seam is already drawn: carry-out to carry-in, the pins the archetype exposed for exactly this purpose. Split the word into nibble groups — bits 0–3, 4–7, 8–11, 12–15 — give each group its own package, and chain the packages along the carry seam. The operand groups A and B, fifteen down to zero, enter their packages from the board; the sum nibbles leave them; and one wire joins the whole story into a single machine: the carry chain, now walking at package grain.' },
  { kind: 'para', text: 'Walk one carry across the seams the way the machine does, and take the worst case the model can pose: $A = 1111\\,1111\\,1111\\,1111$ against $B = 0000\\,0000\\,0000\\,0001$. Every propagate bit in the word is high, and bit 0 generates ($1 + 1$), so a carry is born at the very bottom with sixteen turnstiles to pass. Inside the first package the news travels flat — generate/propagate, AND plane, OR plane, three levels — and the carry-out $C_4$ is ready: hand-off one. The second package’s propagates are all high, so it relays the carry up as $C_8$ — hand-off two; the third produces $C_{12}$ — hand-off three; the fourth produces $C_{16}$, the overflow verdict — hand-off four. The sum word reads all zeros with the verdict high, because adding one to all-ones overflows the word: every one of the sixteen sum bits had to wait for the walking carry before it could settle on 0.' },
  { kind: 'para', text: 'Now price the walk, and price it per block, because the stated model of part B applies to each package unchanged: the internal carries are flat — three levels, independent of the block’s width — while across the seams nothing is flat. Each package’s carry-out waits on the package before it, so the verdict at $C_{16}$ waits for all four hand-offs. This is the block-level ripple: the ripple’s price at a higher scale, the same law at coarser grain, with sixteen bit-stages collapsed to four block hops — exactly the trade part B’s close promised when it said real machines chain look-ahead blocks rather than escape arithmetic. And the standing honesty still stands: whether any specific part number’s plastic actually hides look-ahead is a datasheet question this book has already declined to answer. The model prices the construction, never the silicon.' },
  { kind: 'figure', caption: 'The 16-bit adder as a composition: four 74283 packages, one per nibble group (bits 0–3, 4–7, 8–11, 12–15), chained carry-out to carry-in. Operand nibbles of A and B enter their packages from above, sum nibbles S leave below; the carry enters as C₀ and is handed off at package grain — C₄, C₈, C₁₂ — before the verdict C₁₆ leaves the last package: four hand-offs, the block-level ripple, with each package flat inside under the stated model and the seams rippling between.', svg: dld55SixteenBitChainSvg() },
  { kind: 'callout', tone: 'theorem', title: 'Theorem — the block-level ripple law', text: 'Chain $k$ flat blocks of width $w$ and the word is $n = kw$ bits wide. Under the stated model the final verdict waits $k$ block-grain hand-offs — each block flat at three levels inside, the seams rippling between blocks. The instance of the figure: $n = 16$, $w = 4$, $k = 4$ — the hand-offs $C_4$, $C_8$, $C_{12}$, $C_{16}$. The look-ahead never abolished the walk; it shortened the walk to the distance between blocks.' },
  { kind: 'para', text: 'Here, then, is the honest closing trade, in our words: gate count, package count, delay — a three-way exchange every real design makes, and no design wins all three at once. Price the same sixteen-bit addition three ways. Hand-ripple sixteen of 4.2’s cells: the cheapest logic and the longest wait, sixteen carry stages. Build one flat sixteen-bit look-ahead: still three levels, but the $C_{16}$ expansion’s longest term wears sixteen propagate literals beside $C_0$, and the AND plane owns a term per position — fan-in forbids the shape long before sixteen, so it is not even a purchasable build. Chain four packages: four block hops with flat internals, at the cost of four packages and the external carry wires between them. Cheapest gates, fewest levels, fewest packages — pick at most two; the third is the price you pay.' },
  { kind: 'para', text: 'Notice what did not happen on the way to that trade: chapter 4’s design discipline did not die — it moved up a level of abstraction. The six-step procedure, the map readings, the don’t-care spending: all of it still runs, once per part, inside the factory, where engineers ran it carefully so that millions of boards never have to run it again. What remains at board level is a smaller discipline of the same shape: know each row’s law cold, respect its delay model, compose along the exposed seams, and verify the composition on its own inputs — the engine’s 256/256 and 200/200 sweeps were exactly that verification habit applied to compositions. The craft was never abolished; it was purchased, packaged, and moved inside the boundary.' },
  { kind: 'heading', text: 'The unit’s doorstep' },
  { kind: 'para', text: 'The unit stands complete. Five seats built the cast function by function — decoders, encoders and priority in 5.1; the multiplexer and its residual method in 5.2; the comparator and the decimal adder in 5.3; memory as logic in 5.4 — and this seat priced the cast part by part. The next lesson, 5.R, is the review: the whole cast assembled one last time, every law and every census row in one place, before the book changes subject entirely. If this seat was the receipt, 5.R is the inventory.' },
  { kind: 'para', text: 'Two doors open from this doorstep. The first is forward in this book: chapter 6, sequential logic — circuits that remember. Everything in chapter 5 was combinational: outputs as functions of inputs alone, history-free, with delay as the only notion of time. State changes that: a latch holds, a register stores, a counter walks, and the combinational blocks priced here become the datapaths that remembered state will steer — the adder inside the incrementer, the comparator inside the branch decision. The second door is sideways, into the Computer Organization and Architecture book: register-level design, where the ALU you will meet is exactly this chapter’s census assembled on one operand bus — the adder, the comparator and the look-ahead fabric sharing operands and reporting flags. That book’s unit of design is the register; its parts are the rows you just learned to read.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — count levels, count packages', text: 'The examination’s digital-logic paper asks this chapter two kinds of counting. Level counting: how many gate levels does a look-ahead carry need? Three flat — generate/propagate, AND plane, OR plane — independent of width within the block; how deep is the ripple’s verdict? $n$ stages, one per bit. Package counting: how many 74283s make a 16-bit adder? Four — divide the word by the part’s width; how many carry hops across the chain? Four — one per package; and the matching question, which part number is which function. State the model when you state the count — “under the stated model” is the phrase that keeps every answer honest.' },
  { kind: 'para', text: 'And so, warmly: you began this book building a full adder from gates, one eight-row truth table at a time. You end the unit able to buy that same cell as a line item, to flatten its carries in three levels, to convert codes by wiring a constant, to chain packages into any width a machine asks for — and to read a catalogue row and see, behind the part number, a chapter section you have already lived through. That double vision — build it, then buy it — is what the whole chapter wanted to hand you. The cast is priced, the seams are known, the census is yours. Next stop: circuits that remember.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The classical truth table for a 4-bit parallel adder would run to $2^9 = 512$ rows. What does the iterative method put in the table’s place?', options: [
      'A 256-row table of census rows, written out by hand',
      'A ROM holding the whole function as stored words',
      'Sixteen four-variable maps, one per output bit',
      'One eight-row full-adder cell, cascaded four deep along a single carry wire',
      'A decoder-plus-OR network, as in 5.1’s full-adder flagship',
    ], answer: 3, explain: 'Correct is option 3 — the seat’s whole first move: the flat 512-row object factors into chapter 4.2’s eight-row full-adder cell iterated four times along the one wire that carries information between columns, the carry. Option 0 mistakes the engine’s verification census for a design artifact: 256/256 is the machine’s proof that the cascade is faithful, not a table any human writes. Option 1 is buying the table, not replacing it — 5.4’s ROM could store the function, but that purchases memory where structure was free. Option 2 reaches for chapter 3’s maps, but nine input variables drown the map method — the exponential is the disease, and maps are its victim, not its cure. Option 4 names 5.1’s flagship, which builds one cell — the very cell the cascade consumes — so it constructs a piece of the answer, not the table’s replacement.' },
    { q: 'Under the seat’s stated delay model, how do the ripple and the carry look-ahead compare on an $n$-bit word?', options: [
      'Both pay $n$ carry stages — same function, same depth, different names',
      'The ripple pays $n$ stages; the look-ahead pays $2n$ levels',
      'The ripple pays $n$ carry stages; the look-ahead settles every carry in three flat levels — generate/propagate, AND plane, OR plane — independent of $n$ within one block',
      'The ripple pays $n$ stages; the look-ahead pays $n/3$ levels',
      'The ripple pays three stages; the look-ahead pays $n$',
    ], answer: 2, explain: 'Correct is option 2: the model counts the ripple’s verdict at $C_n$ as $n$ carry stages — one hop per position, four risers at $n = 4$ — while the look-ahead computes every carry through the generate/propagate layer, the AND plane and the OR plane: three flat levels, and $C_4$ is no deeper than $C_1$ within one block. Option 0 is the truth-table error part B named: the two constructions agree on all 256 census rows as functions yet differ violently in depth — a census is blind to delay. Option 1 invents a $2n$ count no derivation produces. Option 3 misreads the three levels as one level per few bits — the flatness is total within the block, nothing is being divided. Option 4 inverts the model outright. The honest footnote: the flatness is bought with width — $C_4$’s longest term wears four propagate literals beside $C_0$ — so fan-in caps the block, and real machines chain blocks.' },
    { q: 'One 4-bit adder package is to be wired as a BCD→excess-3 converter. Which wiring is the conversion?', options: [
      'The constant 0110 on the B inputs — the decimal-adder correction word',
      'The constant 0011 on the B inputs, the BCD digit on the A inputs, and the carry-in tied to 0',
      'The constant 1100 on the B inputs — the largest code word as the offset',
      'Nothing on the B inputs; the conversion is a re-routing of the sum outputs',
      'The constant 0011 on the B inputs, with the carry-in left free to arrive from a neighbour',
    ], answer: 1, explain: 'Correct is option 1: excess-3 is BCD plus three — the code’s namesake offset — so the constant 0011 is hard-wired to the B inputs, the digit rides the A inputs, and the carry-in is tied to 0 so nothing adds a fourth one. The engine pinned all ten digits faithful with the carry-out low on every one: the largest witness, $9 = 1001$, gives $1100$ — twelve, still four bits, so no fifth bit exists to report. Option 0 wires 5.3’s correction word instead: add-six belongs to the decimal adder, and it would send digit 5 to $1011$, which is no digit’s excess-3 code. Option 2 confuses a code word with the offset: 1100 is nine’s excess-3 code, and wiring it would turn digit 0 into twelve. Option 3 unties the constant entirely — an adder plus nothing computes the digit unchanged. Option 4 has the right constant but floats the carry-in: a stray 1 there shifts every code word, and the conversion is exactly plus three.' },
    { q: 'In the package census, which part number is the 8-to-3 priority encoder?', options: [
      '74138',
      '74157-class',
      '7485',
      '82S83',
      '74148',
    ], answer: 4, explain: 'Correct is option 4: the 74148 is the census’s 8-to-3 priority encoder — 5.1’s core, where the highest set input wins the code and the validity flag reports whether anything was set, taming the simple encoder’s many-hot lie. Option 0, the 74138, is the mirror-direction part: the 3-to-8 decoder, NAND-built with complemented outputs — the decoder expands an address to a one-cold rail where the encoder compresses many rails into a code. Option 1, the 74157-class, is 5.2’s quadruple 2-to-1 multiplexer. Option 2, the 7485, is the 4-bit magnitude comparator with cascade inputs — 5.3’s exactly-one-of-greater/equal/less as a package. Option 3, the 82S83, is the one-package BCD adder with internal look-ahead — 5.3’s three blocks cast in silicon. The census holds one row per function; part-number-to-function matching is this chapter’s exam staple.' },
    { q: 'A 16-bit adder is built from 74283 packages. Under the stated model, what does the carry chain look like?', options: [
      'Four packages, four carry hand-offs at package grain — $C_4$, $C_8$, $C_{12}$, $C_{16}$ — the block-level ripple',
      'Four packages, with every carry settling in three flat levels end to end — no hops at all',
      'Sixteen packages — one per bit position',
      'One package — the 74283 is internally 16 bits wide',
      'Two packages — eight bits each',
    ], answer: 0, explain: 'Correct is option 0: sixteen bits at four bits per package is four packages — bits 0–3, 4–7, 8–11, 12–15 — chained carry-out to carry-in, and the entering carry’s walk to the top verdict costs four hand-offs at package grain: $C_4$ from the first package, $C_8$ from the second, $C_{12}$ from the third, $C_{16}$ the verdict from the fourth. Option 1 overclaims the flatness — the three levels hold inside a block, never across the seams; part B’s close said it exactly: real machines chain look-ahead blocks, they do not escape arithmetic. Option 2 miscounts the grain: a 74283 is four bits wide, so sixteen packages would be a 64-bit machine. Option 3 contradicts the census — the 74283 is the 4-bit full adder, not a 16-bit one. Option 4 fails the division: $16 / 4 = 4$, not 2.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Pick a row of the $C_2$ witness census where the generate term fires alone, and read all three routes of $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ on it.', solution: [
        'Take the route-firing row of part B’s Illustration 1: $A = 10$, $B = 10$, $C_0 = 0$ — position 1 holds two high operand bits, so $G_1 = A_1B_1 = 1$, and position 0 holds two low bits, so $G_0 = 0$.',
        'So, compute the propagates: $P_1 = 1 \\oplus 1 = 0$ and $P_0 = 0 \\oplus 0 = 0$ — both walking routes are strangled at birth, because a column of two equal bits never passes a carry on.',
        'Now evaluate the expansion term by term: $C_2 = 1 + 0 \\cdot 0 + 0 \\cdot 0 \\cdot 0 = 1$ — the generate term decides alone, exactly as the route reading predicts.',
        'Check the arithmetic it verdicts: $2 + 2 = 4 = 100_2$, so a carry must arrive at position 2 — and the engine pinned this expansion faithful on all 32 two-bit witness rows, this row among them.',
        'Hence the reading: each term is a route — born at 1, born at 0 and walked once, or carried in and walked twice — and when the birth happens at position 1, no walking is needed at all.',
      ], answer: '$C_2 = 1$ on $A = 10$, $B = 10$, $C_0 = 0$: $G_1$ fires alone' },
      { q: 'Walk digit 9 through the one-package BCD→excess-3 converter column by column, and confirm the carry-out stays low.', solution: [
        'Take the wiring: digit $9 = 1001$ on the A inputs, the hard-wired constant $0011$ on the B inputs, and the carry-in tied to 0 — the package is asked exactly $1001 + 0011$.',
        'So, the units column: $1 + 1 + 0 = 2 = 10_2$ — sum bit $s_0 = 0$, and carry $C_1 = 1$ walks left.',
        'Now the twos column: $0 + 1 + 1 = 2 = 10_2$ again — $s_1 = 0$, $C_2 = 1$.',
        'Check the fours column: $0 + 0 + 1 = 1$ — $s_2 = 1$, $C_3 = 0$ — the carry dies here, so the eights column inherits nothing: $1 + 0 + 0 = 1$, giving $s_3 = 1$ and $C_4 = 0$.',
        'Hence the sum word reads $1100$ — the pinned witness $9 \\to 1100$ — and the carry-out is 0: twelve still fits in four bits, so no fifth bit exists to report. The engine pinned all ten digits faithful with the carry low on every one; nine is the largest, and it just fits.',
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
        'Hence the block-level ripple: under the stated model each package is flat inside (three levels) while the seams ripple — the ripple did not die, it changed grain from bits to blocks: the same price at a higher scale.',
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
        'So, price the decimal adder both ways. Built: a 74283-class package for the top adder, another for the bottom, external correction gates, and the board wires stitching the three blocks — the 200/200-pinned composition assembled by hand. Bought: one 82S83 — the same rule, internal look-ahead, zero composition wires. Buying wins as soon as the composition crosses a package boundary at all, and this composition always crosses: one package beats two-plus-glue in both outside currencies at once.',
        'Now the PLA: the 82S100 offers 16 inputs × 48 product terms × 8 outputs — not one function but a programmable AND–OR plane. For a function that is not a census row, the gate-wiring alternative is a scatter of small-scale packages plus the external wires between them; one PLA package replaces the scatter outright, provided the Σ-lists fit the pinned 16 × 48 × 8 budget — as 5.4’s $(G_1, G_0)$ pair did, needing only 4 shared product terms and leaving forty-four of the forty-eight spare.',
        'Check the boundaries honestly: if the function is a census row, the dedicated part usually wins — a row is a factory’s optimized verdict, not a programmable compromise; and if the function exceeds 48 product terms, 16 inputs or 8 outputs, the PLA cannot hold it either, and gate-level design returns.',
        'Hence the cost law: buy the row when the function is a row; program the PLA when it is not a row but fits the plane; build with gates only at the margins where neither purchase covers you — and know which currency you are spending: gates inside the boundary, packages and wires outside it.',
      ], answer: 'buy the row; else program the PLA within 16 × 48 × 8; else build' },
    ] },
  ] },
]
