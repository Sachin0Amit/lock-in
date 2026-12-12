import type { Block } from '../../../src/data/library/types'

/* Seat 5.R — “Unit 5 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 12-node zone tree’s three traversals (Illustration 3 + the census
   table + the ring’s algorithm re-hired); the perfect fifteen and the
   height laws (the band table, the two height laws’ callout); the two
   roster builds with Kiran’s 11-and-4 walks and the absent 46000
   (Illustration 4, the search ledger, the inorder law); the RR rotation
   read as a census with the three-build register’s ledger (Illustration
   5); the null census 16 = 15 + 1 (the derivation); the 3-probe archive
   with the t-census (Illustration 6, the two-homes insight). */

export const blocks5Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat, so this section re-runs the unit’s witnesses the way the seats first ran them: node by node, probe by probe, census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand, recite what you believe the numbers were, then check — the recital you get wrong is the seat to reopen tonight, and the recital you get right costs you thirty seconds. Every number below was first computed in a content seat of this chapter; nothing new is derived here, and nothing is asserted that the seats did not walk.',
  },

  {
    kind: 'para',
    text: 'The witnesses are also the unit’s receipts, in the accountant’s sense: proof that the laws were not merely stated but executed against the railway’s own data. The zone tree proves the tree law on twelve named nodes. The perfect fifteen proves the level census at every cap at once. The two builds prove that the order law is silent on shape — and the AVL build proves that a law can speak where the order law would not. The null census proves the linked representation’s hidden inventory, and the archive proves the fan-out’s arithmetic at a million-bookmark scale. Six receipts, one per station of the concept map, and the review walks them in map order.',
  },

  {
    kind: 'para',
    text: '**Witness one — the zone tree and its three walks.** The unit’s founding witness is the Amba Valley control hierarchy: HQ at the root, the zones West, East and North at depth 1, and the eight stations — Ambavane, Bhorgiri and Cheladi under West, Dhamane and Ekveera under East, Fagane, Ghodegoan and Hadshi under North — at depth 2. Its census is three counts that agree: 12 nodes, 11 edges (one per non-root node, the tree law), height 2 (the two-rung walk HQ → zone → station). And because a report is a line, the seat’s second half was the traversal census — the three rules that flatten the shape honestly, each visiting every node exactly once. Re-run all three now, from the sibling order pinned in 5.1: West, East, North under HQ, and each zone’s stations in their listed order.',
  },

  {
    kind: 'algorithm',
    title: 'The level-order walk — the ring, re-hired',
    lines: [
      { code: 'LEVEL-ORDER(T)', note: 'the muster’s machine, unchanged from lesson 5.1' },
      { code: '  Q ← an empty queue', note: 'chapter 4’s ring, back at work' },
      { code: '  ENQUEUE(Q, T.root)', note: 'the walk opens holding the root alone' },
      { code: '  while Q is not empty', note: 'every resident is served exactly once' },
      { code: '    x ← DEQUEUE(Q)', note: 'first in, first served — the breadth law' },
      { code: '    visit(x)', note: 'the census prints the node as it is served' },
      { code: '    for each child c of x, in sibling order', note: 'the order the tree pins' },
      { code: '      ENQUEUE(Q, c)', note: 'the next level gathers at the back' },
    ],
    note: 'The ring peaks at eight residents — all eight stations, reached the moment North is served — and then only drains, because leaves enqueue nothing; the serve column, read top to bottom, is the level-order census.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The three traversals, walked again',
    steps: [
      'Take the preorder first — visit the node, then each child’s subtree in sibling order: HQ prints, then West’s family as one unbroken block — West, Ambavane, Bhorgiri, Cheladi — then East’s — East, Dhamane, Ekveera — then North’s — North, Fagane, Ghodegoan, Hadshi. The full census: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi.',
      'So, the postorder — each family closed before its head: Ambavane, Bhorgiri, Cheladi print, and only then West; Dhamane, Ekveera, then East; Fagane, Ghodegoan, Hadshi, then North; and HQ, whose family is the whole tree, prints last of all — the census closes at the root.',
      'Now, the level order — the ring at work: the ring opens holding HQ alone; serving HQ enqueues West, East and North; serving West enqueues its three stations behind North; serving East and North enqueue the remaining five stations behind those — the ring’s peak, eight residents, all stations — and the leaves drain it serve by serve.',
      'Check the endpoints: the preorder opens at the root and closes at Hadshi, the last child of the last family; the postorder opens at Ambavane, the first child-order leaf, and closes at the root; the level order opens at the root — the ring’s first resident — and closes at Hadshi, the deepest level’s last node.',
      'Hence the shared census: every walk visits each of the 12 nodes exactly once — twelve visits, no repeats, no omissions, O(n) apiece — and the choice between the three is never correctness. It is which question the printed line must answer: the manifest, the audit, or the muster.',
    ],
    answer: 'Preorder: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Postorder: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. Level order: HQ, West, East, North, then the eight stations in sibling order.',
  },

  {
    kind: 'table',
    caption: 'The three censuses of the zone tree, side by side — the same twelve names, three honest orders, each opening and closing where its rule forces.',
    head: ['The walk', 'The twelve names, in visit order', 'Opens at', 'Closes at', 'The question it answers'],
    rows: [
      ['preorder — visit, then each child in order', 'HQ · West · Ambavane · Bhorgiri · Cheladi · East · Dhamane · Ekveera · North · Fagane · Ghodegoan · Hadshi', 'the root HQ', 'Hadshi', '“who is this unit, and what does it own?” — the manifest'],
      ['postorder — each child first, then the node', 'Ambavane · Bhorgiri · Cheladi · West · Dhamane · Ekveera · East · Fagane · Ghodegoan · Hadshi · North · HQ', 'Ambavane — a leaf', 'the root HQ', '“what does each family amount to before we name its head?” — the audit'],
      ['level order — the ring, rank by rank', 'HQ · West · East · North · Ambavane · Bhorgiri · Cheladi · Dhamane · Ekveera · Fagane · Ghodegoan · Hadshi', 'the root HQ', 'Hadshi', '“who stands at each rank?” — the muster'],
    ],
  },

  {
    kind: 'para',
    text: 'One law from this witness deserves its own sentence because the examination register loves it: subtrees are blocks. In the preorder, a zone’s name is followed immediately by its family and nothing else; in the postorder, a zone’s name closes its family. The block law is what lets you run a census backwards — find a name, and the block around it is that node’s entire subtree, unbroken — and it is the first tool for reconstructing a tree from two of its walks. Drill it on the North subtree tonight: preorder North, Fagane, Ghodegoan, Hadshi; postorder Fagane, Ghodegoan, Hadshi, North — the four names, one block, closed by their head at the census’s tail.',
  },

  {
    kind: 'para',
    text: '**Witness two — the perfect fifteen and the height laws.** The binary seat’s witness was a seating: the fifteen-passenger roster, P1 through P15, seated in the perfect binary tree of height 3 — P1 alone on level 0, P2 and P3 on level 1, P4 through P7 on level 2, and the eight leaves P8 through P15 filling level 3’s every seat. The census behind the seating is the level law: level i holds at most 2ⁱ nodes — 1, 2, 4, 8 — because every node owns at most two named seats. Sum the caps and the perfect tree’s size falls out as a geometric identity the seat proved twice: each full level doubles the running total and adds one, and the total stays one short of the next power of two.',
  },

  {
    kind: 'equation',
    latex: '1 + 2 + 4 + 8 = 2^4 - 1 = 15',
    note: 'The perfect tree of height 3: every level cap achieved at once. The identity holds at every height — a perfect tree of height h holds 2ʰ⁺¹ − 1 nodes — and one short of 16 is exactly the roster’s fifteen.',
  },

  {
    kind: 'formula',
    name: 'The height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes cannot stand shallower: turn the level caps around. For the roster’s fifteen, ⌈log₂ 16⌉ − 1 = 4 − 1 = 3; for the eight stations alone, ⌈log₂ 9⌉ − 1 = 3 — the same minimum, because seven berths fit in levels 0 through 2 and the eighth has nowhere lawful to sit but level 3.',
  },

  {
    kind: 'table',
    caption: 'The height law’s band around the roster — each node count’s forced minimum, and the shape that achieves or defies it.',
    head: ['Nodes n', 'The law ⌈log₂(n + 1)⌉ − 1', 'Minimum height', 'The witness'],
    rows: [
      ['7', '⌈log₂ 8⌉ − 1 = 3 − 1 = 2', '2', 'the perfect tree 1 + 2 + 4 achieves it exactly'],
      ['8', '⌈log₂ 9⌉ − 1 = 4 − 1 = 3', '3', 'the eighth node opens level 3 — as the eight stations do'],
      ['14', '⌈log₂ 15⌉ − 1 = 4 − 1 = 3', '3', 'the band witness: 7 < 14 ≤ 15 = 7 + 8'],
      ['15', '⌈log₂ 16⌉ − 1 = 4 − 1 = 3', '3', 'the perfect fifteen achieve it — the median-first build’s tree'],
      ['15, badly', '— the law is a floor, not a ceiling', '14', 'the sorted build’s spine: n − 1 = 14, lawful at every node'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The two height laws — the floor and the AVL’s ceiling',
    text: 'The binary height law is a floor: n nodes force height at least ⌈log₂(n + 1)⌉ − 1, and nothing in the binary tree’s definition stops the height from running all the way to n − 1 — the skew witness, a chain of fifteen nodes standing fourteen levels tall, is a perfectly legal binary tree. The AVL law installs the ceiling: keep the balance factor — height(left) − height(right) — inside −1, 0, +1 at every node, and the height can never cross about 1.44 · log₂(n + 2). For the fifteen that bound reads 1.44 · log₂ 16 ≈ 5.75 — and the engine’s own AVL build of the sorted fifteen delivered height 4, one level above the perfect minimum 3 and two under the bound. The whole balance story in one line: the floor is arithmetic, the ceiling is law.',
  },

  {
    kind: 'para',
    text: '**Witness three — the two builds, and the walks that price them.** The searching seat’s witness was a tale of two builds, and its law was one sentence: at every node, every key in the left subtree is smaller than the node’s key and every key in the right subtree is larger — recursively, all the way down. Poured into the fifteen-PNR roster, that order law is silent about exactly one thing: shape. Insert the roster sorted — the way manifests print — and every arriving key is the largest so far, every verdict says too small, every graft lands at the tail: the right spine, fifteen nodes, height n − 1 = 14, a linked list wearing a tree’s clothes. Insert the same keys median-first — 45264, then 42640, then 47828, then the middles of the quarters — and the build lands exactly on the height law’s floor: the perfect tree, height 3.',
  },

  {
    kind: 'para',
    text: 'The walks price the difference, and the desk’s favourite booking is Kiran’s 47187. Down the spine the search reads the roster in rank order — a linear scan standing upright. On the median-first tree the search halves: fifteen candidates, then the right subtree’s seven, then three, then one — the found booking at the fourth probe. And the walks cost the same when they fail: the absent PNR 46000 shares Kiran’s first three hops, parts left at 46546 where Kiran turns right, and ends at Indrayani’s 45905 with her null right link saying not found — four probes, and the gap verdict for free: 46000 belongs between 45905 and 46546, exactly where an insert would graft.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Kiran’s walk on both trees — and the gap',
    steps: [
      'Take the spine first: the search for Kiran 47187 begins at the root 41207 — too small, right — and walks the roster in rank order: probe 2 at 41538, probe 3 at the roster’s third number, probe 4 at 42640, probe 5 at the fifth, probe 6 at 43952, probe 7 at the seventh, probe 8 at Harsh’s 45264, probe 9 at Indrayani’s 45905, probe 10 at 46546 — every verdict too small, every step right.',
      'So, probe 11 lands on 47187 itself: found — eleven probes, the roster’s first eleven keys read in order, nothing ever discarded because the spine offers only one side to discard from.',
      'Now, the median-first tree: probe 1 at the root 45264 — 47187 is larger, too small, go right, and the left subtree’s seven bookings are discarded; probe 2 at 47828 — too large, left; probe 3 at 46546 — too small, right; probe 4 at 47187 — found. The candidate count falls 15 → 7 → 3 → 1, exactly the halving of chapter 1’s binary search.',
      'Check the absent walk of 46000 on the same tree: probes 1, 2 and 3 are identical — 45264, 47828, 46546 — but 46000 is smaller than 46546, so the walk turns left to 45905, and probe 4 finds 46000 larger than her: the right link is null, and the verdict is not found, in the gap between 45905 and 46546.',
      'Hence the ledger: found at 4, refused at 4 — the search pays for the levels it descends, not for its success — and on the spine both walks would merely read the roster: found at the eleventh probe, and the same absent booking refused at the tenth, at 46546’s null left link.',
    ],
    answer: 'Kiran 47187: found at probe 11 on the spine (reading ranks 1 through 11), at probe 4 on the balanced tree (45264 → 47828 → 46546 → 47187). The absent 46000: refused at probe 4 at 45905’s null right link on the balanced tree, and at probe 10 at 46546’s null left link on the spine.',
  },

  {
    kind: 'table',
    caption: 'The search ledger — the same fifteen keys, three builds, and what fixes each price. The AVL row is the seat 5.4 engine run on the same sorted arrival.',
    head: ['The tree', 'Height', 'Kiran 47187', 'The absent 46000', 'What fixes the price'],
    rows: [
      ['the degenerate spine — the sorted build', '14', 'found at probe 11', 'refused at probe 10 — 46546’s null left link', 'nothing: the arrival order rules'],
      ['the median-first tree — the rebuild', '3', 'found at probe 4', 'refused at probe 4 — 45905’s null right link', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — the law at every graft', '4', 'at most h + 1 = 5 nodes visited', 'the same law bounds the refusal', 'the structural law — every graft, every time'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The inorder law — the unit’s most-loved theorem',
    text: 'A binary tree is a BST if and only if its inorder walk lists the keys in ascending order. The forward direction is the order law unrolled: everything printed before a node comes from its left subtree and is smaller, everything after comes from the right and is larger. The reverse is the examiner’s working test: walk the tree inorder, and the first descent in the printed sequence convicts the tree of breaking the order law somewhere — one O(n) traversal, complete where edge-by-edge checking is not. Both builds of the witness obey it identically: the spine’s inorder walks straight down the chain — every left link in a spine is null — and the balanced tree’s inorder threads its shape, and both print the same sorted fifteen.',
  },

  {
    kind: 'para',
    text: '**Witness four — the rotation, read as a census.** The balance seat’s witness was three bookings and one turn. The PNRs 41207, then 43952, then 46546 arrive in sorted order — the spine’s poison in a three-key dose — and the build is walked graft by graft: 41207 roots the register, 43952 grafts at its right link, 46546 at 43952’s right link. Read the balance factors bottom-up and the law’s refusal appears at the top: BF(46546) = 0, BF(43952) = −1, and BF(41207) = (−1) − 1 = −2 — two levels of difference, the AVL violation, at the root, the tipping node. The two steps down the taller side spell RIGHT, then RIGHT: the RR case, and the repair is one left rotation at 41207.',
  },

  {
    kind: 'para',
    text: 'The rotation is safe because it is a re-shape, never a re-sort: 43952 rises to the root, 41207 drops to its left, 46546 stays on the right — and the inorder walk prints 41207 · 43952 · 46546 before and after, the sorted sequence the order law demands. The census of writes is the repair’s whole cost: the head link re-aimed from 41207 to 43952 — one head change; 43952’s left link, null before, now aimed at 41207 — one re-direction; 41207’s right link released to the null — the second re-direction. Three pointer writes, no data moved, height 2 fallen to 1, every balance factor 0 — the AVL law restored, at O(1), whatever the register holds.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The rotation census — and the AVL’s own build',
    steps: [
      'Take the before-state: the three-key right spine, height 2, the root’s badge reading BF −2 in warning red — the taller path turning right, then right, the RR case named from the two steps alone.',
      'So, fire the repair: one left rotation at 41207 — 43952 rises, 41207 drops to the left, 46546 keeps the right — and re-read the census: height 1, every node’s balance factor 0, the inorder unchanged at 41207 · 43952 · 46546.',
      'Now, count the cost as the register counts it: one head change, two link re-directions — three pointer writes, zero data moves — the linked list’s two-write craft promoted one level up to heal a tree.',
      'Check the engine’s own run: the same fifteen PNRs, inserted in sorted order into the AVL build, keep the height at 4 — every tipping node repaired the moment it tips, the spine of 14 never forms — and no search can visit more than h + 1 = 5 nodes, against Kiran’s eleven hops down the naive spine.',
      'Hence the ledger of three builds on one roster of keys: 14 against 3 against 4, with 11 against 4 against at-most-5 — and only the AVL column is a promise about the sixteenth booking, which is the column a register actually needs.',
    ],
    answer: 'The RR witness: BF −2 at the root, one left rotation at 41207 promoting 43952, three pointer writes, height 1, every BF 0. The AVL build of the sorted fifteen: height 4, under the bound 1.44 · log₂ 16 ≈ 5.75, one level above the perfect minimum 3.',
  },

  {
    kind: 'table',
    caption: 'The register’s ledger — three builds of the same fifteen keys, and what fixes each height. This table is the unit’s balance story in four columns.',
    head: ['The build', 'Height', 'Kiran 47187’s search', 'What fixes the height'],
    rows: [
      ['the sorted naive build — 5.3’s spine', '14', '11 hops', 'nothing — the arrival order rules the shape'],
      ['the median-first build — 5.3’s rebuild', '3', '4 hops', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — 5.4’s engine run', '4', 'at most 5 hops — h + 1 at height 4', 'the structural law — every graft, every time, O(1) repairs'],
    ],
  },

  {
    kind: 'para',
    text: '**Witness five — the null census, and the threads that inherit it.** The threaded seat’s witness was an inventory of waste. A binary tree node owns two child links, and on the roster’s fifteen nodes that is 2 × 15 = 30 links bought — but the tree law spends only n − 1 = 14 of them on edges. The remaining 30 − 14 = 16 point at nothing: the null census, n + 1 null links, one more than the node count. Lesson 5.5’s move was to refuse the waste: in the threaded variant, the null right links become threads aimed at inorder successors and the null lefts at predecessors, and the inorder walk — the walk the BST seat proved is the sorted roster — runs with no stack and no recursion, following child links down and threads across.',
  },

  {
    kind: 'derivation',
    title: 'The null census — why a fifteen-node tree owns exactly 16 null links',
    statement: 'The threaded variant of lesson 5.5 is built on an exact count of the waste a binary tree carries. Derive it for the roster’s fifteen nodes.',
    steps: [
      { label: 'Count the links', explanation: 'Each of the n = 15 nodes owns two child links — a left and a right — so the whole tree pays for 2 × 15 = 30 links, whatever the shape.' },
      { label: 'Count the edges', formula: 'n - 1 = 15 - 1 = 14', explanation: 'The tree law of lesson 5.1 prices any tree at exactly n − 1 edges, and every edge is one link doing parent-child work — the same count the zone tree witnessed at 12 − 1 = 11.' },
      { label: 'Subtract', formula: '2n - (n - 1) = n + 1 = 16', explanation: 'The links that point at nothing number 30 − 14 = 16: the null census, n + 1 — one more than the node count, whatever the shape.' },
      { label: 'Check the small cases', explanation: 'A single node owns 2 links and 0 edges, hence 2 nulls = 1 + 1; a two-node tree owns 4 links and 1 edge, hence 3 nulls = 2 + 1 — the law holds at every size, and the perfect fifteen waste exactly 16.' },
    ],
    result: 'A binary tree with n nodes owns exactly n + 1 null links — 16 = 15 + 1 on the roster — the inventory the threads inherit and convert into predecessor and successor hops.',
  },

  {
    kind: 'para',
    text: 'Say precisely what the conversion buys, because the register asks it in one line. The inorder walk of a plain tree needs either recursion — a call stack of frames, one per open ancestor — or an explicit stack of paused nodes; the threaded tree needs neither, because every null the walk would fall into is now a thread aimed at the next name in the sorted sequence. Walk down child links until a leaf, take the thread up to the successor, and repeat: the sorted roster prints with no stack at all, and the successor of any node is one hop away. The waste was 16 links; the gift is the walk they were wasted on.',
  },

  {
    kind: 'para',
    text: '**Witness six — the archive, and the t-census.** The disk seat’s witness was the reservation archive: 1,000,000 bookings, and the desk’s question — how many node reads does one search pay? The unit of cost changed: on disk you pay per block read, not per pointer followed, and a binary tree of a million keys stands about twenty levels tall — 2²⁰ = 1,048,576 is the first power of two past a million — so the binary archive pays twenty-ish reads per search. The B-family’s answer is the fan-out: widen the node until a block holds many keys and many children, and the height collapses. The archive’s nodes are 100-way — up to 100 children each — and three levels of that fan-out reach 100 × 100 × 100 = 1,000,000 bookings exactly: the height-3 archive, three probes per search.',
  },

  {
    kind: 'formula',
    name: 'The t-census of a B-tree node',
    latex: 't - 1 \\le \\text{keys} \\le 2t - 1, \\quad t \\le \\text{children} \\le 2t',
    note: 'Every node holds between t − 1 and 2t − 1 keys over between t and 2t children. At t = 2 the census reads 1 to 3 keys over 2 to 4 children — the 2-3-4 tree; the archive’s 100-way fan-out reads t = 50: 49 to 99 keys over 50 to 100 children.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The archive’s three probes',
    steps: [
      'Take the opening read: the search begins at the root — one disk block, one read — and the root’s keys steer the walk to exactly one of up to 100 children; ninety-nine ways down are discarded at a stroke, the verdict doing for the fan-out what it did for the BST’s two ways.',
      'So, the second read: the chosen child steers again — one read, one child chosen, ninety-nine ways discarded — and the walk is one level from the bookings.',
      'Now, the third read: the chosen node holds the bookings, and the census the fan-out bought stands revealed: three levels of 100-way branching cover 100 × 100 × 100 = 1,000,000 of them, exactly the archive’s size.',
      'Check the minimum: two levels cover only 100 × 100 = 10,000 — short of a million by two orders — so height 3 is forced, exactly as the binary height law forced level 3 to open for the fifteenth booking: the same law, read in base 100.',
      'Hence the price: three node reads, one per level, against the binary tree’s twenty-ish — the fan-out is the only difference between the two archives, and the t-census is what keeps every node fat enough for the arithmetic to hold.',
    ],
    answer: 'Height 3 is exact — 100² = 10,000 falls short, 100³ = 1,000,000 does not — and the search reads one node per level: 3 probes, against the binary tree’s ≈ 20 reads (2²⁰ = 1,048,576 first passes a million).',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The height law’s two homes — RAM and disk',
    text: 'Stand back and the unit’s two height laws are one law wearing two bases. In RAM, the binary fan-out is 2 and fifteen keys need ⌈log₂ 16⌉ − 1 = 3 levels; on disk, the block pays per read, so the fan-out is widened to 100 and a million bookings need ⌈log₁₀₀ 1,000,000⌉ = 3 levels — the same logarithm, a different base, and the same engineering move underneath both: buy balance once, in the medium’s own currency. The AVL buys it in pointer writes; the B-tree buys it in node width. That is the unit’s final lesson and the door to the Database Management Systems book, where the disk family is grown in full — B+, B*, and their kin — on exactly this arithmetic.',
  },
]
