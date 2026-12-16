import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.2 ‘Recurrences: Substitution,  */
/*  Tree, Master’ — part A: the tree-ledger SVG builder (DLD slate      */
/*  palette, absolute coordinates) + the first third of the lesson     */
/*  blocks (the opening, the substitution method in full, and the      */
/*  tree ledger).                                                      */
/* ------------------------------------------------------------------ */

/* Body figure — the tree ledger: the 4T(n/2) + n tree at n = 16 with
   the level sums and the leaf bank priced — 240 internal + 256 leaves
   = 496, the leaves dominating. */
function alg32TreeLedgerSvg(): string {
  const row = (y: number, label: string, detail: string, cost: string, w: number, green: boolean): string =>
    `<text x="100" y="${y + 19}" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">${label}</text>` +
    `<text x="116" y="${y + 19}" font-size="11.5" fill="#64748b">${detail}</text>` +
    `<rect x="330" y="${y}" width="${w}" height="32" rx="5" fill="${green ? '#059669' : '#2563eb'}" opacity="0.14"/>` +
    `<rect x="330" y="${y}" width="${w}" height="32" rx="5" fill="none" stroke="${green ? '#059669' : '#2563eb'}" stroke-width="1.3"/>` +
    `<text x="${340 + w}" y="${y + 21}" font-size="12.5" font-weight="700" fill="${green ? '#059669' : '#2563eb'}">${cost}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The tree ledger for the recurrence 4T of n over 2 plus n at sixteen keys: level zero, one node of size sixteen, costs 16; level one, four nodes of size eight, costs 32; level two, sixteen nodes of size four, costs 64; level three, sixty-four nodes of size two, costs 128 — the internal ledger 240 — and the leaf bank, 256 unit problems at one each — 256. The leaves dominate: 240 plus 256 equals 496, and the verdict is Theta of n squared, the leaf census n to the lg 4." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE TREE LEDGER — T(n) = 4T(n/2) + n at n = 16</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">the rows GROW with depth — the fan-out outpaces the halving</text>
  ${row(64, 'level 0', '1 node × 16', '16', 40, false)}
  ${row(118, 'level 1', '4 nodes × 8', '32', 80, false)}
  ${row(172, 'level 2', '16 nodes × 4', '64', 160, false)}
  ${row(226, 'level 3', '64 nodes × 2', '128', 320, false)}
  ${row(280, 'the leaf bank', '256 units × 1', '256', 640, true)}
  <path d="M 318 64 L 318 312" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="308" y="196" text-anchor="end" font-size="11.5" font-weight="700" fill="#7c3aed">the internal ledger: 240</text>
  <rect x="640" y="150" width="240" height="64" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="760" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">240 + 256 = 496</text>
  <text x="760" y="194" text-anchor="middle" font-size="11.5" fill="#64748b">the leaf bank 256 exceeds all internal work</text>
  <text x="640" y="252" font-size="12.5" font-weight="700" fill="#dc2626">the leaves dominate:</text>
  <text x="640" y="270" font-size="12" fill="#334155">256 = 16² = the leaf census nˡᵍ ᵃ</text>
  <text x="640" y="288" font-size="12" fill="#334155">the verdict: Θ(n²) — the base pays the bill</text>
  <text x="470" y="360" text-anchor="middle" font-size="12" fill="#64748b">contrast the archetype: 2T(n/2) + n's rows stay flat at 16 — the linear combine spreads the work;</text>
  <text x="470" y="378" text-anchor="middle" font-size="12" fill="#64748b">the four-ary fan-out piles it into the leaves — two recurrences, two shapes, one instrument</text>
</svg>`
}

export const blocks32a: Block[] = [
  {
    kind: 'heading',
    text: 'The frame priced; the solver absent',
  },
  {
    kind: 'para',
    text: 'The previous seat ended with a promise: $T(n) = aT(n/b) + f(n)$ is a price tag, not a verdict, and this seat mints the instruments that turn one into the other. There are exactly three, and the discipline keeps all three because each is strong in a different place. The **substitution method** is the proof craft: guess the class, then prove the guess by induction — powerful when the guess is right, blind when it is not. The **recursion-tree method** is the accountant: draw the tree, price the rows, sum the ledger — laborious but nearly infallible, and it *explains* the verdict structurally. The **master method** is the judge: a three-case table for the whole family of divide recurrences, delivering a $\\Theta$-verdict in one look — the exam bench\'s single most reliable friend.',
  },
  {
    kind: 'para',
    text: 'A word on why three instruments before any of them is met. Each instrument fails somewhere the others thrive: substitution needs a guess and cannot explain where the guess came from; the tree method explains everything but takes a page per recurrence; the master method is instant but its jurisdiction stops at the equal-split, polynomial-combine family. A working analyst moves between them as a craftsman moves between tools — guess-and-prove when the shape is familiar, audit when the shape is new, judge when the recurrence is standard. The exercises of this seat force the rotation deliberately, and the exam bench prices all three separately.',
  },

  {
    kind: 'para',
    text: 'The seat will also lean, without apology, on arithmetic already banked. The log laws of chapter 2 — products to sums, powers out front — are the working algebra of every substitution step and every row cancellation. The halving census counts every tree\'s depth. The leaf-census law $a^{\\lg n} = n^{\\lg a}$, met in this lesson\'s exercises, is the pivot on which the master method turns — and it is one power-law application away from the census of chapter 2. The recurrence chapters are chapter 2 made structural, and the reader who owns that chapter\'s arithmetic owns half of this one already.',
  },
  {
    kind: 'heading',
    text: 'The substitution method: guess, then prove',
  },
  {
    kind: 'para',
    text: 'Take the archetype\'s recurrence and solve it the way a proof-solver would. The guess, from the previous seat\'s audit: $T(n) = 2T(n/2) + n$ smells like $n \\lg n$. The substitution method makes the smell precise: *prove* that $T(n) \\le c \\cdot n \\lg n$ for a constant $c$ and all $n$ past a threshold. The inductive step is one line of algebra: if the bound holds at $n/2$, then $T(n) = 2 \\cdot c(n/2)\\lg(n/2) + n = c\\,n\\lg n - c\\,n + n \\le c\\,n\\lg n$ exactly when $c \\ge 1$ — the combine\'s $n$ is paid for by the $cn$ the induction saves. The guess closes with room to spare.',
  },
  {
    kind: 'para',
    text: 'Read that step once more slowly, because every substitution proof ever written has this shape. The hypothesis at $n/2$ is worth $c(n/2)\\lg(n/2)$ *per subproblem*; two subproblems contribute $c\\,n\\lg(n/2)$; the log law prices $\\lg(n/2) = \\lg n - 1$; so the bound at $n$ reads $c\\,n(\\lg n - 1) + n$. The induction has *saved* $cn$ (the two half-bounds under-count by $n$) and the combine costs $n$ — the step closes exactly when the saving covers the cost, $cn \\ge n$, that is $c \\ge 1$. This is the universal mechanism of the method: **the induction\'s slack pays the recursion\'s combine**, and a guess is good precisely when it generates enough slack.',
  },
  {
    kind: 'para',
    text: 'The honest foot is in the base case. At $n = 2$ the claim reads $T(2) \\le c \\cdot 2 \\cdot \\lg 2 = 2c$, and the true bill is $T(2) = 2 \\cdot 1 + 2 = 4$ — so the base needs $c \\ge 2$. The verified witness is therefore $c = 2$, and the engine confirms the induction closes at every power of two up to a thousand with that single constant: the true bills $4, 12, 32, 80$ sit under the bounds $4, 16, 48, 128$ with visible room to spare. Note the discipline: the constant must serve *both* the inductive step ($c \\ge 1$) and the base ($c \\ge 2$), and the honest witness is the larger — exactly the constants-and-threshold honesty of chapter 2\'s $O$-census, with the substitution method as its proof engine.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The guess priced at four registers',
    steps: [
      'Take the guess $T(n) \\le c\\,n\\lg n$ at the witness $c = 2$, and price it against the engine\'s true bills at $n = 2, 4, 8, 16$.',
      'So, at $n = 2$: the bound is $2 \\cdot 2 \\cdot 1 = 4$, the bill is 4 — exact contact, the base rung that chose the constant.',
      'Now, at $n = 4$: the bound is $2 \\cdot 4 \\cdot 2 = 16$, the bill is 12 — slack 4; at $n = 8$: bound 48, bill 32 — slack 16; at $n = 16$: bound 128, bill 80 — slack 48.',
      'Check the slack\'s growth: $4, 16, 48$ — the slack itself grows faster than linearly, which is the visible face of the $-cn + n$ surplus in the inductive step.',
      'Hence the ladder: the base names the constant, the upper rungs hold with growing room — and the proof is nothing but this picture made algebraic.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The strengthened-guess trap',
    text: 'Some guesses fail by a *lower-order term*, and the repair is counter-intuitive: make the guess WEAKER-looking but stronger-armed. The classic: the bare guess $T(n) \\le c\\,n\\lg n$ can jam at an awkward base — and the repair is to *subtract* a term: prove $T(n) \\le c\\,n\\lg n - d\\,n$ for a positive $d$. The subtraction gives the induction extra slack at every step — the $-dn$ survives the unfolding intact while the leading term does all the closing — and the strengthened guess succeeds where the bare one jammed. The law: when a substitution misses by a hair, do not guess bigger — guess deeper.',
  },
  {
    kind: 'para',
    text: 'The strengthened-guess repair has a census reading worth one breath: what the repair really proves is membership, and membership forgives the subtracted term. A bound of $c\\,n\\lg n - d\\,n$ is *inside* the same $\\Theta(n \\lg n)$ class as the bare form — the $-d\\,n$ is a lower-order adjustment, exactly the kind of term the class exists to forgive. The repair is honest because it strengthens the *proof* without changing the *claim*: the analyst wants $\\Theta(n \\lg n)$, and the deeper guess still delivers it. This — that proofs may be strengthened within a class while the class stays put — is the working meaning of asymptotic honesty.',
  },
  {
    kind: 'para',
    text: 'Where do guesses come from? Honestly: from the three instruments\' own ecology. A few registers priced by hand (the audit\\s quartet $4, 12, 32, 80$) suggest a shape; the doubling census of chapter 2 confirms the family (the bills grow by $2.2$-ish — the linearithmic voice); the tree method explains the shape structurally. The substitution method is therefore best understood not as the first instrument but as the *last*: the one that converts an audit\'s insight into a proof. In practice the analyst runs the tree first, believes the verdict, then writes the substitution proof when the bench demands rigor.',
  },
  {
    kind: 'heading',
    text: 'The recursion tree as a ledger',
  },
  {
    kind: 'para',
    text: 'The tree method needs no guess at all, and its honesty is why the chapter keeps it. The previous seat audited one tree; the general law is best met on a *contrast* tree where the verdict changes. Take $T(n) = 4T(n/2) + n$ — the same register, a four-ary split, the same linear combine — and draw its ledger at $n = 16$: level 0 holds one node of size 16 costing 16; level 1 holds four nodes of size 8 costing 32; level 2 holds sixteen of size 4 costing 64; level 3 holds sixty-four of size 2 costing 128. The internal rows *grow* — the fan-out ($\\times 4$) outpaces the halving ($\\div 2$) — and the ledger sums to $16 + 32 + 64 + 128 = 240$. Then the leaf bank: $4^4 = 256$ unit problems at one each — 256, already larger than all the internal work combined.',
  },
  {
    kind: 'figure',
    caption: 'The tree ledger for 4T(n/2) + n at n = 16: the internal rows growing 16/32/64/128 (sum 240), the leaf bank of 256 dominating them — 240 + 256 = 496, the verdict Θ(n²) with the leaves paying the bill.',
    svg: alg32TreeLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two trees side by side and the chapter\'s central secret is visible. In the archetype, the rows stay *flat* (each costs $n$) and the leaves pay $n$ — a small fraction — so the verdict is the flat row count: rows $\\times$ depth $= n \\lg n$. In the four-ary tree, the rows *grow* geometrically toward the leaves and the leaf bank dwarfs them — the verdict is the leaf census: $n^{\\lg 4} = n^2$, and indeed $16^2 = 256$ is exactly the leaf count. One instrument, two shapes, two verdicts: the tree ledger does not merely compute the class, it *shows where the money went* — the flat tree spreads the bill across its depth, the growing tree piles it into the base. And there is a third shape the ledger can take — rows that *shrink* geometrically downward, all internal work concentrated at the root — which the master method\'s third case will name and price.',
  },
]
