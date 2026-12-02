import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld21StructureSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const lbl = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="13" font-weight="600" fill="#1e293b" ${halo}>${s}</text>`
  const sub = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="#64748b" ${halo}>${s}</text>`
  const mid = (x: number, y: number, s: string, fill: string, bold = false) =>
    `<text x="${x}" y="${y}" font-size="${bold ? 13 : 12}" font-weight="${bold ? 600 : 400}" fill="${fill}" text-anchor="middle" ${halo}>${s}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" role="img" aria-label="Anatomy of an algebraic structure: a set, operators on the set, and rules converge into the structure; ordinary arithmetic on the integers and the two-element switching algebra are two instances of the same blueprint." font-family="${F}">
  <defs>
    <marker id="dld21s-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#64748b"/></marker>
  </defs>
  <rect x="24" y="28" width="232" height="60" rx="8" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>
  ${lbl(36, 50, 'SET — the objects')}
  ${sub(36, 72, 'B = {0, 1} here; ℤ, ℝ elsewhere')}
  <rect x="24" y="118" width="232" height="60" rx="8" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.5"/>
  ${lbl(36, 140, 'OPERATORS')}
  ${sub(36, 162, "+ · ' combine members of B")}
  <rect x="24" y="208" width="232" height="60" rx="8" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-width="1.5"/>
  ${lbl(36, 230, 'RULES — the postulates')}
  ${sub(36, 252, 'what must always hold')}
  <rect x="372" y="110" width="244" height="120" rx="10" fill="#1e293b" fill-opacity="0.10" stroke="#1e293b" stroke-width="2"/>
  ${mid(494, 140, 'ALGEBRAIC STRUCTURE', '#1e293b', true)}
  ${mid(494, 162, 'set + operators + rules', '#64748b')}
  ${mid(494, 184, 'theorems follow from rules alone', '#64748b')}
  ${mid(494, 206, 'Boolean algebra is one instance', '#2563eb')}
  <line x1="256" y1="58" x2="366" y2="140" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld21s-arr)"/>
  <line x1="256" y1="148" x2="366" y2="170" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld21s-arr)"/>
  <line x1="256" y1="238" x2="366" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld21s-arr)"/>
  <line x1="430" y1="230" x2="200" y2="288" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3" marker-end="url(#dld21s-arr)"/>
  <line x1="530" y1="230" x2="462" y2="288" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3" marker-end="url(#dld21s-arr)"/>
  <rect x="24" y="292" width="288" height="72" rx="8" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  ${lbl(36, 314, 'Ordinary arithmetic')}
  ${sub(36, 334, 'set ℤ — operators + and ×')}
  ${sub(36, 352, 'rules: x + y = y + x, x × 1 = x, …')}
  <rect x="328" y="292" width="288" height="72" rx="8" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1"/>
  ${lbl(340, 314, 'Switching algebra — this chapter')}
  ${sub(340, 334, "set B = {0, 1} — operators + · '")}
  ${sub(340, 352, "rules: Huntington's postulates P1–P6")}
</svg>`
}

export function dld21TablesSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cap = (x: number, s: string) =>
    `<text x="${x}" y="34" font-size="13" font-weight="600" fill="#1e293b">${s}</text>`
  const head = (x: number, s: string) =>
    `<text x="${x}" y="62" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const val = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const note = (x: number, y: number, s: string, fill: string) =>
    `<text x="${x}" y="${y}" font-size="12" fill="${fill}" ${halo}>${s}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 268" role="img" aria-label="The three operator tables of the two-element Boolean algebra: AND outputs 0, 0, 0, 1 down the rows; OR outputs 0, 1, 1, 1; NOT maps 0 to 1 and 1 to 0." font-family="${F}">
  ${cap(24, 'AND — x · y')}
  <rect x="24" y="44" width="144" height="28" fill="#2563eb" fill-opacity="0.14"/>
  <rect x="104" y="72" width="64" height="112" fill="#2563eb" fill-opacity="0.10"/>
  <rect x="24" y="44" width="144" height="140" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="64" y1="44" x2="64" y2="184" stroke="#64748b" stroke-width="1"/>
  <line x1="104" y1="44" x2="104" y2="184" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="72" x2="168" y2="72" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="24" y1="100" x2="168" y2="100" stroke="#64748b" stroke-width="1"/>
  <line x1="24" y1="128" x2="168" y2="128" stroke="#64748b" stroke-width="1"/>
  <line x1="24" y1="156" x2="168" y2="156" stroke="#64748b" stroke-width="1"/>
  ${head(44, 'x')}
  ${head(84, 'y')}
  ${head(136, 'x · y')}
  ${val(44, 91, '0')}${val(84, 91, '0')}${val(136, 91, '0')}
  ${val(44, 119, '0')}${val(84, 119, '1')}${val(136, 119, '0')}
  ${val(44, 147, '1')}${val(84, 147, '0')}${val(136, 147, '0')}
  ${val(44, 175, '1')}${val(84, 175, '1')}${val(136, 175, '1')}
  ${cap(232, 'OR — x + y')}
  <rect x="232" y="44" width="144" height="28" fill="#7c3aed" fill-opacity="0.14"/>
  <rect x="312" y="72" width="64" height="112" fill="#7c3aed" fill-opacity="0.10"/>
  <rect x="232" y="44" width="144" height="140" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="272" y1="44" x2="272" y2="184" stroke="#64748b" stroke-width="1"/>
  <line x1="312" y1="44" x2="312" y2="184" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="232" y1="72" x2="376" y2="72" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="232" y1="100" x2="376" y2="100" stroke="#64748b" stroke-width="1"/>
  <line x1="232" y1="128" x2="376" y2="128" stroke="#64748b" stroke-width="1"/>
  <line x1="232" y1="156" x2="376" y2="156" stroke="#64748b" stroke-width="1"/>
  ${head(252, 'x')}
  ${head(292, 'y')}
  ${head(344, 'x + y')}
  ${val(252, 91, '0')}${val(292, 91, '0')}${val(344, 91, '0')}
  ${val(252, 119, '0')}${val(292, 119, '1')}${val(344, 119, '1')}
  ${val(252, 147, '1')}${val(292, 147, '0')}${val(344, 147, '1')}
  ${val(252, 175, '1')}${val(292, 175, '1')}${val(344, 175, '1')}
  ${cap(440, "NOT — x' (unary)")}
  <rect x="440" y="44" width="104" height="28" fill="#059669" fill-opacity="0.14"/>
  <rect x="480" y="72" width="64" height="56" fill="#059669" fill-opacity="0.10"/>
  <rect x="440" y="44" width="104" height="84" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="480" y1="44" x2="480" y2="128" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="440" y1="72" x2="544" y2="72" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="440" y1="100" x2="544" y2="100" stroke="#64748b" stroke-width="1"/>
  ${head(460, 'x')}
  ${head(512, "x'")}
  ${val(460, 91, '0')}${val(512, 91, '1')}
  ${val(460, 119, '1')}${val(512, 119, '0')}
  <rect x="24" y="208" width="592" height="44" rx="8" fill="#1e293b" fill-opacity="0.10"/>
  ${note(36, 226, 'AND is 1 only on row 1 · 1; OR is 0 only on row 0 + 0; NOT flips 0 → 1, 1 → 0.', '#1e293b')}
  ${note(36, 244, 'Rows read (x, y) = 00, 01, 10, 11 — pinned columns: AND 0001, OR 0111, NOT 1, 0.', '#64748b')}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 2.1 — part a: sections 1–3 (opening, postulates, B = {0,1})  */
/* ------------------------------------------------------------------ */

export const blocks21a: Block[] = [
  { kind: 'heading', text: 'From the Two-Level Habit to an Algebra' },

  {
    kind: 'para',
    text: "Chapter 1 drilled a habit: every signal collapses to one of two levels, 0 and 1 (lesson 1.1), and complements and codes made those same symbols carry numbers and characters (lessons 1.3 and 1.6). Every question there was settled by enumerating rows — honest, but expensive: three variables need 8 rows, four need 16, and a real design would outlast the reader. Chapter 2 changes the game from *visiting rows* to *rewriting expressions*: a short list of laws that reshapes one circuit description into a cheaper, equivalent one on paper. This lesson lays the foundation — the axioms of Boolean algebra, packaged by E. V. Huntington in 1904 as postulates arranged in pairs.",
  },

  {
    kind: 'para',
    text: "Three milestones frame the story. In 1854 George Boole published *An Investigation of the Laws of Thought*, proposing that reasoning itself obeys an algebra — one whose objects are classes and propositions rather than quantities. In 1904 E. V. Huntington gave the young subject what every respectable algebra needs: a short, independent list of postulates from which everything else is proved. And in 1938 Claude Shannon, then a graduate student at MIT, showed in *A Symbolic Analysis of Relay and Switching Circuits* that the same algebra governs networks of switches — digital design has spoken Boolean ever since.",
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'The thesis that wired algebra into hardware',
    text: "Shannon's 1938 master's thesis is often called the most influential master's thesis in engineering. Its observation: a closed switch behaves like a true statement, an open switch like a false one, a series connection like AND, a parallel connection like OR. Circuit design became symbol manipulation — which is why this chapter can design hardware with a pencil and the six postulates of this lesson.",
  },

  {
    kind: 'para',
    text: "Strip away the history and an *algebraic structure* is three things bundled together: a set of objects, operators that combine them, and rules declaring what must always hold. The positive integers ℕ = {1, 2, 3, …} are closed under addition, but under subtraction they leak: 2 − 5 = −3 escapes the set. The integers ℤ go further — closed under +, identity 0 since x + 0 = x, and an inverse −x for every x since x + (−x) = 0. The reals with + and × form the richest familiar structure: two identities (0 and 1), inverses (−x, and 1/x for x ≠ 0), and the distributive law x × (y + z) = x × y + x × z. Boolean algebra keeps exactly this skeleton of set, operators and rules, but swaps in a two-element set and one law arithmetic has never heard of.",
  },

  {
    kind: 'figure',
    caption: "Figure 1. The anatomy every algebra shares: a SET of objects, OPERATORS that combine members, and RULES the combinations must obey — the three feed the structure, and theorems follow from the rules alone. Ordinary arithmetic (set ℤ, operators + and ×) and this chapter's switching algebra (set {0, 1}, operators +, ·, ') are two instances.",
    svg: dld21StructureSvg(),
  },

  {
    kind: 'terms',
    items: [
      { term: 'algebraic structure', def: 'A set with operators on it and rules declaring which combinations must hold — the trio this lesson builds for {0, 1}.' },
      { term: 'set', def: 'The objects an algebra computes with: B = {0, 1} here; ℕ, ℤ, ℝ in the ordinary examples.' },
      { term: 'operator', def: 'A rule that takes members of the set and returns a member: binary operators such as + and · consume two inputs, unary ones such as the complement consume one.' },
      { term: 'closure (P1)', def: 'Combining members never leaves the set: x + y and x · y both land back inside B.' },
      { term: 'identity element (P2)', def: 'An element that changes nothing: 0 for + (x + 0 = x), 1 for · (x · 1 = x).' },
      { term: 'inverse', def: 'An element that undoes its partner: in ℤ, −x undoes x under +. The Boolean analogue is the complement of P5.' },
      { term: 'distributive law (P4)', def: 'One operator passing through another: arithmetic knows × over +; Boolean algebra also demands + over ·.' },
      { term: 'postulate (axiom)', def: 'A rule asserted, not proved — the launchpad for every derived theorem.' },
    ],
  },

  {
    kind: 'para',
    text: "Why dress a two-symbol system in formal postulates? Because the object of study is not the two elements but the endless expressions built from them. Enumeration is honest but expensive — 8 rows for three variables, 16 for four, and no end in sight — while laws let an expression be *derived* into an equivalent one with fewer literals, and chapters 3 and 4 live on that craft. The axioms are the specification of the whole subject: everything Boolean — theorems, canonical forms, gates — is either in the list or derivable from it.",
  },

  { kind: 'heading', text: "Huntington's Postulates, in Pairs" },

  {
    kind: 'para',
    text: "Huntington's insight was symmetry: every rule about + comes with a mirror rule about ·, the identities 0 and 1 trading roles. We number the postulates P1 through P6 and read each pair as one contract with two clauses. One deliberate omission deserves a flag up front: associativity — (x + y) + z = x + (y + z) — appears in many textbook lists, but this chapter does not postulate it; it *does* hold, and it will be established the honest way, as the derived theorem T4, rather than assumed. A set with two operators satisfying P1–P6 is what *Boolean algebra* officially means.",
  },

  {
    kind: 'equation',
    latex: 'x + y \\in B \\quad\\text{and}\\quad x \\cdot y \\in B',
    note: 'P1 — closure: combining members of B must land back inside B, the demand subtraction violates on the positive integers.',
  },

  {
    kind: 'para',
    text: "P1 is closure, the rule that keeps the algebra from leaking: if x and y belong to B, then x + y and x · y must belong to B as well — the operators are total, never ejecting a computation from the set. P2 supplies the two anchors, called identity elements: 0 for addition and 1 for multiplication. Adding 0 leaves x alone; multiplying by 1 leaves x alone. Arithmetic uses the same elements for the same jobs, so these two postulates feel like home.",
  },

  {
    kind: 'equation',
    latex: 'x + 0 = x \\qquad x \\cdot 1 = x',
    note: 'P2 — identity elements: 0 serves +, 1 serves ·.',
  },

  {
    kind: 'para',
    text: "P3 is commutativity, in both flavors: the order of operands never matters. Ordinary + and × already behave this way, and on B the effect will be visible in the operator tables — each table is mirror-symmetric about its main diagonal, the (0, 1) and (1, 0) rows swapping places harmlessly. Commutativity halves the work of every later audit, because a fact checked on the off-diagonal rows needs only one of the two.",
  },

  {
    kind: 'equation',
    latex: 'x + y = y + x \\qquad x \\cdot y = y \\cdot x',
    note: 'P3 — commutativity for both operators.',
  },

  {
    kind: 'para',
    text: "P4 is distributivity, and it arrives as a pair with a split personality. The first clause, · distributing over +, is the workhorse arithmetic shares: x · (y + z) = x · y + x · z, the rule that expands products of sums. The second clause is the alien one: + distributing over ·, written x + y·z = (x + y)(x + z) — a law with no ordinary-algebra ancestor, and the single most important difference between Boolean algebra and the algebra of school. Both clauses are postulated here and verified exhaustively on B later in this lesson.",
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
    text: "Test x + y·z = (x + y)(x + z) with x = 2, y = 3, z = 4: the left side reads 2 + 3 × 4 = 2 + 12 = 14; the right side reads (2 + 3)(2 + 4) = 5 × 6 = 30. Fourteen and thirty disagree — the law is not arithmetic's own. It holds on B = {0, 1}, as Illustration 1 verifies across all 8 rows, and that gulf between the two number systems is both the price and the power of the Boolean world.",
  },

  {
    kind: 'para',
    text: "P5 introduces the third operator and the algebra's signature move: every element x acquires a complement, written x' and read 'x prime' or 'NOT x', such that x + x' = 1 and x · x' = 0. The closest ordinary-algebra analogue, the multiplicative inverse 1/x, exists only when x ≠ 0 and plays by multiplicative rules alone; the complement is stronger — it is both undo elements at once, and it exists for every member of B. Because the complement is an operator, expressions like x' + y are part of the language itself, with no division sign in sight.",
  },

  {
    kind: 'equation',
    latex: "x + x' = 1 \\qquad x \\cdot x' = 0",
    note: "P5 — the complement pair: x' undoes x additively (sum 1) and multiplicatively (product 0).",
  },

  {
    kind: 'para',
    text: "P6 looks like fine print and is load-bearing: the set must contain at least two distinct elements. Without it, the one-point algebra {0} — where 0 + 0 = 0, 0 · 0 = 0 and 0' = 0 — would satisfy every other postulate vacuously, and the theory would collapse into a single element talking to itself. B = {0, 1} supplies exactly the two elements demanded, with 0 the low or false level and 1 the high or true level — lesson 1.1's two levels, now with laws attached.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'P1 — closure', def: 'x + y and x · y stay in B whenever x and y do.' },
      { term: 'P2 — identity', def: '0 is the identity for + and 1 is the identity for ·.' },
      { term: 'P3 — commutativity', def: 'x + y = y + x and x · y = y · x: operand order is irrelevant.' },
      { term: 'P4 — distributivity', def: '· spreads over +, and — alien to arithmetic — + spreads over ·.' },
      { term: 'P5 — complement', def: "Every x has a partner x' with x + x' = 1 and x · x' = 0." },
      { term: 'P6 — two elements', def: 'The set carries at least two distinct elements; the trivial one-point algebra is excluded.' },
      { term: 'duality', def: 'The mirror symmetry of the postulate list: swap + with · and 0 with 1, and every clause maps onto its twin.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Duality is a factory, not a slogan',
    text: 'Read the postulate list twice: once as written, once with + and · swapped and 0 and 1 exchanged. Every clause lands exactly on its twin, so anything proved about + arrives with a free proof about ·. The next lesson turns this observation into working machinery — the duality craft — and the minimization shortcuts of chapter 3 lean on it repeatedly.',
  },

  { kind: 'heading', text: 'The Two-Valued Algebra B = {0, 1}' },

  {
    kind: 'para',
    text: "Postulates are demands; now supply the object that meets them. Take the two-element set B = {0, 1}, two binary operators + (OR) and · (AND) defined by lookup tables, and one unary operator ' (NOT). The binary operators see only 2 × 2 = 4 input rows and the unary operator only 2, so the entire audit is finite — every postulate settles by direct inspection. The tables below are the pinned behavior of the algebra; memorize them as the number line of lesson 1.1 was memorized.",
  },

  {
    kind: 'figure',
    caption: 'Figure 2. The three operator tables of B = {0, 1}: AND returns 1 only on row (1, 1) — the pinned column 0001; OR returns 0 only on row (0, 0) — the pinned column 0111; NOT maps 0 → 1 and 1 → 0. Shaded columns mark the outputs.',
    svg: dld21TablesSvg(),
  },

  {
    kind: 'table',
    caption: "The three operator tables of B = {0, 1} in one grid: AND reads 0, 0, 0, 1 down the rows; OR reads 0, 1, 1, 1; NOT reads 1, 1, 0, 0 — the complement depends only on x, so each row's NOT value equals x' for that row's x.",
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
    text: "Three habits make the tables permanent. The AND column x · y is 1 only when both inputs are 1 — read it downward: 0, 0, 0, 1. The OR column x + y is 0 only when both inputs are 0: 0, 1, 1, 1. NOT is the flip: x' = 1 when x = 0 and x' = 0 when x = 1. Shannon's switch reading remains the fastest intuition — · is two switches in series (current flows only when both close), + is two switches in parallel (current flows when either closes), and ' is the normally-closed contact that opens when its variable turns true.",
  },

  {
    kind: 'derivation',
    title: 'Auditing the easy postulates against the tables',
    statement: 'On a two-element set, auditing a postulate means looking up at most four rows — two for the unary operator, four (x, y) for the binary ones.',
    steps: [
      { label: 'P1 — closure on sight', formula: 'x \\cdot y \\in \\{0, 1\\}, \\quad x + y \\in \\{0, 1\\}', explanation: 'Every cell of both binary tables is 0 or 1 — the operators cannot produce anything outside B.' },
      { label: 'P2 — additive identity', formula: '0 + 0 = 0, \\quad 1 + 0 = 1', explanation: 'OR-column lookups at rows (0, 0) and (1, 0): appending 0 never changes x.' },
      { label: 'P2 — multiplicative identity', formula: '0 \\cdot 1 = 0, \\quad 1 \\cdot 1 = 1', explanation: 'AND-column lookups at rows (0, 1) and (1, 1): 1 multiplies without effect.' },
      { label: 'P3 — the mirror rows', formula: '0 + 1 = 1 = 1 + 0, \\quad 0 \\cdot 1 = 0 = 1 \\cdot 0', explanation: 'The two off-diagonal rows of each table agree, so operand order is irrelevant.' },
      { label: "P5 — the complement at x = 0", formula: "x' = 1: \\; 0 + 1 = 1, \\; 0 \\cdot 1 = 0", explanation: 'The NOT table sends 0 to 1; the OR row (0, 1) returns 1 and the AND row (0, 1) returns 0.' },
      { label: 'P5 — the complement at x = 1', formula: "x' = 0: \\; 1 + 0 = 1, \\; 1 \\cdot 0 = 0", explanation: 'The OR row (1, 0) returns 1 and the AND row (1, 0) returns 0 — both laws pass again.' },
      { label: 'P6 — two distinct elements', formula: '|B| = 2, \\quad 0 \\ne 1', explanation: 'The set carries exactly the two distinct elements the postulate demands.' },
    ],
    result: 'P1, P2, P3, P5 and P6 pass by direct lookup on B = {0, 1} — the engine audit agrees, marking each True; only P4 needs the longer march of Illustration 1.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Verify the alien law x + yz = (x + y)(x + z) on all 8 rows of B.',
    steps: [
      'Take the two sides, $x + yz$ and $(x + y)(x + z)$, and march $(x, y, z)$ through 000, 001, 010, 011, 100, 101, 110, 111 — every row of the three-variable universe.',
      'Now let x = 0 (rows 000–011): y·z is 0 for 000, 001 and 010, and 1 for 011, so the left side reads 0, 0, 0, then 0 + 1 = 1.',
      'So the right side must match: at 000, (0 + 0)(0 + 0) = 0 · 0 = 0; at 001, (0 + 0)(0 + 1) = 0 · 1 = 0; at 010, (0 + 1)(0 + 0) = 1 · 0 = 0; at 011, (0 + 1)(0 + 1) = 1 · 1 = 1 — four agreements.',
      'Now let x = 1 (rows 100–111): the left side is 1 + (y·z), and the OR table gives 1 + 0 = 1 and 1 + 1 = 1, so the left side reads 1 on all four rows.',
      'So the right side follows: (1 + y)(1 + z) has both factors equal to 1 regardless of y and z, and 1 · 1 = 1 — four more agreements.',
      'Check one row in full — at 011: left side 0 + 1·1 = 0 + 1 = 1; right side (0 + 1)(0 + 1) = 1 · 1 = 1.',
      'Hence the two sides agree on all 8 rows: the alien law holds on B, exactly as the exhaustive audit reports — P4(b) True, alongside P4(a).',
    ],
  },

  {
    kind: 'para',
    text: "The verdict is unanimous. P1, P2, P3, P5 and P6 were audited by direct lookup; P4 holds in both clauses — the familiar one by the same finite inspection, the alien one through all 8 rows of Illustration 1. The engine's exhaustive audit agrees on every line: each postulate True. Even associativity — pointedly absent from the list — holds on B and will be established as the derived theorem T4, not swallowed as an assumption. B = {0, 1} with these three operators is a certified Boolean algebra, the smallest one switching circuits can live in.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam radar: postulate-spotting',
    text: "The GATE Digital Logic section loves one-liners from this lesson: the identity element for OR (0) or for AND (1), the postulate a statement such as x + yz = (x + y)(x + z) instantiates (P4, + over ·), or why a one-element algebra is outlawed (P6). Answer from the pairs, not from memorized prose: every postulate has a + clause and a · clause. The distractors are almost always the wrong twin.",
  },

  {
    kind: 'para',
    text: "With the axioms certified on B, the machinery can start turning. Later in this lesson we contrast B with ordinary algebra clause by clause and fix the precedence discipline — NOT, then AND, then OR — that gives unparenthesized expressions like x' + yz a single meaning. The next lesson derives theorems T1 through T6 and the duality craft; lesson 2.3 builds canonical forms; lesson 2.4 walks all 16 two-variable functions into gates and IC families. Every one of those climbs stands on the six postulates you can now verify on a table smaller than a bus ticket.",
  },
]
