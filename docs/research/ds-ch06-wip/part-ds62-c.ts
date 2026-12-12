import type { Block } from '../../../src/data/library/types'

/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part C: the LAST third —
   the honest O(n) (pin B05/B05a: Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n), the height
   census 5 · 3 · 1 · 1 with the budget 8, the naive path’s 8 swaps against
   the bottom-up 7, the gap that grows with n), the heapsort hand-off
   (pin B06 — the sorting families are the Algorithms book’s, cross-
   referenced, never duplicated), the GATE S4 lens (pin B07: heapify
   traces as standing families) — plus the quiz (pinned key
   [1, 0, 0, 2, 3]) and the exercises (7 questions across L1/L2/L3) with
   the two SOLUTION builders from part A: ds62ExtractSvg() (the extract
   walk) and ds62NaiveVsBottomSvg() (the naive 8 against the bottom-up 7). */

export const blocks62c: Block[] = [
  { kind: 'heading', text: 'The honest O(n) — the bottom-up build against the naive insert' },

  {
    kind: 'para',
    text: 'Price the naive build first, because the comparison is this section’s engine. Insert the ten passengers in arrival order, sifting each up as it lands. Anaya 42 roots the empty heap for free; Bhaskar 87 beats Anaya and rises 2 → 1; Chinmay 19 sits under Bhaskar at once; Divya 65 beats only Anaya, rising 4 → 2; Esha 8 sits under Divya at once; Farid 53 beats Chinmay, 6 → 3; Gauri 74 beats Farid, 7 → 3; Harsh 31 sits under Divya at once; Indrayani 96 beats Anaya, then Divya, then Bhaskar — 9 → 4 → 2 → 1, three swaps in a single insert; and Jayant 26 beats Esha, 10 → 5. The census: 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 sift-up swaps, against the bottom-up build’s 7 on the same list. One swap of difference on ten passengers — honest, and almost misleadingly small.',
  },

  {
    kind: 'table',
    caption: 'The naive ledger — the ten arrivals inserted one by one, each sift-up walked. Four arrivals needed no swap at all; Indrayani’s insert alone paid three; the census is 8 sift-up swaps against the build’s 7.',
    head: ['Arrival', 'The sift-up walk', 'Swaps'],
    rows: [
      ['1 · Anaya 42', 'the heap is empty — she roots it', '0'],
      ['2 · Bhaskar 87', 'beats Anaya 42 · 2 → 1', '1'],
      ['3 · Chinmay 19', 'sits under Bhaskar 87 at once', '0'],
      ['4 · Divya 65', 'beats Anaya 42 · 4 → 2', '1'],
      ['5 · Esha 8', 'sits under Divya 65 at once', '0'],
      ['6 · Farid 53', 'beats Chinmay 19 · 6 → 3', '1'],
      ['7 · Gauri 74', 'beats Farid 53 · 7 → 3', '1'],
      ['8 · Harsh 31', 'sits under Divya 65 at once', '0'],
      ['9 · Indrayani 96', 'beats Anaya, Divya, Bhaskar · 9 → 4 → 2 → 1', '3'],
      ['10 · Jayant 26', 'beats Esha 8 · 10 → 5', '1'],
    ],
  },

  {
    kind: 'para',
    text: 'The near-tie is the small end of a growing gap, and the complexity classes say so. Every insert can be asked to pay the full height of the heap it meets — a fresh maximum rides from the newest leaf all the way to the root, ⌊log₂ n⌋ swaps — so n one-by-one inserts bill O(n log n) in the worst case. The bottom-up build pays differently: it visits each of the ⌊n/2⌋ internal nodes exactly once, and the node at seat i pays only its own height — the length of the walk from that seat down to its deepest leaf. Most seats are low. Half the array is leaves that never enter the loop at all; a quarter stands one level above them; and each doubling of height halves the population that can pay it. The bottom-up census is a budget of small numbers, and the sum of it all is linear — O(n) — which the derivation below states honestly rather than asserts.',
  },

  {
    kind: 'derivation',
    title: 'Why the bottom-up build is O(n) — the height census',
    statement: 'The build loop sifts only the internal nodes, and each sift’s cost is capped by the node’s height. Why does the total stay proportional to n, while n separate inserts cannot?',
    steps: [
      {
        label: 'The census by height',
        explanation: 'On the ten-list, counted by seat: five nodes at height 0 (the leaf band 6…10), three at height 1 (indices 3, 4 and 5), one at height 2 (index 2) and the root at height 3 — 5 + 3 + 1 + 1 = 10, every node accounted for. The pattern is general: at most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k, because each level up halves the seats available.',
      },
      {
        label: 'The per-node cost',
        formula: '\\text{sift at height } k \\le k \\text{ swaps}',
        explanation: 'A sift-down can descend at most its own height. On the ten-list the walk agreed: Bhaskar’s pass at the height-2 seat stopped after 1 swap, Anaya’s pass at the height-3 root spent all 3.',
      },
      {
        label: 'The sum, honestly',
        formula: '\\sum_{k=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O\\!\\left(n \\sum_{k \\ge 1} \\frac{k}{2^{k}}\\right) = O(n)',
        explanation: 'Pull the n out and the remaining series is a constant: each doubling of k halves the population that can pay k, and Σ k/2ᵏ settles to 2 — the series algebra belongs to the Mathematics shelf, but the shape is visible even at n = 10, where the budget already reads 8 against a census of 10 seats.',
      },
      {
        label: 'The audit on the ten-list',
        explanation: 'The budget: the three height-1 seats at one swap each, the height-2 seat at two, the root at three — 3 · 1 + 1 · 2 + 1 · 3 = 8. The actual walk spent 7, one under budget, because Bhaskar’s pass stopped early; the naive insert path spent all 8. The bound is honest on both sides of the spend.',
      },
    ],
    result: 'The bottom-up build’s cost is Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n) — most nodes stand low and sift short — against the naive insert path’s O(n log n), where every arrival can be billed the full height.',
  },

  {
    kind: 'equation',
    latex: '\\sum_{k=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O(n)',
    note: 'The build’s honest price: at most ⌈n/2ᵏ⁺¹⌉ nodes of height k, each costing at most O(k) swaps — on the ten-list the budget is 8 and the walk spent 7, against the naive path’s 8.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Audit the build’s budget on the ten-list',
    steps: [
      'Take the complete tree of ten seats by index, not by passenger: the leaves sit at 6…10 — five nodes at height 0; indices 3, 4 and 5 each rule only leaves — three nodes at height 1; index 2 rules the height-1 pair at 4 and 5 — one node at height 2; the root rules all — height 3.',
      'So, check each count against its ceiling: ⌈10/2⌉ = 5 at height 0, exact; ⌈10/4⌉ = 3 at height 1, exact; ⌈10/8⌉ = 2 at height 2, one seat spare; ⌈10/16⌉ = 1 at height 3, exact — and 5 + 3 + 1 + 1 = 10 accounts for every node.',
      'Now, the budget: the loop sifts only the internal seats — the three height-1 seats at one swap each, the height-2 seat at two, the root at three: 3 · 1 + 1 · 2 + 1 · 3 = 8 swaps at the worst.',
      'Check the spend: the build bought the heap for 7 — Bhaskar’s pass at the height-2 seat stopped one swap short, both children sitting under him — and the naive insert path spent all 8 on the same passengers.',
      'Hence the two censuses on one list: 7 against 8, with the budget 8 named — and the classes, O(n) against O(n log n), are the honest gap that keeps growing as the lists grow.',
    ],
    answer: 'Heights 5 · 3 · 1 · 1 against ceilings 5 · 3 · 2 · 1; the budget 3·1 + 1·2 + 1·3 = 8 swaps; the build spent 7, the naive path 8 — the general bill Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n).',
  },

  {
    kind: 'table',
    caption: 'The census, side by side — the same ten passengers, two builds. The counts nearly tie at n = 10; the classes do not.',
    head: ['The build', 'The passes', 'Swaps on the ten-list', 'The class'],
    rows: [
      ['the naive insert path', 'n inserts, each sifting up through the heap-so-far', '8', 'O(n log n) — every arrival can be billed the full height'],
      ['the bottom-up build', '⌊n/2⌋ passes — i = 5 … 1 — each sifting down', '7', 'O(n) — each seat pays only its own height'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Half the tree is free',
    text: 'The build’s linearity begins with an exclusion: the leaf band ⌊n/2⌋ + 1 … n never enters the loop, because a leaf cannot violate a property it has no children to wrong. On the ten-list that is five seats — half the structure — repaired by being ignored. The naive path cannot ignore them: every arrival must be appended and walked even when the walk stops at once, and every insert into the growing heap stands on a structure whose height keeps rising — by the end, Indrayani’s insert paid three swaps for a seat nine indices of travel away from where she landed. The build’s economy is structural: it repairs where violations can live, and violations can only live above the leaf band.',
  },

  { kind: 'heading', text: 'The heapsort hand-off and the register’s lens' },

  {
    kind: 'para',
    text: 'There is a fourth witness hiding inside the extract, and naming it is this book’s duty. Lay the heap sideways — build it, serve the root, swap the last leaf into the root, sift down, serve again, on a shrinking prefix of the array — and the serves pop the passengers out in descending score order: the array sorts itself. That is heapsort, and the two walks of this lesson are its entire engine: BUILD-HEAP to turn the scrambled list into a heap, then repeated extract-max with each served passenger parked at the array’s tail. The sorting families — the analysis, the comparisons against this shelf’s other sorts, the in-place discipline — live in the Algorithms book, and the no-duplication contract of this shelf sends you there for them. This book’s business is the structure: the heap that makes the engine turn, and the two repairs that keep it lawful at every step of the turning.',
  },

  {
    kind: 'para',
    text: 'The register’s lens on this lesson is the heapify trace: the swap walk after one insert or one extract, asked as a standing family. The examiner hands you a drawn array — the heap of eleven, say, as Kiran’s insert left it — and asks for the array after one extract-max; or hands you the scrambled morning list and asks for the build’s swap count; or names a seat and asks which children it outranks. The traces this lesson has walked are exactly the wanted answers: the insert’s 2 swaps over Jayant and Bhaskar; the extract’s 2 swaps with the chosen children Kiran and Bhaskar named; the build’s 7 across the five passes with the per-pass costs 1, 1, 1, 1 and 3. Learn the walks as ledgers — every hop named, every index computed — and the family holds no surprises.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 register on this lesson',
    text: 'Four drills cover the standing families. One: the after-state census — what the array reads after one insert or one extract; this lesson’s landing arrays are the model answers. Two: the chosen-child rule — the larger child is the only lawful promotion, and the wrong-child option is the planted trap. Three: the build’s loop bounds — i from ⌊n/2⌋ down to 1, with the leaf band skipped — and the swap census, 7 on the ten-list against the naive 8. Four: the price classes — insert and extract at O(log n), the bottom-up build at O(n) against the naive path’s O(n log n). Each drill is a walk you have already taken in this lesson; the register only changes the passengers.',
  },

  {
    kind: 'para',
    text: 'The debt is now structurally paid, even though its full collection belongs to the next lesson. Chapter 4’s desk scanned ten candidates per serve; the heap of this chapter reads the root in one probe and repairs in two swaps — and the morning heap exists at all only because the bottom-up build can heapify a scrambled list in linear time. What remains is the practice: the priority queue as an abstract data type with its full census of verbs, the change-priority walk, the two dialects — max and min — and the scheduler and shortest-path structures that ride them. Lesson 6.3 collects all of it, with Kiran’s insert and Indrayani’s serve as its opening witnesses. The sift discipline is in hand; the structure can now be used.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Kiran 91 joins the desk’s heap — the built ten, root Indrayani 96 — as the morning’s eleventh booking. What does the sift-up cost, and where does Kiran land?',
        options: [
          'One swap — over Jayant 26 only — and Kiran rests at index 5, still under Bhaskar 87.',
          'Two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — landing at index 2, beside Gauri 74, under the root Indrayani 96.',
          'Three swaps — 91 rides all the way to the root, displacing Indrayani 96 from index 1.',
          'Zero swaps — 91 is not the list’s maximum, so the fresh leaf stays put at index 11.',
          'Two swaps — over Jayant 26 and over Gauri 74 — landing Kiran at index 3.',
        ],
        answer: 1,
        explain:
          'The walk compares the fresh leaf with its parent only: ⌊11/2⌋ = 5 holds Jayant 26, and 91 > 26 swaps Kiran to index 5 with Jayant falling to 11; ⌊5/2⌋ = 2 holds Bhaskar 87, and 91 > 87 swaps Kiran to index 2 with Bhaskar falling to 5; ⌊2/2⌋ = 1 holds Indrayani 96, and 91 < 96 stops the walk — two swaps, index 2, under the root (option 1). Option 0 stops a level early: 91 also outranks Bhaskar 87, so the walk must continue past index 5. Option 2 overcharges: 91 < 96 means the root holds, and a sift-up stops at the first parent it cannot beat. Option 3 confuses the stop rule — the walk halts at a smaller key, not at the list’s maximum; Kiran beats Jayant and Bhaskar without being the top score. Option 4 invents a sibling comparison: Gauri 74 at index 3 is never read — the heap property is vertical, and no lawful sift ever looks sideways.',
      },
      {
        q: 'The desk serves the root — extract-max on the eleven-passenger heap. What is the machine’s first repair move, and why that one?',
        options: [
          'Promote the last leaf — Jayant 26 moves from index 11 into the vacated index 1 — then sift him down; the complete shape never gaps.',
          'Shift every passenger below the root up one berth — the array ripples, as the sorted array’s insert did in chapter 2.',
          'Promote the larger root child, Kiran 91, and leave the last berth empty for the next arrival to fill.',
          'Swap the root with the smallest leaf, Esha 8, before serving, so the sift-down that follows is short.',
          'Rebuild the whole heap from the arrival list — the serve costs the build’s seven swaps all over again.',
        ],
        answer: 0,
        explain:
          'The serve reads the root and empties index 1; the one-write repair moves the array’s last passenger, Jayant 26 at index 11, into the root seat, so the tree stays complete — cells 1 through 10 occupied, no gaps, the doorstep arithmetic intact — and the sift-down then repairs the property along one path (option 0). Option 1 imports chapter 2’s ripple: the heap never shifts a block of passengers, and that Θ(n) slide is exactly the debt this structure exists to retire. Option 2 leaves the array gapped at its tail — the child arithmetic 2i and 2i + 1 would point past the count — and it moves two passengers where one move suffices. Option 3 wastes a swap serving nobody: the root is already the maximum, and sinking it first only adds work. Option 4 pays seven swaps for a two-swap job: the heap below the root is still lawful, and only the promoted leaf’s path needs repair.',
      },
      {
        q: 'During that same extract, Jayant 26 sifts down from the root. How is the child chosen at each hop?',
        options: [
          'The larger of the two children — at index 1 Kiran 91 is chosen over Gauri 74, and at index 2 Bhaskar 87 over Divya 65.',
          'The smaller of the two children — the walk stays gentle and the heap settles sooner.',
          'The left child always — cell 2i comes first in the array, so it wins the comparison.',
          'Whichever child stands nearer the leaf band — short walks keep the tree low.',
          'Either child — both choices keep the heap property, so the trace may pick freely.',
        ],
        answer: 0,
        explain:
          'The chosen child must outrank both the walker and its sibling, or the sibling edge breaks the moment the swap lands: at index 1 the children are Kiran 91 and Gauri 74, so Kiran rises and dominates Gauri by the same comparison; at index 2 the children are Divya 65 and Bhaskar 87, so Bhaskar rises (option 0). Option 1 plants the violation it is repairing: swapping Jayant with Gauri 74 would leave the root at 74 under Kiran 91 — a parent smaller than its child. Option 2 is arithmetic without law: the left child wins only when it is the larger, and at index 2 the larger child, Bhaskar 87, sits on the right. Option 3 confuses the heap with a balancing tree — the walk follows urgency, never depth. Option 4 is the classic trap: only the larger child’s promotion keeps every touched edge lawful.',
      },
      {
        q: 'BUILD-HEAP meets the scrambled morning list — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Which loop repairs it, and at what swap cost?',
        options: [
          'Walk i = 1 up to ⌊10/2⌋ = 5 — the same seats in the opposite order — and the build still costs seven swaps.',
          'Walk i = 1 to 10, sifting every node down — the leaves need repair too — for ten swaps.',
          'Walk i = ⌊10/2⌋ = 5 down to 1, sifting each node down — exactly seven swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
          'Walk i = ⌊10/2⌋ = 5 down to 1 — exactly eight swaps, tying the naive insert path on this list.',
          'Insert the passengers one by one in arrival order — the eight-sift-up path is the cheaper build here.',
        ],
        answer: 2,
        explain:
          'The bottom-up loop starts at the last internal node — ⌊10/2⌋ = 5, Esha 8’s seat — and sifts down through i = 1, because the leaf band 6…10 is already a row of one-passenger heaps; the five passes cost 1, 1, 1, 1 and 3 swaps — seven in all — landing the pinned heap (option 2). Option 0 reverses the loop and with it the invariant: a sift at the root descends into still-scrambled subtrees, so the passes repair nothing that lasts — the ascending order does not build a heap at all. Option 1 charges ten passes: a leaf cannot violate the property — it has no children — so the leaf passes are pure waste. Option 3 miscounts the census: the build spends seven, one fewer than the naive eight. Option 4 names the honest runner-up but the wrong winner: the insert path costs eight on this list, and its O(n log n) class only widens the gap as the list grows.',
      },
      {
        q: 'On the ten-passenger list the bottom-up build spent 7 swaps and the one-by-one insert path spent 8. Why does the register call the bottom-up build O(n) while the insert path is O(n log n)?',
        options: [
          'Because the bottom-up build’s comparisons are cheaper — a parent read against a child costs less than a child read against a parent.',
          'Because ten is small — with the gap at a single swap, the two builds are equivalent in the limit.',
          'Because the leaves are processed first — their zero-cost passes pull the average down for every passenger after them.',
          'Because most nodes stand low: at most ⌈n/2ᵏ⁺¹⌉ nodes rise to height k, each costing O(k), and Σ ⌈n/2ᵏ⁺¹⌉ · O(k) sums to O(n) — while every insert pays up to the full height ⌊log₂ n⌋, so n inserts bill O(n log n).',
          'Both are O(n log n) — the 7-against-8 census is measurement noise at n = 10.',
        ],
        answer: 3,
        explain:
          'The census that matters is vertical: half the nodes are leaves at height 0 and never enter the loop, a quarter stand at height 1, and each doubling of height halves the population — at most ⌈n/2ᵏ⁺¹⌉ nodes of height k, each costing O(k) swaps, and the sum Σ ⌈n/2ᵏ⁺¹⌉ · O(k) collapses to O(n) because Σ k/2ᵏ converges (option 3). Option 0 invents a hardware story: a comparison is a comparison, and the savings lie in how many are made. Option 1 reads the ten-list as the whole world — one swap of difference at n = 10 is precisely how an O(n)-against-O(n log n) gap begins, and the classes, not the counts, are the register’s answer. Option 2 has the order backwards: the leaves are never processed at all; their zero cost is a skipped pass, not a subsidy to later ones. Option 4 denies the arithmetic: the near-tie is the small end of a growing gap — the insert path pays the height at every arrival, the build pays each seat only its own small height.',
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
            q: 'The insert ledger, read aloud. The desk’s heap stands as the build left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and Kiran 91, the medical emergency booked for the 11:40, joins. Give the append’s index, each hop’s parent arithmetic, the two swapped pairs, and the landing array.',
            solution: [
              'Take the append first: the heap holds ten passengers, so Kiran takes the next free cell, index 11 — the complete shape is kept by construction, and n becomes 11.',
              'So, the first parent: ⌊11/2⌋ = 5, the seat Jayant 26 holds; the comparison 91 > 26 says swap, and Kiran rises to index 5 while Jayant falls to index 11 — the fresh leaf’s own berth.',
              'Now, the second parent: ⌊5/2⌋ = 2, the seat Bhaskar 87 holds; 91 > 87 says swap again, and Kiran rises to index 2 while Bhaskar falls to index 5.',
              'Check the stop: ⌊2/2⌋ = 1 holds the root Indrayani 96, and 91 < 96 — the parent holds, the walk ends, and Kiran settles at index 2 beside Gauri 74 at index 3.',
              'Hence the landing array: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26] — two swaps, one comparison per level, and the property intact at every seat touched.',
            ],
            answer:
              'Kiran appends at index 11, swaps over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2), and stops under Indrayani 96 — the heap of eleven reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
          },
          {
            q: 'The fall’s arithmetic. After Kiran’s insert, where do Jayant 26 and Bhaskar 87 sit, and why is the heap property still true at every seat the walk touched? Check the three seats explicitly.',
            solution: [
              'Take the landing array: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26] — Kiran 91 at index 2, Bhaskar 87 at index 5, Jayant 26 at index 11.',
              'So, check Kiran’s seat: index 2’s children sit at 2 · 2 = 4 and 2 · 2 + 1 = 5 — Divya 65 and Bhaskar 87 — and 91 holds over both.',
              'Now, check Bhaskar’s new seat: index 5’s children sit at 10 and 11 — Esha 8 and Jayant 26 — and 87 holds over both; no sibling comparison is ever needed, the parent test does all the work.',
              'Check the vertical chain above: Kiran 91 sits under Indrayani 96 at the root, 96 ≥ 91 — and the two edges the swaps rebuilt are lawful by construction, since each swap traded a larger child into a smaller parent’s seat.',
              'Hence the walk’s honesty: a sift-up touches only one root-to-leaf path — the seats 11, 5 and 2 — and every seat it left behind passes the parent test.',
            ],
            answer:
              'Jayant 26 falls to index 11, Bhaskar 87 to index 5, Kiran 91 rests at index 2 — and the touched seats all pass: 96 over 91; 91 over 65 and 87; 87 over 8 and 26.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The serve, traced for the register. With Kiran’s booking in place, the desk serves the root. Give the promotion, each hop’s chosen child, the two swapped pairs, the stop, and the landing heap — and say in one sentence why the landing is the pre-insert shape with Kiran at the root.',
            solution: [
              'Take the eleven-passenger heap [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]: the serve reads the root Indrayani 96 — the most urgent passenger, in one read — and the seat at index 1 empties.',
              'So, the promotion: the last leaf, Jayant 26 at index 11, moves into the root seat — one write — and n falls to 10 with the complete shape gap-free.',
              'Now, hop 1: the children at 2 · 1 = 2 and 2 · 1 + 1 = 3 are Kiran 91 and Gauri 74; the chosen child is Kiran 91, he outranks 26, and the pair swaps — Jayant falls to index 2, Kiran takes the root seat.',
              'Check hop 2: the children at 4 and 5 are Divya 65 and Bhaskar 87; the chosen child is Bhaskar 87, he outranks 26, and the pair swaps — Bhaskar rises to index 2, Jayant falls to index 5.',
              'Hence the stop and the landing: at index 5 the only child is Esha 8 at index 10 — the right-hand berth 11 no longer exists with n = 10 — and 26 > 8 ends the walk. The heap reads [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]: the pre-insert heap with Kiran at the root exactly where Indrayani stood, because the serve removed Indrayani and the two walks re-seated every passenger the insert had moved.',
            ],
            answer:
              'One read, one promotion (Jayant 11 → 1), two swaps — with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — and Jayant rests at index 5: [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], the pre-insert shape with Kiran at the root.',
            figures: [
              {
                caption:
                  'The extract walk for this solution: Indrayani 96 served from the root, Jayant 26 promoted from index 11 into the root seat, and the two sift-down hops drawn on the tree — Kiran 91 chosen over Gauri 74 at index 1, Bhaskar 87 over Divya 65 at index 2 — before the stop above Esha 8; the strip below reads the landing heap, the pre-insert shape with Kiran at the root.',
                svg: ds62ExtractSvg(),
              },
            ],
          },
          {
            q: 'The build, pass by pass. The morning list arrives scrambled — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Give the loop’s bounds, the sift at each pass with its swap count, and the landing heap; then say why the leaves are never visited.',
            solution: [
              'Take the bounds first: the internal nodes run 1…⌊10/2⌋ = 5, so the loop walks i = 5 down to 1 — and the leaf band ⌊10/2⌋ + 1 … 10 = 6…10 is skipped, because a leaf has no children and cannot violate the property.',
              'So, i = 5 — Esha 8: the only child, Jayant 26 at index 10, outranks the seat; one swap, Esha falls 5 → 10, and the array reads 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8.',
              'Now, i = 4 — Divya 65: the children Harsh 31 at 8 and Indrayani 96 at 9; the larger child wins, one swap, Divya falls 4 → 9. Then i = 3 — Chinmay 19: the children Farid 53 at 6 and Gauri 74 at 7; one swap, Chinmay falls 3 → 7.',
              'Check i = 2 — Bhaskar 87: the children Indrayani 96 at 4 and Jayant 26 at 5; the larger wins, one swap, Bhaskar falls 2 → 4 and stops over Harsh 31 and Divya 65. Then i = 1 — Anaya 42: the chosen children 96, 87 and 65 swap her down 1 → 2 → 4 → 9 — three swaps.',
              'Hence the census — 1 + 1 + 1 + 1 + 3 = 7 swaps — and the landing heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8], engine-verified as a max-heap.',
            ],
            answer:
              'i = ⌊10/2⌋ = 5 down to 1: Esha, Divya, Chinmay and Bhaskar at one swap each, Anaya at three — seven in all — landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; the leaves 6…10 are skipped: no children, no possible violation.',
          },
          {
            q: 'Two builds, one census. Build the same scrambled list the naive way — insert one by one, sifting up. Give each arrival’s sift-up cost, the total, and set it against the bottom-up seven; then say why the gap grows with n.',
            solution: [
              'Take the arrivals in order: Anaya 42 roots the empty heap (0 swaps); Bhaskar 87 beats Anaya and rises 2 → 1 (1); Chinmay 19 sits under Bhaskar at once (0); Divya 65 beats only Anaya, 4 → 2 (1); Esha 8 sits under Divya at once (0).',
              'So, the second half: Farid 53 beats Chinmay, 6 → 3 (1); Gauri 74 beats Farid, 7 → 3 (1); Harsh 31 sits under Divya at once (0); Indrayani 96 beats Anaya, then Divya, then Bhaskar — 9 → 4 → 2 → 1 (3); Jayant 26 beats Esha, 10 → 5 (1).',
              'Now, the census: 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 sift-up swaps — against the bottom-up build’s 7 on the same list.',
              'Check the shape of the two bills: every insert pays up to the height of the heap it meets — ⌊log₂ n⌋ hops at the worst — so n inserts bill O(n log n); the build pays each seat only its own height, and most seats stand low.',
              'Hence the growing gap: on ten passengers it is one swap; the classes — O(n log n) against O(n) — say it widens without bound, because the insert path’s per-arrival cost keeps rising while the build’s per-seat cost stays small.',
            ],
            answer:
              '0, 1, 0, 1, 0, 1, 1, 0, 3, 1 — eight sift-up swaps against the build’s seven; the naive path pays the height at every arrival (O(n log n)), the build pays each seat only its own height (O(n)).',
            figures: [
              {
                caption:
                  'The two builds of the same morning for this solution: on the left, the naive one-by-one insert path with each arrival’s sift-up cost — 0, 1, 0, 1, 0, 1, 1, 0, 3 and 1, eight swaps in all; on the right, the bottom-up build’s five passes — 1, 1, 1, 1 and 3, seven swaps — with the height census showing why the loop stays linear: half the tree is leaves and never enters it.',
                svg: ds62NaiveVsBottomSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The height-census audit. For the ten-node heap — counted by seat, not by passenger — give the nodes at each height, check each count against its ceiling ⌈n/2ᵏ⁺¹⌉, compute the build’s swap budget, and compare it with what the walk actually spent.',
            solution: [
              'Take the complete tree of ten seats by index: the leaves sit at 6…10 — five nodes at height 0; indices 3, 4 and 5 each rule only leaves — three nodes at height 1; index 2 rules the height-1 pair at 4 and 5 — one node at height 2; the root rules all — height 3.',
              'So, the ceilings: ⌈10/2⌉ = 5 at height 0, exact; ⌈10/4⌉ = 3 at height 1, exact; ⌈10/8⌉ = 2 at height 2, one seat spare; ⌈10/16⌉ = 1 at height 3, exact — and 5 + 3 + 1 + 1 = 10 accounts for every seat.',
              'Now, the budget: the loop sifts only the internal seats — the three height-1 seats at one swap each, the height-2 seat at two, the root at three: 3 · 1 + 1 · 2 + 1 · 3 = 8 swaps at the worst.',
              'Check the spend: the build bought the heap for 7 — Bhaskar’s pass at the height-2 seat stopped one swap short, both of his children sitting under him — and the naive insert path spent all 8 on the same passengers.',
              'Hence the honest bound: Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n) — the budget averages a constant per node, because each doubling of height halves the population that can pay it; the ten-list’s 8-against-7 is the small end of that arithmetic.',
            ],
            answer:
              'Heights 5 · 3 · 1 · 1 against ceilings 5 · 3 · 2 · 1; the budget 3·1 + 1·2 + 1·3 = 8 swaps; the build spent 7 and the naive path 8 — the general bill Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n).',
          },
          {
            q: 'The day’s round trip. Kiran 91 inserts — two swaps — and then the desk serves the root — one read, one promotion, two swaps. Give the total bill, show the landing heap, and explain why it is the pre-insert shape with Kiran at the root where Indrayani stood.',
            solution: [
              'Take the round trip’s first leg: the append at index 11, then two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — landing [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26].',
              'So, the second leg: the serve reads Indrayani 96, promotes Jayant 26 from index 11 to the root, and sifts him down — with the chosen child Kiran 91 (1 → 2), then with the chosen child Bhaskar 87 (2 → 5) — before the stop above Esha 8 at index 10.',
              'Now, read the landing: [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — index for index the pre-insert heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8], with Kiran 91 at the root where Indrayani 96 stood.',
              'Check why: the multiset is preserved — the serve removed Indrayani alone — and the extract’s two swaps re-seated exactly the passengers the insert’s two swaps had moved: Kiran from 2 to the root, Bhaskar from 5 back to 2, Jayant from 11 back to 5.',
              'Hence the bill: one append write, 2 sift-up swaps, one read, one promotion write, 2 sift-down swaps — four swaps in all, O(log n) per leg — and the structure ends where the morning began, minus the passenger served, plus the passenger booked.',
            ],
            answer:
              'Four swaps in all — two up, two down — plus one read and two single writes; the landing heap is the pre-insert shape with Kiran 91 at the root where Indrayani 96 stood: [91, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
          },
        ],
      },
    ],
  },
]
