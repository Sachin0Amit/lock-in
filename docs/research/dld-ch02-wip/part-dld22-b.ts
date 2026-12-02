import type { Block } from '../../../src/data/library/types'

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
