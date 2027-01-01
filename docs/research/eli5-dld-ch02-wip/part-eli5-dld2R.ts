
// ==================== SEAT 2.R ====================

// ----- part-dld2R-a.ts -----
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.6 6.1 702.7 287.9" role="img" aria-label="The Unit 2 mega-map: four seat boxes left to right — 2.1 The Axioms with postulates P1-P6, NOT-AND-OR order and the double-exponential census; 2.2 The Theorems with ladder T1-T6, the duality mirror and De Morgan T5; 2.3 The Forms with minterms m_i, maxterms M_i and Sigma/Pi lists; 2.4 The Gates with the 16 functions, NAND/NOR logic and the TTL ECL CMOS families — with arrows labeled postulates prove the theorem ladder, De Morgan ties m_i to M_i', Sigma-lists price the gate networks, and K-maps eat Sigma-lists into a dashed Chapter 3 Minimization box, plus a dashed arc from seat 2.2 to seat 2.4 labeled De Morgan rides the bubbles." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks2Ra: Block[] = [
  { kind: 'heading', text: '2.R Unit 2 Completion Review' },

  {
    kind: 'para',
    text: "Think of a school play. First comes the rehearsal. Then comes the show. Unit 1 was the rehearsal. It taught the machine to represent numbers. Unit 2 is the show. It taught two levels — 0 and 1 — to reason. Four seats paid that promise, from algebra's postulates to silicon's catalogs. Seat 2.1 wrote the law. It set down Huntington's postulates on $B = \\{0, 1\\}$ — both distributive laws included. It also gave the precedence discipline, so every unparenthesized expression has exactly one reading. Seat 2.2 built the craft that law licenses. Its tools: a six-rung theorem ladder, the duality mirror, De Morgan's bar-crossing pair, and the simplifiers that turn algebra into savings. Seat 2.3 coined the vocabulary. Its words: minterms, maxterms, Σ-lists and Π-lists — the canonical spellings every truth table wears. Seat 2.4 delivered the physics. It counted sixteen two-variable functions, matched them to gate columns, crowned NAND and NOR as universal, and met the TTL, ECL and CMOS families that ship the algebra as numbered parts. The unit's plot in one line: the postulates license the algebra, the theorems are the craft, the canonical forms are the vocabulary, and the gates are the physics. This review walks that plot once. Then it audits it.",
  },

  { kind: 'heading', text: 'The Unit Arc in One Walk' },

  {
    kind: 'para',
    text: "The first movement runs from law to craft. Seat 2.1 asked a builder's question. What does Boolean algebra stand on? The answer was six postulates — closure, identity, commutativity, the distributive pair, complement, and two distinct elements. Nothing was asserted that the engine did not pin on $B = \\{0, 1\\}$. And the landscape got counted with the census $2^{2^n}$: 16 functions of two variables, 256 of three, 65,536 of four. Seat 2.2 spent that license. Every rung of the ladder — idempotence T1, domination T2, involution T3, associativity T4, De Morgan T5, absorption T6 — was derived from the postulates alone. Perfect induction stood guard the whole time. On a two-element domain, checking every row of the table is a complete proof — not a spot check. Above the ladder hung the duality principle. It promised every theorem a mirror twin for one proof's price. Beside it worked the simplifiers: $x + x'y = x + y$ collapses 3 literals to 2, and the consensus theorem $xy + x'z + yz = xy + x'z$ collapses 6 to 4. Chapter 3 will industrialize those into map methods.",
  },

  {
    kind: 'para',
    text: "The second movement turns craft into vocabulary. Seat 2.3 named the two canonical spellings a function can wear. The minterm sum: each product term is true on exactly one row, with variables unprimed where the row's bit is 1. The maxterm product: each sum factor is false on exactly one row, with variables unprimed where the bit is 0. The bridge $m_i = M_i'$ joins the two — the engine checked all 64 three-variable pairs. It is De Morgan wearing canonical clothes. And it lets one function be named by its ones or by its zeros: $F = \\Sigma(1,3,5)$ is equally $F = \\Pi(0,2,4,6,7)$, and complementing $F$ reduces to swapping the lists. The seat was just as honest about price. The standard form $xy + x'z$ carries 4 literals in 3 gate terms. Blown up canonically, the same function demands 12 literals, four ANDs and an OR. And the dual $(x+y)(x'+z)$ stands as the seat's warning. It reads 0 at row 001 where $G$ reads 1. A tidy product of sums is not automatically a POS of your function.",
  },

  {
    kind: 'para',
    text: "The final movement is physics. Seat 2.4 counted the sixteen two-variable functions — two constants, two transfers, two complements, ten binary-operator functions. Then it matched the useful ones to gate columns: AND $[0,0,0,1]$, OR $[0,1,1,1]$, NAND $[1,1,1,0]$, NOR $[1,0,0,0]$, XOR $[0,1,1,0]$, XNOR $[1,0,0,1]$. Universality crowned NAND and NOR. NOT costs one gate. AND costs two. OR costs three. The 4-NAND construction delivers XOR, and the 8-NAND census of $xy + x'z$ re-wired a standard form wholesale. XOR collected its identity set — $x \\oplus 0 = x$, $x \\oplus 1 = x'$, $x \\oplus x = 0$, $x \\oplus x' = 1$ — and cascaded into the parity law: $a \\oplus b \\oplus c = 1$ exactly when the ones count is odd. Then the IC families priced the physics in typicals. TTL: 3.5 V high, 0.2 V low, at Vcc = 5 V. ECL: −0.8 V. CMOS: riding VDD from 3 V to 15 V. But look at the arc's real plot — the contributions. Seat 2.2's De Morgan is the engine inside seat 2.4's NAND bubbles. Seat 2.3's Σ-lists are exactly what chapter 3's Karnaugh maps will eat. One frame holds the whole walk:",
  },

  {
    kind: 'figure',
    caption: "The Unit 2 mega-map: the four seats left to right — 2.1 The Axioms, 2.2 The Theorems, 2.3 The Forms, 2.4 The Gates — each carrying its keyword contributions; the solid arrows are labeled with what flows between seats, the dashed arc carries De Morgan from seat 2.2 into seat 2.4's NAND bubbles, and the final arrow hands the Σ-lists to chapter 3's minimization, where Karnaugh maps eat them.",
    svg: dld2RMegaSvg(),
  },

  {
    kind: 'para',
    text: "The map's order is not decoration. Each seat borrows from its predecessors and lends to its successors. The review keeps pulling those seams taut. The postulates of 2.1 are the license every later proof cites. De Morgan from 2.2 is what lets 2.3 read one table two ways — by its ones as a Σ-list, or by its zeros as a Π-list. The literal counts of 2.3 are what price 2.4's gate networks: four literals against twelve. Even the census numbers chain. 2.1's $2^{2^n}$ counted the sixteen two-variable functions that 2.4's census then classified. It also counted the 256 three-variable functions that 2.3's minterm dictionary must be ready to name. When the self-test arrives at the unit's end, test the connections first. The seams are where the marks leak.",
  },

  { kind: 'heading', text: 'The Cross-Seat Map I: The Algebra Chain' },

  {
    kind: 'para',
    text: "A completion review in this house does not recite seats in isolation. It walks chains across them. Why? Because understanding lives in the seams — like the joins between railway cars. The first chain is pure algebra. One postulate, one theorem, one construction. Each feeds the next, and every link is engine-pinned. The postulate is P4(b), the distributive mirror. The theorem is T5, De Morgan's pair. The construction is the complement of seat 2.2's witness $F_1 = x'yz' + x'y'z$. And the chain closes into a loop: the postulate that opens it also compresses its final answer. Walk it slowly once here. Then rebuild it from memory in Illustration 1. A chain you can recompute cold is a chain you own.",
  },

  {
    kind: 'para',
    text: "Begin at the postulate. P4(a) is the distributive law ordinary algebra also owns: $x(y+z) = xy + xz$. P4(b) is the one ordinary algebra does not own: $x + yz = (x+y)(x+z)$. Try the mirror in arithmetic — $1 + 2 \\times 3 = 7$ while $(1+2)(1+3) = 12$ — and it collapses. Try it on $B = \\{0,1\\}$, row by row, and it holds — pinned True by the engine. Why does the mirror matter downstream? Because it certifies OR and AND as genuine peers. Each distributes over the other. That is why product-of-sums shapes are first-class citizens here, not awkward guests. A sum can always be refactored into a product of sums. And a product of sums sharing a literal can always collapse back: $(x+y)(x+z) = x + yz$. File that collapse away. It returns at the chain's end to close the loop.",
  },

  {
    kind: 'para',
    text: "Climb to the theorem. T5 is De Morgan's pair: $(x+y)' = x'y'$ and $(xy)' = x' + y'$. Read it plainly. The complement of a sum is the product of the complements. The complement of a product is the sum of the complements. When a bar crosses an operator, the operator swaps. Every literal beneath it flips. The three-variable forms ride associativity T4 up from the pair: $(A+B+C)' = ((A+B)+C)' = (A+B)'C' = A'B'C'$, with the dual $(ABC)' = A'+B'+C'$ — and both are pinned True on all 8 rows. The pair's two directions are also the two halves of seat 2.3's bridge. $m_i' = M_i$ is the product form running on a minterm. $M_i' = m_i$ is the sum form running on a maxterm. So the theorem about to complement $F_1$ is the very glue holding Σ and Π together. One law, three costumes — bar-crosser, operator-swap, bridge-builder.",
  },

  {
    kind: 'para',
    text: "Arrive at the construction. Seat 2.2's witness is $F_1 = x'yz' + x'y'z$. Its column reads $[0, 1, 1, 0, 0, 0, 0, 0]$ down the rows $xyz = 000$ to $111$ — ones at rows 1 and 2, exactly where $x = 0$ and precisely one of $y, z$ is 1. Complementing a function offers two routes, and the unit insists both be owned. Route (i) flips the column value by value and predicts $[1, 0, 0, 1, 1, 1, 1, 1]$. Route (ii) pushes the bar through the formula with De Morgan alone. The derivation below runs route (ii) move by move. Watch the shapes trade places as the bar descends — a sum of products goes in, a product of sums comes out. The engine has already pinned that the two routes agree on all 8 rows: two computations, one function, no drift. Seat 2.3's vocabulary even names the outcome. The factors are maxterms $M_1$ and $M_2$, so $F_1' = \\Pi(1,2)$ — a reading the forms chain will cash two sections from now.",
  },

  {
    kind: 'derivation',
    title: "The bar crosses F1 — route (ii), move by move",
    statement: "Complement $F_1 = x'yz' + x'y'z$ with De Morgan's theorems alone. Start from the whole expression under a single bar.",
    steps: [
      { label: "T5(a) — split the sum", formula: "(x'yz' + x'y'z)' = (x'yz')' \\cdot (x'y'z)'", explanation: "The complement of a sum is the product of the complements — one factor per term. Notice what happened: the SOP shape already became a POS shape before any literal was touched." },
      { label: "De Morgan inside each product", formula: "(x'yz')' = x'' + y' + z'' \\qquad (x'y'z)' = x'' + y'' + z'", explanation: "The three-variable form $(ABC)' = A'+B'+C'$ — itself built from T5 and associativity — flips every literal as the bar passes. Double bars stand where a literal was already primed." },
      { label: "T3 — clear the double bars", formula: "x'' = x, \\quad y'' = y, \\quad z'' = z", explanation: "Involution returns each twice-complemented literal to itself. That is why a literal that was primed under the bar comes out plain, not primed again." },
    ],
    result: "$F_1' = (x+y'+z)(x+y+z')$ — a product of sums, engine-pinned equal to the flipped column $[1, 0, 0, 1, 1, 1, 1, 1]$ on all 8 rows.",
  },

  {
    kind: 'para',
    text: "Then verify at the rows — because a chain you cannot check is a chain you do not yet own. The flip promises 1 at row 000, since $F_1$'s column opens with 0. And the product delivers: at $(x, y, z) = (0, 0, 0)$ it reads $(0+1+0)(0+0+1) = 1 \\cdot 1 = 1$. The flip promises 0 at row 001 — one of $F_1$'s own rows. The product delivers again: at $(0, 0, 1)$ it reads $(0+1+1)(0+0+0) = 1 \\cdot 0 = 0$. The second factor kills the product exactly where the minterm $x'y'z$ fires. So: two rows audited by hand, eight pinned by the engine, one answer. Postulate, theorem, and construction all agree. And the same audit, run cold and from memory, is Illustration 1's job.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: "The half-crossed bar — the chain's classic trap",
    text: "Here is the chain's most common failure: a bar that only half crosses. Hasty hands write $(x'yz')' = x' + y' + z'$ — operators swapped, literals spared. But that is the dual move, not the complement. It disagrees with the true $x + y' + z$ exactly where $y = 1$ and $z = 0$. And it would flip $F_1'$ at rows 010 and 110, where the engine would catch it instantly. The rule the chain enforces: every literal flips as the bar passes. T3 is what turns $x''$ back into $x$ — primed-in comes plain-out, never primed-again. Seat 2.2 boxed this rule as 'the bar must cross every literal'. The review repeats it because examinations bet on it.",
  },

  {
    kind: 'example',
    title: "Illustration 1. Recompute the chain cold: complement F1 = x'yz' + x'y'z by De Morgan alone, then audit the rows where F1 is 1",
    steps: [
      "Take the witness $F_1 = x'yz' + x'y'z$ and put the whole expression under one bar: $F_1' = (x'yz' + x'y'z)'$. No truth table. No column flip. Algebra only — exactly as the chain prescribes.",
      "So, split the sum with T5(a), $(A+B)' = A'B'$: $F_1' = (x'yz')'(x'y'z)'$. The complement of a sum is now a product of complements — the shape-trade the chain promised.",
      "Now, cross each product with the three-variable form $(ABC)' = A'+B'+C'$: $(x'yz')' = x'' + y' + z''$ and $(x'y'z)' = x'' + y'' + z'$ — double bars standing where the literals were already primed.",
      "Check the double bars with T3, $(x')' = x$: $x'' = x$, $y'' = y$ and $z'' = z$. The factors read $x + y' + z$ and $x + y + z'$. Note what T3 did — it is the step hasty hands skip: a literal already primed under the bar comes back plain, so the first factor opens with $x$, never $x'$.",
      "Hence $F_1' = (x+y'+z)(x+y+z')$ — and now audit at rows 001 and 010, the two rows where $F_1 = 1$. The complement must read 0 at both, or the algebra has drifted.",
      "Check row 001, $(x, y, z) = (0, 0, 1)$: the factors give $(0+1+1)(0+0+0) = 1 \\cdot 0 = 0$ — killed by the second factor, exactly where the minterm $x'y'z$ fires.",
      "Check row 010, $(0, 1, 0)$: the first factor reads $(0+0+0) = 0$, because $y = 1$ forces $y' = 0$. The product is 0 without the second factor mattering — the minterm $x'yz'$ fires here, and the complement goes silent.",
      "Hence the chain holds cold: $F_1' = (x+y'+z)(x+y+z')$, matching the flipped column $[1, 0, 0, 1, 1, 1, 1, 1]$ on all 8 rows — engine-pinned, and identical to what route (i) delivers by flipping values.",
    ],
    answer: "$F_1' = (x+y'+z)(x+y+z')$ — the De Morgan complement, reading 0 at rows 001 and 010 exactly as the flipped column $[1, 0, 0, 1, 1, 1, 1, 1]$ demands.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: "The chain closes: P4(b) collapses its own answer",
    text: "Here is the loop promised at the chain's opening. $F_1' = (x+y'+z)(x+y+z')$ is a product of sums whose two factors share the literal $x$. And shared-literal products of sums are exactly what P4(b) collapses. Run the postulate right-to-left, $(x+A)(x+B) = x + AB$: the factors merge to $x + (y'+z)(y+z')$, the inner product spreads to $y'z' + yz$, and $F_1'$ stands re-spelled as $x + y'z' + yz$ — 6 literals down to 5. The opening postulate compressed the chain's own result. The residue $y'z' + yz$ is the equality pattern of $y$ and $z$ — seat 2.4's XNOR column $[1,0,0,1]$. And dually, $F_1$ itself factors as $x'(yz' + y'z) = x' \\cdot (y \\oplus z)$, seat 2.4's XOR. The algebra chain ends exactly where the physics chain begins.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'postulate', def: "A founding law accepted without proof — because an axiomatic system must start somewhere. Huntington's six license closure, identity, commutativity, both distributives and complement on $B = \\{0, 1\\}$. Everything else in the unit was derived from them, never assumed beside them." },
      { term: 'duality', def: "The algebra's mirror symmetry: exchange every $+$ with $\\cdot$ and every 0 with 1 in a true statement, and the result is true again. It delivered each ladder theorem as an (a)/(b) pair for one proof's price. But duality is not complementation — a dual spares every literal, while a complement must cross every one." },
      { term: 'minterm', def: "A product term in which every variable appears exactly once, true on exactly one row of the table: row $i$'s minterm $m_i$ carries each variable unprimed where that row's bit is 1. A canonical SOP is a sum of minterms, so $\\Sigma(1,3,5)$ is shorthand for $m_1 + m_3 + m_5$. In five-year-old words: a **minterm** is a little AND sentence that wakes up for its own row alone and sleeps through every other row." },
      { term: 'maxterm', def: "A sum term in which every variable appears exactly once, false on exactly one row: row $i$'s maxterm $M_i$ carries each variable unprimed where the bit is 0. A canonical POS is a product of maxterms, and the bridge $m_i = M_i'$ — all 64 checks — is De Morgan restated in canonical vocabulary. In five-year-old words: a **maxterm** is a little OR sentence that nods off for its own row alone and stays awake on every other row." },
      { term: 'universal gate', def: "A single gate type from which every Boolean function can be built. NAND qualifies — NOT costs 1 NAND, AND costs 2, OR costs 3, XOR takes 4 — and NOR mirrors the construction. The 8-NAND census of $xy + x'z$ is the receipt for a standard form re-wired wholesale." },
    ],
  },

  {
    kind: 'para',
    text: "One chain down, two to go. The forms chain runs $\\Sigma(1,3,5)$ through both canonical spellings, expands $G = xy + x'z$ to $\\Sigma(1,3,6,7)$, and prices the standard form against the canonical. The physics chain rides XOR from the sixteen-function census through the parity law and on into the IC typicals. Both walks follow. Behind them wait the honest edges — what this unit never claimed — the whole-unit skill inventory, and the self-test, where one function rides every seat's machinery in turn. Carry the five terms above into all of it. They are the unit's working vocabulary. Nothing that follows will pause to re-teach them.",
  },
]

// ----- part-dld2R-b.ts -----
function dld2RFloorsSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669', danger = '#dc2626'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const item = (x: number, y: number, mark: string, markColor: string, main: string, sub: string) =>
    `<text x="${x}" y="${y}" font-size="13" font-weight="700" fill="${markColor}" ${halo}>${mark}</text>` +
    `<text x="${x + 16}" y="${y}" font-size="13" font-weight="600" fill="${ink}" ${halo}>${main}</text>` +
    `<text x="${x + 16}" y="${y + 17}" font-size="12" font-weight="400" fill="${muted}" ${halo}>${sub}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 320" role="img" aria-label="The honest floors of Unit 2 as two ledgers. Left, verified outright: every identity by perfect induction on every row, the m_i equals M_i prime bridge on all 64 checks, the 4-NAND XOR on all 4 rows, the parity law on all 8 rows, and the cost census of 4 versus 12 literals. Right, named but not climbed: Karnaugh maps and multi-level optimization belong to chapter 3, gate delays and timing to chapter 3 and beyond, implication and inhibition are logic without silicon, and the physics beneath the IC typicals remains datasheet guarantees rather than derived laws." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>The honest floors of Unit 2 — two ledgers, filed side by side</text>
  <rect x="18" y="40" width="314" height="266" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"/>
  <text x="175" y="64" text-anchor="middle" font-size="14" font-weight="700" fill="${success}" ${halo}>VERIFIED OUTRIGHT</text>
  <line x1="34" y1="76" x2="316" y2="76" stroke="${success}" stroke-width="1" stroke-opacity="0.5"/>
  ${item(36, 100, '✓', success, 'every identity, every row', 'perfect induction: P4(b), T5, consensus')}
  ${item(36, 142, '✓', success, "m_i = M_i' on all 64 checks", 'every minterm–maxterm pair, i = 0…7')}
  ${item(36, 184, '✓', success, 'the 4-NAND XOR, all 4 rows', 'engine-checked 4-gate construction')}
  ${item(36, 226, '✓', success, 'parity a XOR b XOR c = 1 on odd rows', 'engine-checked on all 8 rows of abc')}
  ${item(36, 268, '✓', success, 'cost census: 4 vs 12 literals', 'G: 3 gate terms vs 4 AND + 1 OR')}
  <rect x="348" y="40" width="314" height="266" rx="8" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.5"/>
  <text x="505" y="64" text-anchor="middle" font-size="14" font-weight="700" fill="${warn}" ${halo}>NAMED, NOT CLIMBED</text>
  <line x1="364" y1="76" x2="646" y2="76" stroke="${warn}" stroke-width="1" stroke-opacity="0.5"/>
  ${item(366, 100, '→', warn, 'Karnaugh maps', 'systematic minimization → ch.3')}
  ${item(366, 142, '→', warn, 'multi-level optimization', 'only two-level forms priced → ch.3')}
  ${item(366, 184, '→', warn, 'gate delays and timing', 'the analog floor owns them → ch.3+')}
  ${item(366, 226, '→', warn, 'implication and inhibition', 'named in the census — logic, not silicon')}
  ${item(366, 268, '→', warn, 'the physics beneath the typicals', 'datasheet guarantees, not derived laws')}
</svg>`
}

export const blocks2Rb: Block[] = [
  { kind: 'heading', text: 'The Cross-Seat Map II: The Forms Chain' },

  { kind: 'para', text: "The first chain followed a single identity through the algebra. The second follows a single column through the wardrobe. Seat 2.3's pinned witness $F$ carries the column $[0,1,0,1,0,1,0,0]$ over $xyz = 000\\ldots111$. And the forms machinery dresses that one column two ways at once. Read the ones — rows 1, 3, 5 — and the census dictionary names a minterm for each: $m_1 = x'y'z$, $m_3 = x'yz$, $m_5 = xy'z$. So $F = x'y'z + x'yz + xy'z = \\Sigma(1,3,5)$. Now read the zeros — rows 0, 2, 4, 6, 7 — and the same dictionary names a maxterm for each, giving $F = \\Pi(0,2,4,6,7)$: one OR factor per silent row. The engine certified the two dresses equal on all eight rows. Nothing about the function changed in between. The column is the function. The forms are costumes. The row-number dictionary is the dressing room." },

  { kind: 'para', text: "The chain's second link runs the wardrobe in reverse — from economy dress back up to canonical. The standard form $G = xy + x'z$ is the expression consensus left behind after trimming $xy + x'z + yz$. It carries only 4 literals in 3 gate terms, because $xy$ drops $z$ and $x'z$ drops $y$. The expansion law re-inflates it at no cost to the column. Multiply by $(z + z')$ and $(y + y')$ — both equal 1 by the complement law P5(a), so the multiplication changes nothing — then spread. Four full products result. Each carries all three variables. So each is a minterm that announces its own row:" },

  { kind: 'equation', latex: "G = xy + x'z = xy(z + z') + x'z(y + y') = xyz + xyz' + x'yz + x'y'z = \\Sigma(1,3,6,7)", note: "The expansion law on the standard form: inserting the missing variables as (v + v') costs nothing — the engine pins G's column at [0,1,0,1,0,0,1,1] before and after — and the canonical dress prices at 12 literals in 4 AND gates plus 1 OR, against 4 literals and 3 gate terms for the standard form." },

  { kind: 'para', text: "The third link is the complement, and it is what glues the two readings into one machinery. De Morgan on $G$ runs the bar across both operators at once: $G' = (xy + x'z)' = (xy)'(x'z)' = (x'+y')(x+z')$ — engine-verified equal to $1 - G$ on all 8 rows. The tempting shortcut — dualizing into $(x+y)(x'+z)$ — fails the very next check. At row 001 the true $G$ reads 1 while the dual reads 0. So the dual is a different function, not a POS of $G$. The honest glue is elsewhere — in the bridge $m_i = M_i'$ that the engine checked on all 64 minterm–maxterm pairs. Complementing a minterm yields the maxterm of the same index. Complementing a function flips its column: ones trade places with zeros, and so the two row lists trade places with each other —" },

  { kind: 'equation', latex: "F = \\Sigma(1,3,5) = \\Pi(0,2,4,6,7) \\qquad\\Rightarrow\\qquad F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)", note: "The list-swap law on the witness: the one-list of F becomes the Π-list of F', and the zero-list of F becomes the Σ-list of F' — two canonical costumes for each of the two functions, all four readings engine-verified on the 8 rows." },

  { kind: 'para', text: "Run the links together and seat 2.3 compresses to four moves on lists. Canonicalize: insert $(v + v')$, spread, collect. Complement: swap the lists — or run De Morgan term by term; the two routes meet at the same answer, which is precisely what the 64-check bridge certifies. Read a POS: go to the zero rows, never to the dual. Price: count literals and gate terms, and expect the canonical form to cost more — 12 against 4, four ANDs and an OR against two ANDs and an OR — because uniformity is a purchase, not a gift. Every exercise the seat posed was one of these four moves, or a short chain of them. And chapter 3's maps are drawn directly from these lists. The bookkeeping done here is the map method's front half." },

  { kind: 'callout', tone: 'insight', title: 'One column, four moves', text: "The forms chain, one sentence per move. Expand: $xy + x'z \\to \\Sigma(1,3,6,7)$ by inserting $(z+z')$ and $(y+y')$. Complement: the lists swap — $\\Sigma(1,3,5)$ and $\\Pi(0,2,4,6,7)$ trading owners between $F$ and $F'$. Read zeros for a POS: the dual $(x+y)(x'+z)$ is a different function, disqualified at row 001. Price: 4 literals and 3 gate terms against 12 literals and 4 AND + 1 OR. Four moves, one column, and no algebra beyond what seat 2.2 already licensed." },

  { kind: 'example', title: "Illustration 2. Read both canonical forms of a fresh column, cold.", steps: [
    "Take a fresh witness $H$, given only by its column $[1,0,1,0,0,1,0,1]$ over $xyz = 000\\ldots111$. No expression. No hint. Exactly the way a truth table hands a function to an engineer.",
    "So, read the ones: rows 0, 2, 5, 7 carry $H = 1$, and the census dictionary names each — $m_0 = x'y'z'$ on row 000, $m_2 = x'yz'$ on row 010, $m_5 = xy'z$ on row 101, $m_7 = xyz$ on row 111.",
    "Hence the canonical SOP, one minterm per one-row: $H = \\Sigma(0,2,5,7) = x'y'z' + x'yz' + xy'z + xyz$ — four terms of three literals each, 12 in all.",
    "Now, read the zeros: rows 1, 3, 4, 6 carry $H = 0$, and the mirror rule names each maxterm — a literal stands unprimed where the row's bit is 0 and primed where it is 1: $M_1 = x + y + z'$, $M_3 = x + y' + z'$, $M_4 = x' + y + z$, $M_6 = x' + y' + z$.",
    "Hence the canonical POS, one maxterm per zero-row: $H = \\Pi(1,3,4,6) = (x+y+z')(x+y'+z')(x'+y+z)(x'+y'+z)$.",
    "Check one row each way, as the engine would. Row 010 must read 1, and $m_2 = x'yz' = 1 \\cdot 1 \\cdot 1 = 1$ wakes — the only minterm that can, since each of the other three dies on some literal at 010. Row 001 must read 0, and $M_1 = x + y + z' = 0 + 0 + 0 = 0$ — one dead factor kills the whole product, exactly as the column demands.",
  ], answer: "$H = \\Sigma(0,2,5,7) = x'y'z' + x'yz' + xy'z + xyz = \\Pi(1,3,4,6)$ — both canonical forms read off one column, with no algebra at all." },

  { kind: 'para', text: "The Illustration cashes the bridge for free. The same column hands over the complement by list arithmetic alone — $H' = \\Sigma(1,3,4,6) = \\Pi(0,2,5,7)$. And nothing about $H$ was special. Any of the 256 three-variable columns that seat 2.1's census counted submits to the same two readings. That is why the Σ/Π vocabulary — not any particular expression — is the seat's real product. One column, two canonical dresses, and the complement wearing the other's lists." },

  { kind: 'heading', text: 'The Cross-Seat Map III: The Physics Chain' },

  { kind: 'para', text: "The third chain runs from a census column to a powered chip. Seat 2.4's census of the sixteen two-variable functions — 2 constants, 2 transfers, 2 complements, 10 binary-operator functions — is a taxonomy of columns. And one column in it has been walking through the whole book: $[0,1,1,0]$, the XOR. Seat 2.1 pinned its algebraic spelling, $x'y + xy'$, equal on all 4 rows. Seat 1.5 used it — before it ever had a gate's name — as the parity computer. Now the physics chain asks the manufacturer's question: which columns are worth silicon? The parts shelf answers with exactly eight operators: two unary (the buffer and the NOT) and six binary (AND, OR, NAND, NOR, XOR, XNOR). The census's remaining named inhabitants, the implication and inhibition pairs among them, stay what the census made them — well-defined columns on paper, unstocked." },

  { kind: 'para', text: "Universality is what makes the shelf feel smaller than it is. NAND alone reproduces the whole inventory — NOT from 1 NAND, AND from 2, OR from 3 — with the NOR mirror running the same trick in mirror image. Even the census's most interesting column costs only four gates: $n_1 = \\mathrm{NAND}(a,b)$, then $n_2 = \\mathrm{NAND}(a,n_1)$ and $n_3 = \\mathrm{NAND}(n_1,b)$, then $\\mathrm{out} = \\mathrm{NAND}(n_2,n_3)$ — a construction the engine certified equal to $a \\oplus b$ on all 4 rows. Price the forms chain's own witness the same way and the NAND census for $F = xy + x'z$ reads 8 gates: one for the inverter, two for each AND, three for the OR. The two chains meet exactly here. A function the previous section dressed in Σ and Π is now a bill of parts. And the bill is what a design lab actually pays." },

  { kind: 'para', text: "The XOR identities — $x \\oplus 0 = x$, $x \\oplus 1 = x'$, $x \\oplus x = 0$, $x \\oplus x' = 1$, all four engine-verified — are what let XOR cascade. And the cascade is the parity law: $a \\oplus b \\oplus c = 1$ exactly on the rows carrying an odd number of ones — engine-checked on all 8 rows of $abc$, and true at any width. That closes a loop unit 1 opened. Seat 1.5's parity bit — even parity computed as 1 on the 5 ones of the pinned byte 0x4F — was XOR work all along: one gate per bit position. And the discipline that keeps those gates' outputs readable is unit 1's electronics floor. The typical levels a family prints are the raw material of seat 1.7's noise-margin arithmetic, and the unit pinned them for all three families." },

  { kind: 'table', caption: "The IC-family typicals as pinned in seat 2.4 — manufacturer's typical values, the raw inputs to seat 1.7's margin arithmetic.", head: ['family', 'logic-1 typical', 'logic-0 typical', 'series witness'], rows: [
    ['TTL', 'H = 3.5 V', 'L = 0.2 V (at Vcc = 5 V)', '7400 quad 2-input NAND · 7404 hex inverter'],
    ['ECL', 'H = −0.8 V', 'L = −1.6 V', '10000 series · 10102 quad 2-input NOR'],
    ['CMOS', 'H = VDD', 'L = 0 V (VDD = 3–15 V)', '4000 series'],
  ] },

  { kind: 'para', text: "Two honesty notes complete the chain. First, the levels above are typicals — manufacturer's numbers, quoted rather than derived. Seat 1.7's margins are computed from the guaranteed extremes, and the physics beneath both belongs to the analog shelf. Second, the census counted functions of abstract bits while the shelf sells voltages. The translation between the two is the logic convention. Positive logic reads the higher voltage as 1. Negative logic reads it as 0. The very same physical device is an AND gate in one convention and an OR gate in the other — the columns $[0,0,0,1]$ and $[0,1,1,1]$ are two readings of one piece of silicon. Census, shelf and convention together close the chain: what may be computed, what may be bought, and how the two are wired together." },

  { kind: 'heading', text: 'The Honest Edges: What Unit 2 Did NOT Claim' },

  { kind: 'callout', tone: 'warn', title: 'The audit question every completion review asks', text: "For each sentence a unit prints, ask one question: was it verified outright, or only named with a signpost? Unit 2's ledger is sharp. Verified outright: every identity by perfect induction on every row, the $m_i = M_i'$ bridge on all 64 checks, the 4-NAND XOR on all rows, the parity law on 8 rows, and the cost census of 4 against 12 literals. Named but not climbed: Karnaugh maps and multi-level optimization (chapter 3), gate delays and timing (chapter 3 and beyond), implication and inhibition (logic, not silicon), and the physics beneath the IC typicals (the analog shelf)." },

  { kind: 'para', text: "The biggest unclaimed territory is minimization. Every simplification the unit performed was done by hand — absorption $x + xy = x$, the redundancy family $x + x'y = x + y$, consensus $xy + x'z + yz = xy + x'z$. Each was applied because a pattern happened to be recognized — never because a procedure searched for it. Nothing in the unit establishes that the 4-literal $xy + x'z$ is the cheapest form of $G$. The engine verified it equal to its input and cheaper. But no systematic hunt for cheaper was ever conducted. That hunt is chapter 3's map method. The Karnaugh map takes the very Σ lists this unit built, lays them out so that combinable minterms sit adjacent, and turns list arithmetic into a visual search for the largest combinable blocks." },

  { kind: 'para', text: "The second and third edges are edges of scope. The unit priced only two-level forms — SOP and POS, with literal counts and gate counts like 4 against 12. It never touched multi-level optimization: the art of factoring circuits into deeper trees that trade delay for gates. That craft begins in chapter 3. And the unit said nothing about time. No gate delay was assigned, no path timed, no hazard named. Chapter 1's electronics floor owns the analog side — the typicals above are quoted, not derived — and the dynamics of real gates ride with chapter 3's combinational circuits and the sequential chapters beyond them. A unit that verified everything it printed still printed only part of the story. Knowing which part is the reader's armor." },

  { kind: 'para', text: "The fourth edge is inside the census itself. The sixteen-function census named implication and inhibition — four of its ten binary-operator functions — and then declined to stock them. No gate symbol. No IC series witness. No NAND construction. The parts shelf sells only the eight operators worth gates: the two unary and six binary of the physics chain. The other named columns remain legitimate functions, with algebra and truth tables of their own — useful in logic and in the theory of inference, but not silicon. Naming a function and building it are different claims. The census made exactly the first. That is why the count of sixteen and the count of eight both stand in the pins — honestly different numbers for honestly different claims." },

  { kind: 'para', text: "What the unit did claim, it verified outright — by perfect induction, every row, every time. The full ledger: the Huntington postulates and theorems T1–T6 checked row by row on $B = \\{0,1\\}$; the simplification family and consensus on all their rows; the $m_i = M_i'$ bridge on all 64 minterm–maxterm pairs; $G' = (x'+y')(x+z')$ equal to $1 - G$ on all 8 rows, with the dual $(x+y)(x'+z)$ refuted at row 001; all four XOR identities; the 4-NAND construction equal to XOR on all 4 rows; the parity law on all 8 rows; and the cost census, 4 literals against 12. The figure files the two ledgers side by side — the green floor the unit stands on, and the amber signposts marking where the next chapters begin." },

  { kind: 'figure', caption: "The honest floors of Unit 2, filed side by side: the green ledger lists what was verified outright — identities by perfect induction, the 64-check m_i = M_i' bridge, the 4-NAND XOR, the parity law on 8 rows, the 4-vs-12 cost census — and the amber ledger lists what was named with a signpost: Karnaugh maps and multi-level optimization for chapter 3, gate timing for chapter 3 and beyond, implication and inhibition unstocked, and the datasheet physics beneath the typicals.", svg: dld2RFloorsSvg() },

  { kind: 'heading', text: 'The Whole-Unit Skill Inventory' },

  { kind: 'para', text: "A review converts memory into inventory only if it can say exactly what the reader should now be able to do cold. The nine skills below are the unit's product. Each was earned at a specific seat. Each is certified by a pinned witness. And each is about to be spent by a later chapter without being re-taught. Treat the list as a checklist. Any row you cannot perform on paper — without notes, in about a minute — is a debt the next chapter will collect." },

  { kind: 'list', marker: 'decimal', items: [
    "Verify a postulate or identity by perfect induction — walk every row of the table and check the law at each. Earned in seat 2.1, where P4(b) $x + yz = (x+y)(x+z)$ and its siblings were confirmed row by row on $B = \\{0,1\\}$, and the census $2^{2^n}$ — 16, 256, 65,536 — counted what all the rows together can say.",
    "Take a dual — swap $+$ with $\\cdot$ and 0 with 1, spare every literal, respect the parentheses. Earned in seat 2.2, where the twin identity $x(x'+y) = xy$ fell out of $x + x'y = x + y$ by the mirror alone.",
    "Complement a function via De Morgan — break the bar across every operator and prime every literal. Earned in seat 2.2 on $F_1' = (x+y'+z)(x+y+z')$ and re-earned on $G' = (x'+y')(x+z')$, both engine-verified on all 8 rows.",
    "Simplify by absorption and consensus — recognize $x + xy = x$ and $xy + x'z + yz = xy + x'z$ and strike the redundant term. Earned in seat 2.2, where the consensus craft took 6 literals down to 4 with nothing further removable.",
    "Read Σ and Π off a truth table — ones name minterms, zeros name maxterms, one pass, no algebra. Earned in seat 2.3 on $F = \\Sigma(1,3,5) = \\Pi(0,2,4,6,7)$ and rehearsed cold on the fresh column of Illustration 2.",
    "Expand a standard form to canonical — insert $(v + v')$ for each missing variable, spread, collect. Earned in seat 2.3, where $G = xy + x'z$ grew into $\\Sigma(1,3,6,7)$ at the pinned price of 4 literals becoming 12.",
    "Construct NAND-universal networks — NOT from 1 NAND, AND from 2, OR from 3, XOR from 4, with the NOR mirror in reserve. Earned in seat 2.4, where the same discipline priced $xy + x'z$ at 8 NAND gates.",
    "Use the XOR identities and parity — $x \\oplus 0 = x$, $x \\oplus 1 = x'$, $x \\oplus x = 0$, $x \\oplus x' = 1$, cascaded into the odd-ones law $a \\oplus b \\oplus c$. Earned in seat 2.4, cashing the promise that seat 1.5's parity bit made before XOR had a gate to its name.",
    "Read the IC-family typicals honestly — TTL's 3.5 V and 0.2 V at Vcc = 5 V, ECL's −0.8 V and −1.6 V, CMOS's VDD and 0 V on a 3–15 V rail, with the 7400, 10102 and 4000 series as witnesses. Earned in seat 2.4, and already flowing back into seat 1.7's margin arithmetic.",
  ] },

  { kind: 'para', text: "Two habits keep the inventory honest. First, audit by witness, not by feeling. Reproduce one pinned number per row — the dual's failure at row 001, the 64-check bridge, the 8-gate NAND bill — before you believe the skill is owned. Second, read the inventory forward. Chapter 3 assumes every row of it without re-teaching: it draws its Karnaugh maps from the Σ lists, prices its two-level circuits with the literal census, and names its hazards with the very gates this unit priced. The skills above are the unit's whole claim to completion. And the next section tests that claim by running one function through several seats' machinery at once." },
]

// ----- part-dld2R-c.ts -----
/* ------------------------------------------------------------------ */
/* SVG builders — the two SOLUTION figures of the 2.R self-test        */
/* (self-contained, house palette, no cross-file imports)              */
/* ------------------------------------------------------------------ */

function dld2RChainSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  // input pill
  p.push(`<rect x="90" y="14" width="180" height="34" rx="17" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>`)
  p.push(T(180, 36, "G = xy + x'z", ink, '700', 14))
  // arrow: pill -> station 1
  p.push(`<line x1="180" y1="48" x2="180" y2="67" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="175,67 185,67 180,76" fill="${ink}"/>`)
  p.push(T(190, 64, 'start', muted, '600', 12, 'start'))
  // station boxes
  const station = (bx: number, by: number, color: string, head: string, lines: string[]): void => {
    p.push(`<rect x="${bx}" y="${by}" width="280" height="88" rx="8" fill="${color}" fill-opacity="0.10" stroke="${color}" stroke-width="1.5"/>`)
    const cx = bx + 140
    p.push(T(cx, by + 23, head, ink, '700', 12.5))
    lines.forEach((l, i) => p.push(T(cx, by + 46 + i * 17, l, ink, i === lines.length - 1 ? '600' : 'normal', 12)))
  }
  station(30, 78, accent, '1 · SIMPLIFY — algebra seat', [
    "consensus: xy + x'z + yz = xy + x'z",
    'G lacks the yz term —',
    'nothing to remove; 4 literals stand',
  ])
  station(370, 78, accent2, '2 · EXPAND — forms seat', [
    "xy(z+z') + x'z(y+y')",
    "= xyz + xyz' + x'yz + x'y'z",
    '= Σ(1,3,6,7) — 12 literals',
  ])
  station(370, 196, warn, '3 · COMPLEMENT — algebra seat', [
    "G' = (xy + x'z)' = (xy)'(x'z)'",
    "= (x'+y')(x+z') — De Morgan",
    'zeros of G: rows 0, 2, 4, 5',
  ])
  station(30, 196, success, '4 · BUILD — gates seat', [
    'pure NAND: NOT(x) 1 + AND(xy) 2',
    "+ AND(x'z) 2 + OR 3",
    '= 8 gates total',
  ])
  // arrow: station 1 -> station 2
  p.push(`<line x1="313" y1="122" x2="361" y2="122" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="361,117.5 361,126.5 368,122" fill="${ink}"/>`)
  p.push(T(340, 113, 'expand', muted, '600'))
  // arrow: station 2 -> station 3
  p.push(`<line x1="510" y1="169" x2="510" y2="188" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="505,188 515,188 510,195" fill="${ink}"/>`)
  p.push(T(522, 183, 'De Morgan', muted, '600', 12, 'start'))
  // arrow: station 3 -> station 4
  p.push(`<line x1="367" y1="240" x2="319" y2="240" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="319,235.5 319,244.5 312,240" fill="${ink}"/>`)
  p.push(T(340, 231, 'NAND', muted, '600'))
  // arrow: station 4 -> price strip
  p.push(`<line x1="170" y1="287" x2="170" y2="295" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="165,295 175,295 170,302" fill="${ink}"/>`)
  // price strip
  p.push(`<rect x="30" y="302" width="620" height="34" rx="8" fill="${muted}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"/>`)
  p.push(T(340, 324, 'Two-level price — standard 4 literals · 2 AND + 1 OR vs canonical 12 literals · 4 AND + 1 OR', ink, '600', 12.5))
  return `<svg viewBox="0 0 680 350" role="img" aria-label="The function G equals xy plus x prime z flowing through four stations: station one, the consensus check, leaves the 4-literal form standing; station two expands to Sigma of 1, 3, 6, 7; station three complements by De Morgan to (x prime + y prime)(x + z prime); station four builds a pure-NAND network of 8 gates; a price strip compares 4 literals and 2 AND plus 1 OR against 12 literals and 4 AND plus 1 OR" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld2RBridgeSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  const bits = ['000', '001', '010', '011', '100', '101', '110', '111']
  const kv = [0, 1, 1, 0, 0, 1, 1, 0]
  const cy = (k: number) => 77.5 + 27 * k
  // truth table
  p.push(`<rect x="41" y="41" width="118" height="23" fill="${muted}" fill-opacity="0.14"/>`)
  p.push(`<rect x="40" y="40" width="120" height="240" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<line x1="40" y1="64" x2="160" y2="64" stroke="${ink}" stroke-width="1"/>`)
  p.push(`<line x1="64" y1="40" x2="64" y2="280" stroke="${muted}" stroke-opacity="0.35" stroke-width="1"/>`)
  p.push(`<line x1="106" y1="40" x2="106" y2="280" stroke="${muted}" stroke-opacity="0.35" stroke-width="1"/>`)
  p.push(T(52, 56, 'i', ink, '700', 12.5))
  p.push(T(85, 56, 'x y z', ink, '700', 12.5))
  p.push(T(133, 56, 'K', ink, '700', 12.5))
  bits.forEach((b, k) => {
    p.push(`<rect x="41.5" y="${65 + 27 * k}" width="117" height="25" rx="3" fill="${kv[k] ? accent : accent2}" fill-opacity="${kv[k] ? 0.12 : 0.10}"/>`)
    p.push(T(52, cy(k) + 4, String(k), muted, '600'))
    p.push(T(85, cy(k) + 4, b, ink, '600', 12.5))
    p.push(T(133, cy(k) + 4, String(kv[k]), kv[k] ? accent : accent2, '700', 13))
  })
  // routes: ones -> minterms, zeros -> maxterms
  const ones: Array<[number, number]> = [[1, 62], [2, 84], [5, 106], [6, 128]]
  const zeros: Array<[number, number]> = [[0, 216], [3, 238], [4, 260], [7, 282]]
  ones.forEach(([k, t]) => {
    p.push(`<path d="M 160 ${cy(k)} C 240 ${cy(k)}, 250 ${t}, 326 ${t}" fill="none" stroke="${accent}" stroke-width="1.3"/>`)
    p.push(`<circle cx="160" cy="${cy(k)}" r="2.5" fill="${accent}"/>`)
  })
  zeros.forEach(([k, t]) => {
    p.push(`<path d="M 160 ${cy(k)} C 245 ${cy(k)}, 250 ${t}, 326 ${t}" fill="none" stroke="${accent2}" stroke-width="1.3"/>`)
    p.push(`<circle cx="160" cy="${cy(k)}" r="2.5" fill="${accent2}"/>`)
  })
  p.push(T(246, 50, 'K = 1 → minterms', accent, '600'))
  p.push(T(246, 304, 'K = 0 → maxterms', accent2, '600'))
  // minterm (sum) box
  p.push(`<rect x="330" y="36" width="220" height="110" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  p.push(T(440, 58, 'minterms — rows where K = 1', ink, '700', 12.5))
  p.push(T(440, 78, 'm1 + m2 + m5 + m6', ink))
  p.push(T(440, 96, 'K = Σ(1,2,5,6)', ink, '700'))
  p.push(T(440, 114, "x'y'z + x'yz' + xy'z + xyz'", ink))
  p.push(T(440, 132, "= y'z + yz' = y ⊕ z", success, '600'))
  // maxterm (product) box
  p.push(`<rect x="330" y="194" width="220" height="110" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"/>`)
  p.push(T(440, 216, 'maxterms — rows where K = 0', ink, '700', 12.5))
  p.push(T(440, 236, 'M0 · M3 · M4 · M7', ink))
  p.push(T(440, 254, 'K = Π(0,3,4,7)', ink, '700'))
  p.push(T(440, 272, "(x+y+z)(x+y'+z')", ink))
  p.push(T(440, 290, "(x'+y+z)(x'+y'+z')", ink))
  // the m_i = M_i' bridge, across the middle
  p.push(`<line x1="440" y1="150" x2="440" y2="190" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="435,156 445,156 440,150" fill="${ink}"/>`)
  p.push(`<polygon points="435,184 445,184 440,190" fill="${ink}"/>`)
  p.push(T(452, 163, "m_i = M_i'", warn, '700', 13, 'start'))
  p.push(T(452, 179, 'same row i, opposite value', muted, '600', 12, 'start'))
  // footer
  p.push(T(340, 328, 'K ignores x — K = 1 exactly when y and z differ', muted, '600'))
  return `<svg viewBox="0 0 680 340" role="img" aria-label="The Sigma-Pi bridge for K: eight truth-table rows with K column 0 1 1 0 0 1 1 0; the ones at rows 1, 2, 5, 6 route to the minterms forming Sigma of 1, 2, 5, 6, equal to y prime z plus y z prime, which is y XOR z; the zeros at rows 0, 3, 4, 7 route to the maxterms forming Pi of 0, 3, 4, 7; and the m_i = M_i prime bridge joins the two sides" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* SEAT 2.R — part c: whole-unit self-test, quiz, exercises            */
/* ------------------------------------------------------------------ */

export const blocks2Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test: One Function Through the Whole Unit' },

  {
    kind: 'para',
    text: "A unit review earns its keep only when one object survives contact with every seat's machinery. That is the test this closing section runs. The witness is an old friend — $G = xy + x'z$, the function that has carried the unit since 2.2, from the consensus theorem through the NAND census. The stations are the seats themselves. The discipline is strict: at each station, produce the result cold from the pinned facts before reading on. Every move below is one of the nine skills the inventory asked you to own. Nothing new is introduced. Wherever a station stalls you, that stall is your personal map of what to re-climb before chapter 3.",
  },

  {
    kind: 'example',
    title: "Illustration 3. The G mega-walk — one function through every seat",
    steps: [
      "Take $G = xy + x'z$ to station 1, the algebra seat, and ask the simplification question first. The consensus theorem $xy + x'z + yz = xy + x'z$ deletes a $yz$-shaped third term. But $G$ never carried one — there is nothing to remove.",
      "So, close the station-1 audit honestly. Absorption $x + xy = x$ needs a bare literal heading a product, and $G$ has no single-literal term. The ladder $x + x'y = x + y$ never matches either. And the two products $xy$ and $x'z$ differ in two positions, so no complement pair merges them. The 4-literal form stands — 'already minimal' is a verdict, not a failure.",
      "Now, station 2, the forms seat: expand to canonical SOP by inserting the missing variables — $xy(z + z') + x'z(y + y') = xyz + xyz' + x'yz + x'y'z$ — so $G = \\Sigma(1,3,6,7)$, twelve literals across four minterms. And since the column [0, 1, 0, 1, 0, 0, 1, 1] is 0 at rows 0, 2, 4, 5, the same function is $G = \\Pi(0,2,4,5)$.",
      "So, station 3, back to the algebra seat for the complement: $G' = (xy + x'z)' = (xy)'(x'z)' = (x' + y')(x + z')$ — De Morgan twice, with the double prime $(x')'$ swept to $x$ before anyone looks.",
      "Now, station 4, the gates seat: build $G$ in pure 2-input NAND. The universality census prices NOT at 1 NAND, AND at 2, OR at 3. So the bill reads NOT(x) 1 + AND(xy) 2 + AND(x'z) 2 + OR 3 = 8 gates.",
      "Check the two-level price tag both ways. The standard SOP costs 4 literals and 2 AND + 1 OR (plus the implicit inverter that makes $x'$). The canonical form costs 12 literals and 4 AND + 1 OR — three times the literal count for the identical column.",
      "Hence the mega-walk verdict, in one line: $G$ is already minimal (station 1), canonically $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$ (station 2), complemented to $(x' + y')(x + z')$ (station 3), and priced at 8 NANDs or a 3-gate SOP board (station 4) — one function, four seats, no contradictions.",
    ],
    answer: "$G$ clears every station: minimal at 4 literals, canonical $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$, complement $(x'+y')(x+z')$, pure-NAND cost 8 gates, standard board 2 AND + 1 OR.",
  },

  {
    kind: 'para',
    text: "Notice how quiet that walk was. The consensus station found nothing to delete. The expansion merely re-inflated the same column. And the price audit confirmed that the obvious form was already the cheap one — three of four stations confirmed rather than transformed. That quietness is the honest signature of a function in good shape. It is why $G$ served the whole unit without ever contradicting a seat. But one witness is luck. A chain you can trust needs a second, fresher function run through the same stations — ideally one whose column hides a familiar gate.",
  },

  {
    kind: 'example',
    title: "Illustration 4. The second witness — K, the SOP face of XOR, chained",
    steps: [
      "Take a fresh witness so the chain is not luck: $K = y'z + yz'$, the sum-of-products face of XOR in the variables $y$ and $z$. Tabulate it over $xyz = 000 \\ldots 111$ and the column reads [0, 1, 1, 0, 0, 1, 1, 0].",
      "So, read the column the census way. $K$ ignores $x$ — each $(y, z)$ pattern appears twice, once with $x = 0$ and once with $x = 1$, and both copies agree. On the $(y, z)$ face, over rows 00, 01, 10, 11, the column reads [0, 1, 1, 0] — exactly the XOR row of the 16-function census. So $K = y \\oplus z$, equal to 1 exactly when $y$ and $z$ differ.",
      "Now, the forms seat: the ones sit at rows 1, 2, 5, 6, so $K = \\Sigma(1,2,5,6)$ with canonical SOP $x'y'z + x'yz' + xy'z + xyz'$; the zeros sit at rows 0, 3, 4, 7, so $K = \\Pi(0,3,4,7)$ — complementary index sets, glued by $m_i = M_i'$.",
      "So, run the algebra seat in both directions. Merge the minterm pairs: $m_1 + m_5 = y'z(x' + x) = y'z$ and $m_2 + m_6 = yz'(x' + x) = yz'$ — recovering the 4-literal start. Then complement: $K' = (y'z + yz')' = (y'z)'(yz')' = (y + z')(y' + z)$ — the XNOR, column [1, 0, 0, 1, 1, 0, 0, 1].",
      "Check the pinned witness row 001, $(x, y, z) = (0, 0, 1)$: $K = y'z + yz' = 1 \\cdot 1 + 0 \\cdot 0 = 1$, exactly what $\\Sigma(1, \\ldots)$ promised; and $K' = (y + z')(y' + z) = (0 + 0)(1 + 1) = 0$, exactly what the XNOR demands.",
      "Hence the price: 4 literals, 2 AND + 1 OR, plus two implicit inverters for $y'$ and $z'$ — while the crafted 4-NAND XOR network ($n_1 = \\mathrm{NAND}(a, b)$, $n_2 = \\mathrm{NAND}(a, n_1)$, $n_3 = \\mathrm{NAND}(n_1, b)$, out $= \\mathrm{NAND}(n_2, n_3)$) builds the same function with 4 gates. The direct SOP-to-NAND translation would bill 1 + 1 + 2 + 2 + 3 = 9. The crafted network wins because it computes $n_1$ once and reuses it twice.",
    ],
    answer: "$K = \\Sigma(1,2,5,6) = \\Pi(0,3,4,7) = y \\oplus z$ with column [0, 1, 1, 0, 0, 1, 1, 0]; $K' = (y+z')(y'+z)$, the XNOR [1, 0, 0, 1, 1, 0, 0, 1]; price 4 literals, 2 AND + 1 OR — or 4 NANDs, crafted.",
  },

  {
    kind: 'para',
    text: "Two witnesses, eight station visits, zero contradictions. The four seats behave like one subject because they are one subject. The self-test worth sitting for is the open version — pick any three-variable function, tabulate its column, and walk it through the stations unaided. Chapter 3 then mechanizes the only station that still owes you a procedure: the simplify-check. The map method turns 'hunt for a consensus pair' into 'read adjacent cells off a Karnaugh map', exactly as the Honest Edges section promised it would. The forms, the complement craft, and the gate pricing carry over untouched. Minimization is not a new subject — it is this subject with better tools.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE CS: the chain is the question bank',
    text: "The GATE exam's Digital Logic section does not test the four seats separately — it tests the chain. That is why this review drilled end-to-end walks. The one-mark form converters hand you one index set and want the other: answer with the complementary set, so $\\Sigma(1,3,5)$ converts to $\\Pi(0,2,4,6,7)$ and to nothing else. The De Morgan drills want a clean product of sums — $(xy)'(x'z)'$ must end as $(x'+y')(x+z')$, the double prime swept away, not left dangling as $x''$. The counting questions price NAND networks straight off the universality census — NOT 1, AND 2, OR 3 — so $xy + x'z$ bills 8 gates, and the option reading 7 forgot the inverter. And when two options both look algebraic, spend ten seconds on a witness row. One row of the column kills every distractor built from a dual or a half-complement.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Reduce $x + x'y$ to its minimum-literal form and name the theorem that fires:",
        options: [
          "$x + y$ — the ladder identity $x + x'y = x + y$",
          "$x$ — absorption, $x + xy = x$",
          "$x'y$ — the consensus theorem deletes the bare $x$",
          "$x + x'y$ is already minimal — no theorem applies",
          "$1$ — because $x + x' = 1$",
        ],
        answer: 0,
        explain:
          "The ladder identity is exactly this move — $x + x'y = x + y$, three literals down to two — provable in one line from P4(b): $x + x'y = (x + x')(x + y) = 1 \\cdot (x + y)$. Option 2 misfires absorption: $x + xy = x$ needs the product to carry the same literal $x$, but $x'y$ carries the complement, and at $(x, y) = (0, 1)$ the expression reads 1 while bare $x$ reads 0. Option 3 inverts the consensus story: consensus deletes a third, $yz$-shaped term from $xy + x'z + yz$, never a bare literal, and at $(1, 0)$ the expression reads 1 while $x'y$ reads 0. Option 4 is refuted by the identity itself, pinned on all four rows by perfect induction. Option 5 confuses the summands — the pair here is $x$ and $x'y$, not $x$ and $x'$, and at $(0, 0)$ the expression reads 0, not 1.",
      },
      {
        q: "A catalog lists a three-variable control line as $F = \\Sigma(1,3,5)$. The same function as a canonical product of maxterms is:",
        options: [
          '$\\Pi(1,3,5)$',
          '$\\Pi(0,2,4,6)$',
          '$\\Pi(0,2,4,6,7)$',
          '$\\Sigma(0,2,4,6,7)$',
          '$\\Pi(2,4,6,7)$',
        ],
        answer: 2,
        explain:
          "$F$ is 1 exactly at rows 1, 3, 5, so it is 0 exactly on the complementary set {0, 2, 4, 6, 7}, and a canonical POS lists the zero rows: $F = \\Pi(0,2,4,6,7)$ — the $m_i = M_i'$ bridge doing its job. Option 1 reuses the minterm indices as maxterm indices; that product is the POS of $F'$, a different function that reads 0 exactly where $F$ reads 1. Option 2 forgets row 7: without $M_7$ the product reads 1 at row 7, where $F$ reads 0. Option 3 returns a sum, not a product — $\\Sigma(0,2,4,6,7)$ is $F'$ in SOP dress, the complement rather than the POS. Option 4 drops row 0, leaving that zero-row uncovered, so the product wrongly reads 1 at row 0.",
      },
      {
        q: "A technician must build $G = xy + x'z$ from 2-input NAND gates only. Counting the inverter that produces $x'$, how many NANDs does the network need?",
        options: [
          '5 — one NAND per gate of the AND-OR diagram',
          "8 — NOT(x) 1, AND(xy) 2, AND(x'z) 2, OR 3",
          '6 — the inverter plus one NAND for each other gate',
          '7 — ANDs and OR priced correctly, inverter free',
          '10 — three NANDs per gate plus a spare buffer',
        ],
        answer: 1,
        explain:
          "The universality census prices each operator in NANDs: NOT is 1, wired as $\\mathrm{NAND}(x, x)$; AND is 2, a NAND followed by an inverting NAND; OR is 3, by De Morgan — invert both inputs, then NAND, realizing $(a'b')' = a + b$. So the bill for $G$ reads 1 + 2 + 2 + 3 = 8 gates. Option 1 buys AND and OR at one NAND apiece and never pays for $x'$. Option 3 pays the inverter but still underprices the two ANDs and the OR. Option 4 prices three of the four blocks correctly, then declares the inverter free — $x'$ costs a gate like everything else. Option 5 overcounts every block; nothing in the census costs three NANDs per gate.",
      },
      {
        q: 'A 4000-series CMOS gate is powered at $V_{DD} = 9$ V. Its typical output LOW and HIGH levels are:',
        options: [
          'LOW 0.2 V, HIGH 3.5 V',
          'LOW -1.6 V, HIGH -0.8 V',
          'LOW 0 V, HIGH 5 V',
          'LOW 0.2 V, HIGH 9 V',
          'LOW 0 V, HIGH 9 V',
        ],
        answer: 4,
        explain:
          "CMOS typicals ride the supply rails — H = $V_{DD}$, L = 0 V — and the 4000 series tolerates $V_{DD}$ anywhere in the 3–15 V band, so at 9 V the output swings 0 V to 9 V, rail to rail. Option 1 quotes TTL's typicals (H = 3.5 V, L = 0.2 V), which belong to a 5 V $V_{cc}$ part such as the 7400, not to a CMOS chip at 9 V. Option 2 quotes ECL's negative levels (H = -0.8 V, L = -1.6 V), the 10102 family's territory. Option 3 pins a 5 V rail that was never connected — CMOS levels move with the supply rather than sitting fixed at 5 V. Option 4 splices a TTL LOW onto a CMOS HIGH; a family's levels come from one physics, not a cocktail.",
      },
      {
        q: 'Using the XOR identities from the gate census, evaluate $x \\oplus 1$ and $x \\oplus x$, respectively:',
        options: [
          '$x$ and $0$',
          "$x'$ and $1$",
          '$1$ and $x$',
          "$x'$ and $0$",
          "$0$ and $x'$",
        ],
        answer: 3,
        explain:
          "Two identities fire: the toggle $x \\oplus 1 = x'$ — XOR with 1 flips the bit — and the cancel $x \\oplus x = 0$ — a value XORed with itself always dies, the engine under the parity law that $a \\oplus b \\oplus c = 1$ exactly when the ones count is odd. Option 1 swaps the two answers: it is $x \\oplus 0 = x$ that returns $x$, because 0 is the identity element, while 1 is the toggler. Option 2 is half right — the 1 belongs to the complement pair $x \\oplus x' = 1$, a different identity from the cancel. Option 3 fails twice: $x \\oplus 1$ flips with $x$, so it is never the constant 1, and $x \\oplus x$ never depends on $x$ at all. Option 4 reads like both answers inverted, with the $\\oplus 0$ identity again supplying the confusion.",
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "Expand $G = xy + x'z$ to its canonical sum-of-products form, then read the canonical product-of-sums form off the same table.",
            solution: [
              "Take each product term and make it touch all three variables: $xy$ gains $(z + z')$ and $x'z$ gains $(y + y')$.",
              "So, $xy(z+z') + x'z(y+y') = xyz + xyz' + x'yz + x'y'z$ — the minterms $m_7, m_6, m_3, m_1$ in descending row order.",
              "Now, sort the indices and check the column: $G = \\Sigma(1,3,6,7)$, whose column over $xyz = 000 \\ldots 111$ reads [0, 1, 0, 1, 0, 0, 1, 1].",
              "Check the zeros of that column — rows 0, 2, 4, 5 — because a canonical POS lists exactly the zero rows as maxterms.",
              "Hence $G = \\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$: two canonical names, one function, glued by the $m_i = M_i'$ bridge.",
            ],
            answer: '$G = \\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$.',
          },
          {
            q: "For $F = \\Sigma(1,3,5)$, write the complement $F'$ as a minterm sum and as a maxterm product, and confirm the $m_i = M_i'$ bridge at row 3.",
            solution: [
              'Take the index set of $F$: ones at rows 1, 3, 5, so the complement is 1 exactly on the remaining rows.',
              'So, $F\' = \\Sigma(0,2,4,6,7)$ — the complementary index set, read off with no algebra at all.',
              'Now, the product form: $F\'$ is 0 exactly at rows 1, 3, 5, so $F\' = \\Pi(1,3,5)$.',
              "Check the bridge at row 3 ($xyz = 011$): $m_3 = x'yz$ reads 1 there while $M_3 = x + y' + z'$ reads 0 — complements on the nose.",
              "Hence $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$, and every maxterm of $F'$ is the complement of the same-index minterm of $F$.",
            ],
            answer: "$F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$; at row 3, $m_3 = 1$ and $M_3 = 0$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Run $G = xy + x'z$ through the whole unit in one pass: simplify-check, canonical expansion, De Morgan complement, pure-NAND census, and the two-level price comparison.",
            solution: [
              "Take station 1: the consensus theorem $xy + x'z + yz = xy + x'z$ would delete a $yz$ term, but $G$ has none, no absorption matches (there is no bare-literal term), and $xy$ and $x'z$ differ in two positions so no merge fires — the 4-literal form is already minimal.",
              "So, station 2: $xy(z+z') + x'z(y+y') = xyz + xyz' + x'yz + x'y'z$, hence $G = \\Sigma(1,3,6,7)$; and the zero rows of the column [0, 1, 0, 1, 0, 0, 1, 1] hand over the POS twin, $G = \\Pi(0,2,4,5)$.",
              "Now, station 3: De Morgan twice — $G' = (xy + x'z)' = (xy)'(x'z)' = (x'+y')(x+z')$. Then station 4: the universality census prices NOT at 1, AND at 2, OR at 3 NANDs, so the pure-NAND bill is NOT(x) 1 + AND(xy) 2 + AND(x'z) 2 + OR 3 = 8 gates.",
              "Check the ledger both ways: the standard SOP costs 4 literals and 2 AND + 1 OR plus the implicit inverter for $x'$; the canonical form costs 12 literals and 4 AND + 1 OR — the same column at three times the literal count.",
              "Hence the walk in one line: $G$ minimal at 4 literals, canonical $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$, complement $(x'+y')(x+z')$, NAND price 8.",
            ],
            answer:
              "Minimal at 4 literals; $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$; $G' = (x'+y')(x+z')$; 8 NANDs; standard 2 AND + 1 OR vs canonical 12 literals, 4 AND + 1 OR.",
            figures: [
              {
                caption:
                  "The $G = xy + x'z$ chain through the four stations: the consensus check leaves the 4-literal form standing, expansion reaches $\\Sigma(1,3,6,7)$, De Morgan delivers $G' = (x'+y')(x+z')$, the pure-NAND census bills 8 gates, and the price strip compares the standard 4 literals · 2 AND + 1 OR against the canonical 12 literals · 4 AND + 1 OR.",
                svg: dld2RChainSvg(),
              },
            ],
          },
          {
            q: "Tabulate $K = y'z + yz'$ over $xyz = 000 \\ldots 111$; write its Σ and Π forms; identify $K$ from the 16-function census; derive $K'$ by De Morgan; and verify row 001.",
            solution: [
              "Take the table row by row: $y'z$ fires when $y = 0, z = 1$, and $yz'$ fires when $y = 1, z = 0$, so the column reads [0, 1, 1, 0, 0, 1, 1, 0].",
              "So, the ones sit at rows 1, 2, 5, 6 — $K = \\Sigma(1,2,5,6)$, canonical SOP $x'y'z + x'yz' + xy'z + xyz'$ — and the zeros at rows 0, 3, 4, 7 — $K = \\Pi(0,3,4,7)$.",
              "Now, collapse to the $(y, z)$ face: $K$ ignores $x$, and over rows 00, 01, 10, 11 the column reads [0, 1, 1, 0] — the census XOR column — so $K = y \\oplus z$; De Morgan then gives $K' = (y'z + yz')' = (y+z')(y'+z)$, the XNOR column [1, 0, 0, 1, 1, 0, 0, 1].",
              "Check row 001, $(x, y, z) = (0, 0, 1)$: $K = 1 \\cdot 1 + 0 \\cdot 0 = 1$, matching $\\Sigma(1, \\ldots)$, and $K' = (0+0)(1+1) = 0$, matching the XNOR.",
              "Hence $K = \\Sigma(1,2,5,6) = \\Pi(0,3,4,7) = y \\oplus z$ with $K' = (y+z')(y'+z)$ — one column, two canonical names, bridged by $m_i = M_i'$.",
            ],
            answer:
              "$K = \\Sigma(1,2,5,6) = \\Pi(0,3,4,7) = y \\oplus z$, column [0, 1, 1, 0, 0, 1, 1, 0]; $K' = (y+z')(y'+z)$, the XNOR.",
            figures: [
              {
                caption:
                  "The Σ/Π bridge for $K = y'z + yz'$: the eight rows with $K$'s column [0, 1, 1, 0, 0, 1, 1, 0]; the ones at rows 1, 2, 5, 6 route to the minterms forming $\\Sigma(1,2,5,6) = y'z + yz' = y \\oplus z$, the zeros at rows 0, 3, 4, 7 route to the maxterms forming $\\Pi(0,3,4,7)$, and the $m_i = M_i'$ bridge joins the two sides — same row, opposite value.",
                svg: dld2RBridgeSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "A classmate claims that dualizing $G = xy + x'z$ to $(x+y)(x'+z)$ yields a product-of-sums form of $G$ itself, 'since POS is the dual of SOP'. Refute the claim with a witness row and give the true canonical POS of $G$.",
            solution: [
              'Take the claim seriously enough to test it: a POS of $G$ must read 0 exactly where $G$ reads 0 — rows 0, 2, 4, 5 of the column [0, 1, 0, 1, 0, 0, 1, 1].',
              "So, evaluate the dual $D = (x+y)(x'+z)$ at row 001, $(x, y, z) = (0, 0, 1)$: $D = (0+0)(1+1) = 0$, while $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$ — one row kills the claim.",
              "Now, diagnose the error: duality is a theorem about identities, not a transformation of functions; the dual of a bare expression is a third function — here one disagreeing with $G$ on rows 001, 010, 101, 110.",
              "Check the true POS: $G$ is 0 at rows 0, 2, 4, 5, so $G = \\Pi(0,2,4,5) = (x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')$ — each $M_i$ built by complementing the bits of row $i$.",
              "Hence the dual is neither $G$ nor $G'$; the honest POS comes from the zero rows of the column, never from the duality craft.",
            ],
            answer: "The dual reads 0 at row 001 where $G$ reads 1, so it is not a POS of $G$; the true form is $G = \\Pi(0,2,4,5)$.",
          },
          {
            q: 'Three boards arrive: a TTL board with a 7400 quad 2-input NAND, an ECL board with a 10102 quad 2-input NOR, and a CMOS board with a 4000-series gate. Quote each family\'s typical output HIGH and LOW, and explain why only the CMOS part tolerates a supply anywhere from 3 V to 15 V.',
            solution: [
              'Take the typicals from the pins: TTL reads H = 3.5 V, L = 0.2 V at $V_{cc} = 5$ V; ECL reads H = -0.8 V, L = -1.6 V; CMOS reads H = $V_{DD}$, L = 0 V.',
              'So, name the parts: the 7400 is TTL\'s quad 2-input NAND (the 7404 hex inverter rides the same family), the 10102 is the ECL 10000-family quad 2-input NOR, and the 4000 series is CMOS.',
              'Now, the physics: a CMOS output stage is a complementary pair that pulls the output to whichever rail it selects, so the levels are the rails themselves — move $V_{DD}$ inside 3–15 V and both levels move with it.',
              'Check at $V_{DD} = 9$ V: the CMOS part swings 0 V to 9 V, while the TTL part at $V_{cc} = 5$ V still shows 0.2 V and 3.5 V, and the ECL part still sits at its negative typicals.',
              'Hence the interface rule: TTL and ECL levels are fixed offsets characteristic of the family, while CMOS levels ride the supply — which is why level translation matters the moment these boards must talk.',
            ],
            answer:
              'TTL H = 3.5 V, L = 0.2 V at $V_{cc}$ = 5 V; ECL H = -0.8 V, L = -1.6 V; CMOS H = $V_{DD}$, L = 0 V, with $V_{DD}$ free in 3–15 V because the levels are the rails themselves.',
          },
        ],
      },
    ],
  },
]

export const lesson2R: Lesson = {
  id: 'dld-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: ['the unit arc', 'cross-seat connections', 'review drills on the pinned witnesses', 'whole-unit self-test', 'the bridge to minimization'],
  objectives: ['recompute the flagship identities, forms and gate constructions cold', 'name the connection each seat feeds the next', 'pass a whole-unit self-test'],
  prerequisites: ['dld-boolean-algebra-axioms', 'dld-boolean-theorems-duality', 'dld-canonical-standard-forms', 'dld-gate-census-ic-families'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks2Ra, ...blocks2Rb, ...blocks2Rc],
}
