import type { Block } from '../../../src/data/library/types'

// part-dld2R-a.ts — CS RUN 19 swarm, seat 2.R 'Unit 2 Completion Review', chunk a.
// FIRST THIRD: the opening frame; the unit arc in one walk (with the mega-map
// figure); Cross-Seat Map I: the algebra chain — P4(b) -> T5 -> the complement
// of F1 = x'yz' + x'y'z — with Illustration 1 recomputing the chain cold, and
// the recap terms. Every number below is pinned in pins-dld2.txt or derived
// from it in one step; no quiz, no exercises (they live in part c).

function dld2RMegaSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const seats = [
    { x: 11, tag: 'SEAT 2.1', title: 'The Axioms', kw: ['postulates P1-P6', 'NOT·AND·OR order', 'double-exponential census'] },
    { x: 147, tag: 'SEAT 2.2', title: 'The Theorems', kw: ['ladder T1-T6', 'duality mirror', 'De Morgan T5'] },
    { x: 283, tag: 'SEAT 2.3', title: 'The Forms', kw: ['minterms m_i', 'maxterms M_i', 'Sigma/Pi lists'] },
    { x: 419, tag: 'SEAT 2.4', title: 'The Gates', kw: ['16 functions', 'NAND/NOR logic', 'TTL ECL CMOS'] },
  ]
  const flows = [
    { a: 125, b: 147, l1: 'postulates prove', l2: 'the theorem ladder' },
    { a: 261, b: 283, l1: 'De Morgan ties', l2: "m_i to M_i'" },
    { a: 397, b: 419, l1: 'Sigma-lists price', l2: 'the gate networks' },
    { a: 533, b: 555, l1: 'K-maps eat', l2: 'Sigma-lists' },
  ]
  const p: string[] = []
  p.push(`<text x="14" y="25" font-size="13.5" font-weight="700" fill="${ink}" ${halo}>Unit 2 in one walk — four seats, one spine</text>`)
  p.push(`<text x="668" y="25" font-size="12" font-weight="600" fill="${success}" text-anchor="end" ${halo}>every link engine-pinned</text>`)
  for (const s of seats) {
    const cx = s.x + 57
    p.push(`<rect x="${s.x}" y="44" width="114" height="104" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.3"/>`)
    p.push(`<text x="${cx}" y="63" font-size="12" font-weight="700" fill="${accent}" text-anchor="middle" ${halo}>${s.tag}</text>`)
    p.push(`<text x="${cx}" y="83" font-size="13.5" font-weight="700" fill="${ink}" text-anchor="middle" ${halo}>${s.title}</text>`)
    for (let i = 0; i < 3; i++) p.push(`<text x="${cx}" y="${103 + i * 18}" font-size="12" fill="${ink}" text-anchor="middle" ${halo}>${s.kw[i]}</text>`)
  }
  p.push(`<rect x="555" y="44" width="114" height="104" rx="8" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.3" stroke-dasharray="6 3"/>`)
  p.push(`<text x="612" y="63" font-size="12" font-weight="700" fill="${accent2}" text-anchor="middle" ${halo}>CHAPTER 3</text>`)
  p.push(`<text x="612" y="83" font-size="13.5" font-weight="700" fill="${ink}" text-anchor="middle" ${halo}>Minimization</text>`)
  const kw3 = ['Karnaugh maps', 'consensus by eye', 'fewest literals']
  for (let i = 0; i < 3; i++) p.push(`<text x="612" y="${103 + i * 18}" font-size="12" fill="${ink}" text-anchor="middle" ${halo}>${kw3[i]}</text>`)
  for (let f = 0; f < flows.length; f++) {
    const g = flows[f]
    const col = f === flows.length - 1 ? accent2 : accent
    p.push(`<line x1="${g.a + 2}" y1="96" x2="${g.b - 8}" y2="96" stroke="${col}" stroke-width="1.6"/>`)
    p.push(`<polygon points="${g.b - 8},92.6 ${g.b - 8},99.4 ${g.b - 1.5},96" fill="${col}"/>`)
    const c = (g.a + g.b) / 2
    p.push(`<line x1="${c}" y1="104" x2="${c}" y2="165" stroke="${muted}" stroke-width="1" stroke-dasharray="2 3"/>`)
    p.push(`<text x="${c}" y="178" font-size="12" fill="${ink}" text-anchor="middle" ${halo}>${g.l1}</text>`)
    p.push(`<text x="${c}" y="193" font-size="12" fill="${ink}" text-anchor="middle" ${halo}>${g.l2}</text>`)
  }
  p.push(`<path d="M 204 150 C 204 252, 476 252, 476 150" fill="none" stroke="${accent2}" stroke-width="1.6" stroke-dasharray="7 4"/>`)
  p.push(`<circle cx="204" cy="152" r="3" fill="${accent2}"/>`)
  p.push(`<polygon points="471.5,162 480.5,162 476,149" fill="${accent2}"/>`)
  p.push(`<text x="340" y="243" font-size="12" font-weight="600" fill="${accent2}" text-anchor="middle" ${halo}>De Morgan rides the bubbles</text>`)
  p.push(`<text x="14" y="268" font-size="12" fill="${muted}" ${halo}>Solid arrows carry each seat's gift to the next; the dashed arc is the unit's deepest shortcut:</text>`)
  p.push(`<text x="14" y="285" font-size="12" fill="${muted}" ${halo}>T5's (xy)' = x' + y' is the engine inside every NAND bubble — and the K-maps of chapter 3 eat the Sigma-lists.</text>`)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 300" role="img" aria-label="The Unit 2 mega-map: four seat boxes left to right — 2.1 The Axioms with postulates P1-P6, NOT-AND-OR order and the double-exponential census; 2.2 The Theorems with ladder T1-T6, the duality mirror and De Morgan T5; 2.3 The Forms with minterms m_i, maxterms M_i and Sigma/Pi lists; 2.4 The Gates with the 16 functions, NAND/NOR logic and the TTL ECL CMOS families — with arrows labeled postulates prove the theorem ladder, De Morgan ties m_i to M_i', Sigma-lists price the gate networks, and K-maps eat Sigma-lists into a dashed Chapter 3 Minimization box, plus a dashed arc from seat 2.2 to seat 2.4 labeled De Morgan rides the bubbles." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks2Ra: Block[] = [
  { kind: 'heading', text: '2.R Unit 2 Completion Review' },

  {
    kind: 'para',
    text: "Chapter 1 closed with a promissory note — representation was the rehearsal, and the performance would begin when two levels learned to reason — and Unit 2 paid it across four seats, from algebra's postulates to silicon's catalogs. Seat 2.1 wrote the law: Huntington's postulates on $B = \\{0, 1\\}$, both distributive laws included, and the precedence discipline that gives every unparenthesized expression exactly one reading. Seat 2.2 built the craft that law licenses — a six-rung theorem ladder, the duality mirror, De Morgan's bar-crossing pair, and the simplifiers that turn algebra into savings. Seat 2.3 coined the vocabulary — minterms, maxterms, Σ-lists and Π-lists, the canonical spellings every truth table wears. Seat 2.4 delivered the physics: sixteen two-variable functions, the gate columns that realize them, NAND and NOR universality, and the TTL, ECL and CMOS families that ship the algebra as numbered parts. The unit's plot in one line — the postulates license the algebra, the theorems are the craft, the canonical forms are the vocabulary, the gates are the physics — and this review walks that plot once before it audits it.",
  },

  { kind: 'heading', text: 'The Unit Arc in One Walk' },

  {
    kind: 'para',
    text: "The first movement runs from law to craft. Seat 2.1 asked what Boolean algebra stands on and answered with six postulates — closure, identity, commutativity, the distributive pair, complement, and the existence of two distinct elements — asserting nothing the engine did not pin on $B = \\{0, 1\\}$, and counting the landscape with the census $2^{2^n}$: 16 functions of two variables, 256 of three, 65,536 of four. Seat 2.2 spent that license. Every rung of the ladder — idempotence T1, domination T2, involution T3, associativity T4, De Morgan T5, absorption T6 — was derived from the postulates alone, with perfect induction standing guard: on a two-element domain, checking every row of the table is a complete proof, not a spot check. Above the ladder hung the duality principle, promising every theorem a mirror twin for one proof's price, and beside it worked the simplifiers — $x + x'y = x + y$ collapsing 3 literals to 2, the consensus theorem $xy + x'z + yz = xy + x'z$ collapsing 6 to 4 — that chapter 3 will industrialize into map methods.",
  },

  {
    kind: 'para',
    text: "The second movement turns craft into vocabulary. Seat 2.3 named the two canonical spellings a function wears: the minterm sum, each product term true on exactly one row with variables unprimed where the row's bit is 1, and the maxterm product, each sum factor false on exactly one row with variables unprimed where the bit is 0. The bridge $m_i = M_i'$ — engine-checked on all 64 three-variable pairs — is De Morgan wearing canonical clothes, and it lets one function be named by its ones or by its zeros: $F = \\Sigma(1,3,5)$ is equally $F = \\Pi(0,2,4,6,7)$, and complementing $F$ reduces to swapping the lists. The seat was equally honest about price. The standard form $xy + x'z$ carries 4 literals in 3 gate terms; blown up canonically the same function demands 12 literals, four ANDs and an OR. And the dual $(x+y)(x'+z)$ — which reads 0 at row 001 where $G$ reads 1 — stands as the seat's warning that a tidy product of sums is not automatically a POS of your function.",
  },

  {
    kind: 'para',
    text: "The final movement is physics. Seat 2.4 counted the sixteen two-variable functions — two constants, two transfers, two complements, ten binary-operator functions — and matched the useful ones to gate columns: AND $[0,0,0,1]$, OR $[0,1,1,1]$, NAND $[1,1,1,0]$, NOR $[1,0,0,0]$, XOR $[0,1,1,0]$, XNOR $[1,0,0,1]$. Universality crowned NAND and NOR: NOT costs one gate, AND two, OR three, the 4-NAND construction delivers XOR, and the 8-NAND census of $xy + x'z$ re-wired a standard form wholesale. XOR collected its identity set — $x \\oplus 0 = x$, $x \\oplus 1 = x'$, $x \\oplus x = 0$, $x \\oplus x' = 1$ — and cascaded into the parity law, $a \\oplus b \\oplus c = 1$ exactly when the ones count odd. Then the IC families priced the physics in typicals — TTL's 3.5 V high and 0.2 V low at Vcc = 5 V, ECL's −0.8 V, CMOS riding VDD from 3 V to 15 V. But the arc's real plot is the contributions: seat 2.2's De Morgan is the engine inside seat 2.4's NAND bubbles, and seat 2.3's Σ-lists are exactly what chapter 3's Karnaugh maps will eat. One frame holds the whole walk:",
  },

  {
    kind: 'figure',
    caption: "The Unit 2 mega-map: the four seats left to right — 2.1 The Axioms, 2.2 The Theorems, 2.3 The Forms, 2.4 The Gates — each carrying its keyword contributions; the solid arrows are labeled with what flows between seats, the dashed arc carries De Morgan from seat 2.2 into seat 2.4's NAND bubbles, and the final arrow hands the Σ-lists to chapter 3's minimization, where Karnaugh maps eat them.",
    svg: dld2RMegaSvg(),
  },

  {
    kind: 'para',
    text: "The map's order is not decoration — each seat borrows from its predecessors and lends to its successors, and the review keeps pulling those seams taut. The postulates of 2.1 are the license every later proof cites; De Morgan from 2.2 is what lets 2.3 read one table two ways, by its ones as a Σ-list or by its zeros as a Π-list; the literal counts of 2.3 are what price 2.4's gate networks, four literals against twelve. Even the census numbers chain: 2.1's $2^{2^n}$ counted the sixteen two-variable functions that 2.4's census then classified, and the 256 three-variable functions that 2.3's minterm dictionary must be ready to name. When the self-test arrives at the unit's end, test the connections first — the seams are where the marks leak.",
  },

  { kind: 'heading', text: 'The Cross-Seat Map I: The Algebra Chain' },

  {
    kind: 'para',
    text: "A completion review in this house does not recite seats in isolation; it walks chains across them, because understanding lives in the seams. The first chain is pure algebra — one postulate, one theorem, one construction, each feeding the next, every link engine-pinned. The postulate is P4(b), the distributive mirror; the theorem is T5, De Morgan's pair; the construction is the complement of seat 2.2's witness $F_1 = x'yz' + x'y'z$. And the chain closes into a loop: the postulate that opens it also compresses its final answer. Walk it slowly once here — then rebuild it from memory in Illustration 1, because a chain you can recompute cold is a chain you own.",
  },

  {
    kind: 'para',
    text: "Begin at the postulate. P4(a) is the distributive law ordinary algebra also owns, $x(y+z) = xy + xz$; P4(b) is the one it does not: $x + yz = (x+y)(x+z)$. Try the mirror in arithmetic — $1 + 2 \\times 3 = 7$ while $(1+2)(1+3) = 12$ — and it collapses; try it on $B = \\{0,1\\}$, row by row, and it holds, pinned True by the engine. The mirror matters downstream because it certifies OR and AND as genuine peers, each distributing over the other — which is why product-of-sums shapes are first-class citizens of this algebra rather than awkward guests. A sum can always be refactored into a product of sums, and a product of sums sharing a literal can always collapse back: $(x+y)(x+z) = x + yz$. File that collapse away; it returns at the chain's end to close the loop.",
  },

  {
    kind: 'para',
    text: "Climb to the theorem. T5 is De Morgan's pair, $(x+y)' = x'y'$ and $(xy)' = x' + y'$: the complement of a sum is the product of the complements, and the complement of a product is the sum of the complements. When a bar crosses an operator the operator swaps, and every literal beneath it flips. The three-variable forms ride associativity T4 up from the pair — $(A+B+C)' = ((A+B)+C)' = (A+B)'C' = A'B'C'$, with the dual $(ABC)' = A'+B'+C'$ — and both are pinned True on all 8 rows. The pair's two directions are also the two halves of seat 2.3's bridge: $m_i' = M_i$ is the product form running on a minterm, $M_i' = m_i$ is the sum form running on a maxterm, so the theorem about to complement $F_1$ is the very glue holding Σ and Π together. One law, three costumes — bar-crosser, operator-swap, bridge-builder.",
  },

  {
    kind: 'para',
    text: "Arrive at the construction. Seat 2.2's witness is $F_1 = x'yz' + x'y'z$, column $[0, 1, 1, 0, 0, 0, 0, 0]$ down the rows $xyz = 000$ to $111$ — ones at rows 1 and 2, exactly where $x = 0$ and precisely one of $y, z$ is 1. Complementing a function offers two routes, and the unit insists both be owned. Route (i) flips the column value by value and predicts $[1, 0, 0, 1, 1, 1, 1, 1]$; route (ii) pushes the bar through the formula with De Morgan alone. The derivation below runs route (ii) move by move — watch the shapes trade places as the bar descends, a sum of products going in and a product of sums coming out — and the engine has already pinned that the two routes agree on all 8 rows: two computations, one function, no drift. Seat 2.3's vocabulary even names the outcome, for the factors are maxterms $M_1$ and $M_2$, so $F_1' = \\Pi(1,2)$ — a reading the forms chain will cash two sections from now.",
  },

  {
    kind: 'derivation',
    title: "The bar crosses F1 — route (ii), move by move",
    statement: "Complement $F_1 = x'yz' + x'y'z$ with De Morgan's theorems alone, starting from the whole expression under a single bar.",
    steps: [
      { label: "T5(a) — split the sum", formula: "(x'yz' + x'y'z)' = (x'yz')' \\cdot (x'y'z)'", explanation: "The complement of a sum is the product of the complements — one factor per term, and the SOP shape has already become a POS shape before any literal is touched." },
      { label: "De Morgan inside each product", formula: "(x'yz')' = x'' + y' + z'' \\qquad (x'y'z)' = x'' + y'' + z'", explanation: "The three-variable form $(ABC)' = A'+B'+C'$, itself built from T5 and associativity, flips every literal as the bar passes; double bars stand where a literal was already primed." },
      { label: "T3 — clear the double bars", formula: "x'' = x, \\quad y'' = y, \\quad z'' = z", explanation: "Involution returns each twice-complemented literal to itself — which is why a literal that was primed under the bar comes out plain, not primed again." },
    ],
    result: "$F_1' = (x+y'+z)(x+y+z')$ — a product of sums, engine-pinned equal to the flipped column $[1, 0, 0, 1, 1, 1, 1, 1]$ on all 8 rows.",
  },

  {
    kind: 'para',
    text: "Then verify at the rows, because a chain you cannot check is a chain you do not yet own. The flip promises 1 at row 000 — $F_1$'s column opens with 0 — and the product delivers: at $(x, y, z) = (0, 0, 0)$ it reads $(0+1+0)(0+0+1) = 1 \\cdot 1 = 1$. The flip promises 0 at row 001 — one of $F_1$'s own rows — and the product delivers again: at $(0, 0, 1)$ it reads $(0+1+1)(0+0+0) = 1 \\cdot 0 = 0$, the second factor killing the product exactly where the minterm $x'y'z$ fires. Two rows audited by hand, eight pinned by the engine, one answer: postulate, theorem, and construction in agreement — and the same audit, run cold and from memory, is Illustration 1's job.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: "The half-crossed bar — the chain's classic trap",
    text: "The chain's most common failure is a bar that only half crosses. Hasty hands write $(x'yz')' = x' + y' + z'$ — operators swapped, literals spared — but that is the dual move, not the complement: it disagrees with the true $x + y' + z$ exactly where $y = 1$ and $z = 0$, and it would flip $F_1'$ at rows 010 and 110, where the engine would catch it instantly. The rule the chain enforces: every literal flips as the bar passes, and T3 is what turns $x''$ back into $x$ — primed-in comes plain-out, never primed-again. Seat 2.2 boxed this rule as 'the bar must cross every literal'; the review repeats it because examinations bet on it.",
  },

  {
    kind: 'example',
    title: "Illustration 1. Recompute the chain cold: complement F1 = x'yz' + x'y'z by De Morgan alone, then audit the rows where F1 is 1",
    steps: [
      "Take the witness $F_1 = x'yz' + x'y'z$ and put the whole expression under one bar, $F_1' = (x'yz' + x'y'z)'$ — no truth table, no column flip, algebra only, exactly as the chain prescribes.",
      "So, split the sum with T5(a), $(A+B)' = A'B'$: $F_1' = (x'yz')'(x'y'z)'$ — the complement of a sum is now a product of complements, the shape-trade the chain promised.",
      "Now, cross each product with the three-variable form $(ABC)' = A'+B'+C'$: $(x'yz')' = x'' + y' + z''$ and $(x'y'z)' = x'' + y'' + z'$, double bars standing where the literals were already primed.",
      "Check the double bars with T3, $(x')' = x$: $x'' = x$, $y'' = y$ and $z'' = z$, so the factors read $x + y' + z$ and $x + y + z'$ — and note what T3 did, for it is the step hasty hands skip: a literal already primed under the bar comes back plain, so the first factor opens with $x$, never $x'$.",
      "Hence $F_1' = (x+y'+z)(x+y+z')$ — and now audit at rows 001 and 010, the two rows where $F_1 = 1$: the complement must read 0 at both, or the algebra has drifted.",
      "Check row 001, $(x, y, z) = (0, 0, 1)$: the factors give $(0+1+1)(0+0+0) = 1 \\cdot 0 = 0$ — killed by the second factor, exactly where the minterm $x'y'z$ fires.",
      "Check row 010, $(0, 1, 0)$: the first factor reads $(0+0+0) = 0$, because $y = 1$ forces $y' = 0$, so the product is 0 without the second factor mattering — the minterm $x'yz'$ fires here, and the complement goes silent.",
      "Hence the chain holds cold: $F_1' = (x+y'+z)(x+y+z')$, matching the flipped column $[1, 0, 0, 1, 1, 1, 1, 1]$ on all 8 rows — engine-pinned, and identical to what route (i) delivers by flipping values.",
    ],
    answer: "$F_1' = (x+y'+z)(x+y+z')$ — the De Morgan complement, reading 0 at rows 001 and 010 exactly as the flipped column $[1, 0, 0, 1, 1, 1, 1, 1]$ demands.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: "The chain closes: P4(b) collapses its own answer",
    text: "The loop promised at the chain's opening: $F_1' = (x+y'+z)(x+y+z')$ is a product of sums whose two factors share the literal $x$, and shared-literal products of sums are exactly what P4(b) collapses. Run the postulate right-to-left, $(x+A)(x+B) = x + AB$: the factors merge to $x + (y'+z)(y+z')$, the inner product spreads to $y'z' + yz$, and $F_1'$ stands re-spelled as $x + y'z' + yz$ — 6 literals down to 5, the opening postulate compressing the chain's own result. The residue $y'z' + yz$ is the equality pattern of $y$ and $z$ — seat 2.4's XNOR column $[1,0,0,1]$ — and dually $F_1$ itself factors as $x'(yz' + y'z) = x' \\cdot (y \\oplus z)$, seat 2.4's XOR. The algebra chain ends exactly where the physics chain begins.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'postulate', def: "A founding law accepted without proof, because an axiomatic system must start somewhere. Huntington's six license closure, identity, commutativity, both distributives and complement on $B = \\{0, 1\\}$; everything else in the unit was derived from them, never assumed beside them." },
      { term: 'duality', def: "The algebra's mirror symmetry: exchange every $+$ with $\\cdot$ and every 0 with 1 in a true statement, and the result is true again. It delivered each ladder theorem as an (a)/(b) pair for one proof's price — but it is not complementation, because a dual spares every literal while a complement must cross every one." },
      { term: 'minterm', def: "A product term in which every variable appears exactly once, true on exactly one row of the table: row $i$'s minterm $m_i$ carries each variable unprimed where that row's bit is 1. A canonical SOP is a sum of minterms, so $\\Sigma(1,3,5)$ is shorthand for $m_1 + m_3 + m_5$." },
      { term: 'maxterm', def: "A sum term in which every variable appears exactly once, false on exactly one row: row $i$'s maxterm $M_i$ carries each variable unprimed where the bit is 0. A canonical POS is a product of maxterms, and the bridge $m_i = M_i'$ — all 64 checks — is De Morgan restated in canonical vocabulary." },
      { term: 'universal gate', def: "A single gate type from which every Boolean function can be built. NAND qualifies — NOT costs 1 NAND, AND costs 2, OR costs 3, XOR takes 4 — and NOR mirrors the construction; the 8-NAND census of $xy + x'z$ is the receipt for a standard form re-wired wholesale." },
    ],
  },

  {
    kind: 'para',
    text: "One chain down, two to go. The forms chain runs $\\Sigma(1,3,5)$ through both canonical spellings, expands $G = xy + x'z$ to $\\Sigma(1,3,6,7)$, and prices the standard form against the canonical; the physics chain rides XOR from the sixteen-function census through the parity law and on into the IC typicals. Both walks follow, and behind them wait the honest edges — what this unit never claimed — the whole-unit skill inventory, and the self-test, where one function rides every seat's machinery in turn. Carry the five terms above into all of it: they are the unit's working vocabulary, and nothing that follows will pause to re-teach them.",
  },
]
