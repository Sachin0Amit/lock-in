import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.4 'Selection: the Median in    */
/*  Linear Time' — part A: the opening, the order statistics named,     */
/*  the min/max pairwise tournament and its census, the second          */
/*  smallest and the winner's path. Lesson id alg-selection-median-     */
/*  linear. Body figure: alg44MinMaxTournamentSvg (8-key bracket).      */
/*  Palette DLD slate, ABSOLUTE COORDINATES, no <g transform>.          */
/* ------------------------------------------------------------------ */

/* Body figure — the pairwise tournament on our 8-key register: four
   round-1 pairings, the winners racing up for the maximum, the losers
   dropping into the min lane, the census 4 + 4 + 2 = 10 boxed. */
function alg44MinMaxTournamentSvg(): string {
  const disc = (cx: number, cy: number, v: string, stroke: string, r: number, sw: number, fill: string): string =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
    `<text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${v}</text>`
  let art = ''
  const w1 = [28, 47, 91, 7]
  const l1 = [12, 33, 55, 3]
  const cx1 = [110, 250, 390, 530]
  for (let i = 0; i < 4; i++) {
    art += disc(cx1[i], 78, String(w1[i]), '#2563eb', 17, 1.6, '#ffffff')
    art += disc(cx1[i], 216, String(l1[i]), '#dc2626', 17, 1.6, '#ffffff')
    art += `<rect x="${cx1[i] - 44}" y="123" width="88" height="26" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>`
    const pairs = ['12 · 28', '33 · 47', '55 · 91', '7 · 3']
    art += `<text x="${cx1[i]}" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${pairs[i]}</text>`
    art += `<line x1="${cx1[i]}" y1="123" x2="${cx1[i]}" y2="97" stroke="#059669" stroke-width="1.6"/>`
    art += `<line x1="${cx1[i]}" y1="149" x2="${cx1[i]}" y2="197" stroke="#dc2626" stroke-width="1.6"/>`
  }
  art += `<line x1="127" y1="78" x2="633" y2="60" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="267" y1="78" x2="633" y2="60" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="407" y1="78" x2="633" y2="96" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="547" y1="78" x2="633" y2="96" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="667" y1="60" x2="757" y2="74" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="667" y1="96" x2="757" y2="82" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="127" y1="216" x2="633" y2="202" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="267" y1="216" x2="633" y2="202" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="407" y1="216" x2="633" y2="238" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="547" y1="216" x2="633" y2="238" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="667" y1="202" x2="757" y2="216" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="667" y1="238" x2="757" y2="224" stroke="#94a3b8" stroke-width="1.2"/>`
  art += disc(650, 60, '47', '#334155', 17, 1.6, '#e2e8f0')
  art += disc(650, 96, '91', '#334155', 17, 1.6, '#e2e8f0')
  art += disc(780, 78, '91', '#2563eb', 21, 2.5, '#e2e8f0')
  art += `<text x="780" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">MAX = 91</text>`
  art += disc(650, 202, '12', '#334155', 17, 1.6, '#e2e8f0')
  art += disc(650, 238, '3', '#334155', 17, 1.6, '#e2e8f0')
  art += disc(780, 220, '3', '#dc2626', 21, 2.5, '#e2e8f0')
  art += `<text x="780" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">MIN = 3</text>`
  art += `<line x1="60" y1="172" x2="660" y2="172" stroke="#94a3b8" stroke-width="1" stroke-dasharray="6 4"/>`
  art += `<text x="480" y="166" text-anchor="middle" font-size="10.5" fill="#64748b">ROUND 1 — four pairings, four comparisons, four winners up and four losers down</text>`
  art += `<rect x="690" y="286" width="250" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  art += `<text x="815" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">THE CENSUS</text>`
  art += `<text x="815" y="326" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">4 + 4 + 2 = 10 comparisons</text>`
  art += `<text x="815" y="346" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">⌈3n/2⌉ − 2 with n = 8 → 10</text>`
  art += `<text x="815" y="364" text-anchor="middle" font-size="10.5" fill="#334155">each key loses once, wins once, or both</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The pairwise tournament on the eight-key register 12, 28, 33, 47, 55, 91, 7, 3: round one pairs 12 with 28, 33 with 47, 55 with 91, and 7 with 3; the winners 28, 47, 91 and 7 race upward through round two to the final, where 91 is the maximum; the losers 12, 33, 55 and 3 drop into the lower lane and race down to the minimum 3. The census box totals 4 plus 4 plus 2 equals 10 comparisons, matching the ceiling of 3n over 2 minus 2 at n equals 8." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE PAIRWISE TOURNAMENT — 8 KEYS, TWO LANES, ONE CENSUS</text>
  <text x="90" y="50" font-size="12" font-weight="700" fill="#2563eb">WINNERS LANE — the race for the MAX</text>
  <text x="600" y="52" font-size="10.5" fill="#64748b">round 2 →</text>
  <text x="90" y="192" font-size="12" font-weight="700" fill="#dc2626">LOSERS LANE — the race for the MIN</text>
  ${art}
  <text x="480" y="408" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">odd n carries the lone survivor into BOTH lanes — the census ⌈3n/2⌉ − 2 holds for every n</text>
</svg>`
}

export const blocks44a: Block[] = [
  {
    kind: 'heading',
    text: 'One statistic, not the whole order: the selection problem',
  },
  {
    kind: 'para',
    text: 'Four seats have walked chapter 4 together, and this one closes the walk. Seat 4.1 built the bound — the decision-tree floor $\\lceil \\lg n! \\rceil$ that every comparison sort must pay. Seat 4.2 priced the great sorts honestly, merge and quick and heap, each with its real bill in the worst case and the expected case. Seat 4.3 escaped the comparison model entirely, letting digits and buckets do work that comparisons cannot. Now seat 4.4 asks the question a greedy client would ask: if I want ONE element — the minimum, the maximum, the median — why should I pay for the whole order? Sorting to find a single statistic pays the full census, $n \\lg n$; selection, done right, pays linear. This seat builds the machines that make that true, and then closes the chapter\'s account.',
  },
  {
    kind: 'para',
    text: 'The vocabulary first. An order statistic is the k-th smallest element of a register: $k = 1$ is the minimum, $k = n$ is the maximum, and the middle values are the medians. When n is even there is no single middle element, so the register owns two: the lower median at position $n/2$ and the upper median at position $n/2 + 1$; their average is the true median, which may not even be an element of the register. The selection problem asks for the k-th smallest WITHOUT producing the full sorted order — return one element, leave the rest where they lie. It sounds like a rounding error of sorting, a cheaper cousin; the punchline of this seat is that it is a genuinely different problem with a genuinely different price, and the price is better in a way that no sort can match.',
  },
  {
    kind: 'para',
    text: 'The lazy route is sort-then-index: pay the full census $\\lceil \\lg n! \\rceil$ comparisons — asymptotically $n \\lg n$ — and then read off position k. That bill buys the ENTIRE order, all n statistics at once, when the client asked for one. The gap between the two prices is the subject of this seat. For the extremes the gap is dramatic and fully elementary: the minimum alone can be certified with n - 1 \\text{ comparisons}, and the minimum and maximum TOGETHER can be certified with \\lceil 3n/2 \\rceil - 2, a census we will walk pairing by pairing on our own register. For the median the gap resisted the field for a decade before a five-key trick closed it with a deterministic linear-time guarantee. Both stories belong to the same discipline: pay only for the information the answer requires, and prove that no cheaper information suffices.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'order statistic', def: 'The k-th smallest element of a register, for the rank k = 1 through k = n. The first is the minimum, the last is the maximum, and the middle ranks give the medians; the sorted register lists all n of them at once.' },
      { term: 'selection', def: 'The problem of returning the k-th smallest element without sorting the register. Selection pays for one rank, not for the whole order; this seat prices it in expectations and then in guarantees.' },
      { term: 'lower and upper median', def: 'For even n, the elements at sorted positions n/2 and n/2 + 1. Their average is the true median, a number that need not appear in the register at all.' },
      { term: 'pairwise tournament', def: 'The min/max method that first pairs the keys, then races the winners for the maximum and the losers for the minimum. Its census is exactly ⌈3n/2⌉ − 2 comparisons.' },
      { term: "the winner's path", def: 'The list of keys the tournament champion beat, one per round. The second smallest must live on that path, because it lost to nobody except the champion.' },
      { term: 'census', def: 'This chapter\'s pinned, engine-verified comparison count for a named task on a named register. A census is not an estimate; it is a bill that the walk must reproduce exactly.' },
      { term: 'adversary argument', def: 'The lower-bound technique that answers each comparison to keep as much uncertainty alive as possible. It certifies that the min/max census cannot be beaten, comparison for comparison.' },
      { term: 'median-of-medians', def: 'The deterministic selection engine: split into groups of five, take each group\'s median, recurse on the medians to pick a pivot, and discard a guaranteed 3n/10 of the keys around that pivot.' },
    ],
  },
  {
    kind: 'equation',
    latex: '\\lceil \\lg n! \\rceil \\;\\text{(the whole order)} \\quad \\text{versus} \\quad \\Theta(n) \\;\\text{(one statistic)}',
    note: 'Sort-then-index pays for all n statistics; selection pays for the one the client named. The rest of the seat makes the second price exact.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A linear bill nobody believed at first',
    text: 'The median story has a famous cast. Tony Hoare published SELECT in 1961 — the randomized expected-linear walk that part B of this seat prices — and for a decade the worst case stayed stubbornly quadratic, because every pivot could be unlucky. In 1973 Manuel Blum, Robert Floyd, Vaughan Pratt, Ronald Rivest and Robert Tarjan published Time Bounds for Selection and did the seemingly impossible: a deterministic algorithm that guarantees linear time, using groups of five and the median-of-medians pivot. The paper is short, the trick is small, and the moral is enormous — a guarantee can hide behind a recurrence, and the recurrence can hide in plain sight as a fraction that fails to reach 1.',
  },
  {
    kind: 'heading',
    text: 'The min/max census: one tournament, two trophies',
  },
  {
    kind: 'para',
    text: 'Start with the warm-up that already contains the whole philosophy. Finding the minimum alone is the simplest census in the book: every key except the champion must lose at least once, each comparison produces exactly one loss, so n - 1 \\text{ comparisons} are necessary and the straight scan achieves them. Finding the maximum alone is the mirror image. The lazy method runs the two scans separately and pays $2n - 3$ comparisons for the pair — run the min scan on all n keys, then the max scan on the surviving n − 1. The pairwise tournament cuts that bill by making every comparison work twice: the loser of a match is disqualified from the maximum race (it lost to somebody), and the winner is disqualified from the minimum race (it beat somebody). One comparison, two pieces of certified information.',
  },
  {
    kind: 'para',
    text: 'So pair the keys up. Round one matches key against key: \\lfloor n/2 \\rfloor \\text{ comparisons} produce $\\lceil n/2 \\rceil$ winners who still have a chance at the maximum and $\\lfloor n/2 \\rfloor$ losers who still have a chance at the minimum. Then run two independent single-elimination races: the winners need $\\lceil n/2 \\rceil - 1$ further comparisons to crown a maximum, and the losers need $\\lfloor n/2 \\rfloor - 1$ to crown a minimum. For even n the bill is $n/2$ plus $(n/2 - 1)$ plus $(n/2 - 1)$, which is 3n/2 - 2. For odd n one key sits out the pairing, and the lone survivor must enter BOTH races — it has neither won nor lost — so it costs two extra comparisons instead of one, and the bill becomes 3(n-1)/2, which equals \\lceil 3n/2 \\rceil - 2 for every odd n. The figure below walks the whole thing on our eight-key register.',
  },
  {
    kind: 'figure',
    caption: 'The pairwise tournament on the register [12, 28, 33, 47, 55, 91, 7, 3]: four pairings feed a winners lane (maximum 91) and a losers lane (minimum 3), and the census 4 + 4 + 2 = 10 matches ⌈3n/2⌉ − 2 exactly.',
    svg: alg44MinMaxTournamentSvg(),
  },
  {
    kind: 'derivation',
    title: 'The min/max census, both directions at once',
    statement: 'Price the minimum and the maximum together under the pairwise tournament, for every n from 2 upward.',
    steps: [
      { label: 'pair the keys', formula: '\\lfloor n/2 \\rfloor \\text{ comparisons}', explanation: 'Each pairing is one comparison that yields one winner (still alive for the maximum, dead for the minimum) and one loser (the reverse). After pairing, no key is alive in both races except a possible odd survivor.' },
      { label: 'the winners race for the max', formula: '\\lceil n/2 \\rceil - 1 \\text{ comparisons}', explanation: 'A single-elimination race among the round-one winners crowns the maximum; a race among m keys costs m − 1, and every remaining key must lose exactly once to be eliminated.' },
      { label: 'the losers race for the min', formula: '\\lfloor n/2 \\rfloor - 1 \\text{ comparisons}', explanation: 'The mirror race among the round-one losers crowns the minimum; here elimination requires a win, and again each comparison eliminates exactly one key.' },
      { label: 'even n', formula: '3n/2 - 2', explanation: 'For even n the pieces are n/2 + (n/2 − 1) + (n/2 − 1); at n = 2 this gives 1, at n = 4 it gives 4, at n = 6 it gives 7, and at n = 8 it gives 10 — all four verified in the census table below.' },
      { label: 'odd n: the lone survivor', formula: '3(n-1)/2', explanation: 'The unpaired key has neither won nor lost, so it must play in both races: the bill is (n − 1)/2 pairings plus ((n + 1)/2 − 1) twice, which the census confirms as 3, 6, 9 at n = 3, 5, 7.' },
      { label: 'the lower bound', formula: '\\lceil 3n/2 \\rceil - 2', explanation: 'The adversary argument: n − 2 keys must each record at least one loss AND one win, and a comparison against a virgin key yields only one useful new fact, so at most n/2 comparisons can be double-duty — the bill cannot drop below ⌈3n/2⌉ − 2.' },
    ],
    result: 'Minimum and maximum together cost exactly ⌈3n/2⌉ − 2 comparisons — 1, 3, 4, 6, 7, 9, 10 for n = 2 through 8 — and no comparison tree can do better.',
  },
  {
    kind: 'table',
    head: ['n', 'pairings', 'max race', 'min race', 'census ⌈3n/2⌉ − 2'],
    rows: [
      ['2', '1', '0', '0', '1'],
      ['3', '1', '1', '1', '3'],
      ['4', '2', '1', '1', '4'],
      ['5', '2', '2', '2', '6'],
      ['6', '3', '2', '2', '7'],
      ['7', '3', '3', '3', '9'],
      ['8', '4', '3', '3', '10'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table as a proof by exhaustion at the small end and a pattern at the large end. The even rows grow by 3 every time n gains 2, the odd rows likewise, and the two families interleave exactly as the ceiling function promises. The subtle row is the odd one: at n = 5 the naive two-scan method would pay 7 comparisons, and the tournament pays 6 — but only because the lone survivor is handled with care, playing the winners\' bracket and the losers\' bracket both. Handle it carelessly, in a single race, and you silently drift back toward $2n$. The census rewards precision, not cleverness: every comparison must certify something new about BOTH trophies, or it is waste.',
  },
  {
    kind: 'example',
    title: 'The tournament walk, pairing by pairing, on our register',
    steps: [
      'Take the pinned register [12, 28, 33, 47, 55, 91, 7, 3] and pair it in order: (12, 28), (33, 47), (55, 91), (7, 3). Four comparisons, and the state of the world is already sharp — 12, 33, 55 and 3 have lost and left the maximum race; 28, 47, 91 and 7 have won and left the minimum race.',
      'Now, the winners\' race, round two: 28 plays 47 and 47 wins (comparison 5); 91 plays 7 and 91 wins (comparison 6). Two keys remain alive for the maximum.',
      'Now, the winners\' final: 47 plays 91 and 91 wins (comparison 7). The maximum is 91, certified by seven comparisons — and note 91 never met 12, 33, 55 or 3; it did not need to.',
      'The losers\' race, round two: 12 plays 33 and 12 wins as the smaller (comparison 8); 55 plays 3 and 3 wins as the smaller (comparison 9). Two keys remain alive for the minimum.',
      'The losers\' final: 12 plays 3 and 3 wins (comparison 10). The minimum is 3, certified with ten comparisons in total.',
      'Check the arithmetic against the census: 4 pairings + 2 + 1 in the winners\' lane + 2 + 1 in the losers\' lane = 10 = ⌈3·8/2⌉ − 2. Every key appears in exactly the races its record allows, and no comparison was idle.',
    ],
    answer: 'Maximum 91 and minimum 3, found in exactly 10 comparisons — the census ⌈3n/2⌉ − 2 at n = 8, reproduced comparison for comparison on our own register.',
  },
  {
    kind: 'heading',
    text: "The second smallest: follow the champion's path",
  },
  {
    kind: 'para',
    text: 'The tournament that crowned the maximum quietly built a data structure for the NEXT question. Think about who can be the second smallest: it lost exactly one comparison in its life — to the eventual maximum — because if it had lost to anybody else, that somebody would be smaller than it and smaller than the champion, a contradiction. So the second smallest lives among the keys the champion beat directly. And here the tournament\'s shape pays off: a well-run bracket makes the champion play only \\lceil \\lg n \\rceil \\text{ matches}, one per round, so the beaten list has at most $\\lceil \\lg n \\rceil$ names no matter how large n is. The minimum of that short list is the second smallest, and finding it costs at most $\\lceil \\lg n \\rceil - 1$ further comparisons.',
  },
  {
    kind: 'derivation',
    title: 'The second-smallest census n + ⌈lg n⌉ − 2',
    statement: 'Price the second smallest as a tournament plus a champions\'-victims runoff, and confirm the pinned values at n = 4, 6, 8.',
    steps: [
      { label: 'run the tournament', formula: 'n - 1 \\text{ comparisons}', explanation: 'A single-elimination bracket over n keys crowns the maximum in n − 1 comparisons, and the bracket can be arranged perfectly balanced so every key wins the same number of times on the champion\'s road.' },
      { label: "the champion's road length", formula: '\\lceil \\lg n \\rceil \\text{ matches}', explanation: 'In a balanced bracket each round halves the field, so the champion plays ⌈lg n⌉ matches and directly beats exactly that many keys; any key not on this list lost to someone else and cannot be second.' },
      { label: 'the runoff among the victims', formula: '\\lceil \\lg n \\rceil - 1 \\text{ comparisons}', explanation: 'The smallest element of the beaten list is the second smallest, and a minimum among ⌈lg n⌉ candidates costs ⌈lg n⌉ − 1 — a tiny race, since the list grows only logarithmically.' },
      { label: 'the total', formula: 'n + \\lceil \\lg n \\rceil - 2', explanation: 'Adding the pieces gives n − 1 + ⌈lg n⌉ − 1; at n = 4 the census is 4, at n = 6 it is 7, and at n = 8 it is 9 — each pinned and each reproduced in the L2 exercise below with a figure.' },
      { label: 'why it is tight', formula: '\\text{the victims\' lower bound}', explanation: 'The champion must win n − 1 times, and a comparison tree can be arranged so its road has length at least ⌈lg n⌉ — fewer victims would mean some key lost to a non-champion, and that key could then be second smallest without the algorithm knowing.' },
    ],
    result: 'The second smallest costs exactly n + ⌈lg n⌉ − 2 comparisons — 4, 7, 9 at n = 4, 6, 8 — and the second LARGEST costs the same by symmetry.',
  },
  {
    kind: 'para',
    text: 'Run it on our register to see the census breathe. The maximum tournament ended with 91 as champion, and 91\'s direct victims were exactly three keys: 55 in round one, 7 in round two, and 47 in the final — that is $\\lceil \\lg 8 \\rceil = 3$ matches, one per round, exactly as the balanced bracket promised. The runoff compares 55 with 7 (7 survives), then 7 with 47 (7 survives again), and the second smallest is 7, found with two extra comparisons. The total bill is 7 + 2 = 9, which is n + \\lceil \\lg n \\rceil - 2 at n = 8 to the digit. The sorted census of the register — [3, 7, 12, 28, 33, 47, 55, 91] — agrees: 3 is the minimum, 7 is the second smallest, and nothing cheaper than nine comparisons could have certified either.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One census, two trophies, zero waste',
    text: 'Look at what the two censuses have in common, because it is the design principle for the whole seat. Both start from a bookkeeping fact — every key except the extremes must carry a loss, or a win, or a specific loss — and both build an algorithm in which every comparison certifies one of those required facts, and an adversary argument proving no comparison can certify two. That is what an EXACT census means in this chapter: the upper bound and the lower bound meeting at the same number, with a walk on a named register in between. The median will not admit so perfect an accounting — its exact expected bill is a recurrence, not a closed form — but the same discipline of paying only for needed information will carry it to linear time twice over.',
  },
  {
    kind: 'para',
    text: 'So the extremes are settled, and settled perfectly. But the client\'s favorite statistic is the median, and the median has no tournament structure to exploit — half the register must beat it and half must lose to it, and no short victims\' list can hide it. Part B attacks the median with the chapter\'s most successful machine: quicksort\'s partition, run selfishly. Part C then removes the word expected and builds the deterministic guarantee that closed the decade-long open problem. The census discipline travels with us: name the register, pin the numbers, walk the algorithm, and let the recurrence speak.',
  },
]
