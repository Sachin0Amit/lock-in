import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.1 — part B: the level-count    */
/*  ladder SVG builder (DLD slate palette, absolute coordinates) +     */
/*  the middle third of the lesson blocks (the level-sum audit        */
/*  derived, the level count riding the halving census, the          */
/*  checklist, and the honest traps).                                 */
/* ------------------------------------------------------------------ */

/* Body figure — the level-count ladder: the tree's depth is the
   halving census of ch.2 — the quartet 16 → 5, 1,000 → 10, 10⁶ → 20,
   10⁹ → 30 with the tree's levels bracketed beneath. */
function alg31LevelCountSvg(): string {
  const rows = [
    { n: 'n = 16', lv: '4 internal + 1 base = 5', k: '⌊lg 16⌋ + 1 = 5', w: 20 },
    { n: 'n = 1,000', lv: '9 internal + 1 base = 10', k: '⌊lg 1,000⌋ + 1 = 10', w: 45 },
    { n: 'n = 10⁶', lv: '19 internal + 1 base = 20', k: '⌊lg 10⁶⌋ + 1 = 20', w: 75 },
    { n: 'n = 10⁹', lv: '29 internal + 1 base = 30', k: '⌊lg 10⁹⌋ + 1 = 30', w: 105 },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 86 + i * 54
    art += `<text x="96" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="#1e293b">${rows[i].n}</text>`
    art += `<rect x="112" y="${y}" width="${rows[i].w}" height="34" rx="5" fill="#7c3aed" opacity="0.14"/>`
    art += `<rect x="112" y="${y}" width="${rows[i].w}" height="34" rx="5" fill="none" stroke="#7c3aed" stroke-width="1.4"/>`
    art += `<text x="${122 + rows[i].w}" y="${y + 22}" font-size="12.5" font-weight="700" fill="#7c3aed">${rows[i].lv}</text>`
    art += `<text x="640" y="${y + 22}" font-size="12" fill="#64748b">${rows[i].k}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The level-count ladder: the recursion tree's depth is the halving census of chapter 2. A register of 16 has 4 internal levels plus the unit base, which is floor of lg 16 plus 1 equals 5. A thousand keys: 9 internal plus base equals 10. A million: 19 plus base equals 20. A billion: 29 plus base equals 30. The bars are schematic, not to scale — the level count grows as the logarithm, the slowest row of the census." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LEVEL COUNT — the tree's depth IS the halving census of ch.2</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">each halving of the problem is one look down the register — the quartet ⌊lg n⌋ + 1 banked in ch.2</text>
  ${art}
  <text x="470" y="316" text-anchor="middle" font-size="12" fill="#64748b">the divide chapter is the logarithm's chapter made structural — the slowest census row, drawn as a tree</text>
</svg>`
}

export const blocks31b: Block[] = [
  {
    kind: 'heading',
    text: 'The level-sum audit: why eighty, exactly',
  },
  {
    kind: 'para',
    text: 'The tree figure holds the entire argument, and reading it honestly is a skill the whole chapter will reuse. Walk the mergesort tree at $n = 16$ by *rows*. The top row is one node of size 16 — its combine work is 16. The second row is two nodes of size 8: the combine work of each is 8, so the row costs $2 \\times 8 = 16$ again. The third row: four nodes of size 4, costing $4 \\times 4 = 16$. The fourth: eight nodes of size 2, costing $8 \\times 2 = 16$. Every internal row costs the same sixteen, for the plainest of reasons: the merge work at a node is the node\'s size, and the row\'s sizes always sum to the whole register — $n$ divided into $2^k$ pieces is still $n$, however you slice it.',
  },
  {
    kind: 'derivation',
    title: 'The level-sum audit derived',
    statement: 'Price $T(n) = 2T(n/2) + n$ with $T(1) = 1$ at $n = 16$, row by row, and read the closed form off the audit.',
    steps: [
      {
        label: 'The internal rows',
        formula: '16 + 2\\times8 + 4\\times4 + 8\\times2',
        explanation: 'Row $k$ of the tree holds $2^k$ nodes of size $n/2^k$, each paying its size in combine work — so row $k$ costs $2^k \\times (n / 2^k) = n$, the whole register, at every internal level.',
      },
      {
        label: 'The leaf row',
        formula: '16 \\times 1 = 16',
        explanation: 'Sixteen unit problems at the bottom, each solved directly at the base cost $T(1) = 1$ — one more row of the same shape, sixteen units summing to sixteen.',
      },
      {
        label: 'The total',
        formula: '4 \\times 16 + 16 = 80',
        explanation: 'Four internal rows at 16 each, plus the leaf row\'s 16: the audit reads $64 + 16 = 80$ — and the closed form falls out as $n \\cdot \\lg n + n$, the census\'s linearithmic row with its linear rider showing honestly.',
      },
    ],
    result: 'At $n = 16$ the tree prices $T(16) = 16 \\cdot \\lg 16 + 16 = 64 + 16 = 80$ — the same eighty the recurrence computed step by step, now explained structurally: $\\Theta(n \\lg n)$ with the rider visible.',
  },
  {
    kind: 'para',
    text: 'Read the closed form honestly before moving on: $T(n) = n \\lg n + n$. The leading term is the census\'s linearithmic row — at the million-key register, 19,931,569 with the rider — but the rider $n$ is not decoration. At small registers the rider is a real fraction of the bill: at $n = 16$ it is $16$ of the $80$, a full fifth; at $n = 1{,}024$ it is about $9\\%$ and shrinking. The $\\Theta$ language of chapter 2 forgives the rider because it forgives everything below the leading term — but the *audit* keeps it visible, and the exercises price it. This is the chapter\'s honesty pattern throughout: the class is the verdict, the closed form is the receipt, and the receipt is always one honest derivation away.',
  },
  {
    kind: 'para',
    text: 'Read the closed form honestly before moving on: $T(n) = n \\lg n + n$. The leading term is the census\'s linearithmic row — at the million-key register, 19,931,569 with the rider — but the rider $n$ is not decoration. At small registers the rider is a real fraction of the bill: at $n = 16$ it is $16$ of the $80$, a full fifth; at $n = 1{,}024$ it is about $9\\%$ and shrinking. The $\\Theta$ language of chapter 2 forgives the rider because it forgives everything below the leading term — but the *audit* keeps it visible, and the exercises price it. This is the chapter\'s honesty pattern throughout: the class is the verdict, the closed form is the receipt, and the receipt is always one honest derivation away.',
  },
  {
    kind: 'para',
    text: 'Notice what the audit did and did not depend on. It used $a = 2$ (the row *count* doubles per level) and $f(n) = n$ (the row *cost* is constant) — but the shape of the register, the contents of the keys, even what sorting means: none of it entered. The price of a divide-and-conquer method lives in its recurrence alone, which is precisely why the next lesson can solve recurrences in the abstract, once, and price every method that shares the shape. The tree is not a picture of mergesort; it is a picture of $2T(n/2) + n$, and mergesort merely happens to wear it.',
  },
  {
    kind: 'heading',
    text: 'The level count rides the halving census',
  },
  {
    kind: 'figure',
    caption: 'The level-count ladder: the tree\'s depth is ch.2\'s halving quartet — ⌊lg 16⌋ + 1 = 5 levels at sixteen keys, 10 at a thousand, 20 at a million, 30 at a billion — the slowest census row drawn as a tree.',
    svg: alg31LevelCountSvg(),
  },
  {
    kind: 'para',
    text: 'How deep does the tree go? Each level halves the problem size, and halving is the exact operation chapter 2\'s census priced: the number of halvings from $n$ down to one is $\\lfloor \\lg n \\rfloor + 1$ — the quartet that read 5 at sixteen, 10 at a thousand, 20 at a million, 30 at a billion. The recursion tree\'s *depth* is the halving ladder with its base row, re-dressed: at $n = 16$, four internal levels plus the unit base = 5, matching $\\lfloor \\lg 16 \\rfloor + 1$ to the digit. This is the deepest tie in the book so far: the logarithm, which chapter 2 priced as the slowest-growing useful function, is revealed here as the *architecture* of the divide family — every halving method is a physical instantiation of the halving census, and the census row $n \\lg n$ is what you get when a constant-per-level cost rides a logarithmic number of levels.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The combine trap priced at one register',
    steps: [
      'Take a sixteen-key register and a colleague\'s "improvement": instead of the two-finger merge, compare every key of the left run against every key of the right run before deciding the order — an all-pairs combine.',
      'So, the top node\'s combine now costs $8 \\times 8 = 64$ comparisons-worth instead of 16 — and the row below costs $4 \\times (4 \\times 4) = 64$ too, the row below that $8 \\times (2 \\times 2) = 32$.',
      'Now, price the whole tree: the internal ledger is $64 + 64 + 32 + \\ldots$ shrinking geometrically, with the top row already at 64 — and the next lesson\'s master method prices the whole class at $\\Theta(n^2)$.',
      'Check the intuition against the census: at the million-key register, the honest merge bills about twenty million steps of combine work in total, the all-pairs merge about a *trillion* — the ch.1 two-laptops gap, reborn inside one method.',
      'Hence the trap\'s arithmetic: the split saved nothing, because the stitching ate the savings — the checklist\'s third question is not a formality, it is the whole race.',
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The combine trap priced at one register',
    steps: [
      'Take a sixteen-key register and a colleague\'s "improvement": instead of the two-finger merge, compare every key of the left run against every key of the right run before deciding the order — an all-pairs combine.',
      'So, the top node\'s combine now costs $8 \\times 8 = 64$ comparisons-worth instead of 16 — and the row below costs $4 \\times (4 \\times 4) = 64$ too, the row below that $8 \\times (2 \\times 2) = 32$.',
      'Now, price the whole tree: the internal ledger is $64 + 64 + 32 + \\ldots$ shrinking geometrically, with the top row already at 64 — and the next lesson\'s master method prices the whole class at $\\Theta(n^2)$.',
      'Check the intuition against the census: at the million-key register, the honest merge bills about twenty million steps of combine work in total, the all-pairs merge about a *trillion* — the ch.1 two-laptops gap, reborn inside one method.',
      'Hence the trap\'s arithmetic: the split saved nothing, because the stitching ate the savings — the checklist\'s third question is not a formality, it is the whole race.',
    ],
  },
  {
    kind: 'heading',
    text: 'The checklist: when divide wins',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The divide-and-conquer checklist',
    text: 'The frame wins its race only when three questions all answer yes. **Self-similarity**: are the subproblems genuinely smaller instances of the *same* problem — the same operations, the same contract, on fewer keys? **Independence**: can each subproblem be solved without touching the others\' data — because if the subproblems share work, the tree\'s arithmetic double-charges nothing but the method quietly wastes it? **Cheap combine**: is the stitching step cheap enough that what it costs does not outrun what the split saved? The three questions are the chapter\'s design law: divide methods are *built*, not found — a method is made divide-and-conquer by constructing it against this checklist, and it fails as a divide method by failing exactly one of the three.',
  },
  {
    kind: 'para',
    text: 'The checklist earns its keep through its failures, which are the chapter\'s honest traps. The **shared-work trap**: if the two halves must be solved *together* — each step of one half consulting the other — the recursion tree\'s nodes are not independent, the level sums double-count, and the method is not $2T(n/2)$ anything. The **combine trap**: if merging the halves costs not $n$ but $n^2$ — say, by comparing every key of one half against every key of the other — the recurrence becomes $2T(n/2) + n^2$, and the master census of the next lesson prices it at $\\Theta(n^2)$: the split saved nothing, because the stitching ate the savings. A divide method is a promise about all three steps at once, and the promise is only as good as its most expensive step.',
  },
  {
    kind: 'para',
    text: 'One more look at the checklist\'s third question, because "cheap" needs a number. Cheap is *relative to the leaf census*: the leaves of an $a$-ary halving tree number $n^{\\lg a}$ — sixteen for the binary archetype, 256 for the four-ary tree — and the master method of the next lesson will show the whole verdict is decided by comparing $f(n)$ against that census. A combine at $n$ against 16 leaves: the flat rows dominate — the linearithmic class. A combine at $n$ against 256 leaves: the leaves dominate — the quadratic class. A combine at $n^2$ against 16 leaves: the combine dominates — quadratic again, from above instead of below. The checklist\'s "cheap combine" is this comparison in words; the next lesson is the same comparison in symbols, and it is the most quoted theorem in the subject\'s syllabus.',
  },
  {
    kind: 'para',
    text: 'One more look at the checklist\'s third question, because "cheap" needs a number. Cheap is *relative to the leaf census*: the leaves of an $a$-ary halving tree number $n^{\\lg a}$ — sixteen for the binary archetype, 256 for the four-ary tree — and the master method of the next lesson will show the whole verdict is decided by comparing $f(n)$ against that census. A combine at $n$ against 16 leaves: the flat rows dominate — the linearithmic class. A combine at $n$ against 256 leaves: the leaves dominate — the quadratic class. A combine at $n^2$ against 16 leaves: the combine dominates — quadratic again, from above instead of below. The checklist\'s "cheap combine" is this comparison in words; the next lesson is the same comparison in symbols, and it is the most quoted theorem in the subject\'s syllabus.',
  },
  {
    kind: 'para',
    text: 'Mergesort passes all three, and the audit above is the receipt: its halves are independent sorted runs (self-similar: sorting; independent: the two halves never touch until the merge; the combine is a linear walk at $n$). The next seat takes the obvious next step — the frame priced, it solves the frame: three instruments, one verdict per recurrence, and the master method that prices a whole family in one look.',
  },
]
