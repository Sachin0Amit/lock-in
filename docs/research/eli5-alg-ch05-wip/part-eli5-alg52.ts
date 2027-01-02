
// ---------------------------------------------------------------------------
// seat 52 part part-alg52-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 ‘Red-Black Trees: the       */
/*  Guarantees Proved’ — part A: the chain disease of seat 5.1, the    */
/*  color contract (five clauses), and the witness register with its   */
/*  per-insert census. The honest spine: 5.1 named the disease (the    */
/*  sorted-insert chain, height n − 1); this seat sells the cure and   */
/*  PROVES it — five invariants, one height contract, priced on our    */
/*  own register 23, 41, 8, 36, 55, 3, 47, 61, 14: 6 recolors, 0       */
/*  rotations — pure recolor, said so honestly.                        */
/*  Figure builder: alg52ColorContractSvg (the five-clause panel).     */
/* ------------------------------------------------------------------ */

/* Body figure — the color contract: five chip rows, one clause per
   row, each stamped with its role in the height proof and a tiny
   glyph (color bits, black root over red children, sentinel squares,
   the legal red-over-black family, two walks with equal tallies).   */
function alg52ColorContractSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The five red-black clauses as a panel with badges one through five: every node carries one color bit, red or black; the root is black; every NIL sentinel leaf is black; a red node never has a red child; and every root-to-NIL walk carries the same black count, the black-height. Side glyphs show a red and a black disc, a black root over two red children, three sentinel squares, a legal red-over-black family, and two walks whose black tallies both read three. The footer assigns clauses two, four and five to the height proof, clauses one and three to its endpoints, and stamps the witness values: the singleton reads h 1 with bh 2, the nine-key witness reads h 4 with bh 3." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE COLOR CONTRACT — FIVE CLAUSES, ONE HEIGHT GUARANTEE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">every red-black tree keeps all five clauses at every instant; the height proof of part B spends clauses 2, 4 and 5</text>
  <circle cx="56" cy="92" r="16" fill="#1e293b"/>
  <text x="56" y="97" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">1</text>
  <text x="88" y="90" font-size="13.5" font-weight="700" fill="#1e293b">Every node is red or black</text>
  <text x="88" y="108" font-size="12" fill="#334155">one recorded bit per node — color is the tree's whole memory of its own promise</text>
  <circle cx="805" cy="88" r="13" fill="#dc2626"/>
  <text x="805" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">R</text>
  <circle cx="845" cy="88" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="845" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">B</text>
  <text x="805" y="116" text-anchor="middle" font-size="11" fill="#64748b">red</text>
  <text x="845" y="116" text-anchor="middle" font-size="11" fill="#64748b">black</text>
  <circle cx="56" cy="156" r="16" fill="#1e293b"/>
  <text x="56" y="161" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">2</text>
  <text x="88" y="154" font-size="13.5" font-weight="700" fill="#1e293b">The root is black</text>
  <text x="88" y="172" font-size="12" fill="#334155">the anchor at the top of every walk — clause 2 fires the one recolor on insert 23</text>
  <circle cx="825" cy="150" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="825" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">root</text>
  <line x1="813" y1="159" x2="794" y2="178" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="837" y1="159" x2="856" y2="178" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="790" cy="184" r="10" fill="#dc2626"/>
  <circle cx="860" cy="184" r="10" fill="#dc2626"/>
  <text x="825" y="206" text-anchor="middle" font-size="11" fill="#64748b">children may be red</text>
  <circle cx="56" cy="220" r="16" fill="#1e293b"/>
  <text x="56" y="225" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">3</text>
  <text x="88" y="218" font-size="13.5" font-weight="700" fill="#1e293b">Every NIL sentinel leaf is black</text>
  <text x="88" y="236" font-size="12" fill="#334155">the anchor at the bottom — every absent child points at one shared black NIL</text>
  <rect x="785" y="212" width="15" height="15" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <rect x="820" y="212" width="15" height="15" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <rect x="855" y="212" width="15" height="15" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <text x="828" y="246" text-anchor="middle" font-size="11" fill="#64748b">the shared sentinel, drawn thrice</text>
  <circle cx="56" cy="284" r="16" fill="#1e293b"/>
  <text x="56" y="289" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">4</text>
  <text x="88" y="282" font-size="13.5" font-weight="700" fill="#1e293b">A red node has two black children</text>
  <text x="88" y="300" font-size="12" fill="#334155">no red-red edge ever — clause 4 is the violation the fixup loop of part B hunts</text>
  <circle cx="825" cy="280" r="12" fill="#dc2626"/>
  <line x1="816" y1="289" x2="794" y2="306" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="834" y1="289" x2="856" y2="306" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="788" cy="312" r="10" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="862" cy="312" r="10" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="825" y="334" text-anchor="middle" font-size="11" fill="#64748b">the legal family: red over black</text>
  <circle cx="56" cy="366" r="16" fill="#1e293b"/>
  <text x="56" y="371" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">5</text>
  <text x="88" y="364" font-size="13.5" font-weight="700" fill="#1e293b">Every root-to-NIL walk carries the same black count</text>
  <text x="88" y="382" font-size="12" fill="#334155">clause 5 makes the tally one number — the black-height bh, the currency of the proof</text>
  <line x1="785" y1="356" x2="878" y2="356" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="785" cy="356" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="816" cy="356" r="8" fill="#dc2626"/>
  <circle cx="847" cy="356" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <rect x="872" y="350" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <line x1="785" y1="376" x2="878" y2="376" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="785" cy="376" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="816" cy="376" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="847" cy="376" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <rect x="872" y="370" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <rect x="906" y="352" width="76" height="28" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="944" y="370" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">both bh 3</text>
  <rect x="120" y="396" width="252" height="26" rx="6" fill="#e2e8f0"/>
  <text x="246" y="413" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">clauses 2 + 4 + 5 → the height proof</text>
  <rect x="404" y="396" width="236" height="26" rx="6" fill="#e2e8f0"/>
  <text x="522" y="413" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">clauses 1 + 3 → the endpoints</text>
  <rect x="672" y="396" width="216" height="26" rx="6" fill="#e2e8f0"/>
  <text x="780" y="413" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the sentinel makes 5 checkable</text>
  <text x="500" y="436" text-anchor="middle" font-size="11" fill="#64748b">witness values: the singleton 23B reads h 1 · bh 2 (root + sentinel); the finished nine-key witness reads h 4 · bh 3</text>
</svg>`
}

export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'The chain disease, and the contract that cures it',
  },
  {
    kind: 'para',
    text: 'Seat 5.1 closed on a warning shot. Its witness tree — seven CS-command keys inserted in the order fork, bash, kill, cron, nice, grep, tar — landed at height 3, met the decision-tree floor of $\\lceil \\lg 8 \\rceil = 3$ on the nose, and kept every unsuccessful hunt to at most 4 comparisons, height + 1. Then the same shelf showed the disease: insert the same seven keys in sorted order and the tree becomes a chain — bash → cron → fork → grep → kill → nice → tar — with height 6 = $n - 1$, where every hunt pays 7 node visits and $put()$ decays into a linear scan wearing tree clothes. The moral of that ending was never that binary search trees are bad. It is that an uncontracted BST is whatever the insertion order makes it, and some insertion orders are catastrophes.',
  },
  {
    kind: 'para',
    text: 'This seat sells and proves the cure. The idea is almost embarrassingly small: record one extra bit in every node — red or black — and force the finished tree to keep five color clauses at every instant. The clauses are chosen so that color discipline converts into height discipline: any tree that keeps them stands at most $2\\,\\lg(n+1)$ levels tall, a bound part B proves from scratch in four steps. At a million keys that ceiling reads thirty-nine edges or fewer; the chain disease paid 999,999 edges at the same size. Nothing is free, and the seat never pretends otherwise: the tree pays for the contract at insertion time, in recolors and rotations, and this seat prices that bill exactly, on a witness register of nine keys, every number engine-verified before a word of prose was written.',
  },
  {
    kind: 'para',
    text: 'One shelf note before the machinery. The Data Structures book carries its own header for this material — red-black trees live there, it says, and "there" means here — because its job is the engineering: insertion and deletion craft, and the AVL cousin with the stricter balance and the heavier update bill. This book\'s job is the claims. AVL holds its height closer to $\\lg n$ than red-black\'s $2\\,\\lg(n+1)$ does, and pays for that tightness with more rotations per update; the division of labor between the two shelves is deliberate — structure there, proof here. This seat proves red-black\'s guarantee, prices its fixup on our own register, and leaves the AVL craft where it lives.',
  },
  {
    kind: 'para',
    text: 'The contract has five clauses, and each one earns its keep. Clause 1: every node the tree stores is colored red or black — the one-bit memory the whole scheme runs on. Clause 2: the root is black, an anchor at the top of every walk. Clause 3: every leaf is black — and leaf here means the NIL sentinel that terminates each absent child pointer, an anchor at the bottom. Clause 4: a red node has two black children — no red-red edge ever, reds kept isolated along every walk. Clause 5: every root-to-NIL walk carries the same number of black nodes — all the tallies agree. The proof in part B will spend clauses 2, 4 and 5; clauses 1 and 3 exist so that the spent ones have clean endpoints to count from.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The color contract, formally',
    text: 'A red-black tree is a BST in which (1) every node carries a color, red or black; (2) the root is black; (3) every NIL sentinel leaf is black; (4) both children of a red node are black — equivalently, no walk contains two reds in a row; and (5) every root-to-NIL walk contains the same count of black nodes. All five hold at every instant, not merely at the end: the fixup loop of part B exists to restore them each time an insertion bends one.',
  },
  {
    kind: 'figure',
    caption: 'The color contract as a panel: five chip rows, one clause per row, each stamped with its role in the height proof and a tiny glyph; the footer splits the clauses into the three the proof spends (2, 4, 5) and the two that anchor its endpoints (1, 3).',
    svg: alg52ColorContractSvg(),
  },
  {
    kind: 'para',
    text: 'Read the panel slowly, because each row is a working tool rather than decoration. The sentinel row deserves the most care: in a real implementation every leaf\'s two absent children point at one shared NIL object, painted black once and for all, so clause 3 is true by construction and clause 5 has a uniform place to stop counting. Drawing discipline follows: whenever a figure in this seat shows a red node hanging at the bottom of a walk, the black square that ends the walk is the sentinel — present in the count even when the picture omits it. That convention matters the moment clause 5 is audited, because the tally runs from the black root down to the black sentinel, endpoints included, and the equality of all such tallies is exactly what makes the tree\'s blackness a single number rather than a per-path argument.',
  },
  {
    kind: 'para',
    text: 'That single number has a name: the black-height, $bh$ — the count of black nodes on a root-to-NIL walk, the root\'s black and the sentinel\'s black included. Clause 5 is what makes the definition honest: since every walk carries the same tally, $bh$ is well-defined, one number for the whole tree. The register will let you watch it move. The one-key tree 23B reads $h = 1$ — a single level — but $bh = 2$, because the walk to the sentinel already collects the root\'s black and the sentinel\'s own; the finished nine-key witness reads $h = 4$ levels (3 edges) with $bh = 3$. Keep both numbers in view in every table below: $h$ is the height the hunt pays for, $bh$ is the currency the proof spends, and the guarantee is the exchange rate between them — $h$ never more than twice $bh$.',
  },
  {
    kind: 'equation',
    latex: 'h \\le 2\\,bh \\le 2\\,\\lg(n+1)',
    note: 'the seat\'s theorem in one line: height at most twice the black-height, and black-height at most lg(n+1). Part B earns each inequality as a derivation step with the witness numbers stamped beside it; this block only states the destination.',
  },
  {
    kind: 'para',
    text: 'Now the witness. Nine distinct keys, inserted into an empty tree in this order: 23, 41, 8, 36, 55, 3, 47, 61, 14. For each insert the register prices two commodities — recolors and rotations — and audits two readouts, the height $h$ and the black-height $bh$, after the fixup settles. The census below is the seat\'s spine: part B walks every line of it, and the exercise ladder makes you re-walk it from memory. Two headlines before the walk. The register\'s total bill is 6 recolors and 0 rotations — a pure-recolor run, and the seat says so honestly rather than engineering a rotation into the story for drama. And the rotations the fixup law genuinely contains are priced on two dedicated mini-witnesses, $[10, 5, 1]$ and $[10, 1, 5]$, which part B walks in full.',
  },
  {
    kind: 'table',
    head: ['insert', 'ops (recolors, rotations)', 'h', 'bh', 'what the fixup did'],
    rows: [
      ['23', '(1, 0)', '1', '2', 'root turns black — the coda every first insert pays'],
      ['41', '(0, 0)', '2', '2', 'red child of a black root — legal on arrival'],
      ['8', '(0, 0)', '2', '2', 'red child of a black root — legal on arrival'],
      ['36', '(3, 0)', '3', '3', 'uncle 8 red → cascade ×2 (41→B, 8→B, 23→R), then the root re-black'],
      ['55', '(0, 0)', '3', '3', 'quiet landing under 41B'],
      ['3', '(0, 0)', '3', '3', 'quiet landing under 8B'],
      ['47', '(2, 0)', '4', '3', 'uncle 36 red → one cascade: 55→B, 36→B, 41→R; stops at black 23B'],
      ['61', '(0, 0)', '4', '3', 'quiet landing under 55B'],
      ['14', '(0, 0)', '4', '3', 'quiet landing under 36B'],
      ['TOTAL', '(6, 0)', '—', '—', 'pure recolor: six flips, zero rotations on the main witness'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table like an invoice, line by line. Six of the nine inserts are quiet: 41 and 8 arrive as red children of a black root and violate nothing; 55, 3, 61 and 14 land under black parents and likewise need no repair at all. The insert of 23 pays the coda every first insert pays — the new root arrives red, clause 2 demands a black root, and one recolor settles it. The two expensive lines are the cascades. Insert 36 lands under a red parent 41R whose sibling — 36\'s uncle — is the red 8R, so clause 4 fires: parent and uncle flip to black, the grandparent 23 flips to red, and the root re-black coda adds the third flip. Insert 47 lands under a red parent 55R whose uncle 36R is also red, so the same cascade fires once — two flips — and stops one level higher, at the black root 23B. Six recolors in total, zero rotations: on this register the cure is pure color arithmetic.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Pure recolor, stated honestly',
    text: 'The main witness never rotates — six inserts pay zero structural work — and the seat reports that plainly instead of dramatizing a rotation that did not happen. Rotations are real and non-negotiable: clause 4 cannot survive a red parent with a black uncle on color flips alone. So the seat prices them where they actually occur, on the two mini-witnesses of part B. Honest censuses report what the register did: 6 recolors, 0 rotations, and two dedicated witnesses for the structural case.',
  },
  {
    kind: 'para',
    text: 'What did the six flips buy? After the ninth insert the audit reads: height 4 levels (3 edges), black-height 3, five red nodes, four black nodes, and the in-order color strip 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R. Against the theorem the tree sits comfortably inside its contract: at nine keys the ceiling $2\\,\\lg(n+1) = 2\\,\\lg 10$ reads $6.643856$, and the witness stands 4. Watch the $bh$ column as the run progresses: 2, 2, 2, 3, 3, 3, 3, 3, 3 — it never decreases, and its single rise, at insert 36, is the cascade lifting the entire black skeleton by one level at once. The $h$ column climbs 1, 2, 2, 3, 3, 3, 4, 4, 4: height grows when a key lands deep, but inside the contract it may only grow as fast as the black currency can afford. That exchange rate is the whole proof, and part B prices it line by line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census line for 36, read by hand before part B prices it',
    steps: [
      'Take the BST walk first, colors aside: 36 is larger than 23 (go right) and smaller than 41 (go left), so the new node hangs as 41R\'s left child — the walk costs two comparisons and holds no color opinion at all.',
      'So, audit the family: parent 41R is red, which violates clause 4 the moment the red child appears; the uncle — the grandparent 23B\'s other child — is 8R, also red; the grandparent itself is 23B.',
      'Now, apply the uncle-red law: flip parent 41 and uncle 8 to black (two recolors) and flip grandparent 23 to red — the red-red edge is gone because the child 36 now sits under a black parent.',
      'Check the coda: the grandparent that just turned red is the ROOT, and clause 2 demands a black root, so one more recolor re-blacks it — three recolors in all, zero rotations.',
      'Hence the census line: 36 → (3, 0), with h rising to 3 and bh rising to 3 — every root-to-NIL walk now collects exactly one more black than before, which is precisely what the cascade is for.',
    ],
    answer: '36 → (3, 0): uncle-red cascade ×2 plus the root re-black; the tree lands at h 3, bh 3 with zero rotations.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'red-black property', def: 'the five-clause contract — colored nodes, black root, black NIL sentinels, no red-red edge, equal black counts on every root-to-NIL walk — that a red-black tree keeps at every instant; the contract converts color discipline into the height bound h ≤ 2 lg(n+1).' },
      { term: 'black-height', def: 'the count of black nodes on a root-to-NIL walk, the root\'s black and the sentinel\'s black included; clause 5 makes every walk agree, so bh is one number for the whole tree — the witness reads bh 3 at h 4 levels, and the singleton 23B reads bh 2 at h 1.' },
      { term: 'NIL sentinel', def: 'the shared black leaf object that terminates every absent child pointer; it anchors clause 3 at the bottom of every walk and gives clause 5 a uniform place to stop counting.' },
      { term: 'uncle', def: 'the sibling of a new node\'s parent — the grandparent\'s other child; the fixup law of part B branches on the uncle\'s color first: red uncle → recolor cascade, black uncle → rotations.' },
      { term: 'recolor cascade', def: 'the uncle-red fixup: parent and uncle flip to black, grandparent flips to red, and the violation may climb two levels and repeat; on the witness it fires at insert 36 (with the root re-black coda: 3 recolors) and at insert 47 (2 recolors).' },
      { term: 'rotation', def: 'the O(1) structural repair that re-parents two nodes and one subtree while preserving BST order exactly; red-black insertion needs at most two per insert, and the witness register\'s pure-recolor run uses none.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The colors are not decoration',
    text: 'Drop a clause and the chain disease walks back in. Paint every node red and clause 2 fails at the root while clause 4 fails at every internal edge — the tree is the plain BST again, chain heights and all. Delete clause 5 alone and something subtler breaks: the black tally stops being one number, so the counting argument of part B has no currency to spend and the height bound becomes unprovable — which in practice means unenforced. The exam bench loves this question in both directions: name the clause a given tree violates, and name what dies when a clause is removed. Answer from the five clauses, never from vibes.',
  },
  {
    kind: 'para',
    text: 'Part B now walks the machinery in the order the census demands: the fixup loop and its branching on the uncle\'s color; the insert-36 and insert-47 cascades on the growing witness; the two rotation mini-witnesses — $[10, 5, 1]$ straight-line and $[10, 1, 5]$ zigzag — which carry the structural half of the law; and then the guarantee itself, in four derivation steps with the witness numbers stamped beside each one. Keep the census table open as you read. Every number part B derives is already printed there, and the honest pleasure of this seat is watching the prose arrive at digits the engine printed first.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-alg52-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 — part B: insertion fixup   */
/*  priced on the register, the two rotation mini-witnesses, and the   */
/*  guarantee proof (black-height ≥ h/2 → n ≥ 2^bh − 1 → bh ≤          */
/*  lg(n+1) → h ≤ 2 lg(n+1)) with the witness check 9 ≥ 2³ − 1 = 7.    */
/*  Figure builders: alg52RecolorCascadeSvg, alg52WitnessGrowthSvg,    */
/*  alg52SingleRotationSvg, alg52DoubleRotationSvg,                    */
/*  alg52GuaranteeChartSvg.                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the insert-36 cascade alone: the three-node family
   (parent 41R, child 36R, uncle 8R, grandparent 23B) before and after
   the flip, the recolor arrow labeled, the root coda stamped.       */
function alg52RecolorCascadeSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 420" role="img" aria-label="The insert-36 recolor cascade in two frames. Before: the grandparent 23B is black, its children 8R and 41R are red, and the new node 36R hangs under 41R, so a red-red edge exists between 41R and 36R with the uncle 8R also red. After: parent 41 and uncle 8 have flipped to black and grandparent 23 has flipped to red and then been re-blacked as the root coda, while 36 stays red legally under the now-black 41. The arrow between the frames is labeled flip parent and uncle to black, flip grandparent to red, then the root re-black coda, and the bill reads 3 recolors, 0 rotations, with h 3 and bh 3: every root-to-NIL walk gains exactly one black." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INSERT-36 CASCADE — UNCLE RED, SO ONLY COLORS MOVE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the family: parent 41R · child 36R · uncle 8R · grandparent 23B — clause 4 fires, clause 5 never needs surgery</text>
  <text x="210" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">BEFORE — 36 arrives red under 41R</text>
  <line x1="210" y1="130" x2="120" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="210" y1="130" x2="300" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="300" y1="205" x2="255" y2="275" stroke="#94a3b8" stroke-width="1.4"/>
  <ellipse cx="278" cy="240" rx="62" ry="56" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="210" cy="130" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="210" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="120" cy="205" r="15" fill="#dc2626"/>
  <text x="120" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="300" cy="205" r="15" fill="#dc2626"/>
  <text x="300" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="255" cy="275" r="15" fill="#dc2626"/>
  <text x="255" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">36R</text>
  <text x="210" y="322" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">clause 4 violated: red parent 41R over red child 36R</text>
  <text x="210" y="340" text-anchor="middle" font-size="11.5" fill="#334155">uncle 8R is red too — the uncle-red law applies</text>
  <line x1="392" y1="210" x2="556" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="566,210 550,204 550,216" fill="#2563eb"/>
  <text x="475" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">flip parent + uncle to black</text>
  <text x="475" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">flip grandparent to red</text>
  <text x="475" y="232" text-anchor="middle" font-size="11.5" fill="#334155">then the coda: the root re-blacks itself</text>
  <text x="475" y="250" text-anchor="middle" font-size="11.5" fill="#334155">(clause 2 — one more recolor)</text>
  <text x="770" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">AFTER — clause 4 restored, clause 5 intact</text>
  <line x1="770" y1="130" x2="680" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="770" y1="130" x2="860" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="860" y1="205" x2="815" y2="275" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="770" cy="130" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="770" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="680" cy="205" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="680" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="860" cy="205" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="860" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">41B</text>
  <circle cx="815" cy="275" r="15" fill="#dc2626"/>
  <text x="815" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">36R</text>
  <rect x="628" y="312" width="80" height="26" rx="6" fill="#e2e8f0"/>
  <text x="668" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">8: R→B</text>
  <rect x="718" y="312" width="84" height="26" rx="6" fill="#e2e8f0"/>
  <text x="760" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">41: R→B</text>
  <rect x="812" y="312" width="148" height="26" rx="6" fill="#e2e8f0"/>
  <text x="886" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">23: R→B (root coda)</text>
  <rect x="690" y="354" width="170" height="30" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="775" y="374" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">(3, 0) · h 3 · bh 3</text>
  <text x="500" y="408" text-anchor="middle" font-size="11.5" fill="#64748b">every root-to-NIL walk gains exactly one black — bh rises 2 → 3; BST order and clause 5 never needed a rotation</text>
</svg>`
}

/* Body figure — the witness tree's growth in three frames: after
   23+41+8, after the 36 cascade with its color flips stamped, and
   the final nine-key tree with every node's color.                 */
function alg52WitnessGrowthSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 430" role="img" aria-label="The witness tree's growth in three frames. Frame one, after inserts 23, 41 and 8: a black root 23B over two red children 8R and 41R, with black NIL sentinel squares drawn under every missing child, reading h 2 and bh 2. Frame two, after insert 36: the cascade has flipped 8 and 41 to black and the root coda has re-blacked 23 after its brief red turn, so the tree reads 23B with 8B and 41B, and the new red 36R hangs under 41B; the bill is 3 recolors, 0 rotations, h 3, bh 3. Frame three, the final tree after all nine keys: root 23B; left subtree 8B with red children 3R and 14R; right subtree 41R with black children 36B and 55B; and 55B with red children 47R and 61R — five red nodes, four black, h 4 levels, bh 3, with the in-order strip 3R 8B 14R 23B 36B 41R 47R 55B 61R printed beneath in each key's own color." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="530" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WITNESS GROWS — THREE FRAMES FROM THE REGISTER</text>
  <text x="530" y="46" text-anchor="middle" font-size="12" fill="#64748b">after 23 + 41 + 8 · after the 36 cascade · the final tree, all nine keys colored</text>
  <text x="175" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">after 23, 41, 8</text>
  <line x1="175" y1="150" x2="105" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="175" y1="150" x2="245" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="105" y1="220" x2="82" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="105" y1="220" x2="124" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="245" y1="220" x2="222" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="245" y1="220" x2="264" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="175" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="175" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="105" cy="220" r="14" fill="#dc2626"/>
  <text x="105" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="245" cy="220" r="14" fill="#dc2626"/>
  <text x="245" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <rect x="75" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="117" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="215" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="257" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="175" y="296" text-anchor="middle" font-size="11" fill="#64748b">the black squares are the NIL sentinels</text>
  <rect x="112" y="310" width="126" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="175" y="327" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">h 2 · bh 2 · (0, 0)</text>
  <text x="515" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">after 36 — cascade ×2 + root coda</text>
  <line x1="515" y1="150" x2="425" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="515" y1="150" x2="605" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="605" y1="220" x2="560" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="515" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="515" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="425" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="425" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="605" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="605" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41B</text>
  <circle cx="560" cy="290" r="14" fill="#dc2626"/>
  <text x="560" y="295" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">36R</text>
  <rect x="330" y="238" width="72" height="24" rx="6" fill="#e2e8f0"/>
  <text x="366" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">8: R→B</text>
  <rect x="648" y="238" width="76" height="24" rx="6" fill="#e2e8f0"/>
  <text x="686" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">41: R→B</text>
  <rect x="586" y="116" width="128" height="24" rx="6" fill="#e2e8f0"/>
  <text x="650" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">23: B→R→B (coda)</text>
  <rect x="438" y="330" width="154" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>
  <text x="515" y="347" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">(3, 0) · h 3 · bh 3</text>
  <text x="875" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">the final tree — all nine keys</text>
  <line x1="860" y1="150" x2="765" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="860" y1="150" x2="955" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="765" y1="220" x2="715" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="765" y1="220" x2="810" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="955" y1="220" x2="905" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="955" y1="220" x2="1000" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="1000" y1="290" x2="950" y2="355" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="1000" y1="290" x2="1040" y2="355" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="860" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="860" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="765" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="765" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="955" cy="220" r="14" fill="#dc2626"/>
  <text x="955" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="715" cy="290" r="13" fill="#dc2626"/>
  <text x="715" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3R</text>
  <circle cx="810" cy="290" r="13" fill="#dc2626"/>
  <text x="810" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">14R</text>
  <circle cx="905" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="905" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">36B</text>
  <circle cx="1000" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="1000" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">55B</text>
  <circle cx="950" cy="355" r="13" fill="#dc2626"/>
  <text x="950" y="359" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">47R</text>
  <circle cx="1040" cy="355" r="13" fill="#dc2626"/>
  <text x="1040" y="359" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">61R</text>
  <rect x="720" y="386" width="290" height="26" rx="6" fill="#e2e8f0"/>
  <text x="865" y="403" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">(6, 0) total · h 4 levels · bh 3 · 5 red / 4 black</text>
  <text x="875" y="424" text-anchor="middle" font-size="11.5" font-weight="700"><tspan fill="#dc2626">3R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">8B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">14R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">23B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">36B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">41R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">47R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">55B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">61R</tspan></text>
</svg>`
}

/* Body figure — the [10, 5, 1] straight-line case: before (red-red
   over a black NIL uncle), the recolor pair, the single right-
   rotation arc at 10, and the after tree 5B(1R, 10R).              */
function alg52SingleRotationSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 410" role="img" aria-label="The single-rotation mini-witness on inserts 10, 5 and 1. Before: root 10B with red left child 5R and 5R's red left child 1R, so a red-red edge runs from 5R to 1R while the uncle of 1 is the black NIL sentinel; the frame marks the straight-line shape, left child over left child. The middle lane stamps the same two recolors the cascade family uses, 5 to black and 10 to red, and draws one right-rotation arc at 10, labeled as the only structural move. After: 5B is the root with red children 1R and 10R, black sentinels under each, reading bh 2 and 2 levels, with the third insert's bill of 1 recolor and 1 rotation. The footer records that BST order survives the rotation because 1, then 5, then 10 is the in-order both before and after." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">MINI-WITNESS [10, 5, 1] — STRAIGHT LINE: ONE RIGHT ROTATION AT 10</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">per-insert ops (1, 0), (0, 0), (1, 1) — the third insert meets red parent 5R and a black NIL uncle</text>
  <text x="190" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">BEFORE — straight line: left over left</text>
  <line x1="190" y1="140" x2="120" y2="215" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="190" y1="140" x2="262" y2="180" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="120" y1="215" x2="88" y2="280" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="120" y1="215" x2="152" y2="255" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="88" y1="280" x2="66" y2="322" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="88" y1="280" x2="110" y2="322" stroke="#94a3b8" stroke-width="1.1"/>
  <ellipse cx="102" cy="248" rx="58" ry="58" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="190" cy="140" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="190" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="120" cy="215" r="14" fill="#dc2626"/>
  <text x="120" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="88" cy="280" r="13" fill="#dc2626"/>
  <text x="88" y="284" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <rect x="255" y="176" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="146" y="253" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="60" y="322" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="104" y="322" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="190" y="352" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">clause 4 violated: red parent 5R over red child 1R</text>
  <text x="250" y="370" text-anchor="middle" font-size="11.5" fill="#334155">the uncle is the NIL sentinel — black, so colors alone cannot repair this</text>
  <path d="M 132 172 Q 185 62 258 104" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/>
  <polygon points="266,109 250,108 255,96" fill="#7c3aed"/>
  <text x="490" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">ONE right rotation at 10</text>
  <text x="490" y="140" text-anchor="middle" font-size="11.5" fill="#64748b">the arc: 5 rises over 10 and takes the root</text>
  <rect x="392" y="164" width="196" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="490" y="181" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">recolor 5: R→B</text>
  <rect x="392" y="196" width="196" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="490" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">recolor 10: B→R</text>
  <text x="490" y="248" text-anchor="middle" font-size="11.5" fill="#334155">colors first, then the lift —</text>
  <text x="490" y="266" text-anchor="middle" font-size="11.5" fill="#334155">structure moves exactly once, the tallies never notice</text>
  <text x="800" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">AFTER — root 5B, children 1R and 10R</text>
  <line x1="800" y1="150" x2="720" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="800" y1="150" x2="880" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="720" y1="220" x2="698" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="720" y1="220" x2="740" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="880" y1="220" x2="858" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="880" y1="220" x2="902" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="800" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="800" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5B</text>
  <circle cx="720" cy="220" r="14" fill="#dc2626"/>
  <text x="720" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="880" cy="220" r="14" fill="#dc2626"/>
  <text x="880" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10R</text>
  <rect x="692" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="734" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="852" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="896" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="698" y="300" width="204" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="800" y="317" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">in-order: 1R · 5B · 10R</text>
  <rect x="698" y="334" width="204" height="26" rx="6" fill="#e2e8f0"/>
  <text x="800" y="351" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">bh 2 · 2 levels · bill (1, 1)</text>
  <text x="500" y="392" text-anchor="middle" font-size="11.5" fill="#64748b">BST order survives the rotation: 1 &lt; 5 &lt; 10 — the in-order walk reads the same before and after</text>
</svg>`
}

/* Body figure — the [10, 1, 5] zigzag case in three frames: the
   zigzag violation, the left pre-rotation at 1, the same two
   recolors, and the right rotation at 10 into the final tree.      */
function alg52DoubleRotationSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 430" role="img" aria-label="The double-rotation mini-witness on inserts 10, 1 and 5, drawn in three frames. Frame A: root 10B with red left child 1R and 1R's red right child 5R — a zigzag, with the uncle of 5 the black NIL sentinel, so clause 4 is violated and colors alone cannot repair it. The first arrow performs one left rotation at 1, lifting 5 into 1's place. Frame B: the straight-line shape, root 10B with red left child 5R and 5R's red left child 1R, where the same two recolors as the straight-line witness fire, 5 to black and 10 to red. The second arrow performs one right rotation at 10. Frame C: the final tree 5B with red children 1R and 10R, bh 2 and 2 levels, identical in-order to the single-rotation witness — the third insert's bill is 1 recolor and 2 rotations, and the footer prices the cap: no insertion ever needs more than two rotations." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="530" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">MINI-WITNESS [10, 1, 5] — ZIGZAG: LEFT AT 1, THEN RIGHT AT 10</text>
  <text x="530" y="46" text-anchor="middle" font-size="12" fill="#64748b">per-insert ops (1, 0), (0, 0), (1, 2) — the two-rotation family, plus the same two recolors</text>
  <text x="160" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">A — zigzag: 5 hangs right of 1R</text>
  <line x1="160" y1="150" x2="105" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="160" y1="150" x2="232" y2="190" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="105" y1="225" x2="152" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="105" y1="225" x2="78" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <ellipse cx="128" cy="258" rx="50" ry="56" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="160" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="160" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="105" cy="225" r="14" fill="#dc2626"/>
  <text x="105" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="152" cy="290" r="13" fill="#dc2626"/>
  <text x="152" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">5R</text>
  <rect x="226" y="186" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="72" y="260" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="160" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">red parent 1R, black NIL uncle,</text>
  <text x="160" y="352" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">child on the wrong side — the zigzag</text>
  <line x1="298" y1="210" x2="398" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="408,210 392,204 392,216" fill="#2563eb"/>
  <text x="353" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">FIRST: one LEFT</text>
  <text x="353" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">rotation at 1</text>
  <text x="535" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">B — straight now: left over left</text>
  <line x1="535" y1="150" x2="465" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="535" y1="150" x2="607" y2="190" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="465" y1="225" x2="425" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="465" y1="225" x2="512" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="535" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="535" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="465" cy="225" r="14" fill="#dc2626"/>
  <text x="465" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="425" cy="290" r="13" fill="#dc2626"/>
  <text x="425" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <rect x="601" y="186" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="506" y="260" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="562" y="240" width="124" height="24" rx="6" fill="#e2e8f0"/>
  <text x="624" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">recolor 5: R→B</text>
  <rect x="562" y="270" width="124" height="24" rx="6" fill="#e2e8f0"/>
  <text x="624" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">recolor 10: B→R</text>
  <text x="535" y="334" text-anchor="middle" font-size="11.5" fill="#334155">the same two recolors as the</text>
  <text x="535" y="352" text-anchor="middle" font-size="11.5" fill="#334155">straight-line case fire here</text>
  <line x1="668" y1="210" x2="768" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="778,210 762,204 762,216" fill="#2563eb"/>
  <text x="723" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">THEN: one RIGHT</text>
  <text x="723" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">rotation at 10</text>
  <text x="910" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">C — the final tree</text>
  <line x1="910" y1="150" x2="830" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="910" y1="150" x2="990" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="830" y1="225" x2="808" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="225" x2="850" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="990" y1="225" x2="968" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="990" y1="225" x2="1010" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="910" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="910" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5B</text>
  <circle cx="830" cy="225" r="14" fill="#dc2626"/>
  <text x="830" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="990" cy="225" r="14" fill="#dc2626"/>
  <text x="990" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10R</text>
  <rect x="802" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="844" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="962" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="1004" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="800" y="296" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="910" y="313" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">in-order: 1R · 5B · 10R</text>
  <rect x="800" y="330" width="220" height="26" rx="6" fill="#e2e8f0"/>
  <text x="910" y="347" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">bh 2 · 2 levels · bill (1, 2)</text>
  <text x="780" y="382" text-anchor="middle" font-size="11.5" fill="#334155">same final tree as [10, 5, 1] — the rotations converge</text>
  <text x="530" y="412" text-anchor="middle" font-size="11.5" fill="#64748b">the cap, priced: no insertion ever needs more than two rotations — one to straighten a zigzag, one to finish</text>
</svg>`
}

/* Body figure — the guarantee chart: the ceiling 2 lg(n+1) against
   the perfect floor ceil lg(n+1) at n = 7, 15, 1023, 1 000 000,
   paired bars on one honest axis.                                  */
function alg52GuaranteeChartSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 470" role="img" aria-label="The guarantee chart: paired bars comparing the red-black ceiling 2 lg of n plus 1 against the perfect-BST floor, the ceiling of lg of n plus 1, at n equals 7, 15, 1023 and 1,000,000. The blue ceiling bars read 6, 8, 20 and 39.86; the green floor bars read 3, 4, 10 and 20. At every power of two the ratio is exactly two, so the guarantee never exceeds double the perfect shape. The annotation stamps the exact million-key arithmetic: lg 1000001 = 19.931568, doubled = 39.863137, hence at most 39 edges per hunt, where the chain disease paid 999,999." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CEILING VS THE PERFECT FLOOR — 2 lg(n+1) NEVER DOUBLES PAST IT</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">blue bars: the red-black ceiling 2 lg(n+1) · green bars: the perfect-BST floor ceil lg(n+1)</text>
  <rect x="100" y="58" width="14" height="14" fill="#2563eb"/>
  <text x="122" y="70" font-size="11.5" fill="#334155">ceiling 2 lg(n+1)</text>
  <rect x="100" y="82" width="14" height="14" fill="#059669"/>
  <text x="122" y="94" font-size="11.5" fill="#334155">perfect floor ceil lg(n+1)</text>
  <line x1="90" y1="320" x2="950" y2="320" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="240" x2="950" y2="240" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="160" x2="950" y2="160" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="80" x2="950" y2="80" stroke="#e2e8f0" stroke-width="1"/>
  <text x="82" y="324" text-anchor="end" font-size="11" fill="#94a3b8">10</text>
  <text x="82" y="244" text-anchor="end" font-size="11" fill="#94a3b8">20</text>
  <text x="82" y="164" text-anchor="end" font-size="11" fill="#94a3b8">30</text>
  <text x="82" y="84" text-anchor="end" font-size="11" fill="#94a3b8">40</text>
  <rect x="182" y="352" width="46" height="48" fill="#2563eb"/>
  <rect x="232" y="376" width="46" height="24" fill="#059669"/>
  <text x="205" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">6</text>
  <text x="255" y="368" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">3</text>
  <rect x="382" y="336" width="46" height="64" fill="#2563eb"/>
  <rect x="432" y="368" width="46" height="32" fill="#059669"/>
  <text x="405" y="328" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">8</text>
  <text x="455" y="360" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">4</text>
  <rect x="582" y="240" width="46" height="160" fill="#2563eb"/>
  <rect x="632" y="320" width="46" height="80" fill="#059669"/>
  <text x="605" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">20</text>
  <text x="655" y="312" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">10</text>
  <rect x="782" y="81" width="46" height="319" fill="#2563eb"/>
  <rect x="832" y="240" width="46" height="160" fill="#059669"/>
  <text x="805" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">39.86</text>
  <text x="855" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">20</text>
  <line x1="90" y1="400" x2="950" y2="400" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="230" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 7</text>
  <text x="430" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 15</text>
  <text x="630" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 1023</text>
  <text x="830" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 1 000 000</text>
  <text x="500" y="446" text-anchor="middle" font-size="11.5" fill="#334155">at n = 1 000 000: lg 1000001 = 19.931568, 2 × = 39.863137 → 39 edges max — the chain disease paid 999 999</text>
  <text x="500" y="464" text-anchor="middle" font-size="11" fill="#64748b">the ratio ceiling / floor stays exactly 2 at every power of two — the guarantee never exceeds double the perfect shape</text>
</svg>`
}

export const blocks52b: Block[] = [
  {
    kind: 'heading',
    text: 'Fixup priced: cascades, rotations, and the proof',
  },
  {
    kind: 'para',
    text: 'Every insertion is three moves. First the ordinary BST walk finds the new node\'s parent — colors play no role in the descent. Second, the newcomer is painted red on arrival, and the reason is worth pausing on: painting it black would add a black to its own walks and to nobody else\'s, breaking clause 5\'s fresh tallies instantly, while red changes no tally at all — red is the only color that can enter the tree for free. Third comes the fixup loop, whose invariant is worth stating precisely: at every instant exactly one clause is potentially broken, clause 4, and only along the single edge between the tracked node and its parent; clauses 1, 2, 3 and 5 are untouched by construction. Each loop iteration either eliminates the violation outright or pushes it two levels up the tree, and the coda — re-black the root if the climb ever reaches it — is a hard stop. Termination is structural, not hopeful.',
  },
  {
    kind: 'para',
    text: 'The loop reads exactly one piece of the world before it acts: the color of the tracked node\'s uncle, the grandparent\'s other child. If the parent is black, nothing is broken and the loop never starts — the six quiet rows of the census. If the parent is red and the uncle is red too, the repair is pure color: parent and uncle flip to black, grandparent flips to red, and the violation — if any survives — now sits two levels higher, where the same law applies again. If the parent is red but the uncle is black, no recolor can work, and the law turns structural: the shape of the violation, straight line or zigzag, decides whether one rotation or two will finish the job. Three shapes, three bills — the complete case law of insertion:',
  },
  {
    kind: 'list',
    items: [
      'Uncle red → the recolor cascade: parent and uncle flip to black, grandparent flips to red, the violation climbs two levels and may repeat; the root re-black coda ends every climb. Witness lines: insert 36 bills (3, 0) and insert 47 bills (2, 0).',
      'Uncle black, straight line → one rotation: recolor the parent to black and the grandparent to red — the same two flips the cascade uses — then rotate the grandparent once toward the child. Witness: [10, 5, 1], whose third insert bills (1, 1).',
      'Uncle black, zigzag → two rotations: one pre-rotation at the parent straightens the zigzag into a line, the same two recolors fire, and one rotation at the grandparent finishes. Witness: [10, 1, 5], whose third insert bills (1, 2).',
    ],
  },
  {
    kind: 'para',
    text: 'Walk the expensive lines of the census now, starting with insert 36. The BST descent goes right at 23 and left at 41, hanging the newcomer 36R under 41R — two comparisons, no color opinion. The audit finds the family: parent 41R red, uncle 8R red, grandparent 23B black. The uncle-red law fires: 41 and 8 flip to black (two recolors) and 23 flips to red — the red-red edge is gone because 36 now sits under a black parent. Then the coda: the grandparent that just turned red is the root, clause 2 demands a black root, and one more recolor re-blacks it. The census line reads 36 → (3, 0): three flips, zero rotations, h rising to 3 and bh rising to 3.',
  },
  {
    kind: 'para',
    text: 'What the cascade did to clause 5 deserves its own sentence, because it is the whole point of the move. Before the insert, every root-to-NIL walk carried two blacks — the root\'s and the sentinel\'s. After it, every walk carries three: 23B → 8B → NIL, 23B → 41B → 36R → NIL, 23B → 41B → NIL, all three tallying identically. The cascade raised the entire black skeleton by one level in a single move, every walk gained the same black, clause 5 was preserved throughout, and not one pointer moved. That is what "pure recolor" means mechanically: the currency grew, the structure did not.',
  },
  {
    kind: 'figure',
    caption: 'The insert-36 cascade alone: the three-node family (parent 41R, child 36R, uncle 8R, grandparent 23B) before and after the flip, the arrow labeled with the two black flips and the grandparent red, the root re-black coda stamped, bill (3, 0) boxed.',
    svg: alg52RecolorCascadeSvg(),
  },
  {
    kind: 'para',
    text: 'Read Figure 2 as the cascade\'s anatomy lesson. The dashed ring in the before-frame marks the only broken clause — the red-red edge from 41R to 36R — and the uncle\'s redness is what licenses the color-only repair. The after-frame shows why the newcomer 36 stays red legally: its parent is now the black 41B, so clause 4 holds without touching the child at all. The three stamp chips name the flips in order, 8: R→B, 41: R→B, and 23: R→B as the root coda, and the bill chip totals them the way the engine counts — individually, three recolors, not "a cascade" as one opaque event. The arrow between frames carries the honest headline: only colors moved.',
  },
  {
    kind: 'para',
    text: 'Insert 47 runs the same law one level higher. The descent goes right at 23, right at 41, left at 55, hanging 47R under 55R — and the family reads parent 55R red, uncle 36R red (36 has been red since its own insert, never recolored since), grandparent 41B black. The uncle-red cascade fires once: 55 flips to black, 36 flips to black, 41 flips to red — two recolors — and the climb stops immediately, because 41\'s new parent is the black root 23B. The census line reads 47 → (2, 0), h rising to 4 while bh stays 3. Notice the contrast with insert 36: there the cascade grew the black skeleton, here it merely moved blackness around — 36 gained a black, 41 lost one, and every walk through the right subtree still tallies exactly three. Height grew inside the contract because a key landed deep; the currency did not need to.',
  },
  {
    kind: 'para',
    text: 'Assemble the whole run — the register 23, 41, 8, 36, 55, 3, 47, 61, 14, landed in that order — and the final tree is this, by parents: root 23B; left subtree 8B with children 3R (left) and 14R (right); right subtree 41R with children 36B (left) and 55B (right); and 55B\'s children 47R (left) and 61R (right). Five red nodes, four black; bh 3; height 4 levels, 3 edges; in-order 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R. Draw it once by hand from the parent list and check the tallies yourself: 23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL, and 23B → 41R → 55B → 47R → NIL each collect exactly three blacks, sentinel included.',
  },
  {
    kind: 'figure',
    caption: 'The witness tree\'s growth in three frames: after 23, 41, 8 (black root, two red children, the NIL sentinels drawn); after 36 (the cascade\'s flips stamped R→B with the root\'s B→R→B coda); and the final nine-key tree with every node\'s color, the in-order strip 3R 8B 14R 23B 36B 41R 47R 55B 61R printed beneath in each key\'s own color.',
    svg: alg52WitnessGrowthSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 3 tells the register\'s story at a glance. Frame one is the quiet after 23, 41 and 8: a black root over two red children, sentinels drawn, h 2 and bh 2 — the shape clause 4 is happiest with. Frame two catches the cascade mid-invoice: the tree after 36 with its flips stamped, 8 and 41 darkened, 23 shown as B→R→B to honor the root\'s brief red turn, and the bill (3, 0) with h 3 and bh 3. Frame three is the finished nine-key tree, every color in place, with the totals chip reading (6, 0) · h 4 levels · bh 3 · 5 red / 4 black. The in-order strip beneath frame three is the pinned final state, each key in its own color — the exercise ladder will make you reproduce both the shape and the strip from memory.',
  },
  {
    kind: 'para',
    text: 'Now the structural half of the law, and the honest reason rotations exist at all. With a black uncle, no pure recolor can work: paint the red parent black and its own walk gains a black that the walks through the black uncle\'s side never match — clause 5 breaks at the grandparent the moment clause 4 is repaired. The fix must therefore move structure, and the rotation is exactly that move: a strictly local re-parenting of two nodes and one subtree, constant time, which swings the black-uncle side so that the tallies rebalance. Two properties make rotations safe. They preserve BST order exactly — the in-order walk reads the same before and after, only the pointers change — and they restore clause 5 in one stroke, because the subtree that was too heavy by one black is slid underneath the new root where the recolored parent\'s black can cover it. Insertion never needs more than two: one to straighten a zigzag into a line, one to finish.',
  },
  {
    kind: 'para',
    text: 'The straight-line case first, on mini-witness [10, 5, 1]. Insert 10 arrives as root and pays the familiar coda: (1, 0). Insert 5 lands as the red left child of the black root: (0, 0). Insert 1 walks left at 10, left at 5, and hangs as 5R\'s left child — red parent 5R, uncle the black NIL sentinel, child aligned with its parent: the straight line. The law fires: recolor 5 to black, recolor 10 to red — the same two flips the cascade family uses — and then ONE right rotation at 10 lifts 5 into the root\'s place, dropping 10 to the red right child. The census line reads (1, 1): one recolor pair plus one rotation. The final tree is 5B with red children 1R and 10R — in-order 1R, 5B, 10R — with bh 2 and 2 levels, every walk through it tallying the root\'s black plus the sentinel\'s.',
  },
  {
    kind: 'figure',
    caption: 'The [10, 5, 1] straight-line case: before (red parent 5R over red child 1R, black NIL uncle, sentinels drawn), the recolor pair stamped, the single right-rotation arc at 10 drawn as the only structural move, and the after tree 5B with red children 1R and 10R — bill (1, 1).',
    svg: alg52SingleRotationSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 4 rewards a slow read of its middle lane, because the order of operations is the whole craft. The recolor chips come first — 5: R→B, 10: B→R — and only then does the violet arc swing 5 over 10. The sequence matters: recoloring first puts a black where the rotation will leave it, so the rotation lands with clause 5 already balanced and clause 4 already repaired. The footer carries the property that makes the whole maneuver legal: BST order survives, because 1 is smaller than 5 is smaller than 10 and the in-order walk reads 1, 5, 10 in both frames. The rotation changed parents, not order — that is the definition of the move.',
  },
  {
    kind: 'para',
    text: 'The zigzag case second, on mini-witness [10, 1, 5]. The first two inserts are the register\'s twins again: 10 root with its (1, 0) coda, 1 red left child with (0, 0). Insert 5 walks left at 10, then right at 1 — and hangs as 1R\'s right child: red parent, black NIL uncle, child on the wrong side. The zigzag law fires in two beats. Beat one: ONE left rotation at 1 lifts 5 into 1\'s place and drops 1 to 5\'s left child — the violation is now a straight line, the same shape Figure 4 started from. Beat two: the same two recolors — 5 to black, 10 to red — and ONE right rotation at 10 finishes exactly as before. The census line reads (1, 2): one recolor pair, two rotations. The final tree is identical in-order to the straight-line witness, 1R, 5B, 10R with root 5B, bh 2, 2 levels — two different insertion stories, one converged destination.',
  },
  {
    kind: 'figure',
    caption: 'The [10, 1, 5] zigzag case in three frames: the zigzag violation, the one left rotation at 1 that straightens it, the same two recolors stamped on frame B, and the one right rotation at 10 into the final tree 1R · 5B · 10R — identical to the straight-line witness, bill (1, 2).',
    svg: alg52DoubleRotationSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 5\'s three frames are the case law\'s two-rotation family laid end to end, and the frame captions are the law itself: A shows the zigzag with its red-red ring, the first arrow performs the left pre-rotation at 1, frame B shows the straightened line with the recolor pair stamped, the second arrow performs the right rotation at 10, and frame C shows the converged final tree. The footer states the cap the whole seat has been circling: no insertion ever needs more than two rotations. That cap is the guarantee\'s fine print and the reason engineers trust the structure — structural work per insertion is constant, forever, no matter how large the tree grows.',
  },
  {
    kind: 'para',
    text: 'Price the asymmetry honestly before the proof. Rotations: at most two per insert, constant structural work, forever. Recolors: the cascade can climb the whole tree — each uncle-red round moves the violation two levels up, so a run of red uncles pays two flips per level, O(lg n) flips in the worst case. The main witness showed the cascade mode (six flips, zero rotations across nine inserts); the mini-witnesses showed the structural mode (one rotation, or two, exactly when an uncle is black). Real libraries choose red-black largely because of this asymmetry: color flips are cheap, cache-friendly writes, while the expensive thing — restructuring — is bounded and rare. The cure is priced to be paid mostly in paint.',
  },
  {
    kind: 'para',
    text: 'Everything is now on the table for the seat\'s spine: the four-step proof of the guarantee. The cast is small and each clause has already done its work. Clause 5 makes the black tally one number, the black-height bh — the currency. Clauses 2, 3 and 4 blacken both endpoints of every walk and forbid adjacent reds — the halving. Clause 5 plus induction on the blacks gives the doubling floor — the population count. The logarithm and the chain are algebra. What follows is the derivation block exactly as the exam bench prices it, each step a full sentence with the witness numbers stamped beside it.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 1. The guarantee: h ≤ 2 lg(n+1), in four priced steps',
    statement: 'Chain two inequalities — the walk-level halving (blacks at least half of every walk) and the tree-level doubling floor (n at least 2 to the bh minus 1) — and the logarithm finishes the job.',
    steps: [
      {
        label: 'Step 1 — blacks ≥ half the walk',
        formula: 'bh \\ge h/2',
        explanation: 'Walk any root-to-NIL path: clause 4 forbids two reds in a row and clauses 2–3 blacken both endpoints, so reds never outnumber blacks along the walk and the black tally bh is at least half its length — the witness reads bh 3 ≥ h/2 = 2, with the deepest walk 23B → 41R → 55B → 47R → NIL alternating black and red all the way down.',
      },
      {
        label: 'Step 2 — the doubling floor',
        formula: 'n \\ge 2^{bh} - 1',
        explanation: 'Climb from a sentinel toward the root: each black added to the tally at least doubles the internal population gathered above it, because the black node contributes itself and joins two child walks that each carry one fewer black — the induction closes at 2 to the bh minus 1 internal nodes. Read on the witness: bh 3 floors n at 2³ − 1 = 7, and the tree carries 9 ≥ 7 — the check closes honestly, two nodes of slack.',
      },
      {
        label: 'Step 3 — take the logarithm',
        formula: 'bh \\le \\lg(n+1)',
        explanation: 'Algebra on step 2: n ≥ 2 to the bh minus 1 rearranges to n + 1 ≥ 2 to the bh, and the logarithm is monotone, so bh ≤ lg(n+1) — the witness reads 3 ≤ lg 10 ≈ 3.32, the currency bounded by the population it lives in.',
      },
      {
        label: 'Step 4 — chain the two',
        formula: 'h \\le 2\\,bh \\le 2\\,\\lg(n+1)',
        explanation: 'Multiply the ends: step 1 gives h ≤ 2·bh and step 3 gives bh ≤ lg(n+1), so h ≤ 2 lg(n+1) — the guarantee, and the answer to seat 5.1\'s chain disease; the witness reads h 4 ≤ 2 × 3.32 = 6.64, inside the ceiling with two levels of headroom.',
      },
    ],
    result: 'A red-black tree of n keys never exceeds 2 lg(n+1) levels: 6 at n = 7 against a perfect floor of 3; 8 at n = 15 against 4; 20 at n = 1023 against 10; 39.863137 at n = 1,000,000 — 39 edges — against 20. The witness carries 9 nodes ≥ 2³ − 1 = 7 — honest, with slack.',
  },
  {
    kind: 'formula',
    name: 'The red-black height guarantee',
    latex: 'h \\le 2\\,\\lg(n+1)',
    note: 'the chain disease capped: any red-black tree of n keys stands at most 2 lg(n+1) levels tall — 39 edges at n = 1,000,000, against the chain\'s 999,999.',
  },
  {
    kind: 'formula',
    name: 'The doubling floor',
    latex: 'n \\ge 2^{bh} - 1',
    note: 'a tree whose walks carry bh blacks holds at least 2 to the bh minus 1 keys — the step that turns clause 5 into a population count.',
  },
  {
    kind: 'para',
    text: 'Put the ceiling next to the floor it must never double past, and the guarantee table writes itself. At n = 7 the ceiling 2 lg 8 reads 6 while the perfect-BST floor ceil lg 8 reads 3 — exactly double, and the floor is only reachable by a tree that is perfect, seven keys in three flawless levels. At n = 15 the pair is 8 against 4; at n = 1023 it is 20 against 10; at n = 1,000,000 the exact arithmetic reads lg 1000001 = 19.931568, doubled to 39.863137, so 39 edges buy any hunt in a million-key tree — where the chain disease paid 999,999 edges at the same size. At every power of two the ratio is exactly 2: the guarantee never exceeds double the perfect shape. That is the honest shape of the contract — not perfection, but perfection\'s price times two, collected in full.',
  },
  {
    kind: 'table',
    head: ['n', 'ceiling 2 lg(n+1)', 'perfect floor ceil lg(n+1)', 'what the pair teaches'],
    rows: [
      ['7', '6', '3', 'exactly double — and the floor needs a perfect tree to reach'],
      ['15', '8', '4', 'one power of two moves both numbers; the ratio never moves'],
      ['1023', '20', '10', 'ten levels of perfect shape, twenty of guaranteed red-black shape'],
      ['1 000 000', '39.86 → 39 edges', '20', 'lg 1000001 = 19.931568, 2 × = 39.863137 — the chain paid 999 999'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The ceiling 2 lg(n+1) against the perfect floor ceil lg(n+1) at n = 7, 15, 1023 and 1,000,000: paired bars 6/3, 8/4, 20/10 and 39.86/20 — the ceiling never exceeds double the perfect shape, and the million-key row prices the exact arithmetic.',
    svg: alg52GuaranteeChartSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 6 draws the contract at four scales, and the reading discipline is the same as any honest chart in this book: compare the pair, then check the ratio. The blue ceiling bars grow 6, 8, 20, 39.86 while the green floor bars grow 3, 4, 10, 20 — both double per power of two, and the gap between them is never more than the doubling the proof allows. The tallest pair carries the seat\'s emotional payload: a million keys inside thirty-nine edges, with the exact arithmetic — 19.931568 doubled to 39.863137 — stamped in the annotation strip, and the chain disease\'s 999,999 printed beside it as the counterfactual. What the chart cannot show, the derivation already did: the ceiling is a proof, not an observation.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The guarantee, boxed',
    text: 'Any red-black tree keeping all five clauses on n keys stands at most 2 lg(n+1) levels tall — h ≤ 2·bh chained with bh ≤ lg(n+1). At n = 1,000,000 that is 2 × 19.931568 = 39.863137, so 39 edges buy any hunt; the chain disease paid 999,999 at the same size. The witness sits at h 4 inside its ceiling of 6.64 at n = 9, and the guarantee never exceeds double the perfect floor at any size the table checks.',
  },
  {
    kind: 'para',
    text: 'Part C turns the seat from reading into recall. The exercise ladder drills the three skills the bench actually prices: reading a colored tree against the five clauses and counting blacks on walks; tracing the two mini-witnesses and classifying fixup cases by the uncle\'s color and the shape of the violation; and re-walking the four-step proof until each clause\'s contribution is a sentence you own rather than a line you recognize. The quiz then checks the whole seat in five questions — census, black-height, cascade, rotation cap, and the bound itself. Every number in the drills is one the register already printed; the only new work is making your hand produce them cold.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-alg52-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 — part C: the L1/L2/L3      */
/*  exercise ladder (4 + 4 + 4, two solution figures), the five-item   */
/*  quiz (key [4, 0, 2, 3, 1]) and the forward pointer to seat 5.3     */
/*  (augmentation teaches the guaranteed tree to carry data).          */
/*  Every number is the pinned register's: final in-order strip        */
/*  3R 8B 14R 23B 36B 41R 47R 55B 61R, bh 3, height 4 levels,          */
/*  totals 6 recolors and 0 rotations, mini-witnesses (1,0) (0,0)      */
/*  (1,1) and (1,0) (0,0) (1,2), the guarantee table 6/3, 8/4, 20/10.  */
/*  DLD slate palette; raw '<' escaped as &lt; inside SVG text;        */
/*  Unicode superscripts only; no carets anywhere.                     */
/* ------------------------------------------------------------------ */

/* Solution figure — counting blacks on three walks of the final
   witness tree: the nine-key register tree drawn with the walks
   23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL and
   23B → 41R → 55B → 47R → NIL highlighted, each chipped with
   its tally of three.                                               */
function alg52SolTreeSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 530" role="img" aria-label="The solution figure for the black-count exercise: the final nine-key witness tree with three root-to-NIL walks highlighted in blue. Walk one runs 23B to 8B to 3R to the black NIL sentinel and tallies three blacks. Walk two runs 23B to 41R to 36B to the sentinel and tallies three blacks, the red 41 never entering the count. Walk three, the longest at four levels, runs 23B to 41R to 55B to 47R to the sentinel and also tallies three blacks. Three blue chips print the equal tallies, and the footer names the shared number: the black-height bh 3 — reds ride free on every walk." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — COUNTING BLACKS ON THREE WALKS OF THE FINAL TREE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the register's finished tree, all nine keys colored · three walks lit · every tally reads three</text>
  <line x1="500" y1="120" x2="320" y2="205" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="320" y1="205" x2="230" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="230" y1="290" x2="198" y2="350" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="500" y1="120" x2="680" y2="205" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="680" y1="205" x2="590" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="590" y1="290" x2="562" y2="350" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="680" y1="205" x2="760" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="760" y1="290" x2="690" y2="375" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="690" y1="375" x2="662" y2="432" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="320" y1="205" x2="410" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="230" y1="290" x2="252" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="410" y1="290" x2="382" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="410" y1="290" x2="434" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="590" y1="290" x2="614" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="760" y1="290" x2="830" y2="375" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="690" y1="375" x2="714" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="375" x2="802" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="375" x2="854" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="500" cy="120" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="500" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="320" cy="205" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="320" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="680" cy="205" r="14" fill="#dc2626"/>
  <text x="680" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="230" cy="290" r="13" fill="#dc2626"/>
  <text x="230" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3R</text>
  <circle cx="410" cy="290" r="13" fill="#dc2626"/>
  <text x="410" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">14R</text>
  <circle cx="590" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="590" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">36B</text>
  <circle cx="760" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="760" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">55B</text>
  <circle cx="690" cy="375" r="13" fill="#dc2626"/>
  <text x="690" y="379" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">47R</text>
  <circle cx="830" cy="375" r="13" fill="#dc2626"/>
  <text x="830" y="379" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">61R</text>
  <rect x="192" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="246" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="376" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="428" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="556" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="608" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="656" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="708" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="796" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="848" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="225" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 1 — 3 blacks</text>
  <text x="588" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 2 — 3 blacks</text>
  <text x="688" y="462" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 3 — 3 blacks</text>
  <rect x="40" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="190" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 1 · 23B + 8B + NIL = 3 blacks</text>
  <rect x="350" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="500" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 2 · 23B + 36B + NIL = 3 blacks</text>
  <rect x="660" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="810" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 3 · 23B + 55B + NIL = 3 blacks</text>
  <text x="500" y="516" text-anchor="middle" font-size="11.5" fill="#334155">the reds — 41R on walks 2 and 3, 47R on walk 3 — never enter a tally; the shared number IS the black-height: bh 3, height 4 levels</text>
</svg>`
}

/* Solution figure — the case-classification decision strip: three
   lanes read left to right. Uncle red → the recolor cascade, paint
   only; uncle black with a straight line → the single rotation;
   uncle black with a zigzag → the double rotation. The strip's right
   edge IS the rotation cap: two per insertion, never more.          */
function alg52SolCaseStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 445" role="img" aria-label="The solution figure for the case-classification exercise: a three-lane decision strip. Lane one, uncle red, shows grandparent 23B with red children 8R and 41R and red child 36R ringed in dashed red; the law is the recolor cascade, flipping parent and uncle to black and grandparent to red, billed three recolors and zero rotations. Lane two, uncle black with a straight line, shows 10B over 5R over 1R with the black NIL uncle squared beside 5R; the law is the two recolors and one right rotation at 10, billed one rotation. Lane three, uncle black with a zigzag, shows 10B over 1R with 5R hanging right and the NIL square beside 1R; the law is one left rotation at 1, the same recolors, then one right rotation at 10, billed two rotations. The footer states the cap: no insertion ever bills more than two rotations." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — THE CASE LAW STRIP: ONE READ SENTENCES EVERY VIOLATION</text>
  <text x="500" y="44" text-anchor="middle" font-size="12" fill="#64748b">read the uncle's color first and the child's side second — three lanes, three bills, no fourth case</text>
  <rect x="28" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="178" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">UNCLE RED</text>
  <text x="178" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the recolor cascade — paint only</text>
  <line x1="178" y1="158" x2="120" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="178" y1="158" x2="236" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="236" y1="216" x2="210" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <ellipse cx="226" cy="244" rx="44" ry="46" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5 4"/>
  <circle cx="178" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="178" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="120" cy="216" r="13" fill="#dc2626"/>
  <text x="120" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="236" cy="216" r="13" fill="#dc2626"/>
  <text x="236" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="210" cy="268" r="12" fill="#dc2626"/>
  <text x="210" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">36R</text>
  <rect x="100" y="264" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="178" y="306" text-anchor="middle" font-size="11" fill="#334155">flip 41 and 8 to black, 23 to red</text>
  <text x="178" y="324" text-anchor="middle" font-size="11" fill="#334155">the climb re-judges two levels up</text>
  <rect x="68" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="178" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (3, 0) · 0 rotations</text>
  <rect x="350" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="500" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">UNCLE BLACK · STRAIGHT LINE</text>
  <text x="500" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the single rotation</text>
  <line x1="500" y1="158" x2="444" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="444" y1="216" x2="410" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <path d="M 468 192 Q 500 122 544 160" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="550,166 536,162 543,152" fill="#7c3aed"/>
  <circle cx="500" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="500" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="444" cy="216" r="13" fill="#dc2626"/>
  <text x="444" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="410" cy="268" r="12" fill="#dc2626"/>
  <text x="410" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">1R</text>
  <rect x="466" y="268" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="500" y="306" text-anchor="middle" font-size="11" fill="#334155">recolor 5 to black, 10 to red</text>
  <text x="500" y="324" text-anchor="middle" font-size="11" fill="#334155">then ONE right rotation at 10</text>
  <rect x="390" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="500" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (1, 1) · 1 rotation</text>
  <rect x="672" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="822" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">UNCLE BLACK · ZIGZAG</text>
  <text x="822" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the double rotation</text>
  <line x1="822" y1="158" x2="766" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="766" y1="216" x2="812" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <path d="M 790 186 Q 812 140 838 168" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="844,174 830,170 837,160" fill="#7c3aed"/>
  <path d="M 836 178 Q 880 116 918 152" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="924,158 910,154 917,144" fill="#7c3aed"/>
  <circle cx="822" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="822" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="766" cy="216" r="13" fill="#dc2626"/>
  <text x="766" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="812" cy="268" r="12" fill="#dc2626"/>
  <text x="812" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">5R</text>
  <rect x="736" y="268" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="822" y="306" text-anchor="middle" font-size="11" fill="#334155">ONE left rotation at 1 straightens</text>
  <text x="822" y="324" text-anchor="middle" font-size="11" fill="#334155">same recolors, then ONE right at 10</text>
  <rect x="712" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="822" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (1, 2) · 2 rotations</text>
  <text x="500" y="402" text-anchor="middle" font-size="11.5" fill="#334155">the uncle's color chooses paint or structure; the child's side chooses one rotation or two</text>
  <text x="500" y="424" text-anchor="middle" font-size="11" fill="#64748b">the cap is the strip's right edge: no insertion ever bills more than TWO rotations — the guarantee's structural fine print</text>
</svg>`
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The Exercise Ladder: Reading the Contract Cold',
  },
  {
    kind: 'para',
    text: 'Seat 5.1 ended on the disease: the sorted-insert chain, height $n - 1$, a structure whose worst hunt was the linear scan it was built to beat. Seat 5.2 built and proved the cure — the five-clause color contract, insertion fixup priced on our own register, and the guarantee $h \\le 2\\,\\lg(n+1)$ chained through black-height — and this ladder makes you reproduce that work cold. Twelve exercises run in three rungs: four Level-1 reads that audit a colored tree clause by clause and count blacks on its walks; four Level-2 traces that run the two mini-witnesses insert by insert and sentence violations by the uncle\'s color; and four Level-3 crafts that re-walk the four-step proof, weigh the AVL cousin\'s trade-off, census the all-black extreme, and verify the guarantee table at its pinned sizes. Every number in every solution is the register\'s own — 6 recolors, 0 rotations, bh 3, height 4 levels — so each answer can be audited against the engine\'s census rather than trusted.',
  },
  {
    kind: 'exercises',
    title: 'Exercises — reading the tree, pricing the fixup, re-walking the proof',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Audit the final witness tree against all five clauses of the color contract. The tree by parents: root 23B; left subtree 8B with children 3R (left) and 14R (right); right subtree 41R with children 36B (left) and 55B (right); and 55B with children 47R (left) and 61R (right). Give the color census too.',
            solution: [
              'Clause 1: every node carries exactly one color — nine nodes, five red (3, 14, 41, 47, 61) and four black (8, 23, 36, 55), a 5-red over 4-black census.',
              'Clause 2: the root 23 is black; clause 3: all ten NIL sentinels — hanging under the five leaf positions 3R, 14R, 36B, 47R and 61R — are black by construction.',
              'Clause 4: no red node has a red child — check the five reds one by one: 3, 14, 47 and 61 have only sentinel children, and 41\'s two children are the black 36B and 55B.',
              'Clause 5: every root-to-NIL walk carries the same black count — three, sentinel included, as the next exercise walks in full.',
              'Verdict: legal on all five clauses — the register\'s finished state, in-order 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R, bh 3, height 4 levels.',
            ],
            answer: 'legal on all five clauses; census 5 red / 4 black, bh 3, height 4 levels (3 edges).',
          },
          {
            q: 'Count the black nodes on three root-to-NIL walks of the final witness tree — 23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL, and 23B → 41R → 55B → 47R → NIL — then state what the equal tallies prove and why the reds on a walk never enter the count.',
            figures: [
              {
                caption: 'The final witness tree with the three walks highlighted in blue and each tally chipped: 3, 3 and 3 — the shared tally is the black-height, bh 3, and the reds 41R and 47R ride their walks without entering any count.',
                svg: alg52SolTreeSvg(),
              },
            ],
            solution: [
              'Walk one, down the left edge: 23B (black), 8B (black), 3R (red — no tally), the NIL sentinel (black) — three blacks, even though this walk ends a level shallower than the tree\'s deepest.',
              'Walk two, through the red child: 23B, then 41R (red, skipped), then 36B (black), then the sentinel — again three blacks; the red parent 41R rode the whole walk for free.',
              'Walk three, the longest: 23B, 41R (red), 55B, 47R (red), sentinel — four levels deep yet still three blacks, because the two reds on the walk lengthen it without touching the tally.',
              'The equal tallies prove clause 5 holds and name the currency: the shared count IS the black-height, bh 3 — and since reds never enter it, a walk may stretch to twice the tally before the chain h ≤ 2·bh ≤ 2 lg(n+1) is spent.',
            ],
            answer: '3, 3 and 3 — clause 5 holds, the shared tally is the black-height bh 3, and the reds (41R, 47R) lengthen walks without entering any count.',
          },
          {
            q: 'A classmate proposes recoloring the witness tree\'s root 23 from black to red and leaving every other node\'s color in place. Rule on the proposal clause by clause, and name the repair if one exists.',
            solution: [
              'Clause 2 fails first: the root must be black, and 23R is a red root — the proposal breaks the contract at the top before any walk is even checked.',
              'Clause 4 fails too: the root\'s right child is 41R, so red parent 23R over red child 41R is exactly the adjacent-red edge the clause forbids.',
              'Clause 5 survives only in a weakened form: every walk passes through the root, so every tally drops from three blacks to two — still equal to each other, but the currency has deflated and bh falls to 2, weakening the doubling floor to n ≥ 2² − 1 = 3.',
              'The verdict is illegal on two clauses at once — and the repair is the familiar root coda from insert 23: paint the root back black, one recolor, restoring clauses 2 and 4 and the tally of three.',
            ],
            answer: 'illegal — clause 2 (red root) and clause 4 (red root over red child 41R) both break; clause 5 merely deflates to 2 on every walk; the root coda repairs it.',
          },
          {
            q: 'Now the opposite proposal: recolor 41 from red to black and leave every other node alone. Audit it against the clauses, name exactly which law breaks and where, and explain what this says about how the cascade flips its pairs.',
            solution: [
              'Clauses 1, 2 and 4 all pass: every node still carries one color, the root 23B stays black, and 41B\'s children 36B and 55B are already black, so no red-red edge exists anywhere in the tree.',
              'Clause 5 breaks, and the break is measurable: walks through the right subtree now tally 23B, 41B, 36B (or 55B), sentinel — four blacks — while walks through the left subtree tally 23B, 8B, sentinel — three.',
              'The tallies no longer agree, so the tree has no single black-height and the audit fails on the tally law alone — a color flip that satisfies every structural clause can still destroy the currency.',
              'The lesson is the cascade\'s design: the uncle-red law flips parent AND uncle to black together and the grandparent to red, moving blackness in matched pairs so every walk through the family gains or loses the same amount — insert 47\'s (2, 0) line worked for exactly this reason, 36 gaining a black while 41 lost one, every walk through the right subtree still tallying three.',
            ],
            answer: 'illegal on clause 5 alone — right walks tally 4 blacks, left walks 3; the cascade flips its pairs precisely so tallies move together.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace the single-rotation mini-witness: insert 10, then 5, then 1 into an empty red-black tree. Give each insert\'s bill as (recolors, rotations), name the case the third insert lands in, and draw the final tree in words.',
            solution: [
              'Insert 10 arrives as the root, painted red on arrival and re-blacked by the root coda — bill (1, 0), a one-node black tree of h 1.',
              'Insert 5 walks left at 10B and lands as its red left child — a red child under a black parent breaks nothing, so the bill is (0, 0).',
              'Insert 1 walks left at 10, left at 5, and hangs as 5R\'s left child: red parent 5R, uncle the black NIL sentinel, child aligned with its parent — the straight-line case. The law fires: recolor 5 to black, recolor 10 to red, then ONE right rotation at 10 lifts 5 into the root\'s place — bill (1, 1).',
              'The final tree reads root 5B with red children 1R and 10R — in-order 1R, 5B, 10R — bh 2, height 2 levels, every walk through it tallying the root\'s black plus the sentinel\'s.',
            ],
            answer: '(1, 0), (0, 0), (1, 1); the third insert lands in the straight-line case; final in-order 1R · 5B · 10R with root 5B, bh 2, 2 levels.',
          },
          {
            q: 'Trace the double-rotation mini-witness: insert 10, then 1, then 5 into an empty red-black tree. Give each insert\'s bill, name the case and its two beats, and state where the final tree lands relative to the single-rotation witness.',
            solution: [
              'Insert 10 pays the root coda (1, 0); insert 1 lands as the red left child of the black root and pays (0, 0) — the same opening as the other witness.',
              'Insert 5 walks left at 10, then RIGHT at 1, and hangs as 1R\'s right child: red parent, black NIL uncle, child on the wrong side — the zigzag case.',
              'Beat one: ONE left rotation at 1 lifts 5 into 1\'s place and drops 1 to 5\'s left child, straightening the violation into the line the other witness started from; beat two: the same two recolors — 5 to black, 10 to red — and ONE right rotation at 10 finish exactly as before. The census line reads (1, 2).',
              'The final tree is identical in-order to the single-rotation witness — root 5B with red children 1R and 10R, in-order 1R, 5B, 10R, bh 2, 2 levels — two different insertion stories converging on one destination, at the price of one extra rotation.',
            ],
            answer: '(1, 0), (0, 0), (1, 2); zigzag — one left rotation at 1, then the recolor pair and one right rotation at 10; the same final tree 1R · 5B · 10R, one rotation dearer.',
          },
          {
            q: 'Three violations arrive for sentencing. (a) Parent 41R and uncle 8R, both red, under grandparent 23B. (b) Parent 5R, uncle the black NIL sentinel, the new child aligned left-of-left under root 10B. (c) Parent 1R, uncle black, the new child hanging right of a left child under root 10B. Classify each by the case law and give each bill.',
            figures: [
              {
                caption: 'The decision strip: the uncle\'s color chooses between paint and structure — red means the recolor cascade at zero rotations; black with a straight line means one rotation; black with a zigzag means two, the strip\'s right edge being the per-insertion cap.',
                svg: alg52SolCaseStripSvg(),
              },
            ],
            solution: [
              '(a) Uncle red: the recolor cascade — parent and uncle flip to black, grandparent flips to red, and the violation, if any survives, climbs two levels to be re-judged; colors only, zero rotations. This is the insert-36 family, billed (3, 0) on the register once the root coda re-blacks 23.',
              '(b) Uncle black, straight line: no pure recolor can rebalance, so the law turns structural — recolor the parent to black and the grandparent to red, the same two flips the cascade uses, then ONE rotation at the grandparent. This is the [10, 5, 1] family, billed (1, 1).',
              '(c) Uncle black, zigzag: ONE pre-rotation at the parent straightens the line, the same two recolors fire, and ONE rotation at the grandparent finishes — the [10, 1, 5] family, billed (1, 2).',
              'Read the strip as the bench prices it: the uncle\'s color chooses between paint and structure, the child\'s side chooses one rotation or two, and no case law exists beyond the strip\'s three lanes — the two-rotation cap is just the strip\'s right edge.',
            ],
            answer: '(a) cascade, recolors only; (b) straight line, one rotation; (c) zigzag, two rotations — uncle color picks the family, shape picks the count.',
          },
          {
            q: 'Price the main witness build — insert order 23, 41, 8, 36, 55, 3, 47, 61, 14 — line by line as (recolors, rotations), total the run, and explain why the rotation total is zero and where rotations had to come from instead.',
            solution: [
              'The quiet lines: 23 → (1, 0) for the root coda; 41, 8, 55, 3, 61 and 14 each → (0, 0), every one a red child landing under a black parent with no violation to repair.',
              'The expensive lines: 36 → (3, 0), meeting red uncle 8R and paying the cascade twice over plus the root re-black; 47 → (2, 0), meeting red uncle 36R one level deeper and stopping at the black root 23B.',
              'The totals: six recolors, zero rotations across nine inserts — h ends at 4 levels, bh at 3, and the finished in-order strip reads 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R.',
              'The zero is honest and local: both violations met RED uncles, and the uncle-red law is pure paint — rotations only enter when an uncle is BLACK, which never happened in these nine landings, so the structural mode had to be demonstrated on the mini-witnesses, where it billed one rotation and then two.',
            ],
            answer: '(1,0), (0,0), (0,0), (3,0), (0,0), (0,0), (2,0), (0,0), (0,0) — totals 6 recolors, 0 rotations; every violation met a red uncle, so the run stayed pure recolor.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Re-walk the four-step guarantee proof from the clauses to h ≤ 2 lg(n+1): for each step name the clause it consumes, state the inequality it earns, and stamp the witness\'s numbers on it.',
            solution: [
              'Step 1 consumes clauses 4, 2 and 3 — no two reds in a row, black root, black sentinels — to earn bh ≥ h/2: reds never outnumber blacks on any root-to-NIL walk, and the witness reads bh 3 ≥ h/2 = 2 on its alternating deepest walk 23B → 41R → 55B → 47R → NIL.',
              'Step 2 consumes clause 5 — one black tally shared by every walk — and doubles the population by induction: each black added to the tally at least doubles the internal nodes gathered above it, earning n ≥ 2ᵇʰ − 1, and the witness reads 9 ≥ 2³ − 1 = 7, honest with two nodes of slack.',
              'Step 3 is algebra: n + 1 ≥ 2ᵇʰ with the logarithm monotone earns bh ≤ lg(n+1), and the witness reads 3 ≤ lg 10 ≈ 3.32.',
              'Step 4 chains the pair: h ≤ 2·bh from step 1 with bh ≤ lg(n+1) from step 3 earns the guarantee h ≤ 2 lg(n+1), and the witness reads h 4 ≤ 2 × 3.32 = 6.64.',
              'The discipline to carry forward: no step admires the mechanism — each consumes exactly one clause and emits exactly one inequality, which is why the proof is re-walkable cold and why the L1 drills above, by breaking one clause at a time, showed what each step was silently spending.',
            ],
            answer: 'bh ≥ h/2 (clauses 4 + 2 + 3), n ≥ 2ᵇʰ − 1 (clause 5), bh ≤ lg(n+1) (algebra), h ≤ 2 lg(n+1) — witness-stamped 3 ≥ 2, 9 ≥ 7, 3 ≤ 3.32, 4 ≤ 6.64.',
          },
          {
            q: 'The AVL tree — the red-black tree\'s stricter-balance cousin, whose engineering lives on the Data Structures shelf — holds its height near lg n (about 1.44 lg(n+1) in the worst case) but may rotate at every level of an update. Write the trade-off essay: what each structure buys, who should buy which, and what our register adds to the price list.',
            solution: [
              'AVL\'s side of the ledger: stricter balance buys shallower walks — height about 1.44 lg(n+1) against red-black\'s 2 lg(n+1) ceiling — so hunts run a constant factor faster at the same size, a real win when reads dominate and writes are rare.',
              'Red-black\'s side: the structural bill is capped — at most two rotations per insertion, forever, no matter how the tree grows — while AVL rebalancing can cascade rotations up the whole update path; updates are cheaper and, more importantly, predictable.',
              'The workload split follows: read-heavy, rarely-written tables lean AVL; write-heavy tables lean red-black, which is why the structure shows up inside schedulers and kernel maps where insertions and deletions are constant traffic.',
              'Our register\'s addendum: across nine inserts the witness billed six recolors and ZERO rotations — the cure is priced mostly in paint — and even the recolor cascade\'s O(lg n) worst case is cheap, cache-friendly color-bit writes, not pointer surgery.',
              'The division of labor closes the essay: the sibling shelf owns AVL\'s and red-black\'s engineering alike, and this book prices what both structures defend — the guarantee h ≤ 2 lg(n+1), proved in the exercise above, never more than double the perfect floor at any size the table checks.',
            ],
            answer: 'AVL buys shallower walks (about 1.44 lg(n+1)) with uncapped rotation cascades; red-black buys a hard two-rotation update cap with a 2 lg(n+1) ceiling — reads lean AVL, writes lean red-black, and our register shows the cap paid mostly in paint.',
          },
          {
            q: 'The all-black census: suppose a red-black tree contains no red nodes at all. What shape does clause 5 force, what are the height and black-height relations, where does the shape sit against the guarantee 2 lg(n+1), and where does our nine-key witness sit by the same measure?',
            solution: [
              'Clause 5 with all blacks says every root-to-NIL walk carries the same black count — but with no reds, a walk\'s black count IS its length, so every root-to-NIL walk has the same length.',
              'Equal lengths everywhere force the perfect binary tree: every internal node has two children and every leaf sits at the same depth, with n = 2ʰ − 1 nodes over h internal levels and bh = h + 1 once the sentinel joins every tally.',
              'Against the guarantee: the perfect tree has n + 1 = 2ʰ, so lg(n+1) = h exactly — the all-black shape MEETS the perfect floor ceil lg(n+1) and runs at exactly HALF the red-black ceiling 2 lg(n+1); every red in a real tree is a purchase of shape flexibility paid on top of this best case.',
              'The witness by the same measure: at n = 9 the perfect floor is ceil lg 10 = 4, and the register\'s tree stands h 4 with five reds — it happens to sit ON the floor at this size, while its ceiling 2 lg 10 ≈ 6.64 shows the room the contract allows; the honest summary is that the reds buy slack for future inserts, not extra height here.',
            ],
            answer: 'clause 5 forces the perfect tree — every walk the same length, n = 2ʰ − 1 and bh = h + 1; the all-black shape meets the floor lg(n+1), half the ceiling; the witness at n = 9 sits on the floor (h 4 = ceil lg 10) with five reds of slack.',
          },
          {
            q: 'Verify the guarantee table at the pinned sizes: compute the ceiling 2 lg(n+1) and the perfect floor ceil lg(n+1) at n = 7, 15 and 1023, state the ratio\'s law, then price n = 1,000,000 with the exact arithmetic and the chain\'s counterfactual.',
            solution: [
              'n = 7: n + 1 = 8 = 2³, so the ceiling 2 lg 8 reads 6 and the perfect floor lg 8 reads 3 — exactly double, and the floor is reachable only by the perfect seven-key tree.',
              'n = 15: n + 1 = 16 = 2⁴, so the pair is 8 against 4 — one power of two moves both numbers, the ratio never moves.',
              'n = 1023: n + 1 = 1024 = 2¹⁰, so 20 against 10 — ten levels of perfect shape, twenty of guaranteed red-black shape, the same ratio a third time.',
              'The law: at every power of two the ceiling is exactly twice the floor — the guarantee never exceeds double the perfect shape, which is what makes it a contract worth buying rather than an aspiration.',
              'n = 1,000,000: lg 1000001 = 19.931568, doubled to 39.863137 — 39 edges buy any hunt in a million-key red-black tree, against the perfect floor of 20 and the chain disease\'s 999,999 edges at the same size, the counterfactual that priced the whole seat.',
            ],
            answer: '6/3, 8/4, 20/10 — ratio exactly 2 at every power of two; at n = 1,000,000 the ceiling is 39.863137 → 39 edges against a floor of 20, where the chain paid 999,999.',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two diagrams rode with the ladder, each attached where a picture does work prose cannot: the final tree with its three walks lit up for the black-count exercise, and the decision strip that sentences a violation in one read — uncle red, straight line, or zigzag. Everything else was deliberately diagram-free, because the ladder\'s real cargo is arithmetic you can run in the margin: tallies of three, bills of (3, 0) and (1, 2), a proof whose four steps each consume one clause. The quiz now checks the seat at its five seams — the contract\'s tally law, the witness\'s black-height, the insert-36 cascade\'s three-flip bill, the two-rotation cap, and the guarantee itself — and every wrong option below is a confusion this chapter actually breeds, not noise.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'One clause of the color contract turns the many root-to-NIL walks into a single number — the black-height — and thereby feeds the guarantee\'s doubling floor. Which clause?',
        options: [
          'Clause 1: every node carries exactly one color bit, red or black — the bookkeeping clause that makes tallies possible.',
          'Clause 2: the root is black — the anchor that starts every walk\'s tally at a black.',
          'Clause 3: every NIL sentinel is black — the clause that blackens the walk\'s far endpoint.',
          'Clause 4: a red node never has a red child — the halving clause, but it only bounds reds, it does not unify the tallies.',
          'Clause 5: every root-to-NIL walk carries the SAME black count — the tally law that makes black-height well-defined and floors n at 2ᵇʰ − 1.',
        ],
        answer: 4,
        explain: 'Option E is clause 5, the equal-tally law: with every walk carrying the same black count, the black-height is one number and the doubling floor n ≥ 2ᵇʰ − 1 has something to count. A, B and C are all real clauses but bookkeeping and endpoints — one bit per node, a black root, black sentinels — and none of them equates the walks to each other. D is the halving clause: it bounds how many reds a walk may carry, but it never says two walks agree. The contract needs all five clauses, yet the currency lives on the tally law alone.',
      },
      {
        q: 'The finished witness tree — in-order 3R 8B 14R 23B 36B 41R 47R 55B 61R — has black-height',
        options: [
          '3 — every root-to-NIL walk tallies three blacks: the root 23B, one interior black (8B, 36B or 55B) and the black NIL sentinel.',
          '2 — the count of interior blacks only, forgetting that the sentinel is black and belongs to every tally.',
          '4 — that is the height in LEVELS; the tally counts only blacks, and the reds (41R, 47R) ride free.',
          '5 — the census of red nodes, imported into a count that reds never enter.',
          '9 — one per key, as if black-height counted nodes instead of blacks on a walk.',
        ],
        answer: 0,
        explain: 'Option A walks the tree correctly: down 23B → 8B → 3R → NIL the blacks are 23, 8 and the sentinel — three — and every other walk (through 36B or 55B) tallies the same, which is the pinned bh 3. B forgets the sentinel, which clause 3 makes black and every walk visits; C quotes the height, 4 levels — the reds on the deepest walk make height exceed the tally, not equal it; D counts the five red nodes, which no tally ever admits; E counts keys, a population number, not a walk currency.',
      },
      {
        q: 'Insert 36 lands under parent 41R with uncle 8R red and grandparent 23B black. The census line it bills is',
        options: [
          '(0, 0) — no violation was possible, since the grandparent was already black.',
          '(1, 0) — a single recolor of the parent, as if the cascade stopped after its first flip.',
          '(3, 0) — parent 41 and uncle 8 flip to black, grandparent 23 flips to red, then the root coda re-blacks it: three recolors, zero rotations.',
          '(3, 1) — the same three flips plus one rotation to fix the shape the colors left behind.',
          '(2, 0) — parent and uncle only, forgetting the grandparent\'s red turn and the root\'s re-black.',
        ],
        answer: 2,
        explain: 'Option C reads the register: an uncle red means the repair is pure paint — 41: R→B, 8: R→B, then 23: B→R with the root coda making it B→R→B, three recolors and no pointer moves, h rising to 3 and bh rising with it. A is wrong on its face — a red-red edge 41R–36R existed and clause 4 demands repair; B stops the cascade one flip early; D invents a rotation, which only the uncle-BLACK cases ever bill; E omits the grandpair flip, whose red turn and re-black are the second and third recolors of the pinned (3, 0).',
      },
      {
        q: 'The structural bill of red-black insertion — rotations per insertion, worst case, at any tree size — is',
        options: [
          'unbounded — a cascade of red uncles can rotate at every level it climbs.',
          'O(lg n) — the cascade\'s climb is structural work, one rotation per level.',
          'at most 1 — even a zigzag needs only the final rotation.',
          'at most 2 — one rotation to straighten a zigzag into a line, one to finish; constant structural work forever.',
          'always 0 — the main register billed 6 recolors and 0 rotations, so rotations never happen.',
        ],
        answer: 3,
        explain: 'Option D is the cap the mini-witnesses proved: the straight-line case bills exactly one rotation and the zigzag bills exactly two — a left pre-rotation to straighten, then the same single finishing rotation — and no fourth case exists. A and B confuse rotations with RECOLORS: the cascade climbs in paint, two flips per level, but never rotates. C forgets the zigzag\'s pre-rotation, which the [10, 1, 5] witness bills as (1, 2). E generalizes one honest register past its evidence — the main witness never met a black uncle, so it never rotated; the mini-witnesses did meet one, and paid.',
      },
      {
        q: 'The guarantee this seat proved about a red-black tree holding all five clauses on n keys is',
        options: [
          'h ≤ lg(n+1) — red-black trees are always perfectly balanced.',
          'h ≤ 2 lg(n+1) — at n = 1,000,000 that is 39.863137, so 39 edges buy any hunt where the chain paid 999,999.',
          'h ≤ n − 1 — the sorted-insert chain\'s own height, still legal under the contract.',
          'h ≤ 2 ln n — the random-build average the previous seat priced.',
          'h ≤ bh — the height never exceeds the black-height, since reds cannot lengthen a walk.',
        ],
        answer: 1,
        explain: 'Option B is the proved chain: bh ≥ h/2 halves every walk, n ≥ 2ᵇʰ − 1 doubles the population, the monotone logarithm bounds bh ≤ lg(n+1), and chaining the two gives h ≤ 2 lg(n+1) — 39.863137 at a million keys, 39 edges, against the chain\'s 999,999. A quotes the perfect floor, which only an all-black perfect tree ever meets; C is the chain disease the contract exists to FORBID, not a bound it keeps; D is seat 5.1\'s average-depth frame, a different register entirely; E is backwards — the halving law reads bh ≥ h/2, so height may run up to twice the tally precisely because reds DO lengthen walks.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Forward: The Guaranteed Tree Learns to Carry Data',
  },
  {
    kind: 'para',
    text: 'The seat\'s claims now stand priced and re-derivable. The five-clause contract turns color discipline into height discipline; insertion fixup paid its register — six recolors and zero rotations on the main witness, one rotation or two on the mini-witnesses, the cap of two per insertion proved by the case law\'s shortness; and the guarantee h ≤ 2 lg(n+1) closed the chain disease of seat 5.1 — 39 edges at a million keys against 999,999, never more than double the perfect floor at any size the table checks. The witness sits at h 4 inside its ceiling of 6.64, its walks all tallying three blacks, its census 5 red over 4 black — and the ladder has made every one of those numbers something your hand produces rather than something you recognize.',
  },
  {
    kind: 'para',
    text: 'One capability is still missing, and seat 5.3 supplies it. The tree now carries a GUARANTEE — height logarithmic, updates capped — but it can only answer whether a key is present; ask it rank, how many keys come before a given one, or select, which key occupies the i-th position, and the honest fallback is a full in-order traversal, $\\Theta(n)$ regardless of the guarantee. Augmentation teaches the guaranteed tree to carry data: one subtree-summary field per node, maintained by exactly the rotations and recolors this seat already priced, turns whole-subtree questions into single-path walks. The order-statistic tree is the canonical build, and its maintenance rides the (recolors, rotations) census you can now recite — the guarantee\'s machinery becomes the data\'s bookkeeping.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat, one last time',
    text: 'Seat 5.1 named the disease and priced the unprotected tree; seat 5.2 sold and proved the cure. The chain paid n − 1 levels; the contract pays at most 2 lg(n+1), collects at most two rotations per insertion, and charges the rest in paint. What remains is to spend the guarantee on something — and augmentation, the next seat\'s subject, is exactly that spending: the same walks, the same fixup bills, and one extra integer per node that turns how fast into what else it can tell you. Price the claim first, buy the structure second, teach it to carry data third — the chapter\'s arc in one sentence.',
  },
]
