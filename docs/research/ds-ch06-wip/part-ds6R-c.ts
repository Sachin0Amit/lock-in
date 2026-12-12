import type { Block } from '../../../src/data/library/types'

/* Seat 6.R — “Unit 6 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s four families; the
   after-state register’s definition, table and drill plate; the cost
   table figure ds6RCostTableSvg(); the week plan), THE CH.7 DOORSTEP
   (hash tables — the roster found in one probe, O(1) honest: the
   direct-address promise and the birthday collision problem; the
   heap’s log n against the hash’s one; Illustration 8), the quiz
   (pinned key [4, 0, 0, 1, 2]) and the exercise census (14 questions
   across L1/L2/L3 spanning all three content seats — at least three
   drills per seat — every solution a worked chain of 4+ connective-led
   steps) — the solution builders ds6RAfterStateSvg() and
   ds6RInsertDrillSvg() are defined in part A and called here. */

export const blocks6Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the after-state register and the cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history; it examines it as craft, and the heap’s craft arrives in four standing families. Every one of them is answered by a witness this review has just re-run, which is the point of re-running them: the register’s questions are the witnesses with the names changed. Learn the family, recognise the question, reach for the matching drill — the four families, with the drill that owns each, are the census below.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The array arithmetic — parent and children of node k, read off any drawn array: answered by the address laws, parent ⌊k/2⌋ and children 2k and 2k + 1, with the leaf band ⌊n/2⌋ + 1 … n as the standing follow-up.',
      'The heap-property check — is this drawn array a max-heap? — answered node by node: every parent ≥ its children, and the first failure convicts; the arrival seating failed at cell 1 itself, Anaya 42 outweighed by Bhaskar 87.',
      'The heapify trace — the swap walk after one insert or one serve: answered by the sift ledgers, hop by hop with the cells named, never by a memorised landing.',
      'The after-state census — what the array reads after one operation: answered by the register below, the unit’s most-quoted family, and the one the drill plate at the exercises exists for.',
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The after-state register',
    text: 'The register’s standing question, defined: given a heap and one operation — an insert, a serve, a change-priority — the after-state is the array the heap reads when the operation’s repair has finished. The question is asked in exactly three parts: the start state (which heap?), the operation (which verb, on which passenger?), and the landing (which cells moved, and where did the moved passenger stop?). Every part is answerable from the address arithmetic and the sift rules alone, no drawing required — which is why the register loves the form: it tests the whole unit in one line.',
  },

  {
    kind: 'table',
    caption: 'The after-state register — one operation, one landing, the standing exam form. All three operations cost exactly 2 swaps on the witness heap; the height’s ceiling is 3.',
    head: ['The operation', 'From', 'Swaps', 'The after-array'],
    rows: [
      ['insert Kiran 91', 'the built heap, ten passengers', '2 up', '[96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]'],
      ['serve Indrayani 96', 'the eleven-passenger heap', '2 down', '[91, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['promote Harsh to 92', 'the built heap, ten passengers', '2 up', '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8]'],
    ],
  },

  {
    kind: 'para',
    text: 'Notice what the register’s three rows share, because the noticing is itself a drill: all three operations cost exactly 2 swaps on this heap, while the height’s ceiling is ⌊log₂ 10⌋ = 3. The bound is a ceiling, not a bill — the witnesses land one level inside it — and a register answer that quotes 3 swaps for a witnessed 2-swap walk has confused the law with the ledger. The second half of the craft census is the book’s one-page ledger of prices, updated for the last time this unit: nine structures, everything the book has shipped, each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue: not as a ranking but as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform — and the heap’s row is printed at the foot for exactly one reason: it is the row that pays the queue chapter’s standing debt.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced so far: the array (O(log n) sorted search, 4 probes at 15; O(n) insert — the ripple), the linked list (O(n) search walking the couplings; the two-write insert), the stack (peek O(1) at the one open end), the queue ring (dequeue O(1) — and 4.2’s waitlist, which served by the O(n) scan, its debt now paid), the BST (O(h) — 4 balanced, 11 on the spine), the AVL (O(log n) guaranteed, at most 5 hops at 15), the threaded tree (the successor in one hop; the inorder walk O(n), no stack), the B-family (3 node reads at 1,000,000 — the fan-out flattening the tree, 100³ = 1,000,000), and the heap, this unit’s row in emerald: peek O(1) — the root in one read; extract-max O(log n) — 2 swaps witnessed; insert O(log n); build O(n) — 7 against the naive 8; the debt paid, the scan of 10 against the heap’s 2 swaps.',
    svg: ds6RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row and each row is a chapter’s honest confession. The array confesses that computed addresses and the ripple are one contract. The linked list confesses the mirror. The stack and the ring confess nothing — their disciplines are their speeds. The BST confesses that order without shape is arrival-order roulette; the AVL confesses the price of the guarantee; the threaded tree confesses the waste it recycled; the B-family confesses the medium it serves. And the heap’s row — the newest — confesses the most interesting thing of all: what it buys is not speed everywhere. Its find is not the AVL’s search; its walk is not the threaded tree’s inorder; what it buys is the extreme, permanently at cell 1, served in one read and repaired in a logarithm. A specialist’s row — and the waitlist is exactly a specialist’s problem.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides: nothing in this unit decays at the same rate, so the re-practice plan should not treat it as one subject. The census-shaped laws — the address arithmetic, the leaf band, the height — are single-glance sentences with receipts, and they keep themselves. What decays fastest is the procedures: the sift traces and the after-states, which must run under pressure with no intermediate receipt until the last cell lands. Schedule the procedures, not the laws.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the build ledger of Illustration 4 from memory — cover the after-column of the ledger table and recite the five steps before you check a single cell.',
      'In three days, cold: work the exercise census below as a self-test — write every after-array down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh insert trace on the post-extract heap, and a fresh after-state read after one serve — the register loves exactly these two, and they are the ones Friday takes first.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Three forms dominate the heap questions the register asks, and all three are procedures. The arithmetic appears as “node k’s parent and children are…” — answered in one line, with the leaf band as the follow-up. The heapify trace appears as “after this insert, give the array” or “how many swaps does the serve spend?” — answered by the sift ledgers, hop by hop. The after-state census appears as “what does the heap read after the extract-max?” — answered from the register, one operation, one landing. One law-shaped favourite rides beside them: the build’s count and its honesty — 7 against 8 on the ten-list, O(n) against O(n log n) in the general. Practise the procedures; the laws will keep themselves.',
  },

  { kind: 'heading', text: 'The doorstep to chapter 7 — the roster found in one probe' },

  {
    kind: 'para',
    text: 'Stand on the doorstep and look back at the paid debt one last time. The heap serves the most urgent passenger in one read and repairs in at most ⌊log₂ 10⌋ = 3 levels; the scan that once read all ten candidates is gone from the serve. But the doorway’s other side shows what the heap never promised. Ask it the roster clerk’s other question — is this name on the list? — and the heap has no cell to read: no passenger sits at a computable address keyed by name, so the answer costs a full walk, all ten cells, O(n). The extreme is the heap’s specialty; membership is not. Chapter 7’s hash table is the structure whose entire promise is membership.',
  },

  {
    kind: 'para',
    text: 'The direct-address idea is the honest version of the promise: reserve one cell for every key the roster could ever hold, seat each passenger at her own cell, and every question about a named key — present? absent? which cell? — is one probe, one array read, O(1) with no average-case asterisk. The bill is memory: a cell per possible key, bought whether or not anyone ever books — fine for a small, dense key world, ruinous for a sparse one. And the moment the cells are economised, the birthday problem rides in: two keys claim one cell, the way two passengers in a small enough crowd share a birthday, and the collision demands a policy before the one-probe promise can be kept honestly. That policy — where the collided key goes, and how many probes it then costs — is chapter 7’s own subject, and this doorstep only names the door.',
  },

  {
    kind: 'para',
    text: 'Set the two structures side by side and the trade is clean. The hash finds the named key in one probe, but its maximum is a full scan — nothing in a hashed cell knows which passenger is most urgent, so the heap’s question costs the hash n reads. The heap’s extreme is one read, but its membership is a full walk — so the hash’s question costs the heap n cells. Each structure is the other’s blind spot, which is why real systems keep both: the roster desk hashes names to bookings and heaps the bookings by urgency. The heap’s log n against the hash’s one is the shelf’s next standing comparison — and it opens a chapter, not an appendix.',
  },

  {
    kind: 'formula',
    name: 'The direct-address promise',
    latex: '\\text{find}(k): \\text{one probe of cell } k',
    note: 'A cell per possible key: the named key’s question answered in one read — O(1) honest, no ordering kept, no extreme promised. The collision policy — the birthday problem’s answer — is chapter 7’s subject, named here only as the door.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The doorstep — the two one-read promises',
    steps: [
      'Take the heap’s one read: cell 1 of the built heap holds Indrayani 96 — the most urgent passenger, found without a single comparison; that is the extreme’s promise, and the serve’s repair (2 swaps witnessed) is its price.',
      'So, take the hash’s one probe: seat each of the ten passengers at a cell keyed by her own number — Anaya at her cell, Bhaskar at his — and the question “is Kiran on the list?” reads Kiran’s cell alone: present, in one probe, no scan, no walk.',
      'Now, price the same question on the heap: no cell is keyed by name, so the membership walk visits cells until Kiran appears — and in the worst case all ten; the extreme’s structure answers membership in O(n), and the membership’s structure answers the extreme in O(n) too, the hash’s maximum being a full scan.',
      'Check the collision clause before the promise is oversold: economise the cells and two keys will claim one — the birthday problem — so chapter 7 must budget a policy before the one probe is honest; the direct-address table, with a cell per possible key, is the policy-free case, and its memory bill is the price.',
      'Hence the two promises in one line: the heap reads the extreme in one cell and repairs in log n; the hash reads the named key in one probe and keeps no extreme at all — two specialists, and the systems that need both keep both.',
    ],
    answer: 'The heap: the extreme in one read (cell 1), membership in a full walk. The hash: the named key in one probe (its own cell), the extreme in a full scan — with the birthday problem riding any economised table, demanding chapter 7’s collision policy.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete: an address inherited, a law poured in, a repair that keeps it, a contract riding it — one structure, four lessons, two debts paid, and a register of witnesses you can now recite cold. Chapter 7 refuses order entirely for the direct address and its collisions; the heapsort families grow in the Algorithms book on this unit’s root; the Operating Systems book’s ready queue and the Algorithms book’s Dijkstra both ride priority structures at their own doors. The review’s last act is below: five questions to check yourself against, and fourteen drills — the census — to take cold. The valley’s waitlist is served; go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The morning list arrives scrambled — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — and the supervisor heapifies it bottom-up, i = ⌊10/2⌋ = 5 down to 1. What does the build cost, and where does the heap land?',
        options: [
          'Exactly 10 swaps — one per passenger, because every arrival must be sifted once during the build',
          'Exactly 5 swaps — one per internal cell visited, because each sifting node can trade with only one child',
          'Exactly 7 swaps, landing [96, 91, 74, 65, 87, 53, 19, 31, 42, 8] — with Kiran 91 already aboard at cell 2',
          'Exactly 8 swaps — the honest linear bound’s floor on this list; the naive insert-each path is the one that spends 7',
          'Exactly 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — Indrayani 96 at cell 1, Esha 8 at the last leaf, every parent ≥ its children',
        ],
        answer: 4,
        explain:
          'Walk the ledger: cell 5 (Esha 8) swaps once with her child Jayant 26; cell 4 (Divya 65) once with her stronger child Indrayani 96; cell 3 (Chinmay 19) once with Gauri 74; cell 2 (Bhaskar 87) once with Indrayani 96; and cell 1 (Anaya 42) rides three — under 96 to cell 2, under 87 to cell 4, under 65 to cell 9 — so 1 + 1 + 1 + 1 + 3 = 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8], engine-verified a max-heap — option 4. Option 0 invents a per-passenger rule: the five leaves are never visited at all, let alone once each. Option 1 counts visits instead of swaps — a visited node can trade many times, and Anaya’s cell-1 visit alone spends three. Option 2 has the count right but the array wrong: that landing holds eleven cells with Kiran 91 inside — the post-insert heap of a witness that has not happened yet. Option 3 inverts the witnesses: the naive insert-each path is the 8, the bottom-up build the 7 — the honest linear side is the cheaper one.',
      },
      {
        q: 'On the ten-passenger heap, read the arithmetic cold: node 4’s children, node 9’s parent, node 5’s parent — and the cells that hold the leaves.',
        options: [
          'node 4’s children at 8 and 9; node 9’s parent at 4; node 5’s parent at 2 — and the leaves at cells 6…10',
          'node 4’s children at 9 and 10; node 9’s parent at 4; node 5’s parent at 2 — and the leaves at cells 6…10',
          'node 4’s children at 8 and 9; node 9’s parent at 5; node 5’s parent at 3 — and the leaves at cells 5…10',
          'node 4’s children at 8 and 10; node 9’s parent at 4; node 5’s parent at 2 — and the leaves at cells 7…10',
          'node 4’s children at 8 and 9; node 9’s parent at 4; node 5’s parent at 3 — and the leaves at cells 6…10',
        ],
        answer: 0,
        explain:
          'The laws are arithmetic, not memory: left(i) = 2i and right(i) = 2i + 1 put node 4’s children at cells 8 and 9; parent(j) = ⌊j/2⌋ gives ⌊9/2⌋ = 4 and ⌊5/2⌋ = 2 — and the check is built in, since 9 = 2 · 4 + 1 names node 9 the right child of node 4. The leaves sit at ⌊n/2⌋ + 1 … n = 6…10, because their children begin at cell 12, beyond the count — option 0, complete. Option 1 shifts the children to 9 and 10, which would make left(4) = 9 — the off-by-one the arithmetic forbids, children always coming as the consecutive pair 2i and 2i + 1. Option 2 doubles the error: ⌊9/2⌋ is 4, never 5 (9 is odd, and halving it rounds down), ⌊5/2⌋ is 2, never 3 — and its leaf band starting at 5 wrongly makes Esha’s cell 5 a leaf even though Jayant 26 sits beneath her at cell 10. Option 3 breaks the pairing — 8 and 10 is not a consecutive child pair — and its band starting at 7 forgets that cell 6’s children, 12 and 13, lie beyond n = 10, so cell 6 is a leaf. Option 4 gets the children right but repeats the parent error: ⌊5/2⌋ = 2 — node 5 hangs under node 2, the root’s left child, not under node 3.',
      },
      {
        q: 'The window opens and the root is served: Indrayani 96 leaves the eleven-passenger heap [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. What does the repair do, and what does the array read after?',
        options: [
          'Jayant 26 — the last leaf — moves to cell 1 and sifts down two swaps: with Kiran 91 (Jayant 1 → 2), then with Bhaskar 87 (Jayant 2 → 5); the heap reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — Kiran at the root where Indrayani stood',
          'Jayant 26 sifts down three swaps — with Kiran, then Bhaskar, then Divya 65 — landing at cell 4, with Divya demoted into the leaf band',
          'Kiran 91 is promoted to the root directly, no sift spent: the runner-up simply steps up, and the heap reads [91, 91, 74, 65, 87, 53, 19, 31, 42, 8]',
          'the heap is rebuilt from the remaining ten passengers — another 7 swaps, the same bottom-up walk — landing the same array either way',
          'Jayant 26 stays at the root: the heap property binds only below the root, so any passenger may sit at cell 1 after a serve',
        ],
        answer: 0,
        explain:
          'The serve is one read — cell 1 — and the repair is the extract’s discipline: the last leaf keeps the shape complete, so Jayant 26 moves to cell 1 and sifts down against the stronger child at each level — Kiran 91 beats him (swap, Jayant to cell 2), Bhaskar 87 beats him (swap, Jayant to cell 5), and his only remaining child within n = 10, Esha 8, does not — so exactly 2 swaps, landing [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], the pre-insert shape with Kiran at the root — option 0. Option 1 overcounts the descent: at cell 5, Jayant’s children are cell 10 (Esha 8) and cell 11, now beyond n — so the walk stops at two, and Divya at cell 4 is not his child. Option 2 invents a promotion the shape forbids: moving the runner-up would leave a hole at his cell, and the complete shape is law — the last leaf is the only passenger who may move. Option 3 spends a rebuild the repair does not need: the law is broken at one place only, and the sift is local — 2 swaps against 7. Option 4 misstates the law: the property binds the root like any node — the root is a parent too, with cells 2 and 3 beneath it — and Jayant’s 26 under Kiran’s 91 would convict immediately.',
      },
      {
        q: 'Lesson 4.2’s waitlist inserted in O(1) but served the most urgent passenger by scanning all ten candidates. What does the heap change, on Indrayani’s serve and in general?',
        options: [
          'Nothing at serve time — the heap only speeds the insert; the serve still reads all ten cells to be certain of the maximum',
          'The serve reads the root in one probe — O(1) to find Indrayani — and repairs in at most ⌊log₂ 10⌋ = 3 levels, the witnessed repair spending exactly 2 swaps against the scan’s 10 reads',
          'The serve costs O(log n) to find the root and only O(1) to repair — the sift is a single swap once the maximum has been found',
          'The serve costs O(1) in full — the repair is free, because the last leaf is already lawful at the root and never needs to sift',
          'The debt was never the serve — 4.2’s promise was about the insert, which the heap improves from O(1) to O(log n)',
        ],
        answer: 1,
        explain:
          'The heap’s entire reason is the serve. The maximum lives permanently at cell 1 — the property pins it there — so finding Indrayani costs one read, and the repair that restores the property after she leaves walks at most the height: ⌊log₂ 10⌋ = 3 levels, 2 swaps witnessed on this very serve — option 1, and the receipt is the unit’s most-quoted line: the scan’s 10 reads against the heap’s 1 read plus 2 swaps. Option 0 misses the point of the property: no search is needed at all, because the law keeps the extreme at a fixed address. Option 2 inverts the bill: the read is the cheap half — one cell — and the sift is the logarithmic half, a walk of at most three levels with one comparison per level. Option 3 waves the repair away: the last leaf at the root usually breaks the law (Jayant’s 26 under Kiran’s 91 did), and the sift is exactly what the O(log n) buys. Option 4 misreads the history: the insert was always cheap — O(1) — and the debt was the serve’s O(n) scan; the heap does spend more per insert, a sift up, and gladly, for the serve it saves.',
      },
      {
        q: 'The doorstep to chapter 7: what does the hash table promise the roster, and what honest caveat rides the promise?',
        options: [
          'The roster found in O(log n) — the hash’s cells arrange themselves into a search tree, halving like the heap’s sift',
          'The roster found in one probe, with no caveat at all — collisions were solved before hashing was ever used, and no policy is needed',
          'The named key found in one probe — the direct-address promise, O(1) honest — but the birthday problem rides it: two keys can claim one cell, so the promise needs a collision policy, and the hash keeps no extreme for the heap’s question',
          'The named key found in one probe only while the table stays half empty — a full half of the cells must sit unused, or the probe count degrades to the heap’s log n',
          'The hash replaces the heap entirely — its cells hold the roster in urgency order, so extract-max becomes one probe too',
        ],
        answer: 2,
        explain:
          'The hash’s promise is membership: the direct-address idea seats each passenger at a cell keyed by her own key, and the named key’s question — present? absent? which cell? — is one probe, O(1) honest. The caveat is the birthday problem: economise the cells and two keys will claim one, the way two names in a small enough crowd share a birthday, and until a collision policy says where the second key goes, the one-probe promise is not honest — option 2. Option 0 awards the hash a tree it does not have: hashing is arrangement-free, which is exactly why it cannot halve. Option 1 forgets the caveat the shelf pins at the door: collisions are chapter 7’s subject, not a solved preface — no policy, no honest O(1). Option 3 invents a half-empty rule: nothing in the direct-address idea demands idle cells — the danger the birthday problem names is two keys colliding on one cell, not a table being well used. Option 4 credits the hash with an order it refuses to keep: nothing in a hashed cell knows which passenger is most urgent — the maximum is a full scan, and the heap’s question is exactly the hash’s blind spot.',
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
            q: 'R1 (6.1). The census and the address, cold. Recite the morning list in arrival order with priorities, then read the arithmetic: node 4’s children, node 9’s parent, node 5’s parent — and say which cells hold the leaves, and why.',
            solution: [
              'Take the census first: the morning list arrives Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — cells 1 through 10, higher more urgent, Indrayani 96 the medical emergency.',
              'So, the arithmetic: node 4’s children sit at 2 · 4 = 8 and 2 · 4 + 1 = 9 — Harsh 31 and Indrayani 96 in the arrival seating; node 9’s parent sits at ⌊9/2⌋ = 4, and the arithmetic checks itself, since 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
              'Now, node 5’s parent sits at ⌊5/2⌋ = 2 — Bhaskar’s cell; and node 5’s own children would sit at cells 10 and 11, so on the ten-list node 5 owns exactly one child, Jayant 26 at cell 10.',
              'Check the leaf band: ⌊n/2⌋ + 1 … n with n = 10 gives cells 6…10 — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — five leaves, because their children (12 and beyond) all lie past the count.',
              'Hence the internal cells are 1…5 — Anaya, Bhaskar, Chinmay, Divya, Esha — and the build’s first move, at cell 5, one cell below the band, is no accident: leaves are already one-node heaps.',
            ],
            answer:
              'Arrival order: 42, 87, 19, 65, 8, 53, 74, 31, 96, 26. Node 4 → children 8 and 9; node 9 → parent 4; node 5 → parent 2 (and one child: cell 10). Leaves: cells 6…10; internal cells: 1…5.',
          },
          {
            q: 'R2 (6.1). The shape, twice. Give the level census and the height of the ten-passenger tree, then extend: a monsoon surge grows the waitlist to sixteen — give the new height, the level census, and the new leaf band.',
            solution: [
              'Take the ten-passenger census: levels 0 through 2 fill completely — 1 + 2 + 4 = 7 nodes, cells 1…7 — and level 3 holds the remaining 3 left to right, cells 8, 9 and 10.',
              'So, the height: ⌊log₂ 10⌋ = 3, because 2³ = 8 ≤ 10 < 16 = 2⁴ — three edges on the longest walk, the same height law chapter 5’s complete tree obeys.',
              'Now, the surge to sixteen: levels 0 through 3 fill — 1 + 2 + 4 + 8 = 15 nodes, cells 1…15 — and the sixteenth passenger opens level 4, sitting alone at cell 16, leftmost, keeping the shape complete.',
              'Check the new numbers: the height is ⌊log₂ 16⌋ = 4 exactly — the first count that is a whole power of two’s logarithm; the leaf band moves to ⌊16/2⌋ + 1 … 16 = cells 9…16, eight leaves, with cells 1…8 the internal ones — and node 8 keeps exactly one child, cell 16, the band’s lower edge in action.',
              'Hence the census’s moral: the band ⌊n/2⌋ + 1 … n tracks the last level’s position and the height tracks only the powers of two — at ten passengers the band starts at 6 and the height is 3; at sixteen the band starts at 9 and the height is 4.',
            ],
            answer:
              'Ten passengers: levels 1 + 2 + 4 = 7 full, 3 on level 3, height ⌊log₂ 10⌋ = 3, leaves 6…10. Sixteen: 1 + 2 + 4 + 8 = 15 full, 1 alone on level 4, height ⌊log₂ 16⌋ = 4, leaves 9…16, internal 1…8 — node 8 owning exactly one child, cell 16.',
          },
          {
            q: 'R3 (6.2). The emergency insert, cold. Kiran, scored 91, books the 11:40 and joins the built heap. Walk the sift from cell 11, name both swaps with the cells traded, and give the after-array — then say where Kiran sits relative to the root.',
            solution: [
              'Take the join: Kiran 91 lands at cell 11 of [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the array grows by one, the shape stays complete, and his parent sits at ⌊11/2⌋ = 5: Jayant 26.',
              'So, swap 1: 91 > 26, so cells 11 and 5 trade — Kiran to 5, Jayant parked at 11 — and the parent above sits at ⌊5/2⌋ = 2: Bhaskar 87.',
              'Now, swap 2: 91 > 87, so cells 5 and 2 trade — Kiran to 2, Bhaskar demoted to 5 — and the parent above sits at cell 1: Indrayani 96.',
              'Check the stop: 91 < 96 — the law already holds, so the walk ends at exactly 2 swaps, Kiran at cell 2 beside Gauri 74 at cell 3, under the root, never threatening the maximum.',
              'Hence the after-state: [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26] — the register’s first line, and the drill to re-run until it answers before you think.',
            ],
            answer:
              'Kiran: swap with Jayant 26 (11 → 5), swap with Bhaskar 87 (5 → 2), stop under Indrayani 96 — exactly 2 swaps; after-array [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26], Kiran at cell 2, under the root beside Gauri 74.',
          },
          {
            q: 'R4 (6.2). The build, cold. Heapify the arrival order bottom-up: give the visit order of the internal cells, the swaps spent at each, the total, and the landing array — then name the passenger who spends the most, and why.',
            solution: [
              'Take the order: the leaves, cells 6…10, are already one-node heaps, so the build visits the internal cells in reverse — i = ⌊10/2⌋ = 5, then 4, 3, 2, 1 — sifting each down.',
              'So, the cheap four: cell 5 (Esha 8) swaps once with her child Jayant 26; cell 4 (Divya 65) swaps once with her stronger child Indrayani 96; cell 3 (Chinmay 19) swaps once with Gauri 74; cell 2 (Bhaskar 87) swaps once with Indrayani 96 — four cells, four swaps.',
              'Now, the expensive one: cell 1, Anaya 42 — under Indrayani 96, swap to cell 2; under Bhaskar 87, swap to cell 4; under Divya 65, swap to cell 9 — three swaps in one straight descent, 1 → 2 → 4 → 9, landing a leaf.',
              'Check the total: 1 + 1 + 1 + 1 + 3 = 7 swaps — and the landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8], engine-verified a max-heap.',
              'Hence the moral: the root spends the most because it sifts through the tallest subtree — the bottom-heavy census is exactly what the O(n) bound counts on, the many cheap nodes at the bottom outnumbering the few expensive ones at the top.',
            ],
            answer:
              'i = 5, 4, 3, 2, 1 with swaps 1, 1, 1, 1, 3 — total exactly 7, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. Anaya 42 spends the three: the root sifts the tallest subtree.',
          },
          {
            q: 'R5 (6.3). The contract, cold. Name the priority queue’s verbs — including the change-priority verb — price each on the ten-passenger heap, and state in one clause what the caller knows and never learns.',
            solution: [
              'Take the census: insert, extract-max, peek, isEmpty — plus change-priority, the verb the promotion witnessed — five names, operations named, representation hidden: chapter 1’s ADT law riding a heap.',
              'So, the cheap verbs: peek reads cell 1 — the root Indrayani 96 — one access, O(1); isEmpty reads the count — O(1) — the two verbs that never touch a swap.',
              'Now, the sifting verbs: insert appends and sifts up — Kiran’s witnessed ride, 2 swaps, at most ⌊log₂ 10⌋ = 3 levels, O(log n); extract-max reads cell 1 and repairs — the witnessed serve, 2 swaps, O(log n).',
              'Check change-priority: re-score and sift — Harsh’s promotion to 92, 2 swaps up, at most 3 levels, O(log n); a demotion would sift down instead, the same bound, and the array’s state — not the caller — picks the direction.',
              'Hence the clause: the caller knows the verbs and their prices and never learns that cells, ⌊i/2⌋ arithmetic or swaps exist — the representation hidden, exactly as chapter 1 promised, now riding the structure that pays 4.2’s serve debt.',
            ],
            answer:
              'insert O(log n) — 2 swaps witnessed; extract-max O(log n) — 2 swaps witnessed; peek O(1); isEmpty O(1); change-priority O(log n) — 2 swaps witnessed. The caller never learns a heap is underneath.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (6.1). The property check, twice. (a) Is the arrival seating [42, 87, 19, 65, 8, 53, 74, 31, 96, 26] a max-heap? (b) Is the built array [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]? Walk both verdicts node by node, and give the general one-pass test.',
            solution: [
              'Take (a) at the root: Anaya 42 at cell 1 sits over Bhaskar 87 at cell 2 — 42 < 87, the parent is outweighed — and the verdict is already in: the arrival seating is not a max-heap; one conviction ends the audit (Chinmay 19 over Farid 53 at cell 6 would be a second).',
              'So, take (b) node by node — the built array: cell 1, Indrayani 96 ≥ 87 and 74 ✓; cell 2, Bhaskar 87 ≥ 65 and 26 ✓; cell 3, Gauri 74 ≥ 53 and 19 ✓.',
              'Now, the lower storeys: cell 4, Divya 65 ≥ 31 and 42, her children at cells 8 and 9 ✓; cell 5, Jayant 26 ≥ 8, his only child within n = 10, Esha at cell 10 ✓; and cells 6…10 are leaves — the band ends the audit.',
              'Check the engine’s own verdict: the built array is a max-heap, every parent ≥ its children — the property holds locally at all five internal nodes, and local is all the law demands.',
              'Hence the one-pass test: read cells 1 through ⌊n/2⌋, comparing each parent with its children — at most two comparisons a node, one conviction ends the walk — and the leaf band never needs a visit: O(n) on any drawn array.',
            ],
            answer:
              '(a) Not a max-heap — convicted at cell 1: 42 < 87. (b) A max-heap — 96 ≥ 87, 74; 87 ≥ 65, 26; 74 ≥ 53, 19; 65 ≥ 31, 42; 26 ≥ 8. The test: one pass over cells 1…⌊n/2⌋, parent against children, first failure convicts.',
          },
          {
            q: 'R7 (6.2). The serve, cold. Indrayani 96 is served from the eleven-passenger heap [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. Walk the repair from Jayant’s move to the root, and give the after-array — then say what the heap “remembers” about Kiran.',
            solution: [
              'Take the read: cell 1 holds Indrayani 96 — one access, the serve itself — and she leaves; the array shrinks to ten, and Jayant 26, the last leaf at cell 11, moves to cell 1 to keep the shape complete.',
              'So, comparison 1: Jayant’s children are Kiran 91 at cell 2 and Gauri 74 at cell 3 — the stronger child is Kiran, 26 < 91, swap: Kiran rises to cell 1, Jayant falls to cell 2.',
              'Now, comparison 2: Jayant’s children are Divya 65 at cell 4 and Bhaskar 87 at cell 5 — the stronger child is Bhaskar, 26 < 87, swap: Bhaskar rises to cell 2, Jayant falls to cell 5.',
              'Check the stop: Jayant’s only child within n = 10 is Esha 8 at cell 10 — 26 > 8, the law holds, and the walk ends at exactly 2 swaps: the after-array [91, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
              'Hence what the heap remembers: Kiran 91 stands at the root where Indrayani stood — the pre-insert shape with Kiran promoted — and nothing else moved except the three cells the sift touched: a local repair, never a re-sort.',
            ],
            answer:
              'Jayant to the root; with Kiran 91 (Jayant 1 → 2), with Bhaskar 87 (Jayant 2 → 5), stop over Esha 8 — 2 swaps; the heap reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], with Kiran at the root where Indrayani stood.',
          },
          {
            q: 'R8 (6.2). The naive path, counted. Build the heap the insert-each way on the same ten arrivals: give each arrival’s sift-up cost, the running total, and the landing — then set it against the bottom-up build and name the bound each side obeys.',
            solution: [
              'Take the arrivals one at a time: Anaya 42 roots the heap — 0; Bhaskar 87 joins at 2 and swaps once, over Anaya — 1; Chinmay 19 joins at 3 and stops under Bhaskar — 0; Divya 65 joins at 4, swaps over Anaya (4 → 2), stops under Bhaskar — 1.',
              'So, the middle arrivals: Esha 8 joins at 5 and stops under Divya — 0; Farid 53 joins at 6, swaps over Chinmay (6 → 3), stops under Bhaskar — 1; Gauri 74 joins at 7, swaps over Farid (7 → 3), stops under Bhaskar — 1; Harsh 31 joins at 8 and stops under Anaya — 0.',
              'Now, the expensive arrival: Indrayani 96 joins at 9 and rides three — over Anaya (9 → 4), over Divya (4 → 2), over Bhaskar (2 → 1) — taking the root; Jayant 26 joins at 10 and swaps once, over Esha (10 → 5).',
              'Check the count: 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 swaps, landing [96, 87, 74, 65, 26, 19, 53, 31, 42, 8] — a lawful max-heap, and eight of its ten cells agree with the bottom-up landing, trading Farid 53 and Chinmay 19 at cells 6 and 7.',
              'Hence the bounds: the naive path pays each arrival at most the height — O(n log n) over n arrivals — while the bottom-up build pays 7 on the same list and obeys the honest linear sum; at ten passengers the gap is one swap, and it widens as the list grows.',
            ],
            answer:
              'Naive per-arrival swaps: 0, 1, 0, 1, 0, 1, 1, 0, 3, 1 — total 8, landing [96, 87, 74, 65, 26, 19, 53, 31, 42, 8]. Bottom-up: 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. Bounds: O(n log n) naive against the honest O(n).',
          },
          {
            q: 'R9 (6.3). The after-state register, cold. From the built heap, give the array after (a) Kiran 91’s insert, (b) Indrayani 96’s serve from the eleven-passenger result, (c) Harsh’s re-score to 92 — one line each, then the observation all three share.',
            solution: [
              'Take (a): Kiran joins at cell 11 and rides 2 — over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2) — landing [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26], the eleven-passenger heap.',
              'So, (b): Indrayani is served — Jayant to the root, 2 down (with Kiran 1 → 2, with Bhaskar 2 → 5) — landing [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], Kiran at the root.',
              'Now, (c): Harsh’s 31 at cell 8 becomes 92 and rides 2 — over Divya 65 (8 → 4), over Bhaskar 87 (4 → 2) — landing [96, 92, 74, 87, 26, 53, 19, 65, 42, 8], under the unchanged root.',
              'Check the register’s drill discipline: each line is one operation from a named start state — (a) from the built heap, (b) from (a)’s result, (c) from the built heap again — and the start state is half the question.',
              'Hence the shared observation: all three cost exactly 2 swaps on this heap — the insert’s climb, the serve’s descent, the promotion’s climb — while the height’s ceiling is ⌊log₂ 10⌋ = 3: the bound is a ceiling, not a bill, and the witnesses land one level inside it.',
            ],
            answer:
              '(a) [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]; (b) [91, 87, 74, 65, 26, 53, 19, 31, 42, 8]; (c) [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]. All three: exactly 2 swaps, one level inside the height’s 3.',
            figures: [
              {
                caption:
                  'The after-state drill plate for this solution: the built heap as the base row — cells 1…10 reading 96, 87, 74, 65, 26, 53, 19, 31, 42, 8 — and three operation rows: Kiran 91’s insert (2 swaps up, landing 96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26), Indrayani 96’s serve from the eleven-passenger heap (2 swaps down, landing 91, 87, 74, 65, 26, 53, 19, 31, 42, 8), and Harsh’s promotion to 92 (2 swaps up, landing 96, 92, 74, 87, 26, 53, 19, 65, 42, 8) — with the changed cells marked, the landing cell in emerald, and the drill strip: cover an after-array, recite the walk, then check.',
                svg: ds6RAfterStateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (6.3). The promotion, and its direction. Harsh’s condition worsens and the desk re-scores him 92 from his cell-8 seat of 31 in the built heap. Walk the repair, give the after-array — and say why the walk goes up, and what a demotion would do instead.',
            solution: [
              'Take the re-score: cell 8 holds Harsh’s 31; the score becomes 92, and only the parent direction can be broken now — 92 outweighs everything above him — so the repair is a sift up, the insert’s machinery from an interior cell.',
              'So, swap 1: his parent at ⌊8/2⌋ = 4 is Divya 65 — 92 > 65, swap: Harsh to cell 4, Divya parked at 8 — and the parent at ⌊4/2⌋ = 2 is Bhaskar 87.',
              'Now, swap 2: 92 > 87, swap: Harsh to cell 2, Bhaskar demoted to cell 4 — and the parent at cell 1 is Indrayani 96: 92 < 96, the law holds, the walk ends at exactly 2 swaps.',
              'Check the after-array: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — Harsh at cell 2 beside Gauri 74, Bhaskar fallen to 4, Divya parked at 8, the root untouched: a promotion that never threatened the maximum.',
              'Hence the demotion clause: had Harsh’s score fallen instead, the walk would sift down — against the stronger child, the extract’s machinery — under the same O(log n) ceiling; the direction is the one thing the verb’s caller never specifies, because the array’s state decides it.',
            ],
            answer:
              'Harsh 92: swap over Divya 65 (8 → 4), swap over Bhaskar 87 (4 → 2), stop under Indrayani 96 — 2 swaps; the heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]. The walk goes up because the score rose; a demotion sifts down instead, same bound.',
          },
          {
            q: 'R11 (6.2, the fresh drill). A fresh emergency, and the round trip. The served window books a follow-up scored 96 — the same urgency the desk gave Indrayani — which joins the post-extract heap [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] at cell 11. Walk the sift, give the after-array, and say what the round trip proves.',
            solution: [
              'Take the join: the follow-up’s 96 lands at cell 11; the parent at ⌊11/2⌋ = 5 is Jayant 26 — 96 > 26, the law is broken at one place, and the sift up begins.',
              'So, swap 1: cells 11 and 5 trade — the 96 to cell 5, Jayant parked at 11 — and the parent at ⌊5/2⌋ = 2 is Bhaskar 87: 96 > 87, so swap 2 trades cells 5 and 2 — the 96 to cell 2, Bhaskar demoted to 5.',
              'Now, swap 3: the parent at cell 1 is Kiran 91 — 96 > 91, so the follow-up takes the root itself, cells 2 and 1 trading, Kiran falling to cell 2 — and with cell 1 reached there is no parent left to ask: the walk ends at 3 swaps.',
              'Check the after-array: [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26] — cell for cell the array the insert witness left, with a 96 at the root, Kiran at 2, Bhaskar at 5 and Jayant parked at 11.',
              'Hence the round trip’s proof: the serve spent 2 swaps down, the re-booking 3 up, and the heap returned exactly to the eleven-passenger state — insert and extract are inverse repairs on the same law, and no cell outside the touched path ever moves.',
            ],
            answer:
              'The follow-up 96: over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2), over Kiran 91 (2 → 1) — 3 swaps, the root taken; after-array [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26] — the insert witness’s heap, restored cell for cell.',
            figures: [
              {
                caption:
                  'The fresh insert drill plate for this solution: the post-extract heap drawn as a tree — Kiran 91 at the root in emerald, Bhaskar 87 and Gauri 74 beneath him, Divya 65, Jayant 26, Farid 53 and Chinmay 19 on the third level, Harsh 31, Anaya 42 and Esha 8 as leaves — with the follow-up booking scored 96 joining at cell 11 in amber and riding three swaps: over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2), over Kiran 91 (2 → 1), taking the root; the walk ledger at the right, and the after-array below reading 96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26 — cell for cell the heap the insert witness left.',
                svg: ds6RInsertDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (6.3). The two dialects. Name the max and min forms, say who sits at the root of each on the ten-passenger list, and give the two cross-referenced riders — the scheduler’s ready queue and Dijkstra’s frontier — with the form each rides.',
            solution: [
              'Take the max form — this book’s waitlist: every parent ≥ its children, the root the most urgent passenger, Indrayani 96 in one read; the verbs read insert, extract-max, peek.',
              'So, the min form mirrors the comparison — every parent ≤ its children — and the root holds the least: on the same ten scores the min form’s root is Esha 8, the least urgent passenger, in one read; the verbs become extract-min.',
              'Now, the riders: the Operating Systems book’s ready queue serves the highest-priority process first — extract-max in another coat, riding the max form; the Algorithms book’s Dijkstra walks the frontier’s nearest station first — extract-min riding the min form; both cross-referenced at their doors, never duplicated here.',
              'Check the machinery’s honesty: the two dialects share everything but the comparison — the same array laws, the same sift up and down, the same build — a min-heap is a max-heap with the inequality flipped, which is why the register’s traces transfer unchanged.',
              'Hence the dialect census: one structure, two readings — the waitlist’s max (Indrayani 96 at the root), the deadline-and-distance world’s min (Esha 8 at the root of the same scores) — and the caller picks the form by asking which extreme is the answer.',
            ],
            answer:
              'Max form: every parent ≥ children, Indrayani 96 at the root — the waitlist, the ready queue’s highest-first serve. Min form: every parent ≤ children, Esha 8 at the root — Dijkstra’s frontier, extract-min. Same machinery, comparison flipped.',
          },
          {
            q: 'R13 (all three seats). The debt census, from memory. State what 4.2’s waitlist charged per serve, what the heap charges per verb, and what the build charges once — then price ten serves on each structure, and name the row the cost table closes with.',
            solution: [
              'Take the old bill: 4.2’s waitlist inserted in O(1) and served by scanning all n = 10 candidates — ten reads a serve, every serve; the insert was never the problem.',
              'So, the new bill: the heap’s peek is O(1) — the root in one read; extract-max is O(log n) — the witnessed serve spent one read plus 2 swaps, at most ⌊log₂ 10⌋ = 3 levels; insert and change-priority the same O(log n); the build is O(n) once — 7 swaps against the naive 8.',
              'Now, ten serves on each: the waitlist scans 10 × 10 = 100 reads; the heap reads ten roots and repairs ten times — 2 swaps witnessed on Indrayani’s serve, at most 3 levels each — the logarithm ceiling holding the line as the list grows.',
              'Check the receipt the unit pins: on Indrayani’s serve the scan read 10 candidates against the heap’s one read plus 2 swaps — the improvement promise kept, in numbers a register can ask for.',
              'Hence the cost table’s closing row: the heap — peek O(1), insert and extract O(log n), build O(n) — the debt 4.2 named, paid in the array’s own cells; the waitlist’s confession is answered, and the row retires.',
            ],
            answer:
              '4.2: insert O(1), serve the O(n) scan — 10 reads a serve, 100 reads over ten serves. The heap: peek O(1); insert, extract-max and change-priority O(log n) — 2 swaps witnessed, at most 3 levels; build O(n) once — 7 against the naive 8. The closing row: the heap, the debt paid.',
          },
          {
            q: 'R14 (the doorstep). The doorstep, cold. State the direct-address promise and its memory bill, name the problem that rides any economised table, and set the hash’s one probe against the heap’s log n — saying which question each structure answers in one read and which costs it a full walk.',
            solution: [
              'Take the promise: the direct-address table reserves one cell for every possible key, seats each passenger at her own cell, and answers any named-key question in one probe — present, absent, which cell — O(1) honest, no ordering kept.',
              'So, the bill: a cell per possible key, bought whether or not anyone books — fine for a small, dense key world, ruinous for a sparse one; that is what drives tables to economise.',
              'Now, the rider: the moment cells are fewer than the keys can be distinct, two keys claim one cell — the birthday problem, collisions growing likely as the crowd grows — and the one-probe promise needs a collision policy before it can be kept honestly; that policy is chapter 7’s own subject.',
              'Check the two one-reads: the heap reads cell 1 and answers “who is most urgent?” — Indrayani 96 — while membership (“is Kiran on the list?”) costs it a full walk, O(n); the hash probes Kiran’s own cell and answers membership in one read, while its maximum costs a full scan, O(n).',
              'Hence the trade in one line: the heap’s log n verbs buy the extreme; the hash’s one probe buys the named key; each is the other’s blind spot — and the systems that need both keep both.',
            ],
            answer:
              'Direct address: one cell per possible key, the named key found in one probe — O(1) honest; the bill is memory, and the birthday problem rides any economised table, demanding chapter 7’s collision policy. The heap answers the extreme in one read and membership in a walk; the hash answers membership in one probe and the extreme in a scan.',
          },
        ],
      },
    ],
  },
]
