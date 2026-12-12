import type { Block } from '../../../src/data/library/types'

/* Seat 9.2 — “The Craft Census”. Part B: the MIDDLE third: the
   branching crafts of chapters 5 to 8 re-censed (B01, second half) with
   the traversal censuses, the BST walks and the parting at 46546, the
   rotations with the RR witness, the heapify traces, the hash censuses
   with the two probe ledgers, the BFS / DFS orders and the union
   ledger; then THE FRESH DRILLS LAW (B02 — the census names the
   family, the exercises drilled it; the review owns the map, not the
   re-walk), and THE WEEK PLAN (B03 — the four-week revision ladder with
   its weekly census pass). */

export const blocks92b: Block[] = [
  { kind: 'heading', text: 'The branching crafts — walks, rotations, sifts and frontiers' },

  {
    kind: 'para',
    text: 'Chapters 5 through 8 built the branching crafts, and their census is the larger half of the book’s hand-work: the tree walks that descend by comparison, the rotations that keep the descent short, the sifts that maintain the heap’s shape, the hash’s probing that lands on a slot, the graph’s two orders, and the union ledger that counts components. The same table shape carries it — family, chapter of origin, flagship witness, the law the drills trained — and the same one-step honesty governs the paragraphs that follow. Where a founding family’s step was a wrap or a multiply, a branching family’s step is a descent or a repair; the census’s promise is that there is nothing else in the book.',
  },
  {
    kind: 'table',
    caption: 'The branching crafts — the census of chapters 5 to 8. The tree families carry the balance law between them; the graph families close the book’s hand.',
    head: ['Trace family', 'Chapter of origin', 'The flagship witness', 'The law the drills trained'],
    rows: [
      ['the traversal censuses', 'ch. 5 — the trees', 'pre, post and level on the zone tree — 12 nodes, 11 edges', 'every node twice, every edge once — the walk is the report'],
      ['the BST walks', 'ch. 5 — the trees', '47187 found at 45264 → 47828 → 46546; 46000 absent, parting at 46546; the delete — Harsh 45264 cancels and the successor Indrayani 45905 takes the seat', 'one comparison per level — the price is the height, honest at O(h)'],
      ['the rotations', 'ch. 5 — the trees', 'the RR witness 41207-43952-46546 — BF −2 to every BF 0 in one left turn; the spine’s 14 against the median-first 3', 'one O(1) turn restores the balance law — the 1.44 · log₂(n + 2) fence'],
      ['the heapify traces', 'ch. 6 — the heap', 'the 7-swap build; Kiran 91’s insert riding 11 → 5 → 2; the extract — Indrayani 96 served, Jayant 26 promoted, two sift hops', 'the shape is the invariant — the sift is the police'],
      ['the hash censuses', 'ch. 7 — the hash table', 'm = 7 with chains of three; the probe ledgers 2.0 against 1.53; the 49,752-slot waste; the rehash 7 → 31', 'the hash buys one probe — the cluster sells it back'],
      ['the BFS / DFS orders', 'ch. 8 — the graph', 'the frontier levels 1 + 3 + 4 = 8; the deepest-first dive — the eight-station corridor', 'the container’s service law is the walk’s order'],
      ['the union ledger', 'ch. 8 — the graph', 'six merges and one refused — Ambavane to Fagane, the ring’s closing track; components 8 → 2', 'find before merge — the refusal certifies the cycle'],
    ],
  },
  {
    kind: 'para',
    text: 'The traversal censuses, in one step: the walk is the report. The zone tree’s preorder reads HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the root first, each zone before its stations; the postorder reads the stations first and HQ last; the level order reads the whole width before the next depth, HQ, West, East, North, then the eight stations. Each of the three walks is the same twelve visits over the same eleven edges walked twice — once down, once up — so the census itself is free: the report costs exactly the traversal, no more. What changes is what the report is for — preorder seats each zone before its stations for an audit, level order is chapter 4’s queue wearing a tree, postorder frees the children before the parent, which is the order a destructor wants.',
  },
  {
    kind: 'para',
    text: 'The BST walks, in one step: one comparison per level, and the height is the honest bill. The roster’s root is Harsh 45264; the found walk for Kiran 47187 reads too small — right, to 47828; too large — left, to 46546; too small — right, to 47187 itself: four probes, the booking found. The absent walk for the cancelled 46000 pays the same first three hops and parts at 46546 — too large, left, down to Indrayani 45905, whose right link reads null: absent after four probes, and the verdict names the null link exactly where the manifest named the gap. The delete census is the family’s third verb: the leaf 47187 detaches under 46546 with one pointer write; the one-child node 45905 splices her child 46000 up; and the two-child root Harsh 45264 cancels by the successor swap — the right subtree’s leftmost, Indrayani 45905, takes the seat. Three cases, one craft: the walk descends, and what it descends through is the price.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The gap, certified twice',
    text: 'The manifest’s gap and the tree’s null link are one absence wearing two structures. Chapter 1’s walk proved 46000 absent by ending at a window between Indrayani 45905 and Jayant 46546; chapter 5’s walk proved the same booking absent by ending at 45905’s null right link — and 46546 was the parting node both times. The census reads this as the family’s signature: an absent key is never merely missing, it is located — between two sorted neighbours on the slab, at a null link in the tree — and both certificates name the same two witnesses.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The parting of the walks at 46546',
    steps: [
      'Take the roster’s root, Harsh 45264, and the two bookings the census follows: Kiran 47187, riding found, and the cancelled 46000, riding absent.',
      'So, the found walk: 47187 against 45264 reads too small — right, to 47828; against 47828 reads too large — left, to 46546; against 46546 reads too small — right, onto 47187 itself. Four probes, found.',
      'Now, the absent walk: 46000 pays the same three hops — 45264, 47828, 46546 — and parts there: too large, left, down to Indrayani 45905; too small, right, onto a null link. Four probes, absent.',
      'Check the certificate: 45905’s null right link sits exactly where the manifest’s gap sits — between Indrayani 45905 and Jayant 46546 — the same two witnesses chapter 1 named at rows 9 and 10.',
      'Hence the census line: found and absent pay the same bill, the walk’s height, and the verdict differs only in what it names — a node against a gap. O(h) buys both, and h is the tree’s honesty.',
    ],
    answer: 'Both walks pay four probes on this roster and part at 46546: 47187 found to its right, 46000 absent at 45905’s null right link — the manifest’s gap certified a second time.',
  },
  {
    kind: 'para',
    text: 'The rotations, in one step: the balance factor reads the offence, and one turn repairs it. The RR witness is the straight right case — the chain 41207 → 43952 → 46546 puts BF −2 at the top, and one left rotation at 41207 promotes 43952 to the root with 41207 at its left and 46546 at its right: height 1, every BF 0, three nodes, two links re-directed, one head change, and no data moved. The four cases are the family’s complete census — the two straight chains take one turn, the two crooked zigzags take two — and the fence the turns buy is the AVL bound.',
  },
  {
    kind: 'equation',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The AVL fence: the worst balanced tree’s height stays inside a constant of the logarithm. The shipped builds price the fence from both sides — the sorted fifteen grow a spine of height 14 with Kiran eleven hops deep, the median-first fifteen build the perfect tree of height 3 with Kiran four hops in, and the AVL holds the sorted fifteen at height 4, inside the fence with headroom.',
  },
  {
    kind: 'para',
    text: 'The heapify traces, in one step: the shape is the invariant, and the sift is the police. The build walks the roster’s parents from the last one backward and sifts each down — seven swaps turn the arbitrary array into a heap, and the honest build bound is O(n), not the n sift-ups’ price a naive insert-by-insert would pay. The insert is the failed swim: Kiran 91 lands fresh at index 11 and rides 11 → 5 → 2 in two swaps, stopping just under the root Indrayani 96. The extract is the family’s third verb: the root is served — Indrayani 96 — the last leaf Jayant 26 is promoted into the vacated seat, and the sift-down takes two hops, Jayant swapping with the larger child Kiran 91 from 1 to 2, then with the larger child Bhaskar 87 from 2 to 5, stopping above his only child Esha 8, with Kiran 91 landing at the root where Indrayani stood. The serve reads the most urgent in one probe — the retirement of chapter 4’s ten-candidate scan, the debt lesson 4.2 promised the heap would pay.',
  },
  {
    kind: 'para',
    text: 'The hash censuses, in one step: the slot is the question, and the chain or the probe is the answer. The division census files the fifteen PNRs by $h(k) = k \\bmod m$ on m = 7 — Kiran 47187 = 7 × 6741, so slot 0, third in her chain — and the census draws its chains of three where the birthdays collide. The probe ledgers are the family’s second face, on the same fifteen keys: linear probing pays 30 probes for an average of 2.0, Omkar’s five-probe wrap past the table’s edge the itemised bill of the six-cluster, while double hashing pays 23 for about 1.53 with no passenger paying more than three. The waste witness prices the direct-address alternative the hash retires — 49,752 slots with 15 seated and 49,737 empty — and the growth witness is the rehash 7 → 31: when the load climbs, the table is rebuilt and every key re-filed, and the amortized line keeps the verbs O(1) anyway. One family, four witnesses — the census’s widest.',
  },
  {
    kind: 'formula',
    name: 'The two ledger averages',
    latex: '\\bar{p} = \\frac{\\text{probes}}{\\text{inserts}} \\;\\Rightarrow\\; \\frac{30}{15} = 2.0, \\;\\; \\frac{23}{15} \\approx 1.53',
    note: 'Linear probing’s thirty probes over fifteen inserts against double hashing’s twenty-three — the same keys, the same slots, and the whole difference is the cluster the second hash’s stride refuses to walk through.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Two ledgers, one cluster',
    steps: [
      'Take the ledger family’s control as chapter 7 pinned it: the same fifteen keys, the same table, two open-addressing disciplines.',
      'So, the linear ledger: each landing probes forward cell by cell — thirty probes in all across the fifteen inserts, an average of $30 / 15 = 2.0$, with Omkar’s five-probe wrap past the table’s edge as the six-cluster’s itemised bill.',
      'Now, the double-hashing ledger: each landing probes by its own stride, a second hash of the key — twenty-three probes, an average of $23 / 15 \\approx 1.53$, and no passenger pays more than three.',
      'Check the difference: $30 - 23 = 7$ probes saved by nothing but the stride — the runs of consecutive occupied cells that linear probing grows are exactly what the second hash’s per-key step refuses to walk through.',
      'Hence the census line: the ledger pair is the family’s honesty — the hash buys one probe, the cluster sells it back, and the second hash fences the sale. The growth census of 9.1 priced the amortized rehash, 7 → 31, that keeps the ledgers honest at scale.',
    ],
    answer: 'Linear probing: 30 probes, average 2.0, Omkar paying 5 of them; double hashing: 23 probes, average about 1.53, no bill over three — the same keys, and the cluster is the whole difference.',
  },
  {
    kind: 'para',
    text: 'The BFS / DFS orders, in one step: the container’s service law is the walk’s order. The breadth-first walk from Ambavane seats the frontier in bands — a single source, then the three one-hop stations Bhorgiri, Cheladi and Fagane, then the four two-hop stations — and 1 + 3 + 4 = 8: the whole network within two hops, and the level census is the queue’s own discipline read aloud. The deepest-first dive is the stack’s: from Ambavane the corridor runs Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — eight visits, seven descents, the whole network in one corridor with the stack never popping before the last push. The same map, the same twenty-two entry scans — the handshake 22 = 2E — and two honest orders; and the order is not noise: the queue’s bands are hop distances, the stack’s corridor is a spanning tree, each walk handing back a structure report the container wrote for free.',
  },
  {
    kind: 'para',
    text: 'The union ledger, in one step: find before merge, and the refusal is the certificate. The flood walks the cut map’s surviving tracks in weight order and merges whatever it finds apart — six merges carry the component count from eight stations down to two — and the seventh track, Ambavane to Fagane, the ring’s closing track, is refused because its two ends are already connected by the time it arrives. The refusal is not an error; it is the algorithm’s testimony that a cycle has been met. The after-state census reads the two components — the East pair Dhamane and Ekveera standing alone, the six-station West with North still one — and the count holds at 2 through the refusal, exactly the fall the flood made possible and exactly where it stops, because the seventh track has nothing left to join. The ledger that ends six merges plus one refused is the minimum spanning tree’s own census — the Kruskal door that 9.3 will open.',
  },

  { kind: 'heading', text: 'The fresh drills law — the map, not the re-walk' },

  {
    kind: 'para',
    text: 'Now the law that keeps this census honest about what it is. Every family in the two tables above has ridden the exercises since its chapter of origin: chapter 1’s sets drilled the halving walk on fresh keys, chapter 3’s drilled the reversal coach by coach, chapter 5’s drilled the four rotation cases until the turn was reflex, chapter 7’s drilled the ledger averages until the cluster could be felt in the digits, chapter 8’s drilled the flood’s find-before-merge. The drills were always fresh — new numbers, the same family — and that freshness was the point: a drill that merely re-runs its own chapter’s flagship witness trains the page’s memory, not the hand. The exercise sets have been running the census’s law since long before this chapter named it: the family stays, the witnesses change.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The fresh drills law',
    text: 'The census names the trace family, pins its chapter of origin, and names its flagship witness; the home chapter’s exercise sets own the walk. Revision maintains the map — which family, which chapter, which witness, which law — and re-runs at most a drill’s worth of the family on fresh numbers. The full re-walk of every flagship trace is not revision; it is re-reading.',
  },
  {
    kind: 'para',
    text: 'The law divides the labour because recognition and recall are different possessions. Recall — performing the family’s walk on new numbers — is what the drills built, and it is already built; recognition — seeing the family inside a fresh witness — is what the census maintains. A reader who revises by re-performing every flagship trace at full length is re-buying what the exercise sets already own, and the quiet failure is worse than the wasted hours: the rehearsal trains the instance, and the instance is exactly what the examination does not print. The register’s witnesses are always fresh — a new probe sequence, a new before-and-after pair, a new component count — and the only thing that transfers across fresh witnesses is the family. The census is the transfer’s maintenance schedule.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The re-walk trap',
    text: 'The commonest revision failure is performing the flagship trace until it feels known, then meeting the same family wearing new numbers and stalling. Diagnose honestly: if you can name the family but cannot run a fresh drill, you need a drill, not a re-read — go to the home chapter’s exercises. If you can run the drills but cannot name the family or its chapter of origin, you need the census — you are already holding the craft and calling it a stranger. The one skill the examination buys is the transfer: family in, fresh witness out.',
  },

  { kind: 'heading', text: 'The week plan — the four-week revision ladder' },

  {
    kind: 'para',
    text: 'The census closes with a schedule, because a map needs a road. The four-week revision ladder assigns the families where their dependencies live: week 1 takes the linear structures — chapters 2 to 4, opened by chapter 1’s binary search walk, the halving and the absence proof; week 2 takes the trees — chapters 5 and 6, the walks that descend, the turns that balance, the sifts that serve; week 3 takes the hash and the graph — chapters 7 and 8, the by-key crafts and the reach crafts; week 4 takes the synthesis plate — the structure map and costs of 9.1, this census, and the doorstep of 9.3, the whole map run at once. Four weeks, twelve families, and no week that re-opens a chapter whose dependencies the reader does not already own.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Week 1 — the linear structures, chapters 2 to 4, opened by chapter 1’s binary search walk. The families: the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions. The witnesses to name cold: berth 37 at base + 144, the reversal M4-M3-M2-M1 with its two re-couplings against 67 shifts, the wrap (7 + 1) mod 8 = 0 with its trap, the fares 104 and 64.',
      'Week 2 — the trees, chapters 5 and 6. The families: the traversal censuses, the BST walks, the rotations, the heapify traces. The witnesses to name cold: the three orders on the twelve-node zone tree, the successor swap 45905, the RR witness 41207-43952-46546 among the four cases, the 7-swap build with Kiran 91’s two-swap insert and the extract that serves Indrayani 96.',
      'Week 3 — the hash and the graph, chapters 7 and 8. The families: the hash censuses with their probe ledgers, the BFS / DFS orders, the union ledger. The witnesses to name cold: m = 7 with its chains of three and the ledgers 2.0 against 1.53, the frontier levels 1 + 3 + 4 = 8 beside the deepest-first corridor, the six merges and the one refusal.',
      'Week 4 — the synthesis plate and the full trace census, chapter 9. The families: all twelve at once. The witnesses to name cold: the choice table and the doubling ladder of 9.1, this lesson’s twelve rows, and the two registers — with the doorstep of 9.3 as the last rung.',
    ],
  },
  {
    kind: 'algorithm',
    title: 'THE WEEKLY CENSUS PASS — one week of the ladder, honestly spent',
    lines: [
      { code: 'for each family on the week’s plate:', note: 'the ladder names the week’s families before the week begins' },
      { code: '  name the family and its chapter of origin', note: 'recognition — the census’s own possession' },
      { code: '  name its flagship witness cold', note: 'the witness is the family’s handle, never the family itself' },
      { code: '  re-derive the family’s law in one step', note: 'why the window halves, why the turn repairs — one step, not the full walk' },
      { code: '  point at the drill that trained it — do not re-walk', note: 'the fresh drills law: the home chapter’s sets own the walk' },
      { code: 're-run two drills from the home chapters’ own sets', note: 'fresh numbers, the same family — recall, kept honest' },
      { code: 're-price the week’s verbs on the cost plate of 9.1', note: 'every family ends beside its bill' },
      { code: 'in week 4: run the whole map at once', note: 'the synthesis plate, this census, the doorstep — the ladder’s last rung' },
    ],
    note: 'One pass, two drills, one re-pricing — the week is short by design, and the re-walk is not in it.',
  },
  {
    kind: 'para',
    text: 'The ladder’s order is the book’s own dependency order, not a preference. The linear structures come first because the trees and the graph stand on them — the level order walk is chapter 4’s queue, the heap’s array is chapter 2’s slab, the flood’s union-find is a forest of linked trees, the hash’s chains are chapter 3’s lists. The trees hold a week of their own because the branching crafts are the book’s deepest cluster: the traversal censuses, the BST walks with their three-case delete, the rotations with their four cases and the 1.44 fence, the heapify traces — four families whose drills deserve a week’s spacing from the linear crafts they ride. The hash and the graph come third as the by-key and reach crafts that generalise the walk, and week 4 is synthesis precisely because it can be nothing else: the plate needs every family on the table at once, and no earlier week owns them all.',
  },
  {
    kind: 'figure',
    caption: 'The four-week revision ladder: week 1 the linear structures (chapters 2 to 4, opened by the binary search walk of chapter 1), week 2 the trees (chapters 5 and 6), week 3 the hash and the graph (chapters 7 and 8), week 4 the synthesis plate and the full trace census — each band carrying its family chips and the flagship witnesses to name cold.',
    svg: ds92WeekPlanSvg(),
  },
  {
    kind: 'para',
    text: 'One warning belongs to the ladder itself: the weeks are a floor for spacing, not a licence for cramming. A family that survives week 1’s pass untouched until the examination will not still be cold-named in week 4; the census pass is cheap precisely so it can be re-run. The honest rhythm is the ladder’s shape — a full pass in its week, a light pass of the names before the next — and the drills chosen fresh each time, so that by week 4 the reader has run the map whole and the families have been met at least twice under at least two sets of numbers. That is what the synthesis week assumes, and it is all it assumes.',
  },
]
