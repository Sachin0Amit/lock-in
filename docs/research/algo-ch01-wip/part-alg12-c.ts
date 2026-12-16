import type { Block } from '../../../src/data/library/types'

export function alg12CounterexampleMapSvg(): string {
  const node = (x: number, y: number, name: string, badge: number, depot: boolean): string => {
    const fill = depot ? '#7c3aed' : '#1e293b'
    const badgeCy = y === 98 ? 64 : 248
    return `<circle cx="${x}" cy="${y}" r="13" fill="${fill}"/>
<text x="${x}" y="${y + 4}" font-size="12.5" font-weight="600" text-anchor="middle" fill="#ffffff">${name}</text>
<circle cx="${x}" cy="${badgeCy}" r="11" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
<text x="${x}" y="${badgeCy + 4}" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">${badge}</text>`
  }
  const R = 13
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const d = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / d
    const uy = (y2 - y1) / d
    return `<line x1="${x1 + ux * R}" y1="${y1 + uy * R}" x2="${x2 - ux * R}" y2="${y2 - uy * R}" stroke="${color}" stroke-width="2"/>`
  }
  const hop = (x: number, y: number, label: string, color: string): string =>
    `<text x="${x}" y="${y}" font-size="12" font-weight="600" text-anchor="middle" fill="${color}">${label}</text>`
  const green = '#059669'
  const amber = '#d97706'
  const leftEdges =
    edge(30, 98, 134, 98, green) +
    edge(134, 98, 238, 98, green) +
    edge(238, 98, 290, 218, green) +
    edge(290, 218, 186, 218, green) +
    edge(186, 218, 82, 218, green) +
    edge(82, 218, 30, 98, green)
  const leftHops =
    hop(82, 88, '8', green) + hop(186, 88, '8', green) + hop(274, 148, '7', green) + hop(238, 234, '8', green) + hop(134, 234, '8', green) + hop(40, 158, '7', green)
  const rightEdges =
    edge(390, 98, 442, 218, amber) +
    edge(442, 218, 494, 98, amber) +
    edge(494, 98, 546, 218, amber) +
    edge(546, 218, 598, 98, amber) +
    edge(598, 98, 650, 218, amber) +
    edge(650, 218, 390, 98, amber)
  const rightHops =
    hop(398, 146, '7', amber) + hop(484, 152, '7', amber) + hop(528, 124, '7', amber) + hop(578, 168, '7', amber) + hop(632, 146, '7', amber) + hop(598, 204, '23', amber)
  const leftNodes =
    node(30, 98, 'T1', 1, true) + node(134, 98, 'T2', 2, false) + node(238, 98, 'T3', 3, false) + node(82, 218, 'B1', 6, false) + node(186, 218, 'B2', 5, false) + node(290, 218, 'B3', 4, false)
  const rightNodes =
    node(390, 98, 'T1', 1, true) + node(442, 218, 'B1', 2, false) + node(494, 98, 'T2', 3, false) + node(546, 218, 'B2', 4, false) + node(598, 98, 'T3', 5, false) + node(650, 218, 'B3', 6, false)
  return `<svg viewBox="0 0 700 326" role="img" aria-label="Two grid-city courier maps side by side: the optimal 46-block tour T1 T2 T3 B3 B2 B1 T1 in green, and the 58-block nearest-neighbour tour T1 B1 T2 B2 T3 B3 T1 in orange, whose five 7-block diagonals strand the van at B3 and force a 23-block return edge">
  <text x="350" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The grid-city courier map — both tours priced in Manhattan blocks</text>
  <text x="160" y="42" font-size="13" font-weight="600" text-anchor="middle" fill="#059669">Optimal tour — 46 blocks</text>
  <text x="520" y="42" font-size="13" font-weight="600" text-anchor="middle" fill="#d97706">Nearest neighbour — 58 blocks</text>
  <line x1="360" y1="56" x2="360" y2="262" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
  ${leftEdges}
  ${leftHops}
  ${leftNodes}
  ${rightEdges}
  ${rightHops}
  ${rightNodes}
  <text x="160" y="282" font-size="12" text-anchor="middle" fill="#334155">T1 → T2 → T3 → B3 → B2 → B1 → T1</text>
  <text x="520" y="282" font-size="12" text-anchor="middle" fill="#334155">T1 → B1 → T2 → B2 → T3 → B3 → T1</text>
  <text x="350" y="308" font-size="12" text-anchor="middle" fill="#64748b">the zigzag’s five 7-block diagonals strand the van at B3 — the return to the depot costs 23 blocks</text>
</svg>`
}

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'The Counterexample Craft — the Grid-City Map',
  },
  {
    kind: 'para',
    text: 'Proofs build correctness up; counterexamples knock pretenders down, and knocking is often faster. A counterexample is a single input instance on which the algorithm in question gives a demonstrably wrong answer, and it is the best tool there is for proving an algorithm incorrect — no rational person defends a method after one has been exhibited. The craft pairs two properties. Verifiability: you must be able to compute what the pretender returns on your instance and display a better answer, so the failure is checkable rather than asserted. Simplicity: every detail that does not force the failure should be stripped away, because the witness has to sit in the reader’s head at a single glance.',
  },
  {
    kind: 'para',
    text: 'Hunting counterexamples is a skill with named moves, and the moves are worth rehearsing before you need them under examination pressure:',
  },
  {
    kind: 'list',
    items: [
      'Think small — pretender algorithms usually fail on tiny instances; six stops will break the tour rule below.',
      'Think exhaustively — for the first non-trivial size, enumerate the possible instance shapes by hand.',
      'Hunt for the weakness — an ‘always take the biggest’ rule dies where the big things collide.',
      'Go for a tie — equal sizes leave the rule nothing to base its decision on.',
      'Seek extremes — huge beside tiny, near beside far, exposes rules that quietly lean on averages.',
    ],
  },
  {
    kind: 'para',
    text: 'Here is the pretender. A courier van leaves its depot, must visit five stops around a grid city and return home; the city charges Manhattan road distance — the blocks travelled east or west plus the blocks travelled north or south, which is what a vehicle can actually drive. The proposed rule sounds thrifty: always drive to the nearest unvisited stop. Our own map pins the depot T1 at (0, 0); the top row holds T2 at (8, 0) and T3 at (16, 0); the bottom row holds B1 at (4, 3), B2 at (12, 3) and B3 at (20, 3). Six stops in all — small enough to hold in the head, which is exactly the point.',
  },
  {
    kind: 'figure',
    caption: 'The grid-city courier map: the optimal 46-block tour T1 → T2 → T3 → B3 → B2 → B1 → T1 against the nearest-neighbour 58-block tour T1 → B1 → T2 → B2 → T3 → B3 → T1. The five 7-block diagonals strand the van at B3, forcing the 23-block return.',
    svg: alg12CounterexampleMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The counterexample drawn and priced',
    steps: [
      'Take the rule at its word and drive: from the depot T1(0, 0) the nearest unvisited stop is B1(4, 3), at $|0 - 4| + |0 - 3| = 7$ blocks — genuinely nearer than T2 at 8.',
      'So, from B1 the nearest unvisited stop is T2 at 7 blocks; from T2 it is B2 at 7; from B2 it is T3 at 7; from T3 it is B3 at 7.',
      'Now, every stop is visited and the van sits at B3(20, 3) with only the depot left: $|20 - 0| + |3 - 0| = 23$ blocks home.',
      'Check the pretender’s total: five diagonals of 7 blocks plus the return, $5 \\times 7 + 23 = 35 + 23 = 58$ blocks for T1 → B1 → T2 → B2 → T3 → B3 → T1.',
      'So, price the engine’s tour: the brute force walked all 120 orderings of the five stops — $5! = 120$ from the fixed depot — and the cheapest is T1 → T2 → T3 → B3 → B2 → B1 → T1 at $8 + 8 + 7 + 8 + 8 + 7 = 46$ blocks.',
      'Hence the rule overpays by $58 - 46 = 12$ blocks on a six-stop map: the counterexample is decisive, verifiable by Manhattan addition, and small enough to carry in your head.',
    ],
    answer: 'Nearest neighbour 58 blocks versus optimal 46 — the 23-block return is the decisive witness.',
  },
  {
    kind: 'para',
    text: 'Why does the plausible rule fail here, exactly? Hop by hop, the zigzag feels thrifty: every diagonal costs 7 blocks, a bargain next to any 8-block run along a row. But five bargains in a row leave the van at the far corner B3, and the city charges 23 blocks to come home — more than three diagonals’ worth of thrift. The optimal tour spends only two diagonals, at the two ends where the rows must be exchanged, and runs the cheap 8-block horizontal edges in between: sweep the top row, drop down once, sweep the bottom row home. Local thrift assembled a global disaster, and no amount of per-hop prudence repairs it after the fact. That is the signature of a greedy pretender, and it is why chapter 8 proves its honest greedy cousins with exchange arguments instead of trusting them.',
  },
  {
    kind: 'para',
    text: 'The map also previews the modelling seat. Six stops from a fixed depot give $5! = 120$ orderings, and the engine walked every one of them to certify the 46-block optimum — but the count of orderings grows violently with the number of stops, and at fifty stops no brute force will save you. Lesson 1.4 prices such answer spaces before any algorithm is chosen, and names this one the travelling-salesman problem; its full census belongs to later books. The counterexample lesson survives the scale-up untouched: whatever algorithm you eventually trust on such a map, you will want either a proof like this seat’s or a decisive witness like the 23-block return.',
  },
  {
    kind: 'heading',
    text: 'The Four Tools, and Where the Book Takes Them',
  },
  {
    kind: 'para',
    text: 'This seat earned four tools, each on our own pinned data. Induction: the staircase sum closed by basis plus step, $1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$. The invariant: insertion sort’s front run stayed sorted through every pass over [47, 33, 91, 28, 55, 12] and was cashed out at $j = n + 1$ into a fully sorted array, for an honest census of 12 comparisons and 10 shifts. Contradiction: Euclid’s product-plus-one demolished the complete-list assumption, with the 30,031 = 59 × 509 audit policing the wording. The counterexample: the grid-city map broke the nearest-stop rule by 12 blocks, 58 against 46.',
  },
  {
    kind: 'para',
    text: 'Every later chapter assumes you can wield all four. Chapter 2 grows counted steps into asymptotics — the 12-and-10 census becomes a whole pricing theory. Chapter 3’s divide-and-conquer algorithms are the decomposition rules of this lesson running in earnest, with the basis cases doing the stopping. Chapter 4 returns to this very walk with the full sorting census. Chapter 8 proves greedy algorithms correct with exchange arguments — the nearest-neighbour failure you just priced is exactly why that chapter refuses to trust thrift without proof. The Data Structures book proves its structure theorems with these same four tools, and the Theory of Computation book will turn contradiction loose on the limits of computation itself.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The examination lens, one last time',
    text: 'The repeat marks of this seat, each with a direct answer pattern. The loop-invariant discipline — initialization, maintenance, termination — asked by name, with the three answers rehearsed above. Euclid’s contradiction, with the careful ‘prime factor outside the list’ wording. And counterexample questions of the form ‘exhibit an instance that breaks this algorithm’, where a six-stop map and a one-line cost comparison is a full-mark answer. The trace-table line of seat 1.5 feeds this seat’s audits, and the decomposition vocabulary of seat 1.3 names what the three-step discipline does to a loop.',
  },
  {
    kind: 'para',
    text: 'Keep the receipts. When you meet a new algorithm, ask the four questions this lesson has taught you to ask. What exactly is claimed, over which inputs? What sentence is true at the top of every iteration? What would the opposite of correctness assume, and where does that assumption crack? And what is the smallest instance on which the plausible version fails? An algorithm you can defend with those four answers is an algorithm you own — and an algorithm you own is one you can safely hand to a machine.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the three-step discipline for proving a loop invariant, what exactly does the MAINTENANCE property establish?',
        options: [
          'That the invariant holds before the very first iteration of the loop',
          'That if the invariant holds before an iteration, it still holds before the next iteration',
          'That the loop terminates after finitely many iterations with a useful property',
          'That the problem decomposes into smaller subproblems of the same kind',
          'That a trace table records the variable values of one run correctly',
        ],
        answer: 1,
        explain:
          'Maintenance is the second property: assuming the invariant at the top of an iteration, the body’s work — for insertion sort, sliding the larger run elements right and dropping the key into the gap — leaves the enlarged run sorted, so the invariant holds again once $j$ is incremented. Option 0 names initialization, the first property, whose whole job is the trivial one-element case before the first pass. Option 2 names termination, the third property, which combines the invariant with the loop’s stopping condition $j = n + 1$. Option 3 describes decomposition, the computational-thinking move of seat 1.3, not a part of the proof discipline. Option 4 describes the audit tool of seat 1.5, which checks one run of one instance — evidence, never proof.',
      },
      {
        q: 'The witness array [47, 33, 91, 28, 55, 12] is being walked key by key. What does the array read immediately after the key 28 is inserted?',
        options: [
          '[28, 33, 47, 91, 55, 12]',
          '[28, 33, 47, 55, 91, 12]',
          '[33, 28, 47, 91, 55, 12]',
          '[12, 28, 33, 47, 55, 91]',
          '[28, 33, 91, 47, 55, 12]',
        ],
        answer: 0,
        explain:
          'Before the pass the run is [33, 47, 91] and the key 28 loses every comparison: 91, 47 and 33 each shift one slot right, the index falls off the run’s left edge, and 28 lands at the front, giving [28, 33, 47, 91, 55, 12]. Option 1 is the state one pass later, after the key 55 is inserted between 47 and 91. Option 2 merely swaps 33 and 28 without shifting the whole run — a state the algorithm never produces, since the sorted run must move as a block when every element is larger than the key. Option 3 is the final sorted array, three passes later. Option 4 moves 91 without moving 47, which shifting one slot at a time cannot do.',
      },
      {
        q: 'The engine’s honest census of the complete insertion-sort walk on [47, 33, 91, 28, 55, 12] reads:',
        options: [
          '6 comparisons and 5 shifts',
          '10 comparisons and 12 shifts',
          '12 comparisons and 10 shifts',
          '15 comparisons and 15 shifts',
          '12 comparisons and 12 shifts',
        ],
        answer: 2,
        explain:
          'Count by the while loop’s bookkeeping: its ten executed iterations cost ten comparisons and ten shifts together — one of each per iteration — and the two insertions that stopped in the interior of the run (the keys 91 and 55) each ended on one extra failing comparison, for 12 comparisons against 10 shifts. Option 0 guesses roughly one comparison and one shift per key. Option 1 swaps the true totals. Option 3 charges every key the full depth of its run — the worst case for an array of this size, which this particular witness does not exercise, since the keys 33 and 91 stop early. Option 4 forgets that a failing comparison stops the while loop without shifting anything, so the two interior stops add comparisons but no shifts.',
      },
      {
        q: 'For the six primes 2, 3, 5, 7, 11 and 13, N is their product and N + 1 = 30,031. What is the honest conclusion the engine’s audit forces?',
        options: [
          'N + 1 must itself be prime, since no listed prime divides it',
          'Every listed prime divides N + 1 exactly once',
          'N + 1 leaves remainder 0 against each listed prime',
          'Euclid’s argument fails on this list, because N + 1 turns out to be composite',
          'N + 1 is composite — 30,031 = 59 × 509 — so the conclusion is that a prime factor lies outside the list',
        ],
        answer: 4,
        explain:
          'The audit shows 30,031 leaves remainder 1 against all six listed primes, so none of them divides it; yet 30,031 = 59 × 509 is composite, and both 59 and 509 are primes missing from the list — which is all Euclid’s engine ever needs. Option 0 is the classic overreach this lesson exists to police: ‘no listed prime divides N + 1’ does not mean ‘no prime divides N + 1’. Option 1 contradicts the remainder-1 audit outright. Option 2 confuses $N + 1$ with N — it is N = 30,030 that every listed prime divides. Option 3 misreads the lesson: the argument does not fail, only the careless wording does — the list still cannot have been complete, since a prime factor lies outside it.',
      },
      {
        q: 'On the grid-city courier map, what does the always-drive-to-the-nearest-unvisited-stop rule actually produce?',
        options: [
          'The zigzag T1 → B1 → T2 → B2 → T3 → B3 → T1, costing 58 blocks — 12 more than the optimal 46',
          'The optimal 46-block tour, because every hop it takes is the cheapest available',
          'A tour costing more than 58 blocks, because the rule also fails to visit B3',
          'A tour costing exactly 23 blocks, the price of the return hop',
          'No tour at all — the van oscillates between T1 and B1 for ever',
        ],
        answer: 0,
        explain:
          'From the depot the nearest stop is B1 at 7 blocks, and every later choice is another 7-block diagonal, until the van is stranded at B3 and pays 23 blocks to return: $5 \\times 7 + 23 = 58$, against the engine’s 46-block optimum — an overpayment of 12 blocks. Option 1 is the pretender’s seduction: every hop is locally cheapest, yet the whole is 12 blocks worse — local thrift, global disaster. Option 2 invents a further failure; the rule does visit every stop, since it always moves to an unvisited one. Option 3 mistakes the single return hop for the tour total. Option 4 invents non-termination; the rule never revisits a stop on this map and does halt.',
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
            q: 'Walk a single key. The array [28, 33, 47, 91, 55, 12] holds the sorted run [28, 33, 47, 91] with the key 55 next in line. Insert 55 by hand: count the comparisons and the shifts, say how the while loop stopped, and give the array after the pass.',
            solution: [
              'Take the key 55 and set the index to the run’s right end: the first test is 91 > 55 — true — so 91 shifts one slot right, and the index steps left.',
              'So, the second test is 47 > 55 — false — and the while loop stops in the interior of the run on a failing comparison, with no shift for this test.',
              'Now, the key drops into the gap the single shift opened: the array reads [28, 33, 47, 55, 91, 12].',
              'Check the invariant’s wording: the front run now holds the original first five elements — 28, 33, 47, 55, 91 — in sorted order, and the key 12 waits untouched.',
              'Hence this single pass cost 2 comparisons and 1 shift, and the invariant is preserved for the next key.',
            ],
            answer: '2 comparisons · 1 shift — the array becomes [28, 33, 47, 55, 91, 12]',
          },
          {
            q: 'Climb the ladder. Prove by induction that $1 + 2 + \\cdots + k = k(k + 1)/2$ for every positive integer k, then evaluate the sum at $k = 8$ and say why the same closed form is the receipt for a worst-case insertion walk.',
            solution: [
              'Take the basis $k = 1$: the sum is 1 and the closed form gives $1 \\times 2 / 2 = 1$ — the first rung holds.',
              'So, assume the inductive hypothesis for some $k \\geq 1$: $1 + 2 + \\cdots + k = k(k + 1)/2$.',
              'Now, add the next integer: $k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2$ — the same shape at $k + 1$, so the step lifts every rung to the next.',
              'Check the destination: at $k = 8$ the sum is $1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$.',
              'Hence basis plus step prove the formula for every $k$; a worst-case insertion walk climbs exactly this staircase, because each new key may have to compare its way down its entire sorted run before landing.',
            ],
            answer: '$1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run the 30,031 audit yourself. For the six primes 2, 3, 5, 7, 11 and 13, compute N, verify the remainder behaviour of N + 1 against every listed prime, factor N + 1, and state the honest conclusion in the exact wording this lesson demands.',
            solution: [
              'Take the product stepwise: 2 × 3 = 6, then 6 × 5 = 30, then 30 × 7 = 210, then 210 × 11 = 2,310, then 2,310 × 13 = 30,030 — so N = 30,030 and $N + 1 = 30{,}031$.',
              'So, test the first listed prime: 30,031 = 2 × 15,015 + 1, so the remainder is 1, not 0.',
              'Now, the same subtract-one argument runs against all six: 30,031 = 3 × 10,010 + 1 = 5 × 6,006 + 1 = 7 × 4,290 + 1 = 11 × 2,730 + 1 = 13 × 2,310 + 1 — every remainder is 1.',
              'Check the factorisation the engine pinned: 30,031 = 59 × 509, a composite, with both 59 and 509 absent from the list.',
              'Hence no listed prime divides $N + 1$, and $N + 1$ is not itself prime either — the honest conclusion is that $N + 1$ has a prime factor outside the list, never the careless claim that $N + 1$ is prime.',
            ],
            answer: 'N = 30,030; N + 1 = 30,031 = 59 × 509; every remainder is 1 — a prime factor outside the list',
          },
          {
            q: 'Price the pretender. On the grid-city map — depot T1(0, 0), top row T2(8, 0) and T3(16, 0), bottom row B1(4, 3), B2(12, 3) and B3(20, 3), Manhattan distances — compute the nearest-neighbour tour hop by hop and its total, then compare it with the engine’s optimal tour.',
            solution: [
              'Take the depot T1(0, 0): the distances to the unvisited stops are 7 to B1, 8 to T2, 15 to B2, 16 to T3 and 23 to B3 — the nearest is B1 at 7 blocks.',
              'So, from B1(4, 3): T2 is 7 away, B2 is 8, T3 is 15 and B3 is 16 — the nearest is T2 at 7; from T2 the nearest is B2 at 7; from B2 it is T3 at 7; from T3 it is B3 at 7.',
              'Now, every stop is visited and the van sits at B3(20, 3): the return to T1(0, 0) costs $|20 - 0| + |3 - 0| = 23$ blocks.',
              'Check the total: 7 + 7 + 7 + 7 + 7 + 23 = 35 + 23 = 58 blocks for T1 → B1 → T2 → B2 → T3 → B3 → T1.',
              'Hence the pretender costs 58 blocks while the engine’s optimal T1 → T2 → T3 → B3 → B2 → B1 → T1 costs $8 + 8 + 7 + 8 + 8 + 7 = 46$ — the rule overpays by 12.',
            ],
            answer: 'Nearest neighbour: 58 blocks, versus the optimal 46 — 12 blocks wasted',
            figures: [
              {
                caption: 'The grid-city map with both tours priced: the optimal 46-block sweep in green, the nearest-neighbour 58-block zigzag in orange with its five 7-block diagonals and the 23-block return.',
                svg: alg12CounterexampleMapSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Assemble the discipline. State the loop invariant of insertion sort precisely, then prove all three properties on an array of n keys — and say exactly what $j$ equals when the for loop ends, and why that finishes the correctness argument.',
            solution: [
              'Take the invariant: at the start of each iteration of the for loop, the subarray A[1 .. j−1] consists of the elements originally in A[1 .. j−1], but in sorted order.',
              'So, initialization: before the first pass $j = 2$, and A[1 .. 1] is a one-element subarray — trivially sorted, and trivially the original element — so the invariant holds.',
              'Now, maintenance: assume the invariant at the top of a pass; the while loop shifts every run element larger than the key one slot right, and line 8 drops the key into the gap, so A[1 .. j] is the original first $j$ elements in sorted order — and incrementing $j$ restores the invariant’s wording.',
              'Check termination: the for header runs $j = 2$ to A.length, so the loop ends with $j = n + 1$ — for the six-key witness, $j = 7$.',
              'Hence, substituting $n + 1$ for $j$: A[1 .. n] is the entire original array in sorted order — the invariant plus the termination condition is the correctness proof, QED.',
            ],
            answer: 'j = n + 1 at the end — the invariant then reads: the entire array is sorted',
          },
          {
            q: 'Craft the witness. A colleague proposes the rule ‘on any courier map, always drive to the nearest unvisited stop — it must be optimal, since every hop is the cheapest available.’ Break the claim on the grid-city map: name both tours with their costs, expose the structural reason the rule fails, and check the two properties a good counterexample must have.',
            solution: [
              'Take the pinned map: depot T1(0, 0), top row T2(8, 0) and T3(16, 0), bottom row B1(4, 3), B2(12, 3) and B3(20, 3), every hop priced in Manhattan blocks.',
              'So, run the rule: it yields the zigzag T1 → B1 → T2 → B2 → T3 → B3 → T1 at $5 \\times 7 + 23 = 58$ blocks, while the engine’s brute force over all 120 orderings certifies T1 → T2 → T3 → B3 → B2 → B1 → T1 at 46 blocks.',
              'Now, expose the structure: the five 7-block diagonals feel thrifty hop by hop, but they consume the whole city and strand the van at B3 — and the forced return costs 23 blocks, more than three diagonals’ worth — a 12-block overpayment assembled entirely from bargains.',
              'Check the two properties: verifiability — both totals are Manhattan additions any reader can confirm; simplicity — six stops, one grid, one decisive 23-block edge, all visible at a single glance on the map.',
              'Hence the pretender is broken by a small, decisive, drawable witness — the exact craft this lesson recommends, and the reason chapter 8 proves its greedy rules instead of trusting them.',
            ],
            answer: '58 versus 46 — the 23-block return is the decisive witness, and the rule is not optimal',
            figures: [
              {
                caption: 'The decisive witness drawn: the optimal 46-block tour against the nearest-neighbour 58-block zigzag, with the 23-block return edge exposed.',
                svg: alg12CounterexampleMapSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
