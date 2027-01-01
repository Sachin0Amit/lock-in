export const blocks21a: Block[] = [
  { kind: 'heading', text: 'From the Two-Level Habit to an Algebra' },

  {
    kind: 'para',
    text: "A light switch at home knows two moods: off and on. Chapter 1 gave every signal the same two moods, written 0 and 1 (lesson 1.1). Complements and codes taught those same two symbols to carry numbers and characters (lessons 1.3 and 1.6). In chapter 1, every question was answered by walking through all the rows. Honest — but expensive. Three variables need 8 rows. Four need 16. A real design would take longer than the reader lives. Chapter 2 plays a new game: instead of *visiting rows*, we *rewrite expressions*. A short list of laws reshapes one circuit description into a cheaper one that behaves the same — all on paper. This lesson lays the foundation: the axioms of Boolean algebra. E. V. Huntington packaged them in 1904 as postulates arranged in pairs.",
  },

  {
    kind: 'para',
    text: "Three milestones frame the story. In 1854 George Boole published *An Investigation of the Laws of Thought*. His big idea: reasoning itself obeys an algebra — one whose objects are classes and propositions, not plain quantities. In 1904 E. V. Huntington gave the young subject what every respectable algebra needs: a short, independent list of **postulates** — rules taken as starting points — from which everything else is proved. And in 1938 Claude Shannon, then a graduate student at MIT, showed in *A Symbolic Analysis of Relay and Switching Circuits* that the same algebra governs networks of switches. Digital design has spoken Boolean ever since.",
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'The thesis that wired algebra into hardware',
    text: "Shannon's 1938 master's thesis is often called the most influential master's thesis in engineering. What did it see? A closed switch behaves like a true statement. An open switch behaves like a false one. A series connection behaves like AND. A parallel connection behaves like OR. After that, circuit design became moving symbols on paper. That is why this chapter can design hardware with a pencil and the six postulates of this lesson.",
  },

  {
    kind: 'para',
    text: "Strip away the history, and an **algebraic structure** is three things bundled together: a set of objects, operators that combine them, and rules saying what must always hold. Play with the familiar ones first. The positive integers ℕ = {1, 2, 3, …} are closed under addition: add two, and you land back inside. Under subtraction they leak: 2 − 5 = −3 escapes the set. The integers ℤ go further. They are closed under +. They have identity 0, since x + 0 = x. Every x has an inverse −x, since x + (−x) = 0. The reals with + and × form the richest structure you know: two identities (0 and 1), inverses (−x, and 1/x for x ≠ 0), and the distributive law x × (y + z) = x × y + x × z. Boolean algebra keeps exactly this skeleton of set, operators and rules. It swaps in a two-element set and one law arithmetic has never heard of.",
  },

  {
    kind: 'figure',
    caption: "Figure 1. The body plan every algebra shares: a SET of objects, OPERATORS that combine members, and RULES the combinations must obey — the three build the structure, and theorems follow from the rules alone. Ordinary arithmetic (set ℤ, operators + and ×) and this chapter's switching algebra (set {0, 1}, operators +, ·, ') are two instances of the same plan.",
    svg: dld21StructureSvg(),
  },

  {
    kind: 'terms',
    items: [
      { term: 'algebraic structure', def: 'A set, operators on it, and rules saying which combinations must hold — the trio this lesson builds for {0, 1}.' },
      { term: 'set', def: 'The toy box an algebra computes with: B = {0, 1} here; ℕ, ℤ, ℝ in the ordinary examples.' },
      { term: 'operator', def: 'A rule that takes members of the set and hands back a member: + and · eat two inputs; the complement eats one.' },
      { term: 'closure (P1)', def: 'Mix members and you never leave the set: x + y and x · y both land back inside B.' },
      { term: 'identity element (P2)', def: 'An element that changes nothing, like adding zero cookies: 0 for + (x + 0 = x), 1 for · (x · 1 = x).' },
      { term: 'inverse', def: 'An element that undoes its partner: in ℤ, −x undoes x under +. In Boolean algebra the undo-job belongs to the complement of P5.' },
      { term: 'distributive law (P4)', def: 'One operator passing through another: arithmetic knows × over +; Boolean algebra also demands + over ·.' },
      { term: 'postulate (axiom)', def: 'A rule we assert, not prove — the launchpad for every derived theorem.' },
    ],
  },

  {
    kind: 'para',
    text: "Why dress a two-symbol system in formal postulates? Because the object of study is not the two elements. It is the endless expressions built from them. Walking rows is honest but expensive — 8 rows for three variables, 16 for four, and no end in sight. Laws do better: they let an expression be *derived* — rewritten by the rules — into an equivalent one with fewer literals, and chapters 3 and 4 live on that craft. The axioms are the specification of the whole subject: everything Boolean — theorems, canonical forms, gates — is either in the list or derivable from it.",
  },

  { kind: 'heading', text: "Huntington's Postulates, in Pairs" },

  {
    kind: 'para',
    text: "Huntington's insight was symmetry: every rule about + comes with a mirror rule about ·, and the identities 0 and 1 trade places. We number the postulates P1 through P6 and read each pair as one contract with two clauses. Can you spot each twin before it arrives? One deliberate omission deserves a flag up front: associativity — (x + y) + z = x + (y + z) — appears in many textbook lists. This chapter does not postulate it. It *does* hold, and it will be earned the honest way, as the derived theorem T4, rather than assumed. A set with two operators satisfying P1–P6 is what **Boolean algebra** officially means.",
  },

  {
    kind: 'equation',
    latex: 'x + y \\in B \\quad\\text{and}\\quad x \\cdot y \\in B',
    note: 'P1 — closure: combine members of B and you land back inside B — the demand subtraction breaks on the positive integers.',
  },

  {
    kind: 'para',
    text: "P1 is closure, the rule that stops the algebra from leaking: if x and y belong to B, then x + y and x · y belong to B as well — the operators never throw a computation out of the set. P2 supplies the two anchors, called **identity elements**: 0 for addition and 1 for multiplication. Adding 0 leaves x alone. Multiplying by 1 leaves x alone. Arithmetic uses the same anchors for the same jobs, so these two postulates feel like home. Warm-up done. The strangeness starts with P4.",
  },

  {
    kind: 'equation',
    latex: 'x + 0 = x \\qquad x \\cdot 1 = x',
    note: 'P2 — identity elements: 0 is the leave-it-alone number for +, 1 the leave-it-alone number for ·.',
  },

  {
    kind: 'para',
    text: "P3 is **commutativity**, in both flavors: the order of the operands never matters. Swap them; nothing changes. Swap 2 + 3 into 3 + 2: the answer stays 5. Ordinary + and × already behave this way. On B the effect will be visible in the operator tables — each table is mirror-symmetric about its main diagonal, the (0, 1) and (1, 0) rows swapping places harmlessly. Commutativity halves the work of every later audit: a fact checked on the off-diagonal rows needs only one of the two.",
  },

  {
    kind: 'equation',
    latex: 'x + y = y + x \\qquad x \\cdot y = y \\cdot x',
    note: 'P3 — commutativity for both operators: swap the order, keep the answer.',
  },

  {
    kind: 'para',
    text: "P4 is **distributivity**, and it arrives as a pair with a split personality. The first clause, · distributing over +, is the workhorse arithmetic shares: x · (y + z) = x · y + x · z, the rule that expands products of sums. The second clause is the alien one: + distributing over ·, written x + y·z = (x + y)(x + z). It has no ordinary-algebra ancestor. It is the single most important difference between Boolean algebra and the algebra of school. Both clauses are postulated here and verified exhaustively on B later in this lesson.",
  },

  {
    kind: 'equation',
    latex: 'x \\cdot (y + z) = x \\cdot y + x \\cdot z \\qquad x + y \\cdot z = (x + y)(x + z)',
    note: 'P4 — the distributive pair: · over + (familiar) and + over · (alien to arithmetic).',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The alien clause fails for ordinary numbers',
    text: "Test x + y·z = (x + y)(x + z) with x = 2, y = 3, z = 4. The left side reads 2 + 3 × 4 = 2 + 12 = 14. The right side reads (2 + 3)(2 + 4) = 5 × 6 = 30. Fourteen and thirty disagree — the law is not arithmetic's own. It holds on B = {0, 1}, as Illustration 1 verifies across all 8 rows. That gulf between the two number systems is both the price and the power of the Boolean world.",
  },

  {
    kind: 'para',
    text: "P5 introduces the third operator and the algebra's signature move: every element x acquires a **complement**, written x' and read 'x prime' or 'NOT x', such that x + x' = 1 and x · x' = 0. Think of it as x's undo partner. The closest ordinary-algebra cousin, the multiplicative inverse 1/x, exists only when x ≠ 0 and plays by multiplicative rules alone. The complement is stronger: it is both undo elements at once, and it exists for every member of B. Because the complement is an operator, expressions like x' + y are part of the language itself, with no division sign in sight.",
  },

  {
    kind: 'equation',
    latex: "x + x' = 1 \\qquad x \\cdot x' = 0",
    note: "P5 — the complement pair: x' undoes x additively (sum 1) and multiplicatively (product 0).",
  },

  {
    kind: 'para',
    text: "P6 looks like fine print and is load-bearing: the set must contain at least two distinct elements. Without it, the one-point algebra {0} — where 0 + 0 = 0, 0 · 0 = 0 and 0' = 0 — would satisfy every other postulate for free, and the whole theory would shrink to a single element talking to itself. B = {0, 1} supplies exactly the two elements demanded. Here 0 is the low or false level and 1 is the high or true level — lesson 1.1's two levels, now with laws attached.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'P1 — closure', def: 'x + y and x · y stay in B whenever x and y do.' },
      { term: 'P2 — identity', def: '0 is the leave-it-alone element for + and 1 is the leave-it-alone element for ·.' },
      { term: 'P3 — commutativity', def: 'x + y = y + x and x · y = y · x: operand order never matters.' },
      { term: 'P4 — distributivity', def: '· spreads over +, and — alien to arithmetic — + spreads over ·.' },
      { term: 'P5 — complement', def: "Every x has a partner x' with x + x' = 1 and x · x' = 0." },
      { term: 'P6 — two elements', def: 'The set carries at least two distinct elements; the tiny one-point algebra is left out.' },
      { term: 'duality', def: 'The mirror symmetry of the postulate list: swap + with · and 0 with 1, and every clause lands on its twin.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Duality is a factory, not a slogan',
    text: 'Read the postulate list twice: once as written, once with + and · swapped and 0 and 1 exchanged. Every clause lands exactly on its twin. So anything proved about + arrives with a free proof about · — every proof brings its own twin for free. The next lesson turns this observation into working machinery — the **duality** craft — and the minimization shortcuts of chapter 3 lean on it repeatedly. Two readings, one list — double the proofs.',
  },

  { kind: 'heading', text: 'The Two-Valued Algebra B = {0, 1}' },

  {
    kind: 'para',
    text: "Postulates are demands; now meet the object that satisfies them. Take the two-element set B = {0, 1}. Take two binary operators, + (OR) and · (AND), defined by lookup tables, and one unary operator, ' (NOT). The binary operators see only 2 × 2 = 4 input rows. The unary operator sees only 2. So the entire audit is finite — every postulate settles by direct inspection. Nothing needs a giant machine; your own eyes can finish the audit. The tables below are the pinned behavior of the algebra. Memorize them the way the number line of lesson 1.1 was memorized.",
  },

  {
    kind: 'figure',
    caption: 'Figure 2. The three operator tables of B = {0, 1}: AND returns 1 only on row (1, 1) — the pinned column 0001; OR returns 0 only on row (0, 0) — the pinned column 0111; NOT flips 0 → 1 and 1 → 0. Shaded columns mark the outputs.',
    svg: dld21TablesSvg(),
  },

  {
    kind: 'table',
    caption: "The three operator tables of B = {0, 1} in one grid: AND reads 0, 0, 0, 1 down the rows; OR reads 0, 1, 1, 1; NOT reads 1, 1, 0, 0 — NOT depends only on x, so each row's NOT value is simply x' for that row's x.",
    head: ['x', 'y', 'x · y (AND)', 'x + y (OR)', "x' (NOT)"],
    rows: [
      ['0', '0', '0', '0', '1'],
      ['0', '1', '0', '1', '1'],
      ['1', '0', '0', '1', '0'],
      ['1', '1', '1', '1', '0'],
    ],
  },

  {
    kind: 'para',
    text: "Three habits make the tables stick. The AND column x · y is 1 only when both inputs are 1 — read it downward: 0, 0, 0, 1. The OR column x + y is 0 only when both inputs are 0: 0, 1, 1, 1. NOT is the flip: x' = 1 when x = 0 and x' = 0 when x = 1. Shannon's switch reading is still the fastest intuition. · is two switches in series — current flows only when both close. + is two switches in parallel — current flows when either closes. ' is the normally-closed contact that opens when its variable turns true. Cover a column, guess the outputs, then peek — the tables hold no surprises once you know the three habits.",
  },

  {
    kind: 'derivation',
    title: 'Checking the easy postulates against the tables',
    statement: 'On a two-element set, checking a postulate means looking up at most four rows — two for the unary operator, four (x, y) for the binary ones.',
    steps: [
      { label: 'P1 — closure on sight', formula: 'x \\cdot y \\in \\{0, 1\\}, \\quad x + y \\in \\{0, 1\\}', explanation: 'Every cell of both binary tables is 0 or 1. The operators cannot make anything outside B.' },
      { label: 'P2 — additive identity', formula: '0 + 0 = 0, \\quad 1 + 0 = 1', explanation: 'OR-column lookups at rows (0, 0) and (1, 0): adding 0 never changes x.' },
      { label: 'P2 — multiplicative identity', formula: '0 \\cdot 1 = 0, \\quad 1 \\cdot 1 = 1', explanation: 'AND-column lookups at rows (0, 1) and (1, 1): multiplying by 1 changes nothing.' },
      { label: 'P3 — the mirror rows', formula: '0 + 1 = 1 = 1 + 0, \\quad 0 \\cdot 1 = 0 = 1 \\cdot 0', explanation: 'The two off-diagonal rows of each table agree, so operand order never matters.' },
      { label: "P5 — the complement at x = 0", formula: "x' = 1: \\; 0 + 1 = 1, \\; 0 \\cdot 1 = 0", explanation: 'The NOT table sends 0 to 1; the OR row (0, 1) returns 1 and the AND row (0, 1) returns 0.' },
      { label: 'P5 — the complement at x = 1', formula: "x' = 0: \\; 1 + 0 = 1, \\; 1 \\cdot 0 = 0", explanation: 'The OR row (1, 0) returns 1 and the AND row (1, 0) returns 0 — both laws pass again.' },
      { label: 'P6 — two distinct elements', formula: '|B| = 2, \\quad 0 \\ne 1', explanation: 'The set carries exactly the two distinct elements the postulate asks for.' },
    ],
    result: 'P1, P2, P3, P5 and P6 pass by direct lookup on B = {0, 1} — the engine audit agrees, marking each True; only P4 needs the longer walk of Illustration 1.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Check the alien law x + yz = (x + y)(x + z) on all 8 rows of B.',
    steps: [
      'Take the two sides, $x + yz$ and $(x + y)(x + z)$, and walk $(x, y, z)$ through 000, 001, 010, 011, 100, 101, 110, 111 — every row of the three-variable world.',
      'Now let x = 0 (rows 000–011): y·z is 0 for 000, 001 and 010, and 1 for 011. So the left side reads 0, 0, 0, then 0 + 1 = 1.',
      'So the right side must match: at 000, (0 + 0)(0 + 0) = 0 · 0 = 0; at 001, (0 + 0)(0 + 1) = 0 · 1 = 0; at 010, (0 + 1)(0 + 0) = 1 · 0 = 0; at 011, (0 + 1)(0 + 1) = 1 · 1 = 1 — four agreements.',
      'Now let x = 1 (rows 100–111): the left side is 1 + (y·z). The OR table gives 1 + 0 = 1 and 1 + 1 = 1, so the left side reads 1 on all four rows.',
      'So the right side follows: (1 + y)(1 + z) has both factors equal to 1, whatever y and z are. And 1 · 1 = 1 — four more agreements.',
      'Check one row in full — at 011: left side 0 + 1·1 = 0 + 1 = 1; right side (0 + 1)(0 + 1) = 1 · 1 = 1.',
      'Hence the two sides agree on all 8 rows: the alien law holds on B, exactly as the exhaustive audit reports — P4(b) True, alongside P4(a).',
    ],
  },

  {
    kind: 'para',
    text: "The verdict is unanimous. P1, P2, P3, P5 and P6 were checked by direct lookup. P4 holds in both clauses — the familiar one by the same finite inspection, the alien one through all 8 rows of Illustration 1. The engine's exhaustive audit agrees on every line: each postulate True. Even associativity — pointedly missing from the list — holds on B, and it will be earned as the derived theorem T4, not swallowed as an assumption. B = {0, 1} with these three operators is a certified Boolean algebra, the smallest one switching circuits can live in.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam radar: postulate-spotting',
    text: "The GATE Digital Logic section loves one-liners from this lesson: the identity element for OR (0) or for AND (1), the postulate a statement such as x + yz = (x + y)(x + z) instantiates (P4, + over ·), or why a one-element algebra is outlawed (P6). Answer from the pairs, not from memorized prose: every postulate has a + clause and a · clause. The wrong answer is almost always the wrong twin.",
  },

  {
    kind: 'para',
    text: "With the axioms certified on B, the machinery can start turning. Later in this lesson we set B beside ordinary algebra, clause by clause, and fix the **precedence** discipline (a fixed reading order: NOT, then AND, then OR) that gives unparenthesized expressions like x' + yz a single meaning. The next lesson derives theorems T1 through T6 and the duality craft. Lesson 2.3 builds canonical forms. Lesson 2.4 walks all 16 two-variable functions into gates and IC families. Every one of those climbs stands on the six postulates you can now verify on a table smaller than a bus ticket.",
  },
]

// ----- part-dld21-b.ts -----
function dld21PrecedenceSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', danger = '#dc2626'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, lx = 0, ly = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" fill-opacity="0.12" stroke="${stroke}" stroke-width="1.5"/>` +
    `<text x="${x + w / 2 + lx}" y="${y + h / 2 + 4 + ly}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${label}</text>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${muted}" stroke-width="1.3"/>`
  const node = (x: number, y: number, label: string, fill: string) =>
    `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" fill-opacity="0.15" stroke="${fill}" stroke-width="1.4"/>` +
    `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${label}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 300" role="img" aria-label="Evaluation tree for x prime plus y z: the complement evaluates first, the AND next, the OR last; the binding trap witness at row 000 gives 1 versus 0 for the mis-parenthesized reading." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="dld21p-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker>
  </defs>
  <text x="310" y="26" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>One expression, two readings: x' + yz</text>
  ${box(70, 46, 200, 30, accent, accent, 'x\' + yz  (precedence reads it)')}
  ${box(360, 46, 210, 30, accent2, accent2, '(x\' + y) · z  (parentheses added)')}
  ${wire(170, 76, 170, 104)}
  ${wire(465, 76, 465, 104)}
  ${node(110, 122, 'NOT', accent)}
  ${node(230, 122, 'AND', accent)}
  ${node(170, 164, 'OR', accent)}
  ${wire(110, 135, 110, 150)}
  ${wire(230, 135, 230, 150)}
  ${wire(110, 150, 158, 150)}
  ${wire(230, 150, 182, 150)}
  ${wire(170, 177, 170, 196)}
  <text x="170" y="212" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>complement first → AND second → OR last</text>
  ${node(400, 122, 'OR', accent2)}
  ${node(530, 122, 'AND', accent2)}
  ${wire(400, 135, 400, 150)}
  ${wire(530, 135, 530, 150)}
  ${wire(400, 150, 518, 150)}
  ${wire(530, 150, 542, 150)}
  ${wire(465, 135, 465, 150)}
  <text x="465" y="212" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>the added parentheses reorder the tree</text>
  ${box(60, 232, 240, 46, danger, danger, 'row (0,0,0):  x\'+yz = 1 + 0 = 1')}
  ${box(330, 232, 240, 46, '#059669', '#059669', 'row (0,0,0):  (x\'+y)·z = 1 · 0 = 0')}
  <text x="310" y="284" text-anchor="middle" font-size="12" fill="${danger}" ${halo}>same variables, different trees, different answers — the binding trap</text>
</svg>`
}

export const blocks21b: Block[] = [
  { kind: 'heading', text: 'Five Ways Boolean Algebra Refuses to Be Ordinary Algebra' },
  { kind: 'para', text: 'The fastest way to make the postulates stick is to see what they refuse to copy from the algebra you learned in school. The first refusal is the associative law. Huntington\u2019s list of 1904 simply omits it, and that omission is not carelessness. Associativity in Boolean algebra is a *theorem* — Theorem 4 — derived from the six postulates rather than demanded of them. The derivation matters: it shows the postulate set is not bulky padding but a real skeleton. On the two-element set the law does hold (the engine\u2019s exhaustive check confirms $x + (y + z) = (x + y) + z$ and $x \\cdot (y \\cdot z) = (x \\cdot y) \\cdot z$ on all eight rows), so nothing is lost — but the *status* of the law changes: it is earned, not assumed.' },
  { kind: 'para', text: 'The second refusal is the one that startles every newcomer: Boolean algebra lets OR distribute over AND. In ordinary numbers $2 + (3 \\times 5) = 17$ while $(2 + 3) \\times (2 + 5) = 35$, and no algebra of numbers ever fixes that gap. In Boolean algebra the twin laws stand together — $x \\cdot (y + z) = xy + xz$ and $x + yz = (x + y)(x + z)$ — each the exact dual of the other. The second law is not a curiosity; it is what makes product-of-sums forms respectable, and seat 2.3 will lean on it hard when canonical forms arrive in their two costumes.' },
  { kind: 'callout', tone: 'warn', title: 'The distributive law that ordinary algebra denies you', text: 'The identity $x + yz = (x + y)(x + z)$ is a theorem of Boolean algebra and a falsehood of ordinary algebra. The engine checked it on all eight rows of $(x, y, z)$ — and the same eight rows refute it for ordinary numbers. When your hands reach for an ordinary-algebra reflex, pause. Check which algebra you are standing in.' },
  { kind: 'para', text: 'The third refusal removes subtraction and division entirely. Postulate 5 defines a complement, but no inverse: there is no element $y$ with $x + y = 0$ beyond the trivial case, and no element $z$ with $x \\cdot z = 1$ except when $x = 1$. One minus sign, and the structure would collapse into something else entirely. The practical upshot is a rule of craft: every Boolean identity is an *equivalence between expressions*, never a rearrangement by cancellation. You may not subtract $y$ from both sides. You may only rewrite each side until the postulates declare them the same. Fourth, the complement $x\u2019$ is a first-class operator with its own column in the operator tables — ordinary algebra has no counterpart of $x\u2019$ sitting beside $x$. And fifth, the set $B = \\{0, 1\\}$ carries exactly two elements where the real numbers carry infinitely many; every census the chapter prints (4 functions of one variable, 16 of two, 256 of three) is that smallness multiplied out.' },
  { kind: 'terms', items: [
    { term: 'Derived theorem', def: 'A law missing from the postulate list but provable from it — associativity is Theorem 4 here, earned, not assumed.' },
    { term: 'No-inverses property', def: 'Boolean algebra has no subtraction or division; identities are proven by rewriting both sides, never by cancelling.' },
  ] },
  { kind: 'example', title: 'Illustration 2. Evaluate $x\u2019y\u2019 + xz$ under the precedence discipline.', steps: [
    'Take the rows one at a time with $z = 1$ fixed. Complement first, multiply second, add last.',
    'So, row $(x, y) = (0, 0)$: the complements give $x\u2019 = 1$ and $y\u2019 = 1$, so $x\u2019y\u2019 = 1 \\cdot 1 = 1$ and $xz = 0 \\cdot 1 = 0$; the sum is $1 + 0 = 1$.',
    'Now, row $(0, 1)$: $x\u2019y\u2019 = 1 \\cdot 0 = 0$ and $xz = 0 \\cdot 1 = 0$; the sum is $0 + 0 = 0$.',
    'Now, row $(1, 0)$: $x\u2019y\u2019 = 0 \\cdot 1 = 0$ and $xz = 1 \\cdot 1 = 1$; the sum is $0 + 1 = 1$.',
    'Now, row $(1, 1)$: $x\u2019y\u2019 = 0 \\cdot 0 = 0$ and $xz = 1 \\cdot 1 = 1$; the sum is $0 + 1 = 1$.',
    'Hence the result column reads $[1, 0, 1, 1]$ over the rows $xy = 00, 01, 10, 11$ — four rows, four honest evaluations, and every step a one-peek look at the operator tables.',
  ], answer: '$x\u2019y\u2019 + xz$ at $z = 1$ reads $[1, 0, 1, 1]$ over $xy = 00, 01, 10, 11$.' },
  { kind: 'heading', text: 'Precedence: the Grammar That Picks Your Tree' },
  { kind: 'para', text: 'An expression like $x\u2019 + yz$ is not a string of symbols with a free-for-all meaning; Boolean expressions carry a precedence grammar exactly as arithmetic does. Complement binds tightest, AND binds next, OR binds last, and parentheses override all three. The grammar matters because each reading *is* a different expression tree, and different trees can compute different functions from the same symbols. The engine\u2019s witness row makes the trap concrete: at $(x, y, z) = (0, 0, 0)$ the precedence reading gives $x\u2019 + yz = 1 + (0 \\cdot 0) = 1 + 0 = 1$, while the parenthesized reading gives $(x\u2019 + y) \\cdot z = (1 + 0) \\cdot 0 = 1 \\cdot 0 = 0$ — one and zero from the same three symbols. The row $(0, 1, 0)$ betrays the same split, $1$ against $0$. The row $(1, 0, 0)$ happens to agree at $0 = 0$ — exactly why a single spot-check can fool you.' },
  { kind: 'figure', caption: 'The same symbols under two readings: precedence builds the complement-then-AND-then-OR tree on the left; adding parentheses reorders the tree on the right. The pinned row (0,0,0) splits them: 1 against 0.', svg: dld21PrecedenceSvg() },
  { kind: 'para', text: 'The first expression census of the chapter falls straight out of this discipline. Evaluate $x\u2019y + xy\u2019$ on the four rows $xy = 00, 01, 10, 11$: row 00 gives $1 \\cdot 0 + 0 \\cdot 1 = 0$, row 01 gives $1 \\cdot 1 + 0 \\cdot 0 = 1$, row 10 gives $0 \\cdot 0 + 1 \\cdot 1 = 1$, row 11 gives $0 \\cdot 1 + 1 \\cdot 0 = 0$. The column $[0, 1, 1, 0]$ is XOR\u2019s column — the engine confirms the identity on every row. Pause on that: the very first two-term expression a student builds from the postulate tables lands on the one operator that gets its own gate in seat 2.4. The sibling census $x\u2019y\u2019 + x\u2019y = x\u2019(y\u2019 + y) = x\u2019 \\cdot 1 = x\u2019$ collapses to the complement column $[1, 1, 0, 0]$ by one factoring step and P5(a) — algebra and grammar working together for the first time.' },
  { kind: 'para', text: 'And the census behind all censuses: a Boolean function of $n$ variables *is* one column of $2^n$ output bits, one bit per input row. Picture a column of light switches, one per row: up is 1, down is 0. Choose each bit freely and you have counted every possible function: $n = 1$ gives $2^2 = 4$ functions, $n = 2$ gives $2^4 = 16$, $n = 3$ gives $2^8 = 256$, and $n = 4$ gives $2^{16} = 65{,}536$. The column view makes the counting honest — nothing is assumed about expressibility or gates; it is pure counting over the operator tables of this seat. Seat 2.4 will walk those sixteen two-variable columns one by one and name the families they fall into.' },
  { kind: 'callout', tone: 'insight', title: 'Count the columns, not the formulas', text: 'The census $2^{2^n}$ counts *functions*, not expressions. Sixteen functions of two variables, but infinitely many expressions that name them. The whole craft of seats 2.2 and 2.3 is walking from an arbitrary expression to the column it names. The whole craft of ch.3 is finding the cheapest expression that names it.' },
]

// ----- part-dld21-c.ts -----
/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld21VerifySvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const head = (x: number, s: string) =>
    `<text x="${x}" y="62" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const val = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="13" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const note = (x: number, y: number, s: string, fill: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="${fill}" ${halo}>${s}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 232" role="img" aria-label="Verification grid for postulate P5 on the two-element set: row x = 0 shows x' = 1, x + x' = 1, x · x' = 0; row x = 1 shows x' = 0, x + x' = 1, x · x' = 0; both rows meet the demanded sum 1 and product 0." font-family="${F}">
  <text x="24" y="30" font-size="13" font-weight="600" fill="#1e293b" ${halo}>P5 check — x + x' = 1 and x · x' = 0</text>
  <rect x="24" y="44" width="496" height="28" fill="#1e293b" fill-opacity="0.10"/>
  <rect x="104" y="72" width="80" height="52" fill="#7c3aed" fill-opacity="0.10"/>
  <rect x="184" y="72" width="168" height="52" fill="#059669" fill-opacity="0.12"/>
  <rect x="352" y="72" width="168" height="52" fill="#059669" fill-opacity="0.12"/>
  <rect x="24" y="44" width="496" height="80" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="104" y1="44" x2="104" y2="124" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="184" y1="44" x2="184" y2="124" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="352" y1="44" x2="352" y2="124" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="72" x2="520" y2="72" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="98" x2="520" y2="98" stroke="#64748b" stroke-width="1"/>
  ${head(64, 'x')}
  ${head(144, "x'")}
  ${head(268, "x + x'   (law: 1)")}
  ${head(436, "x · x'   (law: 0)")}
  ${val(64, 89, '0')}${val(144, 89, '1')}${val(268, 89, '1')}${val(436, 89, '0')}
  ${val(64, 115, '1')}${val(144, 115, '0')}${val(268, 115, '1')}${val(436, 115, '0')}
  <rect x="24" y="148" width="496" height="52" rx="8" fill="#1e293b" fill-opacity="0.10"/>
  ${note(40, 166, 'Exhaustive: two rows, four lookups — OR (0, 1) = 1, AND (0, 1) = 0,', '#1e293b')}
  ${note(40, 184, 'OR (1, 0) = 1, AND (1, 0) = 0 — P5 met on both rows. Engine: True.', '#64748b')}
</svg>`
}

export function dld21EightRowsSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const head = (x: number, s: string) =>
    `<text x="${x}" y="62" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const val = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const note = (x: number, y: number, s: string, fill: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="${fill}" ${halo}>${s}</text>`
  const rows: string[][] = [
    ['000', '1', '1', '0', '0', '0', '0'],
    ['001', '1', '1', '1', '0', '0', '1'],
    ['010', '1', '0', '0', '0', '1', '1'],
    ['011', '1', '0', '1', '0', '1', '1'],
    ['100', '0', '1', '0', '1', '0', '1'],
    ['101', '0', '1', '0', '1', '0', '1'],
    ['110', '0', '0', '0', '0', '0', '0'],
    ['111', '0', '0', '0', '0', '0', '0'],
  ]
  const cx = [52, 102, 146, 198, 260, 322, 390]
  let body = ''
  rows.forEach((r, k) => {
    const top = 72 + 26 * k
    const base = top + 17
    if (r[6] === '1') {
      body += `<rect x="352" y="${top}" width="76" height="26" fill="#059669" fill-opacity="0.12"/>`
    }
    r.forEach((cell, j) => {
      body += val(cx[j], base, cell)
    })
    if (k < 7) {
      body += `<line x1="24" y1="${top + 26}" x2="428" y2="${top + 26}" stroke="#64748b" stroke-width="1"/>`
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 348" role="img" aria-label="Eight-row evaluation table for E = x'z + xy' + x'y over xyz from 000 to 111: the term columns x'·z, x·y', x'·y and the derived E column, which reads 0, 1, 1, 1, 1, 1, 0, 0, so E equals 1 on rows 001, 010, 011, 100 and 101." font-family="${F}">
  <text x="24" y="30" font-size="13" font-weight="600" fill="#1e293b" ${halo}>E = x'z + xy' + x'y — all 8 rows</text>
  <rect x="24" y="44" width="404" height="28" fill="#1e293b" fill-opacity="0.10"/>
  <rect x="24" y="44" width="56" height="28" fill="#2563eb" fill-opacity="0.14"/>
  <rect x="352" y="44" width="76" height="28" fill="#059669" fill-opacity="0.14"/>
  <rect x="24" y="44" width="404" height="236" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="80" y1="44" x2="80" y2="280" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="124" y1="44" x2="124" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="168" y1="44" x2="168" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="228" y1="44" x2="228" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="292" y1="44" x2="292" y2="280" stroke="#64748b" stroke-width="1"/>
  <line x1="352" y1="44" x2="352" y2="280" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="72" x2="428" y2="72" stroke="#1e293b" stroke-width="1.5"/>
  ${head(cx[0], 'xyz')}
  ${head(cx[1], "x'")}
  ${head(cx[2], "y'")}
  ${head(cx[3], "x'·z")}
  ${head(cx[4], "x·y'")}
  ${head(cx[5], "x'·y")}
  ${head(cx[6], 'E')}
  ${body}
  <rect x="24" y="292" width="404" height="44" rx="8" fill="#1e293b" fill-opacity="0.10"/>
  ${note(40, 310, 'E = 1 on rows 001, 010, 011, 100, 101 — Σ(1, 2, 3, 4, 5);', '#1e293b')}
  ${note(40, 328, 'E = 0 on rows 000, 110, 111 — 5 of the 8 rows carry a 1.', '#64748b')}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 2.1 — part c: section 6 (why the axioms matter) + quiz +     */
/* exercises. Closes the seat; orchestrator concatenates a + b + c.    */
/* ------------------------------------------------------------------ */

export const blocks21c: Block[] = [
  { kind: 'heading', text: 'Why the Axioms Matter — the License and the Craft' },

  {
    kind: 'para',
    text: "Everything chapter 2 does from here is derived, not assumed: it is pulled out of the six postulates you have just verified, plus nothing. The theorems of the next seat — idempotence, De Morgan's laws, absorption, the whole ladder T1 through T6 — are proved from P1–P6 and earlier theorems alone. That discipline is exactly what makes them theorems rather than new assumptions. Lesson 2.3 assembles canonical forms from those theorems. Lesson 2.4 turns the operator tables of this lesson into gate symbols and the 16-function census into the gate census. The postulates are the license; the theorems are the craft. Any 'law' that cannot be traced back along that chain — and the ordinary-algebra habits of section 4 are exactly such impostors — is not Boolean law, no matter how familiar it feels.",
  },

  {
    kind: 'para',
    text: "The road ahead is short and well marked. Seat 2.2 climbs the theorem ladder one rung at a time, each rung citing only the postulates and the rungs below it, and pairs every rung with its dual — the mirror structure Huntington built into the postulate list halves the proving work. Seat 2.3 uses the ladder to build canonical and standard forms, the bridge from algebra to circuit descriptions. And seat 2.4 is the chapter door into hardware: the AND, OR and NOT tables you verified become gates, the two-element set becomes voltage levels on a wire, and the census of functions becomes a census of gates, ending in the IC families of real parts. None of those doors opens without the six postulates — each later proof, form and gate is the axioms wearing different clothes.",
  },

  {
    kind: 'para',
    text: "You now own a certification procedure, and that is this section's real prize. Hand me any proposed algebra — a set, two binary operators, one unary operator — and you can audit it postulate by postulate. When the set is finite, the audit is exhaustive: look up every row. That is how B = {0, 1} was certified in this lesson, and the same four-lookup discipline settles any impostor on the spot. Chapter 1 supplies the reasons this matters: lesson 1.1's two levels gave the symbols, and lesson 1.3's complement returns here as the operator of P5, promoted from bit-flip to algebraic citizen. Chapter 3 will spend the axioms' credit, squeezing expressions down to fewer literals; the GATE exam's Digital Logic section keeps billing the same account — see the radar below.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'B = {0, 1} is a Boolean algebra, not the Boolean algebra',
    text: "The six postulates never name their elements. Any set carrying two operators that satisfy P1–P6 is a Boolean algebra: the power set of any universe, with union, intersection and set-complement in the roles of +, · and ', is one of any size, and four-element and larger algebras exist as well. In five-year-old words: any club whose members and rules pass the six checks counts as a Boolean algebra. What singles out B = {0, 1} is P6's floor plus hardware: a wire holds one of two levels, so the smallest Boolean algebra is the one circuits speak. Larger carriers matter elsewhere in mathematics, but every gate behind chapter 2's door implements the two-element tables — {0, 1} is not unique as an algebra, only as the algebra hardware talks.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam radar: derivations, not lookups',
    text: "GATE CS's Digital Logic section asks for postulate-based derivations as standard fare: prove a stated law from P1–P6 and the theorems before it, or pick the genuine identity among plausible fakes. The scoring habit to build here: cite the postulate or theorem behind each step. Never justify a step with 'it works for ordinary numbers' — that is exactly the license violation section 4 outlawed. The theorem ladder of the next seat rehearses this kind of proof; the quiz below drills the citation reflex on the postulates themselves.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Huntington's postulates come in pairs — a + clause and a · clause. Which line states the distributive pair P4 correctly?",
        options: [
          'x · (y + z) = x · y + x · z alone — one distributive clause is enough',
          'x · (y + z) = x · y + x · z and x + y · z = (x + y)(x + z)',
          'x + y = y + x and x · y = y · x',
          'x + y · z = (x + y)(x + z) alone — the familiar clause is inherited from arithmetic',
          'x · (y + z) = (x + y)(x + z) and x + y · z = x · y + x · z — the same pair with the clauses swapped',
        ],
        answer: 1,
        explain:
          'P4 postulates distribution in both directions: · over +, the clause arithmetic shares (2 · (3 + 4) = 14 = 2 · 3 + 2 · 4), and + over ·, the alien clause only Boolean algebra obeys. Option 1 names both, so it is the pair as the lesson wrote it. Option 0 keeps only the familiar clause. But the alien clause is a genuinely new law — exactly why Huntington had to postulate it separately; a one-clause P4 is not the postulate the exhaustive audit marked True. Option 2 is P3, the commutativity pair — the wrong postulate entirely. Option 3 smuggles in an ordinary-algebra inheritance: section 4’s first warning is that arithmetic’s habits do not transfer automatically, so the familiar clause must be postulated, not assumed. Option 4 swaps the right-hand sides, and the swap fails on B: at (x, y, z) = (1, 0, 0), x · (y + z) = 1 · (0 + 0) = 0 while (x + y)(x + z) = (1 + 0)(1 + 0) = 1 · 1 = 1.',
      },
      {
        q: "Which line is P4's second clause — the alien distributive law ordinary algebra cannot satisfy?",
        options: [
          'x · (y + z) = x · y + x · z',
          '(x + y) + z = x + (y + z)',
          'x + 0 = x',
          'x + y · z = (x + y)(x + z)',
          "x · x' = 0",
        ],
        answer: 3,
        explain:
          'The alien law is + distributing over ·: option 3. Arithmetic refutes it — 2 + 3 · 4 = 14 while (2 + 3)(2 + 4) = 5 · 6 = 30, the lesson’s printed counterexample — yet it holds on all 8 rows of B, as Illustration 1 verified. Option 0 is P4’s first clause, · over +, which ordinary numbers do satisfy — familiar, not alien. Option 1 is associativity, which this postulate list does not even contain; on B it holds, but as the derived theorem T4, not as a postulate. Option 2 is P2’s identity clause — an anchor element, not a distribution of anything. Option 4 is P5’s complement clause — a law tying x to its own complement x’, with no second operator being distributed at all.',
      },
      {
        q: "P5 demands x + x' = 1 and x · x' = 0. The NOT table fixes x' = 1 when x = 0. Which lookup pair completes the P5 check at x = 0?",
        options: [
          '1 + 0 = 1 and 1 · 0 = 0',
          '0 + 0 = 0 and 0 · 0 = 0',
          '0 + 1 = 1 and 0 · 1 = 1',
          '1 + 1 = 1 and 1 · 1 = 1',
          '0 + 1 = 1 and 0 · 1 = 0',
        ],
        answer: 4,
        explain:
          'At x = 0 the complement is x’ = 1, so both lookups read the tables at the row (0, 1): the OR column gives 0 + 1 = 1 and the AND column gives 0 · 1 = 0 — option 4, and both demanded values land (sum 1, product 0). Option 0 is a genuine P5 check but at the other element: 1 + 0 = 1 and 1 · 0 = 0 belong to x = 1, where the NOT table gives x’ = 0. Option 1 pairs x = 0 with x’ = 0 — that contradicts NOT(0) = 1 — and its sum 0 + 0 = 0 fails the demand x + x’ = 1 outright. Option 2 gets the sum right but reads the AND row (0, 1) as 1 — the pinned AND column 0, 0, 0, 1 has row (0, 1) = 0. Option 3 pairs x = 1 with x’ = 1 — that contradicts NOT(1) = 0 — and its product 1 · 1 = 1 fails the demand x · x’ = 0.',
      },
      {
        q: 'How many different Boolean functions do 3 variables allow, and what does the exponent count?',
        options: [
          '8 — one output choice per variable: 2³',
          '16 — the two-variable census carries over unchanged',
          '256 — $2^{2^3} = 2^8$: each of the 8 rows independently takes 0 or 1',
          '64 — $2^{2\\cdot 3}$, one bit per variable pair',
          '65,536 — $2^{2^4}$, the census of four variables',
        ],
        answer: 2,
        explain:
          'A function is decided row by row: n = 3 gives 2³ = 8 input rows, and each row’s output is an independent 0-or-1 choice, so the count is 2⁸ = 256 — option 2, the pinned census value. Option 0 counts the rows (the domain, 2³) and mistakes them for functions; the row count is the exponent’s inner story, not the answer. Option 1 is n = 2’s census; adding a variable doubles the rows, and doubling the rows squares the count — 16 becomes 256, it does not carry over. Option 3 misreads the structure as $2^{2\\cdot 3} = 2^6 = 64$; the true form is 2 raised to $2^3$ — a tower, not a product in the exponent. Option 4 is the pinned n = 4 value, $2^{2^4} = 65{,}536$ — one variable too many for the question asked.',
      },
      {
        q: "Under the discipline NOT > AND > OR, how does the unparenthesized expression x' + yz bind?",
        options: [
          "x' + (y · z) — NOT forms x' first, AND forms yz next, OR combines them last",
          "(x' + y) · z — reading left to right so the OR groups first",
          "(x' · y) + z — the AND grabs x' and abandons yz",
          "x' + (y + z) — · and + bind equally tightly, so the grouping is free",
          "(x + y' · z) — the complement slides from x onto y",
        ],
        answer: 0,
        explain:
          'The discipline ranks NOT above AND above OR, so x’ + yz reads x’ + (y · z) — option 0. Option 1 is exactly the binding trap the lesson exposed: it is a different function, differing from x’ + yz at the pinned rows (0, 0, 0) and (0, 1, 0), where it evaluates (1 + 0) · 0 = 1 · 0 = 0 and (1 + 1) · 0 = 1 · 0 = 0 while x’ + yz evaluates 1 + (0 · 0) = 1 + 0 = 1 on both rows. Option 2 attaches the product to the wrong pair — the expression as written contains yz, not x’y. Option 3 erases the ranking that makes · tighter than +; if the two bound equally, the pinned differing-row pair could never exist, since the readings would always coincide. Option 4 moves the complement onto a variable it does not belong to: x’ is x’s complement only, defined through the NOT table that sends 0 → 1 and 1 → 0.',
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
            q: "Check the complement postulate P5 row by row on B = {0, 1}: for x = 0 and x = 1, test both x + x' = 1 and x · x' = 0 against the pinned operator tables.",
            solution: [
              "Take the NOT table as the whole story of x': it sends 0 → 1 and 1 → 0, so x' = 1 when x = 0 and x' = 0 when x = 1.",
              'Now check x = 0: the sum lookup is the OR row (0, 1) — 0 + 1 = 1 ✓ — and the product lookup is the AND row (0, 1) — 0 · 1 = 0 ✓. Both demands of P5 are met at once.',
              "Now check x = 1: the OR row (1, 0) gives 1 + 0 = 1 ✓ and the AND row (1, 0) gives 1 · 0 = 0 ✓ — both demands met again.",
              'So the sum column of the grid reads 1, 1 and the product column reads 0, 0 — every cell lands on the value its law asks for, which is why both columns are tinted green.',
              'Check exhaustiveness: x has only the values 0 and 1, and both were visited — there is no third row to spoil the proof.',
              'Hence P5 holds on B by four table lookups, matching the engine’s pinned verdict “P5 complement holds: True”.',
            ],
            answer: "P5 verified on both rows: at x = 0, 0 + 1 = 1 and 0 · 1 = 0; at x = 1, 1 + 0 = 1 and 1 · 0 = 0.",
            figures: [
              {
                caption: 'The P5 verification grid: two rows, four lookups, both complement laws landing on their demanded values (sum 1, product 0).',
                svg: dld21VerifySvg(),
              },
            ],
          },
          {
            q: 'Use the census formula $2^{2^n}$ to count the different Boolean functions of 3 variables and of 4 variables, showing the one-step arithmetic at each stage.',
            solution: [
              'Take the census rule from the lesson: n variables occupy 2ⁿ input rows, and a function is an independent 0-or-1 choice on every row — so 2 raised to the number of rows.',
              'Now n = 3: rows = 2³ = 8, so functions = 2⁸ = 256.',
              'Now n = 4: rows = 2⁴ = 16, so functions = 2¹⁶ = 65,536.',
              'So the census ladder reads 4, 16, 256, 65,536 for n = 1, 2, 3, 4 — each new variable doubles the rows and thereby squares the census, since $2^{2\\cdot 2^n} = \\left(2^{2^n}\\right)^2$.',
              'Check the squaring rule by hand: from n = 3 to n = 4, 256² = 65,536 ✓ — it agrees with the direct 2¹⁶.',
              'Hence 256 functions of three variables and 65,536 functions of four variables, exactly as pinned.',
            ],
            answer: 'n = 3: $2^{2^3} = 2^8 = 256$; n = 4: $2^{2^4} = 2^{16} = 65{,}536$.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Evaluate E = x'z + xy' + x'y on all 8 rows xyz = 000 through 111, showing each row's term arithmetic, and list the rows where E = 1.",
            solution: [
              "Take the three AND-terms apart first: x'z can be 1 only where x = 0 and z = 1; xy' only where x = 1 and y = 0; x'y only where x = 0 and y = 1 — because AND reads 1 only on the row 1 · 1.",
              "Now row 000: x' = 1, y' = 1 → x'z = 1 · 0 = 0, xy' = 0 · 1 = 0, x'y = 1 · 0 = 0; E = 0 + 0 + 0 = 0.",
              "Now row 001: x'z = 1 · 1 = 1, xy' = 0 · 1 = 0, x'y = 1 · 0 = 0; E = 1 + 0 + 0 = 1.",
              "Now row 010: x'z = 1 · 0 = 0, xy' = 0 · 0 = 0, x'y = 1 · 1 = 1; E = 0 + 0 + 1 = 1.",
              "Now row 011: x'z = 1 · 1 = 1, xy' = 0 · 0 = 0, x'y = 1 · 1 = 1; E = 1 + 0 + 1 = 1.",
              "Now row 100: x'z = 0 · 0 = 0, xy' = 1 · 1 = 1, x'y = 0 · 0 = 0; E = 0 + 1 + 0 = 1.",
              "Now row 101: x'z = 0 · 1 = 0, xy' = 1 · 1 = 1, x'y = 0 · 0 = 0; E = 0 + 1 + 0 = 1.",
              "Now rows 110 and 111: with x = 1 and y = 1, all three terms die — x'z = 0, xy' = 1 · 0 = 0, x'y = 0 · 1 = 0 — so E = 0 on both.",
              'So the column reads 0, 1, 1, 1, 1, 1, 0, 0 down xyz = 000 … 111, and the OR table backs every verdict: OR returns 1 the moment any term is 1, and 0 only when all three terms are 0.',
              'Check the count: five ones and three zeros — five of the eight rows carry a 1.',
              'Hence E = 1 exactly on rows 001, 010, 011, 100, 101 — the ones-list Σ(1, 2, 3, 4, 5), notation lesson 2.3 makes precise — and E = 0 on rows 000, 110, 111.',
            ],
            answer: 'E = 1 on rows 001, 010, 011, 100, 101 — Σ(1, 2, 3, 4, 5); E = 0 on rows 000, 110, 111.',
            figures: [
              {
                caption: "The 8-row evaluation of E = x'z + xy' + x'y: the complement columns, the three term columns, and the derived E column reading 0, 1, 1, 1, 1, 1, 0, 0.",
                svg: dld21EightRowsSvg(),
              },
            ],
          },
          {
            q: "The lesson's binding trap: x' + yz and (x' + y)z agree at (x, y, z) = (1, 0, 0) but not everywhere. Find every row where the two readings differ, showing the arithmetic.",
            solution: [
              "Take the two readings apart: x' + yz forms NOT, then AND, then OR; (x' + y)z computes the OR first and ANDs last — same symbols, different bindings.",
              "Now row (0, 0, 0): x' = 1 → x' + yz = 1 + (0 · 0) = 1 + 0 = 1, while (x' + y)z = (1 + 0) · 0 = 1 · 0 = 0 — the AND row (1, 0) is 0. The readings differ: 1 ≠ 0.",
              "Now row (0, 1, 0): x' + yz = 1 + (1 · 0) = 1 + 0 = 1, while (x' + y)z = (1 + 1) · 0 = 1 · 0 = 0 — differ again.",
              'So every other row must agree; check the lesson’s printed witness row (1, 0, 0): x’ = 0 → x’ + yz = 0 + (0 · 0) = 0 and (x’ + y)z = (0 + 0) · 0 = 0 — equal, exactly as pinned.',
              'Check one more agreeing row, (1, 1, 1): x’ + yz = 0 + (1 · 1) = 1 and (x’ + y)z = (0 + 1) · 1 = 1 — equal again.',
              'Hence the two bindings differ exactly on rows (0, 0, 0) and (0, 1, 0) — both showing x’ + yz = 1 against (x’ + y)z = 0, the pinned differing pair — while agreeing on the other six rows. Inserting parentheses changed the function, which is why the precedence discipline is not decoration.',
            ],
            answer: "They differ at (x, y, z) = (0, 0, 0) and (0, 1, 0) — x' + yz = 1 vs (x' + y)z = 0 on both — and agree on the other six rows.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Show that P1 (closure), P2 (identity) and P3 (commutativity) pass on B = {0, 1} by direct table lookup alone — count the lookups — then say exactly what P4, P5 and P6 each add that P1–P3 do not supply.',
            solution: [
              'Take P1 first: closure asks whether outputs ever leave B. The AND column reads 0, 0, 0, 1 and the OR column reads 0, 1, 1, 1 — eight cells, every one a member of {0, 1}. Closure holds on sight: 4 lookups.',
              'Now P2: identity asks for anchors. OR rows (0, 0) and (1, 0) give 0 + 0 = 0 and 1 + 0 = 1, so x + 0 = x; AND rows (0, 1) and (1, 1) give 0 · 1 = 0 and 1 · 1 = 1, so x · 1 = x — 4 more lookups.',
              'Now P3: commutativity lives on the off-diagonal rows — 0 + 1 = 1 = 1 + 0 and 0 · 1 = 0 = 1 · 0 — just 2 lookups, since the diagonal rows (0, 0) and (1, 1) are symmetric on their own.',
              'So ten lookups in all certify P1–P3 on B — no derivation anywhere, just reading the tables.',
              'Now what the rest adds: P4 contributes the two distributive laws — statements about triples (x, y, z), which is why their audit needs the 8-row walk of Illustration 1 rather than the 4-row pair tables; the alien clause + over · is a genuinely new law, not a consequence of tidy pair behavior. P5 contributes the complement operator x’, the third operator without which there is no NOT and no De Morgan machinery ahead. P6 contributes the two-element floor: it outlaws the one-point algebra {0}, where 1 = 0 and every law would collapse to 0 = 0.',
              'Check the division of labor: P1–P3 say the tables are tidy; P4–P6 say the algebra has content — two distributive directions, a real complement, and two genuinely distinct elements.',
              'Hence P1–P3 are verified by ten direct lookups (4 + 4 + 2); P4 adds bidirectional distributivity, P5 the complement operator, P6 the two-element floor.',
            ],
            answer: 'P1–P3 hold on B by ten direct lookups (4 + 4 + 2); P4 adds both distributive laws, P5 the complement operator, P6 the two-element floor.',
          },
          {
            q: "From the column view, explain why exactly 16 functions of two variables exist, then verify from the operator tables that the bit-flip of XOR's column [0, 1, 1, 0] is the column of XNOR = x'y' + xy — and not the x' column.",
            solution: [
              'Take the column view from Illustration 3: a function of two variables is its output column down the four rows (x, y) = 00, 01, 10, 11 — a 4-bit word.',
              'Now count: each of the 4 rows independently takes 0 or 1, so the words run from 0000 through 1111 and the census is 2⁴ = 16 — pinned.',
              "So every function owns exactly one word; XOR's word is the pinned column [0, 1, 1, 0] (the engine-verified x'y + xy').",
              'Now flip every bit of that word: [0, 1, 1, 0] becomes [1, 0, 0, 1] — the column of the complement function, because a function’s table column and its complement’s column differ in every row.',
              'Check which inhabitant owns [1, 0, 0, 1] by evaluating XNOR = x’y’ + xy straight from the tables: at 00 → 1 · 1 + 0 · 0 = 1 + 0 = 1; at 01 → 0 · 0 + 0 · 1 = 0 + 0 = 0; at 10 → 0 · 0 + 1 · 0 = 0 + 0 = 0; at 11 → 0 · 1 + 1 · 1 = 0 + 1 = 1. Column [1, 0, 0, 1] — it is XNOR’s.',
              "So the flip lands on XNOR, not on the x' column [1, 1, 0, 0]: x' is constant down the rows (1 wherever x = 0, 0 wherever x = 1) because it complements one variable, while flipping XOR's column complements a whole function row by row.",
              'Hence exactly 16 functions exist because there are exactly 16 four-bit columns, and XOR’s complement-check comes out [1, 0, 0, 1] = XNOR — derived from the tables and matching the pinned XNOR column.',
            ],
            answer: "16 functions = 2⁴ columns; flipping XOR's [0, 1, 1, 0] gives [1, 0, 0, 1] = XNOR's column (x'y' + xy), not the x' column [1, 1, 0, 0].",
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson exports (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson21: Lesson = {
  id: 'dld-boolean-algebra-axioms',
  number: '2.1',
  title: 'The Axioms of Boolean Algebra',
  concepts: ['algebraic structure', 'Huntington postulates', 'two-valued Boolean algebra', 'operator tables', 'duality preview', 'operator precedence', 'the double-exponential function census'],
  objectives: ['state the six Huntington postulates as pairs and verify them on B={0,1}', 'evaluate Boolean expressions with the precedence discipline', 'explain why Boolean algebra is not ordinary algebra'],
  prerequisites: ['dld-digital-electronics-analog-digital-circuits'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}
