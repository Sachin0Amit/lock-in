import type { Block } from '../../../src/data/library/types'

/* Seat 5.R — “Unit 5 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the register’s four trace families; the cost table
   figure ds5RCostTableSvg(); the week plan), THE CH.6 DOORSTEP (heaps
   and priority queues — 4.2’s O(n) waitlist scan improved to O(log n);
   the complete tree’s array representation as the heap’s address;
   Illustration 7), the quiz (pinned key [4, 4, 1, 0, 3]) and the
   exercise census (13 questions across L1/L2/L3 spanning all six seats,
   at least two drills per seat, every solution a worked chain of 4+
   connective-led steps) — the solution builders ds5RTraversalDrillSvg()
   and ds5RRotationDrillSvg() are defined in part A and called here. */

export const blocks5Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register’s four families, and the cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history; it examines it as craft, and the craft arrives in four families of trace questions. Every one of them is answered by a witness this review has already re-run, which is the point of re-running them: the register’s questions are the witnesses with the names changed. Learn the family, recognise the question, and reach for the matching drill — the four families, with the drill that owns each, are the census below.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Traversal traces — given a drawn tree, produce or identify a walk: the zone tree’s three pinned censuses, the block law for reading a census backwards into its subtree, and the endpoints law — which walks must open at the root, and which must close there.',
      'BST walks — probe-by-probe verdict ledgers on the two builds: found walks like Kiran’s 11-and-4, absent walks ending at a named null link like 46000’s, and the inorder test that convicts or clears a drawn tree in one O(n) pass.',
      'Rotation identification — find the tipping node, read the balance factor with the sign convention (left minus right), spell the two steps down the taller side into LL, RR, LR or RL, name the repair, and trace the after-state with every balance factor.',
      'B-tree arithmetic — the t-census band, the height forced by the fan-out, and the node-read count: 100³ = 1,000,000 at height 3, against 2²⁰ = 1,048,576 for the binary tree of the same million bookings.',
    ],
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the unit’s one-page ledger of prices. Every structure this book has shipped so far is in it — the linear chapters’ three, the stack-and-queue family, and the unit’s four tree seats — each priced on its search, its insert or serve, and named with the law behind the price. Read it the way an engineer reads a catalogue: not as a ranking, but as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform — and the waitlist row is printed in this table for exactly one reason: its serve price is the debt chapter 6 was waiting to collect.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced so far: the array (O(log n) sorted search, O(n) insert, the ripple), the linked list (O(n) search, the two-write insert), the stack and the queue ring (all O(1) at their doors), the priority waitlist of 4.2 (O(1) insert, the O(n) serve scan), the BST (O(h) — 4 balanced, 11 on the spine), the AVL (O(log n) guaranteed, at most 5 hops at fifteen), the threaded tree (the inorder walk O(n) with no stack, the successor in one hop), and the B-family (3 node reads at 1,000,000 — the fan-out flattening the tree, 100³ = 1,000,000).',
    svg: ds5RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row and each row is a chapter’s honest confession. The array confesses that computed addresses and the mid-coach ripple are one contract, not two gifts. The linked list confesses the mirror: cheap writes, expensive walks. The stack and the ring confess nothing — their disciplines are their speeds, and O(1) at one end or two is the whole story. The waitlist confesses the unit’s outstanding debt: insert O(1), serve O(n) — cheap to join, expensive to judge. And the four tree rows confess, together, that the unit was never about trees for their own sake: each row is a search price, and the price falls from O(h) to a guaranteed O(log n) to a no-stack O(n) walk to 3 reads at a million, exactly as the laws were added one at a time.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides: nothing in this unit decays at the same rate, so the re-practice plan should not treat it as one subject. The census-shaped laws — the tree law, the level caps, the height law, the t-census — are single-glance sentences with receipts, and they keep themselves. The two skills that decay fastest are the procedures: tracing a traversal and identifying a rotation, both of which must run under pressure with no intermediate receipt until the last line lands. Schedule the procedures, not the laws.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the three traversals of Illustration 3 from memory — cover the drill plate’s columns and recite before you check a single rank.',
      'In three days, cold: work the exercise census below as a self-test — write every verdict down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh traversal trace on the zone tree, and a fresh rotation identification on three arriving keys — the register loves exactly these two, and they are the ones Friday takes first.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Two of the four families dominate the tree questions the register asks, and both are procedures. The traversal trace appears as “give the postorder of this tree” or, harder, “which of these sequences can be a preorder” — answered by the endpoints law and the block law together. The rotation identification appears as “the keys arrive in this order; give the tree after the repair” — answered by the tipping node, the two steps, and the after-state census with every balance factor. The B-tree arithmetic appears as a number: the maximum keys a tree of given height and t holds, or the minimum height for a given count — pure t-census and fan-out work. Practise what decays; the laws will keep themselves.',
  },

  { kind: 'heading', text: 'The doorstep to chapter 6 — the heap’s address' },

  {
    kind: 'para',
    text: 'Stand on the doorstep and look back at the debt one last time. Lesson 4.2 shipped the priority queue as the queue family’s honest confession: a waitlist that inserts in O(1) but serves the most urgent passenger only by scanning all n names — insert cheap, judge expensive. Nothing in chapters 2 through 4 could collect that debt, because nothing shipped so far keeps its extreme at a fixed address. The heap, chapter 6’s first structure, collects it — and the unit you have just reviewed already owns its entire address system, which is why this section is a doorstep and not a cliff.',
  },

  {
    kind: 'para',
    text: 'The heap’s shape is lesson 5.2’s complete tree: every level filled except possibly the last, which fills strictly left to right — the gap-free packing that seats into array cells 1 through n with no holes. The heap’s law is one sentence added inside each node: a parent’s payload outranks its children’s. Together they put the most urgent passenger permanently in cell 1 — the root — so serving the waitlist is no longer a search at all: read cell 1, and the answer is standing there. What remains after a serve is the repair — move the last leaf to the root and sift it down along at most the height’s edges — and on the fifteen-name waitlist that height is 3, the perfect tree’s own height: O(log n), against the scan of all fifteen. The address arithmetic is the doorstep’s gift: node i’s parent sits at ⌊i/2⌋ and its children at 2i and 2i + 1 — no pointers, no links, kinship as multiplication and halving.',
  },

  {
    kind: 'formula',
    name: 'The heap’s address — the complete tree’s array arithmetic',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Lesson 5.2’s array representation, re-hired entire: node 4’s children sit at cells 8 and 9; node 9’s parent at cell 4. The sift that restores the heap law walks these addresses, one level per step — O(log n) on a complete tree of n nodes.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. The waitlist’s new shape',
    steps: [
      'Take the fifteen-name waitlist stored as the complete tree: the names seat level by level, left to right, into cells 1 through 15 — and the census is the perfect tree itself, 1 + 2 + 4 + 8 = 15, height 3.',
      'So, walk the address laws on it: node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9; node 9’s parent sits at ⌊9/2⌋ = 4 — and the arithmetic is its own check, since 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
      'Now, walk to the right edge: node 7’s children sit at cells 14 and 15, both present since n = 15 — but node 8’s would sit at 16 and 17, beyond the count: the leaves of the bottom storey, identified by arithmetic alone, no drawing consulted.',
      'Check the serve: the root — cell 1, the most urgent name — leaves; the last leaf, cell 15, moves to the root and sifts down, comparing at most one parent against its children per level — at most the height, three edges, of comparisons — where 4.2’s list scanned all fifteen names every serve.',
      'Hence the debt collected: O(log n) serves on the same array chapter 2 taught, with the tree that chapter 5 spent six lessons sharpening — the doorstep is not a new world but this one, re-addressed.',
    ],
    answer: 'The fifteen-name waitlist is the perfect tree of height 3 in cells 1 through 15: node 4 → children 8 and 9; node 9 → parent 4; node 7 → children 14 and 15; node 8 → none (16 and 17 lie beyond n). The serve reads cell 1 and sifts down at most 3 edges — O(log n) against 4.2’s O(n) scan.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete: one branching idea, refined six times — narrowed, ordered, balanced, threaded, and finally re-built for the disk — with every refinement witnessed on the railway’s own numbers and priced on the cost table you can now draw from memory. Chapter 6 grows the heap and the priority queue on the address you have just walked, and hands heapsort onward to the Algorithms book; chapter 7 refuses trees outright for the direct-address idea; chapter 8 lets the loops in at last. The review’s own last act is below: five questions to check yourself against, and thirteen drills — the census — to take cold. The valley’s trees are yours; go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The night supervisor wants the valley mustered rank by rank — every node of depth 0, then every node of depth 1, then the whole of depth 2 — and she wants it from the machine that runs on chapter 4’s ring. Which census does the desk print, and what is the law that produces it?',
        options: [
          'HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the walk that commits to each family block before the next begins, opening at the root and closing at the last leaf',
          'Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ — the roll-up that closes each family before its head, opening at a leaf and closing at the root',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — because the recursion visits the root first, then runs over each child’s subtree in sibling order',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — because every zone’s subtree is traversed as one unbroken block before the next zone’s begins',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the ring serves the zones before any station because the zones entered the ring first: first in, first served is the breadth law itself',
        ],
        answer: 4,
        explain:
          'The muster is the level-order census, and its machine is the queue: serve the node at the front, enqueue its children at the back in sibling order, and the prints happen as the serves happen — HQ is served first, the zones enter the ring before any station can, and FIFO is the breadth law made structural, so the sequence is HQ, then West, East, North, then the eight stations in sibling order — option 4. Option 0 prints the preorder, the manifest read: it does open at the root, but it commits to West’s whole family before East is ever seen — Ambavane prints before East, which no rank-by-rank muster allows. Option 1 prints the postorder, the audit read: it opens at a leaf — children before parents — and closes at the root, the opposite of a muster’s shape. Options 2 and 3 print the right twelve names for the wrong reason — the classic half-mark trap: option 2 credits the depth-first recursion, which cannot produce a level-by-level census because it finishes each subtree as a block before the next begins; option 3 cites the block law, which is precisely the preorder’s family-block property — the reason the preorder dives family-first, not the reason a census reads rank by rank. Only the ring’s law explains why no station overtakes a zone: the zones queued first, so they are served first.',
      },
      {
        q: 'Kiran’s booking, PNR 47187, was priced on both of lesson 5.3’s builds of the same fifteen keys. What does her search cost on each, and what fixes the price?',
        options: [
          '4 probes on both builds — the order law halves the world at every verdict, whatever the shape',
          '11 hops on both builds — a BST search always reads the roster in rank order',
          '4 hops on the spine and 11 on the balanced tree — the perfect tree’s depth wastes the probes the spine saves',
          '11 hops on the spine and 4 probes on the balanced tree — but the price is really fixed by the key count: fifteen keys cost fifteen-ish probes, and the balanced build only gets lucky',
          '11 hops down the spine of height 14, and 4 probes on the median-first tree of height 3 — the height, and never the key count, fixes the price: a search walks one edge per verdict, so it pays exactly the levels it descends',
        ],
        answer: 4,
        explain:
          'Walk both trees. Down the spine the search reads the roster in rank order — the walk visits 41207, 41538 and onward, every verdict too small, every step right — and finds 47187, the roster’s eleventh key, at the eleventh probe. On the median-first tree the walk is 45264 → 47828 → 46546 → 47187 — found at the fourth probe — and the price-setter is the height: a search walks one edge per verdict, so it pays the levels it descends, 14 versus 3 — option 4. Option 0 awards the halving to the law instead of the shape: the order law permits discarding, but on the spine every verdict discards only a null left side, and the candidate set never shrinks. Option 1 inverts the witness: only the degenerate spine reads the roster in rank order; the balanced tree’s first probe discards seven bookings at a stroke. Option 2 swaps the two prices — and with them the whole moral, since the height-14 spine is the expensive build and the perfect tree the cheap one. Option 3 has both numbers but the wrong law: fifteen keys do not cost fifteen-ish probes — the same fifteen cost 11 on one tree and 4 on the other, which is the proof that the height, set by the arrival order, is the entire price.',
      },
      {
        q: 'The bookings arrive 43952, then 41207, then 46546. The junior clerk reaches for the rotation table before reading the tree. What actually fires?',
        options: [
          'the RR case — the arrival grows a right spine, so one left rotation at 43952 promotes 41207 to the root',
          'nothing fires — 43952 roots the register with 41207 at its left and 46546 at its right: height 1, every balance factor 0, the tree already lawful',
          'the LL case — one right rotation at 43952 promotes 41207 to the root, with 46546 re-attached below it',
          'the LR case — the second graft zigzags, so the child turns first, then the node: two rotations in sequence',
          'the RL case — 46546 walks right to become the right child, and the zigzag demands a right rotation at the child, then a left rotation at 43952',
        ],
        answer: 1,
        explain:
          'Walk the build before the table. 43952 roots the empty register; 41207 is smaller, walks one probe, turns left and grafts as the left child; 46546 is larger, walks one probe, turns right and grafts as the right child. The finished tree is 43952 over two leaves — height 1, and at the root height(left) − height(right) = 0 − 0 = 0, with both leaves reading 0 as well: no balance factor even leaves the band’s centre, so no violation exists and no rotation fires — option 1. The AVL law is a fence, not a treadmill: it demands a repair when a factor reaches ±2, and nothing here comes close. Option 0 invents a spine — the arrival is not sorted, since 41207 turns left before 46546 ever arrives — and then errs mechanically: a left rotation at 43952 promotes the right child, so it would raise 46546, never 41207. Option 2 makes the mirror error: a right rotation at 43952 would indeed promote 41207, the left child — but there is nothing to repair, and rotating a balanced tree is vandalism, not maintenance. Options 3 and 4 name zigzags that need a grandchild on the child’s far side — LR wants the left child to own a right child, RL the right child a left — and this tree has no grandchild at all: both are answers to a different arrival, the kind the drills below supply.',
      },
      {
        q: 'The reservation archive holds 1,000,000 bookings in a 100-way B-tree — every node fans out to as many as 100 children. What does one search cost, and what would the same archive cost on a binary search tree?',
        options: [
          '3 node reads on the B-tree — the height-3 fan-out reaches any booking, because 100 × 100 × 100 = 1,000,000 exactly — against about 20 reads on a binary tree, since 2²⁰ = 1,048,576 is the first power of two past a million',
          '3 node reads on the B-tree, because the t-census forces every node to hold exactly 99 keys and exactly 100 children, full at every level',
          '20 node reads on the B-tree and 3 on the binary tree — the wide nodes cost more to read than a pointer hop, so the binary tree wins on disk',
          '1,000,000 node reads — even a fan-out cannot beat a scan; only hashing, in chapter 7, could',
          '100 node reads — one probe per way of the fan-out, since the search must try every child at each level',
        ],
        answer: 0,
        explain:
          'The archive’s arithmetic is the height law in base 100: three levels of 100-way branching cover 100 × 100 × 100 = 1,000,000 bookings, a search reads one node per level — three probes — and two levels would cover only 100 × 100 = 10,000, so height 3 is the exact minimum. The binary tree of the same million keys stands about twenty levels tall, because 2²⁰ = 1,048,576 is the first power of two past a million — option 0. Option 1 misreads the t-census: the census is a band — t − 1 to 2t − 1 keys and t to 2t children, 49 to 99 keys at t = 50 — not a demand for exactly full nodes; the root may hold a single key and the height arithmetic still holds. Option 2 inverts the prices: the wide node is exactly what makes the read cheap, because one read buys a factor-100 discard, and the binary tree pays per level precisely because each read discards only a factor of 2. Option 3 declares defeat against a scan that the fan-out beats by chapter 1’s own halving logic, base 100 instead of base 2 — and hashing is chapter 7’s door, named here only to be postponed. Option 4 charges one probe per way of the fan-out, as if the search tried every child: the keys inside the node steer the walk to one child and discard the other ninety-nine, which is the entire point of carrying 99 keys in one block.',
      },
      {
        q: 'Lesson 4.2’s priority waitlist inserts in O(1) but serves the most urgent passenger with an O(n) scan. Which structure finally collects the debt, and what is its address?',
        options: [
          'the AVL tree — its balance law keeps the most urgent booking at the root, and the rotation serves it in O(1)',
          'the binary search tree — the inorder walk serves urgency order, one successor at a time',
          'the threaded tree — the threads hand over the successor in one hop, so the head of the waitlist is an O(1) find',
          'the heap — chapter 6’s complete tree stored in the array, node i’s parent at ⌊i/2⌋ and children at 2i and 2i + 1: the root is always the most urgent, and the sift that restores the law after a serve walks at most the height — O(log n)',
          'the B-tree — the 100-way fan-out reaches the most urgent booking in 3 node reads',
        ],
        answer: 3,
        explain:
          'The debt is the serve: finding the extreme. The heap collects it — a complete binary tree stored in the array with one law inside each node, a parent’s payload outranks its children’s — so the most urgent passenger sits permanently in cell 1, serving is reading the root rather than searching, and the sift that repairs the law afterwards walks at most the height, on the address lesson 5.2 already pinned: parent ⌊i/2⌋, children 2i and 2i + 1 — option 3. Option 0 hands the job to the wrong law: the balance factor keeps two subtrees equal in height, not urgent payloads at the top — nothing in a BF knows which passenger matters. Option 1 reaches for the inorder, but that is a full O(n) pass to reach the smallest key; even a BST keyed by urgency makes you descend from the root to the minimum, paying the height to find what the heap simply stores at cell 1. Option 2 half-remembers 5.5: the threads hand over successors in key order from any node, but the waitlist’s head is the minimum, and no thread leads there — reaching the minimum still costs the root-to-leftmost walk. Option 4 imports the disk family into memory: the B-tree’s arithmetic buys few block reads on disk, but the waitlist lives in RAM and pays in comparisons — and a 100-way node would ask for a 99-key scan inside every read, the very scan the heap abolishes.',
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
            q: 'R1 (5.1). The three censuses, cold. Recite the zone tree’s preorder, postorder and level-order walks, name each walk’s opening and closing node, and state the census every walk shares.',
            solution: [
              'Take the preorder first — visit the node, then each child’s subtree in sibling order: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — it opens at the root and closes at Hadshi, the last child of the last family.',
              'So, the postorder — each family closed before its head: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ — it opens at Ambavane, the first child-order leaf, and closes at the root, whose family is the whole tree.',
              'Now, the level order — the ring’s census: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the zones are served before any station because they entered the ring first, and the eight stations follow in sibling order.',
              'Check the endpoints law: two walks open at the root — the preorder and the level order, one diving, one spreading — and only the postorder closes there; the level order closes at Hadshi because the deepest level’s last node is the last to enter the ring.',
              'Hence the shared census: every walk visits each of the 12 nodes exactly once — twelve visits, no repeats, no omissions, O(n) apiece — and the choice between the three is which question the printed line must answer: manifest, audit or muster.',
            ],
            answer:
              'Preorder HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi; postorder Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ; level order HQ, West, East, North, then the eight stations. Endpoints: preorder HQ … Hadshi, postorder Ambavane … HQ, level order HQ … Hadshi. Every walk: 12 visits, exactly once each.',
            figures: [
              {
                caption:
                  'The traversal drill plate for this solution: the zone tree with each node carrying its preorder visit rank — HQ 1 through Hadshi 12 — beside the rank ledger’s preorder, postorder and level-order columns, with the drill strip: cover a column, recite the walk, then check.',
                svg: ds5RTraversalDrillSvg(),
              },
            ],
          },
          {
            q: 'R2 (5.2). The perfect fifteen, and the height law twice. Seat the roster P1 through P15 in the perfect binary tree, give the level census and its sum, then apply the height law to the fifteen and to the eight stations alone.',
            solution: [
              'Take the seating level by level: level 0 holds P1 alone; level 1 holds P2 left and P3 right; level 2 holds P4 through P7; level 3 holds the eight leaves P8 through P15, left to right.',
              'So, the census: level i holds at most 2ⁱ nodes — 1, 2, 4, 8 — and the perfect fill achieves every cap at once, summing 1 + 2 + 4 + 8 = 15 = 2⁴ − 1, with all eight leaves on the bottom storey.',
              'Now, apply the height law to the fifteen: h ≥ ⌈log₂(15 + 1)⌉ − 1 = ⌈log₂ 16⌉ − 1 = 4 − 1 = 3 — and the perfect tree achieves the floor exactly, so 3 is not just a bound but the minimum.',
              'Check the eight stations alone: ⌈log₂(8 + 1)⌉ − 1 = ⌈log₂ 9⌉ − 1, and 8 < 9 ≤ 16 means 3 < log₂ 9 ≤ 4, so the ceiling is 4 and the demand is again 4 − 1 = 3 — the eighth node opens level 3, exactly as the eighth station does.',
              'Hence both counts share the minimum height 3 — seven berths fit in levels 0 through 2, and the eighth has nowhere lawful to sit but level 3 — while the sorted build’s spine at 14 shows the law’s other face: it is a floor, never a ceiling.',
            ],
            answer:
              'Levels: 1, 2, 4, 8 seats, filled exactly — 1 + 2 + 4 + 8 = 15 = 2⁴ − 1. The fifteen force height ⌈log₂ 16⌉ − 1 = 3; the eight stations force ⌈log₂ 9⌉ − 1 = 3 — the same minimum, because 8 opens level 3 and 15 fills it.',
          },
          {
            q: 'R3 (5.3). Kiran on both trees. Walk the search for Kiran’s 47187 on the degenerate spine and on the median-first tree, probe by probe, and give each price with its cause.',
            solution: [
              'Take the spine: the search begins at the root 41207 — too small, right — and reads the roster in rank order: probe 2 at 41538, probe 3 at the roster’s third number, probe 4 at 42640, probe 5 at the fifth, probe 6 at 43952, probe 7 at the seventh, probe 8 at Harsh’s 45264, probe 9 at Indrayani’s 45905, probe 10 at 46546 — every verdict too small, every step right.',
              'So, probe 11 lands on 47187 itself: found — the roster’s first eleven keys read in order, a linear scan standing upright, nothing discarded because the spine offers only a null left side at every probe.',
              'Now, the median-first tree: probe 1 at the root 45264 — 47187 is larger, too small, right, and the left subtree’s seven bookings are discarded; probe 2 at 47828 — too large, left; probe 3 at 46546 — too small, right; probe 4 at 47187 — found.',
              'Check the halving census: fifteen candidates, then the right subtree’s seven, then three, then one — each verdict discards the larger share, exactly as chapter 1’s binary search did on the sorted coach.',
              'Hence the prices: 11 probes on the height-14 spine against 4 on the height-3 balanced tree — the height, and never the key count, fixes the walk, because a search pays one edge per verdict.',
            ],
            answer:
              'On the spine: found at the eleventh probe, having read ranks 1 through 11 in order. On the balanced tree: found at the fourth probe along 45264 → 47828 → 46546 → 47187, the candidates halving 15 → 7 → 3 → 1. The height sets the price: 14 against 3.',
          },
          {
            q: 'R4 (5.5). The null census. Count the null links on the fifteen-node roster tree, derive the general law, and say what the threaded variant does with every one of them.',
            solution: [
              'Take the link census first: each of the 15 nodes owns exactly two child links — a left and a right — so the tree pays for 2 × 15 = 30 links, whatever the shape.',
              'So, count the edges: the tree law of lesson 5.1 prices any tree at n − 1 edges, and 15 − 1 = 14 of the links are real parent-child bonds.',
              'Now, subtract: 30 − 14 = 16 links point at nothing — the null census, n + 1 = 15 + 1 = 16, one more than the node count.',
              'Check the law on the small cases: a single node owns 2 links and 0 edges, hence 2 = 1 + 1 nulls; a two-node tree owns 4 links and 1 edge, hence 3 = 2 + 1 — the law n + 1 holds at every size.',
              'Hence the threads’ inheritance: the null right links become threads aimed at inorder successors, the null lefts at predecessors — and the inorder walk, the sorted roster itself, runs with no stack and no recursion, the successor always one hop away.',
            ],
            answer:
              '2 × 15 = 30 links bought, 14 spent on edges, 16 = 15 + 1 null links — the census n + 1. The threads convert them: right nulls to inorder successors, left nulls to predecessors, and the inorder walk needs no stack and no recursion.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R5 (5.1 + 5.3). The two rulers, on the search tree. Take the median-first roster tree: give the depth of every pinned node, the tree’s height, and the height of 46546’s subtree; then say which nodes’ depths equal the tree’s height, and why.',
            solution: [
              'Take the root: Harsh’s 45264 sits alone at depth 0 — the tree’s one parentless node.',
              'So, level 1 holds the two single-probe grafts, 42640 left and 47828 right — both at depth 1; level 2 holds the middles of the quarters — 41538, 43952, 46546 and 49110 — all at depth 2.',
              'Now, level 3 holds the last eight, among them the pinned 41207 (41538’s left child) and 45905 and 47187 (46546’s left and right children) — depth 3, with the roster’s five unpinned numbers in their sorted slots beside them.',
              'Check the height: the deepest rung is the three-edge walk 45264 → 47828 → 46546 → 47187, so the tree’s height is 3; and 46546’s own subtree — 45905 and 47187 beneath him — owns height 1, while a lone leaf’s subtree owns 0.',
              'Hence the nodes whose depth equals the height are exactly the eight leaves of level 3 — and that equality is the perfect tree’s signature, not the rulers’ law: in the zone tree the stations’ depth 2 equalled the height 2 only because every leaf sat on the bottom storey, and the same shape-dependent coincidence holds here.',
            ],
            answer:
              '45264 depth 0; 42640 and 47828 depth 1; 41538, 43952, 46546 and 49110 depth 2; 41207, 45905 and 47187 depth 3. The tree’s height is 3; 46546’s subtree has height 1. The eight leaves of level 3 — and only they — have depth equal to the height.',
          },
          {
            q: 'R6 (5.3). The absent booking and the gap. PNR 46000 is asked of both builds. Walk both refusals, and say exactly where an insert of 46000 would graft on the balanced tree.',
            solution: [
              'Take the balanced walk first: probe 1 at 45264 — 46000 is larger, too small, right; probe 2 at 47828 — too large, left; probe 3 at 46546 — too large, left — and probe 4 arrives at Indrayani’s 45905: 46000 is larger, too small, right, and the right link of 45905 is null — not found, four probes.',
              'So, the spine walk: 46000 reads the rank order exactly as Kiran’s search did — probes 1 through 9 at 41207, 41538, the third number, 42640, the fifth, 43952, the seventh, 45264 and 45905 — and at probe 10 reaches 46546, where 46000 is smaller: the verdict turns left, into 46546’s null left link — refused, at the tenth probe.',
              'Now, the gap verdict on the balanced tree: the walk ended between 45905 and 46546, so the failed search has computed the insertion point for free — the tree said no, and also said where.',
              'Check the insert: a booking numbered 46000 rides the same four probes and grafts at 45905’s null right link — one pointer write, nothing moves, the failed search plus a single write that lesson 5.3 named the insert discipline.',
              'Hence the two refusals are priced by the same law as the finds: four probes on the height-3 tree, ten on the height-14 spine — the search pays the levels it descends, success or failure notwithstanding.',
            ],
            answer:
              'Balanced tree: not found in 4 probes, ending at 45905’s null right link — the gap between 45905 and 46546, exactly where an insert of 46000 grafts. Spine: refused at the tenth probe, at 46546’s null left link.',
          },
          {
            q: 'R7 (5.4). Two fresh arrivals at the AVL register. (a) 46546, then 47187, then 47828. (b) 47828, then 46546, then 47187. For each build: read the tipping node’s balance factor, spell the case from the two steps, name the repair, and give the after-state.',
            solution: [
              'Take (a): 46546 roots the register; 47187 is larger, walks right and grafts; 47828 is larger again, walks right then right — the right spine of three nodes, and the root’s balance factor reads (−1) − 1 = −2: 46546 is the tipping node.',
              'So, spell the case: from 46546 the taller path turns RIGHT to 47187, then RIGHT to 47828 — RR — and the repair is one left rotation at 46546, promoting 47187: 46546 drops to the left, 47828 stays on the right.',
              'Now, (b): 47828 roots the register; 46546 walks left and grafts; 47187 walks left, then right, grafting as 46546’s right child — the zigzag — and the root’s balance factor reads 1 − (−1) = +2: 47828 tips.',
              'Check the case and repair: the two steps spell LEFT, then RIGHT — LR — so the child turns first, a left rotation at 46546 promoting 47187 above it, and then the right rotation at 47828 lands 47187 in the root.',
              'Hence both roads end at the same destination: 47187 at the root, 46546 at its left, 47828 at its right — height 1, every balance factor 0, and the inorder 46546 · 47187 · 47828 printed identically before and after both repairs: rotations re-shape, never re-sort.',
            ],
            answer:
              '(a) BF −2 at 46546, the steps RIGHT then RIGHT — RR; one left rotation at 46546. (b) BF +2 at 47828, the steps LEFT then RIGHT — LR; left rotation at the child 46546, then right rotation at 47828. Both end: 47187 root, 46546 left, 47828 right, height 1, every BF 0.',
            figures: [
              {
                caption:
                  'The rotation drill plate for this solution: panel (a), the arrival 46546, 47187, 47828 building the right spine with the root reading BF −2 — the RR case, one left rotation at 46546; panel (b), the arrival 47828, 46546, 47187 building the zigzag with the root reading BF +2 — the LR case, left at the child then right at the node; both roads ending at the shared after-tree 47187 root, 46546 left, 47828 right, height 1, every BF 0.',
                svg: ds5RRotationDrillSvg(),
              },
            ],
          },
          {
            q: 'R8 (5.6). The archive’s arithmetic. Show that height 3 is the exact minimum for the 1,000,000-booking archive at 100-way, price the same archive on a binary search tree, and read the node census the t-census demands.',
            solution: [
              'Take the capacity ladder: one level of the 100-way fan-out opens 100 ways down; two levels open 100 × 100 = 10,000; three levels open 100 × 100 × 100 = 1,000,000.',
              'So, the demand: 10,000 falls short of the archive by two orders, and 1,000,000 is reached exactly at three levels — height 3 is the exact minimum, the height law read in base 100.',
              'Now, the binary price: a binary tree of a million keys needs 2²⁰ = 1,048,576 leaves to cover the count — the first power of two past a million — so the binary archive stands about twenty levels tall and pays twenty-ish node reads where the 100-way pays three.',
              'Check the node census: 100-way means up to 2t = 100 children, hence t = 50 — each node holds between t − 1 = 49 and 2t − 1 = 99 keys over between t = 50 and 2t = 100 children.',
              'Hence the fan-out is the whole trick: the same logarithm that prices the binary tree, with base 100 instead of base 2 — three reads instead of twenty, and the t-census is what keeps every node fat enough for the arithmetic to hold.',
            ],
            answer:
              'Height 3 is exact: 100² = 10,000 < 1,000,000 = 100³. The binary archive pays ≈ 20 reads (2²⁰ = 1,048,576 first passes a million). The nodes hold 49 to 99 keys over 50 to 100 children — t = 50.',
          },
          {
            q: 'R9 (5.2). The band, and one more booking. Prove that fourteen nodes still force height 3, then give the minimum height for the desk’s roster grown to thirty-one bookings — and say what changes at thirty-two.',
            solution: [
              'Take the cumulative caps: levels 0 through 2 hold at most 1 + 2 + 4 = 7 berths, and 7 < 14 — so height 2 cannot seat fourteen, no matter the arrangement.',
              'So, levels 0 through 3 hold at most 7 + 8 = 15, and 14 ≤ 15 — height 3 suffices: the minimum-height witness 7 < 14 ≤ 15 = 7 + 8 in one line, and level 3 opens even one passenger short of the roster.',
              'Now, thirty-one bookings: the law demands ⌈log₂(31 + 1)⌉ − 1 = ⌈log₂ 32⌉ − 1 = 5 − 1 = 4 — and 31 = 2⁵ − 1 is exactly the perfect tree of height 4, so the minimum is achieved, not merely approached.',
              'Check thirty-two: ⌈log₂ 33⌉ − 1, and 32 < 33 ≤ 64 gives 5 < log₂ 33 ≤ 6, so the demand rises to 6 − 1 = 5 — the thirty-second booking opens level 5.',
              'Hence the band’s pattern: every power of two is a threshold — 8 opened level 3, 16 opens level 4, 32 opens level 5 — and the desk’s roster can double twice, from 15 to 31, before a new storey is forced.',
            ],
            answer:
              'Fourteen: 7 < 14 ≤ 15 forces height 3. Thirty-one: ⌈log₂ 32⌉ − 1 = 4 — the perfect tree 2⁵ − 1 = 31 achieves it. Thirty-two: ⌈log₂ 33⌉ − 1 = 5 — the thirty-second booking opens level 5, as the sixteenth opened level 4 and the eighth level 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (5.3 + 5.4). The register’s ledger, rebuilt from cold. The same fifteen PNRs arrive in sorted order. Give the height and Kiran’s search price under (a) the naive BST build, (b) the median-first rebuild, (c) the AVL build — and for each, name in one clause what fixes the height.',
            solution: [
              'Take (a): sorted arrival grows the right spine — every arriving key is the largest so far, every verdict too small, every graft at the tail — so the build lands at height n − 1 = 14, and Kiran’s 47187, the roster’s eleventh key, is found at the eleventh probe: nothing fixes this height; the arrival order rules it.',
              'So, (b): the median-first rebuild — 45264 first, then 42640 and 47828, then the middles of the quarters, then the last eight — lands on the height law’s floor, the perfect tree of height 3, and the same search costs 4 probes: the builder’s care fixes it, spent once, on the whole sorted roster, before the first graft of the second phase.',
              'Now, (c): the AVL build takes the bookings exactly as they arrive and repairs every tipping node the moment it tips — three pointer writes a repair, no data moved — and the engine’s own run delivers height 4: the structural law fixes it, at every graft, forever.',
              'Check the search prices against the heights: 11 probes on the height-14 spine, 4 on the height-3 perfect tree, and at height 4 no search can visit more than h + 1 = 5 nodes — the worst case more than halved against the spine, with no care spent at all.',
              'Hence the ledger reads 14 / 3 / 4 against 11 / 4 / at most 5 — and only the AVL row is a promise about the sixteenth booking, which no arrival order can break: the median-first row was a gift, and the spine row a warning.',
            ],
            answer:
              '(a) Height 14, Kiran at 11 probes — the arrival order rules. (b) Height 3, Kiran at 4 probes — the builder’s one-time care. (c) Height 4, Kiran at at most 5 hops — the law at every graft, O(1) a repair.',
          },
          {
            q: 'R11 (5.5). Thread identification. On the median-first roster tree, say where the threads from 45905’s two null links aim, where 47187’s right thread aims, and what the leftmost node’s left thread does — then give the walk these threads make possible.',
            solution: [
              'Take the inorder law first — the walk prints the sorted roster: 41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · … — the sequence every thread must respect.',
              'So, 45905: her right null link aims at her inorder successor, the next name in the sequence — 46546; her left null link aims at her predecessor — 45264, the root, whose right subtree she hangs in.',
              'Now, Kiran’s 47187: he is a leaf — both links null — so his right thread aims at his successor 47828, and his left thread at his predecessor 46546, the parent he hangs from.',
              'Check the leftmost node, 41207: he is the sequence’s first name, so no inorder predecessor exists — his left thread has nowhere to aim, and the walk that follows threads starts precisely there, at the roster’s smallest key.',
              'Hence the walk the threads buy: start at the leftmost node, print it, and follow — child links down, threads across to successors — and the whole sorted roster prints with no stack and no recursion, every successor exactly one hop away.',
            ],
            answer:
              '45905: right thread → 46546, left thread → 45264. 47187: right thread → 47828 (left thread → 46546). 41207, the leftmost node: his left thread aims nowhere — no predecessor exists; the walk starts there. The threaded inorder walk needs no stack and no recursion.',
          },
          {
            q: 'R12 (5.2 + chapter 6’s doorstep). The waitlist’s new address. The fifteen-name waitlist is stored as a complete binary tree in an array, cells 1 through 15. Give the parent of node 9, the children of node 7, the children of node 8, and the tree’s height — then price one serve-and-sift against 4.2’s scan.',
            solution: [
              'Take the address laws: parent(i) = ⌊i/2⌋, left(i) = 2i, right(i) = 2i + 1 — the arithmetic lesson 5.2 pinned and chapter 6 re-hires as the heap’s entire navigation system.',
              'So, node 9’s parent: ⌊9/2⌋ = 4 — and the arithmetic checks itself, since 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
              'Now, node 7’s children: 2 · 7 = 14 and 2 · 7 + 1 = 15, both present since n = 15 — node 7 owns the waitlist’s last two names.',
              'Check node 8: its children would sit at 16 and 17, both beyond n = 15 — node 8 is a leaf of the bottom storey, identified by arithmetic alone, no drawing consulted; and the height is 3, the census 1 + 2 + 4 + 8 = 15 filling levels 0 through 3 exactly.',
              'Hence the serve: read cell 1 — the most urgent name, no search at all — then move the last leaf to the root and sift down, at most one comparison per level against the height’s three edges: O(log n) against 4.2’s scan of all fifteen, the debt collected on an address the unit already owned.',
            ],
            answer:
              'Node 9 → parent ⌊9/2⌋ = 4. Node 7 → children 14 and 15. Node 8 → none (16 and 17 lie beyond n = 15). Height 3 — the perfect tree 1 + 2 + 4 + 8 = 15. The serve reads cell 1 and sifts at most 3 edges — O(log n) against the O(n) scan.',
          },
          {
            q: 'R13 (5.6). The disk sibling of the height law. State the minimum height the 100-way archive needs for 1,000,000 bookings, prove it is the minimum, and extend: how many bookings would force a fourth level?',
            solution: [
              'Take the capacity ladder again, this time as a law: a 100-way tree of height h covers at most 100 multiplied by itself h times bookings — 100 at height 1, 10,000 at height 2, 1,000,000 at height 3.',
              'So, the demand: 1,000,000 bookings need height at least 3, because height 2 tops out at 100 × 100 = 10,000 — two orders short — and height 3 achieves the count exactly: the minimum is 3, the logarithm base 100 of a million.',
              'Now, the fourth level: it is forced the moment the bookings exceed 1,000,000 — the million-and-first booking opens level 4, whose own ceiling is 100 × 100 × 100 × 100 = 100,000,000.',
              'Check the parallel with the binary world: the sixteenth booking opened level 4 there (⌈log₂ 17⌉ − 1 = 4), and the million-and-first opens it here — the same threshold law, one base 2 and one base 100, because both are the height law’s turning of the level caps around.',
              'Hence the disk sibling stated honestly: n bookings need height ⌈log₁₀₀ n⌉ in the 100-way family, exactly as they need ⌈log₂(n + 1)⌉ − 1 in the binary family — the same logarithm, a wider base, bought by widening the node to the block.',
            ],
            answer:
              'Minimum height 3: 100² = 10,000 < 1,000,000 = 100³, achieved exactly. The fourth level opens at the million-and-first booking — 1,000,001 — with a ceiling of 100⁴ = 100,000,000; the binary parallel opens level 4 at its own sixteenth node.',
          },
        ],
      },
    ],
  },
]
