import type { Block } from '../../../src/data/library/types'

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
