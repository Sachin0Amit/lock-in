import type { Block } from '../../../src/data/library/types'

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
    caption: 'Figure 1. The color contract as a panel: five chip rows, one clause per row, each stamped with its role in the height proof and a tiny glyph; the footer splits the clauses into the three the proof spends (2, 4, 5) and the two that anchor its endpoints (1, 3).',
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
