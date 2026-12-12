import type { Block } from '../../../src/data/library/types'

/* Seat 5.6 — “External Balance: B, B+ and B* Trees”. Part B: the MIDDLE
   third — B-TREE-SEARCH (one probe per rung, the algorithm block), THE
   HEIGHT LAW (the sparsest census n ≥ 2tʰ⁻¹ − 1 walked to h ≤
   ⌈logₜ((n + 1)/2)⌉; the archive evaluated: ⌈log₁₀₀ 500,000.5⌉ = 3; the
   sandwich — 19,999 keys fit in three reads, 1,999,999 would be needed
   to force four; the fullest census (2t)ʰ − 1) and THE B+ VARIANT (the
   pure index, all data in the leaves, the leaf chain — the sequential
   set; the between-dates walk 3 + 2 = 5 against 3 × 3 = 9; the B+-RANGE-
   WALK algorithm; the variant census table). */

export const blocks56b: Block[] = [
  { kind: 'heading', text: 'The height law — the 3-probe archive walked' },

  {
    kind: 'para',
    text: 'The search on a B-tree is the binary search of chapter 1 wearing blocks, and it is worth writing down before the law, because the law prices exactly this loop. Read the root block: it arrives whole in the buffer, and finding the first key at or past the target inside it costs no probe — memory-speed work on a block already paid for. If that key equals the target, the booking is found. If the node is a leaf, the archive holds no such booking — a miss, honestly priced. Otherwise follow the one lane the keys point to, read that block, and repeat. One probe per rung, and nothing else: the loop’s whole cost is the rung count, and the rung count is exactly what the height law bounds.',
  },

  {
    kind: 'algorithm',
    title: 'B-TREE-SEARCH — one probe per rung',
    lines: [
      { code: 'read the root block x', note: 'probe 1 — the block arrives whole in the buffer' },
      { code: 'find the least i with key[i] >= k', note: 'the scan runs in memory — no probe' },
      { code: 'if key[i] = k: return the booking', note: 'found — the descent stops here' },
      { code: 'if x is a leaf: report no such booking', note: 'the bottom rung — a miss, honestly priced' },
      { code: 'x ← child[i]; read block x', note: 'the next probe — one rung down' },
      { code: 'repeat the scan', note: 'h probes on a tree h rungs tall' },
    ],
    note: 'The loop’s cost is the rung count and nothing else — comparisons are free inside an arrived block. On the archive’s index the count is 3; on the binary spine it is 20.',
  },

  {
    kind: 'para',
    text: 'Now the law, stated plainly. A B-tree of n keys and minimum degree t stands at most ⌈logₜ((n + 1)/2)⌉ rungs tall — rungs counted in block reads, the root’s block included, which is the census this chapter has used since the zone tree of 5.1: the height is the length of the longest descent. The reservation archive evaluates the law on the spot. With n = 1,000,000 and t = 100, the law reads ⌈log₁₀₀ 500,000.5⌉, because (n + 1)/2 = 500,000.5 — and the bounding powers settle the ceiling: 100² = 10,000 falls short of 500,000.5, and 100³ = 1,000,000 covers it, so the logarithm sits strictly between 2 and 3, and its ceiling is 3. Even the emptiest legal degree-100 tree over a million keys is three reads tall. The 3-probe archive is not a lucky drawing — it is a theorem.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HEIGHT LAW — the sparsest census pays the bound',
    text: 'Count the sparsest tree the census allows: the root at its exempt minimum of 1 key and 2 children; every node past the root at its floor of t − 1 keys and t children. Rung 2 then holds at least 2 nodes, rung 3 at least 2t, rung i at least 2tⁱ⁻² — and the geometric sum pays out to n ≥ 2tʰ⁻¹ − 1 for a tree h rungs tall. Solve for h and take the whole-block ceiling: h ≤ ⌈logₜ((n + 1)/2)⌉. At the archive, t = 100 and n = 1,000,000: the argument (n + 1)/2 = 500,000.5 sits between 100² = 10,000 and 100³ = 1,000,000, so the law reads ⌈log₁₀₀ 500,000.5⌉ = 3 — three reads, even for the emptiest legal shape.',
  },

  {
    kind: 'derivation',
    title: 'The height law — why a million keys never need a fourth read',
    statement: 'The reservation archive holds n = 1,000,000 bookings at minimum degree t = 100. Bound h, the height — the number of block reads a worst-case descent pays.',
    steps: [
      {
        label: 'The sparsest census',
        formula: 'n \\ge 2t^{h-1} - 1',
        explanation: 'The root holds its exempt minimum — 1 key, 2 children. Every node past the root holds its floor: t − 1 keys, t children. Rung 2 carries at least 2 nodes, rung 3 at least 2t, rung i at least 2tⁱ⁻² nodes, and the geometric sum of all the floors is 2tʰ⁻¹ − 1 keys even in the emptiest legal shape.',
      },
      {
        label: 'Solve for the height',
        formula: 't^{h-1} \\le \\frac{n+1}{2}',
        explanation: 'Rearrange the sparsest census: h − 1 rungs of t-fold fan-out must reach at least (n + 1)/2 keys’ worth of room, so tʰ⁻¹ cannot exceed (n + 1)/2. The 2 that divides is the sparsest root’s two children — the census counts the tree as one key on top and two sparse families below.',
      },
      {
        label: 'The whole-block ceiling',
        formula: 'h \\le \\lceil \\log_t \\frac{n+1}{2} \\rceil',
        explanation: 'The height is a whole number of block reads, and the tight whole-number reading of the inequality is the pinned law: take the ceiling of the logarithm. The archive’s own arithmetic below will confirm the form.',
      },
      {
        label: 'The archive walked',
        formula: '\\lceil \\log_{100} 500{,}000.5 \\rceil = 3',
        explanation: 'With (n + 1)/2 = 500,000.5: the base-100 ladder reads 100² = 10,000 below it and 100³ = 1,000,000 above it, so the logarithm sits strictly between 2 and 3 — and its ceiling is 3.',
      },
    ],
    result: 'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3 — even the sparsest degree-100 archive over 1,000,000 keys stands three reads tall: the 3-probe archive, now a theorem.',
  },

  {
    kind: 'formula',
    name: 'The B-tree height law',
    latex: 'h \\le \\lceil \\log_t \\frac{n+1}{2} \\rceil',
    note: 'A B-tree of n keys and minimum degree t ≥ 2 stands at most ⌈logₜ((n + 1)/2)⌉ rungs tall — rungs counted in block reads. The archive: ⌈log₁₀₀ 500,000.5⌉ = 3.',
  },

  {
    kind: 'formula',
    name: 'The fullest census',
    latex: 'n \\le (2t)^h - 1',
    note: 'A degree-t tree h rungs tall holds at most (2t)ʰ − 1 keys — every node packed at 2t − 1 keys, every lane filled. At t = 2, h = 2 that is 4² − 1 = 15 keys: a root of 3 over 4 leaves of 3. The archive’s million sits far under its ceiling.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The archive’s height, walked and sandwiched',
    steps: [
      'Take the law’s argument first: (n + 1)/2 = (1,000,000 + 1)/2 = 500,000.5 — the 2 divides because the sparsest root owns 2 children, so the census counts the tree as one key on top and two sparse families below, each carrying its half.',
      'So, place the argument on the base-100 ladder: 100² = 10,000 falls short of 500,000.5, and 100³ = 1,000,000 covers it — the logarithm sits strictly between 2 and 3, so its ceiling is 3.',
      'Now, check the sandwich from below: the sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys, and the archive’s 1,000,000 fits with room to spare — three reads always suffice.',
      'Check the sandwich from above: the sparsest 4-read tree holds at least 2 × 100³ − 1 = 1,999,999 keys — more than the archive owns, so a fourth read can never be forced on a million keys.',
      'Hence the height census closes: every degree-100 B-tree over a million bookings, the emptiest legal shape included, stands three reads tall — the valley’s archive is exactly that: the 3-probe archive, walked.',
    ],
    answer: 'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3. The sparsest 3-read tree holds at least 19,999 keys — a million fits; the sparsest 4-read tree needs at least 1,999,999 — never forceable. The archive stands three reads tall.',
  },

  {
    kind: 'para',
    text: 'Two readings of the law deserve a pause, because both are examiners’ favourites. First, the bound is a worst case over the sparsest legal shape: a tree kept fuller stands only shallower, never taller, than the bound — the law prices the emptiest archive the census permits and still returns 3. Second, the dividing 2 is not decoration. The census counts the sparsest root’s two children, and that halving turns a plain logarithm of n into a logarithm of (n + 1)/2 — worth exactly one read at the narrow degrees: at t = 2 over the same million keys, the law pins 19 reads where the balanced binary spine needs 20 levels. Forget the halving and you will answer 20 where the law pins 19 — one whole read, invented from nothing.',
  },

  { kind: 'heading', text: 'The B+ variant — a pure index over a chain of leaves' },

  {
    kind: 'para',
    text: 'The B-tree serves a single lookup perfectly, but the railway asks a second question the pure B-tree answers badly: the between-dates query. The fare archive must return every fare revision whose date falls between two given dates — not one booking but a run of them, packed leaf to leaf in date order. A plain B-tree can serve the run, but each new leaf it finds demands a fresh descent from the root: three probes, three probes, three probes again, for leaf blocks that were sitting side by side on the disk all along. The waste is structural — the tree has no way down except from the top. The **B+ tree** fixes it with two changes, and both are worth pinning precisely.',
  },

  {
    kind: 'para',
    text: 'First, the internal nodes become a **pure index**. No fare record rides an internal key: the internals hold route markers only — copies of keys that also live down below — and **all the data sits in the leaves**. Second, the leaves are chained: each leaf block carries a pointer to its right neighbour, leaf to leaf in key order, so the whole bottom rung is one walkable sequence — the **leaf chain**, the database’s own name for it being the sequential set. Everything else survives from the census unchanged: the key band, the children band, the same-rung leaves, the height law as derived — the B+ tree is the B census with the data evicted from the floors above and the ground floor sewn together.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'B+ tree', def: 'The B census rearranged: internals are a pure index, all data sits in the leaves, and the leaves are chained in key order — the database’s index of practice.' },
      { term: 'pure index', def: 'An internal store of route markers only — keys copied from below, carrying no records; the leaves hold every record.' },
      { term: 'leaf chain', def: 'The pointer from each leaf block to its right neighbour; the whole leaf rung becomes one walkable sequence, the sequential set.' },
      { term: 'sequential set', def: 'The database’s name for the chained leaves: the level where records live in key order, walkable end to end in one pass.' },
    ],
  },

  {
    kind: 'para',
    text: 'Now the between-dates walk. Descend once — three probes on the archive’s discipline — to the first leaf whose dates meet the range; scan it in the buffer; then follow the chain: each further leaf costs exactly one probe, and the walk stops at the first leaf past the upper date. A range spanning three leaf blocks costs 3 + 2 = 5 probes; a plain B-tree pays a fresh descent per leaf, 3 × 3 = 9. And the gap only grows with the range: a span of m leaves costs 3 + (m − 1) with the chain against 3m without — the chain reads each in-range leaf exactly once and never re-reads the spine above it. The walk is the algorithm block below, and its census is the whole argument for the variant.',
  },

  {
    kind: 'algorithm',
    title: 'B+-RANGE-WALK — the between-dates query',
    lines: [
      { code: 'descend to the first leaf meeting the date range', note: 'one descent — 3 probes on the archive’s index' },
      { code: 'scan the leaf in the buffer; collect the fares in range', note: 'the block arrived whole — no probe' },
      { code: 'while the next leaf’s first date ≤ the upper date:', note: 'the chain decides — one comparison' },
      { code: '    read the next leaf along the chain', note: 'one probe per further leaf — never a re-descent' },
      { code: 'stop past the upper date; return the collected fares', note: 'every in-range leaf read exactly once' },
    ],
    note: 'The census: 3 + (m − 1) probes for m in-range leaves, against 3m for a plain B-tree re-descending per leaf. The pure index above never changes while the chain is walked.',
  },

  {
    kind: 'para',
    text: 'The pure index has one honest cost, and it should be named. A B-tree search may stop early: the record rides the key, and a hit at an internal node ends the descent. A B+ search never stops early — every lookup runs to a leaf, because only leaves carry records. But the census prices this fairly: the leaves sit on the rung every full descent was heading for anyway, so the B+ lookup pays the same probe count as a B-tree miss, and the higher fan-out above — internal blocks freed of records pack more route keys into the same page — repays the missing shortcut with a shallower spine. The examiner’s version of the trade: the B+ gives up the early exit and buys the leaf chain; a workload of point lookups barely notices, a workload of range queries cannot live without it.',
  },

  {
    kind: 'table',
    caption: 'The variant census — the B-tree against the B+ tree, property by property. The internals’ role is the whole difference: route-and-carry against pure route; the leaf chain is the whole argument for it.',
    head: ['Property', 'The B-tree', 'The B+ tree'],
    rows: [
      ['Where the data lives', 'in every node — each key is a record', 'only in the leaves — the internals carry none'],
      ['The internal keys', 'the records themselves', 'route markers — copies, reappearing at the leaves'],
      ['The leaves', 'unlinked', 'chained in key order — the sequential set'],
      ['A single-key lookup', 'one descent — may stop early at an internal hit', 'one descent, always to the leaf'],
      ['A range query', 'a fresh descent per leaf found', 'one descent, then the chain — each leaf once'],
      ['Why the disk likes it', 'one structure carries all', 'the index above stays small; the data sits packed in order'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the pure index earns its keep',
    text: 'A B+ internal node that carries no records packs more route keys into the same block — a higher fan-out for the same block budget, a shallower tree for the same archive. The leaves, freed of routing duty, pack records in date order, which is exactly the order the between-dates query wants. The price is honesty about duplication: a key can appear in an index block and again in a leaf — the census calls the index keys copies, and the leaf is always the truth. One more dividend falls out for free: because the internals carry no data, the index above can be rebuilt or re-balanced without moving a single fare record below it.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Walk the between-dates census',
    steps: [
      'Take the query: every fare revision from April through December, on a fare archive that rides the same 100-way, 3-probe discipline — and suppose the in-range run fills three leaf blocks, L₂, L₃ and L₄ on the chain.',
      'So, pay the descent once: root block, one index block, the first in-range leaf L₂ — three probes, and L₂ scans whole in the buffer.',
      'Now, walk the chain: L₃ is one probe, L₄ is one more — each leaf block read exactly once, and the walk stops at L₅’s first date, which sits past the upper date: 3 + 2 = 5 probes.',
      'Check the census against the plain B-tree on the same range: it must re-descend for each in-range leaf — L₂, L₃, L₄ at 3 probes apiece — 3 × 3 = 9 probes for the same three blocks.',
      'Hence the arithmetic of the chain: 5 against 9 — and the wider the range, the wider the gap, for the chain pays one probe per further leaf while the re-descent pays a full spine per leaf.',
    ],
    answer: 'The B+ walk: 3 + 2 = 5 probes for three in-range leaves. The plain B-tree: 3 × 3 = 9. The chain reads each in-range leaf exactly once, and the margin grows a leaf at a time.',
  },

  {
    kind: 'para',
    text: 'The B+ tree is the disk index of practice — the database default — and it is worth saying plainly what this book owns and what it hands over. The shape, the census and the walks above are ours: the data structures book built them from the block up. The running of them at scale — page layouts, buffer management, concurrency on a hot index, bulk loading — belongs to the shelf’s Database Management Systems volume, and the hand-off is the last section’s business. First, the census has one more honesty to deliver: how full a node must be kept, and the B* answer that tightens it.',
  },
]
