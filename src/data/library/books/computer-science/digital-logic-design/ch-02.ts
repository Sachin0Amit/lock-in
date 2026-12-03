import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 2 "Boolean Algebra and Logic Gates"
 * (STAGED close by the CS RUN 19 swarm, 2026-12-03, under the
 * whole-chapter cadence: seats 2.1 'The Axioms of Boolean Algebra'
 * (V-DLD21, key [1,3,4,2,0]) and 2.2 'Theorems and the Duality Craft'
 * (V-DLD22, key [0,1,3,4,2]) shipped whole; seats 2.3 'Canonical and
 * Standard Forms' (parts a/b banked in docs/research/dld-ch02-wip),
 * 2.4 'The Gate Census and the IC Families' (part a banked) and 2.R
 * 'Unit 2 Completion Review' ride the next fire under the time-budget
 * law - the RUN 16 staged-close precedent; the gateway's empty-response
 * wall + a sandbox recycle consumed the budget).
 *
 * PROVENANCE: ground = the RUN 19 reference scans banked under citation
 * keys `cs-dld-mano-ch2` (Mano, Digital Logic and Computer Design, ch.2 -
 * Drive cs-14, real book) and `cs-dld-nptel-ds` (NPTEL Digital Systems
 * 106108099, Modules 2-3, internet) - both logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld2.py (brute-force + exhaustive truth-table
 * verification) and closed by the Z census (scripts/verify-cs-book2-ch02.ts).
 */

// ==================== SEAT 2.1 ====================

// ----- part-dld21-a.ts -----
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
  { kind: 'para', text: 'The fastest way to internalize the postulates is to see what they refuse to carry over from the algebra you learned in school. The first refusal is the associative law: Huntington\u2019s list of 1904 simply omits it, and that omission is not carelessness. Associativity in Boolean algebra is a *theorem* — Theorem 4 — derived from the six postulates rather than demanded of them, and the derivation matters because it shows the postulate set is not minimal padding but a genuine skeleton. On the two-element set the law does hold (the engine\u2019s exhaustive check confirms $x + (y + z) = (x + y) + z$ and $x \\cdot (y \\cdot z) = (x \\cdot y) \\cdot z$ on all eight rows), so nothing is lost — but the *status* of the law changes: it is earned, not assumed.' },
  { kind: 'para', text: 'The second refusal is the one that startles every newcomer: Boolean algebra lets OR distribute over AND. In ordinary numbers $2 + (3 \\times 5) = 17$ while $(2 + 3) \\times (2 + 5) = 35$, and no algebra of numbers ever repairs that gap. In Boolean algebra the twin laws stand together — $x \\cdot (y + z) = xy + xz$ and $x + yz = (x + y)(x + z)$ — each the exact dual of the other. The second law is not a curiosity; it is what makes product-of-sums forms respectable, and seat 2.3 will lean on it heavily when canonical forms arrive in their two costumes.' },
  { kind: 'callout', tone: 'warn', title: 'The distributive law that ordinary algebra denies you', text: 'The identity $x + yz = (x + y)(x + z)$ is a theorem of Boolean algebra and a falsehood of ordinary algebra. The engine verified it on all eight rows of $(x, y, z)$ — and the same eight rows refute it for ordinary numbers. When you feel your hands reaching for an ordinary-algebra reflex, pause and check which algebra you are standing in.' },
  { kind: 'para', text: 'The third refusal removes subtraction and division entirely. Postulate 5 defines a complement, but no inverse: there is no element $y$ with $x + y = 0$ other than the trivial case, and no element $z$ with $x \\cdot z = 1$ beyond $x = 1$. One minus sign, and the structure would collapse into something else entirely. The practical consequence is a rule of craft: every Boolean identity is an *equivalence between expressions*, never a rearrangement by cancellation. You may not subtract $y$ from both sides; you may only rewrite each side until the postulates declare them the same. Fourth, the complement $x\u2019$ is a first-class operator with its own column in the operator tables — ordinary algebra simply has no counterpart of $x\u2019$ sitting beside $x$. And fifth, the set $B = \\{0, 1\\}$ carries exactly two elements where the real numbers carry infinitely many; every census the chapter prints (4 functions of one variable, 16 of two, 256 of three) is that smallness compounded.' },
  { kind: 'terms', items: [
    { term: 'Derived theorem', def: 'A law not in the postulate list but provable from it — associativity is Theorem 4 here, derived, not assumed.' },
    { term: 'No-inverses property', def: 'Boolean algebra has no subtraction or division; identities are proven by rewriting both sides, never by cancelling.' },
  ] },
  { kind: 'example', title: 'Illustration 2. Evaluate $x\u2019y\u2019 + xz$ under the precedence discipline.', steps: [
    'Take the rows one at a time with $z = 1$ fixed, complementing first, multiplying second, adding last.',
    'So, row $(x, y) = (0, 0)$: the complements give $x\u2019 = 1$ and $y\u2019 = 1$, so $x\u2019y\u2019 = 1 \\cdot 1 = 1$ and $xz = 0 \\cdot 1 = 0$; the sum is $1 + 0 = 1$.',
    'Now, row $(0, 1)$: $x\u2019y\u2019 = 1 \\cdot 0 = 0$ and $xz = 0 \\cdot 1 = 0$; the sum is $0 + 0 = 0$.',
    'Now, row $(1, 0)$: $x\u2019y\u2019 = 0 \\cdot 1 = 0$ and $xz = 1 \\cdot 1 = 1$; the sum is $0 + 1 = 1$.',
    'Now, row $(1, 1)$: $x\u2019y\u2019 = 0 \\cdot 0 = 0$ and $xz = 1 \\cdot 1 = 1$; the sum is $0 + 1 = 1$.',
    'Hence the result column reads $[1, 0, 1, 1]$ over the rows $xy = 00, 01, 10, 11$ — four rows, four honest evaluations, and every intermediate a one-step look at the operator tables.',
  ], answer: '$x\u2019y\u2019 + xz$ at $z = 1$ reads $[1, 0, 1, 1]$ over $xy = 00, 01, 10, 11$.' },
  { kind: 'heading', text: 'Precedence: the Grammar That Decides Which Tree You Drew' },
  { kind: 'para', text: 'An expression like $x\u2019 + yz$ is not a string of symbols with a free-for-all meaning; Boolean expressions carry a precedence grammar exactly as arithmetic does. Complement binds tightest, AND binds next, OR binds last, and parentheses override all three. The grammar matters because each reading *is* a different expression tree, and different trees can compute different functions from the same symbols. The engine\u2019s witness row makes the trap concrete: at $(x, y, z) = (0, 0, 0)$ the precedence reading gives $x\u2019 + yz = 1 + (0 \\cdot 0) = 1 + 0 = 1$, while the parenthesized reading gives $(x\u2019 + y) \\cdot z = (1 + 0) \\cdot 0 = 1 \\cdot 0 = 0$ — one and zero from the same three variables. The row $(0, 1, 0)$ betrays the same split, $1$ against $0$; the row $(1, 0, 0)$ happens to agree at $0 = 0$, which is exactly why a single spot-check can fool you.' },
  { kind: 'figure', caption: 'The same symbols under two readings: precedence builds the complement-then-AND-then-OR tree on the left; adding parentheses reorders the tree on the right. The pinned row (0,0,0) splits them: 1 against 0.', svg: dld21PrecedenceSvg() },
  { kind: 'para', text: 'The first expression census of the chapter falls straight out of this discipline. Evaluate $x\u2019y + xy\u2019$ on the four rows $xy = 00, 01, 10, 11$: row 00 gives $1 \\cdot 0 + 0 \\cdot 1 = 0$, row 01 gives $1 \\cdot 1 + 0 \\cdot 0 = 1$, row 10 gives $0 \\cdot 0 + 1 \\cdot 1 = 1$, row 11 gives $0 \\cdot 1 + 1 \\cdot 0 = 0$. The column $[0, 1, 1, 0]$ is XOR\u2019s column — the engine confirms the identity on every row — and it is worth pausing on: the very first two-term expression a student composes from the postulate tables lands on the one operator that gets its own gate in seat 2.4. The sibling census $x\u2019y\u2019 + x\u2019y = x\u2019(y\u2019 + y) = x\u2019 \\cdot 1 = x\u2019$ collapses to the complement column $[1, 1, 0, 0]$ by one factoring step and P5(a) — algebra and grammar working together for the first time.' },
  { kind: 'para', text: 'And the census behind all censuses: a Boolean function of $n$ variables *is* one column of $2^n$ output bits, one bit per input row. Choose each bit freely and you have counted every possible function: $n = 1$ gives $2^2 = 4$ functions, $n = 2$ gives $2^4 = 16$, $n = 3$ gives $2^8 = 256$, and $n = 4$ gives $2^{16} = 65{,}536$. The column view makes the arithmetic honest — nothing is assumed about expressibility or gates; it is pure counting over the operator tables of this seat. Seat 2.4 will walk those sixteen two-variable columns one by one and name the families they fall into.' },
  { kind: 'callout', tone: 'insight', title: 'Count the columns, not the formulas', text: 'The census $2^{2^n}$ counts *functions*, not expressions. Sixteen functions of two variables, but infinitely many expressions that name them — the whole craft of seats 2.2 and 2.3 is navigating from an arbitrary expression to the column it names, and the whole craft of ch.3 is finding the cheapest expression that names it.' },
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
    text: "Everything chapter 2 does from here is derived, not assumed: it is pulled out of the six postulates you have just verified, plus nothing. The theorems of the next seat — idempotence, De Morgan's laws, absorption, the whole ladder T1 through T6 — are proved from P1–P6 and earlier theorems alone, and that discipline is precisely what makes them theorems rather than new assumptions. Lesson 2.3 assembles canonical forms from those theorems, and lesson 2.4 turns the operator tables of this lesson into gate symbols and the 16-function census into the gate census. The postulates are the license; the theorems are the craft. Any 'law' that cannot be traced back along that chain — and the ordinary-algebra habits of section 4 are exactly such impostors — is not Boolean law, no matter how familiar it feels.",
  },

  {
    kind: 'para',
    text: "The forward map is short. Seat 2.2 climbs the theorem ladder one rung at a time, each rung citing only the postulates and the rungs below it, and pairs every rung with its dual — the mirror structure Huntington built into the postulate list halves the proving work. Seat 2.3 uses the ladder to build canonical and standard forms, the bridge from algebra to circuit descriptions. And seat 2.4 is the chapter door into hardware: the AND, OR and NOT tables you verified become gates, the two-element set becomes voltage levels on a wire, and the census of functions becomes a census of gates, ending in the IC families of real parts. None of those doors opens without the six postulates — each later proof, form and gate is the axioms wearing different clothes.",
  },

  {
    kind: 'para',
    text: "You now own a certification procedure, and that is the section's real payoff. Given any proposed algebra — a set, two binary operators, one unary operator — you can audit it postulate by postulate, and when the set is finite the audit is exhaustive: look up every row. That is how B = {0, 1} was certified in this lesson, and the same four-lookup discipline settles any impostor on the spot. Chapter 1 supplies the reasons this matters: lesson 1.1's two levels gave the symbols, and lesson 1.3's complement returns here as the operator of P5, promoted from bit-flip to algebraic citizen. Chapter 3 will spend the axioms' credit, compressing expressions to fewer literals; the GATE exam's Digital Logic section keeps billing the same account — see the radar below.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'B = {0, 1} is a Boolean algebra, not the Boolean algebra',
    text: "The six postulates never name their elements. Any set carrying two operators that satisfy P1–P6 is a Boolean algebra: the power set of any universe, with union, intersection and set-complement in the roles of +, · and ', is one of any size, and four-element and larger algebras exist as well. What singles out B = {0, 1} is P6's floor plus hardware: a wire holds one of two levels, so the smallest Boolean algebra is the one circuits speak. Larger carriers matter elsewhere in mathematics, but every gate behind chapter 2's door implements the two-element tables — {0, 1} is not unique as an algebra, only as the algebra hardware talks.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam radar: derivations, not lookups',
    text: "GATE CS's Digital Logic section asks for postulate-based derivations as standard fare: prove a stated law from P1–P6 and the theorems before it, or pick the genuine identity among plausible fakes. The scoring habit to build here: cite the postulate or theorem behind each step, and never justify a step with 'it works for ordinary numbers' — that is exactly the license violation section 4 outlawed. The theorem ladder of the next seat rehearses the genre; the quiz below drills the citation reflex on the postulates themselves.",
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
          'P4 postulates distribution in both directions: · over +, the clause arithmetic shares (2 · (3 + 4) = 14 = 2 · 3 + 2 · 4), and + over ·, the alien clause only Boolean algebra obeys. Option 1 names both, so it is the pair as the lesson wrote it. Option 0 keeps only the familiar clause — but the alien clause is a genuinely new law, which is exactly why Huntington had to postulate it separately; a one-clause P4 is not the postulate the exhaustive audit marked True. Option 2 is P3 — the commutativity pair, the wrong postulate entirely. Option 3 smuggles in an ordinary-algebra inheritance: section 4’s first warning is that arithmetic’s habits do not transfer automatically, so the familiar clause must be postulated, not assumed. Option 4 swaps the right-hand sides, and the swap fails on B: at (x, y, z) = (1, 0, 0), x · (y + z) = 1 · (0 + 0) = 0 while (x + y)(x + z) = (1 + 0)(1 + 0) = 1 · 1 = 1.',
      },
      {
        q: "Which statement is P4's second clause — the alien distributive law that ordinary algebra does not satisfy?",
        options: [
          'x · (y + z) = x · y + x · z',
          '(x + y) + z = x + (y + z)',
          'x + 0 = x',
          'x + y · z = (x + y)(x + z)',
          "x · x' = 0",
        ],
        answer: 3,
        explain:
          'The alien law is + distributing over ·: option 3. Arithmetic refutes it — 2 + 3 · 4 = 14 while (2 + 3)(2 + 4) = 5 · 6 = 30, the lesson’s printed counterexample — yet it holds on all 8 rows of B, as Illustration 1 verified. Option 0 is P4’s first clause, · over +, which ordinary numbers do satisfy — familiar, not alien. Option 1 is associativity, which this postulate list does not even contain; on B it holds, but as the derived theorem T4, not as a postulate. Option 2 is P2’s identity clause — an anchor element, not a distribution of anything. Option 4 is P5’s complement clause, a law relating x to its own complement x’ with no second operator being distributed at all.',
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
          'At x = 0 the complement is x’ = 1, so both lookups read the tables at the row (0, 1): the OR column gives 0 + 1 = 1 and the AND column gives 0 · 1 = 0 — option 4, and both demanded values land (sum 1, product 0). Option 0 is a genuine P5 check but at the other element: 1 + 0 = 1 and 1 · 0 = 0 belong to x = 1, where the NOT table gives x’ = 0. Option 1 pairs x = 0 with x’ = 0, contradicting NOT(0) = 1, and its sum 0 + 0 = 0 fails the demand x + x’ = 1 outright. Option 2 gets the sum right but reads the AND row (0, 1) as 1 — the pinned AND column 0, 0, 0, 1 has row (0, 1) = 0. Option 3 pairs x = 1 with x’ = 1, contradicting NOT(1) = 0, and its product 1 · 1 = 1 fails the demand x · x’ = 0.',
      },
      {
        q: 'How many distinct Boolean functions do 3 variables admit, and what does the exponent count?',
        options: [
          '8 — one output choice per variable: 2^3',
          '16 — the two-variable census carries over unchanged',
          '256 — 2^(2^3) = 2^8: each of the 8 rows independently takes 0 or 1',
          '64 — 2^(2 · 3), one bit per variable pair',
          '65,536 — 2^(2^4), the census of four variables',
        ],
        answer: 2,
        explain:
          'A function is decided row by row: n = 3 gives 2^3 = 8 input rows, and each row’s output is an independent 0-or-1 choice, so the count is 2^8 = 256 — option 2, the pinned census value. Option 0 counts the rows (the domain, 2^3) and mistakes them for functions; the row count is the exponent’s inner story, not the answer. Option 1 is n = 2’s census; adding a variable doubles the rows, and doubling the rows squares the count — 16 becomes 256, it does not carry over. Option 3 misreads the structure as 2^(2 · 3) = 2^6 = 64; the true form is 2 raised to (2^3), a tower, not a product in the exponent. Option 4 is the pinned n = 4 value, 2^(2^4) = 65,536 — one variable too many for the question asked.',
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
          'The discipline ranks NOT above AND above OR, so x’ + yz reads x’ + (y · z) — option 0. Option 1 is precisely the binding trap the lesson exposed: it is a different function, differing from x’ + yz at the pinned rows (0, 0, 0) and (0, 1, 0), where it evaluates (1 + 0) · 0 = 1 · 0 = 0 and (1 + 1) · 0 = 1 · 0 = 0 while x’ + yz evaluates 1 + (0 · 0) = 1 + 0 = 1 on both rows. Option 2 attaches the product to the wrong pair — the expression as written contains yz, not x’y. Option 3 erases the ranking that makes · tighter than +; if the two bound equally, the pinned differing-row pair could never exist, since the readings would always coincide. Option 4 moves the complement onto a variable it does not belong to: x’ is x’s complement only, defined through the NOT table that sends 0 → 1 and 1 → 0.',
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
            q: "Verify the complement postulate P5 row by row on B = {0, 1}: for x = 0 and x = 1, check both x + x' = 1 and x · x' = 0 against the pinned operator tables.",
            solution: [
              "Take the NOT table as the whole story of x': it sends 0 → 1 and 1 → 0, so x' = 1 when x = 0 and x' = 0 when x = 1.",
              'Now check x = 0: the sum lookup is the OR row (0, 1) — 0 + 1 = 1 ✓ — and the product lookup is the AND row (0, 1) — 0 · 1 = 0 ✓. Both demands of P5 are met at once.',
              "Now check x = 1: the OR row (1, 0) gives 1 + 0 = 1 ✓ and the AND row (1, 0) gives 1 · 0 = 0 ✓ — both demands met again.",
              'So the sum column of the grid reads 1, 1 and the product column reads 0, 0 — every cell lands on the value its law demands, which is why both columns are tinted green.',
              'Check exhaustiveness: x has only the values 0 and 1, and both were visited — there is no third row to betray the proof.',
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
            q: 'Use the census formula 2^(2^n) to count the distinct Boolean functions of 3 variables and of 4 variables, showing the one-step arithmetic at each stage.',
            solution: [
              'Take the census rule from the lesson: n variables occupy 2^n input rows, and a function is an independent 0-or-1 choice on every row — hence 2 raised to the number of rows.',
              'Now n = 3: rows = 2^3 = 8, so functions = 2^8 = 256.',
              'Now n = 4: rows = 2^4 = 16, so functions = 2^16 = 65,536.',
              'So the census ladder reads 4, 16, 256, 65,536 for n = 1, 2, 3, 4 — each new variable doubles the rows and thereby squares the census, since 2^(2 · 2^n) = (2^(2^n))².',
              'Check the squaring rule by hand: from n = 3 to n = 4, 256² = 65,536 ✓ — it agrees with the direct 2^16.',
              'Hence 256 functions of three variables and 65,536 functions of four variables, exactly as pinned.',
            ],
            answer: 'n = 3: 2^(2^3) = 2^8 = 256; n = 4: 2^(2^4) = 2^16 = 65,536.',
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
              'So the column reads 0, 1, 1, 1, 1, 1, 0, 0 down xyz = 000 … 111, and the OR table guarantees each verdict: OR returns 1 the moment any term is 1, and 0 only when all three terms are 0.',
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
            q: 'Show that P1 (closure), P2 (identity) and P3 (commutativity) are certified on B = {0, 1} by direct table lookup alone — count the lookups — and then state exactly what P4, P5 and P6 each add that P1–P3 do not supply.',
            solution: [
              'Take P1 first: closure asks whether outputs ever leave B. The AND column reads 0, 0, 0, 1 and the OR column reads 0, 1, 1, 1 — eight cells, every one a member of {0, 1}. Closure holds on sight: 4 lookups.',
              'Now P2: identity asks for anchors. OR rows (0, 0) and (1, 0) give 0 + 0 = 0 and 1 + 0 = 1, so x + 0 = x; AND rows (0, 1) and (1, 1) give 0 · 1 = 0 and 1 · 1 = 1, so x · 1 = x — 4 more lookups.',
              'Now P3: commutativity lives on the off-diagonal rows — 0 + 1 = 1 = 1 + 0 and 0 · 1 = 0 = 1 · 0 — just 2 lookups, since the diagonal rows (0, 0) and (1, 1) are trivially symmetric.',
              'So ten lookups in all certify P1–P3 on B — no derivation anywhere, only reading the tables.',
              'Now what the rest adds: P4 contributes the two distributive laws — statements about triples (x, y, z), which is why their audit needs the 8-row march of Illustration 1 rather than the 4-row pair tables; the alien clause + over · is a genuinely new law, not a consequence of tidy pair behavior. P5 contributes the complement operator x’, the third operator without which there is no NOT and no De Morgan machinery ahead. P6 contributes the two-element floor: it outlaws the one-point algebra {0}, where 1 = 0 and every law would collapse to 0 = 0.',
              'Check the division of labor: P1–P3 say the tables are tidy; P4–P6 say the algebra has content — two distributive directions, a real complement, and two genuinely distinct elements.',
              'Hence P1–P3 are verified by ten direct lookups (4 + 4 + 2); P4 adds bidirectional distributivity, P5 the complement operator, P6 the two-element floor.',
            ],
            answer: 'P1–P3 hold on B by ten direct lookups (4 + 4 + 2); P4 adds both distributive laws, P5 the complement operator, P6 the two-element floor.',
          },
          {
            q: "From the column view, explain why exactly 16 functions of two variables exist, then verify from the operator tables that the bit-flip of XOR's column [0, 1, 1, 0] is the column of XNOR = x'y' + xy — and not the x' column.",
            solution: [
              'Take the column view from Illustration 3: a function of two variables is its output column down the four rows (x, y) = 00, 01, 10, 11 — a 4-bit word.',
              'Now count: each of the 4 rows independently takes 0 or 1, so the words run from 0000 through 1111 and the census is 2^4 = 16 — pinned.',
              "So every function owns exactly one word; XOR's word is the pinned column [0, 1, 1, 0] (the engine-verified x'y + xy').",
              'Now flip every bit of that word: [0, 1, 1, 0] becomes [1, 0, 0, 1] — the column of the complement function, because a function’s table column and its complement’s column differ in every row.',
              'Check which inhabitant owns [1, 0, 0, 1] by evaluating XNOR = x’y’ + xy straight from the tables: at 00 → 1 · 1 + 0 · 0 = 1 + 0 = 1; at 01 → 0 · 0 + 0 · 1 = 0 + 0 = 0; at 10 → 0 · 0 + 1 · 0 = 0 + 0 = 0; at 11 → 0 · 1 + 1 · 1 = 0 + 1 = 1. Column [1, 0, 0, 1] — it is XNOR’s.',
              "So the flip lands on XNOR, not on the x' column [1, 1, 0, 0]: x' is constant down the rows (1 wherever x = 0, 0 wherever x = 1) because it complements one variable, while flipping XOR's column complements a whole function row by row.",
              'Hence exactly 16 functions exist because there are exactly 16 four-bit columns, and XOR’s complement-check comes out [1, 0, 0, 1] = XNOR — derived from the tables and matching the pinned XNOR column.',
            ],
            answer: "16 functions = 2^4 columns; flipping XOR's [0, 1, 1, 0] gives [1, 0, 0, 1] = XNOR's column (x'y' + xy), not the x' column [1, 1, 0, 0].",
          },
        ],
      },
    ],
  },
]

// ==================== SEAT 2.2 ====================

// ----- part-dld22-a.ts -----
/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld22LadderSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const rows = [
    { t: 'T1', name: 'idempotence', a: 'x + x = x', b: 'x · x = x', v: 'True · True' },
    { t: 'T2', name: 'domination', a: 'x + 1 = 1', b: 'x · 0 = 0', v: 'True · True' },
    { t: 'T3', name: 'involution — self-dual', a: "(x')' = x", b: "(x')' = x", v: 'True' },
    { t: 'T4', name: 'associativity', a: 'x + (y + z) = (x + y) + z', b: 'x(yz) = (xy)z', v: 'True · True' },
    { t: 'T5', name: "De Morgan's theorems", a: "(x + y)' = x'y'", b: "(xy)' = x' + y'", v: 'True · True' },
    { t: 'T6', name: 'absorption', a: 'x + xy = x', b: 'x(x + y) = x', v: 'True · True' },
  ]
  const title = `<text x="24" y="26" font-size="13" font-weight="700" fill="#1e293b" ${halo}>The theorem ladder — six rungs, each arriving as a dual (a)/(b) pair</text>`
  const mirrorLabel = `<text x="340" y="46" font-size="12" font-weight="600" fill="#7c3aed" text-anchor="middle" ${halo}>duality mirror</text>`
  const head = (x: number, s: string) =>
    `<text x="${x}" y="66" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const name = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="12" font-style="italic" fill="#64748b" ${halo}>${s}</text>`
  const formula = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${s}</text>`
  const verdict = (y: number, s: string) =>
    `<text x="660" y="${y}" font-size="12" font-weight="600" fill="#059669" text-anchor="middle" ${halo}>${s}</text>`
  const mirror = `<line x1="340" y1="52" x2="340" y2="396" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>`
  let body = ''
  for (let i = 0; i < rows.length; i++) {
    const top = 78 + 54 * i
    const op = i % 2 === 0 ? 0.10 : 0.16
    const r = rows[i]
    body += `<rect x="64" y="${top}" width="258" height="48" rx="6" fill="#2563eb" fill-opacity="${op}" stroke="#2563eb" stroke-width="1"/>`
    body += `<rect x="358" y="${top}" width="258" height="48" rx="6" fill="#7c3aed" fill-opacity="${op}" stroke="#7c3aed" stroke-width="1"/>`
    body += `<circle cx="340" cy="${top + 24}" r="13" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="1.5"/>`
    body += `<text x="340" y="${top + 28}" font-size="12" font-weight="700" fill="#7c3aed" text-anchor="middle" ${halo}>${r.t}</text>`
    body += name(76, top + 17, r.name)
    body += formula(193, top + 37, r.a)
    body += formula(487, top + 37, r.b)
    body += verdict(top + 28, r.v)
  }
  const footer = `<rect x="16" y="406" width="672" height="36" rx="8" fill="#1e293b" fill-opacity="0.10"/>
  <text x="28" y="421" font-size="12" fill="#1e293b" ${halo}>All twelve statements engine-verified True by perfect induction — every truth-table row checked.</text>
  <text x="28" y="437" font-size="12" fill="#64748b" ${halo}>Proof sizes: T1, T2, T3 on 2 rows; T5 and T6 on 4 rows; T4 on all 8 rows of (x, y, z).</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 704 452" role="img" aria-label="The theorem ladder T1 to T6 as a two-column paired table: each rung shows the OR-form in the left column and its dual AND-form in the right column, separated by a dashed duality mirror with the theorem number T1 to T6 sitting on the mirror. The rungs are idempotence, domination, involution (self-dual), associativity, De Morgan's theorems and absorption, and every statement is marked True by perfect induction." font-family="${F}">
  ${title}
  ${mirrorLabel}
  ${head(36, 'rung')}
  ${head(193, '(a) — the OR-form')}
  ${head(487, '(b) — the AND-form')}
  ${head(660, 'verdicts')}
  ${mirror}
  ${body}
  ${footer}
</svg>`
}

export function dld22DualSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 352" role="img" aria-label="Dual-mapping diagram: the expression x + x'y on the left of a dashed mirror maps to its dual x(x' + y) on the right; the legend records the swaps plus for dot and 0 for 1 while variables stay untouched; the footer states that since x + x'y = x + y is True, its dual x(x' + y) = xy is True as well, each side collapsing 3 literals to 2." font-family="${F}">
  <defs>
    <marker id="dld22d-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#64748b"/></marker>
  </defs>
  <text x="24" y="26" font-size="13" font-weight="700" fill="#1e293b" ${halo}>The dual craft applied to x + x'y — swap the operators, spare the variables</text>
  <text x="340" y="48" font-size="12" font-weight="600" fill="#7c3aed" text-anchor="middle" ${halo}>the dual map</text>
  <line x1="340" y1="56" x2="340" y2="208" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>
  <rect x="40" y="66" width="240" height="94" rx="10" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>
  <text x="160" y="90" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>the expression</text>
  <text x="160" y="126" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>x + x'y</text>
  <rect x="400" y="66" width="240" height="94" rx="10" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="520" y="90" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>its dual</text>
  <text x="520" y="126" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>x(x' + y)</text>
  <line x1="286" y1="113" x2="394" y2="113" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld22d-arr)"/>
  <text x="160" y="182" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>reads: x OR (NOT x AND y)</text>
  <text x="520" y="182" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>reads: x AND (NOT x OR y)</text>
  <rect x="230" y="214" width="220" height="76" rx="8" fill="#1e293b" fill-opacity="0.10" stroke="#64748b" stroke-width="1"/>
  <text x="340" y="236" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle" ${halo}>+ ↔ ·</text>
  <text x="340" y="258" font-size="13" font-weight="700" fill="#7c3aed" text-anchor="middle" ${halo}>0 ↔ 1</text>
  <text x="340" y="278" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>variables stay untouched</text>
  <rect x="40" y="306" width="600" height="34" rx="8" fill="#059669" fill-opacity="0.12"/>
  <text x="52" y="320" font-size="12" fill="#1e293b" ${halo}>The identity dividend: x + x'y = x + y True → its dual x(x' + y) = xy True (engine, 4 rows).</text>
  <text x="52" y="334" font-size="12" fill="#64748b" ${halo}>Each side collapses 3 literals to 2 — the twin simplifications proved in Illustration 1.</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 2.2 — part a: sections 1–2 (theorem ladder, duality craft)   */
/* ------------------------------------------------------------------ */

export const blocks22a: Block[] = [
  { kind: 'heading', text: 'The Theorem Ladder: Six Rungs above the Postulates' },

  {
    kind: 'para',
    text: "Lesson 2.1 certified the foundation: the six Huntington postulates P1–P6 hold on B = {0, 1}, the operator tables for AND, OR and NOT are pinned, and the precedence discipline — NOT first, then AND, then OR — gives unparenthesized expressions a single reading. A foundation is built upon precisely so that structures can rise above it. This lesson erects the first structure: a ladder of six theorems, T1 through T6, each proved from the postulates alone, with no appeal to intuition about the words 'and' and 'or'. The ladder is the working toolkit of Boolean algebra — chapter 3's minimization methods and chapter 4's combinational designs will reach for these rungs every time an expression needs to shrink.",
  },

  {
    kind: 'para',
    text: "What does proving a statement on B = {0, 1} take? Only two values exist, so a one-variable statement is settled on 2 rows, a two-variable statement on 4, a three-variable statement on 8 — the domain is finite and tiny. Perfect induction is this act of checking every row: substitute all assignments, compare the two sides, and the verdict is complete rather than merely suggestive. Ordinary algebra can rarely afford the luxury — the real line is infinite, so an identity there demands a symbolic argument — but on B the exhaustive march is always affordable. The engine ran the perfect-induction audit for every statement in this lesson, and each verdict printed below is pinned True.",
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'Theorem, perfect induction, literal',
    text: "A *theorem* of Boolean algebra is a statement true for every assignment of 0 and 1 to its variables, derived from the postulates rather than asserted like them. *Perfect induction* is the proof method a finite domain invites: verify the claim on every row of the truth table, and the general statement follows because there are no other rows to check. A *literal* is a variable in plain or complemented form — $x$ and $x'$ are the two literals of $x$ — and literal counts are the currency in which simplification savings are quoted.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'idempotence (T1)', def: 'Combining a value with itself returns the value: x + x = x and x · x = x. It is why 1 + 1 = 1 in Boolean arithmetic — the first gate out of ordinary counting.' },
      { term: 'involution (T3)', def: "Complementing twice returns the original: (x')' = x. The only rung of the ladder that is its own dual." },
      { term: "De Morgan's theorems (T5)", def: "The complement of an OR is the AND of the complements, (x + y)' = x'y', and the complement of an AND is the OR of the complements, (xy)' = x' + y'. The three-variable forms (A + B + C)' = A'B'C' and (ABC)' = A' + B' + C' are pinned True on all 8 rows." },
      { term: 'absorption (T6)', def: 'A term already covered vanishes: x + xy = x and x(x + y) = x. Absorption is the simplest nontrivial simplification and a workhorse of chapter 3.' },
      { term: 'dual (of an expression)', def: 'The expression obtained by swapping every + with · and every 0 with 1 while leaving variables and complements alone: the dual of x + x\'y is x(x\' + y).' },
    ],
  },

  {
    kind: 'table',
    caption: 'The theorem ladder: six rungs, twelve statements — every (a)/(b) pair related by the duality mirror (+ ↔ ·, 0 ↔ 1), every verdict engine-verified True by perfect induction.',
    head: ['Rung', 'Theorem', '(a) OR-form', '(b) AND-form', 'Verdict (a) · (b)'],
    rows: [
      ['T1', 'idempotence', 'x + x = x', 'x · x = x', 'True · True'],
      ['T2', 'domination', 'x + 1 = 1', 'x · 0 = 0', 'True · True'],
      ['T3', 'involution', "(x')' = x", "(x')' = x", 'True (self-dual)'],
      ['T4', 'associativity', 'x + (y + z) = (x + y) + z', 'x(yz) = (xy)z', 'True · True'],
      ['T5', "De Morgan's theorems", "(x + y)' = x'y'", "(xy)' = x' + y'", 'True · True'],
      ['T6', 'absorption', 'x + xy = x', 'x(x + y) = x', 'True · True'],
    ],
  },

  {
    kind: 'para',
    text: "Read the ladder the way the engine did — rung by rung, row by row. T1 asks only two questions: at x = 0 the tables give 0 + 0 = 0, at x = 1 they give 1 + 1 = 1, so combining a value with itself changes nothing; idempotence is the reason Boolean 1 + 1 = 1, and it is the first exit a student takes from ordinary arithmetic. T2 is domination — 1 swallows any OR, 0 swallows any AND — again settled on the 2 rows of a single variable. T3, involution, is another 2-row march: NOT NOT x sends 0 → 1 → 0 and 1 → 0 → 1. T5 and T6 live on the 4 rows of (x, y), while T4 is the only rung that needs the full 8 rows of (x, y, z).",
  },

  {
    kind: 'figure',
    caption: "Figure 1. The theorem ladder T1–T6 as a paired table with the duality mirror between the columns: each (a) OR-form on the left reflects into its (b) AND-form on the right. All twelve statements were engine-verified True by perfect induction — T1, T2, T3 on 2 rows; T5 and T6 on 4 rows; T4 on all 8 rows of (x, y, z).",
    svg: dld22LadderSvg(),
  },

  {
    kind: 'para',
    text: "The table's shape is the message: nothing on this ladder stands alone. Every theorem arrived as an (a)/(b) pair, the left clause spoken in the language of OR, the right clause in the language of AND. The habit is inherited rather than invented — the postulates of Lesson 2.1 were themselves born in pairs — and each rung's derivation carries a mirror-image derivation for its twin. Twelve statements, six pairs, one engine audit covering both members of every pair.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The duality principle announces itself',
    text: "Interchanging + with · and 0 with 1 — touching no variable, complementing nothing — maps each clause of the postulates onto its twin: P2's x + 0 = x becomes x · 1 = x, P4's two distributivities trade places, P5's x + x' = 1 becomes x · x' = 0. Because the swap carries axioms to axioms, it carries proofs to proofs: any identity derived from the postulates has a dual identity that is just as true. The ladder's right-hand column is therefore not extra work — it is the left-hand column seen in a mirror, and the engine's True verdicts confirm both members of every pair.",
  },

  {
    kind: 'para',
    text: "One rung deserves a second look. Apply the swap to T3, (x')' = x: the statement contains no + or · to exchange and no constants to trade, so the dual comes back as the very same statement — T3 is self-dual, a fixed point of the mirror. T2 sits at the opposite extreme, its two clauses maximally different, with 1 and 0 exchanging thrones. Between those poles the remaining pairs — idempotence, associativity, De Morgan, absorption — show the familiar pattern of an OR-idiom and its AND-idiom. Self-duality sharpens the craft: when a statement is its own dual, the mirror gives nothing new, and one proof covers everything.",
  },

  { kind: 'heading', text: 'Duality as a Craft' },

  {
    kind: 'para',
    text: "Turn the observation into a procedure. To take the dual of an expression: swap every OR with AND and every AND with OR; swap every constant, 0 for 1 and 1 for 0; leave every variable and every complement exactly as it stands — never complement a literal, never move a bar. Parentheses deserve respect: the dual of x + x'y is x(x' + y), where the AND now binds the summed pair exactly as the OR bound the multiplied pair before. The precedence order — NOT, then AND, then OR — is unchanged, because the craft rewrites the operators, not the grammar.",
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Swap the operators: every + becomes · and every · becomes +, keeping the parentheses that were already there.',
      'Swap the constants: 0 becomes 1 and 1 becomes 0.',
      "Spare the literals: variables and their complements pass through unchanged — x' stays x', never x.",
      'Re-read with the same precedence — NOT, then AND, then OR — adding parentheses wherever the new operator order demands them.',
    ],
  },

  {
    kind: 'para',
    text: "The craft explains the postulates' own table manners. P2's additive identity x + 0 = x swaps into the multiplicative identity x · 1 = x — the anchors 0 and 1 trade jobs. P4's two distributivities, · over + and the alien + over ·, are each other's duals. P5's complement pair, x + x' = 1 and x · x' = 0, map onto one another with the sum 1 becoming the product 0, and P3's commutativity is a pair whose clauses swap into each other's shape. The axiom list is closed under the craft — and that closure is the theorem factory.",
  },

  {
    kind: 'table',
    caption: 'The postulates arrive in dual pairs too: the craft maps each clause onto its twin, which is why the ladder inherits the (a)/(b) habit.',
    head: ['Postulate', '(a) clause', '(b) clause', 'What the swap trades'],
    rows: [
      ['P2 identity', 'x + 0 = x', 'x · 1 = x', 'the anchors 0 and 1 trade places'],
      ['P3 commutativity', 'x + y = y + x', 'x · y = y · x', 'each clause maps onto its twin'],
      ['P4 distributivity', 'x · (y + z) = xy + xz', 'x + yz = (x + y)(x + z)', '· over + pairs with + over ·'],
      ['P5 complement', "x + x' = 1", "x · x' = 0", 'the sum 1 pairs with the product 0'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Principle of duality',
    text: "If a statement is an identity — true for every assignment on B — then its dual is an identity too. The engine's certificate for this lesson's ladder: all six rungs verified True by perfect induction, both the (a) and the (b) clause of every pair. The principle halves the proof budget for the rest of the book — prove the OR-side once and the AND-side follows through the mirror — an economy that chapter 3's minimization methods and chapter 4's POS designs collect on every page.",
  },

  {
    kind: 'para',
    text: "Apply the craft to a living expression and watch the literals stay put. The dual of x + x'y is x(x' + y): the outer + became ·, the inner x'y became x' + y, and the literals x, x', y crossed the mirror untouched. Better still, the craft works on whole identities: the dual of the true statement x + x'y = x + y is the statement x(x' + y) = xy, and the engine pins it True on all 4 rows of (x, y). One swap produced a brand-new simplification for free — 3 literals collapsing to 2 on each side.",
  },

  {
    kind: 'figure',
    caption: "Figure 2. The dual craft as a mirror: the expression x + x'y on the left maps to x(x' + y) on the right; the legend records the swaps (+ ↔ ·, 0 ↔ 1) and the spared variables. The footer states the identity dividend: since x + x'y = x + y is True, its dual x(x' + y) = xy is True as well.",
    svg: dld22DualSvg(),
  },

  {
    kind: 'para',
    text: "Now the honest edge — the place where enthusiasm outruns the mathematics. The craft transforms identities, statements of the form E = F that hold on every row of the truth table. It does not transform function values: feed an arbitrary expression to the swap and out comes a different function, not a law and not a value-preserving trick. The engine keeps a witness of exactly this trap, and it deserves a slow read.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The honest edge: duality rewrites identities, not function values',
    text: "Take G = xy + x'z and the tempting move of swapping its operators into (x + y)(x' + z). At row (x, y, z) = (0, 0, 1) the engine evaluates G: xy = 0 · 0 = 0 and x'z = 1 · 1 = 1, so G = 0 + 1 = 1. The swapped expression at the same row reads (0 + 0)(1 + 1) = 0 · 1 = 0. One versus zero — the dual is NOT the same function, and it is not the complement either: the true complement is G' = (x' + y')(x + z'), which the engine verified equals 1 − G on all 8 rows. The rule that keeps you safe: apply the dual craft to claims of the form E = F; apply De Morgan to expressions you actually need to negate.",
  },

  {
    kind: 'equation',
    latex: 'G(0,0,1) = 0 \\cdot 0 + 1 \\cdot 1 = 1 \\qquad G^{*}(0,0,1) = (0 + 0)(1 + 1) = 0',
    note: "The engine witness at row (0, 0, 1): the function G = xy + x'z gives 1 while its dual gives 0 — dual ≠ equal, so duality transforms identities, not function values.",
  },

  {
    kind: 'para',
    text: "Why the craft still pays, edge included. First, it halves the proof budget: every derivation written once on the OR-side delivers its AND-side twin without new symbols. Second, it doubles the toolkit — every SOP-flavored fact carries a POS twin, and the second half of this lesson will spend that credit on the consensus theorem, whose POS form (x + y)(x' + z)(y + z) = (x + y)(x' + z) the engine verified on all 8 rows. Third, it answers an exam-style favorite outright: state the dual of x + x'y, and the expected reply is x(x' + y), literals intact. What duality never does is replace a function by a cheaper one — that is simplification, and it needs the algebra of the next section.",
  },

  {
    kind: 'derivation',
    title: 'Illustration 1. Deriving x + x\'y = x + y from the postulates, three named steps',
    statement: "Show that $x + x'y = x + y$ for every assignment of 0 and 1 to $x$ and $y$, using only the postulates of Lesson 2.1 — no truth table, pure algebra. The three moves are named after the postulate each one instantiates.",
    steps: [
      {
        label: 'Apply P4(b) — OR distributes over AND',
        formula: "x + x'y = (x + x')(x + y)",
        explanation: "Match the pattern $x + yz = (x + y)(x + z)$ — the P4(b) clause, + over · — with $y$ playing the role of $x'$ and $z$ playing the role of $y$. The sum of a variable and a product becomes the product of two sums.",
      },
      {
        label: 'Apply P5(a) — the complement law',
        formula: "(x + x')(x + y) = 1 \\cdot (x + y)",
        explanation: "By the OR-side complement clause $x + x' = 1$, a value and its complement always sum to the constant 1. The first factor collapses to 1.",
      },
      {
        label: 'Apply P2(b) — the AND identity',
        formula: '1 \\cdot (x + y) = x + y',
        explanation: 'By the AND-side identity clause $x \\cdot 1 = x$, multiplying by the identity element 1 leaves any expression unchanged — so the remaining factor stands alone.',
      },
    ],
    result: "$x + x'y = x + y$ — engine-verified True on all 4 rows of $(x, y)$, with the literal count dropping from 3 to 2 (pinned). Taking the dual of the whole chain yields its twin $x(x' + y) = xy$, also True: the mirror gives this one away.",
  },

  {
    kind: 'para',
    text: "One remark on method before the toolkit grows. Illustration 1 is pure algebra — three postulates, three lines — while the engine's audit is pure enumeration over all 4 rows of (x, y). The two styles are complementary, and the next section compares them head-to-head: perfect induction is bulletproof but its cost doubles with every new variable, while the algebraic route scales with the length of the derivation. From there the simplification family unfolds — absorption's cousins, the consensus theorem, the pinned literal ledger 3 → 2 and 6 → 4 — with every verdict already certified True.",
  },

  {
    kind: 'formula',
    name: 'Principle of duality — the craft in one line',
    latex: '\\text{dual: } + \\leftrightarrow \\cdot, \\quad 0 \\leftrightarrow 1, \\quad \\text{literals untouched}',
    note: 'Swap the two operators, swap the two constants, spare every variable and complement. The dual of a true identity is always a true identity.',
  },

  {
    kind: 'formula',
    name: "De Morgan's theorems — the two-variable pair",
    latex: "(x + y)' = x' \\cdot y' \\qquad (x \\cdot y)' = x' + y'",
    note: 'T5 — both clauses engine-verified True on all 4 rows of (x, y); the bridge between SOP and POS styles.',
  },

  {
    kind: 'formula',
    name: 'Absorption — the T6 pair',
    latex: 'x + x \\cdot y = x \\qquad x \\cdot (x + y) = x',
    note: 'T6 — the covered term or component vanishes; the simplest nontrivial simplification on the ladder, True on all 4 rows.',
  },

  {
    kind: 'formula',
    name: 'The dual-pair simplifications',
    latex: "x + x'y = x + y \\qquad x(x' + y) = xy",
    note: 'Illustration 1 and its mirror image — each side collapses 3 literals to 2, and both members of the pair are engine-pinned True.',
  },
]

// ----- part-dld22-b.ts -----
/* ------------------------------------------------------------------ */
/* SVG builder — self-contained, house palette, no cross-file imports  */
/* ------------------------------------------------------------------ */

export function dld22ConsensusSvg(): string {
  const F = "ui-sans-serif, system-ui, sans-serif"
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 252" role="img" aria-label="Flow diagram of the consensus rewrite: box one holds xy plus x'z plus yz with six literals and the removable consensus term yz struck through by a red dashed line; an arrow annotated add yz equals yz times the quantity x plus x-prime leads to box two, xy plus x'z plus yz(x + x'), eight literals, also written spread flat as xy plus x'z plus xyz plus x'yz; a second arrow annotated distribute, then factor and collapse by x plus 1 equals 1 leads to box three, xy plus x'z, four literals; the footer records the literal ledger six to eight to four, netting the pinned six to four." font-family="${F}">
  <defs>
    <marker id="dld22c-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#64748b"/></marker>
  </defs>
  <text x="24" y="24" font-size="13" font-weight="700" fill="#1e293b" ${halo}>The consensus rewrite as a flow — add yz(x + x'), then factor and collapse to xy + x'z</text>
  <rect x="16" y="64" width="212" height="86" rx="8" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>
  <text x="122" y="84" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>start — 6 literals</text>
  <text x="70" y="112" font-size="14" font-weight="600" fill="#1e293b" ${halo}>xy + x'z + </text>
  <text x="158" y="112" font-size="14" font-weight="600" fill="#1e293b" ${halo}>yz</text>
  <line x1="156" y1="107" x2="176" y2="107" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>
  <text x="122" y="134" font-size="12" font-weight="600" fill="#dc2626" text-anchor="middle" ${halo}>consensus term — removable</text>
  <line x1="232" y1="107" x2="292" y2="107" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld22c-arr)"/>
  <rect x="300" y="64" width="232" height="86" rx="8" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="416" y="84" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>after the add — 8 literals</text>
  <text x="416" y="112" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>xy + x'z + yz(x + x')</text>
  <text x="416" y="134" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>= xy + x'z + xyz + x'yz</text>
  <line x1="536" y1="107" x2="592" y2="107" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld22c-arr)"/>
  <rect x="604" y="64" width="160" height="86" rx="8" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>
  <text x="684" y="84" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>done — 4 literals</text>
  <text x="684" y="112" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>xy + x'z</text>
  <text x="684" y="134" font-size="12" font-weight="700" fill="#2563eb" text-anchor="middle" ${halo}>6 → 4</text>
  <text x="263" y="176" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>add: yz = yz(x + x')</text>
  <text x="566" y="176" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>distribute, then factor and collapse by x + 1 = 1</text>
  <rect x="16" y="198" width="748" height="42" rx="8" fill="#1e293b" fill-opacity="0.10"/>
  <text x="28" y="214" font-size="12" font-weight="600" fill="#1e293b" ${halo}>Literal ledger: 6 → 8 → 4 — the add-then-collapse detour nets 6 → 4, engine-pinned.</text>
  <text x="28" y="231" font-size="12" fill="#64748b" ${halo}>The inserted factor yz(x + x') is exactly 1, so the function never changes — only the written dress does.</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 2.2 — part b: sections 3–5 (proof methods, simplification    */
/* family, complement of a function) + the consensus capstone          */
/* ------------------------------------------------------------------ */

export const blocks22b: Block[] = [
  { kind: 'heading', text: 'Two Proof Methods: Perfect Induction and Algebraic Derivation' },

  {
    kind: 'para',
    text: "A theorem earns belief two ways in this algebra, and the lesson has now used both. Perfect induction is the truth-table proof: write the statement's variables down the rows, evaluate both sides on every row, and compare the columns — the verdict is settled when the last row is, because on B = {0, 1} there are no other rows to consult. An algebraic derivation instead chains postulates and theorems, each line justified by a named law, until the left side has been reshaped into the right. The two methods answer different anxieties: induction asks 'is it true on every row?', algebra asks 'can it be reached from the axioms?' — and a statement that survives both is certified and connected at once.",
  },

  {
    kind: 'para',
    text: "Perfect induction's price is set by the row count. A claim in $n$ variables lives on a truth table of $2^n$ rows — 4 rows for two variables, 8 for three — and every added variable doubles the bill. That arithmetic is the shape of this lesson's engine audit: every rung of the ladder, T1 through T6, was verified exactly this way, with T1, T2 and T3 settled on the 2 rows of a single variable, T5 and T6 on the 4 rows of $(x, y)$, and T4 — associativity, three variables deep — needing all 8 rows of $(x, y, z)$. Doubling is harmless at these sizes and becomes a wall in general: a ten-variable claim would take 1,024 rows, a twenty-variable claim over a million. Finite is not the same as cheap, and knowing where the wall sits is part of knowing the method.",
  },

  {
    kind: 'para',
    text: "The algebraic route pays by a different meter: its cost tracks the length of the chain, not the size of the domain. Illustration 1 reached $x + x'y = x + y$ in three named moves — P4(b) to spread, P5(a) to sum a value with its complement, P2(b) to clear the surviving factor — and the same three moves would have worked had the expression carried ten variables. Algebra also produces something a truth table cannot: a reusable route. Once the spread–collapse pattern is on the shelf, any expression wearing the $x + x'y$ dress can be dismantled on sight, with no rows evaluated at all. What algebra lacks is independence — a chain can be elegant and still broken — which is exactly why the engine's row-by-row audit stands behind every verdict printed in this lesson.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Induction certifies, algebra generalizes — matching the tool to the job',
    text: "Perfect induction *certifies*: it returns a verdict, True or False, machine-checkable row by row, and it is the engine's method for every statement pinned in this lesson — T1 through T6 and every identity in the sections ahead. Algebraic derivation *generalizes*: it scales with the derivation rather than the domain, works over any Boolean algebra the postulates describe — not only the two-element one — and stocks the toolbox with patterns that later chapters reuse on sight. The habit to build: when a question says *prove by perfect induction*, exhaust the table and show every row; when it says *simplify* or *prove algebraically*, chain named laws and touch no table. The strongest work does both — derive first, then let the audit confirm.",
  },

  {
    kind: 'para',
    text: "The duality craft of the previous section does not stop at statements — it operates on proofs. Take Illustration 1's chain and swap every operator: the P4(b) spread becomes a P4(a) spread, the P5(a) sum-to-1 becomes the P5(b) meet-to-0, and the P2(b) identity-multiply becomes the P2(a) identity-add. What emerges is a brand-new derivation of a brand-new identity — $x(x' + y) = xy$ — correct before a single row is checked, because the mirror carries true chains to true chains. The derivation that follows is worth reading slowly: it is Illustration 1's proof wearing its dual, the duality principle doing genuine work in the machinery of proof rather than merely pairing up slogans.",
  },

  {
    kind: 'derivation',
    title: "Illustration 1′. The dual twin — deriving x(x' + y) = xy in three named steps",
    statement: "Show that $x(x' + y) = xy$ for every assignment of 0 and 1 to $x$ and $y$, using only the postulates — the mirror image of Illustration 1, obtained by dualizing each of its three moves. Where Illustration 1 lived on the OR side, this proof lives on the AND side; the principle of duality guarantees in advance that the chain must close.",
    steps: [
      {
        label: 'Apply P4(a) — AND distributes over OR',
        formula: "x(x' + y) = x \\cdot x' + x \\cdot y",
        explanation: "Match the pattern $x(y + z) = xy + xz$ — the P4(a) clause, · over + — with $x'$ in the role of $y$ and $y$ in the role of $z$. This is Illustration 1's opening move seen in the mirror: its P4(b) spread a sum over a product, this P4(a) spreads a product over a sum.",
      },
      {
        label: 'Apply P5(b) — the AND-side complement law',
        formula: "x \\cdot x' + x \\cdot y = 0 + xy",
        explanation: "By the AND-side complement clause $x \\cdot x' = 0$, a value meets its complement in 0. Illustration 1's second move summed a value with its complement to get 1 (P5(a)); the mirror meets it to get 0.",
      },
      {
        label: 'Apply P2(a) — the OR identity',
        formula: '0 + xy = xy',
        explanation: "Adding the identity 0 leaves any expression alone — the additive-identity clause of P2. Illustration 1 finished by multiplying by the identity 1 (its P2(b) step); the twin finishes by adding the identity 0. Same collapse, reflected.",
      },
    ],
    result: "$x(x' + y) = xy$ — engine-verified True on all 4 rows of $(x, y)$, the literal count dropping 3 → 2 exactly as in Illustration 1. The step map reads P4(b) → P4(a), P5(a) → P5(b), P2(b) → P2(a): the duality principle at work inside the proofs themselves, not just across the statements they prove.",
  },

  {
    kind: 'para',
    text: "The twin repays attention because nothing in it is new. Every move was inherited from Illustration 1 through the mirror — P4(b) → P4(a), P5(a) → P5(b), P2(b) → P2(a) — and yet the outcome is a fresh identity, engine-verified True on the same 4 rows, with the same 3 → 2 literal dividend. This is the proof-level face of the principle of duality: certified chains come in mirrored pairs, so a well-built derivation is two derivations. The sections ahead spend that credit immediately — the consensus theorem below appears in both an SOP and a POS dress for precisely this reason.",
  },

  { kind: 'heading', text: 'The Simplification Family' },

  {
    kind: 'para',
    text: "The ladder's six rungs now become working tools. Gathered below is the lesson's simplification family — six identities, every one engine-verified True by perfect induction, on the 4 rows of $(x, y)$ where two variables suffice and on the 8 rows of $(x, y, z)$ where three are needed. What the members share is purpose: each rewrites a written form into an equivalent one carrying fewer literals, and the literal count — the number of variable occurrences, plain or complemented — is the scoreboard. Two gains are pinned outright, 3 → 2 for the twin pair and 6 → 4 for the consensus; the others sit one honest count away.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'The twin pair', def: "x + x'y = x + y and its dual x(x' + y) = xy — both True on all 4 rows of (x, y); each rewrites 3 literals into 2 (pinned)." },
      { term: 'The three-variable collapse', def: "x'y'z + x'yz + xy' = x'z + xy' — factor x'z from the first two terms and let y' + y = 1 finish the job; 8 literals fold to 4. True on all 8 rows." },
      { term: 'Consensus (SOP form)', def: "xy + x'z + yz = xy + x'z — yz is the consensus term of xy and x'z, and it is dead weight; 6 literals to 4 (pinned). True on all 8 rows." },
      { term: 'Consensus (POS form)', def: "(x + y)(x' + z)(y + z) = (x + y)(x' + z) — the dual twin: the factor (y + z) is the redundant consensus; 6 literals to 4. True on all 8 rows." },
      { term: 'The distributive collapse', def: "(x + y)(x + z) = x + yz — P4(b) read backwards: two sums sharing the term x merge into one; 4 literals to 3. True on all 8 rows." },
    ],
  },

  {
    kind: 'para',
    text: "Two members deserve a line of algebra each, because their moves repeat forever. The three-variable collapse runs: $x'y'z + x'yz + xy' = x'z(y' + y) + xy' = x'z \\cdot 1 + xy' = x'z + xy'$. The first step factors $x'z$ out of the neighboring terms — P4(a) in reverse — the second watches $y' + y$ sum to 1 by P5(a), and the third clears the surviving $\\cdot\\ 1$ by P2(b); eight literals fold to four. Its cousins work on the smaller shapes: whenever a written form matches $x + x'y$, the spread–collapse of Illustration 1 lands it on $x + y$, and whenever one matches $x(x' + y)$, Illustration 1′ lands it on $xy$. No row was evaluated in any of these — algebra reusing certified patterns is the whole economy.",
  },

  {
    kind: 'para',
    text: "The consensus theorem hides its redundancy in a disagreement. In $xy + x'z + yz$, the first two terms disagree on exactly one variable — $x$ appears plain in $xy$ and complemented as $x'$ in $x'z$ — and the literals left over once the disagreement is set aside are $y$ and $z$; their product $yz$ is called the *consensus term*, and the theorem says it is dead weight: $xy + x'z + yz = xy + x'z$, 6 literals to 4, pinned. The dual tells the same story in POS: in $(x + y)(x' + z)(y + z)$, the factors $(x + y)$ and $(x' + z)$ disagree on $x$ versus $x'$, the leftover sum is $(y + z)$, and that factor is the redundant one — $(x + y)(x' + z)(y + z) = (x + y)(x' + z)$, verified on all 8 rows, 6 literals to 4. The distributive collapse $(x + y)(x + z) = x + yz$ — P4(b) run backwards, two sums sharing $x$ merging into $x + yz$ — completes the roster at 4 literals to 3.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The add-then-remove craft',
    text: "Removal is only half the consensus's utility. Because inserting a consensus term never changes the function — $xy + x'z$ and $xy + x'z + yz$ are the same function, pinned equal — a designer may add one on purpose, creating the overlap that lets neighboring terms combine, and dismiss it once its work is done. Illustration 3, at the close of this lesson, runs the smallest specimen end to end: the inserted factor is spread, factored, and collapsed away by domination, leaving the original minus its dead term. In larger functions the same trick unlocks simplifications no direct move touches — chapter 3's tabular methods pair terms that disagree on exactly one variable, the very disagreement the consensus reading exploits.",
  },

  {
    kind: 'para',
    text: "Count the ledger in hardware terms and the family stops being algebra and becomes accounting. Every literal in a product term is a wire — a variable or its complement routed into a gate input — so $x + x'y \\rightarrow x + y$ retires one wire, and the consensus collapse $xy + x'z + yz \\rightarrow xy + x'z$ retires two, along with the gate inputs they fed. Scaled across a design carrying thousands of such expressions, literal counting is the first cost estimate an engineer performs; pricing arrives gate by gate with the gate census later in this chapter, and chapter 3's minimization methods exist to harvest exactly these redundancies at scale. The Karnaugh map waiting there is, in essence, a machine for spotting consensus pairs by eye.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where the ledger shows up in examinations',
    text: "Two question shapes recur across exam papers in this material. A prompt of the form 'simplify, naming each law' wants exactly the family's chains — $x + x'y$ to $x + y$ in 3 → 2 literals, $xy + x'z + yz$ to $xy + x'z$ in 6 → 4 — with the consensus reading quoted, not just the final line. A prompt of the form 'find the complement of F' wants both routes: flip the column, then run De Morgan, then match the two results row by row. Stating the literal ledger is part of the answer — it is the proof that the simplification actually paid.",
  },

  { kind: 'heading', text: 'The Complement of a Function' },

  {
    kind: 'para',
    text: "Complementing a function is the lesson's last construction, and it can be done two independent ways. The *complement* of $F$, written $F'$, is the function whose value is 1 on exactly the rows where $F$ is 0 — chapter 1's complement column, lifted from a single variable to a whole expression. Route (i) is the value flip: build $F$'s truth table and flip every 0 ↔ 1 in $F$'s column; nothing else about the table changes. Route (ii) is algebraic: run De Morgan's theorems inward through the expression, swapping AND with OR and complementing each literal as the bar advances. The two routes must agree — one computes the complement's column, the other its formula — and the witness below lets the engine check that agreement row by row.",
  },

  {
    kind: 'para',
    text: "The witness is F1 = $x'yz' + x'y'z$, a three-variable function the engine has already pinned. Read down the rows $xyz = 000, 001, \\ldots, 111$, its column runs 0, 1, 1, 0, 0, 0, 0, 0 — ones at rows 1 and 2, that is, at $xyz = 001$ and $010$. The shape is easy to say in words: F1 is 1 exactly when $x = 0$ and precisely one of $y, z$ is 1. Both complement routes will now be run on this column, and both must land on the same eight values.",
  },

  {
    kind: 'para',
    text: "Route (i) is mechanical: flip every entry of F1's column and the complement's column reads 1, 0, 0, 1, 1, 1, 1, 1 — ones exactly where F1 was 0. Route (ii) pushes the bar through the algebra: T5(a) splits the outer sum by $(A + B)' = A'B'$, and the generalized T5(b), $(ABC)' = A' + B' + C'$, complements each product, giving $(x'yz')' = x + y' + z$ and $(x'y'z)' = x + y + z'$; T3 clears the double bars and F1' = $(x + y' + z)(x + y + z')$. The engine evaluated that product on all 8 rows and matched it against the flipped column — pinned True, agreement on every row. Two routes, one answer, no room for drift.",
  },

  {
    kind: 'example',
    title: 'Illustration 2. Complementing F1 two ways and matching the results row by row',
    steps: [
      "Take the witness F1 = $x'yz' + x'y'z$ and its engine column, read down the rows $xyz = 000$ through $111$: 0, 1, 1, 0, 0, 0, 0, 0 — ones at rows 1 and 2, namely $xyz = 001$ and $010$.",
      "Now, route (i), the value flip: complement F1 by flipping every 0 ↔ 1 in its column, which yields 1, 0, 0, 1, 1, 1, 1, 1 — ones exactly where F1 was 0.",
      "So, route (ii), the algebra: apply T5(a), $(A + B)' = A'B'$, to split the sum, then the generalized T5(b), $(ABC)' = A' + B' + C'$, to each product — raw complements $(x'yz')' = x'' + y' + z''$ and $(x'y'z)' = x'' + y'' + z'$.",
      "Now, clear the double bars with T3, $(x')' = x$, and assemble: F1' = $(x + y' + z)(x + y + z')$.",
      "Check the routes against each other, row by row: at $xyz = 000$, F1 = 0 so the complement must be 1, and the algebra gives $(0 + 1 + 0)(0 + 0 + 1) = 1 \\cdot 1 = 1$; at $001$, F1 = 1 and $(0 + 1 + 1)(0 + 0 + 0) = 1 \\cdot 0 = 0$; at $010$, $(0 + 0 + 0)(0 + 1 + 1) = 0 \\cdot 1 = 0$; at $111$, $(1 + 0 + 1)(1 + 1 + 0) = 1 \\cdot 1 = 1$ — every verdict matches the flipped column.",
      "Hence the engine's full audit: the algebraic complement $(x + y' + z)(x + y + z')$ equals the value-flipped column on all 8 rows — pinned True — and either route delivers F1'.",
    ],
    answer: "F1' = $(x + y' + z)(x + y + z')$ — identical to the flipped column 1, 0, 0, 1, 1, 1, 1, 1 on every one of the 8 rows (engine-pinned).",
  },

  {
    kind: 'para',
    text: "The three-variable pair used on F1 generalizes without surprise, and it compresses into a reading rule worth memorizing. To complement any expression: swap every AND with OR and every OR with AND, complement every literal, and trade any constants 0 ↔ 1. The bar never 'distributes' by magic — each crossing is a T5 application, and T3 guarantees that literals crossed twice come back as themselves. The rule is De Morgan's theorems stated as a procedure, and it works on expressions of any size, not just the two- and three-literal shapes the ladder proved.",
  },

  {
    kind: 'para',
    text: "The reading rule also closes a story the duality section left open. There, the dual of G = $xy + x'z$ — namely $(x + y)(x' + z)$ — failed to be either G or G' at row $(0, 0, 1)$, where G gives 1 and the dual gives 0. The rule explains the failure precisely: the dual swapped operators and constants but *spared the literals*, and sparing the literals is the one thing a complement may never do. Add the literal complement to that dual — $x$ to $x'$, $y$ to $y'$, $z$ to $z'$ — and $(x + y)(x' + z)$ becomes $(x' + y')(x + z')$, the very product the engine verified equals $1 - G$ on all 8 rows. A dual is a mirror image; a dual plus literal complement is the complement.",
  },

  {
    kind: 'equation',
    latex: "(A + B + C)' = A'B'C' \\qquad (ABC)' = A' + B' + C'",
    note: 'Generalized De Morgan — the three-variable pair, engine-verified True on all 8 rows and pinned. The pattern extends to any number of terms: complement each term, swap the operator.',
  },

  {
    kind: 'equation',
    latex: "(xy + x'z)' = (xy)' \\cdot (x'z)' = (x' + y')(x + z')",
    note: "The reading rule at work on the honest-edge witness G = xy + x'z: T5(a) splits the sum, T5(b) complements each product, and the result equals 1 − G on all 8 rows (pinned) — dual plus literal complement, exactly as the rule promises.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The bar must cross every literal',
    text: "De Morgan's most common failure is partial distribution. The theorem says $(x + y)' = x'y'$ — swap AND/OR *and* complement each literal — but a hasty eye writes $x' + y'$, which only dualizes and is a different function: at $x = 0, y = 1$ the true complement gives $(0 + 1)' = 0$ while $x' + y'$ gives $1 + 0 = 1$. The same discipline holds across many literals: $(ABC)' = A' + B' + C'$, every literal crossed, never $A'BC$ or $A'B'C$. A two-move spot-check keeps you honest: $(x + yz)' = x' \\cdot (yz)' = x'(y' + z')$ — T5(a), then T5(b), both pinned clauses.",
  },

  { kind: 'heading', text: 'The Family at Work: the Consensus Craft, End to End' },

  {
    kind: 'para',
    text: "One exemplar remains, and it returns to the family with gloves off. The simplification section promised that a consensus term can be added and later removed; the flow in the figure below runs the entire add-then-collapse chain on $xy + x'z + yz$, and Illustration 3 then justifies every arrow with a named law. Watch the literal ledger rise before it falls — 6 to 8 before collapsing to 4 — because the detour is the point: insertion is free, since the inserted factor is exactly 1, and the collapse repays the rent with interest.",
  },

  {
    kind: 'figure',
    caption: "Figure 3. The consensus rewrite chain as a flow: xy + x'z + yz (6 literals, the removable consensus term yz struck in red) absorbs the identity factor yz(x + x') to become an 8-literal intermediate — xy + x'z + yz(x + x'), spread flat as xy + x'z + xyz + x'yz — then factoring and the x + 1 = 1 collapse land on xy + x'z, a net 6 → 4 as pinned.",
    svg: dld22ConsensusSvg(),
  },

  {
    kind: 'example',
    title: "Illustration 3. Removing the consensus by adding it: xy + x'z + yz collapses to xy + x'z",
    steps: [
      "Take $F = xy + x'z + yz$ — three product terms, 6 literals — and check T6 first: no term contains another, so absorption alone removes nothing.",
      "Now, insert the identity $x + x' = 1$ (P5(a)) under the suspect term: $yz = yz(x + x')$, so $F = xy + x'z + yz(x + x')$ — the written count rises 6 → 8, and the function is untouched because what was inserted is exactly 1.",
      "So, spread the product flat with P4(a): $yz(x + x') = xyz + x'yz$, giving $xy + x'z + xyz + x'yz$ — 10 literals at the chain's widest point.",
      "Now, run P4(a) backwards and factor: $xy + xyz = xy(1 + z)$ and $x'z + x'yz = x'z(1 + y)$, so $F = xy(1 + z) + x'z(1 + y)$.",
      "Check the brackets against T2 — domination, $x + 1 = 1$ with $y$ and $z$ in the variable seat: $1 + z = 1$ and $1 + y = 1$, and P2(b) clears the surviving $\\cdot\\ 1$ factors.",
      "Hence $F = xy + x'z$: the consensus term removed itself after a detour that briefly raised the count to 8 (10 spread flat), and the net ledger is the pinned 6 → 4.",
    ],
    answer: "$xy + x'z$ — 6 literals collapsed to 4 (pinned); the moves were P5(a) to insert, P4(a) to spread and factor, T2 to collapse, P2(b) to clear.",
  },

  {
    kind: 'para',
    text: "The detour is the moral. The direct route — strike $yz$ and cite the consensus — is a theorem, but the long route shows why the claim is safe: the term was buried under an inserted 1, spread, refactored, and collapsed by domination, with a named law at every turn and no step that trusted luck. The ledger 6 → 8 → 4 nets the pinned 6 → 4, and every literal shed is a wire the realization no longer routes. The next lesson pins canonical forms — minterm sums and maxterm products — onto functions like F1, whose complement's column 1, 0, 0, 1, 1, 1, 1, 1 is already a minterm list in disguise, ones at rows 0, 3, 4, 5, 6, 7; chapter 3 will mechanize the consensus hunt across whole maps. Until then: count literals, name the laws, and let perfect induction stand guard behind every chain.",
  },
]

// ----- part-dld22-c.ts -----
/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld22InductSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const cw = 76
  const gx = 60
  const top = 64
  const headH = 30
  const rh = 30
  const gw = 6 * cw
  const bottom = top + headH + 4 * rh
  const rows = ['00', '01', '10', '11']
  const valCols: { head: string; vals: string[]; hi: string; op: number; color: string }[] = [
    { head: 'x', vals: ['0', '0', '1', '1'], hi: '', op: 0, color: '#1e293b' },
    { head: 'x + x', vals: ['0', '0', '1', '1'], hi: '#7c3aed', op: 0.10, color: '#1e293b' },
    { head: 'x · x', vals: ['0', '0', '1', '1'], hi: '#7c3aed', op: 0.10, color: '#1e293b' },
    { head: 'x + 1', vals: ['1', '1', '1', '1'], hi: '#059669', op: 0.12, color: '#059669' },
    { head: 'x · 0', vals: ['0', '0', '0', '0'], hi: '#dc2626', op: 0.10, color: '#dc2626' },
  ]
  let s = `<svg viewBox="0 0 560 252" role="img" aria-label="Perfect induction grid for T1 and T2: columns x, x + x, x · x, x + 1, x · 0 over the four rows xy = 00, 01, 10, 11; the x + x and x · x columns repeat the x column 0 0 1 1, x + 1 is all ones, x · 0 is all zeros" font-family="${F}">`
  s += `<text x="20" y="26" font-size="14" font-weight="700" fill="#1e293b">Perfect induction — T1 and T2 on every row</text>`
  s += `<text x="20" y="46" font-size="12" fill="#64748b">all four rows of B = {0, 1}², real 0/1 columns — no assumption beyond the postulates</text>`
  s += `<rect x="${gx}" y="${top}" width="${gw}" height="${headH}" fill="#2563eb" fill-opacity="0.12"/>`
  valCols.forEach((c, i) => {
    if (c.hi) {
      s += `<rect x="${gx + (i + 1) * cw + 1}" y="${top + headH}" width="${cw - 2}" height="${4 * rh}" fill="${c.hi}" fill-opacity="${c.op}"/>`
    }
  })
  for (let i = 0; i <= 6; i++) {
    s += `<line x1="${gx + i * cw}" y1="${top}" x2="${gx + i * cw}" y2="${bottom}" stroke="#64748b" stroke-opacity="0.35" stroke-width="1"/>`
  }
  for (let i = 0; i <= 4; i++) {
    s += `<line x1="${gx}" y1="${top + headH + i * rh}" x2="${gx + gw}" y2="${top + headH + i * rh}" stroke="#64748b" stroke-opacity="0.35" stroke-width="1"/>`
  }
  const heads = ['x y', 'x', 'x + x', 'x · x', 'x + 1', 'x · 0']
  heads.forEach((h, i) => {
    s += `<text x="${gx + i * cw + cw / 2}" y="${top + 20}" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${h}</text>`
  })
  rows.forEach((r, i) => {
    s += `<text x="${gx + cw / 2}" y="${top + headH + i * rh + 20}" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>${r}</text>`
  })
  valCols.forEach((c, i) => {
    c.vals.forEach((v, j) => {
      s += `<text x="${gx + (i + 1) * cw + cw / 2}" y="${top + headH + j * rh + 20}" font-size="13" font-weight="600" fill="${c.color}" text-anchor="middle" ${halo}>${v}</text>`
    })
  })
  s += `<text x="${gx}" y="238" font-size="12.5" font-weight="600" fill="#7c3aed" ${halo}>✓ x + x ≡ x and x · x ≡ x — T1, all 4 rows</text>`
  s += `<text x="340" y="238" font-size="12.5" font-weight="600" fill="#059669" ${halo}>x + 1 ≡ 1 — T2</text>`
  s += `<text x="445" y="238" font-size="12.5" font-weight="600" fill="#dc2626" ${halo}>x · 0 ≡ 0 — T2</text>`
  s += `</svg>`
  return s
}

export function dld22ComplementSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let s = `<svg viewBox="0 0 660 218" role="img" aria-label="De Morgan complement chain for F1: F1 = x'yz' + x'y'z becomes (x'yz')' · (x'y'z)' and then (x + y' + z)(x + y + z'); witness rows 001 and 010 give 0, and the F1' column is 1 0 0 1 1 1 1 1" font-family="${F}">`
  s += `<text x="20" y="24" font-size="14" font-weight="700" fill="#1e293b">The complement craft — De Morgan twice, primes cleaned once</text>`
  s += `<rect x="16" y="44" width="186" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.4"/>`
  s += `<text x="109" y="71" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>F1 = x'yz' + x'y'z</text>`
  s += `<line x1="206" y1="66" x2="217" y2="66" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<polygon points="217,61.5 226,66 217,70.5" fill="#2563eb"/>`
  s += `<rect x="228" y="44" width="204" height="44" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.4"/>`
  s += `<text x="330" y="71" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>F1' = (x'yz')' · (x'y'z)'</text>`
  s += `<line x1="436" y1="66" x2="447" y2="66" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<polygon points="447,61.5 456,66 447,70.5" fill="#7c3aed"/>`
  s += `<rect x="458" y="44" width="186" height="44" rx="6" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>`
  s += `<text x="551" y="71" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>F1' = (x+y'+z)(x+y+z')</text>`
  s += `<text x="109" y="108" font-size="12" fill="#64748b" text-anchor="middle">ones only at rows 001, 010</text>`
  s += `<text x="330" y="108" font-size="12" fill="#64748b" text-anchor="middle">(A + B)' = A' · B' applied</text>`
  s += `<text x="551" y="108" font-size="12" fill="#64748b" text-anchor="middle">T3 cleans the double primes</text>`
  s += `<rect x="16" y="124" width="628" height="56" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1"/>`
  s += `<text x="30" y="146" font-size="12.5" fill="#1e293b" ${halo}>Witness rows: F1 = 1 exactly at 001 and 010, so F1' must read 0 there.</text>`
  s += `<text x="30" y="168" font-size="12" font-weight="600" fill="#059669" ${halo}>001 → (0+1+1)(0+0+0) = 1 · 0 = 0 ✓</text>`
  s += `<text x="340" y="168" font-size="12" font-weight="600" fill="#059669" ${halo}>010 → (0+0+0)(0+1+1) = 0 · 1 = 0 ✓</text>`
  s += `<text x="330" y="204" font-size="12" fill="#64748b" text-anchor="middle">F1' column over xyz = 000…111: [1, 0, 0, 1, 1, 1, 1, 1]</text>`
  s += `</svg>`
  return s
}

/* ------------------------------------------------------------------ */
/* SEAT 2.2 — part c: closing section, quiz, exercises                */
/* ------------------------------------------------------------------ */

export const blocks22c: Block[] = [
  { kind: 'heading', text: 'What the Craft Buys — and Where the Algebra Ends' },

  {
    kind: 'para',
    text: "Add up what the craft bought, in the currency hardware actually pays. Every literal deleted from an expression is a gate input the circuit no longer routes, and every product term deleted is an entire gate that disappears. The rung $x + x'y = x + y$ sheds a literal — and with it the inverter-plus-AND pair that built $x'y$, so the realization becomes a single two-input OR taking $x$ and $y$ raw. The consensus collapse $xy + x'z + yz = xy + x'z$ is heavier: 6 literals to 4, and the AND gate producing $yz$ vanishes, leaving the output OR with two inputs instead of three. Read a product term as an AND gate (inverters feeding its complemented literals) and a sum of terms as one OR gate fanning them together, and the lesson's literal ledger becomes a bill of materials — T1 through T6 are discount coupons, and De Morgan is the exchange desk between AND-organization and OR-organization.",
  },

  {
    kind: 'para',
    text: "Now the honest paragraph, because a craft deserves a truthful manual: algebraic simplification has no guaranteed recipe. Every theorem on the ladder is true, but nothing in T1–T6 tells you which one to fire first — whether to factor, to expand, to insert a consensus term and collapse it, or to dual the whole expression and work on the mirror. The accepted description of the method is cut-and-try: apply identities that look promising, backtrack when a form refuses to shrink, and stop when no local move helps — with no certificate that the stopping point is the true minimum. Chapter 3 closes exactly this gap with the map method: a Karnaugh map mechanizes the hunt, turning 'find the consensus' into 'find adjacent cells', so minimal covers are read off a grid instead of guessed at. Until then the working discipline stands: name the law at every step, and let a witness row arbitrate any collapse you doubt.",
  },

  {
    kind: 'para',
    text: "One vocabulary gap remains before the craft scales to whole designs: expressions need canonical names, so that two forms of one function can be compared — and complemented — without trusting either shape. Section 2.3 builds that bridge: minterm sums (Σ) and maxterm products (Π) pin every three-variable function to its exact truth-table rows, standard forms interpolate between canonical and minimum, and the De Morgan craft of this section hands over the product-of-sums twin of any sum-of-products expression. Remember, though, that the twin by duality is a different function — it is the complement that is wired to $1 - F$ — and that distinction is why minimizing a product of sums is its own art rather than SOP work read backwards. With the ladder climbed, the craft practiced, and the complement tamed, the canonical bridge is the last stop before chapter 2's gate census.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE CS: the literal count is the score',
    text: "The GATE Digital Logic section adores literal-minimum forms: a 3-variable expression arrives and the options differ by exactly one identity from this lesson. Before committing, run the ledger — the consensus deletion alone moves $xy + x'z + yz$ (6 literals, 3 product terms) to $xy + x'z$ (4 literals, 2 terms), and $x + x'y = x + y$ is the single most reused shrink in the paper. When two options look equal, evaluate a witness row with pinned values: the dual $(x + y)(x' + z)$ of $G = xy + x'z$ reads 0 at $(0, 0, 1)$ while $G$ reads 1 — so the dual is never the answer to 'simplify $G$', while $G' = (x' + y')(x + z')$ is. One row of perfect induction kills more plausible-looking distractors than any amount of algebra.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'On the theorem ladder built in this lesson, which pair of identities is T1 — the first rung, provable by perfect induction with nothing but the element table?',
        options: [
          '$x + x = x$ and $x \\cdot x = x$ — idempotence',
          '$x + 1 = 1$ and $x \\cdot 0 = 0$ — domination',
          "$(x')' = x$ — involution",
          "$(x + y)' = x'y'$ — De Morgan's theorems",
          '$x + xy = x$ — absorption',
        ],
        answer: 0,
        explain:
          'T1 is idempotence: on the induction grid, $x + x$ and $x \\cdot x$ trace the $x$ column [0, 0, 1, 1] row for row — 0 + 0 = 0, 1 + 1 = 1, 0 · 0 = 0, 1 · 1 = 1. Each distractor is a later rung of the same ladder: domination (option 2) makes $x + 1$ the constant column [1, 1, 1, 1] and $x \\cdot 0$ the constant [0, 0, 0, 0]; involution (option 3) merely undoes a prime; De Morgan (option 4) and absorption (option 5) are proved from T1–T4 and close the ladder as T5 and T6 — none of them is the first rung.',
      },
      {
        q: 'Apply the duality craft — swap every $+$ with $\\cdot$ and every $\\cdot$ with $+$, primes untouched — to the true identity $x + x\'y = x + y$. What does the craft deliver?',
        options: [
          "$x'(x' + y') = x'y'$",
          "$x(x' + y) = xy$",
          "$x + x'y = x + y$, unchanged — duality never alters an identity",
          "$x(x' + y) = x + y$",
          "$x'y' = x'y'$",
        ],
        answer: 1,
        explain:
          "Swapping operators turns $x + x'y$ into $x \\cdot (x' + y)$ and the right side $x + y$ into $x \\cdot y$, giving the pinned dual-twin $x(x' + y) = xy$ — which is true, since $xx' + xy = 0 + xy = xy$. Option 1 also complements every variable: that is complementation, not duality. Option 2 is a non-move — duality by definition changes the operators. Option 3 duals the left side but forgets to dual the right. Option 4 is De Morgan's craft applied to both sides — $(x + x'y)' = x'(x + y') = x'y'$ and $(x + y)' = x'y'$ — a true but trivial statement that no swap of $+$ and $\\cdot$ produces.",
      },
      {
        q: 'The consensus theorem reads $xy + x\'z + yz = xy + x\'z$. Which term is the removable consensus term, and why is deleting it safe?',
        options: [
          '$xy$, because $z$ already implies it',
          "$x'z$, because $y$ is irrelevant once $x = 0$",
          '$yz$, because $yz = xy$ at every row where $x = 1$',
          "$yz$ — whenever $yz = 1$, either $x = 1$ (so $xy = 1$) or $x = 0$ (so $x'z = 1$), and $xy + x'z$ already reads 1",
          'None — all three terms are needed; the 8-row columns differ',
        ],
        answer: 3,
        explain:
          'The consensus term is $yz$: it fires only at rows 011 and 111, and there the survivors already cover it — $x\'z = 1$ at 011, $xy = 1$ at 111 — so both expressions share the pinned column [0, 1, 0, 1, 0, 0, 1, 1] and the deletion cuts 6 literals to 4. Option 1 deletes $xy$, the sole 1 at row 110 ($x\'z = 0$ and $yz = 0$ there), so its column would break. Option 2 deletes $x\'z$, the sole 1 at row 001. Option 3\'s reason is false at $(0, 1, 1)$: $yz = 1$ but $xy = 0 \\cdot 1 = 0$. Option 5 is refuted by the pinned 8-row check: the two expressions agree on every row.',
      },
      {
        q: 'By De Morgan\'s theorems, the complement of $G = xy + x\'z$ is:',
        options: [
          "$x'y' + xz$ — the complement pushed onto each product",
          "$(x + y)(x' + z)$ — the dual of $G$",
          "$(x' + y') + (x + z')$ — the complemented brackets summed",
          "$x'y' + xz'$",
          "$(x' + y')(x + z')$",
        ],
        answer: 4,
        explain:
          'Complement of a sum is the product of complements: $G\' = (xy)\' \\cdot (x\'z)\' = (x\' + y\')(x\'\' + z\') = (x\' + y\')(x + z\')$, the double prime cleaned by T3. Witness: at $(0, 0, 1)$, $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, so $G\'$ must read 0, and $(1 + 1)(0 + 0) = 1 \\cdot 0 = 0$ ✓. Option 1 reads 1 there ($x\'y\' = 1 \\cdot 1 = 1$) — wrong. Option 2 is the dual: it coincidentally reads 0 at $(0, 0, 1)$ but also reads 0 at $(0, 0, 0)$ where $G\' = (1 + 1)(1 + 0) = 1$ — the dual is a third function, not the complement. Option 3 sums where De Morgan multiplies: $(1 + 1) + (0 + 0) = 1 \\ne 0$ at $(0, 0, 1)$. Option 4 fails the same witness ($x\'y\' = 1$) and mangles $(x\'z)\' = x + z\'$ besides.',
      },
      {
        q: '$G = xy + x\'z$ and its dual $D = (x + y)(x\' + z)$. Which statement about the pair is the honest one?',
        options: [
          '$D = G$ on all 8 rows — duality preserves a function',
          "$D = G'$ on all 8 rows — the dual is the complement in disguise",
          '$D \\ne G$: at $(0, 0, 1)$, $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$ while $D = (0 + 0)(1 + 1) = 0$',
          '$D \\ne G$ because the two agree on no row at all',
          '$D = G$ exactly when $x = 1$',
        ],
        answer: 2,
        explain:
          'The pinned witness settles it: at $(0, 0, 1)$ the dual reads $(0 + 0)(1 + 1) = 0 \\cdot 1 = 0$ while $G = 0 + 1 = 1$ — different functions, so option 1 is out. Option 4 overstates: $D$ and $G$ agree on four rows — both 0 at 000, 100, 101 and both 1 at 011 — yet the four disagreements (001, 010, 110, 111) already break equality. Option 2 fails at $(0, 0, 0)$: $G$ reads 0 there so $G\'$ reads 1, but $D = (0 + 0)(1 + 0) = 0$. Option 5 fails at $(1, 0, 1)$: $D = (1 + 0)(0 + 1) = 1$ while $G = 1 \\cdot 0 + 0 \\cdot 1 = 0$. The duality principle guarantees that true identities dual to true identities; it never promises a function equals its own dual.',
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
            q: 'Prove the first two rungs of the ladder by perfect induction: T1 ($x + x = x$, $x \\cdot x = x$) and T2 ($x + 1 = 1$, $x \\cdot 0 = 0$). Evaluate all four expressions on every row of the 4-row table and compare the columns.',
            solution: [
              'Take perfect induction seriously: evaluate every side at every element of $B = \\{0, 1\\}$, so the 4-row table $(x, y) = 00, 01, 10, 11$ exhausts the cases — $x = 0$ on the top pair of rows and $x = 1$ on the bottom pair.',
              'Now, row $x = 0$: $x + x = 0 + 0 = 0$ and $x \\cdot x = 0 \\cdot 0 = 0$, both matching $x$; $x + 1 = 0 + 1 = 1$; $x \\cdot 0 = 0 \\cdot 0 = 0$.',
              'So, row $x = 1$: $x + x = 1 + 1 = 1$ and $x \\cdot x = 1 \\cdot 1 = 1$, both matching $x$; $x + 1 = 1 + 1 = 1$; $x \\cdot 0 = 1 \\cdot 0 = 0$.',
              'Check the columns: $x$ reads [0, 0, 1, 1]; $x + x$ reads [0, 0, 1, 1] — identical; $x \\cdot x$ reads [0, 0, 1, 1] — identical; $x + 1$ reads [1, 1, 1, 1]; $x \\cdot 0$ reads [0, 0, 0, 0].',
              'Hence $x + x = x$ and $x \\cdot x = x$ hold on every row (T1), and $x + 1 = 1$, $x \\cdot 0 = 0$ hold on every row (T2) — theorems of the algebra, owing nothing to luck.',
            ],
            answer:
              '$x + x$ and $x \\cdot x$ trace $x$\'s column [0, 0, 1, 1]; $x + 1$ is [1, 1, 1, 1]; $x \\cdot 0$ is [0, 0, 0, 0] — T1 and T2 hold on all four rows.',
            figures: [
              {
                caption:
                  'Perfect-induction grid for T1 and T2: the $x + x$ and $x \\cdot x$ columns repeat $x$\'s column [0, 0, 1, 1] on all four rows; $x + 1$ is the constant-1 column and $x \\cdot 0$ the constant-0 column.',
                svg: dld22InductSvg(),
              },
            ],
          },
          {
            q: 'Dual the identity $x \\cdot (y + x\') = xy$ — swap the operators, primes untouched — and then simplify the dual\'s left side to minimum literals, proving the dual identity along the way.',
            solution: [
              "Take the craft literally: the left side $x \\cdot (y + x')$ becomes $x + y \\cdot x'$ and the right side $xy$ becomes $x + y$, so the dual identity to prove is $x + yx' = x + y$.",
              'Now, simplify the left side with the distributive identity $x + yz = (x + y)(x + z)$, reading $yx\'$ as the product: $x + yx\' = (x + y)(x + x\')$.',
              'So, complementation fires: $x + x\' = 1$ (P5), and multiplying by the identity 1 is a no-op (P2): $(x + y) \\cdot 1 = x + y$.',
              "Hence $x + yx' = x + y$ — 3 literals collapse to 2 — precisely the dual-twin of $x(x' + y) = xy$ met in the lesson body.",
              'Check the chain at boundary rows: at $(x, y) = (0, 1)$, $x + yx\' = 0 + 1 \\cdot 1 = 1$ and $x + y = 0 + 1 = 1$ ✓; at $(1, 0)$, $1 + 0 \\cdot 0 = 1$ and $1 + 0 = 1$ ✓ — the remaining two rows trace just as easily.',
            ],
            answer:
              "$x + yx' = (x + y)(x + x') = (x + y) \\cdot 1 = x + y$ — the dual of $x(y + x') = xy$ is the true identity $x + yx' = x + y$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Reduce $x\'y\'z + x\'yz + xy\'$ to a minimum-literal sum of products, and justify stopping where you stop.',
            solution: [
              "Take the first two terms, which share $x'z$: $x'y'z + x'yz = x'z(y' + y)$.",
              "So, the bracket is a complement pair: $y' + y = 1$ (P5) and $x'z \\cdot 1 = x'z$ (P2) — the expression is now $x'z + xy'$, 8 literals down to 4.",
              "Now, argue stopping: $x'z$ and $xy'$ share no complement pair to factor ($x$ against $x'$, $z$ against $y'$), no absorption applies (neither term contains the other), and the consensus deletion needs a $yz$-shaped third term, which is absent.",
              'Check by perfect induction: $x\'z = 1$ at rows 001, 011 and $xy\' = 1$ at rows 100, 101, so the reduced form\'s ones are $\\{1, 3, 4, 5\\}$ — column [0, 1, 0, 1, 1, 1, 0, 0]. The original fires $x\'y\'z$ at 001 only, $x\'yz$ at 011 only, $xy\'$ at 100 and 101 — the same set $\\{1, 3, 4, 5\\}$.',
              'Hence $x\'y\'z + x\'yz + xy\' = x\'z + xy\'$: 4 literals in 2 terms, and the columns match on all 8 rows.',
            ],
            answer:
              "$x'z + xy'$ — 8 literals collapsed to 4; ones at rows $\\{1, 3, 4, 5\\}$ on both forms.",
          },
          {
            q: 'Complement $G = xy + x\'z$ with De Morgan\'s theorems down to a product of sums, then verify the result at the witness row $(0, 0, 1)$ and at one zero-row of $G$.',
            solution: [
              "Take De Morgan on the outer sum first: complement of a sum is the product of complements — $G' = (xy)' \\cdot (x'z)'$.",
              "Now, De Morgan each product: $(xy)' = x' + y'$ and $(x'z)' = x'' + z' = x + z'$, the double prime cleaned by T3, $(x')' = x$.",
              "So, $G' = (x' + y')(x + z')$ — a product of sums, the same three-step craft the figure below runs on $F_1 = x'yz' + x'y'z$.",
              'Check the witness row $(0, 0, 1)$: $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, so $G\'$ must read 0 — and $(x\' + y\')(x + z\') = (1 + 1)(0 + 0) = 1 \\cdot 0 = 0$ ✓.',
              'Check a zero-row, $(0, 0, 0)$: $G = 0 \\cdot 0 + 1 \\cdot 0 = 0$, so $G\'$ must read 1 — and $(1 + 1)(1 + 0) = 1 \\cdot 1 = 1$ ✓.',
              "Hence $G' = (x' + y')(x + z')$ matches $1 - G$ on the sampled rows and, by De Morgan, on all 8.",
            ],
            answer:
              "$G' = (x' + y')(x + z')$; at $(0, 0, 1)$: $G = 1$ and $(1 + 1)(0 + 0) = 0$ ✓.",
            figures: [
              {
                caption:
                  "The complement craft on $F_1 = x'yz' + x'y'z$: De Morgan turns the sum into a product of complemented brackets, T3 cleans the double primes, and the witness rows 001 and 010 — where $F_1 = 1$ — confirm $F_1' = 0$ on both.",
                svg: dld22ComplementSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Without a truth table, show that $x\'y + xy\' + xy = x + y$, reducing 6 literals to 2. Name every identity you fire.',
            solution: [
              "Take the two terms that share $x$: $xy' + xy = x(y' + y)$ by P4(a) run backwards (factoring).",
              'So, the bracket collapses: $y\' + y = 1$ (P5) and $x \\cdot 1 = x$ (P2), leaving $x\'y + x$ — 4 literals at this checkpoint.',
              "Now, fire the ladder identity $x + x'y = x + y$ — or re-derive it in one line: $x + x'y = (x + x')(x + y)$ by the distributive law $x + yz = (x + y)(x + z)$ applied to the product $x'y$.",
              "So, $x + x' = 1$ (P5) and $1 \\cdot (x + y) = x + y$ (P2): the whole expression folds to $x + y$ — three product terms collapse to none, and the output OR now takes $x$ and $y$ raw.",
              'Check at the rows where carelessness bites: $(0, 1)$: LHS $= 1 \\cdot 1 + 0 \\cdot 0 + 0 \\cdot 1 = 1$, RHS $= 0 + 1 = 1$ ✓; $(1, 0)$: LHS $= 0 + 1 + 0 = 1$, RHS $= 1$ ✓; $(0, 0)$: both sides 0 ✓; $(1, 1)$: both sides 1 ✓.',
              'Hence $x\'y + xy\' + xy = x + y$, and the ledger reads 6 literals → 2.',
            ],
            answer:
              "$x'y + xy' + xy = x'y + x = (x + x')(x + y) = x + y$ — 6 literals collapsed to 2.",
          },
          {
            q: "The duality principle says every true identity stays true when dualled. Yet the dual $D = (x + y)(x' + z)$ of the function $G = xy + x'z$ is not $G$. Resolve the apparent contradiction with the witness row $(0, 0, 1)$, and state exactly what duality does and does not promise.",
            solution: [
              'Take the principle at full strength: it speaks about identities. If $E_1 = E_2$ holds for every assignment, then replaying the proof with the operators swapped also holds for every assignment — because the postulates stand in dual pairs ($x + 0 = x$ with $x \\cdot 1 = x$; $x + x\' = 1$ with $x \\cdot x\' = 0$; and so on through T1–T6).',
              "Now, notice what is missing for a lone function: $G$ appears in no equation, so the principle has nothing to preserve. The dual $D$ is simply the expression obtained by swapping $G$'s operators — a new function, not a consequence of any theorem.",
              'So, test the witness $(x, y, z) = (0, 0, 1)$: $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, while $D = (0 + 0)(1 + 1) = 0 \\cdot 1 = 0$ — the pinned disagreement, dual 0 against $G$ 1.',
              "Check that the dual is not the complement either: $G' = (x' + y')(x + z')$ reads $(1 + 1)(1 + 0) = 1$ at $(0, 0, 0)$, while $D = (0 + 0)(1 + 0) = 0$ there — a third function altogether.",
              'Hence: duality maps true identities to true identities (a theorem about the symmetry of the postulates); the dual of a bare function is just another expression, equal to the original only when the function happens to be self-dual — which $G$ is not, disagreeing on rows 001, 010, 110, 111. That is why minimizing a product of sums in ch. 3 is its own art, not a mirror of SOP minimization.',
            ],
            answer:
              'Duality preserves identities, not functions — witness: $D(0, 0, 1) = 0$ while $G(0, 0, 1) = 1$.',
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
  concepts: ['algebraic structure', 'Huntington postulates', 'two-valued Boolean algebra', 'operator tables', 'duality preview', 'operator precedence', 'the 2^(2^n) function census'],
  objectives: ['state the six Huntington postulates as pairs and verify them on B={0,1}', 'evaluate Boolean expressions with the precedence discipline', 'explain why Boolean algebra is not ordinary algebra'],
  prerequisites: ['dld-digital-electronics-analog-digital-circuits'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}

export const lesson22: Lesson = {
  id: 'dld-boolean-theorems-duality',
  number: '2.2',
  title: 'Theorems and the Duality Craft',
  concepts: ['the theorem ladder T1-T6', 'duality principle', 'perfect induction', 'algebraic simplification', 'consensus theorem', 'complement of a function', 'De Morgan generalized', 'literal minimization'],
  objectives: ['prove theorems by perfect induction and by algebra', 'take the dual of any expression', 'complement a function via De Morgan', 'simplify expressions by the absorption-consensus family'],
  prerequisites: ['dld-boolean-algebra-axioms'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'boolean-algebra-and-logic-gates',
  title: 'Boolean Algebra and Logic Gates',
  summary:
    'Switching algebra from the axioms (Huntington\u2019s postulates priced on example circuits), the basic theorems and the duality craft, Boolean functions and their truth tables, canonical and standard forms (minterms and maxterms — the exact vocabulary the Minimization chapter weaponizes), the gate census from AND/OR/NOT to XOR, and the IC families\u2019 real-world behaviour.',
  status: 'in-progress',
  lessons: [
    lesson21, lesson22,
  ],
  plannedLessons: [
    'Canonical and Standard Forms',
    'The Gate Census and the IC Families',
  ],
}
