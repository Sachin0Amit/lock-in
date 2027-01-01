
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
