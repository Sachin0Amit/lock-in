
// ---------------------------------------------------------------------------
// seat 32 part part-alg32-a.ts
// ---------------------------------------------------------------------------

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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 440" role="img" aria-label="The tree ledger for the recurrence 4T of n over 2 plus n at sixteen keys: level zero, one node of size sixteen, costs 16; level one, four nodes of size eight, costs 32; level two, sixteen nodes of size four, costs 64; level three, sixty-four nodes of size two, costs 128 — the internal ledger 240 — and the leaf bank, 256 unit problems at one each — 256. The leaves dominate: 240 plus 256 equals 496, and the verdict is Theta of n squared, the leaf census n to the lg 4." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE TREE LEDGER — T(n) = 4T(n/2) + n at n = 16</text>
  <text x="520" y="46" text-anchor="middle" font-size="12" fill="#64748b">the rows GROW with depth — the fan-out outpaces the halving</text>
  ${row(64, 'level 0', '1 node × 16', '16', 40, false)}
  ${row(118, 'level 1', '4 nodes × 8', '32', 80, false)}
  ${row(172, 'level 2', '16 nodes × 4', '64', 160, false)}
  ${row(226, 'level 3', '64 nodes × 2', '128', 320, false)}
  ${row(280, 'the leaf bank', '256 units × 1', '256', 640, true)}
  <path d="M 318 64 L 318 312" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="308" y="218" text-anchor="end" font-size="11.5" font-weight="700" fill="#7c3aed">the internal ledger: 240</text>
  <rect x="430" y="322" width="440" height="44" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="650" y="337" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">240 + 256 = 496</text>
  <text x="650" y="357" text-anchor="middle" font-size="11.5" fill="#64748b">the leaf bank 256 exceeds all internal work</text>
  <text x="40" y="340" font-size="12.5" font-weight="700" fill="#dc2626">the leaves dominate:</text>
  <text x="40" y="358" font-size="12" fill="#334155">256 = 16² = the leaf census nˡᵍ ᵃ</text>
  <text x="40" y="376" font-size="12" fill="#334155">the verdict: Θ(n²) — the base pays the bill</text>
  <text x="520" y="398" text-anchor="middle" font-size="12" fill="#64748b">contrast the archetype: 2T(n/2) + n's rows stay flat at 16 — the linear combine spreads the work;</text>
  <text x="520" y="416" text-anchor="middle" font-size="12" fill="#64748b">the four-ary fan-out piles it into the leaves — two recurrences, two shapes, one instrument</text>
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

// ---------------------------------------------------------------------------
// seat 32 part part-alg32-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.2 — part B: the three-cases    */
/*  SVG builder (DLD slate palette, absolute coordinates) + the        */
/*  middle third of the lesson blocks (the master method: the census,  */
/*  the watershed read, case 2 derived, the four verdicts, case 3      */
/*  audited, the regularity honesty, and the instruments' blind        */
/*  spots).                                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the three cases panel: the watershed n^lg a with the
   combine f(n) below it (case 1), on it (case 2), and above it with
   regularity (case 3). */
function alg32ThreeCasesSvg(): string {
  const panel = (cx: number, title: string, verdict: string, color: string, pos: 'below' | 'on' | 'above'): string => {
    const gx = cx - 140, gy = 96, gw = 280, gh = 170
    let art = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="#94a3b8" stroke-width="1.2"/>`
    art += `<line x1="${gx + 10}" y1="${gy + gh - 20}" x2="${gx + gw - 10}" y2="${gy + gh - 20}" stroke="#64748b" stroke-width="1.4"/>`
    art += `<text x="${gx + gw - 12}" y="${gy + gh - 4}" text-anchor="end" font-size="10.5" fill="#64748b">n →</text>`
    let d = ''
    for (let k = 0; k <= 12; k++) {
      const x = gx + 14 + (k / 12) * (gw - 28)
      const y = gy + gh - 20 - (k / 12) * (gh - 46)
      d += `${k === 0 ? 'M' : ' L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    }
    art += `<path d="${d}" fill="none" stroke="#7c3aed" stroke-width="2"/>`
    const fl = pos === 'below' ? 0.4 : pos === 'on' ? 1.0 : 1.7
    let d2 = ''
    for (let k = 0; k <= 12; k++) {
      const x = gx + 14 + (k / 12) * (gw - 28)
      const y = gy + gh - 20 - fl * (k / 12) * (gh - 46)
      d2 += `${k === 0 ? 'M' : ' L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    }
    art += `<path d="${d2}" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="5 4"/>`
    return `<g>
      <text x="${pos === 'above' ? gx + 10 : cx}" y="${gy - 38}" ${pos === 'above' ? 'text-anchor="start"' : 'text-anchor="middle"'} font-size="13" font-weight="700" fill="${color}">${title}</text>
      ${art}
      <text x="${cx}" y="${gy + gh + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${verdict}</text>
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The three cases of the master method as three panels, each showing the watershed curve n to the lg a in violet against the combine cost f of n in dashes. Case 1: the combine sits below the watershed — the leaf census wins, Theta of n to the lg a. Case 2: the combine rides the watershed — the tree's levels all matter, Theta of n to the lg a times lg n. Case 3: the combine sits above the watershed and shrinks geometrically at the children — the root wins, Theta of f of n." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE CASES — the watershed nˡᵍ ᵃ and where the combine sits</text>
  ${panel(165, 'CASE 1 — f below', 'Θ(nˡᵍ ᵃ) — the leaf census wins', '#2563eb', 'below')}
  ${panel(470, 'CASE 2 — f on the ridge', 'Θ(nˡᵍ ᵃ · lg n) — the levels all pay', '#059669', 'on')}
  ${panel(775, 'CASE 3 — f above, regular', 'Θ(f(n)) — the root wins', '#dc2626', 'above')}
  <text x="470" y="322" text-anchor="middle" font-size="12" fill="#64748b">the violet watershed is the leaf census nˡᵍ ᵃ — the one number that decides which level of the tree pays the bill</text>
</svg>`
}

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The master method: the three-case judge',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The master census (banked, CLRS theorem 4.1)',
    text: 'For $T(n) = aT(n/b) + f(n)$ with $a \\ge 1$ and $b > 1$, compare the combine $f(n)$ against the **watershed** $n^{\\lg a}$ — the leaf census, the total price of the tree\'s base row. **Case 1**: if $f(n) = O(n^{\\lg a - \\varepsilon})$ for some $\\varepsilon > 0$ — the combine sits *polynomially below* the watershed — then $T(n) = \\Theta(n^{\\lg a})$: the leaves pay. **Case 2**: if $f(n) = \\Theta(n^{\\lg a})$ — the combine rides the watershed — then $T(n) = \\Theta(n^{\\lg a} \\lg n)$: every level pays alike. **Case 3**: if $f(n) = \\Omega(n^{\\lg a + \\varepsilon})$ for some $\\varepsilon > 0$, AND the regularity condition $a \\cdot f(n/b) \\le c \\cdot f(n)$ holds for some $c < 1$ — the combine sits polynomially above and *shrinks geometrically at the children* — then $T(n) = \\Theta(f(n))$: the root pays.',
  },
  {
    kind: 'figure',
    caption: 'The three cases of the master method: the watershed curve nˡᵍ ᵃ against the combine f(n) — below it the leaf census wins (case 1), on the ridge every level pays (case 2), above it with geometric shrinkage the root wins (case 3).',
    svg: alg32ThreeCasesSvg(),
  },
  {
    kind: 'para',
    text: 'The watershed is the figure\'s one load-bearing idea, and it deserves its plain-language reading: $n^{\\lg a}$ is *the price of the tree\'s base row* — the number of leaves times the unit base cost — because an $a$-ary halving tree of depth $\\lg n$ holds $a^{\\lg n} = n^{\\lg a}$ leaves. The master method asks one question of the combine: does it sit below, on, or above the base row\'s price? Below — the base dominates, case 1. On — the levels are all of a piece, case 2. Above — the root\'s combine dominates everything beneath it, case 3, *provided* the combine shrinks fast enough going down (the regularity condition — a geometric series needs its ratio below one). The three cases are not a table to memorise; they are the tree ledger\'s three possible shapes, pre-solved once and for all.',
  },
  {
    kind: 'para',
    text: 'It is worth watching the watershed take its value at the banked registers, because the number $n^{\\lg a}$ is not decoration — it is a count. At $n = 16$: a binary tree\'s watershed is $16^{\\lg 2} = 16$ — sixteen leaves, the base row of the archetype\'s audit; the four-ary tree\'s is $16^{\\lg 4} = 256$ — the leaf bank that dominated its ledger; the seven-ary tree\'s is $16^{\\lg 7} = 2{,}401$ — the leaves of Strassen\'s shape at a register of sixteen. The watershed grows with $a$ because the fan-out grows: each extra subproblem per level multiplies the base row\'s census, and the exponent $\\lg a$ is that growth priced on the register\'s scale.',
  },
  {
    kind: 'derivation',
    title: 'Case 2 derived from the flat-rows audit',
    statement: 'For $T(n) = aT(n/b) + f(n)$ with the combine riding the watershed, show every internal row pays the watershed shape and count the levels.',
    steps: [
      {
        label: 'The row census',
        formula: 'a^k \\\\cdot f(n/b^k)',
        explanation: 'Row $k$ holds $a^k$ nodes of size $n/b^k$. By the case-2 hypothesis each node\'s combine has the watershed shape at its own size, so the row costs the count times the per-node price.',
      },
      {
        label: 'The cancellation',
        formula: '= n^{\\\\lg a}',
        explanation: 'Unfold: $a^k (n/b^k)^{\\lg a} = n^{\\lg a} \\cdot (a / b^{\\lg a})^k$. Now use the leaf-census law $b^{\\lg a} = a^{\\lg b}$ — for the halving family $b = 2$ this gives $b^{\\lg a} = a$, so the ratio is $(a/a)^k = 1$ and every row pays exactly the watershed $n^{\\lg a}$.',
      },
      {
        label: 'The level count',
        formula: '\\\\log_b n \\\\text{ rows}',
        explanation: 'The register shrinks by the factor $b$ per level, so the internal depth is $\\log_b n$ rows — and by the base-change law of chapter 2, $\\log_b n = \\lg n / \\lg b$ is a constant multiple of $\\lg n$.',
      },
    ],
    result: 'Flat rows of the watershed across $\\log_b n$ levels: $T(n) = \\Theta(n^{\\lg a} \\cdot \\lg n)$ — case 2, derived from the same audit that priced the archetype\'s $\\Theta(n \\lg n)$.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four verdicts priced',
    steps: [
      'Take the archetype first: $T(n) = 2T(n/2) + n$. The watershed is $n^{\\lg 2} = n$, and the combine $f(n) = n$ rides it exactly — case 2 — so $T(n) = \\Theta(n \\lg n)$: the verdict the tree audit and the substitution proof both reached.',
      'So, the constant combine: $T(n) = 2T(n/2) + 1$. The watershed is still $n$, and $f(n) = 1 = O(n^{1 - \\varepsilon})$ for any $\\varepsilon < 1$ — polynomially below — case 1 — so $T(n) = \\Theta(n)$: the leaf census pays.',
      'Now, the four-ary tree: $T(n) = 4T(n/2) + n$. The watershed is $n^{\\lg 4} = n^2$, and $n = O(n^{2 - \\varepsilon})$ for $\\varepsilon < 1$ — below — case 1 — so $T(n) = \\Theta(n^2)$: the verdict the ledger priced at 496 with its 256-leaf bank.',
      'Check Strassen\'s shape: $T(n) = 7T(n/2) + n^2$. The watershed is $n^{\\lg 7} = n^{2.807\\ldots}$, and $n^2 = O(n^{2.807 - \\varepsilon})$ — below — case 1 — so $T(n) = \\Theta(n^{\\lg 7})$: the exponent the census will price against the classical $n^3$ in seat 3.4.',
      'Hence the judge at work: four recurrences, four verdicts, one comparison each — the combine against the watershed, and the class falls out.',
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. Case 3 audited on the tree',
    steps: [
      'Take $T(n) = 2T(n/2) + n^2$ at the register $n = 16$ and price its ledger: row 0 costs $16^2 = 256$; row 1 costs $2 \\times 8^2 = 128$; row 2 costs $4 \\times 4^2 = 64$; row 3 costs $8 \\times 2^2 = 32$.',
      'So, the rows read $256, 128, 64, 32$ — each half the last: the *shrinking* shape, the third ledger form, with the root\'s combine the largest row of all.',
      'Now, sum the internal ledger: $256 + 128 + 64 + 32 = 480$ — already less than twice the root\'s own 256, and the leaf bank (sixteen units) adds a mere 16.',
      'Check the verdict\'s shape: the total is $480 + 16 = 496$, and the root\'s row alone is more than half of it — the geometric series $256(1 + 1/2 + 1/4 + \\ldots)$ converges to at most $2 \\times 256$.',
      'Hence case 3 audited: the combine sits above the watershed $n^{\\lg 2} = n$, the rows shrink by the regularity ratio $1/2$, and the verdict $\\Theta(n^2) = \\Theta(f(n))$ is the root\'s price — the third ledger shape, priced by hand.',
    ],
  },
  {
    kind: 'para',
    text: 'The regularity condition deserves its honest sentence, because case 3 without it is a trap. The condition — $a \\cdot f(n/b) \\le c \\cdot f(n)$ for some $c < 1$ — says the combine *shrinks geometrically* as the tree descends: all $a$ children together cost less than the parent\'s combine, by a constant factor. That is what makes the internal ledger a geometric series with ratio below one — dominated by its first term, the root. Price it on the concrete example above: the children\'s combines together cost $2 \\cdot (n/2)^2 = n^2/2$ — half the parent\'s $n^2$, so the ratio is $1/2 < 1$ and the condition holds. When a recurrence\'s combine grows but fails the regularity test, the master method honestly refuses the verdict, and the discipline falls back on the tree or the substitution — the judge has jurisdiction, not omnipotence.',
  },
  {
    kind: 'table',
    caption: 'The instruments\' blind spots — which recurrence shapes each method cannot price alone.',
    head: ['instrument', 'strength', 'blind spot'],
    rows: [
      ['substitution', 'converts any verified shape into a proof', 'needs a guess — and cannot say where the guess came from'],
      ['recursion tree', 'explains the verdict structurally, any split shape', 'a page of audit per recurrence; easy to mis-sum'],
      ['master method', 'one look, the whole equal-split family', 'boundary combines (n lg n riders), unequal splits, non-polynomial f'],
    ],
  },
  {
    kind: 'para',
    text: 'One more honesty note on the method\'s reach: the master census covers $T(n) = aT(n/b) + f(n)$ — subproblems *equal in size*, count $a$, shrink factor $b$. It does not cover unequal splits (the quicksort family of chapter 4, where one branch can be nearly the whole register), and it does not cover combines that ride the boundary between the cases — a combine like $n^{\\lg a} / \\lg n$ falls between case 1\'s door (larger than any polynomial-below function) and case 2\'s door (not exactly the watershed). For those, the tree method still works — slower, but honest — and the substitution method with a carefully strengthened guess often closes. The instruments are three because each covers the others\' blind spots, and the exercises walk every failure mode.',
  },
  {
    kind: 'para',
    text: 'For the bench, the division of labour is worth stating plainly, because exams price all three instruments differently. "Solve the recurrence" with a multiple-choice answer prices the master method — name $a$, name $b$, name $f$, compute the watershed, read the case, quote the verdict: five cold moves, none longer than a line. "Show by induction" prices the substitution proof — the guess, the step, the base, the constant, each carried honestly. And a numerical at a named register prices the tree audit: the ledger\'s rows and their sums, priced to the unit. The exercises of this seat train all three postures, and the quiz prices the census\'s language itself.',
  },
  {
    kind: 'para',
    text: 'The seat\'s close hands its instruments to the next two seats in different costumes. Seat 3.3 applies them to the minimal recurrence in the book — $T(n) = T(n/2) + 1$, binary search\'s price — and finds the halving census of chapter 2 standing behind the verdict $\\Theta(\\lg n)$. Seat 3.4 runs the full frame on three flagship problems — a sum, a product, a distance — and prices each with the judge. The instruments are minted once, here, and every later chapter is an application.',
  },
  {
    kind: 'para',
    text: 'A last working recipe, for the bench and for practice: the master method in five cold moves. First, name $a$ and $b$ from the recurrence\'s shape. Second, compute the watershed $n^{\\lg a}$ — one log-law application. Third, place the combine: is $f(n)$ polynomially below the watershed, exactly on it, or polynomially above with the regularity check? Fourth, quote the case. Fifth, write the verdict with the $\\lg n$ rider if and only if the case is 2. The whole recipe is ten seconds when fluent, and the exercises drill it to that speed — but the recipe is only the compression of the tree audit, and the analyst who can rebuild the audit can always re-derive a forgotten case.',
  },
  {
    kind: 'para',
    text: 'And one line on notation, because the bench reads it cold: the watershed is written $n^{\\lg a}$ with the base-two log by house convention, and the case verdicts quote it exactly — $\\Theta(n^{\\lg a})$, $\\Theta(n^{\\lg a} \\lg n)$, $\\Theta(f(n))$. A candidate answer that writes $n^{\\log a}$ unpinned is answering a different question — the base matters to the exponent exactly as chapter 2\'s conversion law priced, and the judge\'s doors are labelled in base two — and the exponent, being a log of the fan-out, is a register-scale price: lg 4 = 2, lg 7 = 2.807, each fan-out its own door — and the reader who can price lg 4 = 2 and lg 7 = 2.807 from the census can check any watershed the bench quotes.',
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-alg32-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.2 — part C: the two part-C    */
/*  SVG builders (DLD slate palette, absolute coordinates) + the last  */
/*  third of the lesson blocks (the close, the terms census, the      */
/*  pinned quiz, and the thirteen exercises with solution figures).   */
/* ------------------------------------------------------------------ */

/* Solution figure — the substitution ladder: the guess c·n·lg n
   closing at every rung with the witness c = 2, the base honest. */
function alg32SubstitutionLadderSvg(): string {
  const rows = [
    { n: 'n = 2', truth: 'T(2) = 4', bound: 'c·2·lg 2 = 2c = 4', ok: 'needs c ≥ 2' },
    { n: 'n = 4', truth: 'T(4) = 12', bound: 'c·4·lg 4 = 8c = 16', ok: 'holds at c = 2' },
    { n: 'n = 8', truth: 'T(8) = 32', bound: 'c·8·lg 8 = 24c = 48', ok: 'holds at c = 2' },
    { n: 'n = 16', truth: 'T(16) = 80', bound: 'c·16·lg 16 = 64c = 128', ok: 'holds at c = 2' },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 78 + i * 46
    art += `<rect x="70" y="${y}" width="240" height="38" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="190" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${rows[i].n}: ${rows[i].truth}</text>`
    art += `<rect x="340" y="${y}" width="260" height="38" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.3"/>`
    art += `<text x="470" y="${y + 24}" text-anchor="middle" font-size="12" fill="#334155">${rows[i].bound}</text>`
    art += `<text x="630" y="${y + 24}" font-size="11.5" font-weight="700" fill="${i === 0 ? '#d97706' : '#059669'}">${rows[i].ok}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The substitution ladder: the guess T of n at most c times n lg n priced against the true bills at n equal 2, 4, 8 and 16 with the witness c equal 2. The base rung T of 2 equals 4 against the bound 2c forces c at least 2; every rung above holds with room to spare — 12 under 16, 32 under 48, 80 under 128 — the induction closing at every register the engine checked." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SUBSTITUTION LADDER — the guess c·n·lg n, the witness c = 2</text>
  <text x="190" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">the true bill</text>
  <text x="470" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">the guess at c = 2</text>
  ${art}
  <text x="470" y="296" text-anchor="middle" font-size="12" fill="#64748b">the base rung names the constant; the upper rungs hold with slack — and the slack IS the −cn + n of the inductive step</text>
</svg>`
}

/* Solution figure — the watershed panel: the four recurrences of the
   verdict illustration placed against their watersheds. */
function alg32WatershedPanelSvg(): string {
  const rows = [
    { rec: '2T(n/2) + n', ws: 'n', where: 'on the ridge', verdict: 'Θ(n lg n)', color: '#059669' },
    { rec: '2T(n/2) + 1', ws: 'n', where: 'below', verdict: 'Θ(n)', color: '#2563eb' },
    { rec: '4T(n/2) + n', ws: 'n²', where: 'below', verdict: 'Θ(n²)', color: '#2563eb' },
    { rec: '7T(n/2) + n²', ws: 'n²·⁸⁰⁷', where: 'below', verdict: 'Θ(nˡᵍ ⁷)', color: '#2563eb' },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 80 + i * 50
    art += `<rect x="60" y="${y}" width="300" height="40" rx="6" fill="#e2e8f0"/>`
    art += `<text x="210" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">T(n) = ${rows[i].rec}</text>`
    art += `<rect x="392" y="${y}" width="200" height="40" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.3"/>`
    art += `<text x="492" y="${y + 25}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">watershed ${rows[i].ws}</text>`
    art += `<text x="630" y="${y + 25}" font-size="11.5" fill="#64748b">f(n) sits ${rows[i].where}</text>`
    art += `<rect x="762" y="${y}" width="150" height="40" rx="6" fill="${rows[i].color}" opacity="0.14"/>`
    art += `<rect x="762" y="${y}" width="150" height="40" rx="6" fill="none" stroke="${rows[i].color}" stroke-width="1.3"/>`
    art += `<text x="837" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${rows[i].color}">${rows[i].verdict}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 320" role="img" aria-label="The watershed panel: four recurrences against their watersheds. 2T of n over 2 plus n against the watershed n rides the ridge — Theta of n lg n. 2T of n over 2 plus 1 with f below n — Theta of n. 4T of n over 2 plus n with n below n squared — Theta of n squared. 7T of n over 2 plus n squared with the combine below n to the 2.807 — Theta of n to the lg 7." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WATERSHED PANEL — four recurrences, four one-look verdicts</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">compare the combine f(n) against the leaf census nˡᵍ ᵃ — the class falls out</text>
  ${art}
  <text x="470" y="304" text-anchor="middle" font-size="12" fill="#64748b">the leaf census nˡᵍ ᵃ counts the base row: an a-ary halving tree of depth lg n holds nˡᵍ ᵃ leaves</text>
</svg>`
}

export const blocks32c: Block[] = [
  {
    kind: 'heading',
    text: 'Three instruments, one discipline',
  },
  {
    kind: 'para',
    text: 'The seat opened with a promise and closes with the toolkit laid out. The **substitution method** proves a class from a guess — with the constants-and-base honesty that chapter 2 drilled, and the strengthened-guess repair when the first guess misses by a lower-order term. The **recursion tree** audits the bill structurally — no guess needed, the ledger showing where the money went: flat rows and a linearithmic verdict, or growing rows and a leaf-dominated one. The **master method** compresses the tree\'s three possible shapes into a one-look judge: compare the combine with the watershed $n^{\\lg a}$, read the case, quote the $\\Theta$. Between them, any divide recurrence the book will meet has a verdict within reach.',
  },
  {
    kind: 'para',
    text: 'For the bench, the division of labour is worth stating plainly, because exams price all three instruments differently. "Solve the recurrence" with a multiple-choice answer prices the master method — name $a$, $b$, $f$, the watershed, the case, the verdict, five cold moves. "Show by induction" prices the substitution proof — the guess, the step, the base, the constant. And a numerical answer at a named register — "what does $4T(n/2) + n$ cost at sixteen keys?" — prices the tree audit: the ledger\'s 496 is one honest walk. The exercises train all three; the next seat applies the instruments to the minimal recurrence in the book.',
  },
  {
    kind: 'para',
    text: 'One caution closes the seat, and it is the caution the exam bench loves to price: the master method\'s verdicts are $\\Theta$-verdicts — they name the class, never the constant. The tree audit priced the four-ary tree at exactly 496 while the census says $\\Theta(n^2)$; both are honest, answering different questions — the receipt and the class. When a numerical answer is demanded, walk the ledger; when a class is demanded, quote the judge; and never hand the judge\'s verdict to a question that asked for the receipt\'s number. The instruments divide the labour precisely so that each answer carries its own kind of honesty.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'substitution method', def: 'The proof craft: guess the class T(n) ≤ c·g(n), verify the inductive step and the base, and repair near-misses by strengthening the guess (subtract a positive dn term).' },
      { term: 'the substitution witness', def: 'The constant c = 2 for the archetype\'s guess c·n·lg n: the inductive step needs c ≥ 1, the base T(2) = 4 ≤ 2c needs c ≥ 2 — the larger governs.' },
      { term: 'recursion-tree method', def: 'The accountant: draw the tree, price every row, sum the ledger — the verdict falls out of where the bill concentrates (flat rows vs a growing ledger vs a dominant root).' },
      { term: 'the tree ledger', def: 'The 4T(n/2) + n audit at n = 16: rows 16/32/64/128 summing 240 internal, the leaf bank 256 — 496 total, the leaves dominating, the verdict Θ(n²).' },
      { term: 'the watershed (leaf census)', def: 'nˡᵍ ᵃ — the price of the tree\'s base row: an a-ary halving tree of depth lg n holds aˡᵍ ⁿ = nˡᵍ ᵃ leaves. The master method\'s one comparison.' },
      { term: 'master method', def: 'The three-case judge for T(n) = aT(n/b) + f(n): case 1 f below the watershed gives Θ(nˡᵍ ᵃ); case 2 f on the ridge gives Θ(nˡᵍ ᵃ · lg n); case 3 f above with regularity gives Θ(f(n)).' },
      { term: 'the regularity condition', def: 'Case 3\'s guard: a·f(n/b) ≤ c·f(n) for some c < 1 — the combine shrinks geometrically at the children, making the internal ledger a convergent geometric series dominated by the root.' },
      { term: 'Strassen\'s exponent', def: 'lg 7 = 2.807355: the watershed of 7T(n/2) + n² — the recursive multiplication\'s class Θ(n²·⁸⁰⁷), priced against the classical Θ(n³) in seat 3.4.' },
      { term: 'the strengthened guess', def: 'The substitution repair: when the bare guess misses by a lower-order term, subtract a positive dn from it — the slack arms the induction where the bare form jams.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The substitution proof for T(n) = 2T(n/2) + n with the guess T(n) ≤ c·n·lg n closes when —',
        options: [
          'c = 1 exactly, with any base.',
          'c ≥ 1 for the inductive step and c ≥ 2 for the base — the honest witness is c = 2.',
          'c ≥ 4, because the base T(2) = 4.',
          'any c works — the induction forgives the base.',
          'no constant works — the guess must be strengthened.',
        ],
        answer: 1,
        explain: 'Two demands on one constant: the inductive step $2c(n/2)\\lg(n/2) + n = c\\,n\\lg n - cn + n \\le c\\,n\\lg n$ needs $c \\ge 1$, and the base $T(2) = 4 \\le c \\cdot 2 \\lg 2 = 2c$ needs $c \\ge 2$ — the larger governs, so the honest witness is $c = 2$, option B. B half-closes: $c = 1$ serves the step but fails the base. C overshoots — 4 works but is not the *least* honest witness, and the discipline reports the boundary. D forgets that the base is part of the proof — chapter 2\'s lesson that constants are part of the claim. E names the repair for when the guess actually misses — here the bare guess closes.',
      },
      {
        q: 'The recursion tree for T(n) = 4T(n/2) + n at n = 16 is priced. Which reading is honest?',
        options: [
          'The internal ledger is 240, the leaf bank is 256, and 256 = 16² — the leaves dominate and the verdict is Θ(n²).',
          'The internal rows stay flat at 16, so the verdict is Θ(n lg n).',
          'The root alone pays, giving Θ(n).',
          'The tree has lg 16 = 4 leaves.',
          'The verdict cannot be read off a tree — only the master method applies.',
        ],
        answer: 0,
        explain: 'The ledger: rows $16, 32, 64, 128$ sum to 240 internal, and the leaf bank holds $4^4 = 256$ unit problems — $240 + 256 = 496$, and since the leaf count $256 = 16^2 = n^{\\lg 4}$ already exceeds all internal work, the leaves dominate and the verdict is $\\Theta(n^2)$: option B. A describes the *binary* archetype — the four-ary fan-out makes the rows grow, not stay flat. C describes case 3\'s shape, not this tree\'s. D confuses leaves with levels — the tree has 4 internal *levels* but 256 leaves. E is backwards: the tree method is the most honest reader there is; the master method is its compression.',
      },
      {
        q: 'The master census compares —',
        options: [
          'the subproblem count a against the shrink factor b.',
          'the base case T(1) against the combine f(n).',
          'the number of leaves against the number of levels.',
          'the depth lg n against the register size n.',
          'the combine f(n) against the watershed nˡᵍ ᵃ — the leaf census.',
        ],
        answer: 4,
        explain: 'The one comparison of the judge: $f(n)$ against $n^{\\lg a}$ — the combine against the price of the tree\'s base row: option E. Below it (case 1) the leaves pay; on the ridge (case 2) every level pays; above with regularity (case 3) the root pays. A names the frame\'s parameters but is not the comparison — many $(a, b)$ pairs share a watershed. B mixes a constant with a function — no case of the theorem reads this. C is a shape census, true but not the judge\'s question. D is the law. E compares two tree facts whose ratio is $n / \\lg n$ — informative, but the census never asks it.',
      },
      {
        q: 'T(n) = 7T(n/2) + n² is priced by the master method. The verdict is —',
        options: [
          'Θ(n² lg n) — the combine rides the ridge.',
          'Θ(n³) — the classical multiplication census.',
          'Θ(n²) — the combine dominates.',
          'Θ(nˡᵍ ⁷) — the watershed n²·⁸⁰⁷ dominates the combine n²: case 1, the leaves pay.',
          'The master method refuses — the regularity condition fails.',
        ],
        answer: 3,
        explain: 'The watershed is $n^{\\lg 7} = n^{2.807\\ldots}$, and the combine $n^2$ sits polynomially below it ($n^2 = O(n^{2.807 - \\varepsilon})$ for small $\\varepsilon$) — case 1, the leaf census pays, $\\Theta(n^{\\lg 7})$: option D. A would need $f = \\Theta(n^{\\lg 7})$ — a much bigger combine. B is the *classical* product\'s census — Strassen\'s whole point is to beat it (the exponent margin 2.807 against 3). C reads case 3 — but the combine is below the watershed, not above. E misfires: regularity guards case 3, which is not the case in play; case 1 needs only the polynomial margin.',
      },
      {
        q: 'The regularity condition a·f(n/b) ≤ c·f(n) with c < 1 exists to guarantee that —',
        options: [
          'the tree has fewer than a levels.',
          'in case 3, the internal ledger is a convergent geometric series — the root\'s combine dominates everything beneath it.',
          'the base case is reached quickly.',
          'the subproblems stay independent.',
          'the guess in the substitution method closes.',
        ],
        answer: 1,
        explain: 'Case 3\'s shape: the combine sits above the watershed, but the total is $\\Theta(f(n))$ only if the row costs *shrink geometrically* going down — all $a$ children\'s combines together at most $c$ times the parent\'s, $c < 1$ — which makes the internal ledger a convergent geometric series dominated by its first term, the root: option B. A and B are tree facts, not series facts. D is the checklist\'s second yes, belonging to seat 3.1. E is the substitution method\'s business — the instruments are kept distinct precisely so each part of a proof carries its own guarantee.',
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
            q: 'Prove the substitution step for the archetype: show that if T(n/2) ≤ c·(n/2)·lg(n/2), then T(n) = 2T(n/2) + n ≤ c·n·lg n exactly when c ≥ 1.',
            solution: [
              'Take the inductive hypothesis at $n/2$: $T(n/2) \\le c \\cdot (n/2) \\lg(n/2)$.',
              'So, unfold the recurrence: $T(n) = 2T(n/2) + n \\le 2c(n/2)\\lg(n/2) + n = c\\,n\\lg(n/2) + n$.',
              'Now, use the log law (powers out front, products to sums): $\\lg(n/2) = \\lg n - \\lg 2 = \\lg n - 1$, so the bound reads $c\\,n(\\lg n - 1) + n = c\\,n\\lg n - cn + n$.',
              'Check the closing condition: $c\\,n\\lg n - cn + n \\le c\\,n\\lg n$ exactly when $n \\le cn$ — that is, when $c \\ge 1$.',
              'Check the ladder\'s two columns once more at $n = 8$: the bill 32 under the bound 48 — the slack 16 is the visible $-cn + n$ surplus, growing rung by rung as the induction compounds its savings.',
              'Check the whole proof\'s shape once more: the step needs $c \\ge 1$, the base rung needs $c \\ge 2$, and the honest witness $c = 2$ serves both — the constants-and-base discipline of chapter 2 carried into induction.',
              'Hence the step closes for every $c \\ge 1$ — and the ladder figure below shows the same proof priced at the four banked registers.',
            ],
            answer: 'T(n) ≤ c·n(lg n − 1) + n = c·n·lg n − (c − 1)n ≤ c·n·lg n when c ≥ 1 — the induction saves cn and pays the combine n.',
            figures: [
              {
                caption: 'The substitution ladder: the true bills 4/12/32/80 against the guess 2c at c = 2 — the base rung forces the constant, the upper rungs hold with slack.',
                svg: alg32SubstitutionLadderSvg(),
              },
            ],
          },
          {
            q: 'Price the base demand: why does T(2) = 4 force c ≥ 2 in the substitution proof, and why does the honest witness become c = 2?',
            solution: [
              'Take the base register: the claim $T(2) \\le c \\cdot 2 \\lg 2$ with the true bill $T(2) = 2 \\cdot T(1) + 2 = 4$.',
              'Check the arithmetic once more at the base: the lg of 2 being 1 is the whole content of the base rung — the guess\'s constant is set by the smallest register the recursion touches, which is why honest witnesses are always reported with their bases.',
              'So, the demand reads $4 \\le 2c \\lg 2 = 2c$ — and $\\lg 2 = 1$, so the base forces $c \\ge 2$.',
              'Now, gather both demands: the inductive step needs $c \\ge 1$, the base needs $c \\ge 2$ — and a single constant must serve both.',
              'Check the honest witness: $c = 2$ — the least constant that closes the whole proof, the engine\'s verified value.',
              'Hence the substitution\'s honesty law: the constant is part of the claim — chosen at the base, checked at the step, reported with the verdict.',
            ],
            answer: '4 ≤ 2c forces c ≥ 2; with the step needing c ≥ 1, the honest witness is c = 2.',
          },
          {
            q: 'Recite the master census\'s three cases with their verdicts, and name the one comparison all three ride on.',
            solution: [
              'Take the frame: $T(n) = aT(n/b) + f(n)$, and the watershed $n^{\\lg a}$ — the leaf census, the base row\'s price.',
              'So, case 1: $f(n) = O(n^{\\lg a - \\varepsilon})$ — the combine sits polynomially below — and $T(n) = \\Theta(n^{\\lg a})$: the leaves pay.',
              'Now, case 2: $f(n) = \\Theta(n^{\\lg a})$ — the combine rides the ridge — and $T(n) = \\Theta(n^{\\lg a} \\lg n)$: every level pays alike.',
              'Check case 3: $f(n) = \\Omega(n^{\\lg a + \\varepsilon})$ with the regularity $a f(n/b) \\le c f(n)$, $c < 1$ — and $T(n) = \\Theta(f(n))$: the root pays.',
              'Hence the one comparison: the combine against the watershed — below, on, or above decides which level of the tree owns the bill.',
            ],
            answer: 'Case 1 below → Θ(nˡᵍ ᵃ); case 2 on the ridge → Θ(nˡᵍ ᵃ · lg n); case 3 above with regularity → Θ(f(n)) — the combine vs the watershed nˡᵍ ᵃ.',
          },
          {
            q: 'The tree ledger\'s four rows at n = 16 for 4T(n/2) + n: list them with their sums, and state the total.',
            solution: [
              'Take row 0: one node of size 16, costing its size — 16.',
              'So, row 1: four nodes of size 8, costing $4 \\times 8 = 32$; row 2: sixteen of size 4, costing $64$; row 3: sixty-four of size 2, costing $128$.',
              'Now, the internal ledger: $16 + 32 + 64 + 128 = 240$.',
              'Check the leaf bank: $4^4 = 256$ unit problems at one each — 256, larger than the entire internal ledger.',
              'Check the doubling voice: $T(32) = 2{,}016$ on the next rung, and $2{,}016 / 496 = 4.06$ — the census\'s quadratic voice ($\\times 4$ per doubling, the $0.06$ the lower-order terms add), exactly as the field test predicts.',
              'Hence the total: $240 + 256 = 496$ — the verdict $\\Theta(n^2)$, because the leaf census $16^2 = 256$ is the dominant term.',
            ],
            answer: '16 + 32 + 64 + 128 = 240 internal + 256 leaves = 496; the leaves (16²) dominate → Θ(n²).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Apply the master method to all four recurrences: 2T(n/2) + n, 2T(n/2) + 1, 4T(n/2) + n, 7T(n/2) + n². Name each case and verdict.',
            solution: [
              'Take the first: watershed $n^{\\lg 2} = n$, combine $n$ rides it — case 2 — $\\Theta(n \\lg n)$.',
              'So, the second: watershed still $n$, combine $1$ sits below — $1 = O(n^{1 - \\varepsilon})$ — case 1 — $\\Theta(n)$, the leaf census pays.',
              'Now, the third: watershed $n^{\\lg 4} = n^2$, combine $n$ sits below — case 1 — $\\Theta(n^2)$, the 496-audit\'s verdict.',
              'Check the fourth: watershed $n^{\\lg 7} = n^{2.807}$, combine $n^2$ sits below — case 1 — $\\Theta(n^{\\lg 7})$: Strassen\'s exponent.',
              'Check the pattern across the four: three land in case 1 — the leaves pay — because the linear and quadratic combines sit under their watersheds; only the archetype rides the ridge, and that is why its verdict alone carries the $\\lg n$ rider.',
              'Hence the watershed panel below: four one-look verdicts, each nothing more than the combine compared with the leaf census.',
            ],
            answer: 'Case 2 Θ(n lg n); case 1 Θ(n); case 1 Θ(n²); case 1 Θ(n²·⁸⁰⁷) — the watershed comparison decides each.',
            figures: [
              {
                caption: 'The watershed panel: the four recurrences against their watersheds — on the ridge, below, below, below — with the one-look verdicts.',
                svg: alg32WatershedPanelSvg(),
              },
            ],
          },
          {
            q: 'A colleague hands you T(n) = 2T(n/2) + n·lg n and asks for the master verdict. Work the comparison honestly — the census has a boundary trap here.',
            solution: [
              'Take the watershed first: $a = 2$, $b = 2$, so $n^{\\lg a} = n$.',
              'So, the comparison: $f(n) = n \\lg n$ against $n$ — the combine is *larger*, but is it polynomially larger?',
              'Now, the trap: $n \\lg n$ is NOT $\\Omega(n^{1 + \\varepsilon})$ for any $\\varepsilon > 0$ — the logarithm grows slower than any power, so case 3\'s door will not open.',
              'Check the other doors: $n \\lg n$ is not $O(n^{1 - \\varepsilon})$ either — it is larger than $n$ — so case 1 is closed too, and case 2 needs exact equality $\\Theta(n)$, which fails.',
              'Hence the honest verdict: the three doors do not cover this boundary recurrence — the master method refuses, and the tree audit prices it honestly at $\\Theta(n \\lg^2 n)$; the judge has jurisdiction, not omnipotence.',
            ],
            answer: 'No case applies: n lg n is neither polynomially above nor below the watershed n — the boundary falls outside the census; the tree method prices it (Θ(n lg² n)).',
          },
          {
            q: 'For T(n) = 4T(n/2) + n, show that the tree\'s internal rows form a geometric sequence with ratio 2, and sum them in closed form.',
            solution: [
              'Take row $k$: it holds $4^k$ nodes of size $n/2^k$, each costing its size — so the row costs $4^k \\times n/2^k = n \\cdot 2^k$.',
              'So, the rows are $n, 2n, 4n, \\ldots$ — each twice the last: a geometric sequence with ratio 2.',
              'Now, sum the internal rows down to size-2 nodes (at $n = 16$: four rows): $n(1 + 2 + 4 + 8) = 15n$ — and in general $n(2^{\\lg n - 1} - 1)/(2 - 1) = n \\cdot n/2 - n$.',
              'Check at the banked register: $15 \\times 16 = 240$ — the ledger\'s internal sum, derived in closed form.',
              'Check the ratio the banks form: internal $992$ vs leaves $1{,}024$ at $n = 32$ — nearly equal, while at $n = 16$ the leaves led $256$ to $240$ — the two banks ride the same $n^2$ law, the constant near 2 from both sides.',
              'Check the closed form the audit implies: $T(16) = 240 + 256 = 496$ and $T(32) = 992 + 1{,}024 = 2{,}016$ — the internal and leaf banks both scale as $n^2$, the class visible from both ends at once.',
              'Hence the internal total is about $n^2/2$ — already half the leaf census $n^2$, and the leaves still dominate: the case-1 verdict\'s shape, honest to the constant.',
            ],
            answer: 'Row k costs n·2ᵏ; the rows are geometric with ratio 2, summing to 15n = 240 at n = 16 — about n²/2, with the leaf census n² still dominating.',
          },
          {
            q: 'Verify the leaf census law aˡᵍ ⁿ = nˡᵍ ᵃ at a = 4, n = 16 — and at a = 7, n = 16 (rounded).',
            solution: [
              'Take the law first: $a^{\\lg n} = n^{\\lg a}$ — both count the leaves of the $a$-ary tree, read from different ends.',
              'So, at $a = 4$, $n = 16$: $4^{\\lg 16} = 4^4 = 256$, and $16^{\\lg 4} = 16^2 = 256$ — agree.',
              'Now, at $a = 7$, $n = 16$: $7^4 = 2{,}401$, and $16^{\\lg 7} = 16^{2.807} = 2{,}401$ rounded — the same number, read from both ends.',
              'Check the meaning: a 7-ary halving tree at 16 keys holds $7^4 = 2{,}401$ leaves — and its price rides the watershed $n^{\\lg 7}$.',
              'Hence the law is the census\'s pivot: the leaf count can be read as powers of $a$ (one per level) or powers of $n$ (the watershed form the master method quotes).',
            ],
            answer: '4⁴ = 256 = 16²; 7⁴ = 2,401 = 16²·⁸⁰⁷ — the leaf count read from both ends, the master method\'s watershed.',
          },
          {
            q: 'The strengthened-guess repair: for a recurrence whose bare guess c·n·lg n fails at the base, explain why subtracting d·n helps, and what changes in the inductive step.',
            solution: [
              'Take the strengthened guess: $T(n) \\le c\\,n\\lg n - d\\,n$ for positive $d$ — *weaker-looking* (a smaller bound) but *stronger-armed*.',
              'So, the step: $T(n) = 2[c(n/2)\\lg(n/2) - d(n/2)] + n = c\\,n\\lg n - cn + n - dn$ — and the $-dn$ rides along as extra slack.',
              'Now, the closing condition: $c\\,n\\lg n - (c + d - 1)n \\le c\\,n\\lg n - dn$ exactly when $c \\ge 1$ — the $d$-terms cancel and the step closes with MORE room than the bare guess.',
              'Check the base: at $n = 2$ the bound reads $2c - 2d$, and a small $d$ keeps it above the true base bill while the slack arms the induction.',
              'Check the repair\'s census standing: the strengthened form still proves membership in $\\Theta(n \\lg n)$ — the subtracted term is the lower order that the $\\Theta$ forgives, which is why the repair is honest.',
              'Hence the repair\'s mechanism: the subtraction buys inductive slack at the price of a weaker claim — and slack is exactly what a jammed substitution lacks.',
            ],
            answer: 'T(n) ≤ c·n·lg n − dn: the −dn rides the step as extra slack ((c + d − 1)n ≤ (c−1)n + dn holds), closing where the bare guess jams.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Derive case 2 of the master census from the tree audit: for T(n) = aT(n/b) + f(n) with the combine riding the watershed, show the row costs are all of the watershed shape and count the levels.',
            solution: [
              'Take row $k$ of the tree: $a^k$ nodes of size $n/b^k$, each paying $f(n/b^k) \\approx \\Theta((n/b^k)^{\\lg a})$ by the case-2 hypothesis.',
              'So, the row costs $a^k \\cdot (n/b^k)^{\\lg a} = a^k \\cdot n^{\\lg a} / (b^k)^{\\lg a} = a^k \\cdot n^{\\lg a} / a^{k \\lg b}$.',
              'Now, the cancellation: $\\lg b = 1$ only when $b = 2$ — in general use the leaf census law $a^{\\lg n} = n^{\\lg a}$ rearranged: $b^{\\lg a} = a^{\\lg b}$, so the row simplifies to $n^{\\lg a} \\cdot a^{k(1 - \\lg b + \\lg b)} / a^{\\lg b \\cdot k}$… cleaner: for the archetype\'s integers, $a^k (n/b^k)^{\\lg a} = n^{\\lg a}$ exactly — every row pays the watershed.',
              'Check the count: the tree has $\\log_b n$ internal levels, each paying $\\Theta(n^{\\lg a})$ — so the internal total is $\\Theta(n^{\\lg a} \\log_b n) = \\Theta(n^{\\lg a} \\lg n)$ (base-free by the conversion law).',
              'Hence case 2 derived: the flat-rows shape — every level pays the watershed, the depth pays the log, and the verdict is $\\Theta(n^{\\lg a} \\lg n)$; the archetype\'s $\\Theta(n \\lg n)$ is the case $a = b = 2$.',
            ],
            answer: 'Row k pays aᵏ·(n/bᵏ)ˡᵍ ᵃ = nˡᵍ ᵃ — flat rows of the watershed; log_b n levels give Θ(nˡᵍ ᵃ · lg n) (the log base rides the conversion law).',
          },
          {
            q: 'Price the boundary walk between the archetype and its contrast: for a = 2, b = 2, tabulate the master verdicts for f(n) = 1, f(n) = lg n, f(n) = n, f(n) = n lg n, f(n) = n². Name the two doors that do not open in the middle.',
            solution: [
              'Take the watershed once: $n^{\\lg 2} = n$ for all five rows of the table.',
              'So, $f = 1$: below the watershed polynomially — case 1 — $\\Theta(n)$, the leaf census pays.',
              'Now, $f = \\lg n$ and $f = n \\lg n$: both sit between the cases — $\\lg n$ is above any constant but not polynomially below $n$\'s watershed relation; $n \\lg n$ is above $n$ but not polynomially — NEITHER case-1\'s nor case-3\'s $\\varepsilon$-margin opens, and case 2 needs exact $\\Theta(n)$.',
              'Check the two that do open: $f = n$ rides the ridge — case 2 — $\\Theta(n \\lg n)$; $f = n^2$ sits above with the regularity holding (the combine halves per level, $2 \\cdot (n/2)^2 = n^2/2 \\le c n^2$) — case 3 — $\\Theta(n^2)$.',
              'Check the wall\'s location once more: the two refused combines both carry a logarithm on the wrong side of the comparison — too big to sit below $n^{1-\\varepsilon}$ and too small to reach $n^{1+\\varepsilon}$ — the boundary\'s signature, and the extended census\'s subject.',
              'Hence the honest table: $\\Theta(n)$, outside the doors ($\\lg n$-sized combines need the extended census), $\\Theta(n \\lg n)$, outside the doors again ($n \\lg n$), $\\Theta(n^2)$ — the judge\'s jurisdiction has walls, and the wall is exactly the $\\varepsilon$-margin.',
            ],
            answer: 'f = 1 → Θ(n) (case 1); f = lg n → outside the doors; f = n → Θ(n lg n) (case 2); f = n lg n → outside the doors; f = n² → Θ(n²) (case 3, regularity holds).',
          },
          {
            q: 'Prove the leaf census law aˡᵍ ⁿ = nˡᵍ ᵃ, and use it to show the master census\'s watershed is exactly the tree\'s leaf count.',
            solution: [
              'Take the law and prove it with the power law: $a^{\\lg n} = (2^{\\lg a})^{\\lg n} = 2^{\\lg a \\cdot \\lg n}$, and $n^{\\lg a} = (2^{\\lg n})^{\\lg a} = 2^{\\lg n \\cdot \\lg a}$.',
              'So, the two exponents are the same product $\\lg a \\cdot \\lg n$ in different orders — the powers agree, and the law holds for every $a$ and $n$.',
              'Now, count the leaves: an $a$-ary tree that halves per level has $\\log_b n$ levels with $b = 2$ in our registers — wait, the honest count: the tree halves the register each level, so the depth is $\\lg n$, and $a^{\\lg n}$ leaves sit at the base.',
              'Check the census read: $a^{\\lg n} = n^{\\lg a}$ — the leaf count, read as powers of $a$ (per level) or as the watershed form (per register) — the master method quotes the second.',
              'Hence the watershed IS the leaf bank: $4^4 = 16^2 = 256$ and $7^4 = 16^{2.807} = 2{,}401$ — the judge\'s one number is the tree\'s base row, priced.',
            ],
            answer: 'aˡᵍ ⁿ and nˡᵍ ᵃ are both 2 raised to the product lg a · lg n — which commutes — so the two counts agree: the leaf count read from both ends, and the watershed IS the base row\'s price.',
          },
          {
            q: 'The exam bench\'s numerical: a method costs T(16) = 496 under 4T(n/2) + n with T(1) = 1. Price T(32) two ways — the recurrence and the closed form — and verify they agree.',
            solution: [
              'Take the recurrence road: $T(32) = 4 \\cdot T(16) + 32 = 4 \\times 496 + 32 = 1{,}984 + 32 = 2{,}016$.',
              'So, the closed-form road: the master verdict says $\\Theta(n^2)$ — the leaf census $32^2 = 1{,}024$, the internal ledger $n(1 + 2 + 4 + 8 + 16) = 31n = 992$.',
              'Now, sum them: $992 + 1{,}024 = 2{,}016$ — both roads agree to the unit.',
              'Check the shape: the leaf bank $1{,}024$ is larger than the internal $992$ but only just — at $n = 16$ the leaves led 256 to 240, and the ratio holds near $\\Theta(1)$ — the constant in $c \\cdot n^2$ is about 2, as the closed form $T(n) \\approx 2n^2 - n$ prices honestly.',
              'Hence the three-instrument discipline in one final line: the class for the claim, the tree for the receipt, the proof for the record — and each instrument asked only the question it was built to answer.',
              'Check the story\'s moral: the class $\\Theta(n^2)$ says about-two-thousand before any tree is drawn (the constant riding at about 2), and the audit supplies the exact unit — the receipt and the verdict, priced by separate instruments to separate precisions.',
              'Hence the numerical closed: $T(32) = 2{,}016$ on both roads — the tree audit, the recurrence, and the $\\Theta(n^2)$ class all telling one story.',
            ],
            answer: 'T(32) = 4·496 + 32 = 2,016; the closed form: internal 31n = 992 + leaves 32² = 1,024 = 2,016 — agreeing to the unit.',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'Read the seat whole, finally, as one arc: a frame whose price is a recurrence; a proof craft that converts audits into guarantees; an accountant whose ledgers show where every bill concentrates; and a judge that compresses the ledgers into three doors and a watershed. The reader who owns this arc owns the analysis half of the entire book — every later chapter quotes these verdicts the way a ledger quotes its opening balances, and the exam bench asks these doors by name.',
  },
  {
    kind: 'para',
    text: 'The doorstep to the next seat is one line: take the smallest divide-and-conquer method in existence — one subproblem, one halving, a constant combine — and run all three instruments on it. The substitution proof will need a guess of $\\lg n$; the tree will be a single vine with $\\lg n$ constant rows; and the master method will price the watershed $n^{\\lg 1} = 1$ against the combine $\\Theta(1)$ and read case 2 off the ridge: $\\Theta(\\lg n)$, the halving census of chapter 2 returned as a theorem. The minimal case is where the instruments are cheapest to watch — and that is exactly where the next seat takes them.',
  }
]
