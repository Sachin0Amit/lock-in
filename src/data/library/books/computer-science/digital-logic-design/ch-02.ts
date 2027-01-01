import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 2 "Boolean Algebra and Logic Gates"
 * (FULL close: RUN 19 staged 2.1 + 2.2; RUN 20, 2026-12-03, shipped the
 * remainder under the whole-chapter cadence - seats 2.3 'Canonical and
 * Standard Forms' (V-DLD23, key [2,4,0,1,3]), 2.4 'The Gate Census and the
 * IC Families' (V-DLD24, key [2,1,4,0,3]) and 2.R 'Unit 2 Completion
 * Review' (V-DLD2R, key [0,2,1,4,3]); the seat 2.3-c part was written
 * orchestrator-solo after four agent deaths, 2.4-b/c and 2.R-a/b/c by the
 * RUN 20 micro-chunk swarm, one agent per part).
 *
 * PROVENANCE: ground = the RUN 19 reference scans banked under citation
 * keys `cs-dld-mano-ch2` (Mano, Digital Logic and Computer Design, ch.2 -
 * Drive cs-14, real book) and `cs-dld-nptel-ds` (NPTEL Digital Systems
 * 106108099, Modules 2-3, internet) - both logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld2.py + scripts/verify-wip-cs20.ts (brute-force +
 * exhaustive truth-table verification) and closed by the Z census
 * (scripts/verify-cs-book2-ch02.ts).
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
  { kind: 'heading', text: 'The Theorem Ladder: Six Steps above the Postulates' },

  {
    kind: 'para',
    text: "A house needs a strong floor before anyone builds rooms on top. Lesson 2.1 laid that floor: the six Huntington postulates P1–P6 hold on B = {0, 1}, the operator tables for AND, OR and NOT are pinned, and the precedence rule — NOT first, then AND, then OR — gives unparenthesized expressions a single reading. A floor is built so that rooms can rise above it. This lesson builds the first room: a ladder of six theorems, T1 through T6. Each rung is proved from the postulates alone. There is no guessing about the words 'and' and 'or' — every rung is checked. The ladder is the working toolkit of Boolean algebra. Chapter 3's minimization methods and chapter 4's combinational designs will climb it every time an expression needs to shrink.",
  },

  {
    kind: 'para',
    text: "How do you prove a statement on B = {0, 1}? Think of a game with only two counters, 0 and 1. There are just a few ways to hand them out, so you can visit every way. A one-variable statement is settled on 2 rows, a two-variable statement on 4, a three-variable statement on 8 — the domain is finite and tiny. Perfect induction is that visit: substitute all assignments, compare the two sides, and the verdict is complete rather than merely suggestive. Ordinary algebra can rarely afford the luxury — the real line is infinite, so an identity there demands a symbolic argument. But on B the exhaustive march is always affordable. The engine ran the perfect-induction audit for every statement in this lesson, and each verdict printed below is pinned True.",
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'Theorem, perfect induction, literal',
    text: "A *theorem* of Boolean algebra is a statement true for every assignment of 0 and 1 to its variables, derived from the postulates rather than asserted like them. *Perfect induction* is the proof method a finite domain invites: verify the claim on every row of the truth table, and the general statement follows because there are no other rows to check. A *literal* is a variable in plain or complemented form — $x$ and $x'$ are the two literals of $x$ — and literal counts are the currency in which simplification savings are quoted. In five-year-old words: a **theorem** is a rule that works every single time you try it — no exceptions anywhere. **Perfect induction** means trying every row, one by one, like greeting every guest at a very small party. A **literal** is one written piece of a rule: $x$ and $x'$ are the two literals of $x$. Count literals like cookies — saving them is how simplification keeps score.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'idempotence (T1)', def: 'Double a thing and nothing changes: x + x = x and x · x = x. It is why 1 + 1 = 1 in Boolean arithmetic — the first gate out of ordinary counting.' },
      { term: 'involution (T3)', def: "Flip a switch twice and it is back where it started: (x')' = x. The only rung of the ladder that is its own dual." },
      { term: "De Morgan's theorems (T5)", def: "Break an OR apart and the NOT spreads over each piece: (x + y)' = x'y'. Break an AND apart the same way: (xy)' = x' + y'. The three-variable forms (A + B + C)' = A'B'C' and (ABC)' = A' + B' + C' are pinned True on all 8 rows." },
      { term: 'absorption (T6)', def: 'A term already covered melts away: x + xy = x and x(x + y) = x. Absorption is the simplest nontrivial simplification and a workhorse of chapter 3.' },
      { term: 'dual (of an expression)', def: 'The twin you get by swapping every + with · and every 0 with 1 while leaving variables and complements alone: the dual of x + x\'y is x(x\' + y).' },
    ],
  },

  {
    kind: 'table',
    caption: 'The theorem ladder: six rungs, twelve statements — every (a)/(b) pair faces the duality mirror (+ ↔ ·, 0 ↔ 1), and every verdict was engine-verified True by perfect induction.',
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
    text: "Read the ladder the way the engine did — rung by rung, row by row. T1 asks only two tiny questions. At x = 0 the tables give 0 + 0 = 0. At x = 1 they give 1 + 1 = 1. So combining a value with itself changes nothing. Idempotence is the reason Boolean 1 + 1 = 1, and it is the first exit a student takes from ordinary arithmetic. T2 is domination — 1 swallows any OR, 0 swallows any AND — and it too is settled on the 2 rows of a single variable. T3, involution, is another 2-row march: NOT NOT x sends 0 → 1 → 0 and 1 → 0 → 1. T5 and T6 live on the 4 rows of (x, y), while T4 is the only rung that needs the full 8 rows of (x, y, z).",
  },

  {
    kind: 'figure',
    caption: "Figure 1. The theorem ladder T1–T6 as a paired table, with the duality mirror between the columns: each (a) OR-form on the left reflects into its (b) AND-form on the right. All twelve statements were engine-verified True by perfect induction — T1, T2, T3 on 2 rows; T5 and T6 on 4 rows; T4 on all 8 rows of (x, y, z).",
    svg: dld22LadderSvg(),
  },

  {
    kind: 'para',
    text: "Look at the table's shape — the shape is the message. Nothing on this ladder stands alone. Every theorem arrived as an (a)/(b) pair. The left clause speaks in the language of OR. The right clause speaks in the language of AND. The habit was inherited, not invented — the postulates of Lesson 2.1 were born in pairs too. Each rung's derivation carries a mirror-image derivation for its twin. Twelve statements, six pairs, one engine audit covering both members of every pair.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The duality principle waves hello',
    text: "Here is a mirror game. Interchange + with · and 0 with 1 — touching no variable, complementing nothing. The swap maps each clause of the postulates onto its twin: P2's x + 0 = x becomes x · 1 = x, P4's two distributivities trade places, P5's x + x' = 1 becomes x · x' = 0. Every axiom lands on another axiom. So the swap carries proofs to proofs too: any identity derived from the postulates has a dual identity, and it is just as true. The ladder's right-hand column is therefore not extra work — it is the left-hand column seen in a mirror, and the engine's True verdicts confirm both members of every pair.",
  },

  {
    kind: 'para',
    text: "One rung deserves a second look. Apply the swap to T3, (x')' = x. The statement contains no + or · to exchange and no constants to trade. So the dual comes back as the very same statement — T3 is self-dual, a fixed point of the mirror. T2 sits at the opposite extreme, its two clauses maximally different, with 1 and 0 exchanging thrones. Between those poles the remaining pairs — idempotence, associativity, De Morgan, absorption — show the familiar pattern of an OR-idiom and its AND-idiom. Self-duality sharpens the craft: when a statement is its own dual, the mirror gives nothing new, and one proof covers everything.",
  },

  { kind: 'heading', text: 'Duality as a Craft' },

  {
    kind: 'para',
    text: "Turn the mirror game into a recipe. To take the dual of an expression: swap every OR with AND and every AND with OR. Swap every constant, 0 for 1 and 1 for 0. Leave every variable and every complement exactly as it stands — never complement a literal, never move a bar. The two operators trade seats, but the variables never move, like two coins swapping sides without leaving your hand. Parentheses deserve respect: the dual of x + x'y is x(x' + y), where the AND now binds the summed pair exactly as the OR bound the multiplied pair before. The precedence order — NOT, then AND, then OR — is unchanged, because the craft rewrites the operators, not the grammar.",
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Swap the operators: every + becomes · and every · becomes +. Keep the parentheses that were already there.',
      'Swap the constants: 0 becomes 1 and 1 becomes 0.',
      "Spare the literals: variables and their complements pass through untouched — x' stays x', never x.",
      'Read the result back with the same precedence — NOT, then AND, then OR — and add parentheses wherever the new operator order asks for them.',
    ],
  },

  {
    kind: 'para',
    text: "The craft explains the postulates' own table manners. P2's additive identity x + 0 = x swaps into the multiplicative identity x · 1 = x — the anchors 0 and 1 trade jobs. P4's two distributivities, · over + and the alien + over ·, are each other's duals. P5's complement pair, x + x' = 1 and x · x' = 0, map onto one another, with the sum 1 becoming the product 0. And P3's commutativity is a pair whose clauses swap into each other's shape. The axiom list is closed under the craft — and that closure is the theorem factory.",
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
    text: "If a statement is an identity — true for every assignment on B — then its dual is an identity too. In five-year-old words: a **true rule** stays true after the mirror game — swap + with · and 0 with 1, and truth survives the trip. The engine's certificate for this lesson's ladder: all six rungs verified True by perfect induction, both the (a) and the (b) clause of every pair. The principle halves the proof budget for the rest of the book — prove the OR-side once and the AND-side follows through the mirror. Chapter 3's minimization methods and chapter 4's POS designs collect on that economy on every page.",
  },

  {
    kind: 'para',
    text: "Now try the craft on a living expression and watch the literals stay put. The dual of x + x'y is x(x' + y). The outer + became ·. The inner x'y became x' + y. The literals x, x', y crossed the mirror untouched. Better still, the craft works on whole identities. The dual of the true statement x + x'y = x + y is the statement x(x' + y) = xy. The engine pins it True on all 4 rows of (x, y). One swap produced a brand-new simplification for free — 3 literals collapsing to 2 on each side.",
  },

  {
    kind: 'figure',
    caption: "Figure 2. The dual craft as a mirror: the expression x + x'y on the left maps to x(x' + y) on the right; the legend records the swaps (+ ↔ ·, 0 ↔ 1) and the spared variables. The footer states the identity dividend: since x + x'y = x + y is True, its dual x(x' + y) = xy is True as well.",
    svg: dld22DualSvg(),
  },

  {
    kind: 'para',
    text: "Now the honest edge — the place where excitement outruns the mathematics. The craft transforms identities: statements of the form E = F that hold on every row of the truth table. It does not transform function values. Feed an arbitrary expression to the swap and out comes a different function — not a law, and not a value-preserving trick. A mirror shows your buttons swapped; it does not show a different child. The engine keeps a witness of exactly this trap, and it deserves a slow read.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The honest edge: duality rewrites identities, not function values',
    text: "Take G = xy + x'z and the tempting move of swapping its operators into (x + y)(x' + z). At row (x, y, z) = (0, 0, 1) the engine evaluates G: xy = 0 · 0 = 0 and x'z = 1 · 1 = 1, so G = 0 + 1 = 1. The swapped expression at the same row reads (0 + 0)(1 + 1) = 0 · 1 = 0. One versus zero. The dual is NOT the same function, and it is not the complement either: the true complement is G' = (x' + y')(x + z'), which the engine verified equals 1 − G on all 8 rows. The rule that keeps you safe: apply the dual craft to claims of the form E = F; apply De Morgan to expressions you actually need to negate.",
  },

  {
    kind: 'equation',
    latex: 'G(0,0,1) = 0 \\cdot 0 + 1 \\cdot 1 = 1 \\qquad G^{*}(0,0,1) = (0 + 0)(1 + 1) = 0',
    note: "The engine witness at row (0, 0, 1): the function G = xy + x'z gives 1 while its dual gives 0 — dual ≠ equal, so duality transforms identities, not function values.",
  },

  {
    kind: 'para',
    text: "Why does the craft still pay, edge included? First, it halves the proof budget. Every derivation written once on the OR-side delivers its AND-side twin without new symbols. Second, it doubles the toolkit — every SOP-flavored fact carries a POS twin. The second half of this lesson will spend that credit on the consensus theorem, whose POS form (x + y)(x' + z)(y + z) = (x + y)(x' + z) the engine verified on all 8 rows. Third, it answers an exam-style favorite outright: state the dual of x + x'y, and the expected reply is x(x' + y), literals intact. What duality never does is replace a function by a cheaper one. That is simplification, and it needs the algebra of the next section.",
  },

  {
    kind: 'derivation',
    title: "Illustration 1. Deriving x + x'y = x + y from the postulates — three named steps",
    statement: "Show that $x + x'y = x + y$ for every assignment of 0 and 1 to $x$ and $y$, using only the postulates of Lesson 2.1 — no truth table, pure algebra. Each of the three moves is named after the postulate it uses.",
    steps: [
      {
        label: 'Apply P4(b) — OR distributes over AND',
        formula: "x + x'y = (x + x')(x + y)",
        explanation: "Match the pattern $x + yz = (x + y)(x + z)$ — the P4(b) clause, + over ·. Here $y$ plays the role of $x'$, and $z$ plays the role of $y$. A sum of a variable and a product becomes a product of two sums.",
      },
      {
        label: 'Apply P5(a) — the complement law',
        formula: "(x + x')(x + y) = 1 \\cdot (x + y)",
        explanation: "By the OR-side complement clause $x + x' = 1$, a value and its complement always sum to the constant 1. So the first factor collapses to 1.",
      },
      {
        label: 'Apply P2(b) — the AND identity',
        formula: '1 \\cdot (x + y) = x + y',
        explanation: 'By the AND-side identity clause $x \\cdot 1 = x$, multiplying by the identity element 1 leaves any expression unchanged. So the remaining factor stands alone.',
      },
    ],
    result: "$x + x'y = x + y$ — engine-verified True on all 4 rows of $(x, y)$, with the literal count dropping from 3 to 2 (pinned). Take the dual of the whole chain and its twin $x(x' + y) = xy$ appears, also True: the mirror gives this one away.",
  },

  {
    kind: 'para',
    text: "One remark on method before the toolkit grows. Illustration 1 is pure algebra — three postulates, three lines. The engine's audit is pure enumeration over all 4 rows of (x, y). The two styles are teammates, and the next section compares them head-to-head: perfect induction is bulletproof but its cost doubles with every new variable, while the algebraic route scales with the length of the derivation. From there the simplification family unfolds — absorption's cousins, the consensus theorem, the pinned literal ledger 3 → 2 and 6 → 4 — with every verdict already certified True.",
  },

  {
    kind: 'formula',
    name: 'Principle of duality — the craft in one line',
    latex: '\\text{dual: } + \\leftrightarrow \\cdot, \\quad 0 \\leftrightarrow 1, \\quad \\text{literals untouched}',
    note: 'Swap the two operators, swap the two constants, spare every variable and complement. The dual of a true identity is always a true identity — that is the whole trick. Really.',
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
  { kind: 'heading', text: 'Two Ways to Prove: Perfect Induction and Algebraic Derivation' },

  {
    kind: 'para',
    text: "A theorem earns belief two ways in this algebra, and the lesson has now used both. Perfect induction is the truth-table proof. Write the statement's variables down the rows. Evaluate both sides on every row. Compare the columns. The verdict is settled when the last row is, because on B = {0, 1} there are no other rows to consult. An algebraic derivation instead chains postulates and theorems. Each line is justified by a named law. The chain ends when the left side has been reshaped into the right. The two methods answer different anxieties: induction asks 'is it true on every row?', algebra asks 'can it be reached from the axioms?' — and a statement that survives both is certified and connected at once.",
  },

  {
    kind: 'para',
    text: "Perfect induction's price is set by the row count. A claim in $n$ variables lives on a truth table of $2^n$ rows — 4 rows for two variables, 8 for three — and every added variable doubles the bill. That arithmetic is the shape of this lesson's engine audit: every rung of the ladder, T1 through T6, was verified exactly this way, with T1, T2 and T3 settled on the 2 rows of a single variable, T5 and T6 on the 4 rows of $(x, y)$, and T4 — associativity, three variables deep — needing all 8 rows of $(x, y, z)$. Doubling is harmless at these sizes and becomes a wall in general: a ten-variable claim would take 1,024 rows, a twenty-variable claim over a million. Finite is not the same as cheap. Knowing where the wall sits is part of knowing the method.",
  },

  {
    kind: 'para',
    text: "The algebraic route pays by a different meter: its cost tracks the length of the chain, not the size of the domain. Illustration 1 reached $x + x'y = x + y$ in three named moves — P4(b) to spread, P5(a) to sum a value with its complement, P2(b) to clear the surviving factor — and the same three moves would have worked had the expression carried ten variables. Algebra also produces something a truth table cannot: a reusable route. Once the spread–collapse pattern is on the shelf, any expression wearing the $x + x'y$ dress can be dismantled on sight, with no rows evaluated at all. What algebra lacks is independence — a chain can be elegant and still broken. That is exactly why the engine's row-by-row audit stands behind every verdict printed in this lesson.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Induction certifies, algebra generalizes — pick the right tool',
    text: "Perfect induction *certifies*: it returns a verdict, True or False, machine-checkable row by row, and it is the engine's method for every statement pinned in this lesson — T1 through T6 and every identity in the sections ahead. Algebraic derivation *generalizes*: it scales with the derivation rather than the domain, works over any Boolean algebra the postulates describe — not only the two-element one — and stocks the toolbox with patterns that later chapters reuse on sight. The habit to build: when a question says *prove by perfect induction*, exhaust the table and show every row. When it says *simplify* or *prove algebraically*, chain named laws and touch no table. The strongest work does both — derive first, then let the audit confirm.",
  },

  {
    kind: 'para',
    text: "The duality craft of the previous section does not stop at statements — it operates on proofs. Take Illustration 1's chain and swap every operator. The P4(b) spread becomes a P4(a) spread. The P5(a) sum-to-1 becomes the P5(b) meet-to-0. The P2(b) identity-multiply becomes the P2(a) identity-add. What emerges is a brand-new derivation of a brand-new identity — $x(x' + y) = xy$ — correct before a single row is checked, because the mirror carries true chains to true chains. The derivation that follows is worth reading slowly: it is Illustration 1's proof wearing its dual, the duality principle doing genuine work in the machinery of proof rather than merely pairing up slogans.",
  },

  {
    kind: 'derivation',
    title: "Illustration 1′. The dual twin — deriving x(x' + y) = xy in three named steps",
    statement: "Show that $x(x' + y) = xy$ for every assignment of 0 and 1 to $x$ and $y$, using only the postulates. This is the mirror image of Illustration 1: each of its three moves, dualized. Where Illustration 1 lived on the OR side, this proof lives on the AND side. The principle of duality guarantees in advance that the chain must close.",
    steps: [
      {
        label: 'Apply P4(a) — AND distributes over OR',
        formula: "x(x' + y) = x \\cdot x' + x \\cdot y",
        explanation: "Match the pattern $x(y + z) = xy + xz$ — the P4(a) clause, · over +. Here $x'$ plays the role of $y$, and $y$ plays the role of $z$. This is Illustration 1's opening move seen in the mirror: its P4(b) spread a sum over a product, this P4(a) spreads a product over a sum.",
      },
      {
        label: 'Apply P5(b) — the AND-side complement law',
        formula: "x \\cdot x' + x \\cdot y = 0 + xy",
        explanation: "By the AND-side complement clause $x \\cdot x' = 0$, a value meets its complement in 0. Illustration 1's second move summed a value with its complement to get 1 (P5(a)). The mirror meets it to get 0.",
      },
      {
        label: 'Apply P2(a) — the OR identity',
        formula: '0 + xy = xy',
        explanation: "Adding the identity 0 leaves any expression alone — the additive-identity clause of P2. Illustration 1 finished by multiplying by the identity 1 (its P2(b) step). The twin finishes by adding the identity 0. Same collapse, reflected.",
      },
    ],
    result: "$x(x' + y) = xy$ — engine-verified True on all 4 rows of $(x, y)$, the literal count dropping 3 → 2 exactly as in Illustration 1. The step map reads P4(b) → P4(a), P5(a) → P5(b), P2(b) → P2(a): the duality principle at work inside the proofs themselves, not just across the statements they prove.",
  },

  {
    kind: 'para',
    text: "The twin repays attention because nothing in it is new. Every move was inherited from Illustration 1 through the mirror — P4(b) → P4(a), P5(a) → P5(b), P2(b) → P2(a) — and yet the outcome is a fresh identity, engine-verified True on the same 4 rows, with the same 3 → 2 literal dividend. This is the proof-level face of the principle of duality: certified chains come in mirrored pairs, so a well-built derivation is two derivations. The sections ahead spend that credit immediately. The consensus theorem below appears in both an SOP and a POS dress for precisely this reason.",
  },

  { kind: 'heading', text: 'The Simplification Family' },

  {
    kind: 'para',
    text: "The ladder's six rungs now become working tools. Gathered below is the lesson's simplification family — six identities, every one engine-verified True by perfect induction, on the 4 rows of $(x, y)$ where two variables suffice and on the 8 rows of $(x, y, z)$ where three are needed. The members share one purpose: each rewrites a written form into an equivalent one carrying fewer literals. The literal count — the number of variable occurrences, plain or complemented — is the scoreboard. Two gains are pinned outright: 3 → 2 for the twin pair and 6 → 4 for the consensus. The others sit one honest count away.",
  },

  {
    kind: 'terms',
    items: [
      { term: 'The twin pair', def: "x + x'y = x + y and its dual x(x' + y) = xy — both True on all 4 rows of (x, y); each squashes 3 literals into 2 (pinned)." },
      { term: 'The three-variable collapse', def: "x'y'z + x'yz + xy' = x'z + xy' — factor x'z from the first two terms and let y' + y = 1 finish the job; 8 literals fold to 4. True on all 8 rows." },
      { term: 'Consensus (SOP form)', def: "xy + x'z + yz = xy + x'z — yz is the consensus term of xy and x'z, and it is dead weight; 6 literals to 4 (pinned). True on all 8 rows." },
      { term: 'Consensus (POS form)', def: "(x + y)(x' + z)(y + z) = (x + y)(x' + z) — the dual twin: the factor (y + z) is the redundant consensus; 6 literals to 4. True on all 8 rows." },
      { term: 'The distributive collapse', def: "(x + y)(x + z) = x + yz — P4(b) read backwards: two sums sharing the term x merge into one; 4 literals to 3. True on all 8 rows." },
    ],
  },

  {
    kind: 'para',
    text: "Two members deserve a line of algebra each, because their moves repeat forever. The three-variable collapse runs: $x'y'z + x'yz + xy' = x'z(y' + y) + xy' = x'z \\cdot 1 + xy' = x'z + xy'$. The first step factors $x'z$ out of the neighboring terms — P4(a) in reverse. The second watches $y' + y$ sum to 1 by P5(a). The third clears the surviving $\\cdot\\ 1$ by P2(b). Eight literals fold to four. Its cousins work on the smaller shapes: whenever a written form matches $x + x'y$, the spread–collapse of Illustration 1 lands it on $x + y$, and whenever one matches $x(x' + y)$, Illustration 1′ lands it on $xy$. No row was evaluated in any of these — algebra reusing certified patterns is the whole economy.",
  },

  {
    kind: 'para',
    text: "The consensus theorem hides its redundancy in a disagreement. In $xy + x'z + yz$, the first two terms disagree on exactly one variable — $x$ appears plain in $xy$ and complemented as $x'$ in $x'z$. The literals left over once the disagreement is set aside are $y$ and $z$. Their product $yz$ is called the *consensus term*, and the theorem says it is dead weight: $xy + x'z + yz = xy + x'z$, 6 literals to 4, pinned. The dual tells the same story in POS: in $(x + y)(x' + z)(y + z)$, the factors $(x + y)$ and $(x' + z)$ disagree on $x$ versus $x'$, the leftover sum is $(y + z)$, and that factor is the redundant one — $(x + y)(x' + z)(y + z) = (x + y)(x' + z)$, verified on all 8 rows, 6 literals to 4. The distributive collapse $(x + y)(x + z) = x + yz$ — P4(b) run backwards, two sums sharing $x$ merging into $x + yz$ — completes the roster at 4 literals to 3.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The add-then-remove craft',
    text: "Removal is only half the consensus's utility. Because inserting a consensus term never changes the function — $xy + x'z$ and $xy + x'z + yz$ are the same function, pinned equal — a designer may add one on purpose. The insert creates the overlap that lets neighboring terms combine, and it is dismissed once its work is done. Illustration 3, at the close of this lesson, runs the smallest specimen end to end: the inserted factor is spread, factored, and collapsed away by domination, leaving the original minus its dead term. In larger functions the same trick unlocks simplifications no direct move touches — chapter 3's tabular methods pair terms that disagree on exactly one variable, the very disagreement the consensus reading exploits.",
  },

  {
    kind: 'para',
    text: "Count the ledger in hardware terms and the family stops being algebra and becomes accounting. Every literal in a product term is a wire — a variable or its complement routed into a gate input. So $x + x'y \\rightarrow x + y$ retires one wire. The consensus collapse $xy + x'z + yz \\rightarrow xy + x'z$ retires two, along with the gate inputs they fed. Scaled across a design carrying thousands of such expressions, literal counting is the first cost estimate an engineer performs. Pricing arrives gate by gate with the gate census later in this chapter, and chapter 3's minimization methods exist to harvest exactly these redundancies at scale. The Karnaugh map waiting there is, in essence, a machine for spotting consensus pairs by eye.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where the ledger shows up in exams',
    text: "Two question shapes recur across exam papers in this material. A prompt of the form 'simplify, naming each law' wants exactly the family's chains — $x + x'y$ to $x + y$ in 3 → 2 literals, $xy + x'z + yz$ to $xy + x'z$ in 6 → 4 — with the consensus reading quoted, not just the final line. A prompt of the form 'find the complement of F' wants both routes: flip the column, then run De Morgan, then match the two results row by row. Stating the literal ledger is part of the answer — it is the proof that the simplification actually paid.",
  },

  { kind: 'heading', text: 'The Complement of a Function' },

  {
    kind: 'para',
    text: "Complementing a function is the lesson's last construction, and it can be done two independent ways. The *complement* of $F$, written $F'$, is the function whose value is 1 on exactly the rows where $F$ is 0 — chapter 1's complement column, lifted from a single variable to a whole expression. Think of a photo negative: dark exactly where the picture was light. Route (i) is the value flip: build $F$'s truth table and flip every 0 ↔ 1 in $F$'s column; nothing else about the table changes. Route (ii) is algebraic: run De Morgan's theorems inward through the expression, swapping AND with OR and complementing each literal as the bar advances. The two routes must agree — one computes the complement's column, the other its formula — and the witness below lets the engine check that agreement row by row.",
  },

  {
    kind: 'para',
    text: "The witness is F1 = $x'yz' + x'y'z$, a three-variable function the engine has already pinned. Read down the rows $xyz = 000, 001, \\ldots, 111$, its column runs 0, 1, 1, 0, 0, 0, 0, 0 — ones at rows 1 and 2, that is, at $xyz = 001$ and $010$. The shape is easy to say in words: F1 is 1 exactly when $x = 0$ and precisely one of $y, z$ is 1. Both complement routes will now be run on this column, and both must land on the same eight values.",
  },

  {
    kind: 'para',
    text: "Route (i) is mechanical: flip every entry of F1's column and the complement's column reads 1, 0, 0, 1, 1, 1, 1, 1 — ones exactly where F1 was 0. Route (ii) pushes the bar through the algebra. T5(a) splits the outer sum by $(A + B)' = A'B'$. The generalized T5(b), $(ABC)' = A' + B' + C'$, complements each product, giving $(x'yz')' = x + y' + z$ and $(x'y'z)' = x + y + z'$. T3 clears the double bars and F1' = $(x + y' + z)(x + y + z')$. The engine evaluated that product on all 8 rows and matched it against the flipped column — pinned True, agreement on every row. Two routes, one answer, no room for drift.",
  },

  {
    kind: 'example',
    title: 'Illustration 2. Complementing F1 two ways, then matching the results row by row',
    steps: [
      "Take the witness F1 = $x'yz' + x'y'z$ and its engine column, read down the rows $xyz = 000$ through $111$: 0, 1, 1, 0, 0, 0, 0, 0 — ones at rows 1 and 2, namely $xyz = 001$ and $010$.",
      "Now, route (i), the value flip: flip every 0 ↔ 1 in F1's column. That yields 1, 0, 0, 1, 1, 1, 1, 1 — ones exactly where F1 was 0.",
      "So, route (ii), the algebra: apply T5(a), $(A + B)' = A'B'$, to split the sum. Then apply the generalized T5(b), $(ABC)' = A' + B' + C'$, to each product — raw complements $(x'yz')' = x'' + y' + z''$ and $(x'y'z)' = x'' + y'' + z'$.",
      "Now, clear the double bars with T3, $(x')' = x$, and assemble: F1' = $(x + y' + z)(x + y + z')$.",
      "Check the routes against each other, row by row: at $xyz = 000$, F1 = 0, so the complement must be 1, and the algebra gives $(0 + 1 + 0)(0 + 0 + 1) = 1 \\cdot 1 = 1$; at $001$, F1 = 1 and $(0 + 1 + 1)(0 + 0 + 0) = 1 \\cdot 0 = 0$; at $010$, $(0 + 0 + 0)(0 + 1 + 1) = 0 \\cdot 1 = 0$; at $111$, $(1 + 0 + 1)(1 + 1 + 0) = 1 \\cdot 1 = 1$. Every verdict matches the flipped column.",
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
    text: "The reading rule also closes a story the duality section left open. There, the dual of G = $xy + x'z$ — namely $(x + y)(x' + z)$ — failed to be either G or G' at row $(0, 0, 1)$, where G gives 1 and the dual gives 0. The rule explains the failure precisely. The dual swapped operators and constants but *spared the literals*, and sparing the literals is the one thing a complement may never do. Add the literal complement to that dual — $x$ to $x'$, $y$ to $y'$, $z$ to $z'$ — and $(x + y)(x' + z)$ becomes $(x' + y')(x + z')$, the very product the engine verified equals $1 - G$ on all 8 rows. A dual is a mirror image. A dual plus literal complement is the complement.",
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
    text: "De Morgan's most common failure is partial distribution. The theorem says $(x + y)' = x'y'$ — swap AND/OR *and* complement each literal. But a hasty eye writes $x' + y'$, which only dualizes and is a different function: at $x = 0, y = 1$ the true complement gives $(0 + 1)' = 0$ while $x' + y'$ gives $1 + 0 = 1$. The same discipline holds across many literals: $(ABC)' = A' + B' + C'$, every literal crossed — never $A'BC$ or $A'B'C$. A two-move spot-check keeps you honest: $(x + yz)' = x' \\cdot (yz)' = x'(y' + z')$ — T5(a), then T5(b), both pinned clauses.",
  },

  { kind: 'heading', text: 'The Family at Work: One Consensus, Start to Finish' },

  {
    kind: 'para',
    text: "One exemplar remains, and it returns to the family with gloves off. The simplification section promised that a consensus term can be added and later removed. The flow in the figure below runs the entire add-then-collapse chain on $xy + x'z + yz$, and Illustration 3 then justifies every arrow with a named law. Watch the literal ledger rise before it falls — 6 to 8 before collapsing to 4. The detour is the point: insertion is free, because the inserted factor is exactly 1, and the collapse repays the rent with interest.",
  },

  {
    kind: 'figure',
    caption: "Figure 3. The consensus rewrite chain as a flow: xy + x'z + yz (6 literals, the removable consensus term yz struck in red) absorbs the identity factor yz(x + x') and becomes an 8-literal intermediate — xy + x'z + yz(x + x'), spread flat as xy + x'z + xyz + x'yz — then factoring and the x + 1 = 1 collapse land on xy + x'z, a net 6 → 4 as pinned.",
    svg: dld22ConsensusSvg(),
  },

  {
    kind: 'example',
    title: "Illustration 3. Removing the consensus by adding it: xy + x'z + yz collapses to xy + x'z",
    steps: [
      "Take $F = xy + x'z + yz$ — three product terms, 6 literals. Check T6 first: no term contains another, so absorption alone removes nothing.",
      "Now, insert the identity $x + x' = 1$ (P5(a)) under the suspect term: $yz = yz(x + x')$, so $F = xy + x'z + yz(x + x')$. The written count rises 6 → 8, and the function is untouched — what was inserted is exactly 1.",
      "So, spread the product flat with P4(a): $yz(x + x') = xyz + x'yz$, giving $xy + x'z + xyz + x'yz$ — 10 literals at the chain's widest point.",
      "Now, run P4(a) backwards and factor: $xy + xyz = xy(1 + z)$ and $x'z + x'yz = x'z(1 + y)$, so $F = xy(1 + z) + x'z(1 + y)$.",
      "Check the brackets against T2 — domination, $x + 1 = 1$ with $y$ and $z$ in the variable seat: $1 + z = 1$ and $1 + y = 1$, and P2(b) clears the surviving $\\cdot\\ 1$ factors.",
      "Hence $F = xy + x'z$: the consensus term removed itself after a detour that briefly raised the count to 8 (10 spread flat), and the net ledger is the pinned 6 → 4.",
    ],
    answer: "$xy + x'z$ — 6 literals collapsed to 4 (pinned); the moves were P5(a) to insert, P4(a) to spread and factor, T2 to collapse, P2(b) to clear.",
  },

  {
    kind: 'para',
    text: "The detour is the moral. The direct route — strike $yz$ and cite the consensus — is a theorem. But the long route shows why the claim is safe: the term was buried under an inserted 1, spread, refactored, and collapsed by domination, with a named law at every turn and no step that trusted luck. The ledger 6 → 8 → 4 nets the pinned 6 → 4, and every literal shed is a wire the realization no longer routes. The next lesson pins canonical forms — minterm sums and maxterm products — onto functions like F1, whose complement's column 1, 0, 0, 1, 1, 1, 1, 1 is already a minterm list in disguise, ones at rows 0, 3, 4, 5, 6, 7. Chapter 3 will mechanize the consensus hunt across whole maps. Until then: count literals, name the laws, and let perfect induction stand guard behind every chain.",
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
  { kind: 'heading', text: 'What the Craft Buys — and Where the Algebra Stops' },

  {
    kind: 'para',
    text: "Add up what the craft bought, in the currency hardware actually pays. Every literal deleted from an expression is a gate input the circuit no longer routes. Every product term deleted is an entire gate that disappears. The rung $x + x'y = x + y$ sheds a literal — and with it the inverter-plus-AND pair that built $x'y$, so the realization becomes a single two-input OR taking $x$ and $y$ raw. The consensus collapse $xy + x'z + yz = xy + x'z$ is heavier: 6 literals to 4, and the AND gate producing $yz$ vanishes, leaving the output OR with two inputs instead of three. Read a product term as an AND gate (inverters feeding its complemented literals) and a sum of terms as one OR gate fanning them together, and the lesson's literal ledger becomes a bill of materials — T1 through T6 are discount coupons, and De Morgan is the exchange desk between AND-organization and OR-organization.",
  },

  {
    kind: 'para',
    text: "Now the honest paragraph, because a craft deserves a truthful manual: algebraic simplification has no guaranteed recipe. Every theorem on the ladder is true. But nothing in T1–T6 tells you which one to fire first — whether to factor, to expand, to insert a consensus term and collapse it, or to dual the whole expression and work on the mirror. The accepted description of the method is cut-and-try: apply identities that look promising, backtrack when a form refuses to shrink, and stop when no local move helps — with no certificate that the stopping point is the true minimum. Chapter 3 closes exactly this gap with the map method. A Karnaugh map mechanizes the hunt, turning 'find the consensus' into 'find adjacent cells', so minimal covers are read off a grid instead of guessed at. Until then the working discipline stands: name the law at every step, and let a witness row arbitrate any collapse you doubt.",
  },

  {
    kind: 'para',
    text: "One vocabulary gap remains before the craft scales to whole designs: expressions need canonical names, so that two forms of one function can be compared — and complemented — without trusting either shape. It is like giving every toy in the box its own name tag, so two toys can be matched at a glance. Section 2.3 builds that bridge: minterm sums (Σ) and maxterm products (Π) pin every three-variable function to its exact truth-table rows, standard forms interpolate between canonical and minimum, and the De Morgan craft of this section hands over the product-of-sums twin of any sum-of-products expression. Remember, though, that the twin by duality is a different function — it is the complement that is wired to $1 - F$ — and that distinction is why minimizing a product of sums is its own art rather than SOP work read backwards. With the ladder climbed, the craft practiced, and the complement tamed, the canonical bridge is the last stop before chapter 2's gate census.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE CS: the literal count is the score',
    text: "The GATE Digital Logic section adores literal-minimum forms: a 3-variable expression arrives and the options differ by exactly one identity from this lesson. Before committing, run the ledger. The consensus deletion alone moves $xy + x'z + yz$ (6 literals, 3 product terms) to $xy + x'z$ (4 literals, 2 terms), and $x + x'y = x + y$ is the single most reused shrink in the paper. When two options look equal, evaluate a witness row with pinned values: the dual $(x + y)(x' + z)$ of $G = xy + x'z$ reads 0 at $(0, 0, 1)$ while $G$ reads 1 — so the dual is never the answer to 'simplify $G$', while $G' = (x' + y')(x + z')$ is. One row of perfect induction kills more plausible-looking distractors than any amount of algebra.",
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
          'T1 is idempotence: on the induction grid, $x + x$ and $x \\cdot x$ trace the $x$ column [0, 0, 1, 1] row for row — 0 + 0 = 0, 1 + 1 = 1, 0 · 0 = 0, 1 · 1 = 1. Every distractor is a later rung of the same ladder. Domination (option 2) makes $x + 1$ the constant column [1, 1, 1, 1] and $x \\cdot 0$ the constant [0, 0, 0, 0]. Involution (option 3) merely undoes a prime. De Morgan (option 4) and absorption (option 5) are proved from T1–T4 and close the ladder as T5 and T6 — none of them is the first rung.',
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
          "Swap the operators: $x + x'y$ turns into $x \\cdot (x' + y)$, and the right side $x + y$ turns into $x \\cdot y$. That gives the pinned dual-twin $x(x' + y) = xy$ — which is true, since $xx' + xy = 0 + xy = xy$. Option 1 also complements every variable: that is complementation, not duality. Option 2 is a non-move — duality by definition changes the operators. Option 3 duals the left side but forgets to dual the right. Option 4 is De Morgan's craft applied to both sides — $(x + x'y)' = x'(x + y') = x'y'$ and $(x + y)' = x'y'$ — a true but trivial statement that no swap of $+$ and $\\cdot$ produces.",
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
          'The consensus term is $yz$: it fires only at rows 011 and 111, and there the survivors already cover it — $x\'z = 1$ at 011, $xy = 1$ at 111. So both expressions share the pinned column [0, 1, 0, 1, 0, 0, 1, 1], and the deletion cuts 6 literals to 4. Option 1 deletes $xy$, the sole 1 at row 110 ($x\'z = 0$ and $yz = 0$ there), so its column would break. Option 2 deletes $x\'z$, the sole 1 at row 001. Option 3\'s reason is false at $(0, 1, 1)$: $yz = 1$ but $xy = 0 \\cdot 1 = 0$. Option 5 is refuted by the pinned 8-row check: the two expressions agree on every row.',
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
          'The complement of a sum is the product of the complements: $G\' = (xy)\' \\cdot (x\'z)\' = (x\' + y\')(x\'\' + z\') = (x\' + y\')(x + z\')$, the double prime cleaned by T3. Witness: at $(0, 0, 1)$, $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, so $G\'$ must read 0 — and $(1 + 1)(0 + 0) = 1 \\cdot 0 = 0$ ✓. Option 1 reads 1 there ($x\'y\' = 1 \\cdot 1 = 1$) — wrong. Option 2 is the dual: it coincidentally reads 0 at $(0, 0, 1)$ but also reads 0 at $(0, 0, 0)$ where $G\' = (1 + 1)(1 + 0) = 1$ — the dual is a third function, not the complement. Option 3 sums where De Morgan multiplies: $(1 + 1) + (0 + 0) = 1 \\ne 0$ at $(0, 0, 1)$. Option 4 fails the same witness ($x\'y\' = 1$) and mangles $(x\'z)\' = x + z\'$ besides.',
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
          'The pinned witness settles it: at $(0, 0, 1)$ the dual reads $(0 + 0)(1 + 1) = 0 \\cdot 1 = 0$ while $G = 0 + 1 = 1$. Different functions — so option 1 is out. Option 4 overstates: $D$ and $G$ agree on four rows — both 0 at 000, 100, 101 and both 1 at 011 — yet the four disagreements (001, 010, 110, 111) already break equality. Option 2 fails at $(0, 0, 0)$: $G$ reads 0 there, so $G\'$ reads 1, but $D = (0 + 0)(1 + 0) = 0$. Option 5 fails at $(1, 0, 1)$: $D = (1 + 0)(0 + 1) = 1$ while $G = 1 \\cdot 0 + 0 \\cdot 1 = 0$. The duality principle guarantees that true identities dual to true identities. It never promises a function equals its own dual.',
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
            q: 'Prove the first two rungs of the ladder by perfect induction: T1 ($x + x = x$, $x \\cdot x = x$) and T2 ($x + 1 = 1$, $x \\cdot 0 = 0$). Evaluate all four expressions on every row of the 4-row table, then compare the columns.',
            solution: [
              'Take perfect induction seriously: evaluate every side at every element of $B = \\{0, 1\\}$. The 4-row table $(x, y) = 00, 01, 10, 11$ exhausts the cases — $x = 0$ on the top pair of rows and $x = 1$ on the bottom pair.',
              'Now, row $x = 0$: $x + x = 0 + 0 = 0$ and $x \\cdot x = 0 \\cdot 0 = 0$, both matching $x$; $x + 1 = 0 + 1 = 1$; $x \\cdot 0 = 0 \\cdot 0 = 0$.',
              'So, row $x = 1$: $x + x = 1 + 1 = 1$ and $x \\cdot x = 1 \\cdot 1 = 1$, both matching $x$; $x + 1 = 1 + 1 = 1$; $x \\cdot 0 = 1 \\cdot 0 = 0$.',
              'Check the columns: $x$ reads [0, 0, 1, 1]; $x + x$ reads [0, 0, 1, 1] — identical; $x \\cdot x$ reads [0, 0, 1, 1] — identical; $x + 1$ reads [1, 1, 1, 1]; $x \\cdot 0$ reads [0, 0, 0, 0].',
              'Hence $x + x = x$ and $x \\cdot x = x$ hold on every row (T1), and $x + 1 = 1$, $x \\cdot 0 = 0$ hold on every row (T2). These are theorems of the algebra, owing nothing to luck.',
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
            q: 'Dual the identity $x \\cdot (y + x\') = xy$ — swap the operators, primes untouched. Then simplify the dual\'s left side to minimum literals, proving the dual identity along the way.',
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
            q: 'Reduce $x\'y\'z + x\'yz + xy\'$ to a minimum-literal sum of products. Justify stopping where you stop.',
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
              "Take De Morgan on the outer sum first: the complement of a sum is the product of the complements — $G' = (xy)' \\cdot (x'z)'$.",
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
            q: "The duality principle says every true identity stays true when dualled. Yet the dual $D = (x + y)(x' + z)$ of the function $G = xy + x'z$ is not $G$. Resolve the apparent contradiction with the witness row $(0, 0, 1)$, and state exactly what duality does — and does not — promise.",
            solution: [
              'Take the principle at full strength: it speaks about identities. If $E_1 = E_2$ holds for every assignment, then replaying the proof with the operators swapped also holds for every assignment. Why? Because the postulates stand in dual pairs ($x + 0 = x$ with $x \\cdot 1 = x$; $x + x\' = 1$ with $x \\cdot x\' = 0$; and so on through T1–T6).',
              "Now, notice what is missing for a lone function: $G$ appears in no equation, so the principle has nothing to preserve. The dual $D$ is simply the expression obtained by swapping $G$'s operators — a new function, not a consequence of any theorem.",
              'So, test the witness $(x, y, z) = (0, 0, 1)$: $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$, while $D = (0 + 0)(1 + 1) = 0 \\cdot 1 = 0$ — the pinned disagreement, dual 0 against $G$ 1.',
              "Check that the dual is not the complement either: $G' = (x' + y')(x + z')$ reads $(1 + 1)(1 + 0) = 1$ at $(0, 0, 0)$, while $D = (0 + 0)(1 + 0) = 0$ there — a third function altogether.",
              'Hence: duality maps true identities to true identities (a theorem about the symmetry of the postulates). The dual of a bare function is just another expression, equal to the original only when the function happens to be self-dual — which $G$ is not, disagreeing on rows 001, 010, 110, 111. That is why minimizing a product of sums in ch. 3 is its own art, not a mirror of SOP minimization.',
            ],
            answer:
              'Duality preserves identities, not functions — witness: $D(0, 0, 1) = 0$ while $G(0, 0, 1) = 1$.',
          },
        ],
      },
    ],
  },
]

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

// ==================== SEAT 2.3 ====================

// ----- part-dld23-a.ts -----
// ---------------------------------------------------------------------------
// Figure builder — self-contained design-system SVG (CS-19, seat 2.3, part a)
// ---------------------------------------------------------------------------

function dld23CensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const W = 620
  const H = 272
  const x0 = 10
  const y0 = 10
  const headH = 26
  const rowH = 28
  const widths = [50, 60, 46, 148, 46, 252] // row | xyz | m_i | minterm | M_i | maxterm
  const xs: number[] = [x0]
  for (const w of widths) xs.push(xs[xs.length - 1] + w)
  const right = xs[xs.length - 1]
  const yHead = y0 + headH
  const gridH = 8 * rowH
  const yEnd = yHead + gridH
  const centers = widths.map((w, i) => xs[i] + w / 2)
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const R: Array<{ bits: string; m: string; M: string }> = [
    { bits: '000', m: "x'y'z'", M: 'x+y+z' },
    { bits: '001', m: "x'y'z", M: "x+y+z'" },
    { bits: '010', m: "x'yz'", M: "x+y'+z" },
    { bits: '011', m: "x'yz", M: "x+y'+z'" },
    { bits: '100', m: "xy'z'", M: "x'+y+z" },
    { bits: '101', m: "xy'z", M: "x'+y+z'" },
    { bits: '110', m: "xyz'", M: "x'+y'+z" },
    { bits: '111', m: 'xyz', M: "x'+y'+z'" },
  ]
  const text = (x: number, y: number, body: string, fill: string, weight = 'normal'): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const sub = (base: string, idx: string): string =>
    `${base}<tspan dy="3" font-size="9">${idx}</tspan>`
  const parts: string[] = []
  // translucent bands: minterm side, maxterm side, row-5 highlight, header
  parts.push(`<rect x="${xs[2]}" y="${yHead}" width="${xs[4] - xs[2]}" height="${gridH}" fill="${accent2}" opacity="0.10"/>`)
  parts.push(`<rect x="${xs[4]}" y="${yHead}" width="${right - xs[4]}" height="${gridH}" fill="${accent}" opacity="0.10"/>`)
  parts.push(`<rect x="${x0}" y="${yHead + 5 * rowH}" width="${right - x0}" height="${rowH}" fill="${accent2}" opacity="0.14"/>`)
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${headH}" fill="${accent}" opacity="0.14"/>`)
  // thin grid lines
  for (let k = 1; k < 8; k++) {
    parts.push(`<line x1="${x0}" y1="${yHead + k * rowH}" x2="${right}" y2="${yHead + k * rowH}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  for (let j = 1; j < 6; j++) {
    parts.push(`<line x1="${xs[j]}" y1="${y0}" x2="${xs[j]}" y2="${yEnd}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${yEnd - y0}" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  parts.push(`<line x1="${x0}" y1="${yHead}" x2="${right}" y2="${yHead}" stroke="${ink}" stroke-width="1"/>`)
  // header row
  const hy = y0 + headH / 2 + 4
  parts.push(text(centers[0], hy, 'row', ink, '600'))
  parts.push(text(centers[1], hy, 'xyz', ink, '600'))
  parts.push(text(centers[2], hy, sub('m', 'i'), ink, '600'))
  parts.push(text(centers[3], hy, 'minterm term', ink, '600'))
  parts.push(text(centers[4], hy, sub('M', 'i'), ink, '600'))
  parts.push(text(centers[5], hy, 'maxterm term', ink, '600'))
  // data rows
  R.forEach((r, k) => {
    const cy = yHead + k * rowH + rowH / 2 + 4
    parts.push(text(centers[0], cy, String(k), ink))
    parts.push(text(centers[1], cy, r.bits, muted))
    parts.push(text(centers[2], cy, sub('m', String(k)), accent2))
    parts.push(text(centers[3], cy, r.m, ink))
    parts.push(text(centers[4], cy, sub('M', String(k)), accent))
    parts.push(text(centers[5], cy, r.M, ink))
  })
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Census grid of the eight minterms m0 through m7 and the eight maxterms M0 through M7 for variables x, y, z, with x as the most significant bit; row 5, the row used in Illustration 1, is tinted" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.3 · Canonical and Standard Forms — part a (first third)
// ---------------------------------------------------------------------------

export const blocks23a: Block[] = [
  { kind: 'heading', text: '2.3 Canonical and Standard Forms' },

  { kind: 'para', text: 'Seat 2.1 gave Boolean algebra its axioms. Seat 2.2 gave it the working theorems. Yet every result so far has been one expression shown equal to another. This lesson changes the game. We go back to the truth tables of chapter 1, and we ask the question every designer must face: here is a function as a table — what is its expression? Guessing will not do. With three variables there are $2^{2^3} = 256$ possible columns. Nobody guesses through all of those! We need a machine-like dictionary instead. It turns any column into a formula, and any formula back into a column. The dictionary has two entries, one for each of the twin operators. One entry is the **canonical sum of products**, built from **minterms**. The other is the **canonical product of sums**, built from **maxterms**. This opening section names both building blocks. It takes the complete census — a full head-count of every row — for the three variables $x$, $y$, $z$, and it builds the row-by-row bridge between the two families.' },

  { kind: 'heading', text: 'Minterms, Maxterms, and the Row Census' },

  { kind: 'para', text: 'Here comes the first building block. Take every variable of the function, exactly once each, primed or unprimed, and AND them together. That little AND term is a **minterm**. For the three-variable world of this lesson, each minterm has exactly three literals (a literal is one variable letter, primed or not) — no variable repeated, none missing. The name is earned by where the term is true. $m_i$ gives 1 on exactly one row of the table, row $i$, and 0 on every other row. So it covers a minimal slice of the table. There is also a rule that turns a row number into its minterm, with no guessing. Write the row index in binary, with $x$ as the most significant bit. Leave a variable unprimed where its bit is 1, and prime it where its bit is 0. Row 101, for instance, fixes $x = 1$, $y = 0$, $z = 1$ and produces the minterm $xy\'z$. One row, one term — that is the whole trick.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — minterm mᵢ', text: 'For a function of the variables $x$, $y$, $z$, the minterm $m_i$ is the AND of all three variables, each appearing once: a variable is left unprimed when its bit in the binary expansion of $i$ is 1 and is primed when that bit is 0. In five-year-old words: a minterm is a little AND sentence that switches on for its own row alone and stays off for every other row. Thus $m_5 = xy\'z$ for row 101, and $m_i$ is 1 on exactly row $i$.' },

  { kind: 'para', text: 'Now meet the **maxterm** — the minterm\'s De Morgan twin. $M_i$ is an OR term that contains every variable exactly once. Its name comes from the opposite behavior: it gives 0 on exactly row $i$ and 1 on every other row, so it covers a maximal slice of the table. Because the zero-row is now the signature, the literal rule reverses. A variable is unprimed where its bit is 0, and primed where its bit is 1. Row 101 again fixes $x = 1$, $y = 0$, $z = 1$, but this time it produces $M_5 = x\' + y + z\'$ — primed where the bit is 1, unprimed where it is 0. Can you keep the two directions straight? For minterms, the 1-bits survive unprimed. For maxterms, the 0-bits survive unprimed. Say it twice; it will stick.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — maxterm Mᵢ', text: 'The maxterm $M_i$ is the OR of all the function variables, each appearing once: unprimed where the bit of $i$ is 0, primed where it is 1. In five-year-old words: a maxterm is a little OR sentence that switches off for its own row alone and stays on for every other row. Thus $M_5 = x\' + y + z\'$ for row 101, and $M_i$ is 0 on exactly row $i$ while staying 1 on all the other rows.' },

  { kind: 'para', text: 'The two families are not strangers — each is the flip side of the other, row by row. $m_i$ is 1 only on row $i$, and $M_i$ is 0 only on row $i$. So their two columns are exact complements of each other. De Morgan\'s law from seat 2.2 shows the same fact algebraically: $(xy\'z)\' = x\' + y + z\'$, the general pattern being $m_i\' = M_i$. And since each one is the other\'s flip side, the friendly form $m_i = M_i\'$ holds too. The engine verified the bridge exhaustively, checking $m_i = M_i\'$ for all eight index values against all eight rows — 64 checks, all True. Two mirror identities come free with it: $m_i\' = M_i$ and $M_i\' = m_i$. So complementing a canonical expression will later be simple bookkeeping, not new algebra.' },

  { kind: 'para', text: 'Everything now hangs on one reading habit: the row number in binary *is* the bit pattern. With $x$ the most significant bit, row 5 reads 101, so $x = 1$, $y = 0$, $z = 1$. The census assigns that row the pair $m_5 = xy\'z$ and $M_5 = x\' + y + z\'$. The full census $m_0$ through $m_7$ over rows 000 through 111 is the complete dictionary between row indices and three-literal terms. Learn it well before any conversion machinery appears — it will carry you through the whole lesson. Illustration 1 builds one pair from scratch and probes it on three rows, so you can watch both rules work.' },

  { kind: 'example', title: 'Illustration 1. Build and probe m₅ and M₅ on row 101', steps: [
    'Take row 5 and write the index in binary, with $x$ as the most significant bit: $5 = 101$, so $x = 1$, $y = 0$, $z = 1$.',
    'So, the minterm keeps the 1-bits unprimed and primes the 0-bit: $m_5 = xy\'z$. Look — unprimed $x$, primed $y$, unprimed $z$.',
    'Now, the maxterm reverses the rule: prime the 1-bits, keep the 0-bit. That gives $M_5 = x\' + y + z\'$.',
    'Check the minterm on three probe rows. At 101 it evaluates $1 \\cdot 1 \\cdot 1 = 1$. At 000 it evaluates $0 \\cdot 1 \\cdot 1 = 0$. At 111 it evaluates $1 \\cdot 0 \\cdot 1 = 0$ — so $m_5$ is 1 on exactly row 101 and nowhere else.',
    'Check the maxterm on the same three rows. At 101 it evaluates $0 + 0 + 0 = 0$. At 000 it evaluates $1 + 0 + 1 = 1$. At 111 it evaluates $0 + 1 + 0 = 1$ — so $M_5$ is 0 on exactly row 101 and nowhere else.',
    'Hence $m_5 = M_5\'$ at every probe: $1$ against $0$ at row 101, then $0$ against $1$ at rows 000 and 111 — the very pattern the engine confirmed on all 64 checks. Two rules, two terms, one row each. That is the whole census idea.',
  ], answer: 'Row 101 carries the pair $m_5 = xy\'z$ and $M_5 = x\' + y + z\'$, with $m_5 = M_5\'$ verified at rows 101, 000 and 111.' },

  { kind: 'figure', caption: 'The eight-row census of minterms and maxterms for $x$, $y$, $z$, with $x$ as the most significant bit. Each row lists the index, its bits, the minterm that is 1 there, and the maxterm that is 0 there. Row 5 — the row probed in Illustration 1 — is tinted. The minterm side (violet) and the maxterm side (blue) are shaded apart, so you can see the two families side by side.', svg: dld23CensusSvg() },

  { kind: 'terms', items: [
    { term: 'Literal', def: 'One variable letter, or its complement — $x$, $x\'$, $y$, $y\'$ — the little letters that every Boolean expression is spelled with.' },
    { term: 'Minterm', def: 'An AND term that carries every function variable exactly once. $m_i$ is 1 on exactly row $i$ of the truth table, and 0 on all the other rows.' },
    { term: 'Maxterm', def: 'An OR term that carries every function variable exactly once. $M_i$ is 0 on exactly row $i$, and 1 on all the other rows.' },
    { term: 'Canonical sum of products', def: 'The OR of the minterms of a function\'s 1-rows, written F = Σ(rows where F = 1). It is the one SOP spelling where every product term carries all the variables — so it is unique.' },
    { term: 'Canonical product of sums', def: 'The AND of the maxterms of a function\'s 0-rows, written F = Π(rows where F = 0). It is the one POS spelling where every sum term carries all the variables — so it is unique.' },
  ] },

  { kind: 'table', caption: 'The full census. Every row number expands to one minterm and one maxterm, and $m_i = M_i\'$ holds on every row. Read it slowly, row by row.', head: ['row', 'xyz', 'mᵢ', 'minterm term', 'Mᵢ', 'maxterm term'], rows: [
    ['0', '000', '$m_0$', "$x'y'z'$", '$M_0$', '$x+y+z$'],
    ['1', '001', '$m_1$', "$x'y'z$", '$M_1$', "$x+y+z'$"],
    ['2', '010', '$m_2$', "$x'yz'$", '$M_2$', "$x+y'+z$"],
    ['3', '011', '$m_3$', "$x'yz$", '$M_3$', "$x+y'+z'$"],
    ['4', '100', '$m_4$', "$xy'z'$", '$M_4$', "$x'+y+z$"],
    ['5', '101', '$m_5$', "$xy'z$", '$M_5$', "$x'+y+z'$"],
    ['6', '110', '$m_6$', "$xyz'$", '$M_6$', "$x'+y'+z$"],
    ['7', '111', '$m_7$', '$xyz$', '$M_7$', "$x'+y'+z'$"],
  ] },

  { kind: 'heading', text: 'Canonical Sum of Products and Canonical Product of Sums' },

  { kind: 'para', text: 'With the census in hand, any function column can be rebuilt term by term. Here is the claim of the **canonical sum of products**. OR together the minterms of exactly the rows where the function is 1, and the result reproduces the column — every row, every bit. You can see why straight from the definitions. Each minterm is 1 on its own row and 0 on the other seven, so no minterm can help anywhere except its home row. On a 1-row, exactly one term hands the OR a 1, so the OR outputs 1. On a 0-row, every term hands it a 0, so the OR stays 0. Write Σ for the list of row numbers. Then F = Σ(rows where F = 1) is called the canonical SOP, or sum of minterms, and it is unique for a given column — only one such spelling exists.' },

  { kind: 'para', text: 'The witness function for this section is $F = \\Sigma(1, 3, 5)$, whose column over rows 000 through 111 reads $[0, 1, 0, 1, 0, 1, 0, 0]$. Now read it through the census dictionary, row by row. Row 001 contributes $m_1 = x\'y\'z$. Row 011 contributes $m_3 = x\'yz$. Row 101 contributes $m_5 = xy\'z$. So the canonical SOP is $F = x\'y\'z + x\'yz + xy\'z$. The engine evaluated this OR on all eight rows and confirmed that it reproduces the pinned column exactly. Watch the mechanics — it is almost like rows going to sleep and waking up. On a 1-row, the matching minterm wakes up and the OR outputs 1. On a 0-row, all three minterms lie asleep and the OR outputs 0. Seat 2.2\'s function $F_1 = x\'yz\' + x\'y\'z$ was already an accidental canonical SOP of this kind. Its ones sit at rows 1 and 2, so the same function is written $F_1 = \\Sigma(1, 2)$. The Σ-notation and the expanded expression are two spellings of one object.' },

  { kind: 'para', text: 'The duality principle from seat 2.2 suggests a mirror construction, and it works with no new machinery at all. The **canonical product of sums** ANDs together the maxterms of exactly the rows where the function is 0. Each maxterm is 0 on its own row and 1 on the other seven. So the product is forced to 0 precisely on the zero-rows, and stays 1 everywhere else. Write Π for the list of zero-rows. Then F = Π(rows where F = 0) is the canonical POS, or product of maxterms, and it is just as unique as the Σ spelling. For the witness $F$ the zero-rows are 0, 2, 4, 6, 7 — five rows against three. That is a standing reminder: the two lists always split rows 0…7 between them.' },

  { kind: 'para', text: 'Read the census at those zero-rows and the maxterms fall out: $M_0 = x+y+z$, $M_2 = x+y\'+z$, $M_4 = x\'+y+z$, $M_6 = x\'+y\'+z$ and $M_7 = x\'+y\'+z\'$. So the canonical POS is $F = (x+y+z)(x+y\'+z)(x\'+y+z)(x\'+y\'+z)(x\'+y\'+z\')$, and the engine confirmed that this product also reproduces the column $[0, 1, 0, 1, 0, 1, 0, 0]$ on all eight rows. See the twin pictures? In the SOP, a 1-row is carried by its own minterm. In the POS, a 0-row is carried by its own maxterm. That is the dual symmetry in action, plain as day.' },

  { kind: 'callout', tone: 'insight', title: 'Σ and Π are complementary bookkeeping', text: 'For any column of a three-variable table, Σ lists the rows where the function is 1 and Π lists the rows where it is 0. The two lists always split rows 0…7 between them. So either list decides the other — tell me one, and you can write the other. And both encodings evaluate to the very same column. The SOP wakes up on the 1-rows. The POS shuts down on the 0-rows. The remaining rows are carried by the definitions of the atoms themselves.' },

  { kind: 'example', title: 'Illustration 2. Read both canonical forms of F off one table', steps: [
    'Take the pinned column of $F$ across rows 000 to 111: $[0, 1, 0, 1, 0, 1, 0, 0]$. The 1-rows are 1, 3, 5. The 0-rows are 0, 2, 4, 6, 7.',
    'So, the sum side reads three minterms straight off the census: $m_1 = x\'y\'z$, $m_3 = x\'yz$, $m_5 = xy\'z$. That gives $F = x\'y\'z + x\'yz + xy\'z$.',
    'Now, the product side reads five maxterms: $M_0 = x+y+z$, $M_2 = x+y\'+z$, $M_4 = x\'+y+z$, $M_6 = x\'+y\'+z$, $M_7 = x\'+y\'+z\'$. That gives $F = (x+y+z)(x+y\'+z)(x\'+y+z)(x\'+y\'+z)(x\'+y\'+z\')$.',
    'Check the SOP at row 011. $m_3$ evaluates to $1$ while the other two minterms evaluate to $0$, so the OR outputs $1$ — matching the column\'s fourth entry.',
    'Check the POS at row 010. $M_2$ evaluates to $0 + 0 + 0 = 0$ while every other maxterm is $1$ there, so the AND outputs $0$ — again matching the column.',
    'Hence both spellings — three minterms ORed and five maxterms ANDed — evaluate to the same column $[0, 1, 0, 1, 0, 1, 0, 0]$, exactly as the engine confirmed on all eight rows.',
  ], answer: 'F = Σ(1, 3, 5) = Π(0, 2, 4, 6, 7) — one table, two canonical spellings.' },

  { kind: 'table', caption: 'Both readings of $F$ in one view. A 1-row gives its minterm to the Σ-list. A 0-row gives its maxterm to the Π-list.', head: ['row', 'xyz', 'F', 'Σ-list (minterm)', 'Π-list (maxterm)'], rows: [
    ['0', '000', '0', '—', '$x+y+z$'],
    ['1', '001', '1', "$x'y'z$", '—'],
    ['2', '010', '0', '—', "$x+y'+z$"],
    ['3', '011', '1', "$x'yz$", '—'],
    ['4', '100', '0', '—', "$x'+y+z$"],
    ['5', '101', '1', "$xy'z$", '—'],
    ['6', '110', '0', '—', "$x'+y'+z$"],
    ['7', '111', '0', '—', "$x'+y'+z'$"],
  ] },

  { kind: 'para', text: 'Canonical forms are faithful but expensive. The SOP spelling of $F$ spends nine literals across three AND gates and one OR. Its POS spelling spends fifteen literals across five OR gates and one AND — and that is before counting any input inverters. So why keep them at all? Uniqueness is precisely the point. These are the reference spellings, and every cheaper form is measured against them. The next section develops the conversion machinery that reaches them from any expression, then relaxes them into standard forms whose terms may drop literals. Chapter 3\'s minimization takes such a canonical starting point and shrinks it systematically with grouping maps. And the dictionary built here — row number, then bits, then term — is also the key that unlocks those maps. So the eight-row census above is worth more than its size suggests.' },
]

// ----- part-dld23-b.ts -----
function dld23ExpandSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const label = (x: number, y: number, size: number, fill: string, weight: number, text: string) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 348" role="img" aria-label="Rewrite chain from the standard form G = xy + x'z with 4 literals, through inserting (z + z') and (y + y'), to the canonical sum of products xyz + xyz' + x'yz + x'y'z with 12 literals, then collecting by row to Sigma of 1, 3, 6, 7 with minterms m1 = x'y'z, m3 = x'yz, m6 = xyz', m7 = xyz." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="dld23x-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker>
  </defs>
  ${label(320, 26, 14, ink, 600, 'Standard → canonical: the expansion rewrite chain for G = xy + x\'z')}
  <rect x="200" y="40" width="240" height="52" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>
  ${label(320, 60, 13, ink, 600, 'xy + x\'z')}
  ${label(320, 79, 12, muted, 400, 'standard SOP — 4 literals')}
  <line x1="320" y1="92" x2="320" y2="120" stroke="${muted}" stroke-width="1.4" marker-end="url(#dld23x-arr)"/>
  <text x="334" y="110" font-size="12" fill="${muted}" ${halo}>insert (z + z'), (y + y')</text>
  <rect x="150" y="124" width="340" height="52" rx="6" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.5"/>
  ${label(320, 144, 13, ink, 600, 'xyz + xyz\' + x\'yz + x\'y\'z')}
  ${label(320, 163, 12, muted, 400, 'canonical SOP — 12 literals, 4 minterms')}
  <line x1="320" y1="176" x2="320" y2="204" stroke="${muted}" stroke-width="1.4" marker-end="url(#dld23x-arr)"/>
  <text x="334" y="194" font-size="12" fill="${muted}" ${halo}>collect by row</text>
  <rect x="120" y="208" width="400" height="106" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>
  ${label(320, 232, 14, ink, 600, 'Σ(1, 3, 6, 7)')}
  <text x="140" y="258" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">1</tspan><tspan dy="-3"> = x'y'z</tspan></text>
  <text x="330" y="258" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">6</tspan><tspan dy="-3"> = xyz'</tspan></text>
  <text x="140" y="282" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">3</tspan><tspan dy="-3"> = x'yz</tspan></text>
  <text x="330" y="282" font-size="12" fill="${ink}" ${halo}>m<tspan font-size="9" dy="3">7</tspan><tspan dy="-3"> = xyz</tspan></text>
  ${label(320, 330, 12, muted, 400, 'inserting the missing variable as (v + v\') changes names, not the column')}
</svg>`
}

export const blocks23b: Block[] = [
  { kind: 'heading', text: 'Conversion Laws: Complementing a Function Swaps Its Lists' },

  { kind: 'para', text: "Section 2 dressed the witness function in both canonical costumes. As a sum of minterms: $F = \\Sigma(1,3,5)$, written $x'y'z + x'yz + xy'z$. As a product of maxterms: $F = \\Pi(0,2,4,6,7)$. The engine verified the two forms equal on all eight rows of $xyz$. Now one question begs to be asked. What happens to those row lists when the function itself is complemented? The column view answers before any algebra does. Complementing a function flips every output bit. So the column of $F$, which reads $[0,1,0,1,0,1,0,0]$ over the rows $xyz = 000\\ldots111$, turns into the column $[1,0,1,0,1,0,0,1]$ for $F'$. The ones of $F'$ land exactly on the zero rows of $F$ — rows 0, 2, 4, 6, 7. And the zeros of $F'$ land exactly on the one rows of $F$ — rows 1, 3, 5. Two canonical descriptions of the complement fall straight out of the table. And the engine checks that both readings name one and the same function." },

  { kind: 'equation', latex: "F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)", note: "The complement conversion laws on the witness $F = \\Sigma(1,3,5)$. The Σ reading collects the zero rows of F. The Π reading collects the one rows of F. Both columns read [1,0,1,0,1,0,0,1] over xyz = 000…111, engine-checked." },

  { kind: 'para', text: "Why do the two readings agree? The bridge is the law $m_i = M_i'$, the one the census section verified on all 64 minterm–maxterm pairs. Spot-check the pair at $i = 1$ and watch the mechanism. The minterm $m_1 = x'y'z$ equals 1 exactly on row 001. At $(x,y,z) = (0,0,1)$ all three factors read 1·1·1 = 1. On any other row, at least one factor collapses to 0. The maxterm $M_1 = x + y + z'$ equals 0 exactly on row 001. There it reads 0 + 0 + 0 = 0. Row 000 supplies $z' = 1$, row 010 supplies $y = 1$, and row 100 supplies $x = 1$ — so every other row keeps the sum at 1. Now complement the minterm with De Morgan: $(x'y'z)' = x + y + z'$. It lands exactly on that maxterm. Every index behaves the same way. So complementing a whole sum of minterms turns each one into the maxterm of the same index." },

  { kind: 'derivation', title: "From Σ(1,3,5) to Π(1,3,5) by De Morgan alone", statement: "Complement the canonical SOP $F = x'y'z + x'yz + xy'z$ and watch each minterm flip into the maxterm of its own index. The goal: recover $F' = \\Pi(1,3,5)$ by algebra alone. The truth table waits at the end, only as a check.", steps: [
    { label: 'De Morgan over the three-term sum', formula: "(x'y'z + x'yz + xy'z)' = (x'y'z)' \\cdot (x'yz)' \\cdot (xy'z)'", explanation: "Use the three-variable clause $(A + B + C)' = A' \\cdot B' \\cdot C'$ — Theorem T5, engine-verified in seat 2.2. It breaks the complement of a sum into the product of the complements. Each factor is now the complement of one minterm." },
    { label: 'De Morgan inside each minterm', formula: "(x'y'z)' = x + y + z', \\qquad (x'yz)' = x + y' + z', \\qquad (xy'z)' = x' + y + z'", explanation: "Apply the AND-side clause $(ABC)' = A' + B' + C'$ factor by factor, with the involution $T3$ cancelling the primed letters that were already complements. Each result is an OR term that reads 0 on exactly one row — 001, 011 and 101 in that order. That is precisely the maxterm signature: the three factors are $M_1$, $M_3$, $M_5$." },
    { label: 'Assemble the product of maxterms', formula: "F' = (x + y + z')(x + y' + z')(x' + y + z') = M_1 \\cdot M_3 \\cdot M_5 = \\Pi(1,3,5)", explanation: "Each factor forces its own row to 0. So the product reads 0 exactly on rows 1, 3, 5, and 1 on the other five rows. That is a canonical POS for the complement — built without evaluating a single row of $F$." },
  ], result: "$F' = M_1 M_3 M_5 = \\Pi(1,3,5)$. It is the same function the column reading reports as $\\Sigma(0,2,4,6,7)$. One complement, two canonical costumes, both engine-checked." },

  { kind: 'para', text: "So here are the conversion laws, stated once and for all. A function's one-list and its zero-list are complements of each other inside the row set $\\{0, 1, \\ldots, 2^n - 1\\}$, and complementing the function exchanges the two lists. In the four-entry form the engine verified for our witness: $F = \\Sigma(1,3,5) = \\Pi(0,2,4,6,7)$, and $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$. The eight rows split cleanly into the pair of lists $\\{1,3,5\\}$ and $\\{0,2,4,6,7\\}$ — five rows against three, and $3 + 5 = 8$ is the honest arithmetic of $2^3$. The same bookkeeping ran in seat 2.2 for the smaller witness $F_1 = x'yz' + x'y'z$, whose ones sit at rows 1 and 2. The law predicts $F_1' = \\Pi(1,2) = (x + y + z')(x + y' + z)$. And that is exactly the factorization $(x + y' + z)(x + y + z')$ the engine confirmed equals $1 - F_1$ on all eight rows. No new machinery was needed — only the lists moved." },

  { kind: 'callout', tone: 'theorem', title: 'The conversion laws, boxed', text: "Take any $n$-variable function with one-list $A$ (the rows where $F = 1$). Then $F = \\Sigma(A) = \\Pi(\\text{rows missing from } A)$, and $F' = \\Sigma(\\text{rows missing from } A) = \\Pi(A)$. On the witness: $F = \\Sigma(1,3,5) = \\Pi(0,2,4,6,7)$ and $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — all four readings engine-verified. The lists of $F$ and $F'$ are row-complements, exactly as the functions are column-complements." },

  { kind: 'para', text: "The engine's double reading deserves one walked example. The two forms of $F'$ must agree row by row, or the conversion law cannot be trusted. Evaluate the Π form $M_1 M_3 M_5$ at row 000. $M_1 = 0 + 0 + 1 = 1$. $M_3 = 0 + 1 + 1 = 1$. $M_5 = 1 + 0 + 1 = 1$. So the product is 1 — matching $F'$ at row 000, whose bit reads 1 in the complement column. Row 010 gives the same verdict, $1 \\cdot 1 \\cdot 1 = 1$, and so does row 110. Row 011 is the kill shot for any rival form. There $M_3 = x + y' + z' = 0 + 0 + 0 = 0$, so the whole product collapses to 0 — exactly as the Σ reading demands. Row 3 is a one-row of $F$, so it must be a zero-row of $F'$. A single row where the two forms disagreed would veto the conversion law outright. Every row agreeing is the perfect-induction stamp the engine applied." },

  { kind: 'para', text: "These laws are the workhorses of every exercise that hands you one canonical form and asks for another. Give them a moment of respect before the standard forms arrive. A prompt that hands you $F = \\Sigma(\\ldots)$ and demands a product of maxterms? It is only asking for the missing rows. A prompt that demands the complement in the other dress? It is asking for the same list, worn by the other function. Chapter 3 will add the map method, which minimizes a function before you ever fix a form. But the map itself is drawn from a canonical reading. So a reader who can move between Σ and Π without hesitation has already done the chapter's bookkeeping in advance. The GATE paper's Digital Logic section asks this conversion as a routine one-marker. The two boxed laws reduce it to list arithmetic every time." },

  { kind: 'heading', text: 'Standard Forms: When a Term Drops a Variable' },

  { kind: 'para', text: "Canonical forms are uniform, and uniformity is expensive. Every product term of a three-variable canonical SOP carries three literals, and a four-variable table would demand four. Real expressions rarely pay that price. Consider $G = xy + x'z$ — the very expression seat 2.2's consensus theorem arrived at when it trimmed $xy + x'z + yz$ down. Neither term carries all three variables. $xy$ drops $z$. $x'z$ drops $y$. That is the signature of a *standard* form (also called a reduced form): a sum of products in which no product term need include every variable — or dually, a product of sums in which no sum term need include every variable. The function is perfectly well defined without the padding. The engine pins its column at $[0,1,0,1,0,0,1,1]$ over $xyz = 000\\ldots111$. But the terms no longer announce their rows by name. And that is exactly why a vocabulary for restoring the padding exists." },

  { kind: 'terms', items: [
    { term: 'Standard (reduced) form', def: "A Boolean expression whose product terms (or sum terms) need not carry every variable. G = xy + x'z is standard: xy drops z, and x'z drops y." },
    { term: 'Expansion law', def: "Multiply each short term by (v + v') for its missing variable v. Since v + v' = 1 by P5(a), and x·1 = x, the column never changes — and every term grows into a full minterm." },
    { term: 'Dual vs complement', def: "The dual swaps · with + and leaves every variable alone. The complement swaps the operators AND primes every variable. For G = xy + x'z the dual (x+y)(x'+z) fails as a POS, while the complement G' = (x'+y')(x+z') is engine-verified on all 8 rows." },
  ] },

  { kind: 'para', text: "Restoring the canonical dress is one multiplication away. A product term missing a variable $v$ can be multiplied by $(v + v')$. Why is that allowed? Because $v + v' = 1$ — the complement law P5(a) from chapter 1 — and multiplying by 1 changes nothing, by the identity law. The term $xy$ is missing $z$, so it grows into $xy(z + z') = xyz + xyz'$. The term $x'z$ is missing $y$, so it grows into $x'z(y + y') = x'yz + x'y'z$. Spread both, and the standard form becomes four full products of three literals each:" },

  { kind: 'equation', latex: "G = xy + x'z = xy(z + z') + x'z(y + y') = xyz + xyz' + x'yz + x'y'z = \\Sigma(1,3,6,7)", note: "The expansion law at work on the standard form. Each insertion costs nothing. The engine column [0,1,0,1,0,0,1,1] pins the ones at rows 1, 3, 6, 7." },

  { kind: 'para', text: "Each expanded product now carries every variable exactly once. So each one is a minterm, and it announces its row by name. $xyz$ is $m_7$. $xyz'$ is $m_6$. $x'yz$ is $m_3$. And $x'y'z$ is $m_1$. Collecting the rows and sorting them ascending gives the canonical reading $G = \\Sigma(1,3,6,7)$. (The pin table lists the raw collection order as $\\Sigma(7,6,3,1)$ before the sort — the same set either way.) Nothing was simplified and nothing was lost. The column the engine computes for the expanded form is the same $[0,1,0,1,0,0,1,1]$ it computes for the standard form. The rewrite chain below is the whole procedure. Memorize it as a little dance: insert, spread, collect." },

  { kind: 'figure', caption: "The expansion rewrite chain. The standard form xy + x'z (4 literals) gains its missing variables as (z + z') and (y + y'). It spreads into the canonical SOP xyz + xyz' + x'yz + x'y'z (12 literals). Then it collects by row into Σ(1,3,6,7), with its four minterms named.", svg: dld23ExpandSvg() },

  { kind: 'para', text: "The same insert-and-collect discipline runs in the POS direction too — provided the lists are read honestly. The engine column of $G$ has zeros at rows 0, 2, 4, 5, so the canonical POS is $G = \\Pi(0,2,4,5)$. Name each maxterm by the mirror rule: a literal is unprimed where its row bit is 0, and primed where the bit is 1. That gives $M_0 = x + y + z$, $M_2 = x + y' + z$, $M_4 = x' + y + z$, $M_5 = x' + y + z'$, and indeed $G = (x + y + z)(x + y' + z)(x' + y + z)(x' + y + z')$. Notice: these four factors each carry all three variables. This is the canonical POS. A *standard* POS for $G$ would be shorter, and ch.3's map method is the tool that finds it. What matters here: the zero rows decide what multiplies — not the dual instinct." },

  { kind: 'callout', tone: 'warn', title: 'The honest note: the dual of G is not a POS of G', text: "It is tempting to dualize $G = xy + x'z$ into $(x + y)(x' + z)$ and call it G's product of sums. The engine refuses — and here are the receipts. At row $(x,y,z) = (0,0,1)$ the true $G$ reads $0 \\cdot 0 + 1 \\cdot 1 = 1$. The dual candidate reads $(0 + 0)(1 + 1) = 0 \\cdot 1 = 0$. The two disagree. Why? Duality swaps operators but leaves the variables untouched; the complement also primes every variable. The engine-verified complement is $G' = (x' + y')(x + z')$ — De Morgan on the whole expression, since $(xy + x'z)' = (xy)'(x'z)' = (x' + y')(x + z')$, equal to $1 - G$ on all 8 rows. And the honest POS for $G$ itself is read from the zero rows 0, 2, 4, 5 as $\\Pi(0,2,4,5)$." },

  { kind: 'para', text: "The failed candidate repays a second look, because the trap is structural. The dual $(x + y)(x' + z)$ is a perfectly good product of sums. It is the POS face of G's *dual function* — and seat 2.2's duality principle promised exactly such mirrors. But the dual of a function is almost never the complement of the function. Dualizing keeps $x$, $y$, $z$ standing. The complement flips them all. On the witness row $(0,0,1)$ the two notions split — 0 for the dual against 1 for $G$. One disagreement is enough to disqualify the identity forever, by the same perfect-induction discipline that settled every theorem in seat 2.1. So: need a POS of a function? Read its zero rows. Need the complement? Apply De Morgan to the whole expression. Two different jobs, two different constructions." },

  { kind: 'para', text: "Curiosity can settle exactly what function the dual $(x + y)(x' + z)$ does name, and the POS-side expansion law does it in one move. Where a deficient product gains $(v + v') = 1$, a deficient sum gains $v \\cdot v' = 0$, since $A + 0 = A$. The term $(x + y)$ is missing $z$: $(x + y) = (x + y + z \\cdot z') = (x + y + z)(x + y + z')$. The term $(x' + z)$ is missing $y$, and it splits the same way: $(x' + z + y \\cdot y') = (x' + y + z)(x' + y' + z)$. Four maxterms result — $M_0, M_1, M_4, M_6$ — so the dual is canonically $\\Pi(0,1,4,6)$, while $G$ itself is $\\Pi(0,2,4,5)$. The lists differ at rows 1, 2, 5, 6. And row 001 is precisely the engine's witness where the dual reads 0 against G's 1. One honest expansion, and the impostor is not merely rejected. It is identified, named, and filed away as a different function entirely." },

  { kind: 'para', text: "Now price the two dresses, because the ledger explains why both vocabularies survive side by side. The standard form $xy + x'z$ carries 4 literals in 3 gate terms — two AND gates and one OR gate, with the inverter for $x'$ understood. The canonical form $\\Sigma(1,3,6,7)$ carries 12 literals — four minterms of three literals each — in 4 AND gates plus 1 OR gate. That is the engine's pinned census. Three times the literals, five gates instead of three: that is the cost of making every term carry every variable. So why keep both? Canonical forms are the truth table's native tongue — one minterm per one-row, one maxterm per zero-row, no thought required. Standard forms exist because every real circuit is built to be paid for. Chapter 3's minimization maps will take a canonical or standard starting point and drive the literal count back down. Seat 2.4 will re-price this same circuit once more, when the gates are all NANDs." },

  { kind: 'example', title: 'Illustration 3. Expand G = xy + x\'z to canonical form and price both versions.', steps: [
    "Take the standard form $G = xy + x'z$. Spot the short terms: $xy$ carries no $z$, and $x'z$ carries no $y$.",
    "So, insert each missing variable as a sum with its complement: $G = xy(z + z') + x'z(y + y')$. This is a no-op by P5(a), since $z + z' = 1$ and $y + y' = 1$.",
    "Now, spread the products: $xy(z + z') = xyz + xyz'$ and $x'z(y + y') = x'yz + x'y'z$. Four product terms, three literals each — 12 literals in all.",
    "Now, name each product by the one row where it equals 1: $xyz = m_7$, $xyz' = m_6$, $x'yz = m_3$, $x'y'z = m_1$.",
    "Check a few rows against the engine column $[0,1,0,1,0,0,1,1]$. Row 001 gives $0 \\cdot 0 + 1 \\cdot 1 = 1$. Row 101 gives $1 \\cdot 0 + 0 \\cdot 1 = 0$. Row 110 gives $1 \\cdot 1 + 0 \\cdot 0 = 1$. Ones exactly at rows 1, 3, 6, 7.",
    "Hence $G = \\Sigma(1,3,6,7)$ in canonical dress, and the price of uniformity is pinned. The standard form carries 4 literals in 3 gate terms (2 AND + 1 OR). The canonical form carries 12 literals in 4 AND gates + 1 OR gate. Three times the literals, for the identical column.",
  ], answer: "$G = \\Sigma(1,3,6,7)$; standard form 4 literals vs canonical form 12 literals (pinned), 3 gate terms vs 4 AND + 1 OR." },

  { kind: 'callout', tone: 'insight', title: 'Canonical is the interface, standard is the economy', text: "Keep both vocabularies — each for its own job. The canonical Σ/Π forms are the *interface*. They convert to each other by list arithmetic. They feed the Karnaugh maps of ch.3. They make two-level circuits uniform. The standard forms are the *economy*. They are what simplification leaves behind. And the scoreboard is the literal count — 4 against 12 on today's witness." },
]

// ----- part-dld23-c.ts -----
// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-20, seat 2.3, part c)
// ---------------------------------------------------------------------------

function dld23TwoLevelSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"/>`
  const box = (x: number, y: number, w: number, h: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${stroke}" fill-opacity="0.12" stroke="${stroke}" stroke-width="1.5"/>` +
    txt(x + w / 2, y + h / 2 + 4, label, ink, '600')
  const p: string[] = []
  // level bands (translucent, behind everything)
  p.push(`<rect x="195" y="55" width="110" height="190" rx="10" fill="${accent}" fill-opacity="0.08"/>`)
  p.push(`<rect x="350" y="110" width="100" height="85" rx="10" fill="${accent2}" fill-opacity="0.08"/>`)
  // input rails
  p.push(txt(46, 86, 'x', ink, '600', 'end'))
  p.push(txt(46, 116, 'y', ink, '600', 'end'))
  p.push(txt(46, 221, 'z', ink, '600', 'end'))
  // x wire to AND1 + junction drop to the inverter
  p.push(wire(56, 82, 210, 82))
  p.push(`<circle cx="140" cy="82" r="3" fill="${ink}"/>`)
  p.push(wire(140, 82, 140, 197))
  // y wire to AND1
  p.push(wire(56, 112, 210, 112))
  // inverter (level 0 — outside the AND-plane band)
  p.push(box(152, 182, 40, 30, 'NOT', muted))
  p.push(wire(140, 197, 152, 197))
  p.push(txt(196, 210, "x'", muted, '600', 'start'))
  // x' and z wires into AND2
  p.push(wire(192, 197, 200, 197))
  p.push(wire(200, 197, 200, 187))
  p.push(wire(200, 187, 210, 187))
  p.push(wire(56, 217, 210, 217))
  // the gates
  p.push(box(210, 67, 80, 60, 'AND', accent))
  p.push(box(210, 172, 80, 60, 'AND', accent))
  p.push(box(360, 122, 80, 60, 'OR', accent2))
  // AND outputs into the OR
  p.push(wire(290, 97, 330, 97))
  p.push(wire(330, 97, 330, 137))
  p.push(wire(330, 137, 360, 137))
  p.push(wire(290, 202, 330, 202))
  p.push(wire(330, 202, 330, 167))
  p.push(wire(330, 167, 360, 167))
  // output
  p.push(wire(440, 152, 492, 152))
  p.push(txt(500, 156, "G = xy + x'z", ink, '600', 'start', 13))
  // level labels
  p.push(txt(250, 262, 'level 1 — the product plane', accent, '600'))
  p.push(txt(400, 214, 'level 2 — the sum', accent2, '600'))
  p.push(txt(320, 292, "the inverter conditions x before level 1 — counted separately, or absorbed into a NAND network (seat 2.4)", muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 304" role="img" aria-label="Two-level circuit shape of the sum-of-products G = xy + x'z: an inverter produces x prime, two AND gates form the products xy and x prime z at level one, and one OR gate sums them at level two; the AND plane and the OR sum are tinted as the two levels." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld23SigmaPiSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const arrow = `marker-end="url(#dld23sp)"` 
  const p: string[] = []
  p.push(`<defs><marker id="dld23sp" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker></defs>`)
  p.push(txt(320, 24, 'The Σ ↔ Π conversion flow on F = Σ(1, 3, 5)', ink, '600', 'middle', 14))
  // the truth column (left)
  p.push(`<rect x="62" y="44" width="112" height="196" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`)
  p.push(txt(96, 62, 'row', muted, '600'))
  p.push(txt(128, 62, 'xyz', muted, '600'))
  p.push(txt(158, 62, 'F', muted, '600'))
  const rows = [
    ['0', '000', '0'], ['1', '001', '1'], ['2', '010', '0'], ['3', '011', '1'],
    ['4', '100', '0'], ['5', '101', '1'], ['6', '110', '0'], ['7', '111', '0'],
  ]
  rows.forEach((r, i) => {
    const y = 82 + i * 19
    if (r[2] === '1') p.push(`<rect x="64" y="${y - 13}" width="108" height="17" fill="${success}" fill-opacity="0.14"/>`)
    p.push(txt(96, y, r[0], muted))
    p.push(txt(128, y, r[1], ink))
    p.push(txt(158, y, r[2], r[2] === '1' ? success : muted, r[2] === '1' ? '600' : 'normal'))
  })
  // Sigma box (ones of F)
  p.push(`<rect x="230" y="52" width="180" height="58" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.4"/>`)
  p.push(txt(320, 74, 'Σ(1, 3, 5)', ink, '600', 'middle', 13))
  p.push(txt(320, 96, "ones of F → m<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\"> m</tspan><tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\"> m</tspan><tspan font-size=\"9\" dy=\"3\">5</tspan>", muted, 'normal', 'middle', 11))
  // Pi box (zeros of F)
  p.push(`<rect x="230" y="130" width="180" height="58" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"/>`)
  p.push(txt(320, 152, 'Π(0, 2, 4, 6, 7)', ink, '600', 'middle', 13))
  p.push(txt(320, 174, "zeros of F → M<tspan font-size=\"9\" dy=\"3\">0</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">4</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">6</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">7</tspan>", muted, 'normal', 'middle', 11))
  // arrows from the column to the two boxes
  p.push(`<line x1="174" y1="90" x2="228" y2="80" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="174" y1="168" x2="228" y2="160" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  // the m_i = M_i' bridge between the two boxes (label sits left of the arrows,
  // clear of both the truth column at x<=174 and the complement box at x>=462)
  p.push(`<line x1="320" y1="110" x2="320" y2="128" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="332" y1="128" x2="332" y2="110" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(txt(306, 122, "m<tspan font-size=\"9\" dy=\"3\">i</tspan><tspan dy=\"-3\"> = M</tspan><tspan font-size=\"9\" dy=\"3\">i</tspan><tspan dy=\"-3\">' — 64 checks</tspan>", muted, 'normal', 'end', 11))
  // the complement box (right)
  p.push(`<rect x="462" y="80" width="166" height="82" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.4"/>`)
  p.push(txt(545, 102, "F' = Σ(0, 2, 4, 6, 7)", ink, '600', 'middle', 12))
  p.push(txt(545, 124, "= Π(1, 3, 5)", ink, '600', 'middle', 12))
  p.push(txt(545, 148, 'the lists trade places', muted, 'normal', 'middle', 11))
  p.push(`<line x1="410" y1="74" x2="456" y2="106" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="410" y1="168" x2="456" y2="138" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(txt(395, 122, 'ones → Π of F′', muted, 'normal', 'middle', 10))
  p.push(txt(400, 202, 'zeros → Σ of F′', muted, 'normal', 'middle', 10))
  // bottom note
  p.push(txt(320, 296, 'one column, two lists, four canonical readings — the lists partition rows 0…7 between them', muted, 'normal', 'middle', 11))
  p.push(txt(320, 276, '3 + 5 = 8 = 2³ rows: the two lists are complements exactly as the columns are', muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 306" role="img" aria-label="Conversion flow between canonical forms for F = Sigma of 1, 3, 5: the truth column's one rows feed the Sigma box listing minterms m1, m3, m5, the zero rows feed the Pi box listing maxterms M0, M2, M4, M6, M7, a double arrow between the boxes marks the bridge m i equals M i prime on all 64 checks, and a complement box shows F prime equals Sigma of 0, 2, 4, 6, 7 equals Pi of 1, 3, 5 with the lists swapped." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld23CostSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(txt(320, 24, 'The cost census: standard 4 literals vs canonical 12', ink, '600', 'middle', 14))
  // left panel — the standard form
  p.push(`<rect x="30" y="42" width="260" height="204" rx="10" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.2"/>`)
  p.push(txt(160, 62, "standard: xy + x'z", ink, '600', 'middle', 13))
  const chip = (x: number, y: number, lit: string) =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="6" fill="${accent2}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1"/>` +
    txt(x + 18, y + 16, lit, ink, '600')
  chip(70, 74, 'x'); chip(114, 74, 'y'); chip(158, 74, "x'"); chip(202, 74, 'z')
  p.push(txt(160, 122, 'AND · AND · OR — 3 gate terms', muted, 'normal', 'middle', 11))
  p.push(txt(160, 146, '4 literals', ink, '600', 'middle', 13))
  p.push(txt(160, 168, 'gate inputs: 6 (+1 inverter)', muted, 'normal', 'middle', 11))
  p.push(txt(160, 192, 'terms may drop variables', muted, 'normal', 'middle', 11))
  p.push(txt(160, 222, 'column [0,1,0,1,0,0,1,1]', muted, 'normal', 'middle', 11))
  // right panel — the canonical form
  p.push(`<rect x="350" y="42" width="260" height="204" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"/>`)
  p.push(txt(480, 62, 'canonical: Σ(1, 3, 6, 7)', ink, '600', 'middle', 13))
  const minRows: Array<[string, string[]]> = [
    ['1', ["x'", "y'", 'z']], ['3', ["x'", 'y', 'z']], ['6', ['x', 'y', "z'"]], ['7', ['x', 'y', 'z']],
  ]
  minRows.forEach((mr, i) => {
    const y = 76 + i * 30
    p.push(`<text x="366" y="${y + 16}" text-anchor="start" font-size="11" font-weight="600" fill="${muted}" ${halo}>m<tspan font-size="8" dy="3">${mr[0]}</tspan></text>`)
    mr[1].forEach((lit, j) => {
      const x = 392 + j * 48
      p.push(`<rect x="${x}" y="${y}" width="40" height="24" rx="6" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1"/>`)
      p.push(txt(x + 20, y + 16, lit, ink, '600'))
    })
  })
  p.push(txt(480, 206, '4 AND + 1 OR', muted, 'normal', 'middle', 11))
  p.push(txt(480, 228, '12 literals · 16 gate inputs (+3 shared inverters)', muted, 'normal', 'middle', 11))
  // the expansion arrow between the panels
  p.push(`<defs><marker id="dld23ca" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker></defs>`)
  p.push(`<line x1="292" y1="144" x2="348" y2="144" stroke="${muted}" stroke-width="1.4" marker-end="url(#dld23ca)"/>`)
  p.push(txt(320, 130, 'expand', muted, '600', 'middle', 11))
  p.push(txt(320, 164, "(z+z'), (y+y')", muted, 'normal', 'middle', 10))
  // bottom strip
  p.push(txt(320, 274, 'uniformity costs 3× the literals for the identical column — ch.3 map method drives the count back down', muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 286" role="img" aria-label="Cost census comparing the standard form xy + x prime z, drawn as four literal chips x, y, x prime, z over three gate terms with 4 literals and 6 gate inputs, against the canonical Sigma of 1, 3, 6, 7 drawn as four minterm rows of three literal chips each, twelve literals in 4 AND gates plus one OR with 16 gate inputs; an arrow labeled expand with the insertions z plus z prime and y plus y prime runs from the standard panel to the canonical panel." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.3 · Canonical and Standard Forms — part c (final third)
// ---------------------------------------------------------------------------

export const blocks23c: Block[] = [
  { kind: 'heading', text: 'Two-Level Implementation: The Shape of a Sum of Products' },

  { kind: 'para', text: "The last section priced the two vocabularies in literals. This one asks what the prices buy in wire. A sum of products is not merely a notation — it is a **circuit shape** (a picture of gates and wires). Every product term is one AND gate. The term $xy$ is a gate that reads the wires $x$ and $y$. The term $x'z$ is a gate that reads $x'$ and $z$. The sum that joins the terms is one OR gate, collecting every AND's output. So an SOP expression maps onto a network in which every signal path from an input to the output passes through **at most two gates**. First an AND (or its inverted-input helper). Then the final OR. That is the **two-level** structure. Chapter 1 sketched it when it first split combinational circuits from their stored counterparts. This chapter has been quietly preparing it ever since." },

  { kind: 'para', text: "Walk the standard witness $G = xy + x'z$ through the mapping. Level one is the product plane: two AND gates. One computes $xy$. The other computes $x'z$. Level two is the sum: a single OR gate, reading both AND outputs and delivering $G$. One honest asterisk rides along. The literal $x'$ is not a primary input — it is a conditioned one, produced by an inverter ahead of the AND plane. Convention counts that inverter as *level zero*, a conditioning stage. Every SOP network needs it at most once per variable, and chapter 3 will often absorb it entirely. The figure below draws the whole arrangement. Look for the inverter sitting outside the two tinted levels." },

  { kind: 'figure', caption: "The two-level shape of G = xy + x'z. An inverter conditions x to x' (level zero). Two AND gates form the products xy and x'z (level one — the product plane). One OR gate sums them (level two). Every input-to-output path crosses at most two gates.", svg: dld23TwoLevelSvg() },

  { kind: 'para', text: "The product of sums wears the mirrored shape. A POS expression is an OR-plane feeding an AND-plane. Each sum term is one OR gate, and the product that joins them is a final AND. For the witness $F = \\Pi(0,2,4,6,7)$ that means five OR gates — one per maxterm — whose outputs meet in a single AND. Duality, met in seat 2.2 as an algebraic craft, here shows up as a layout symmetry. Swap the planes. Swap the shapes. Keep the column. The canonical forms are the *uniform* members of each family. In a canonical SOP every AND gate reads exactly $n$ inputs, one per variable, so the whole plane looks like a regular grid rather than a tailored cluster. Uniformity is exactly what makes canonical forms the reference spelling. A Karnaugh map of chapter 3 is, in effect, this regular AND-plane drawn as a table, waiting to be simplified." },

  { kind: 'callout', tone: 'insight', title: 'Two forms, two shapes — and a NAND shadow', text: "An SOP is an AND-plane into an OR. A POS is an OR-plane into an AND. Chapter 4's combinational blocks — the adders, decoders and multiplexers — are two-level networks at heart. So the shape you are looking at is the shape of designed hardware. And there is a shadow worth naming now. By De Morgan, an AND-plane feeding an OR is equivalent to a plane of NANDs feeding one NAND. That is why seat 2.4's universality story will feel like the same picture, redrawn in a single gate type." },

  { kind: 'para', text: "Level counting matters because levels cost time. A signal crossing two gates collects two gate delays. A network that wanders through six gates is roughly three times slower at the same technology — however clever its algebra. Two-level form is the fastest shape a sum-of-products can take. And the price of staying two-level is precisely the literal count. You could fold the expression into fewer gates by sharing sub-expressions — that is multi-level logic — but it buys area at the cost of depth. This unit stays two-level and prices honestly in literals. The multi-level trade-offs belong to later chapters, where timing becomes a first-class citizen rather than a promissory note." },

  { kind: 'heading', text: 'The Cost Census: Pricing a Form Before You Buy It' },

  { kind: 'para', text: "The pricing begun after the expansion law deserves its own ledger, because two different currencies are in circulation. **Literals** count the appearances of variables. Each literal is an input pin on a gate — a wire into the plane. **Gate terms** count the gates themselves. Each product term is an AND, and the sum adds one OR. The standard form $xy + x'z$ carries 4 literals in 3 gate terms — two ANDs and one OR, with the inverter for $x'$ understood. Its canonical expansion $\\Sigma(1,3,6,7)$ carries 12 literals — four minterms of three literals each — in 4 AND gates plus 1 OR. The engine pinned this census. The table below lays the two receipts side by side and adds the third currency: raw gate inputs." },

  { kind: 'table', caption: "The cost census for G in both dresses — literals, gate terms and gate inputs. The AND/OR pin counts are one-step sums of the pinned gate counts, with input inverters listed separately (one counting scheme, stated honestly).", head: ['form of G', 'literals', 'gate terms', 'gate inputs (AND/OR pins)', 'inverters'], rows: [
    ["standard — xy + x'z", '4', '2 AND + 1 OR', '2 + 2 + 2 = 6', '1 (for x\')'],
    ['canonical — Σ(1, 3, 6, 7)', '12', '4 AND + 1 OR', '4·3 + 4 = 16', '3 shared (x\', y\', z\')'],
  ] },

  { kind: 'para', text: "Read the gate-input column the way an engineer would. The standard form presents 6 pins to the AND/OR gates — two per two-input AND, two to the two-term OR — plus one inverter. The canonical form presents 16. Four three-input ANDs draw twelve pins. The four-term OR draws four more. And up to three shared inverters manufacture $x'$, $y'$ and $z'$. Every extra pin is a physical connection on a real die. That is why datasheets and textbooks alike count literals as the honest unit cost of a form. The same census prices the lesson's other witness $F = \\Sigma(1,3,5)$. Its SOP dress spends 9 literals in 3 AND + 1 OR. Its POS dress $\\Pi(0,2,4,6,7)$ spends 15 literals in 5 OR + 1 AND. Five maxterms against three minterms — the arithmetic of a column with more zeros than ones. And that is the reason a designer flips to whichever list is shorter." },

  { kind: 'para', text: "The general law behind the census scales with the variables. A canonical SOP of an $n$-variable function spends exactly $n$ literals per one-row. Three-variable minterms cost 3 apiece. Four-variable minterms cost 4. A function with $k$ one-rows bills $k \\cdot n$ literals before the OR. The standard form exists precisely because that bill is negotiable. $xy + x'z$ keeps 4 literals where its canonical dress would bill 12 — a 3-for-1 discount, bought by letting terms drop variables. Chapter 3's map method is the systematic negotiation. It starts from the canonical reading, because maps are drawn from Σ-lists. Then it drives the literal count toward the standard form's economy — or below it, when adjacent minterms merge. The census here is the price tag before the haggling begins." },

  { kind: 'example', title: 'Illustration 4. Price both dresses of G in all three currencies.', steps: [
    "Take the standard form $G = xy + x'z$. Literals first: $x$, $y$, $x'$, $z$ — four appearances, so 4 literals.",
    "So, count the gate terms. One AND for $xy$, one AND for $x'z$, one OR to sum them — 3 gate terms, plus the understood inverter for $x'$.",
    "Now, sum the gate inputs. The ANDs draw 2 pins each and the OR draws 2, so $2 + 2 + 2 = 6$ gate inputs, plus 1 inverter pin.",
    "Now, take the canonical dress $\\Sigma(1,3,6,7) = x'y'z + x'yz + xyz' + xyz$: four minterms of three literals each bill 12 literals.",
    "Check the gates. Four ANDs (one per minterm) plus the final four-input OR — 4 AND + 1 OR, drawing $4 \\cdot 3 + 4 = 16$ gate inputs, with up to three shared inverters for $x'$, $y'$ and $z'$.",
    "Hence the receipt: 4 literals / 6 pins against 12 literals / 16 pins, both delivering the identical column $[0,1,0,1,0,0,1,1]$ — uniformity triples the price, and chapter 3 exists to haggle.",
  ], answer: "Standard: 4 literals, 2 AND + 1 OR, 6 gate inputs (+1 inverter). Canonical: 12 literals, 4 AND + 1 OR, 16 gate inputs (+3 shared inverters)." },

  { kind: 'callout', tone: 'exam', title: 'GATE drill: literal counts and level identification', text: "The examination favorites from this section are one-markers. Count the literals in a given form — watch the repeats, $x$ appearing twice counts twice. State the number of gates in the two-level realization. Or identify the levels a given network crosses. Remember the two honest footnotes. Input inverters are usually counted separately (or absorbed). And a two-level count assumes no term shares sub-expressions. When the options include both a literal count and a gate count, read the question twice. The two currencies are deliberately mixed in the distractors." },

  { kind: 'para', text: "With the shape priced and the receipts filed, the lesson's arc is complete. A column of bits became minterms and maxterms. The minterms became a canonical sum. The sum relaxed into a standard form. The form mapped onto a two-level shape. And the shape acquired a price. The quiz and exercises below drill every link of that chain. Then the unit review will run one function through the whole machinery, end to end. You are ready." },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Use the census convention of this lesson (x the most significant bit). The minterm $m_5$ of the three variables $x$, $y$, $z$ is:',
      options: [
        "$x'yz$ — prime the bits that read 1",
        "$x' + y + z'$ — the term that is 0 on row 101",
        "$xy'z$ — leave unprimed the bits that read 1",
        "$x'y'z$ — the minterm of row 001",
        "$xy'z'$ — leave unprimed the bits that read 0",
      ],
      answer: 2,
      explain: "Row 5 is 101, so $x = 1$, $y = 0$, $z = 1$. The minterm rule keeps the 1-bits unprimed: $m_5 = xy'z$. Option 0 primes the wrong bits — that is the maxterm's rule. (And $x'yz$ is in fact $m_3$, the row 011 term.) Option 1 belongs to the mirrored family: it is $M_5$, the maxterm that is 0 on row 101 — an OR rather than an AND. Option 3 names $m_1$, the row 001 minterm. Option 4 unprimes the 0-bits in an AND. That gives $xy'z'$, which is $m_4$ — awake on the wrong row.",
    },
    {
      q: "A three-variable function's column over rows 000…111 reads $[0, 1, 0, 1, 0, 1, 0, 0]$. What is its canonical product of sums?",
      options: [
        '$\\Sigma(1, 3, 5)$',
        '$\\Pi(1, 3, 5)$',
        '$\\Sigma(0, 2, 4, 6, 7)$',
        '$\\Pi(0, 2, 4, 6)$',
        '$\\Pi(0, 2, 4, 6, 7)$',
      ],
      answer: 4,
      explain: "A canonical Π lists the zero rows. The zeros of this column sit at rows 0, 2, 4, 6, 7 — five maxterms, so $\\Pi(0,2,4,6,7)$, engine-verified against the column. Option 0 is the same function's Σ spelling (the one-rows 1, 3, 5). It is a true description — but a sum of minterms, not a product of maxterms. Option 1 is the complement's Π: $F' = \\Pi(1,3,5)$. Option 2 is the complement's Σ. Option 3 forgets the zero at row 7. That product would read 0 on only four rows, and it would flip the function's value at 111.",
    },
    {
      q: 'Use the conversion laws. For $F = \\Sigma(1, 3, 5)$, the complement $F\'$ equals:',
      options: [
        '$\\Sigma(0, 2, 4, 6, 7)$',
        '$\\Pi(0, 2, 4, 6, 7)$',
        '$\\Sigma(1, 3, 5)$',
        '$\\Pi(0, 1, 2, 3, 4)$',
        '$\\Sigma(0, 2, 4, 6)$',
      ],
      answer: 0,
      explain: "Complementing flips every bit. So the ones of $F'$ land on the zeros of $F$ — rows 0, 2, 4, 6, 7. That gives $F' = \\Sigma(0,2,4,6,7)$, and the same law reads it dually as $\\Pi(1,3,5)$; both engine-verified. Option 1 is $F$ itself in POS dress, not the complement. Option 2 is $F$ itself. Option 3 lists five consecutive rows as its zero set — a perfectly good function, but not this complement, whose zeros sit exactly at 1, 3 and 5. Option 4 drops row 7, leaving a function that differs from $F'$ at 111.",
    },
    {
      q: "Expand the standard form $xy + x'z$ into a canonical sum of products. What do you get?",
      options: [
        '$\\Sigma(1, 3, 5)$',
        '$\\Sigma(1, 3, 6, 7)$',
        '$\\Pi(1, 3, 6, 7)$',
        '$\\Sigma(1, 2, 6, 7)$',
        '$\\Sigma(3, 6, 7)$',
      ],
      answer: 1,
      explain: "Insert the missing variables. $xy(z + z') = xyz + xyz'$ covers rows 7 and 6. And $x'z(y + y') = x'yz + x'y'z$ covers rows 3 and 1. Collect them into $\\Sigma(1,3,6,7)$, whose column $[0,1,0,1,0,0,1,1]$ the engine confirmed identical to the standard form. Option 0 is the other witness's list. Option 2 is a product of maxterms over those same indexes — a different function (it reads 0 exactly on rows 1, 3, 6, 7). Option 3 invents a row-2 minterm that neither term covers. Option 4 loses the $x'y'z$ term, and with it row 1.",
    },
    {
      q: 'Read this lesson\'s cost census. The standard form $xy + x\'z$ and its canonical expansion $\\Sigma(1, 3, 6, 7)$ price at:',
      options: [
        '9 vs 15 literals — the two dresses of the witness F',
        '4 vs 8 literals',
        '6 vs 12 literals',
        '4 vs 12 literals',
        '12 vs 4 literals — canonical is the cheaper dress',
      ],
      answer: 3,
      explain: "The standard form carries 4 literals ($x$, $y$, $x'$, $z$) in 3 gate terms. The canonical form carries 12 — four minterms at three literals each — in 4 AND + 1 OR. That is the pinned census. Option 0 quotes the other witness $F$: 9 literals in its SOP dress against 15 in its POS dress. Option 1 underprices the canonical dress — no whole number of three-literal minterms bills 8. Option 2 gets the canonical 12 right but overprices the standard form at 6. Option 4 reverses the census: uniformity is the expensive dress, not the cheap one.",
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Build $m_2$ and $M_2$ from the census rules (x the most significant bit). Then verify $m_2 = M_2\'$ at rows 010, 000 and 111.',
          solution: [
            'Take row 2 and write it in binary: $2 = 010$, so $x = 0$, $y = 1$, $z = 0$.',
            "So, build the minterm by priming the 0-bits: $m_2 = x'yz'$. It is the AND term that is 1 exactly on row 010.",
            "Now, build the maxterm by priming the 1-bits instead: $M_2 = x + y' + z$. It is the OR term that is 0 exactly on row 010.",
            "Check row 010: $m_2 = 1 \\cdot 1 \\cdot 1 = 1$ and $M_2 = 0 + 0 + 0 = 0$. The two disagree — as complements must.",
            "Check row 000: $m_2 = 1 \\cdot 0 \\cdot 1 = 0$ and $M_2 = 0 + 1 + 0 = 1$; check row 111: $m_2 = 0 \\cdot 1 \\cdot 0 = 0$ and $M_2 = 1 + 0 + 1 = 1$.",
            "Hence $m_2 = M_2'$ at every probe. It is one instance of the bridge the engine verified on all 64 minterm–maxterm pairs.",
          ],
          answer: "$m_2 = x'yz'$ and $M_2 = x + y' + z$, complementary on rows 010, 000 and 111 — $m_2 = M_2'$.",
        },
        {
          q: "The column of a function $J$ over rows 000…111 reads $[1, 1, 0, 0, 1, 0, 0, 1]$. Read both canonical forms of $J$. Name every minterm and maxterm involved. Then verify one row for each form.",
          solution: [
            'Take the one-rows first. The column is 1 at rows 0, 1, 4, 7, so the canonical sum of products is $J = \\Sigma(0, 1, 4, 7)$.',
            "So, name the minterms from the census: $m_0 = x'y'z'$, $m_1 = x'y'z$, $m_4 = xy'z'$, $m_7 = xyz$ — four three-literal terms, 12 literals in 4 AND + 1 OR.",
            "Now, take the zero-rows: 2, 3, 5, 6, so the canonical product of sums is $J = \\Pi(2, 3, 5, 6)$.",
            "So, name the maxterms: $M_2 = x + y' + z$, $M_3 = x + y' + z'$, $M_5 = x' + y + z'$, $M_6 = x' + y' + z$ — four factors, 12 literals in 4 OR + 1 AND.",
            'Check the Σ at row 001. Only $m_1$ wakes ($1 \\cdot 1 \\cdot 1 = 1$); the others sleep. So the OR outputs 1 — matching the column. Check the Π at row 010: $M_2 = 0 + 0 + 0 = 0$ forces the product to 0 — also matching.',
            "Hence $J = \\Sigma(0,1,4,7) = \\Pi(2,3,5,6)$. One column, two canonical spellings. And look: the two lists split the eight rows evenly, 4 against 4.",
          ],
          answer: '$J = \\Sigma(0, 1, 4, 7) = x\'y\'z\' + x\'y\'z + xy\'z\' + xyz$ and $J = \\Pi(2, 3, 5, 6)$, each verified at a witness row.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: "Starting from $F = \\Sigma(1, 3, 5)$, write the complement $F'$ in BOTH canonical dresses. Then verify your answer at rows 011 and 000.",
          solution: [
            'Take the conversion law. Complementing a function exchanges its one-list and zero-list. So the ones of $F\'$ are the zeros of $F$ — rows 0, 2, 4, 6, 7.',
            "So, the Σ dress of the complement is $F' = \\Sigma(0, 2, 4, 6, 7)$, with minterms $m_0, m_2, m_4, m_6, m_7$.",
            "Now, the Π dress reads the complement's zero-rows — which are $F$'s one-rows 1, 3, 5 — so $F' = \\Pi(1, 3, 5)$, with maxterms $M_1, M_3, M_5$.",
            "Check row 011 (a one-row of $F$, hence a zero-row of $F'$): the Σ dress has no minterm awake — $m_3$ is absent — so the OR outputs 0 ✓; the Π dress evaluates $M_3 = 0 + 0 + 0 = 0$, killing the product ✓.",
            'Check row 000 (a zero-row of $F$, hence a one-row of $F\'$): $m_0 = 1 \\cdot 1 \\cdot 1 = 1$ wakes the OR ✓, and every maxterm in the Π dress reads 1 there, so the product stays 1 ✓.',
            "Hence $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — both dresses engine-verified. The flow diagram below is the whole mechanism at a glance.",
          ],
          answer: "$F' = \\Sigma(0, 2, 4, 6, 7) = \\Pi(1, 3, 5)$, verified at rows 011 and 000 in both dresses.",
          figures: [
            {
              caption: "The Σ ↔ Π conversion flow on the witness $F = \\Sigma(1,3,5)$. The column's one-rows feed the Σ box, and the zero-rows feed the Π box. The $m_i = M_i'$ bridge ties the two boxes. Complementing swaps the lists into $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — the same flow this exercise runs by hand.",
              svg: dld23SigmaPiSvg(),
            },
          ],
        },
        {
          q: "Expand the standard form $H = xz + yz$ into a canonical sum of products. Then price both dresses in literals and gate terms.",
          solution: [
            "Take the short terms: $xz$ is missing $y$, and $yz$ is missing $x$.",
            "So, insert the missing variables: $xz(y + y') = xyz + xy'z$ and $yz(x + x') = xyz + x'yz$. Each insertion multiplies by 1 and changes nothing.",
            "Now, spread and collect: the products are $xyz$, $xy'z$ and $x'yz$. Note $xyz$ arises from both terms, and an OR absorbs the duplicate by idempotence $x + x = x$.",
            "Check the rows: $xyz$ covers row 7, $xy'z$ covers row 5, $x'yz$ covers row 3 — so $H = \\Sigma(3, 5, 7)$, with column $[0, 0, 0, 1, 0, 1, 0, 1]$.",
            "Check a couple of rows against the original: row 011 gives $xz + yz = 0 \\cdot 1 + 1 \\cdot 1 = 1$ ✓; row 110 gives $1 \\cdot 0 + 1 \\cdot 0 = 0$ ✓.",
            'Hence the pricing. The standard form carries 4 literals in 3 gate terms (2 AND + 1 OR). The canonical form carries 9 literals — three minterms of three literals — in 3 AND + 1 OR. Uniformity bills more than twice the literals for the identical column.',
          ],
          answer: "$H = \\Sigma(3, 5, 7) = x'yz + xy'z + xyz$; standard 4 literals / 3 gate terms vs canonical 9 literals / 3 AND + 1 OR.",
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: "Price the standard form $xy + x'z$ and its canonical expansion $\\Sigma(1, 3, 6, 7)$ in all three currencies — literals, gate terms, gate inputs. State your inverter policy explicitly. Then name the two-level shape each realizes.",
          solution: [
            "Take the standard form: literals $x$, $y$, $x'$, $z$ — 4; gate terms 2 AND + 1 OR; gate inputs $2 + 2 + 2 = 6$ across the AND/OR gates, with one inverter manufacturing $x'$ (counted separately, level zero).",
            "So, its two-level shape: an AND-plane of two gates feeding one OR — every path crosses exactly two gates, the fastest shape an SOP can take.",
            "Now, the canonical form: four minterms of three literals bill 12 literals; gates 4 AND + 1 OR; gate inputs $4 \\cdot 3 + 4 = 16$, with up to three shared inverters for $x'$, $y'$ and $z'$.",
            "So, its shape is the uniform version of the same picture: every AND reads exactly three inputs, one per variable — the regular grid the Karnaugh maps of chapter 3 are drawn from.",
            'Check the moral in the census figure below: 4 literals and 6 pins against 12 literals and 16 pins, for the identical column $[0,1,0,1,0,0,1,1]$.',
            "Hence the two receipts — standard: 4 / 2 AND + 1 OR / 6 (+1 inverter); canonical: 12 / 4 AND + 1 OR / 16 (+3 shared) — the price of uniformity, and the reason chapter 3 starts from canonical and haggles down.",
          ],
          answer: "Standard: 4 literals, 2 AND + 1 OR, 6 gate inputs (+1 inverter), two-level AND-into-OR. Canonical: 12 literals, 4 AND + 1 OR, 16 gate inputs (+3 shared inverters), uniform two-level.",
          figures: [
            {
              caption: 'The cost census side by side. The standard form: four literal chips over three gate terms (4 literals, 6 gate inputs). The canonical form: four minterm rows of three chips each (12 literals, 16 gate inputs). The expansion insertions $(z+z\')$ and $(y+y\')$ bridge the two panels.',
              svg: dld23CostSvg(),
            },
          ],
        },
        {
          q: "Implement $J = \\Sigma(0, 1, 4, 7)$ as a two-level network. Name the gates in each plane. Count the levels and the gate inputs. Then say what changes if the same function is built from its Π reading.",
          solution: [
            'Take the Σ reading: four minterms — $x\'y\'z\'$, $x\'y\'z$, $xy\'z\'$, $xyz$ — so level one is four AND gates, one per minterm.',
            'So, level two is a single four-input OR collecting the AND outputs: the network is an AND-plane into an OR, and every path crosses exactly two gates.',
            "Now, count the gate inputs: the ANDs draw $4 \\cdot 3 = 12$ pins, the OR draws 4, so 16 gate inputs — plus shared inverters for $x'$ (twice), $y'$ (three times: rows 0, 1, 4 carry $y'$), and $z'$ (rows 0 and 4) — up to three distinct inverters, shared across the plane.",
            "Check the uniformity: every AND reads exactly three inputs, one per variable — the signature of a canonical SOP, and the reason the plane is a regular grid.",
            "Now, the Π reading $J = \\Pi(2, 3, 5, 6)$ mirrors everything: level one becomes four OR gates (one per maxterm), level two a four-input AND, still two levels, still 16 gate inputs — duality as a layout symmetry.",
            'Hence both readings realize the same column $[1,1,0,0,1,0,0,1]$ in two levels and 16 AND/OR pins. Choosing between them is about which literal family the surrounding circuit prefers — not about speed or cost.',
          ],
          answer: "Σ reading: 4 AND + 1 OR, two levels, 16 gate inputs (+ up to 3 shared inverters). Π reading: 4 OR + 1 AND — the mirrored two-level shape at the same price.",
        },
      ],
    },
  ] },
]

export const lesson23: Lesson = {
  id: 'dld-canonical-standard-forms',
  number: '2.3',
  title: 'Canonical and Standard Forms',
  concepts: ['minterm', 'maxterm', 'the m_i = M_i\u2019 bridge', 'canonical SOP \u03a3', 'canonical POS \u03a0', 'conversion between canonical forms', 'standard (reduced) forms', 'the expansion law', 'two-level implementation preview', 'gate-input cost'],
  objectives: ['build the minterm/maxterm census for three variables', 'read canonical forms straight off a truth table', 'convert \u03a3-\u03a0 and expand standard forms to canonical', 'price a form in literals and gate inputs'],
  prerequisites: ['dld-boolean-theorems-duality'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

// ==================== SEAT 2.4 ====================

// ----- part-dld24-a.ts -----
// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-19, seat 2.4, part a)
// ---------------------------------------------------------------------------

function dld24CensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  type Fam = 'constant' | 'transfer' | 'complement' | 'operator'
  const famColor: Record<Fam, string> = {
    constant: accent2,
    transfer: muted,
    complement: warn,
    operator: accent,
  }
  const R: Array<{ f: string; name: string; col: number[]; fam: Fam }> = [
    { f: 'F0', name: 'Null', col: [0, 0, 0, 0], fam: 'constant' },
    { f: 'F1', name: 'Inhibition', col: [1, 0, 0, 0], fam: 'operator' },
    { f: 'F2', name: 'Transfer x', col: [0, 1, 0, 0], fam: 'transfer' },
    { f: 'F3', name: 'Inhibition', col: [1, 1, 0, 0], fam: 'operator' },
    { f: 'F4', name: 'Transfer y', col: [0, 0, 1, 0], fam: 'transfer' },
    { f: 'F5', name: 'AND', col: [1, 0, 1, 0], fam: 'operator' },
    { f: 'F6', name: 'XOR', col: [0, 1, 1, 0], fam: 'operator' },
    { f: 'F7', name: 'OR', col: [1, 1, 1, 0], fam: 'operator' },
    { f: 'F8', name: 'NOR', col: [0, 0, 0, 1], fam: 'operator' },
    { f: 'F9', name: 'XNOR', col: [1, 0, 0, 1], fam: 'operator' },
    { f: 'F10', name: 'NOT y', col: [0, 1, 0, 1], fam: 'complement' },
    { f: 'F11', name: 'Implication', col: [1, 1, 0, 1], fam: 'operator' },
    { f: 'F12', name: 'NOT x', col: [0, 0, 1, 1], fam: 'complement' },
    { f: 'F13', name: 'Implication', col: [1, 0, 1, 1], fam: 'operator' },
    { f: 'F14', name: 'NAND', col: [0, 1, 1, 1], fam: 'operator' },
    { f: 'F15', name: 'Identity', col: [1, 1, 1, 1], fam: 'constant' },
  ]
  const W = 470
  const H = 384
  const x0 = 10
  const y0 = 10
  const headH = 24
  const rowH = 20
  const widths = [46, 122, 30, 30, 30, 30, 150]
  const xs: number[] = [x0]
  for (const w of widths) xs.push(xs[xs.length - 1] + w)
  const right = xs[xs.length - 1]
  const yHead = y0 + headH
  const yEnd = yHead + R.length * rowH
  const centers = widths.map((w, i) => xs[i] + w / 2)
  const famOpacity: Record<Fam, number> = { constant: 0.14, transfer: 0.14, complement: 0.14, operator: 0.10 }
  const text = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="12" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const parts: string[] = []
  // family color-bands: one translucent band per row, colored by family
  R.forEach((r, k) => {
    parts.push(`<rect x="${x0}" y="${yHead + k * rowH}" width="${right - x0}" height="${rowH}" fill="${famColor[r.fam]}" opacity="${famOpacity[r.fam]}"/>`)
  })
  // header band
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${headH}" fill="${accent}" opacity="0.14"/>`)
  // thin grid lines
  for (let k = 1; k < R.length; k++) {
    parts.push(`<line x1="${x0}" y1="${yHead + k * rowH}" x2="${right}" y2="${yHead + k * rowH}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  for (let j = 1; j < 7; j++) {
    parts.push(`<line x1="${xs[j]}" y1="${y0}" x2="${xs[j]}" y2="${yEnd}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${yEnd - y0}" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  parts.push(`<line x1="${x0}" y1="${yHead}" x2="${right}" y2="${yHead}" stroke="${ink}" stroke-width="1"/>`)
  // outlines on the two rows walked in Illustration 1 (F6, F9)
  for (const k of [6, 9]) {
    parts.push(`<rect x="${x0 + 1}" y="${yHead + k * rowH + 1}" width="${right - x0 - 2}" height="${rowH - 2}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-dasharray="3 2"/>`)
  }
  // header labels
  const hy = y0 + headH / 2 + 4
  parts.push(text(centers[0], hy, 'Fn', ink, '600'))
  parts.push(text(centers[1], hy, 'name', ink, '600'))
  parts.push(text(centers[2], hy, '00', ink, '600'))
  parts.push(text(centers[3], hy, '01', ink, '600'))
  parts.push(text(centers[4], hy, '10', ink, '600'))
  parts.push(text(centers[5], hy, '11', ink, '600'))
  parts.push(text(centers[6], hy, 'family', ink, '600'))
  // data rows
  R.forEach((r, k) => {
    const cy = yHead + k * rowH + rowH / 2 + 4
    parts.push(text(centers[0], cy, r.f, ink, '600'))
    parts.push(text(centers[1], cy, r.name, ink))
    r.col.forEach((v, j) => {
      parts.push(text(centers[2 + j], cy, String(v), v === 1 ? accent : muted, v === 1 ? '600' : 'normal'))
    })
    parts.push(text(centers[6], cy, r.fam, famColor[r.fam]))
  })
  // legend
  const legend: Array<{ c: string; t: string; x: number }> = [
    { c: accent2, t: 'constant', x: 14 },
    { c: muted, t: 'transfer', x: 96 },
    { c: warn, t: 'complement', x: 178 },
    { c: accent, t: 'binary-operator function', x: 272 },
  ]
  for (const g of legend) {
    parts.push(`<rect x="${g.x}" y="${yEnd + 9}" width="10" height="10" fill="${g.c}" opacity="0.35" stroke="${g.c}" stroke-width="1"/>`)
    parts.push(text(g.x + 16, yEnd + 18, g.t, muted, 'normal', 'start'))
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Census grid of all sixteen Boolean functions F0 through F15 of two variables x and y: for each function the four-bit column over the row codes 00, 01, 10 and 11, its census name, and its family — constants in violet, transfers in grey, complements in amber, binary-operator functions in blue; the rows F6 and F9 walked in Illustration 1 are outlined" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

function dld24GatesSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const W = 650
  const H = 440
  type Kind = 'and' | 'or' | 'nand' | 'nor' | 'xor' | 'xnor' | 'not' | 'buf'
  const cells: Array<{ name: string; kind: Kind; bx: number; by: number; rows: string[]; vals: string[]; hdr: [string, string] }> = [
    { name: 'AND', kind: 'and', bx: 18, by: 16, rows: ['00', '01', '10', '11'], vals: ['0', '0', '0', '1'], hdr: ['xy', 'F'] },
    { name: 'OR', kind: 'or', bx: 340, by: 16, rows: ['00', '01', '10', '11'], vals: ['0', '1', '1', '1'], hdr: ['xy', 'F'] },
    { name: 'NAND', kind: 'nand', bx: 18, by: 124, rows: ['00', '01', '10', '11'], vals: ['1', '1', '1', '0'], hdr: ['xy', 'F'] },
    { name: 'NOR', kind: 'nor', bx: 340, by: 124, rows: ['00', '01', '10', '11'], vals: ['1', '0', '0', '0'], hdr: ['xy', 'F'] },
    { name: 'XOR', kind: 'xor', bx: 18, by: 232, rows: ['00', '01', '10', '11'], vals: ['0', '1', '1', '0'], hdr: ['xy', 'F'] },
    { name: 'XNOR', kind: 'xnor', bx: 340, by: 232, rows: ['00', '01', '10', '11'], vals: ['1', '0', '0', '1'], hdr: ['xy', 'F'] },
    { name: 'NOT', kind: 'not', bx: 18, by: 340, rows: ['0', '1'], vals: ['1', '0'], hdr: ['x', 'F'] },
    { name: 'buffer', kind: 'buf', bx: 340, by: 340, rows: ['0', '1'], vals: ['0', '1'], hdr: ['x', 'F'] },
  ]
  const text = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="12" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const parts: string[] = []
  for (const c of cells) {
    const unary = c.kind === 'not' || c.kind === 'buf'
    const gx = c.bx + 40
    const gy = unary ? c.by + 20 : c.by + 18
    const fillCol = unary ? accent2 : accent
    // gate name
    parts.push(text(c.bx + 2, c.by + 6, c.name, muted, '600', 'start'))
    // input stubs and labels
    if (unary) {
      const iy = gy + 20
      parts.push(`<line x1="${gx - 26}" y1="${iy}" x2="${gx}" y2="${iy}" stroke="${ink}" stroke-width="1.5"/>`)
      parts.push(text(gx - 30, iy + 4, 'x', ink, '600', 'end'))
    } else {
      const y1 = gy + 11
      const y2 = gy + 33
      const endX = c.kind === 'and' || c.kind === 'nand' ? gx : gx + 6
      parts.push(`<line x1="${gx - 26}" y1="${y1}" x2="${endX}" y2="${y1}" stroke="${ink}" stroke-width="1.5"/>`)
      parts.push(`<line x1="${gx - 26}" y1="${y2}" x2="${endX}" y2="${y2}" stroke="${ink}" stroke-width="1.5"/>`)
      parts.push(text(gx - 30, y1 + 4, 'x', ink, '600', 'end'))
      parts.push(text(gx - 30, y2 + 4, 'y', ink, '600', 'end'))
    }
    // gate bodies
    if (c.kind === 'and' || c.kind === 'nand') {
      parts.push(`<path d="M ${gx} ${gy} h 20 a 22 22 0 0 1 0 44 h -20 Z" fill="${fillCol}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`)
    } else if (c.kind !== 'not' && c.kind !== 'buf') {
      const d = `M ${gx} ${gy} Q ${gx + 16} ${gy + 22} ${gx} ${gy + 44} Q ${gx + 30} ${gy + 40} ${gx + 44} ${gy + 22} Q ${gx + 30} ${gy + 4} ${gx} ${gy}`
      parts.push(`<path d="${d}" fill="${fillCol}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`)
      if (c.kind === 'xor' || c.kind === 'xnor') {
        parts.push(`<path d="M ${gx - 7} ${gy} Q ${gx + 9} ${gy + 22} ${gx - 7} ${gy + 44}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`)
      }
    } else {
      parts.push(`<path d="M ${gx} ${gy} L ${gx} ${gy + 40} L ${gx + 34} ${gy + 20} Z" fill="${fillCol}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`)
    }
    // output bubble, stub, label
    let stubStart = 0
    let outY = gy + 26
    if (c.kind === 'and' || c.kind === 'nand') {
      const tip = gx + 42
      if (c.kind === 'nand') {
        parts.push(`<circle cx="${tip + 4.5}" cy="${gy + 22}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
        stubStart = tip + 9
      } else {
        stubStart = tip
      }
    } else if (c.kind === 'or' || c.kind === 'nor' || c.kind === 'xor' || c.kind === 'xnor') {
      const tip = gx + 44
      if (c.kind === 'nor' || c.kind === 'xnor') {
        parts.push(`<circle cx="${tip + 4.5}" cy="${gy + 22}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
        stubStart = tip + 9
      } else {
        stubStart = tip
      }
    } else {
      const tip = gx + 34
      if (c.kind === 'not') {
        parts.push(`<circle cx="${tip + 4.5}" cy="${gy + 20}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
        stubStart = tip + 9
        outY = gy + 24
      } else {
        stubStart = tip
        outY = gy + 24
      }
    }
    parts.push(`<line x1="${stubStart}" y1="${outY - 4}" x2="${stubStart + 18}" y2="${outY - 4}" stroke="${ink}" stroke-width="1.5"/>`)
    parts.push(text(stubStart + 22, outY, 'F', ink, '600', 'start'))
    // truth column beside the gate
    const tx = c.bx + 220
    parts.push(text(tx, c.by + 16, c.hdr[0], muted, '600', 'start'))
    parts.push(text(tx + 30, c.by + 16, c.hdr[1], muted, '600', 'start'))
    c.rows.forEach((r, k) => {
      const ry = c.by + 34 + k * 16
      parts.push(text(tx, ry, r, muted))
      const v = c.vals[k]
      parts.push(text(tx + 30, ry, v, v === '1' ? accent : muted, v === '1' ? '600' : 'normal'))
    })
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gate-symbol panel of the eight working gates in house style: AND, OR, NAND, NOR, XOR and XNOR drawn with inputs x and y and output F beside their four-row truth columns over rows 00, 01, 10, 11, and NOT and buffer drawn with single input x; NAND and NOR and NOT carry output bubbles, XOR and XNOR carry double back-curves, the buffer is the bubble-less triangle" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.4 · The Gate Census and the IC Families — part a (first third)
// ---------------------------------------------------------------------------

export const blocks24a: Block[] = [
  { kind: 'heading', text: '2.4 The Gate Census and the IC Families' },

  { kind: 'para', text: 'Think of a tiny sticker book with four slots — one for each input row 00, 01, 10, 11. Every slot gets one sticker: a 0 or a 1. Each filled book is one function of $x$ and $y$ — one way to choose an output for every row. Count the ways to fill the book: $2^{2^2} = 16$. Seat 2.1 ended on that count. Seat 2.2 handed us De Morgan\'s pair and the other working theorems. Seat 2.3 taught us to read any column canonically as a $Σ$-list of minterms or a $Π$-list of maxterms. This lesson finally spends it all: it walks the complete **census** — the full head-count of the sixteen functions — sorts them into families, and then meets the objects hardware actually sells: **gates**, the physical carriers of the operators worth silicon. The tour has three legs: the census of sixteen, the gate family and its universal pair, and the integrated-circuit families that package the gates in volume.' },

  { kind: 'heading', text: 'Counting All Sixteen Functions' },

  { kind: 'para', text: 'The arithmetic is one line, but it deserves to be read slowly. Make it a tiny game. A truth table for two variables has four rows — 00, 01, 10, 11 — and a function assigns each row exactly one value, 0 or 1. So choosing a column means choosing four independent bits. How many ways? $2 × 2 × 2 × 2 = 2^4 = 2^{2^2} = 16$. Seat 2.1 pinned the same count from the general law: $n$ variables give $2^{2^n}$ functions. So $n = 1$ gives $2^{2^1} = 4$. $n = 2$ gives 16. $n = 3$ gives $2^{2^3} = 256$. And $n = 4$ already gives 65,536. This seat is the $n = 2$ case walked in full — small enough to display in one grid, rich enough to contain every operator the rest of the shelf will ever need. The engine pins the roster F0 through F15 exactly as the grid below prints it, and the discipline of this book is to reproduce that table row for row rather than rebuild it from memory.' },

  { kind: 'figure', caption: 'The engine\'s pinned census of all sixteen Boolean functions of two variables. For each F you see the four-bit column over the row codes 00, 01, 10, 11, its census name, and its family — constants (violet), transfers (grey), complements (amber), binary-operator functions (blue). Rows F6 and F9, walked in Illustration 1, are outlined.', svg: dld24CensusSvg() },

  { kind: 'para', text: 'Read the grid one row at a time, like a class name list. The leftmost cell names the function by its census number $F_0$ through $F_{15}$. The next cell gives the roster\'s name for it. The four 0/1 cells are the function\'s column, written across the row codes 00, 01, 10, 11. The rightmost cell names the family the census assigns. The values are the bank\'s pinned entries: F1 is Inhibition with column [1, 0, 0, 0], F5 is AND with column [1, 0, 1, 0], F7 is OR with column [1, 1, 1, 0], F14 is NAND with column [0, 1, 1, 1], and F15 is Identity with column [1, 1, 1, 1]. Seat 2.3\'s reading kit applies to any column you like. Take F6\'s column [0, 1, 1, 0]: its ones sit at rows 1 and 2, so as a canonical sum it is $Σ(1, 2)$, and its zero-rows 0 and 3 give the mirror reading $Π(0, 3)$. Nothing in the grid is decoration. Every entry is a function you will meet again as a gate, a wire, or a constant.' },

  { kind: 'table', caption: 'The pinned roster F0–F15, copied out exactly: each row shows the census name, the four-bit column per row code, and the family the census assigns.', head: ['Fn', 'name', '00', '01', '10', '11', 'family'], rows: [
    ['F0', 'Null', '0', '0', '0', '0', 'constant'],
    ['F1', 'Inhibition', '1', '0', '0', '0', 'operator'],
    ['F2', 'Transfer x', '0', '1', '0', '0', 'transfer'],
    ['F3', 'Inhibition', '1', '1', '0', '0', 'operator'],
    ['F4', 'Transfer y', '0', '0', '1', '0', 'transfer'],
    ['F5', 'AND', '1', '0', '1', '0', 'operator'],
    ['F6', 'XOR', '0', '1', '1', '0', 'operator'],
    ['F7', 'OR', '1', '1', '1', '0', 'operator'],
    ['F8', 'NOR', '0', '0', '0', '1', 'operator'],
    ['F9', 'XNOR', '1', '0', '0', '1', 'operator'],
    ['F10', 'NOT y', '0', '1', '0', '1', 'complement'],
    ['F11', 'Implication', '1', '1', '0', '1', 'operator'],
    ['F12', 'NOT x', '0', '0', '1', '1', 'complement'],
    ['F13', 'Implication', '1', '0', '1', '1', 'operator'],
    ['F14', 'NAND', '0', '1', '1', '1', 'operator'],
    ['F15', 'Identity', '1', '1', '1', '1', 'constant'],
  ] },

  { kind: 'para', text: 'Now sort the sixteen rows into families — like sorting toys into boxes. Two rows are **constants**: F0, the Null function whose column is [0, 0, 0, 0] on every row, and F15, the Identity whose column is [1, 1, 1, 1] on every row. Two rows are **transfers** — F2, Transfer x, and F4, Transfer y. A transfer relays one of the two inputs, untouched. Two rows are **complements** — F10, NOT y, and F12, NOT x — the unary negations of the individual inputs. That accounts for 2 + 2 + 2 = 6 rows, and the remaining 10 are **binary-operator functions**, the census\'s name for functions that genuinely combine both inputs rather than ignoring or merely relaying them. The arithmetic closes on the nose: 2 constants + 2 transfers + 2 complements + 10 binary-operator functions = 16.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — function, operator, gate', text: 'A **function** is one column — one of the sixteen ways to fill rows 00, 01, 10, 11 with 0s and 1s. An **operator** is a named way of combining inputs — AND, OR, NAND, NOR, XOR, XNOR, inhibition, implication — and several functions can realize one operator, which is exactly what happens here: the 10 binary-operator functions realize 8 distinct operators. A **gate** is a hardware symbol the shelf decides is worth manufacturing. In five-year-old words: a function is one filled sticker book; an operator is the game the book plays; a gate is the toy you can actually buy in the shop. The census counts functions, logic names operators, the shelf gates only some of them — and the gap between the three counts, 16 functions → 8 operators → 8 gate symbols, is where this lesson\'s story lives.' },

  { kind: 'para', text: 'Two of the eight named operators never earn a gate. **Inhibition** is the logicians\' name for an AND with one input complemented — read it as "x but not y". Can you guess how many census rows carry it? Two: F1 with column [1, 0, 0, 0] and F3 with column [1, 1, 0, 0]. **Implication** is the IF…THEN of symbolic logic — one fact makes another follow. It likewise appears twice: F11 with column [1, 1, 0, 1] and F13 with column [1, 0, 1, 1]. These four columns are perfectly respectable — seat 2.3\'s machinery writes each as a $Σ$-list without complaint — yet none of the four becomes a gate symbol. The shelf\'s two-input kit instead takes its AND, OR, NAND, NOR, XOR and XNOR from the operator family\'s gate-worthy members.' },

  { kind: 'terms', items: [
    { term: 'Census', def: 'The complete roster of the sixteen Boolean functions of two variables, F0 through F15, each with its four-bit column over rows 00, 01, 10, 11 and its family — all sixteen filled sticker books, lined up in one row.' },
    { term: 'Null function', def: 'The constant-0 row F0, column [0, 0, 0, 0] — it answers 0 on every input row and so ignores its inputs entirely.' },
    { term: 'Identity', def: 'The constant-1 row F15, column [1, 1, 1, 1] — the census name for the function that returns 1 everywhere; its hardware spirit reappears in the buffer.' },
    { term: 'Transfer', def: 'A function that relays one input through untouched, like a plain wire: the census\'s F2 is Transfer x and its F4 is Transfer y.' },
    { term: 'Complement', def: 'The unary negation of a single input — the one-input flip: the census\'s F10 is NOT y and its F12 is NOT x.' },
    { term: 'Inhibition', def: 'The logicians\' AND with one input negated — "x but not y"; the census carries it on two rows (F1, F3) and no gate symbol exists for it.' },
    { term: 'Implication', def: 'The IF…THEN operator of symbolic logic — when one thing is true, another follows; the census carries it on two rows (F11, F13), likewise without a dedicated gate.' },
    { term: 'Binary-operator function', def: 'A census function that genuinely combines its two inputs, not just relays or ignores them; the 10 such rows realize the 8 distinct named operators.' },
  ] },

  { kind: 'example', title: 'Illustration 1. Walk F6 and F9 — a complement pair in the census', steps: [
    'Take the two census rows this lesson flags for a close look: F6, named XOR, with column [0, 1, 1, 0], and F9, named XNOR, with column [1, 0, 0, 1].',
    'So, read F6 across the row codes 00, 01, 10, 11: the column is 0 at rows 00 and 11 and 1 at rows 01 and 10. Its ones sit exactly on the two rows where the inputs disagree — which is why the roster names it XOR.',
    'Now read F9 the same way: 1 at rows 00 and 11, 0 at rows 01 and 10. Its ones sit exactly on the rows where the inputs agree — hence the name XNOR.',
    'Check the pairing: complement F6\'s column entry by entry — 0 → 1, 1 → 0, 1 → 0, 0 → 1 — and the result is [1, 0, 0, 1], precisely F9\'s column. The census\'s XNOR is its XOR run through complementation.',
    'Confirm the algebra with seat 2.1\'s pins: $x\'y + xy\'$ equals $x ⊕ y$ on all four rows, with column [0, 1, 1, 0]. The working identities $x ⊕ 0 = x$, $x ⊕ 1 = x\'$, $x ⊕ x = 0$, $x ⊕ x\' = 1$ all hold on those rows.',
    'Hence both rows belong to the operator family — the census\'s largest — and both realize operators worth gates. The census grid draws the pair outlined, and complement pairs like them are exactly what seat 2.2\'s De Morgan laws predict.',
  ], answer: 'F6 (XOR) has column [0, 1, 1, 0]; F9 (XNOR) has column [1, 0, 0, 1]; F9\'s column is F6\'s complemented entry by entry, and both are operator-family functions worth gates.' },

  { kind: 'para', text: 'The census is the complete supply side: sixteen columns, four families, eight named operators. The demand side is hardware. A designer does not buy functions — a designer buys gates, physical symbols with pins, and the shelf carries exactly eight of them. Six come from the operator family\'s gate-worthy operators: AND, OR, NAND, NOR, XOR, XNOR. One comes from the complement rows: the inverter, the two-input census\'s NOT. One is the buffer, the hardware reading of identity — output equals input — the wire-amplifier that restores a weakened signal without changing its logic value. The next section introduces all eight symbols, their shapes, and their pinned truth columns.' },

  { kind: 'heading', text: 'Meet the Gate Family' },

  { kind: 'para', text: 'Gates are drawn, not tabulated — a schematic must be read at a glance, like road signs. The house style of this shelf uses thin strokes and a small set of shapes. The **AND** gate is a flat-backed D whose output is 1 only when both inputs are 1 — column [0, 0, 0, 1]. The **OR** gate curves from a concave back to a point — column [0, 1, 1, 1], 0 only when both inputs are 0. The **buffer** is a bare triangle: output equals input, identity made hardware, drawn with no bubble because nothing is inverted — and in silicon it is the wire-amplifier that regenerates a logic level a long wire has degraded. The **NOT** gate — the inverter — is that same triangle with a small bubble on its output, and its column over input $x$ is [1, 1, 0, 0]: 1 exactly where $x$ is 0. The bubble is the family\'s universal sign of complementation, and it reappears on the two gates that fold AND and OR into themselves.' },

  { kind: 'figure', caption: 'The eight working gates in house style: AND, OR, NAND, NOR, XOR and XNOR with inputs x, y and output F beside their four-row truth columns (rows 00, 01, 10, 11); NOT and buffer with single input x. NAND, NOR and NOT wear the output bubble. XOR and XNOR wear the double back-curve. The buffer is the bubble-less triangle.', svg: dld24GatesSvg() },

  { kind: 'para', text: 'The remaining four symbols are the complemented pair and the difference pair. **NAND** — column [1, 1, 1, 0] — is an AND gate with the bubble on its output: 0 exactly at row 11, 1 everywhere else. **NOR** — column [1, 0, 0, 0] — is an OR gate with the bubble: 1 exactly at row 00, 0 everywhere else. Read their columns against the positive gates and seat 2.2\'s De Morgan laws stand up in hardware. NAND\'s column is OR\'s column [0, 1, 1, 1] complemented entry by entry. NOR\'s column is AND\'s column [0, 0, 0, 1] complemented. That is $(xy)\' = x\' + y\'$ and $(x + y)\' = x\'y\'$ dressed in a gate. **XOR** — column [0, 1, 1, 0] — is drawn with a double back-curve to mark its difference business: 1 exactly where the inputs disagree. **XNOR** — column [1, 0, 0, 1] — bubbles the same shape: 1 exactly where they agree. Illustration 1 already caught this pair as complement columns; here they are gates.' },

  { kind: 'callout', tone: 'insight', title: 'Insight — why NAND and NOR are called universal', text: 'A NAND is an AND with the complement already folded into its output; a NOR is an OR with the complement folded in — each does a positive job and a negation job in one symbol. That double duty is the seed of the claim that NAND and NOR are **universal**, able to stand in for the whole family. Why? De Morgan\'s laws guarantee that complementing an AND turns it into an OR of complements and vice versa, so a bubbled gate can always be re-read as the other kind. The pinned columns record the fact: NAND [1, 1, 1, 0] carries OR\'s column [0, 1, 1, 1] upside down, and NOR [1, 0, 0, 0] carries AND\'s column [0, 0, 0, 1] upside down. The next section cashes the claim in full, building NOT, AND and OR from NANDs alone and from NORs alone and counting what each construction costs. Nothing here asks you to take universality on faith — only to notice that the bubble never travels alone.' },

  { kind: 'table', caption: 'The shelf\'s eight working gates with their pinned truth columns over rows 00, 01, 10, 11 — single input x for NOT and buffer.', head: ['gate', 'inputs', 'column (00, 01, 10, 11)', 'reading'], rows: [
    ['AND', 'x, y', '[0, 0, 0, 1]', '1 exactly at row 11'],
    ['OR', 'x, y', '[0, 1, 1, 1]', '0 exactly at row 00'],
    ['NOT', 'x', '[1, 1, 0, 0]', '1 exactly where x = 0'],
    ['buffer', 'x', '[0, 0, 1, 1]', 'copies x, row for row'],
    ['NAND', 'x, y', '[1, 1, 1, 0]', '0 exactly at row 11'],
    ['NOR', 'x, y', '[1, 0, 0, 0]', '1 exactly at row 00'],
    ['XOR', 'x, y', '[0, 1, 1, 0]', '1 where the inputs differ'],
    ['XNOR', 'x, y', '[1, 0, 0, 1]', '1 where the inputs agree'],
  ] },

  { kind: 'para', text: 'Eight symbols, pinned columns, no more. Chapter 3 will take functions from this census — written canonically by seat 2.3\'s machinery — and minimize them into networks of exactly these gates. Chapter 4 will assemble the minimized networks into the adders, decoders and multiplexers of combinational design. The quiz at the end of this lesson and the exercises after it will drill the census table until F0 through F15 are reflexes, because every later seat assumes you can name a column\'s family on sight. The same $⊕$ that Illustration 1 walked will even reappear when three inputs chain — $a ⊕ b ⊕ c$ is 1 exactly when an odd number of ones arrive — a thread this lesson picks up in its exercises. One story remains before the lesson closes: how industry packaged these symbols into integrated-circuit families, the TTL, ECL and CMOS lineages with their distinct voltage conventions, and why the universal pair dominates the catalogs. That story needs the constructions of the next section first. So the gate family above is the last object you may take purely on its shape.' },

  { kind: 'callout', tone: 'historical', title: 'Historical — vocabulary older than the transistor', text: 'The census names Null, Inhibition, Implication and Identity are older than the transistor: they come from symbolic logic, the discipline that computed with truth values before anyone computed with voltages. When switching engineers adopted Boolean algebra in the 1930s, they inherited the logicians\' operator names along with the algebra — and then the parts catalogs kept only the operators whose silicon earned its keep. That is why a modern logician\'s toolkit still lists implication while a modern parts catalog does not. The census remembers all sixteen; the shelf sells the eight. The vocabulary gap between the two is itself a piece of history.' },
]

// ----- part-dld24-b.ts -----
// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-19, seat 2.4, part b)
// ---------------------------------------------------------------------------

function dld24UnivSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706'
  const success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  // NAND gate: AND-shaped body (36 tall) + output bubble. gx = flat back, gy = top.
  const nandAt = (gx: number, gy: number) => {
    const h = 36
    const r = h / 2
    const flat = 16
    const tip = gx + flat + r
    const bubble = tip + 4
    const pin1 = gy + 9
    const pin2 = gy + h - 9
    const mid = gy + h / 2
    const svg =
      `<path d="M ${gx} ${gy} h ${flat} a ${r} ${r} 0 0 1 0 ${h} h -${flat} Z" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>` +
      `<circle cx="${bubble}" cy="${mid}" r="4" fill="none" stroke="${ink}" stroke-width="1.5"/>`
    return { svg, tip, bubble, pin1, pin2, mid, outX: bubble + 4 }
  }
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.2"/>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"/>`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(txt(320, 26, 'The NAND parts bin: NOT, AND and OR from NANDs alone', ink, '600', 'middle', 14))
  p.push(`<line x1="12" y1="140" x2="628" y2="140" stroke="${muted}" stroke-width="1" stroke-opacity="0.3"/>`)
  p.push(`<line x1="12" y1="244" x2="628" y2="244" stroke="${muted}" stroke-width="1" stroke-opacity="0.3"/>`)

  // ---- panel 1: NOT from 1 NAND -------------------------------------------
  const g1 = nandAt(200, 70)
  p.push(txt(14, 46, 'NOT — 1 NAND', ink, '600', 'start', 13))
  p.push(txt(154, 92, 'x', ink, '600', 'end'))
  p.push(wire(160, 88, 180, 88))
  p.push(wire(180, 79, 200, 79))
  p.push(wire(180, 79, 180, 97))
  p.push(wire(180, 97, 200, 97))
  p.push(dot(180, 88))
  p.push(g1.svg)
  p.push(wire(g1.outX, 88, 270, 88))
  p.push(txt(277, 92, "x'", success, '600', 'start'))
  p.push(txt(330, 114, "(x · x)' = x'", muted))
  p.push(txt(185, 60, 'tie both inputs', warn))

  // ---- panel 2: AND from 2 NANDs ------------------------------------------
  const g2 = nandAt(110, 166)
  const g3 = nandAt(238, 166)
  p.push(txt(14, 154, 'AND — 2 NANDs', ink, '600', 'start', 13))
  p.push(txt(73, 179, 'a', ink, '600', 'end'))
  p.push(txt(73, 197, 'b', ink, '600', 'end'))
  p.push(wire(78, 175, 110, 175))
  p.push(wire(78, 193, 110, 193))
  p.push(g2.svg)
  p.push(wire(g2.outX, 184, 208, 184))
  p.push(dot(208, 184))
  p.push(wire(208, 175, 238, 175))
  p.push(wire(208, 175, 208, 193))
  p.push(wire(208, 193, 238, 193))
  p.push(g3.svg)
  p.push(txt(188, 199, "(ab)'", accent2, '600'))
  p.push(wire(g3.outX, 184, 306, 184))
  p.push(txt(313, 188, 'ab', success, '600', 'start'))
  p.push(txt(340, 210, "((ab)')' = ab", muted))
  p.push(txt(223, 158, 'self-invert', warn))

  // ---- panel 3: OR from 3 NANDs -------------------------------------------
  const i1 = nandAt(120, 266)
  const i2 = nandAt(120, 309)
  const g4 = nandAt(246, 288)
  p.push(txt(14, 258, 'OR — 3 NANDs', ink, '600', 'start', 13))
  p.push(txt(73, 288, 'a', ink, '600', 'end'))
  p.push(txt(73, 331, 'b', ink, '600', 'end'))
  p.push(wire(78, 284, 96, 284))
  p.push(wire(96, 275, 120, 275))
  p.push(wire(96, 275, 96, 293))
  p.push(wire(96, 293, 120, 293))
  p.push(dot(96, 284))
  p.push(wire(78, 327, 96, 327))
  p.push(wire(96, 318, 120, 318))
  p.push(wire(96, 318, 96, 336))
  p.push(wire(96, 336, 120, 336))
  p.push(dot(96, 327))
  p.push(i1.svg)
  p.push(i2.svg)
  p.push(wire(i1.outX, 284, 184, 284))
  p.push(txt(194, 288, "a'", accent2, '600'))
  p.push(wire(204, 284, 216, 284))
  p.push(wire(216, 284, 216, 297))
  p.push(wire(216, 297, 246, 297))
  p.push(wire(i2.outX, 327, 184, 327))
  p.push(txt(194, 331, "b'", accent2, '600'))
  p.push(wire(204, 327, 226, 327))
  p.push(wire(226, 327, 226, 315))
  p.push(wire(226, 315, 246, 315))
  p.push(g4.svg)
  p.push(wire(g4.outX, 306, 312, 306))
  p.push(txt(319, 310, 'a + b', success, '600', 'start'))
  p.push(txt(400, 334, "(a' · b')' = a + b — De Morgan", muted))
  p.push(txt(240, 270, 'invert each input', warn))

  return `<svg viewBox="0 0 640 360" role="img" aria-label="NAND universality by construction in three stacked panels, every gate box a NAND symbol: NOT built from one NAND with both input pins tied to x, output x prime; AND built from two NANDs where the second gate self-inverts the first output (ab) prime back to ab; OR built from three NANDs where a and b are each self-inverted to a prime and b prime, then NANDed together to give a plus b by De Morgan. Wires carry the labels x, a, b and every intermediate signal, and amber tags name each trick." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.4 · The Gate Census and the IC Families — part b (middle third)
// ---------------------------------------------------------------------------

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'Universality: NAND and NOR Earn Their Title' },

  { kind: 'para', text: "The last section ended on a promise: the title **universal**, pinned to NAND and NOR, would be earned by construction, not accepted on faith. This section pays the debt. We build NOT, AND and OR from NANDs alone, labelling every wire. Then we run the mirror construction from NORs alone. Then we count what each build costs — a claim this strong deserves a receipt. The tools are seat 2.2's workhorses — idempotence $x \\cdot x = x$, involution $(x')' = x$, De Morgan's pair — the same algebra, soldered into wire." },

  { kind: 'callout', tone: 'definition', title: 'Definition — universal gate', text: "A gate type is **universal** when copies of that one gate can realize every one of the sixteen census functions — that is, when any network from the eight-gate shelf can be rebuilt from that gate alone. In five-year-old words: one kind of brick can build every house in the picture book. NAND and NOR are the two universal members: each carries a bubble, so each can complement, and De Morgan lets a complemented AND act as an OR of complements, and vice versa. AND and OR alone are not universal — both are monotone, so no assembly of them can invert a signal. The bubble is the ticket." },

  { kind: 'para', text: "Start with the cheapest trick in the family. Tie one signal to both input pins of a NAND — the junction dot in the figure — and the gate computes $(x \\cdot x)'$. Idempotence collapses the product, so the output is $x'$: one NAND is an inverter, engine-verified on both rows of $x$. A two-input gate with both pins on one wire is still one gate — one package slot, one delay." },

  { kind: 'equation', latex: "\\mathrm{NAND}(x, x) = (x \\cdot x)' = x'", note: "NOT from one NAND, engine-verified: tie both pins to the same signal, and idempotence (T1) turns the gate into an inverter." },

  { kind: 'para', text: "AND costs one more gate, and the trick is self-inversion. First NAND the inputs: that wire carries $(ab)'$. Feed it to both pins of a second NAND, and the second gate computes $\\big((ab)'\\big)'$, which involution reduces to $ab$. Two NANDs, one honest AND. The first gate deliberately overshoots; the second cancels the overshoot." },

  { kind: 'equation', latex: "\\mathrm{NAND}\\big(\\mathrm{NAND}(a, b),\\ \\mathrm{NAND}(a, b)\\big) = \\big((ab)'\\big)' = ab", note: "AND from two NANDs, engine-verified on all four rows: the first NAND overshoots to $(ab)'$, and the tied-input second NAND complements back by involution (T3)." },

  { kind: 'para', text: "OR is where De Morgan stands up in hardware, and it takes three gates. Self-invert each input separately — $a' = \\mathrm{NAND}(a, a)$, then $b' = \\mathrm{NAND}(b, b)$ — and NAND the two complements together. The derivation below proves the final wire carries $a + b$. The engine has already verified all three constructions, NOT, AND and OR, row by row." },

  { kind: 'derivation', title: "De Morgan on the wire: three NANDs make an OR", statement: "Self-invert each input — $a' = \\mathrm{NAND}(a, a)$, $b' = \\mathrm{NAND}(b, b)$ — then NAND the two complements. Claim: the output is exactly $a + b$ on all four rows.", steps: [
    { label: 'Write the final gate out', formula: "\\mathrm{NAND}(a', b') = (a' \\cdot b')'", explanation: "A NAND is an AND plus a complement: the output is the complement of the product on its pins." },
    { label: 'De Morgan, AND side (T5)', formula: "(a' \\cdot b')' = a'' + b''", explanation: "Seat 2.2's $(xy)' = x' + y'$ breaks a complemented product into a sum of complements." },
    { label: 'Involution (T3)', formula: "a'' + b'' = a + b", explanation: "$(x')' = x$ cancels each double prime, collapsing $a''$ to $a$ and $b''$ to $b$." },
  ], result: "$\\mathrm{NAND}(a', b') = a + b$ — three NANDs realize OR, engine-confirmed on all four rows: the OR column [0, 1, 1, 1] row for row." },

  { kind: 'figure', caption: "NAND universality by construction. NOT from one NAND (both pins tied to x). AND from two: NAND, then self-invert. OR from three: invert each input, then NAND the complements — De Morgan on the wire. Every box is a NAND gate; amber tags name the tricks.", svg: dld24UnivSvg() },

  { kind: 'para', text: "NOR runs the same movie in a mirror. Tie both pins: $\\mathrm{NOR}(x, x) = (x + x)' = x'$ — one inverter, by dual idempotence $x + x = x$. Chain two: $\\mathrm{NOR}(a, b)$ hands back $(a + b)'$, and self-inverting that wire returns $a + b$ — OR from two NORs. Three gates reprise the AND trick from the far side: $\\mathrm{NOR}(a', b') = (a' + b')' = ab$. Every NAND construction has a NOR twin with AND and OR exchanged — duality wearing a solder mask." },

  { kind: 'table', caption: 'The two universal families priced gate by gate — every construction engine-verified; the recipes mirror each other.', head: ['operator', 'NAND recipe', 'cost', 'NOR recipe', 'cost'], rows: [
    ["NOT — x'", 'tie inputs: NAND(x, x)', '1', 'tie inputs: NOR(x, x)', '1'],
    ['AND — ab', 'NAND(a, b), then self-invert', '2', "invert both inputs, then NOR(a', b')", '3'],
    ['OR — a + b', "invert both inputs, then NAND(a', b')", '3', 'NOR(a, b), then self-invert', '2'],
  ] },

  { kind: 'example', title: 'Illustration 2. Build OR from three NANDs and verify row (1, 0) by hand', steps: [
    "Take the recipe: self-invert each input — $\\mathrm{NAND}(a, a) = a'$, $\\mathrm{NAND}(b, b) = b'$ — then NAND the complements.",
    "So, at row $(a, b) = (1, 0)$: $\\mathrm{NAND}(1, 1) = 0$, so $a' = 0$; and $\\mathrm{NAND}(0, 0) = 1$, so $b' = 1$.",
    "Now, the final gate computes $\\mathrm{NAND}(0, 1) = (0 \\cdot 1)' = 1$ — and $a + b$ at row (1, 0) is $1 + 0 = 1$. Match.",
    "Check row $(0, 0)$: both inverters output 1, so the final gate computes $\\mathrm{NAND}(1, 1) = 0$ — the OR column's lone 0.",
    "Hence three NANDs reproduce the OR column [0, 1, 1, 1] row for row — De Morgan's $(a' \\cdot b')' = a + b$ on the wire, engine-confirmed on all four rows.",
  ], answer: "OR from three NANDs: NAND(a, a), NAND(b, b), then NAND(a', b') — hand-checked at rows (1, 0) and (0, 0), engine-verified on all four." },

  { kind: 'para', text: "XOR keeps its own counsel — its complement is XNOR, a fellow shelf member, not an AND/OR construction — and its gate form yields only to cleverness: the classic four-NAND network. Let $n_1 = \\mathrm{NAND}(a, b)$, $n_2 = \\mathrm{NAND}(a, n_1)$, $n_3 = \\mathrm{NAND}(n_1, b)$, and $\\mathrm{out} = \\mathrm{NAND}(n_2, n_3)$. The table chases the signals: out lands on [0, 1, 1, 0], the XOR column, every time — engine-verified. It is a first taste of gate-level design." },

  { kind: 'table', caption: "The classic 4-NAND XOR: n1 = NAND(a, b), n2 = NAND(a, n1), n3 = NAND(n1, b), out = NAND(n2, n3) — out equals a ⊕ b on all four rows, engine-verified.", head: ['a', 'b', 'n1', 'n2', 'n3', 'out', 'a ⊕ b'], rows: [
    ['0', '0', '1', '1', '1', '0', '0'],
    ['0', '1', '1', '1', '0', '1', '1'],
    ['1', '0', '1', '0', '1', '1', '1'],
    ['1', '1', '0', '1', '1', '0', '0'],
  ] },

  { kind: 'para', text: "Now the receipt. Take $F = xy + x'z$ — seat 2.3's standard-form witness, column $[0, 1, 0, 1, 0, 0, 1, 1]$ — and rebuild it with nothing but NANDs, gate by gate. The engine's pinned ledger: $x'$ costs 1 NAND, $xy$ costs 2, $x'z$ costs 2, the final OR costs 3 — eight in all, against four for the mixed-symbol SOP network (2 AND + 1 OR + 1 NOT). That 8 is honest for **one counting scheme**, the literal translation that never shares circuitry; Illustration 3 walks it term by term. Counts matter because packages sell gates four at a time. A 7400 quad holds four two-input NANDs, so eight gates buy two packages with nothing to spare." },

  { kind: 'example', title: "Illustration 3. Price F = xy + x'z as a pure-NAND network, gate by gate", steps: [
    "Take $F = xy + x'z$ and allow nothing but NANDs; translate one operator at a time, keeping a running total.",
    "So, the inverter: $x' = \\mathrm{NAND}(x, x)$ — one gate. Total: 1.",
    "Now, $xy$: NAND it, then self-invert — two gates. Total: 3.",
    "Now, $x'z$ the same way — two more gates. Total: 5.",
    "Now, the top-level OR by the three-gate recipe: self-invert each term, then one NAND on top — three gates. Total: 8.",
    "Check the honesty: the scheme never shares wires — the $(xy)'$ from step 3 is recomputed inside step 5. Wiring the top NAND straight onto the $(xy)'$ and $(x'z)'$ outputs already on the board needs only 4 NANDs; that redesign is chapter 3's opening move.",
    "Hence 8 NANDs — $1 + 2 + 2 + 3$, the engine's pinned count — two full 7400 quads with nothing to spare; a six-gate design would bank two spares. Counts are felt modulo four.",
  ], answer: "8 NAND gates: 1 for x', 2 for xy, 2 for x'z, 3 for the final OR — one honest counting scheme, two full quad packages." },

  { kind: 'callout', tone: 'exam', title: 'Exam — the gate-count question', text: "Gate-count questions are staples of the GATE paper's digital section: 'how many two-input NAND gates are needed to realize …?' Memorize the pinned answers — NOT 1, AND 2, OR 3, XOR 4, and the NOR mirror NOT 1, OR 2, AND 3. Two cautions. First, state your scheme: the literal translation of $xy + x'z$ costs 8, a shared-signal redesign 4. Second, read the gate width: the one-gate NOT is legal because tied-input inversion exists." },

  { kind: 'terms', items: [
    { term: 'Universal gate', def: "A gate whose copies alone can build every one of the sixteen census functions; NAND and NOR are the shelf's two universal members." },
    { term: 'Tied-input inversion', def: "One signal tied to both input pins: NAND(x, x) = x' and NOR(x, x) = x' — the one-gate inverter of each universal family." },
    { term: 'Gate-count census', def: "How many copies of a chosen gate a network needs, under a stated counting scheme; for F = xy + x'z the gate-by-gate NAND translation pins at 8." },
  ] },

  { kind: 'heading', text: 'The XOR Identities and the Parity Thread' },

  { kind: 'para', text: "XOR owns four private identities, every one engine-verified: $x ⊕ 0 = x$, $x ⊕ 1 = x'$, $x ⊕ x = 0$, $x ⊕ x' = 1$. Read them as wiring instructions. A 0 on one pin makes the gate a wire. A 1 makes it an inverter. A signal XORed with itself grounds to 0. A signal XORed with its complement pulls to 1. Two of the four are constant generators — XOR manufactures both logic values with no power symbol in sight." },

  { kind: 'table', caption: "XOR's private identities — engine-verified; together they make the gate a switch between pass and complement.", head: ['identity', 'reading', 'hardware meaning'], rows: [
    ['x ⊕ 0 = x', 'zero passes x through', 'the gate acts as a wire'],
    ["x ⊕ 1 = x'", 'one complements x', 'the gate acts as an inverter'],
    ['x ⊕ x = 0', 'a signal cancels itself', 'a constant-0 source'],
    ["x ⊕ x' = 1", 'a signal and its complement disagree on every row', 'a constant-1 source'],
  ] },

  { kind: 'para', text: "Hold one input at a control value $c$, and let the other carry the data $x$. When $c = 0$, the gate passes $x$ untouched. When $c = 1$, it delivers $x'$. One operand decides; the other obeys. That is a one-bit switch between copy and complement — the **controlled inverter**. A half adder's sum bit is exactly $a ⊕ b$, and complement-on-command lets an adder-subtractor add or subtract without duplicating hardware." },

  { kind: 'para', text: "Chain the operator and a bigger pattern appears. On all eight rows the engine verifies that $a ⊕ b ⊕ c = 1$ exactly when the number of ones is odd — rows 001, 010, 100, 111 — and 0 on the four even rows. That is **parity**. You have met it already: chapter 1's parity bit is this same $⊕$, chained across a data word so a receiver can catch any single flipped bit. Chapter 4 computes wide parity with these chains; chapter 3's maps will meet $⊕$ again as a checkerboard pattern." },

  
  { kind: 'terms', items: [
    { term: 'Controlled inverter', def: "An XOR with one input held as control c: the output is x when c = 0 and x' when c = 1 — one operand decides, the other obeys." },
    { term: 'Parity function', def: "A chain a ⊕ b ⊕ c ⊕ … that outputs 1 exactly when an odd number of inputs are 1; the operator behind chapter 1's parity bit." },
    { term: 'Difference detector', def: 'XOR, by its column [0, 1, 1, 0]: it answers 1 exactly where its inputs differ; XNOR, [1, 0, 0, 1], is the agree twin.' },
  ] },

  { kind: 'heading', text: 'One Gate, Two Names: Positive and Negative Logic' },

  { kind: 'para', text: "Everything so far assumed the obvious naming: logic 1 is the higher voltage, 0 the lower. But that is a convention, not a law. Here is a home picture: two friends may agree that heads means yes on a coin toss. Nothing stops them from agreeing that tails means yes instead — the coin never changed, only the naming. A physical gate maps voltage levels; its datasheet speaks of H and L, never of 0 and 1. The designer chooses which level to call 1. **Positive logic** names H as 1; **negative logic** names L as 1. The choice changes which operator the same silicon implements: a device that is AND under positive logic is OR under negative — De Morgan dressed in wire conventions." },

  { kind: 'callout', tone: 'definition', title: 'Definition — positive and negative logic', text: "**Positive logic** maps H to 1 and L to 0; **negative logic** maps L to 1 and H to 0. In five-year-old words: the chip only ever says High or Low, and you choose which word earns the name 1. To re-read a gate under the other convention, reverse its truth column (row labels swap names) and complement it (output names swap too): [0, 0, 0, 1] becomes [0, 1, 1, 1]. Hence AND ↔ OR, NAND ↔ NOR, XOR ↔ XNOR — while NOT and the buffer, defined by levels rather than names, keep their identities. This shelf's symbols are positive-logic unless stated otherwise." },

  { kind: 'table', caption: 'One physical device — output High only when both inputs are High — read under both conventions: AND in positive logic, OR (after the row re-sort) in negative.', head: ['input A', 'input B', 'output', 'positive (H = 1)', 'negative (L = 1)'], rows: [
    ['L', 'L', 'L', 'x y = 00 → F = 0', 'x y = 11 → F = 1'],
    ['L', 'H', 'L', 'x y = 01 → F = 0', 'x y = 10 → F = 1'],
    ['H', 'L', 'L', 'x y = 10 → F = 0', 'x y = 01 → F = 1'],
    ['H', 'H', 'H', 'x y = 11 → F = 1', 'x y = 00 → F = 0'],
  ] },

  { kind: 'derivation', title: 'Worked example — one device, two operators', statement: 'A datasheet specifies a device by levels: output H exactly when both inputs are H, L otherwise. What operator does this silicon implement under each naming convention?', steps: [
    { label: 'Write the physical table', formula: "\\text{LL}, \\text{LH}, \\text{HL} \\to \\text{L}; \\quad \\text{HH} \\to \\text{H}", explanation: 'The device is specified entirely in levels, not 0s and 1s — the rest is naming.' },
    { label: 'Positive reading (H = 1)', formula: "00, 01, 10 \\to 0; \\quad 11 \\to 1", explanation: 'Name H as 1: the rows become logic rows in the same order, output column [0, 0, 0, 1] — 1 exactly at row 11. An AND gate.' },
    { label: 'Negative reading (L = 1)', formula: "11, 10, 01 \\to 1; \\quad 00 \\to 0", explanation: 'Name L as 1 instead: every signal swaps its name, so the rows carry the labels 11, 10, 01, 00 top to bottom, each output flipping.' },
    { label: 'Re-sort into standard row order', formula: "00 \\to 0; \\quad 01, 10, 11 \\to 1", explanation: 'Truth tables list rows ascending 00, 01, 10, 11 — flip the order: the column reads [0, 1, 1, 1], 0 exactly at row 00. An OR gate.' },
  ], result: "Positive logic reads the device as AND [0, 0, 0, 1]; negative logic reads OR [0, 1, 1, 1] — one piece of silicon, two operators, De Morgan guaranteeing the pairing." },

  { kind: 'para', text: "The pairing generalizes because De Morgan forces it. Complement AND's column [0, 0, 0, 1] and NAND's [1, 1, 1, 0] appears. Do the same to OR's column and NOR's [1, 0, 0, 0] appears. Reverse-and-complement — the naming swap's full effect — turns AND into OR and XOR's [0, 1, 1, 0] into XNOR's [1, 0, 0, 1]. Under negative logic the shelf trades partners: the physical AND is sold as an OR, the NAND as a NOR. The moral is one line long: never mix naming conventions on one board." },

  { kind: 'callout', tone: 'warn', title: 'Warn — the convention trap', text: "Datasheets and exam statements do not always announce their convention, and the operator a 'gate' implements flips silently with it. Three defenses. Fix one convention per system — mixed names make the De Morgan bookkeeping unreadable. Translate mechanically — reverse-and-complement the column: [0, 0, 0, 1] becomes [0, 1, 1, 1]. Memorize the classic pairings — a positive-logic NAND is a negative-logic NOR, a favorite one-marker. The silicon never changed; only its name did." },

  { kind: 'para', text: "Universality is proved, XOR's identities are banked, and the naming conventions are on the table — the logic of the gate census is complete. What remains is the hardware story promised at the start: the integrated-circuit families — TTL, ECL and CMOS — that packaged these gates by the billion. The catalogs famously bet on NAND first. One family even runs both High and Low below zero volts. Chapter 3 then takes up minimization — fewer and cheaper gates, from a shelf this lesson has stocked and priced." },
]

// ----- part-dld24-c.ts -----
// ---------------------------------------------------------------------------
// Solution-figure builders — self-contained design-system SVGs (CS-19, seat 2.4, part c)
// ---------------------------------------------------------------------------

function dld24XorNandSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669', danger = '#dc2626'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const t = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const wire = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.5"/>`
  const gate = (x: number, y: number, tag: string): string => {
    const cy = y + 20
    return `<rect x="${x}" y="${y}" width="64" height="40" rx="5" fill="${accent}" fill-opacity="0.12" stroke="${ink}" stroke-width="1.5"/>` +
      `<circle cx="${x + 68.5}" cy="${cy}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>` +
      t(x + 32, cy + 4, 'NAND', ink, '600') +
      t(x + 2, y - 7, tag, muted)
  }
  const parts: string[] = []
  parts.push(t(16, 26, 'XOR from four NAND gates — the engine-verified construction', ink, '700', 'start', 13))
  // input rails a (y 90) and b (y 180), branching at x 110
  parts.push(wire(28, 90, 110, 90))
  parts.push(wire(110, 90, 110, 70))
  parts.push(wire(110, 70, 280, 70))
  parts.push(wire(110, 90, 110, 130))
  parts.push(wire(110, 130, 150, 130))
  parts.push(wire(28, 180, 110, 180))
  parts.push(wire(110, 180, 110, 150))
  parts.push(wire(110, 150, 150, 150))
  parts.push(wire(110, 180, 110, 210))
  parts.push(wire(110, 210, 280, 210))
  parts.push(t(28, 77, 'a', ink, '600'))
  parts.push(t(28, 167, 'b', ink, '600'))
  // the four NAND gates (bubble on each output marks the built-in complement)
  parts.push(gate(150, 120, 'G1'))
  parts.push(gate(280, 60, 'G2'))
  parts.push(gate(280, 180, 'G3'))
  parts.push(gate(420, 120, 'G4'))
  // n1 fans out from G1 into G2 and G3
  parts.push(wire(223, 140, 250, 140))
  parts.push(wire(250, 140, 250, 90))
  parts.push(wire(250, 90, 280, 90))
  parts.push(wire(250, 140, 250, 190))
  parts.push(wire(250, 190, 280, 190))
  // n2 and n3 feed the final gate
  parts.push(wire(353, 80, 400, 80))
  parts.push(wire(400, 80, 400, 130))
  parts.push(wire(400, 130, 420, 130))
  parts.push(wire(353, 200, 400, 200))
  parts.push(wire(400, 200, 400, 150))
  parts.push(wire(400, 150, 420, 150))
  // output wire with arrowhead
  parts.push(wire(493, 140, 566, 140))
  parts.push(`<polygon points="566,135.5 575,140 566,144.5" fill="${ink}"/>`)
  // junction dots where rails branch
  for (const [jx, jy] of [[110, 90], [110, 180], [250, 140]]) {
    parts.push(`<circle cx="${jx}" cy="${jy}" r="2.5" fill="${accent}"/>`)
  }
  // signal labels: inputs ink, intermediates warn, output accent
  parts.push(t(236, 131, 'n1', warn, '600'))
  parts.push(t(376, 71, 'n2', warn, '600'))
  parts.push(t(376, 217, 'n3', warn, '600'))
  parts.push(t(528, 128, 'out = a ⊕ b', accent, '600'))
  // truth annotation panel
  parts.push(`<rect x="20" y="238" width="120" height="92" rx="6" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1"/>`)
  parts.push(`<line x1="30" y1="262" x2="130" y2="262" stroke="${accent2}" stroke-width="1" opacity="0.5"/>`)
  parts.push(t(44, 256, 'a', muted, '600'))
  parts.push(t(62, 256, 'b', muted, '600'))
  parts.push(t(78, 256, '|', muted))
  parts.push(t(96, 256, 'out', muted, '600'))
  const rows: Array<[string, string, string]> = [['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '0']]
  rows.forEach((r, k) => {
    const ry = 274 + k * 16
    parts.push(t(44, ry, r[0], muted))
    parts.push(t(62, ry, r[1], muted))
    parts.push(t(78, ry, '|', muted))
    parts.push(t(96, ry, r[2], r[2] === '1' ? accent : muted, r[2] === '1' ? '600' : 'normal'))
  })
  // worked check and closing notes
  parts.push(t(160, 264, 'Check row 11: n1 = NAND(1, 1) = 0, n2 = NAND(1, 0) = 1,', ink, '600', 'start'))
  parts.push(t(160, 284, 'n3 = NAND(0, 1) = 1, so out = NAND(1, 1) = 0 — and 1 ⊕ 1 = 0 ✓', success, '600', 'start'))
  parts.push(t(160, 306, 'the chain pins the XOR column [0, 1, 1, 0] on rows 00, 01, 10, 11', muted, 'normal', 'start'))
  parts.push(t(160, 326, 'four NANDs, one family — XOR without any other symbol', accent2, '600', 'start'))
  return `<svg viewBox="0 0 640 340" role="img" aria-label="Four-NAND XOR construction: input rails a and b feed gate G1, a NAND producing n1; n1 with a feeds G2 producing n2; n1 with b feeds G3 producing n3; gate G4 NANDs n2 and n3 to produce out equal to a XOR b; the truth annotation reads a and b against out over rows 00, 01, 10, 11 as 0, 1, 1, 0; the worked check shows row 11 giving n1 = 0, n2 = 1, n3 = 1 and out = 0" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

function dld24IcSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669', danger = '#dc2626'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const t = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const vx = (v: number): number => 200 + v * 65 // volts → pixels, 0 V at x 200
  const parts: string[] = []
  parts.push(t(16, 26, 'IC families — typical H and L levels', ink, '700', 'start', 13))
  parts.push(t(632, 26, 'series: TTL 5400/7400 · ECL 10000 · CMOS 4000', muted, 'normal', 'end'))
  parts.push(t(16, 44, 'shared voltage axis −2 V to +6 V · typical values, not guaranteed rails', muted, 'normal', 'start'))
  // faint gridlines at each volt; the 0 V reference drawn stronger and dashed
  for (let v = -2; v <= 6; v++) {
    if (v === 0) continue
    parts.push(`<line x1="${vx(v)}" y1="54" x2="${vx(v)}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.22"/>`)
  }
  parts.push(`<line x1="${vx(0)}" y1="54" x2="${vx(0)}" y2="300" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>`)
  // axis and labeled ticks
  parts.push(`<line x1="62" y1="300" x2="598" y2="300" stroke="${ink}" stroke-width="1.5"/>`)
  for (let v = -2; v <= 6; v++) {
    parts.push(`<line x1="${vx(v)}" y1="300" x2="${vx(v)}" y2="306" stroke="${ink}" stroke-width="1.2"/>`)
    parts.push(t(vx(v), 320, v === 0 ? '0 V' : v < 0 ? `−${-v}` : `${v}`, muted))
  }
  // family lane labels
  parts.push(t(16, 74, 'TTL', ink, '700', 'start', 13))
  parts.push(t(16, 142, 'ECL', ink, '700', 'start', 13))
  parts.push(t(16, 210, 'CMOS', ink, '700', 'start', 13))
  // TTL: H 3.5 V, L 0.2 V at Vcc = 5 V — bars run right of 0 V
  parts.push(`<rect x="${vx(0)}" y="62" width="${vx(3.5) - vx(0)}" height="16" rx="3" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"/>`)
  parts.push(t(vx(3.5) + 8, 74, 'H ≈ 3.5 V', ink, '600', 'start'))
  parts.push(`<rect x="${vx(0)}" y="88" width="${vx(0.2) - vx(0)}" height="16" rx="3" fill="${warn}" fill-opacity="0.18" stroke="${warn}" stroke-width="1.2"/>`)
  parts.push(t(vx(0.2) + 8, 100, 'L ≈ 0.2 V · Vcc = 5 V', ink, '600', 'start'))
  // ECL: H −0.8 V, L −1.6 V — bars drawn honestly left of 0 V
  parts.push(`<rect x="${vx(-0.8)}" y="130" width="${vx(0) - vx(-0.8)}" height="16" rx="3" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"/>`)
  parts.push(t(vx(-0.8) - 8, 142, 'H ≈ −0.8 V', ink, '600', 'end'))
  parts.push(`<rect x="${vx(-1.6)}" y="156" width="${vx(0) - vx(-1.6)}" height="16" rx="3" fill="${warn}" fill-opacity="0.18" stroke="${warn}" stroke-width="1.2"/>`)
  parts.push(t((vx(-1.6) + vx(0)) / 2, 168, 'L ≈ −1.6 V', ink, '600'))
  parts.push(t(vx(-1.6), 190, 'negative rails — both levels sit below 0 V', muted, 'normal', 'start'))
  // CMOS: H = VDD as a shaded band 3…15 V, clipped at the +6 V axis edge; L = 0 V
  parts.push(`<rect x="${vx(3)}" y="196" width="${vx(6) - vx(3)}" height="20" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.2"/>`)
  parts.push(t(vx(3) + 8, 210, 'H = VDD (3 … 15 V)', ink, '600', 'start'))
  parts.push(`<polygon points="${vx(6) - 2},197 ${vx(6) + 7},206 ${vx(6) - 2},215" fill="${accent}"/>`)
  parts.push(t(vx(6), 262, 'band runs on to 15 V — clipped at the +6 V axis edge', muted, 'normal', 'end'))
  parts.push(`<circle cx="${vx(0)}" cy="232" r="4" fill="${warn}"/>`)
  parts.push(t(vx(0) + 12, 236, 'L = 0 V', ink, '600', 'start'))
  // honesty note
  parts.push(t(16, 332, 'typical values — datasheet levels vary by series, load and temperature', muted, 'normal', 'start'))
  return `<svg viewBox="0 0 640 340" role="img" aria-label="IC family comparison chart on a shared voltage axis from −2 V to +6 V with ticks at each volt: TTL typical high bar runs to 3.5 V and typical low bar to 0.2 V at Vcc 5 V; ECL typical high bar runs to −0.8 V and typical low bar to −1.6 V, both left of the zero line on negative rails; CMOS typical high is a VDD band from 3 V to 15 V, clipped at the +6 V axis edge with a continuation chevron, and typical low sits at 0 V; series noted as TTL 5400/7400, ECL 10000 and CMOS 4000" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.4 · The Gate Census and the IC Families — part c (final third)
// ---------------------------------------------------------------------------

function dld24XorIdentitySvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  // ---- left: the four identities ------------------------------------------
  p.push(txt(16, 32, 'The four XOR identities — engine-verified', ink, '600', 'start', 13))
  const ids = [
    { f: 'x ⊕ 0', vals: ['0', '1'], read: 'passes x' },
    { f: 'x ⊕ 1', vals: ['1', '0'], read: 'flips x' },
    { f: 'x ⊕ x', vals: ['0', '0'], read: 'always 0' },
    { f: "x ⊕ x'", vals: ['1', '1'], read: 'always 1' },
  ]
  const cxs = [52, 124, 196, 268]
  ids.forEach((id, i) => {
    const cx = cxs[i]
    p.push(`<rect x="${cx - 34}" y="48" width="68" height="112" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1"/>`)
    p.push(txt(cx, 68, id.f, accent, '600', 'middle', 13))
    p.push(txt(cx - 14, 88, 'x', muted, '600'))
    p.push(txt(cx + 14, 88, 'F', muted, '600'))
    p.push(txt(cx - 14, 108, '0', ink))
    p.push(txt(cx - 14, 130, '1', ink))
    p.push(txt(cx + 14, 108, id.vals[0], id.vals[0] === '1' ? accent : muted, id.vals[0] === '1' ? '600' : 'normal'))
    p.push(txt(cx + 14, 130, id.vals[1], id.vals[1] === '1' ? accent : muted, id.vals[1] === '1' ? '600' : 'normal'))
    p.push(txt(cx, 150, id.read, muted))
  })
  // ---- left: the controlled inverter --------------------------------------
  p.push(`<rect x="18" y="180" width="284" height="96" rx="6" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1"/>`)
  p.push(txt(160, 202, 'The controlled inverter — x ⊕ c', ink, '600', 'middle', 13))
  p.push(txt(160, 228, 'c = 0 → out = x (pass)', muted))
  p.push(txt(160, 252, "c = 1 → out = x' (flip)", accent, '600'))
  p.push(txt(160, 300, 'the switch inside every adder of ch.4', muted))
  // ---- divider -------------------------------------------------------------
  p.push(`<line x1="310" y1="24" x2="310" y2="310" stroke="${muted}" stroke-width="1" stroke-opacity="0.35"/>`)
  // ---- right: the parity grid ----------------------------------------------
  p.push(txt(472, 32, 'a ⊕ b ⊕ c — parity on three bits', ink, '600', 'middle', 13))
  const cols = [340, 376, 412, 458, 524, 588]
  const heads = ['a', 'b', 'c', 'a ⊕ b', 'a ⊕ b ⊕ c', 'ones']
  heads.forEach((h, i) => p.push(txt(cols[i], 56, h, muted, '600')))
  const rows = [
    ['0', '0', '0', '0', '0', '0'],
    ['0', '0', '1', '0', '1', '1'],
    ['0', '1', '0', '1', '1', '1'],
    ['0', '1', '1', '1', '0', '2'],
    ['1', '0', '0', '1', '1', '1'],
    ['1', '0', '1', '1', '0', '2'],
    ['1', '1', '0', '0', '0', '2'],
    ['1', '1', '1', '0', '1', '3'],
  ]
  rows.forEach((r, i) => {
    const y = 76 + i * 20
    if (r[4] === '1') p.push(`<rect x="318" y="${y - 13}" width="304" height="17" fill="${accent}" fill-opacity="0.10"/>`)
    r.forEach((v, j) => {
      let fill = ink
      let weight = 'normal'
      if (j === 4) {
        fill = v === '1' ? accent : muted
        weight = v === '1' ? '600' : 'normal'
      } else if (j === 5) {
        fill = v === '1' || v === '3' ? accent : muted
        weight = v === '1' || v === '3' ? '600' : 'normal'
      }
      p.push(txt(cols[j], y, v, fill, weight))
    })
  })
  p.push(txt(472, 244, '= 1 exactly where the ones count is odd', muted))
  p.push(txt(472, 262, "chapter 1's parity bit — this same operator, chained", muted))

  return `<svg viewBox="0 0 640 360" role="img" aria-label="Left: four mini truth checks of the XOR identities — x XOR 0 equals x, x XOR 1 equals x prime, x XOR x equals 0, x XOR x prime equals 1 — above a controlled-inverter panel reading c = 0 passes x and c = 1 flips it, the switch inside chapter 4 adders. Right: an eight-row parity grid for inputs a, b and c with columns a XOR b, a XOR b XOR c and the ones count; the highlighted odd rows 001, 010, 100 and 111 output 1." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks24c: Block[] = [
  { kind: 'heading', text: 'The IC Families: TTL, ECL and CMOS' },

  { kind: 'para', text: 'The census and the constructions have been pure logic — columns of 0s and 1s with no physics in sight. But a gate is a physical object. Seat 1.7\'s electronics floor showed how transistors carve two ranges out of a continuum of voltages, and seat 1.1\'s two-level idea named them H and L. Industry sells gates as integrated circuits, and every chip belongs to a family — a lineage fixed by its transistor technology and its voltage convention. The founding family is TTL, transistor–transistor logic. It is a bipolar technology. Its typical output levels are H = 3.5 V and L = 0.2 V at supply Vcc = 5 V. Its catalog, the 5400/7400 series, counts its wares in part numbers: the 7400 is a quad 2-input NAND — four NANDs in one package — and the 7404 is a hex inverter, six inverters per package. "Typical" does honest work throughout: representative levels, not rails, and datasheets vary.' },

  { kind: 'para', text: 'Two rival families price the same eight gates differently. ECL, emitter-coupled logic, refuses to let its transistors saturate — that is the secret of its speed, and ECL is the fastest of the three. It pays with a negative supply: typical H = −0.8 V and L = −1.6 V, both below ground on negative rails. Its catalog is the 10000 series, whose 10102 is a quad 2-input NOR. CMOS, complementary metal-oxide-semiconductor logic, builds gates from field-effect transistor pairs that draw almost no current at rest. Its convention is the cleanest possible: H = VDD and L = 0 V, with VDD anywhere from 3 V to 15 V. The 4000 series is CMOS\'s catalog, and its near-zero static power lets it pack gates at densities the bipolar families cannot reach.' },

  { kind: 'table', caption: 'The three IC families side by side: typical output levels (honest typicals, not rails), supply, and the pinned series chips.', head: ['family', 'typical H', 'typical L', 'supply', 'example series chips'], rows: [
    ['TTL', '3.5 V', '0.2 V', 'Vcc = 5 V', '5400/7400 series — 7400 quad 2-input NAND, 7404 hex inverter'],
    ['ECL', '−0.8 V', '−1.6 V', 'negative rails', '10000 series — 10102 quad 2-input NOR'],
    ['CMOS', 'VDD', '0 V', 'VDD = 3–15 V', '4000 series'],
  ] },

  { kind: 'para', text: 'Why do three families coexist? Each sells a different mix of speed, power and density: ECL for speed, CMOS for density and low power, TTL the workhorse middle — dependable and everywhere. Chapter 1\'s noise margins explain why the H–L gap in the table is not decoration. A receiver must decide 1 or 0 from a voltage the wiring has degraded; the wider the gap, the more noise it tolerates before a 1 is misread as a 0. TTL\'s gap is 3.5 − 0.2 = 3.3 V — comfortable. ECL\'s is −0.8 − (−1.6) = 0.8 V — barely a volt, the price of speed. CMOS\'s gap is the whole VDD, from 3 V to 15 V — which is why CMOS rules noisy environments. And what a design pays per gate is what chapter 3 drives down: minimization deletes product terms, each deleted term a chip never bought.' },

  { kind: 'callout', tone: 'historical', title: 'Historical — the 7400 dynasty, and CMOS\'s slow victory', text: 'The 7400 series arrived in the mid-1960s and became the dynasty of small-scale logic. For roughly two decades "74-series" meant TTL itself, and the chip heading its catalog was a quad 2-input NAND — not an inverter, not an AND. That is universality made market: a NAND catalog needs no other symbol, and the 10102 mirrors it in ECL — a quad NOR heading the 10000 series. CMOS\'s 4000 series began as the slow, tolerant newcomer. But density and power compounded each process generation until CMOS took the whole industry — every modern processor is CMOS, and the universal pair had led each dynasty\'s catalog all along.' },

  { kind: 'terms', items: [
    { term: 'TTL', def: 'Transistor–transistor logic — the bipolar family with typical levels H = 3.5 V, L = 0.2 V at Vcc = 5 V; catalog the 5400/7400 series (7400 quad 2-input NAND, 7404 hex inverter).' },
    { term: 'ECL', def: 'Emitter-coupled logic — the fastest family, transistors never saturating; typical levels H = −0.8 V, L = −1.6 V on negative rails; catalog the 10000 series (10102 quad 2-input NOR).' },
    { term: 'CMOS', def: 'Complementary metal-oxide-semiconductor logic — typical levels H = VDD, L = 0 V, VDD 3–15 V; near-zero static power and the highest density; catalog the 4000 series.' },
  ] },

  { kind: 'callout', tone: 'exam', title: 'GATE CS: the census, the constructions and the typicals are exam facts', text: 'GATE\'s Digital Logic section drills this lesson cold: census arithmetic (2 + 2 + 2 + 10 rows realizing 8 operators), the gate columns, universality with its counts (NOT 1, AND 2, OR 3 from NANDs, plus the NOR mirror), the 4-NAND XOR, parity chains. The IC facts arrive as match-the-following: 7400 to quad 2-input NAND, 7404 to hex inverter, 10102 to quad 2-input NOR, 4000 to CMOS. Recall the typicals as a triple — TTL 3.5/0.2 V at 5 V, ECL −0.8/−1.6 V, CMOS VDD/0 with VDD 3–15 V — and the gap arithmetic (3.3 V versus 0.8 V) comes free. Counting classic: price $xy + x\'z$ as NANDs (8).' },

  { kind: 'para', text: 'The lesson opened with a count — sixteen functions — and closes with three families selling eight of them. Sixteen become eight operators. The operators become eight gate symbols. The universal pair locks any circuit to one symbol. And the IC families put the symbols in catalogs with part numbers. Seat 2.3\'s canonical forms are the bridge onward: chapter 3 will take a $Σ$-list, minimize it, and buy the smallest network of 7400s or 4000-series chips that realizes it — the algebra finally meeting the invoice. Checkpoint first: five questions, then exercises that build, count and price.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Here is a sorting game. The census of sixteen two-variable functions sorts its rows into families — which sorting is the engine-pinned one?',
      options: [
        '8 constants and 8 operators — half the columns ignore their inputs',
        '4 constants, 4 transfers, 4 complements, 4 operators — four even families of four',
        '2 constants, 2 transfers, 2 complements and 10 binary-operator functions realizing 8 distinct operators',
        '6 constants, 2 transfers, 2 complements and 6 operators — most columns pinned to a fixed value',
        '16 binary-operator functions — every column genuinely combines both inputs',
      ],
      answer: 2,
      explain: 'The pinned arithmetic: 2 + 2 + 2 + 10 = 16 — constants F0, F15; transfers F2, F4; complements F10, F12; ten operator rows realizing 8 operators (inhibition and implication take two rows, the six gate operators one each). Option 0 invents constants — only Null and Identity ignore their inputs. Option 1\'s split is false: transfers and complements have two rows each. Option 3 needs six constant columns; the table admits two. Option 4 forgets transfers and complements, which relay or negate one input.',
    },
    {
      q: 'NAND is universal: NOT, AND and OR can each be built from NAND gates alone. Can you spot the correct OR construction and its gate count?',
      options: [
        'a single NAND reading $a$ and $b$ — 1 gate, since NAND already equals OR',
        'NAND($a$,$a$) and NAND($b$,$b$) to invert each input, then a NAND of the two results — 3 gates',
        'NAND($a$,$b$), then that output NANDed with itself — 2 gates',
        'two NANDs sharing one input, their outputs wired together — 2 gates',
        'the four-gate chain $n_1 = \\mathrm{NAND}(a,b)$, $n_2 = \\mathrm{NAND}(a,n_1)$, $n_3 = \\mathrm{NAND}(n_1,b)$, $\\mathrm{NAND}(n_2,n_3)$ — 4 gates',
      ],
      answer: 1,
      explain: 'Tie each input to itself — NAND($a$,$a$) $= a\'$, NAND($b$,$b$) $= b\'$ — then NAND the complements: $(a\'b\')\' = a + b$ by De Morgan; 3 gates, engine-verified. Option 0 swaps columns: NAND [1, 1, 1, 0] is 0 at row 11, OR [0, 1, 1, 1] at row 00. Option 2 is the AND construction — 2 gates, wrong operator. Option 3 shorts two outputs, not a legal network; two NANDs can only compose $ab$, $a\' + b$ or $a + b\'$, never OR. Option 4 is a true chain — of XOR, whose column [0, 1, 1, 0] it pins.',
    },
    {
      q: 'Three inputs feed the chain $a ⊕ b ⊕ c$. Which statement is the honest one?',
      options: [
        '$a ⊕ b ⊕ c = 1$ exactly when at least two inputs are 1',
        '$a ⊕ b ⊕ c = 1$ exactly when all three inputs are equal',
        '$a ⊕ b ⊕ c = 1$ exactly when exactly two inputs are 1',
        'the chain is undefined — $⊕$ is a two-input operator, so $a ⊕ b ⊕ c$ means nothing until brackets are added',
        '$a ⊕ b ⊕ c = 1$ exactly when an odd number of the inputs are 1 — one or three of them',
      ],
      answer: 4,
      explain: 'The parity fact, engine-verified on all eight rows: 1 at 001, 010, 100, 111 — one or three ones — and 0 elsewhere. Option 0 fails at 011: $0 ⊕ 1 ⊕ 1 = 0$ despite two ones. Option 1 fails at 000: all equal, output 0. Option 2 fails likewise — two ones is even, and even counts fold to 0 (at 110, $1 ⊕ 1 ⊕ 0 = 0$). Option 3 is refuted by associativity: either bracketing agrees on every row.',
    },
    {
      q: 'A device outputs H only when both inputs are H; positive logic (H = 1, L = 0) reads it as an AND gate. Under negative logic (H = 0, L = 1), which operator does it implement?',
      options: [
        'OR — a positive-logic AND is a negative-logic OR',
        'AND — a naming convention cannot change which operator a device implements',
        'NAND — swapping the names complements the output',
        'NOR — swapping the names complements the inputs and the output',
        'XOR — the two readings disagree on exactly two of the four rows',
      ],
      answer: 0,
      explain: 'Rename the level table: H out only on the physical pair (H, H) — named row 00, output 0 — and L elsewhere, now named 1. The named column is [0, 1, 1, 1], OR\'s, as De Morgan\'s $(xy)\' = x\' + y\'$ predicts when every name flips. Option 1 is the trap: physics is fixed, but an operator is its named truth table, and the names flipped. Option 2 is output complementation — NAND under the old names. Option 3 invents a double complement. Option 4 miscounts: on the same physical rows the readings disagree on all four.',
    },
    {
      q: 'The IC families and their series designations. Which ledger entry is honest?',
      options: [
        'TTL: typical H = 5 V and L = 0 V, the levels sitting at the supply rails — catalog the 4000 series',
        'ECL: typical H = +0.8 V and L = −0.8 V, straddling ground — catalog the 7400 series',
        'CMOS: H = VDD and L = 0 V, but VDD is pinned at exactly 5 V — catalog the 10000 series',
        'ECL: typical H = −0.8 V and L = −1.6 V on negative rails — catalog the 10000 series, whose 10102 is a quad 2-input NOR',
        'TTL: the 7400 is a hex inverter and the 7404 a quad 2-input NAND',
      ],
      answer: 3,
      explain: 'ECL\'s typicals both sit below zero — H = −0.8 V, L = −1.6 V — in the 10000 series, led by the 10102 quad 2-input NOR. Option 0 hands TTL CMOS\'s rail-to-rail levels (H = VDD, L = 0 V) and the 4000 designation; TTL\'s typicals are 3.5 V and 0.2 V at Vcc = 5 V, 5400/7400 series. Option 1 symmetrizes ECL about ground and assigns TTL\'s series number. Option 2 pins CMOS\'s VDD at 5 V (it tolerates 3–15 V) and hands CMOS ECL\'s series. Option 4 swaps the part numbers: 7400 is the quad NAND, 7404 the hex inverter.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Evaluate the four XOR identities $x ⊕ 0$, $x ⊕ 1$, $x ⊕ x$, $x ⊕ x\'$ at $x = 0$ and $x = 1$, then fold the chain $0 ⊕ 1 ⊕ 1 ⊕ 0 ⊕ 1$ with them, checking against the odd-count rule.',
          solution: [
            'Take the identities at both values: at $x = 0$ they give 0, 1, 0, 1; at $x = 1$ they give 1, 0, 0, 1.',
            'So, read them as rules: $x ⊕ 0 = x$ passes through, $x ⊕ 1 = x\'$ flips, $x ⊕ x = 0$ annihilates equal bits, $x ⊕ x\' = 1$ certifies complements.',
            'Now, fold left to right: $0 ⊕ 1 = 1$ (flip), $1 ⊕ 1 = 0$ (annihilate), $0 ⊕ 0 = 0$ (pass), $0 ⊕ 1 = 1$ (flip).',
            'Check by counting: three 1s — odd — and the parity rule, pinned for $a ⊕ b ⊕ c$ and extended by these identities, sends odd counts to 1.',
            'Hence $0 ⊕ 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1$, each step one of the four identities.',
          ],
          answer: '$0 ⊕ 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1$ — three ones, an odd count.',
          figures: [
            {
              caption: 'The four XOR identities as two-row checks (left): 0 passes x, 1 flips it, x cancels itself, x prime pins the output to 1 — the controlled inverter beneath. The parity grid (right): a ⊕ b ⊕ c over all eight rows, 1 exactly on the highlighted odd rows — the odd-count rule this exercise folds by hand.',
              svg: dld24XorIdentitySvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The four-NAND XOR construction runs $n_1 = \\mathrm{NAND}(a, b)$, $n_2 = \\mathrm{NAND}(a, n_1)$, $n_3 = \\mathrm{NAND}(n_1, b)$, $out = \\mathrm{NAND}(n_2, n_3)$. Evaluate all four signals on each input row and confirm it pins XOR\'s column [0, 1, 1, 0].',
          solution: [
            'Take the wiring: four NANDs, nothing else — $n_1$ reads $a$, $b$; $n_2$ reads $a$, $n_1$; $n_3$ reads $n_1$, $b$; the final gate reads $n_2$, $n_3$.',
            'Now, row 00: $n_1 = (0 · 0)\' = 1$, $n_2 = (0 · 1)\' = 1$, $n_3 = (1 · 0)\' = 1$, so $out = (1 · 1)\' = 0 = 0 ⊕ 0$.',
            'So, row 01: $n_1 = (0 · 1)\' = 1$, $n_2 = (0 · 1)\' = 1$, $n_3 = (1 · 1)\' = 0$, so $out = (1 · 0)\' = 1 = 0 ⊕ 1$.',
            'Now, row 10: $n_1 = (1 · 0)\' = 1$, $n_2 = (1 · 1)\' = 0$, $n_3 = (1 · 0)\' = 1$, so $out = (0 · 1)\' = 1 = 1 ⊕ 0$.',
            'Check row 11: $n_1 = (1 · 1)\' = 0$, $n_2 = (1 · 0)\' = 1$, $n_3 = (0 · 1)\' = 1$, so $out = (1 · 1)\' = 0 = 1 ⊕ 1$.',
            'Hence the output column is [0, 1, 1, 0] — XOR\'s pinned column, engine-verified, from four gates of one family.',
          ],
          answer: '$out = a ⊕ b$: the four-NAND chain produces [0, 1, 1, 0] over rows 00, 01, 10, 11 — the XOR column exactly.',
          figures: [
            {
              caption: 'The four-NAND XOR with signal annotations: gates G1–G4 chained as $n_1 = \\mathrm{NAND}(a,b)$, $n_2 = \\mathrm{NAND}(a,n_1)$, $n_3 = \\mathrm{NAND}(n_1,b)$, $out = \\mathrm{NAND}(n_2,n_3)$, with the truth annotation and row-11 check beneath.',
              svg: dld24XorNandSvg(),
            },
          ],
        },
        {
          q: 'Price $F = xy + x\'z$ twice: as the direct SOP network in mixed gate symbols, and as a pure-NAND network from the standard constructions (NOT = 1 NAND, AND = 2, OR = 3). State both counts and the moral.',
          solution: [
            'Take the SOP reading: one inverter for $x\'$, one AND per term, one OR to sum them — 4 gates (1 inverter + 2 AND + 1 OR).',
            'So, convert symbol by symbol: the inverter is one NAND with tied inputs; each AND is a NAND plus a self-inverting NAND, 2 apiece; the OR is the 3-gate construction.',
            'Now, tally: 1 (for $x\'$) + 2 (for $xy$) + 2 (for $x\'z$) + 3 (final OR) = 8 NAND gates.',
            'Check against the engine\'s census: the same network prices at 8 — one counting scheme, honestly labeled, since cleverer rewrites can shift it.',
            'Hence 4 mixed symbols become 8 single-family gates — a premium chapter 3\'s minimization trims.',
          ],
          answer: 'Mixed symbols: 4 gates (1 inverter + 2 AND + 1 OR); pure NAND: 8 (1 + 2 + 2 + 3).',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Tabulate the three families\' typical H and L levels with supplies and series examples, compute each typical H–L gap, rank the margins, and explain ECL\'s trade.',
          solution: [
            'Take the typicals as pinned: TTL 3.5 V and 0.2 V at Vcc = 5 V; ECL −0.8 V and −1.6 V on negative rails; CMOS VDD and 0 V, VDD from 3 V to 15 V.',
            'So, compute the gaps: TTL $3.5 − 0.2 = 3.3$ V; ECL $−0.8 − (−1.6) = 0.8$ V; CMOS $\\mathit{VDD} − 0 = \\mathit{VDD}$, from 3 V to 15 V.',
            'Now, rank: CMOS at 5 V or more is widest, TTL\'s 3.3 V the workhorse middle, ECL\'s 0.8 V the narrowest.',
            'Check the trade: ECL keeps its transistors unsaturated — hence fastest — while its levels crowd within 0.8 V, demanding careful interconnects. CMOS spends its supply range on margins and near-zero static power, winning density.',
            'Hence the trade census — ECL for speed, CMOS for density and low power, TTL the workhorse middle — with chapter 1\'s noise margins the reason the gap matters.',
          ],
          answer: 'Gaps: TTL 3.3 V, ECL 0.8 V, CMOS = VDD (3–15 V) — CMOS widest, TTL middle, ECL narrowest; ECL sells margin to buy speed.',
          figures: [
            {
              caption: 'The three families\' typical levels on a shared −2 V to +6 V axis: TTL 0 → 3.5 V (H) and 0 → 0.2 V (L) at Vcc = 5 V; ECL left of zero to −0.8 V and −1.6 V on negative rails; CMOS\'s H the VDD band 3–15 V, clipped at the axis edge; L = 0 V.',
              svg: dld24IcSvg(),
            },
          ],
        },
        {
          q: 'A device outputs H whenever at least one input is H. Show that positive logic (H = 1, L = 0) reads it as an OR while negative logic (H = 0, L = 1) reads the same device as an AND — the mirror of the lesson\'s pairing — verifying one physical pair under both.',
          solution: [
            'Take the level table: output H on the physical rows (H, H), (H, L) and (L, H), and L only on (L, L).',
            'So, under positive logic the named column over 00, 01, 10, 11 is [0, 1, 1, 1] — OR.',
            'Now, rename for negative logic: named row 00 is the physical (H, H), output H → 0; rows 01, 10 are (H, L), (L, H), still H → 0; row 11 is (L, L), output L → 1. The column is [0, 0, 0, 1] — AND.',
            'Check the pair (H, L): positive logic reads (1, 0), output 1 = OR(1, 0) ✓; negative logic reads (0, 1), output 0 = AND(0, 1) ✓ — one device, two operators.',
            'Hence the mirror pairing: a positive-logic OR is a negative-logic AND, as De Morgan\'s $(x + y)\' = x\'y\'$ predicts when every name flips.',
          ],
          answer: 'Positive logic reads it as OR, [0, 1, 1, 1]; negative logic reads the same device as AND, [0, 0, 0, 1] — the mirror pairing.',
        },
      ],
    },
  ] },
]

export const lesson24: Lesson = {
  id: 'dld-gate-census-ic-families',
  number: '2.4',
  title: 'The Gate Census and the IC Families',
  concepts: ['the 16 two-variable functions census', 'the gate family AND/OR/NOT/buffer/NAND/NOR/XOR/XNOR', 'NAND universality', 'NOR universality', 'the 4-NAND XOR', 'XOR identities and parity', 'positive vs negative logic', 'TTL/ECL/CMOS IC families', 'series designations'],
  objectives: ['census the 16 two-variable functions and name the 8 binary operators', 'verify NAND and NOR universality by construction', 'use the XOR identities and the parity extension', 'read the IC families\u2019 typical values honestly'],
  prerequisites: ['dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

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

export const chapter2: Chapter = {
  number: 2,
  slug: 'boolean-algebra-and-logic-gates',
  title: 'Boolean Algebra and Logic Gates',
  summary:
    'Two levels learned to reason in this chapter. First the law: switching algebra built from the axioms — Huntington\u2019s postulates, priced on example circuits. Then the craft: the basic theorems and the duality mirror. Then the vocabulary: Boolean functions and their truth tables, and the canonical and standard forms — minterms and maxterms, the exact words the Minimization chapter weaponizes. Then the physics: the gate census from AND/OR/NOT to XOR, and the IC families\u2019 real-world behaviour.',
  status: 'complete',
  lessons: [
    lesson21, lesson22, lesson23, lesson24, lesson2R,
  ],
  plannedLessons: [],
}
