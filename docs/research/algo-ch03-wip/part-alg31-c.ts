import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.1 — part C: the two part-C    */
/*  SVG builders (DLD slate palette, absolute coordinates) + the      */
/*  last third of the lesson blocks (the close, the terms census,      */
/*  the pinned quiz, and the thirteen exercises with solution          */
/*  figures).                                                          */
/* ------------------------------------------------------------------ */

/* Solution figure — the level-sum ladder: the four internal rows at
   16 each plus the leaf row, the 80 bracketed at the right. */
function alg31LevelSumLadderSvg(): string {
  const rows = [
    { label: 'level 0', detail: '1 node × 16', cost: '16', w: 64 },
    { label: 'level 1', detail: '2 nodes × 8', cost: '16', w: 64 },
    { label: 'level 2', detail: '4 nodes × 4', cost: '16', w: 64 },
    { label: 'level 3', detail: '8 nodes × 2', cost: '16', w: 64 },
    { label: 'the leaf row', detail: '16 units × 1', cost: '16', w: 64, green: true },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 84 + i * 46
    const color = rows[i].green ? '#059669' : '#2563eb'
    art += `<text x="100" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="#1e293b">${rows[i].label}</text>`
    art += `<text x="116" y="${y + 19}" font-size="11.5" fill="#64748b">${rows[i].detail}</text>`
    art += `<rect x="280" y="${y}" width="${rows[i].w}" height="32" rx="5" fill="${color}" opacity="0.14"/>`
    art += `<rect x="280" y="${y}" width="${rows[i].w}" height="32" rx="5" fill="none" stroke="${color}" stroke-width="1.3"/>`
    art += `<text x="356" y="${y + 21}" font-size="12.5" font-weight="700" fill="${color}">${rows[i].cost}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The level-sum ladder for the mergesort tree at sixteen keys: level zero, one node of size sixteen, cost sixteen; level one, two nodes of eight, cost sixteen; level two, four nodes of four, cost sixteen; level three, eight nodes of two, cost sixteen; the leaf row, sixteen units, sixteen. Four internal rows plus the leaves, bracketed: sixty-four plus sixteen equals eighty." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LEVEL-SUM LADDER — every row pays the whole register</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">the row costs stay flat at 16 — the register is divided, never multiplied</text>
  ${art}
  <path d="M 268 84 L 268 316 M 268 316 L 274 316 M 268 84 L 274 84" fill="none" stroke="#7c3aed" stroke-width="1.3"/>
  <rect x="640" y="180" width="216" height="56" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="748" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">4 × 16 + 16 = 80</text>
  <text x="748" y="224" text-anchor="middle" font-size="11.5" fill="#64748b">= 16 · lg 16 + 16 — the Θ(n lg n) verdict</text>
  <text x="470" y="356" text-anchor="middle" font-size="12" fill="#64748b">the quartet the recurrence prices step by step: T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80</text>
</svg>`
}

/* Solution figure — the checklist card: the three questions with
   mergesort's three answers, the two traps named beneath. */
function alg31ChecklistCardSvg(): string {
  const card = (y: number, q: string, a: string, color: string): string =>
    `<rect x="60" y="${y}" width="400" height="52" rx="8" fill="#e2e8f0"/>` +
    `<text x="80" y="${y + 22}" font-size="12.5" font-weight="700" fill="${color}">${q}</text>` +
    `<text x="80" y="${y + 40}" font-size="11.5" fill="#334155">${a}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The divide-and-conquer checklist as three cards with mergesort's answers. Self-similarity: the halves are the same sorting problem on fewer keys — yes. Independence: the two halves never touch until the merge — yes. Cheap combine: the merge is a linear walk at n — yes. Beneath: the two traps — the shared-work trap (subproblems solved together double-charge the tree) and the combine trap (a quadratic merge eats the split's savings)." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CHECKLIST CARD — three questions, mergesort's three answers</text>
  ${card(56, '① SELF-SIMILARITY — same problem, smaller?', 'mergesort: each half is the same sorting contract on n/2 keys', '#2563eb')}
  ${card(118, '② INDEPENDENCE — no shared work between halves?', 'mergesort: the halves never touch until the merge begins', '#059669')}
  ${card(180, '③ CHEAP COMBINE — the stitching stays cheap?', 'mergesort: the merge is a linear walk costing n', '#7c3aed')}
  <rect x="500" y="56" width="400" height="176" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
  <text x="700" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">THE TWO HONEST TRAPS</text>
  <text x="520" y="112" font-size="11.5" font-weight="700" fill="#dc2626">the shared-work trap</text>
  <text x="520" y="130" font-size="11" fill="#334155">halves solved together are not independent —</text>
  <text x="520" y="146" font-size="11" fill="#334155">the tree's level sums double-charge nothing,</text>
  <text x="520" y="162" font-size="11" fill="#334155">the method quietly wastes the overlap</text>
  <text x="520" y="192" font-size="11.5" font-weight="700" fill="#dc2626">the combine trap</text>
  <text x="520" y="210" font-size="11" fill="#334155">a merge costing n² per node turns the recurrence</text>
  <text x="520" y="226" font-size="11" fill="#334155">into 2T(n/2) + n² = Θ(n²) — the stitching ate</text>
  <text x="520" y="240" font-size="11" fill="#334155">the split's savings</text>
  <text x="470" y="286" text-anchor="middle" font-size="12" fill="#64748b">a divide method is a promise about all three steps at once —</text>
  <text x="470" y="304" text-anchor="middle" font-size="12" fill="#64748b">and the promise is only as good as its most expensive step</text>
</svg>`
}

export const blocks31c: Block[] = [
  {
    kind: 'heading',
    text: 'The frame priced; the solver next',
  },
  {
    kind: 'para',
    text: 'Take stock of what the seat built, because the next three seats stand on it. The **frame**: three steps — divide, conquer, combine — priced by one recurrence $T(n) = aT(n/b) + f(n)$. The **archetype**: mergesort\'s $2T(n/2) + n$, priced exactly at $n = 16$ by both the recurrence\'s own arithmetic ($4, 12, 32, 80$) and the tree\'s structural audit ($4 \\times 16 + 16 = 80$). The **tie**: the tree\'s depth is the halving census of chapter 2, quartet and all — the logarithm made architecture. And the **checklist**: self-similarity, independence, cheap combine — the three yeses a method must earn, with the two traps that catch the over-eager split.',
  },
  {
    kind: 'para',
    text: 'A final word on how the seat\'s pieces fit, because the assembly is the lesson. The frame gives the *words* (divide, conquer, combine) and the *symbols* ($a$, $b$, $f$); the archetype gives the arithmetic at one honest register; the audit gives the structure that explains the arithmetic; the level count ties the structure to the census; and the checklist gives the design law that makes the whole thing an engineering discipline rather than a trick. Every divide-and-conquer method in the rest of this book — the recurrences, the searches, the census flagships of seat 3.4 — will be presented in exactly this order: frame, arithmetic, audit, verdict — and the exam bench prices every step of that order, from the three-step census asked cold to the level-sum audit priced at a named register.',
  },
  {
    kind: 'para',
    text: 'What is deliberately absent is any general way to read a recurrence\'s class. We priced $2T(n/2) + n$ by hand at one register size and eyeballed the pattern; a colleague could hand us $7T(n/2) + n^2$ and we would have no instrument yet. The next seat mints the instruments: the substitution method\'s proof craft, the recursion tree\'s ledger generalized, and the master method — the one-look verdict for the whole family of divide recurrences. The exam bench\'s single most reliable question in this subject — "solve the recurrence" — begins there.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'divide and conquer', def: 'The three-step frame: divide the problem into smaller instances of the same problem, conquer them recursively (directly when small enough), and combine their solutions into the original answer.' },
      { term: 'the recurrence frame', def: 'T(n) = a·T(n/b) + f(n): a subproblems of size n/b each plus combine work f(n) at the top — the price of any divide-and-conquer method, before it is solved.' },
      { term: 'the mergesort archetype', def: 'T(n) = 2T(n/2) + n with T(1) = 1: T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80 — the level-sum audit reads 4 × 16 + 16 = 80 = n·lg n + n.' },
      { term: 'the level-sum audit', def: 'Row k of a 2T(n/2) + n tree holds 2ᵏ nodes of size n/2ᵏ costing their size each — so every internal row costs exactly n, and the total is (internal levels) × n plus the leaf row.' },
      { term: 'the level count', def: 'The tree\'s depth: ⌊lg n⌋ + 1 levels with the base row — the halving census of ch.2 re-dressed as architecture (5 at sixteen, 10 at a thousand, 20 at a million, 30 at a billion).' },
      { term: 'self-similarity', def: 'The checklist\'s first yes: the subproblems are genuinely the same problem on fewer keys — same operations, same contract.' },
      { term: 'independence', def: 'The checklist\'s second yes: each subproblem is solved without touching the others\' data — no shared work the tree would double-charge.' },
      { term: 'cheap combine', def: 'The checklist\'s third yes: the stitching step\'s cost does not outrun what the split saved — the merge at n passes; a merge at n² fails the whole frame.' },
      { term: 'the shared-work trap', def: 'Subproblems that must be solved together are not independent: the frame\'s arithmetic quietly wastes the overlap and the recurrence lies.' },
      { term: 'the combine trap', def: 'An expensive combine step — 2T(n/2) + n² prices at Θ(n²) — eats the split\'s savings; a divide method is only as fast as its most expensive step.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The three-step census of the divide-and-conquer frame reads, in order —',
        options: [
          'divide into smaller instances of the same problem; conquer recursively (directly when small); combine into the original answer.',
          'sort the halves; scan the halves; merge the halves.',
          'divide into different problems; conquer the largest; combine at the root only.',
          'split the input; memoize the subproblems; return the cache.',
          'compare, exchange, recurse.',
        ],
        answer: 0,
        explain: 'The census names the three steps and what each requires: the subproblems are *instances of the same problem* (option A\'s divide), they are solved *recursively* with a direct base case (conquer), and the answers are *combined into the original\'s* solution (combine). B is mergesort\'s costume — one method\'s clothing, not the frame\'s census. C breaks self-similarity in the first clause and hoards the combine at the root in the third. D describes memoized recursion — the dynamic-programming frame of a later chapter, which overlaps but is not the divide census. E is a sorting primitive list, not a paradigm.',
      },
      {
        q: 'The mergesort recurrence T(n) = 2T(n/2) + n with T(1) = 1 is priced at n = 16. The bill is —',
        options: [
          '32 — the two subproblems\' bills doubled.',
          '64 — the four internal levels only; the leaves are free.',
          '80 — four internal levels of 16 plus the leaf row\'s 16.',
          '256 — the sixteen leaves\' fan-out.',
          '120 — the census row n lg n at n = 16, doubled.',
        ],
        answer: 2,
        explain: 'The level-sum audit: each internal row costs the whole register — $16$, $2 \\times 8$, $4 \\times 4$, $8 \\times 2$, all sixteen — so four internal rows pay $4 \\times 16 = 64$, and the leaf row\'s sixteen unit problems pay 16 more: $64 + 16 = 80$, option C — and $16 \\cdot \\lg 16 + 16 = 80$ confirms it in closed form. A stops at the recurrence\'s top-level arithmetic misapplied — the doubling of $T(8) = 32$ is 64, but the combine adds 16 more. B forgets the base row: the sixteen unit problems each pay $T(1) = 1$, and no level of the tree is free. D prices the fan-out alone and calls it a bill — 256 is the *count* of leaves in a 4T-tree, not mergesort\'s cost. E doubles the linearithmic row for no reason the census supports.',
      },
      {
        q: 'The tree of a 2T(n/2) + n method at n = 16 has how many internal levels, and why does every internal row cost the same?',
        options: [
          '4 levels — the register halves 16 → 8 → 4 → 2 before the base; each row\'s nodes cost their sizes, and the sizes always sum to the whole register.',
          '2 levels — one per half.',
          '16 levels — one per key.',
          '5 levels — the base row included; each row doubles its cost.',
          '3 levels — because lg 16 rounds down to 3.',
        ],
        answer: 0,
        explain: 'The internal levels halve the register — $16 \\to 8 \\to 4 \\to 2$ — four halvings before the base row of units, and each row pays the whole register because a row\'s $2^k$ nodes of size $n/2^k$ cost their sizes, summing to $n$ however they divide: option A. B counts the branches of one node, not the tree\'s depth. C confuses the leaves with the levels. D gets the total level count right (5 with the base) but the cost law backwards — the rows stay flat at 16, they never double. E miscounts the halvings: $\\lfloor \\lg 16 \\rfloor = 4$, not 3.',
      },
      {
        q: 'A colleague proposes splitting a problem of size n into two halves, solving each half by a method that must read BOTH halves, then merging with a linear walk. Which checklist item fails, and why does it matter?',
        options: [
          'Self-similarity — the halves are not the same problem.',
          'Independence — the shared reading means the subproblems are not solved separately, so the frame\'s level sums double-charge nothing but the method wastes the overlap.',
          'Cheap combine — the merge is linear, so it fails the combine test.',
          'None — the method is a legal divide-and-conquer method as stated.',
          'The level count — shared reading changes the tree\'s depth.',
        ],
        answer: 3,
        explain: 'The shared-work trap: subproblems that must be solved *together* are not independent — the frame\'s price $2T(n/2)$ assumes each half is solved without the other, so a method that reads both halves inside each "subproblem" is wearing the frame\'s costume without its contract: option B. A misfires — the halves may still be the same problem in kind. C contradicts the given: the merge is linear, which *passes* the combine test. D is the trap\'s own voice — legality here is exactly what fails. E is wrong because depth is set by the size halving, not by which data the sub-steps read.',
      },
      {
        q: 'The tree\'s depth at a million-key register is —',
        options: [
          'a million levels — one per key.',
          'twenty levels with the base row — the halving quartet\'s ⌊lg 10⁶⌋ + 1.',
          'six levels — the census\'s lg column.',
          'one level — the two halves.',
          'nineteen internal levels only, with no base row.',
        ],
        answer: 1,
        explain: 'The depth IS the halving census: $\\lfloor \\lg 10^6 \\rfloor + 1 = \\lfloor 19.93 \\rfloor + 1 = 19 + 1 = 20$ levels with the base row — option B, the quartet\'s third entry banked in chapter 2 and re-dressed here as tree depth. A is the linear family\'s ladder, not the logarithmic one. C misquotes the census — the lg row says 20 at $10^6$, and "six" is the exponent of the register, not its halving count. D counts the first split only. E forgets that the base row is a level too — the units still have to be solved, and the census\'s $+1$ pays them.',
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
            q: 'Price the mergesort recurrence T(n) = 2T(n/2) + n with T(1) = 1 at n = 2, 4, 8 and 16 — each value from the previous two, then verify the level-sum audit at n = 16.',
            solution: [
              'Take the recurrence one register at a time: $T(2) = 2 \\cdot T(1) + 2 = 2 \\cdot 1 + 2 = 4$.',
              'So, $T(4) = 2 \\cdot T(2) + 4 = 2 \\cdot 4 + 4 = 12$, and $T(8) = 2 \\cdot 12 + 8 = 32$.',
              'Now, $T(16) = 2 \\cdot 32 + 16 = 80$ — the quartet $4, 12, 32, 80$.',
              'Check the audit: the four internal rows cost $16 + (2 \\times 8) + (4 \\times 4) + (8 \\times 2) = 4 \\times 16 = 64$, and the leaf row costs $16 \\times 1 = 16$.',
              'Hence $64 + 16 = 80$ on both roads — the recurrence\'s arithmetic and the tree\'s structure price the same bill.',
            ],
            answer: 'T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80; the audit 4 × 16 + 16 = 80 agrees.',
          },
          {
            q: 'Recite the three-step census and price the recurrence frame: what do a, b and f(n) each name for mergesort?',
            solution: [
              'Take the census: divide into smaller instances of the same problem; conquer recursively with a direct base case; combine into the original\'s answer.',
              'So, the frame $T(n) = a \\cdot T(n/b) + f(n)$ names the three prices: $a$ subproblems of size $n/b$, plus combine work $f(n)$ at the top.',
              'Now, mergesort: two halves means $a = 2$, each of size $n/2$ means $b = 2$, and the linear merge means $f(n) = n$.',
              'Check the frame reads back: $T(n) = 2T(n/2) + n$ — the archetype the whole chapter prices.',
                            'Check the frame\'s reading discipline once more on the archetype\'s numbers: two subproblems ($a = 2$), each half the size ($b = 2$), a linear merge ($f = n$) — and the base case $T(1) = 1$ stands beneath the whole frame as the leaf row\'s unit price.',
              'Hence the census and the frame are one object in two costumes — the words and the symbols of the same three steps.',
            ],
            answer: 'Divide/conquer/combine; a = 2, b = 2, f(n) = n — T(n) = 2T(n/2) + n.',
          },
          {
            q: 'The tree\'s depth at n = 1,000 and n = 10⁹, with the halving quartet named.',
            solution: [
              'Take the level count law: the depth is $\\lfloor \\lg n \\rfloor + 1$ levels with the base row — the halving census of chapter 2.',
              'So, at a thousand keys: $\\lfloor 9.9658 \\rfloor + 1 = 10$ levels — nine internal halvings plus the unit base.',
              'Now, at a billion: $\\lfloor 29.90 \\rfloor + 1 = 30$ levels — twenty-nine internal halvings plus the base.',
              'Check the quartet: 5 at sixteen, 10 at a thousand, 20 at a million, 30 at a billion — the slowest census row, now drawn as tree depth.',
              'Hence the divide chapter is the logarithm\'s chapter made structural: every halving method wears the quartet as its architecture.',
            ],
            answer: '10 levels at 1,000; 30 at 10⁹ — the quartet ⌊lg n⌋ + 1 re-dressed as tree depth.',
          },
          {
            q: 'Name the two honest traps of the checklist, and say which recurrence the combine trap produces.',
            solution: [
              'Take the shared-work trap first: subproblems solved together are not independent — the frame\'s level sums assume separate halves, so overlap is quietly wasted.',
              'So, the combine trap: a merge that costs $n^2$ per node — comparing every key of one half against every key of the other — turns the frame expensive.',
              'Now, price it: the recurrence becomes $2T(n/2) + n^2$.',
              'Check the verdict the next seat formalizes: the master method prices it at $\\Theta(n^2)$ — the stitching ate the split\'s savings.',
              'Hence a divide method is a promise about all three steps at once, and the promise is only as good as its most expensive step.',
            ],
            answer: 'The shared-work trap (dependence) and the combine trap (2T(n/2) + n² = Θ(n²)); the checklist is only as strong as its most expensive step.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A method divides a register of n keys into two halves, conquers each with a bill of T(n/2), and combines with a linear walk costing n. At n = 64, price the total by the level-sum audit and name the closed form.',
            solution: [
              'Take the audit structure: the internal rows each cost the whole register, and the tree at $n = 64$ has $\\lfloor \\lg 64 \\rfloor = 6$ internal levels.',
              'So, the internal cost is $6 \\times 64 = 384$, and the leaf row costs $64 \\times 1 = 64$.',
              'Now, the total: $T(64) = 384 + 64 = 448$.',
              'Check the closed form: $n \\lg n + n = 64 \\times 6 + 64 = 448$ — the audit and the form agree to the digit.',
              'Check the doubling voice on the pair: $448/192 = 2.33 = 2(k+1)/k$ at $k = 6$ — the linearithmic signature sliding toward 2, exactly as the ch.2 census law says.',
              'Hence $T(n) = 2T(n/2) + n$ prices at $\\Theta(n \\lg n)$ at every power-of-two register — the linearithmic row with its rider visible.',
            ],
            answer: '6 × 64 + 64 = 448 = 64·lg 64 + 64 — the Θ(n lg n) family.',
          },
          {
            q: 'Show why every internal row of the 2T(n/2) + n tree costs exactly n, whatever the level — and why the same argument FAILS for a tree whose combine costs n² per node.',
            solution: [
              'Take a row of the tree: it holds $2^k$ nodes, each of size $n/2^k$, each paying its own size in combine work.',
              'So, the row costs $2^k \\times (n/2^k) = n$ — the count doubles exactly as fast as the size halves, so the product is invariant.',
              'Now, make the combine quadratic: a node of size $m$ pays $m^2$, so row $k$ costs $2^k \\times (n/2^k)^2 = n^2 / 2^k$ — the rows *shrink* geometrically from $n^2$ at the top.',
              'Check the consequence: for the linear combine the rows are flat and the leaf row matters; for the quadratic combine the top row dominates and the total is $\\Theta(n^2)$ — the master census\'s case-3 shape.',
              'Hence the row law is a property of $f(n) = n$ specifically — the linear combine is exactly what makes the tree\'s cost spread evenly across the logarithmic depth.',
            ],
            answer: 'Row k costs 2ᵏ × n/2ᵏ = n for the linear combine; with f = n² the rows cost n²/2ᵏ, shrinking geometrically — the top dominates, Θ(n²).',
          },
          {
            q: 'The mergesort tree at n = 16: how many nodes are there in total, and how many are leaves? Use the fan-out law to check the census.',
            solution: [
              'Take the fan-out law: a binary tree with $\\lfloor \\lg n \\rfloor$ internal levels has $2^k$ nodes at level $k$, so the internal node count is $1 + 2 + 4 + 8 = 15$ at $n = 16$.',
              'So, the leaves: sixteen unit problems — and the census $n = 16$ leaves at the base.',
              'Now, the total: $15 + 16 = 31$ nodes — and a full binary tree\'s law says leaves = internal + 1: $16 = 15 + 1$ ✓.',
              'Check the leaf census against the fan-out: the sixteen leaves ARE the register — one unit problem per key.',
              'Hence the tree census: 15 internal nodes combining, 16 leaves as the base, every one of the 31 nodes paying exactly its size in work.',
            ],
            answer: '31 nodes: 15 internal (1 + 2 + 4 + 8) and 16 leaves — the full-tree law leaves = internal + 1 holds.',
          },
          {
            q: 'A method splits into FOUR subproblems of size n/2 with a linear combine. Write its recurrence and price the level sums at n = 16 — which row dominates, and what does that say about the verdict?',
            solution: [
              'Take the frame: four subproblems of size $n/2$ each and a linear combine gives $T(n) = 4T(n/2) + n$.',
              'So, the rows: level 0 holds one node costing 16; level 1 holds four nodes of size 8 costing $4 \\times 8 = 32$; level 2 holds sixteen of size 4 costing $64$; level 3 holds sixty-four of size 2 costing $128$.',
              'Now, the leaves: $4^4 = 256$ unit problems — and the internal sums are $16 + 32 + 64 + 128 = 240$.',
              'Check the domination: the leaf row (256) exceeds the entire internal ledger (240) — the leaves dominate, and the verdict is the leaf census $n^{\\lg 4} = n^2$.',
              'Hence $4T(n/2) + n = \\Theta(n^2)$ — the next seat\'s master method formalizes what this audit already shows: when the fan-out outpaces the halving, the base of the tree pays the bill.',
            ],
            answer: 'T(n) = 4T(n/2) + n; rows 16/32/64/128 = 240 internal + 256 leaves = 496; the leaves dominate → Θ(n²).',
          },
          {
            q: 'Mergesort at n = 16 bills 80. What does the doubling census (ch.2\'s field test) predict for the bill at n = 32, and does the closed form agree?',
            solution: [
              'Take the closed form first: $T(32) = 32 \\cdot \\lg 32 + 32 = 32 \\times 5 + 32 = 192$ — and the recurrence confirms: $2 \\times 80 + 32 = 192$.',
              'So, the doubling ratio: $192 / 80 = 2.4$ — a little over double.',
              'Now, consult the doubling census: the linearithmic voice is "slightly more than doubles" — the pinned 2.2 at the thousand-scale register, sliding down toward 2 as $n$ grows.',
              'Check the slide: at $n = 2^k$ the ratio is $2(k+1)/k$ — here $2 \\times 6/5 = 2.4$ at $k = 5$, sliding toward 2 exactly as the census law says.',
              'Hence the field test and the closed form agree: the archetype is linearithmic to its bones, and the doubling voice confirms it without any algebra.',
            ],
            answer: 'T(32) = 2·80 + 32 = 192; the ratio 192/80 = 2.4 = 2(k+1)/k at k = 5 — the linearithmic voice, sliding toward 2.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the row law by induction: in a 2T(n/2) + n tree with n = 2ᵏ, every internal row costs exactly n. Then use it to derive T(n) = n·lg n + n at every power-of-two register.',
            solution: [
              'Take the base: the top row is one node of size $n$ costing $n$ — the law holds at row 0.',
              'So, the inductive step: if row $k$ holds $2^k$ nodes of size $n/2^k$ costing $2^k \\times (n/2^k) = n$, then row $k+1$ holds $2^{k+1}$ nodes of size $n/2^{k+1}$ costing $2^{k+1} \\times (n/2^{k+1}) = n$ — the doubling and the halving cancel at every step.',
              'Now, the depth: $\\lg n$ internal rows at $n$ each, plus the leaf row of $n$ units — so $T(n) = n \\lg n + n$.',
              'Check at the banked registers: $16 \\times 4 + 16 = 80$ and $64 \\times 6 + 64 = 448$ — the form prices every power of two the audit touches.',
              'Hence the row law is the whole theorem: a linear combine spread over a logarithmic depth is a linearithmic bill with a linear rider — $\\Theta(n \\lg n)$, proved by induction on the rows.',
            ],
            answer: 'Row k: 2ᵏ nodes × n/2ᵏ = n, by induction; lg n internal rows + the leaf row give T(n) = n·lg n + n — Θ(n lg n).',
            figures: [
              {
                caption: 'The level-sum ladder: the four internal rows each paying the whole register 16, the leaf row\'s 16, the total 80 bracketed — the row law drawn.',
                svg: alg31LevelSumLadderSvg(),
              },
            ],
          },
          {
            q: 'A colleague claims any recursive method that splits its input in half is automatically Θ(n lg n). Refute with two counter-recurrences priced by row audits, and name the checklist error.',
            solution: [
              'Take the first counter: $2T(n/2) + 1$ — split in half, but the combine is constant (say, comparing two already-priced answers).',
              'So, its rows: level $k$ holds $2^k$ nodes costing 1 each — the rows *double* ($1, 2, 4, \\ldots$), summing to the leaf census $n$: $\\Theta(n)$, not $n \\lg n$.',
              'Now, the second counter: $4T(n/2) + n$ — split in half but into FOUR subproblems, the linear combine — its audit (240 internal + 256 leaves) prices at $\\Theta(n^2)$.',
              'Check the checklist error: the colleague answered only "is there a split?" — the frame\'s price is set by the fan-out $a$ AND the combine $f$, never by the split alone.',
              'Hence the refutation in two bills: halving the input fixes only the tree\'s depth; what lives on the levels — the fan-out and the combine — decides the class.',
            ],
            answer: '2T(n/2) + 1 = Θ(n) (rows doubling, leaf census n) and 4T(n/2) + n = Θ(n²) (leaves dominate) — the split alone sets no class; a and f do.',
          },
          {
            q: 'The full-tree census: for a 2T(n/2) + n tree at n = 2ᵏ, count the internal nodes, the leaves, and the total; verify leaves = internal + 1; and price what fraction of the total bill the leaves carry at k = 4 vs k = 10. Then say what happens to the leaves\' share as k keeps growing — and name the class the shrinking reveals.',
            solution: [
              'Take the census: internal nodes $1 + 2 + \\cdots + 2^{k-1} = 2^k - 1 = n - 1$, leaves $2^k = n$, total $2n - 1$.',
              'So, the full-tree law: leaves $= n = (n-1) + 1 = $ internal $+ 1$ ✓ — the binary fan-out\'s bookkeeping balances at every register.',
              'Now, the leaf fraction at $k = 4$ ($n = 16$): the leaves pay $16$ of the total $80$ — exactly $1/5 = 20\\%$.',
              'Check at $k = 10$ ($n = 1{,}024$): the internal ledger pays $10 \\times 1024 = 10{,}240$, the leaves $1{,}024$ — the leaf fraction $1024/11264 \\approx 9.1\\%$.',
              'Hence the leaves\' share *shrinks* as the depth grows — the linear combine\'s flat rows dominate ever more, which is exactly why the verdict is $\\Theta(n \\lg n)$ and not $\\Theta(n)$: the internal ledger is the linearithmic heart of the bill.',
              'Check the limit honestly: as k grows the leaves\' share slides toward zero yet never reaches it — the census keeps exactly one linear row of the n lg n total, which is why the rider survives inside Θ and the audit keeps it visible outside.',
            ],
            answer: 'Internal n − 1, leaves n, total 2n − 1 with leaves = internal + 1; the leaves\' share is 20% at n = 16 and ~9.1% at n = 1,024 — shrinking with depth.',
          },
          {
            q: 'Design question: a colleague wants to split a 16-key register into four groups of 4, sort each directly (no recursion), and merge with one linear pass. Is this divide and conquer? Price it and compare against the archetype.',
            solution: [
              'Take the checklist: self-similar? — the groups are sorted, but *directly*, so the conquer is a base case at size 4; independent? — yes; cheap combine? — one linear merge at $n$.',
              'So, the frame: $a = 4$ subproblems solved directly (base cases), combine $f(n) = n$ — a divide-and-conquer method with a *shallow* tree: one internal level.',
              'Now, price it at $n = 16$: the four direct sorts cost (at the naive quadratic, say) $4 \\times 4^2 = 64$ comparisons-worth, plus the linear merge at 16 — about 80 total at this depth.',
              'Check the comparison: the archetype\'s recursion price is the same 80 at $n = 16$ — but the *classes* differ: the shallow method\'s bill is $\\Theta(n^2)$ (the direct sorts dominate), the archetype\'s $\\Theta(n \\lg n)$.',
              'Hence the verdict: it IS divide and conquer — but a one-level tree forfeits the logarithmic depth that makes the family pay; the checklist passes, the architecture under-delivers, and at the million-key register the shallow method bills a trillion against the archetype\'s twenty million.',
            ],
            answer: 'Yes — but a one-level tree: 4 × 4² + 16 = 80 at n = 16, class Θ(n²) against the archetype\'s Θ(n lg n); the depth, not the split, is what pays.',
            figures: [
              {
                caption: 'The checklist card: the three questions with mergesort\'s three answers, and the two honest traps — the shared-work and combine traps — named beneath.',
                svg: alg31ChecklistCardSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
