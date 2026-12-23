
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 4 "Sorting and Selection" (whole-chapter 4-of-4:
 * CS RUN 71, 2026-12-22). The pins engine ALL GREEN before any prose
 * (docs/research/algo-ch04-wip/pin_check_alg4.py, 88/88): the comparison
 * model named and the insertion warm-up priced (5 / 7 / 15 on the sorted
 * / pi-prefix / reversed lanes with the exact bridge identity
 * comparisons = inversions + (n−1) − front placements); the inversion
 * census 3 on [3,1,4,1,5,9] (pairs (3,1),(3,1),(4,1)); the decision-tree
 * lower bound lg(n!) — lg 4! = 4.5850 → 5, lg 12! = 28.8355 → 29, the
 * 3-key optimal sort at 3 — with Stirling's census under one bit at
 * n = 10/100/1000 and the honesty census lg(10⁶!) ≈ 18,488,885 vs 10⁶
 * counting touches; mergesort's exact census C(n) = n lg n − n + 1 on
 * the powers of two (1/5/17/49/129) with the odd sizes 3/8/11/14 and
 * the walk witness [5,2,8,1] at 5; quicksort honestly — the Lomuto walk
 * [3,6,1,7,2] at 6, the worst W(n) = n(n−1)/2 (15/28 at 6/8), the best
 * B(4) = 4 / B(7) = 10 / B(8) = 13, the average DP A(8) = 16.9214 with
 * the closed form 2(n+1)H_n − 4n exact and the finite-n honesty ratio
 * 0.773 at n = 500; the build-heap sift bill 14 on OUR witness; the
 * linear-time escape — counting on [4,1,3,4,2,1,0,4] in 13 cell touches
 * → [0,1,1,2,3,4,4,4], radix LSD on [329,457,657,839,436,720,355] in
 * three stable passes, bucket's expected census 1 − 1/n = 7/8 at n = 8
 * against the all-one-bucket quadratic 28; selection — the tournament
 * ⌈3n/2⌉ − 2 (1/3/4/6/7/9/10 at n = 2..8), the second smallest at
 * n + ⌈lg n⌉ − 2 (4/7/9), randomized select's DP E(3) = 22/9 with
 * E(100) = 271.086 < 4n, median-of-medians' discard 3·⌊g/2⌋ (3/6/15/30)
 * and the 0.9 decay capped at 10 levels. The four seats: 4.1 the census
 * and its bound, 4.2 mergesort and quicksort honestly, 4.3 linear-time
 * sorting, 4.4 selection. Quiz keys [0,4,4,1,3]/[2,0,4,2,3]/
 * [1,3,1,0,4]/[4,1,0,4,3] — pairwise distinct, probed free vs the live
 * bank. Sources: the banked extracts clrs3e-ch4-ref.txt + clrs3e-ch34-
 * ref.txt + clrs-ch1-2-ref.txt (the merge register), the ds sibling
 * book's sorting blocks, and the CMU 15-451/Stanford CS161 internet
 * notes (framing only, zero numbers shipped from them).
 * STUDY-NEVER-REPRODUCE absolute: every roster, register, figure, quiz
 * item and exercise below is OUR OWN, engine-pinned in
 * docs/research/algo-ch04-wip/pin_check_alg4.py.
 */

// ---------------------------------------------------------------------------
// seat 41 part part-alg41-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.1 'The Sorting Census and     */
/*  Its Bound' — part A: the comparison model named, the insertion-    */
/*  sort warm-up priced, and the inversion bridge. ORCHESTRATOR-       */
/*  WRITTEN (the three-deaths ladder law, RUN 71). DLD slate palette,  */
/*  absolute coordinates, the caret law (Unicode superscripts only).   */
/* ------------------------------------------------------------------ */

/* Body figure — the comparison census: the three lanes (sorted /
   pi-prefix / reversed) with their comparison bills 5 / 7 / 15. */
function alg41ComparisonCensusSvg(): string {
  const lane = (y: number, cells: number[], fill: string, bill: string, name: string, sub: string): string => {
    let art = ''
    for (let i = 0; i < cells.length; i++) {
      const x = 250 + i * 74
      art += `<rect x="${x}" y="${y}" width="62" height="42" rx="7" fill="${fill}" stroke="#334155" stroke-width="1.3"/>`
      art += `<text x="${x + 31}" y="${y + 27}" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">${cells[i]}</text>`
    }
    art += `<text x="18" y="${y + 18}" font-size="12.5" font-weight="700" fill="#1e293b">${name}</text>`
    art += `<text x="18" y="${y + 35}" font-size="10.5" fill="#64748b">${sub}</text>`
    art += `<text x="250 + ${cells.length - 1} * 74 + 96" y="${y + 27}" font-size="0" fill="#1e293b"> </text>`
    art += `<rect x="${250 + (cells.length - 1) * 74 + 88}" y="${y + 2}" width="132" height="38" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    art += `<text x="${250 + (cells.length - 1) * 74 + 154}" y="${y + 26}" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">${bill}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 330" role="img" aria-label="The comparison census on three lanes: the already-sorted register 1 2 3 4 5 6 costs 5 comparisons; our pi-prefix register 3 1 4 1 5 9 costs 7; the reversed register 6 5 4 3 2 1 costs 15. Same six keys, same method, bills set by the starting order." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE COMPARISON CENSUS — one method, three starting orders</text>
  ${lane(64, [1, 2, 3, 4, 5, 6], '#e2e8f0', '5 comparisons', 'sorted', 'the n − 1 floor')}
  ${lane(148, [3, 1, 4, 1, 5, 9], '#e2e8f0', '7 comparisons', 'pi-prefix', 'our chapter register')}
  ${lane(232, [6, 5, 4, 3, 2, 1], '#e2e8f0', '15 comparisons', 'reversed', 'n(n−1)/2, the ceiling')}
  <text x="480" y="312" text-anchor="middle" font-size="11" fill="#64748b">insertion sort on all three — the method never changes; the bill is set by the starting order</text>
</svg>`
}

/* Body figure — the inversion bridge: the pi-prefix cells with the
   three inverted pairs arc-ed, each arc labeled with its pair. */
function alg41InversionBridgeSvg(): string {
  const cells = [3, 1, 4, 1, 5, 9]
  let art = ''
  for (let i = 0; i < cells.length; i++) {
    const x = 250 + i * 92
    art += `<rect x="${x}" y="150" width="76" height="46" rx="7" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 38}" y="180" text-anchor="middle" font-size="17" font-weight="700" fill="#1e293b">${cells[i]}</text>`
    art += `<text x="${x + 38}" y="214" text-anchor="middle" font-size="10.5" fill="#94a3b8">pos ${i}</text>`
  }
  const arc = (i: number, j: number, label: string, color: string, yTop: number) => {
    const x1 = 250 + i * 92 + 38
    const x2 = 250 + j * 92 + 38
    const mid = (x1 + x2) / 2
    return `<path d="M ${x1} 146 C ${x1} ${yTop}, ${x2} ${yTop}, ${x2} 146" fill="none" stroke="${color}" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="${mid}" y="${yTop - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${label}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 330" role="img" aria-label="The inversion bridge on the pi-prefix register 3 1 4 1 5 9. Three dashed arcs mark the three inverted pairs: the 3 at position 0 over the 1 at position 1, the 3 at position 0 over the 1 at position 3, and the 4 at position 2 over the 1 at position 3. Every arc is a pair the sort must repair, and insertion sort's scan witnesses each arc exactly once." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INVERSION BRIDGE — three arcs, three repairs</text>
  <text x="480" y="54" text-anchor="middle" font-size="11.5" fill="#64748b">a pair (larger earlier, smaller later) is an inversion; the sort exists to flip every arc</text>
  ${arc(0, 1, '(3, 1)', '#2563eb', 96)}
  ${arc(0, 3, '(3, 1)', '#7c3aed', 78)}
  ${arc(2, 3, '(4, 1)', '#059669', 96)}
  ${art}
  <text x="480" y="262" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">inversions([3, 1, 4, 1, 5, 9]) = 3 — and insertion sort's scan witnesses each exactly once</text>
  <text x="480" y="292" text-anchor="middle" font-size="11.5" fill="#64748b">comparisons = inversions + (n − 1) − early stops — the bridge priced, not just named</text>
</svg>`
}

export const blocks41a: Block[] = [
  { kind: 'heading', text: 'From the Divide Census to the Sorting Census' },
  { kind: 'para', text: 'Chapter 3 built the recursive machine: divide, conquer, combine, with the master method pricing every recurrence in the frame. This chapter aims that machine at the oldest and most consequential workload in the book — sorting — and the first move is to name what a census of sorting actually counts. Sorting is the right opening for a reason the data-structures sibling book already argued: a sorted register is the precondition half the machinery of the shelf quietly assumes, from binary search\'s halved hunts to the database sibling\'s ordered indexes. But sorting is also where the theory of computation earns its keep — because sorting is the FIRST workload in this book for which we can PROVE no method of a given kind can do better, and that proof is this seat\'s deliverable.' },
  { kind: 'para', text: 'When two sorting methods are compared, nobody counts key moves or wall-clock seconds first; the currency is COMPARISONS BETWEEN KEYS, because a comparison is the only act in the comparison model that reveals order. Everything else a sort does — the swaps, the shifts, the auxiliary writes — is bookkeeping priced on top of the comparison bill.' },
  { kind: 'equation', latex: '\\text{the census counts comparisons between keys, not moves, writes or seconds}', note: 'the comparison model named: order information enters the method only through comparisons' },
  { kind: 'para', text: 'Naming the model is not pedantry — it is what makes the chapter\'s central theorem possible. A method that never compares keys (seat 4.3\'s counting, radix and bucket families) lives OUTSIDE the model, and the great lower bound we prove here simply does not apply to it. So the chapter\'s spine is a boundary: inside the comparison model, no sort can beat the floor we are about to derive; outside it, entire families wait that read keys directly. Every number in this chapter is engine-verified before prose — the register we walk is ours, and every bill was brute-forced before being written.' },
  { kind: 'terms', items: [
    { term: 'the comparison model', def: 'The computational world in which the only way to learn the order of two keys is to compare them; sorting census inside this world counts comparisons between keys.' },
    { term: 'key', def: 'The value the order is defined on — the census\'s atom. Our working register [3, 1, 4, 1, 5, 9] carries six keys, one duplicated, and the bound\'s honesty about duplicates is priced in seat B.' },
    { term: 'inversion', def: 'A pair of positions i < j with a larger key earlier and a smaller later — precisely the disorder a sort exists to repair; the pi-prefix register carries exactly three.' },
    { term: 'decision tree', def: 'The execution shape of any comparison sort: each comparison a binary branch, each leaf one ordering outcome; the whole chapter\'s lower bound lives in the tree\'s height.' },
    { term: 'the census', def: 'This book\'s name for exact, engine-verified counting — bills computed before prose, never estimated; the same discipline ch.1-3 ran on hunts and recurrences.' },
  ] },
  { kind: 'heading', text: 'The Warm-Up: Insertion Sort, Priced' },
  { kind: 'para', text: 'We open with the sort every learner already owns. Insertion sort grows a sorted prefix one key at a time: take the next key, walk it left past every larger key, drop it in place. The method is honest and slow, and that is exactly why it is the perfect warm-up — its bill can be counted by hand on small registers, and the hand count exposes the quantity that governs ALL sorting work. We price it on three lanes of six keys: the already-sorted, our pi-prefix register, and the reversed.' },
  { kind: 'example', title: 'The pi-prefix walk, comparison by comparison', steps: [
    'Take the register [3, 1, 4, 1, 5, 9]; the first key 3 needs no scan — the prefix is born with it (0 comparisons).',
    'Now, insert 1: compare with 3 — 3 > 1, shift — then the scan hits the left edge. One comparison, and 1 lands in front: [1, 3, 4, 1, 5, 9].',
    'Check the third key 4: compare with 3 — 3 ≤ 4, stop immediately. One comparison, no movement.',
    'Now, insert the second 1: compare with 4 (shift), with 3 (shift), with 1 — 1 ≤ 1, stop. Three comparisons; the duplicate stops the walk, it does not pass it.',
    'Check 5: compare with 4 — stop at once, one comparison. Check 9: compare with 5 — one comparison.',
    'Hence the bill: 0 + 1 + 1 + 3 + 1 + 1 = 7 comparisons, and the register reads [1, 1, 3, 4, 5, 9] — the engine-verified census.',
  ], answer: '7 comparisons on [3, 1, 4, 1, 5, 9] → [1, 1, 3, 4, 5, 9]' },
  { kind: 'para', text: 'The three lanes tell the whole story in one glance. The sorted register costs 5 = n − 1 comparisons: every key stops at the first neighbor it meets, and the bill is the floor any one-pass method pays just to confirm order. The reversed register costs 15 = n(n−1)/2: every pair is inverted, every key walks the full prefix, and the bill is the ceiling. Our pi-prefix register lands at 7 — three repairs\' worth of disorder plus the floor\'s scanning tax, minus one early stop. Same keys, same method, same machine; the starting order alone sets the bill.' },
  { kind: 'example', title: 'The sorted lane\'s floor, walked as a ledger', steps: [
    'Take [1, 2, 3, 4, 5, 6] and insert key 2: compare with 1 — 1 ≤ 2, stop. One comparison, no movement.',
    'Now, keys 3, 4, 5 and 6 repeat the same story: each stops at its immediate left neighbor — four more single comparisons.',
    'Check the total: 5 = n − 1, the minimum any insertion-style scan can pay on six keys, because each of the five late keys must meet at least one neighbor to learn it is already placed.',
    'Hence the floor\'s meaning: even PERFECT order costs the scan — the tax n − 1 is the price of confirming what is already true, and no comparison method can waive it.',
  ], answer: '5 = n − 1 comparisons on the sorted lane — the confirmation tax every one-pass method pays.' },
  { kind: 'para', text: 'One model honesty before the bridge: ties fold to the left. When a key meets an EQUAL key, the scan stops — the equal pair is not an inversion (equal keys are never mis-ordered), so the tie costs one stopping comparison and no movement. That convention is what keeps insertion sort STABLE — equal keys never cross — and stability will turn out to be the hinge an entire sorting family swings on in seat 4.3. The model\'s census is indifferent to which side ties fold to, but every bill we walk in this chapter carries the convention and says so.' },
  { kind: 'figure', caption: 'The comparison census: three lanes of six keys through the same insertion sort — the sorted lane pays the 5-comparison floor, our pi-prefix register pays 7, the reversed lane pays the 15-comparison ceiling.', svg: alg41ComparisonCensusSvg() },
  { kind: 'table', caption: 'The three-lane census, priced exactly.', head: ['lane', 'register', 'comparisons', 'reading'], rows: [
    ['sorted', '[1, 2, 3, 4, 5, 6]', '5', 'n − 1 — the floor: every key stops at its first neighbor'],
    ['pi-prefix', '[3, 1, 4, 1, 5, 9]', '7', '3 disorder repairs + the scan tax, one early stop refunded'],
    ['reversed', '[6, 5, 4, 3, 2, 1]', '15', 'n(n−1)/2 — the ceiling: every pair inverted, every walk full'],
  ] },
  { kind: 'heading', text: 'The Inversion Bridge' },
  { kind: 'para', text: 'Now the quantity that governs the bill. An inversion is a pair of positions i < j where the earlier key is LARGER than the later one — a pair in the wrong order, a debt the sort must pay. The sorted register carries none; the reversed register carries all 15; our pi-prefix register carries exactly three — the pairs (3, 1) in positions 0-1, (3, 1) in positions 0-3, and (4, 1) in positions 2-3. Notice the duplicate 1s: the two 3-over-1 pairs are counted by POSITION, not by value, which is why three arcs hang over the row and not two.' },
  { kind: 'figure', caption: 'The inversion bridge: the pi-prefix register with its three inverted pairs arc-ed — each arc a disorder debt, and insertion sort\'s leftward scan witnesses each debt exactly once.', svg: alg41InversionBridgeSvg() },
  { kind: 'derivation', title: 'The bridge identity, priced exactly', statement: 'Insertion sort\'s comparison bill equals the register\'s inversions plus the scanning tax, minus the early stops:', steps: [
    { label: 'Each comparison pays a debt or stops the walk', explanation: 'While walking key k left, every comparison with a larger key shifts that key — and each such pair IS an inversion of the register (larger earlier, smaller later). The comparison therefore witnesses exactly one inversion.' },
    { label: 'The walk ends once per key', explanation: 'Each of the n − 1 inserted keys ends its scan either at the left edge or at a smaller-or-equal key — one stopping comparison per key at minimum. That is the + (n − 1) tax every lane pays.' },
    { label: 'Early stops refund front placements', explanation: 'A key that walks all the way to the front stops against the EDGE, not against a key — its scan pays inversions only, no stopping comparison. Each front placement after the first refunds one unit of the tax.' },
    { label: 'Sum the ledger', explanation: 'comparisons = inversions + (n − 1) − (front placements after the first). The first key never scans and never counts as a placement.' },
  ], result: 'comparisons = inversions + (n − 1) − (front placements after the first)' },
  { kind: 'para', text: 'Test the identity on all three lanes. Sorted: 0 + 5 − 0 = 5. Pi-prefix: 3 + 5 − 1 = 7 — the second 1 is the lone front placement. Reversed: 15 + 5 − 5 = 15 — all five late keys walk to the front, refunding the whole tax. Three lanes, three exact hits. And the identity\'s backbone is the bridge itself: comparisons ≥ inversions, EXACTLY, for insertion sort — every arc must be witnessed at least once (a comparison is the only act that can discover a mis-ordered pair), and insertion\'s scan witnesses each arc precisely once on its way past.' },
  { kind: 'callout', tone: 'insight', title: 'The bridge is the chapter\'s first theorem', text: 'comparisons ≥ inversions holds for ANY comparison sort, not just insertion: each inversion is a pair some comparison must discover before it can be repaired. Insertion sort achieves the bridge with equality — it is, in the sharpest sense, optimal ON ITS INPUT: its bill is the disorder plus the unavoidable scan tax. What it cannot escape is the tax\'s ceiling behavior when disorder is total — which is exactly why the chapter next bounds every comparison sort at once, by a tree argument that never mentions any method\'s name.' },
]

// ---------------------------------------------------------------------------
// seat 41 part part-alg41-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.1 — part B: the decision-     */
/*  tree lower bound (lg(n!)) and Stirling's census at scale.          */
/*  ORCHESTRATOR-WRITTEN (the three-deaths ladder law, RUN 71).        */
/* ------------------------------------------------------------------ */

/* Body figure — the 4-key optimal decision tree drawn to depth 3,
   with the leaf-census panel beside it (never 24 literal leaves). */
function alg41DecisionTree4Svg(): string {
  const node = (x: number, y: number, label: string, color: string, w = 118) =>
    `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="32" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="1.5"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number, tag: string, color: string, tx: number, ty: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${tx}" y="${ty}" font-size="10.5" font-weight="700" fill="${color}">${tag}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 470" role="img" aria-label="The four-key optimal decision tree drawn to depth 3: the root compares a and b; each branch compares a second pair; each third-level node compares a third pair or settles an order directly. The leaf census panel beside it reads: 24 outcomes, so depth is at least lg 24 = 4.585, hence at least 5 comparisons — and the optimal tree achieves exactly 5." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FOUR-KEY DECISION TREE — drawn to depth 3, counted to 24 leaves</text>
  ${node(400, 64, 'a : b', '#2563eb')}
  ${edge(400, 80, 262, 128, 'a&lt;b', '#059669', 316, 108)}
  ${edge(400, 80, 538, 128, 'a>b', '#dc2626', 548, 108)}
  ${node(262, 144, 'c : d', '#2563eb', 96)}
  ${node(538, 144, 'b : c', '#2563eb', 96)}
  ${edge(262, 160, 190, 210, 'c&lt;d', '#059669', 200, 190)}
  ${edge(262, 160, 336, 210, 'c>d', '#dc2626', 330, 190)}
  ${edge(538, 160, 466, 210, 'b&lt;c', '#059669', 474, 190)}
  ${edge(538, 160, 612, 210, 'b>c', '#dc2626', 606, 190)}
  ${node(190, 226, 'a : c', '#7c3aed', 84)}
  ${node(336, 226, 'a : c', '#7c3aed', 84)}
  ${node(466, 226, 'a : d', '#7c3aed', 84)}
  ${node(612, 226, 'b : d', '#7c3aed', 84)}
  <rect x="716" y="86" width="240" height="240" rx="12" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="836" y="116" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE LEAF CENSUS</text>
  <text x="726" y="146" font-size="12" fill="#334155">4 distinct keys → 4! = 24 outcomes</text>
  <text x="726" y="172" font-size="12" fill="#334155">a binary tree reaching 24 leaves</text>
  <text x="726" y="192" font-size="12" fill="#334155">needs depth ≥ lg 24 = 4.5850</text>
  <text x="726" y="226" font-size="12.5" font-weight="800" fill="#1e293b">hence ≥ ⌈4.5850⌉ = 5 comparisons</text>
  <text x="726" y="254" font-size="11.5" fill="#059669">the optimal tree achieves exactly 5 —</text>
  <text x="726" y="272" font-size="11.5" fill="#059669">every root-to-leaf path 5 edges long</text>
  <text x="726" y="296" font-size="10.5" fill="#64748b">the drawing compresses depth 3+;</text>
  <text x="726" y="312" font-size="10.5" fill="#64748b">the census counts all 24 leaves</text>
  <text x="400" y="300" text-anchor="middle" font-size="11.5" fill="#64748b">⋮  the third level settles each branch's remaining pair — the full tree fans to 24 leaves  ⋮</text>
  <rect x="150" y="368" width="680" height="66" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="490" y="394" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">24 outcomes → depth ≥ lg 24 = 4.585 → 5 comparisons — the bound, and the optimal tree meets it</text>
  <text x="490" y="418" text-anchor="middle" font-size="11" fill="#64748b">every comparison sort of 4 distinct keys walks some root-to-leaf path; the longest path IS its worst-case bill</text>
</svg>`
}

/* Body figure — Stirling's census: bar pairs at n = 4, 5, 10, 100,
   1000 (log-banded x), the exact/approx gap labeled per pair. */
function alg41StirlingGapSvg(): string {
  const data: [string, number, number, string][] = [
    ['4', 4.5850, 4.5550, '+0.0300'],
    ['5', 6.9069, 6.8829, '+0.0240'],
    ['10', 21.7911, 21.7790, '+0.0120'],
    ['100', 524.7650, 524.7638, '+0.0012'],
    ['1000', 8529.3980, 8529.3979, '+0.0001'],
  ]
  const bandX = [90, 250, 420, 590, 780]
  const hOf = (v: number): number => Math.log2(v) * 20
  let art = ''
  data.forEach(([n, exact, stir, gap], i) => {
    const x = bandX[i]
    const he = hOf(exact)
    const hs = hOf(stir)
    art += `<rect x="${x - 46}" y="${352 - he}" width="34" height="${he}" fill="#2563eb"/>`
    art += `<rect x="${x + 8}" y="${352 - hs}" width="34" height="${hs}" fill="#94a3b8"/>`
    art += `<text x="${x - 29}" y="${348 - he}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">${exact.toFixed(2)}</text>`
    art += `<text x="${x + 25}" y="${348 - hs}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">${stir.toFixed(2)}</text>`
    art += `<text x="${x}" y="${368}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">n = ${n}</text>`
    art += `<text x="${x}" y="384" text-anchor="middle" font-size="10.5" fill="#059669">gap ${gap}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 430" role="img" aria-label="Stirling's census: at n = 4, 5, 10, 100 and 1000 the exact lg of n factorial sits beside the Stirling approximation n lg n minus n lg e plus half lg of 2 pi n, on log-scaled bars. The gaps shrink from plus 0.0300 bits at n = 4 to plus 0.0001 bits at n = 1000 — under one bit everywhere, engine-checked." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="490" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">STIRLING'S CENSUS — exact lg(n!) beside the approximation</text>
  <text x="490" y="50" text-anchor="middle" font-size="11.5" fill="#64748b">lg n! ≈ n lg n − n lg e + ½ lg(2πn) — bar heights log-scaled; blue exact, grey Stirling</text>
  <rect x="70" y="352" width="840" height="2" fill="#334155"/>
  ${art}
  <rect x="70" y="398" width="300" height="26" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="220" y="415" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the gap < 1 bit at every n tested</text>
</svg>`
}

export const blocks41b: Block[] = [
  { kind: 'heading', text: 'The Decision Tree: Every Sort, One Bound' },
  { kind: 'para', text: 'The inversion bridge priced ONE method. Now the argument that prices them all. Run any comparison sort on any input: its execution is a chain of comparisons, and each comparison has two outcomes — smaller or larger (equal folds into one side; the census below prices the distinct-key world first). So the method\'s entire behavior is a BINARY TREE: each internal node one comparison, each branch one outcome, each leaf one final ordering. Fix the input family to n DISTINCT keys: every one of the n! orderings must be reachable, so the tree needs at least n! leaves — one per outcome the method must be able to announce.' },
  { kind: 'equation', latex: 'n! \\; \\text{outcomes} \\;\\Rightarrow\\; \\text{height} \\ge \\lg(n!)', note: 'a binary tree of height h carries at most 2ʰ leaves; n! ≤ 2ʰ gives the bound' },
  { kind: 'derivation', title: 'The height bound from the leaf census', statement: 'Every comparison sort of n distinct keys suffers a worst case of at least ⌈lg(n!)⌉ comparisons:', steps: [
    { label: 'Outcomes are leaves', explanation: 'The method must distinguish all n! orderings — two different orderings demand different comparison chains, or the method would announce the same answer for two different worlds. So the tree carries ≥ n! leaves.' },
    { label: 'Depth bounds the leaves', explanation: 'A binary tree of height h carries at most 2ʰ leaves — each comparison doubles the branch count. So n! ≤ 2ʰ.' },
    { label: 'Take the logarithm', explanation: 'h ≥ lg(n!) — and the worst case of the method is the DEEPEST leaf, the longest root-to-leaf chain: the method\'s worst-case comparison bill is at least the tree\'s height.' },
    { label: 'Round the ceiling honestly', explanation: 'Comparisons come in whole units, so the bill is at least ⌈lg(n!)⌉: at n = 4, lg(24) = 4.5850 rounds to 5 — and the optimal four-key sort costs exactly 5, meeting the floor.' },
  ], result: 'worst-case comparisons ≥ ⌈lg(n!)⌉ for every comparison sort of n distinct keys' },
  { kind: 'example', title: 'The bound at the twelve-key register, priced', steps: [
    'Take the outcome census first: 12 distinct keys carry 12! = 479,001,600 orderings — nearly half a billion leaves the tree must reach.',
    'So, the logarithm: lg(12!) = 28.8355, and the ceiling is 29 — the whole-comparison floor for ANY comparison sort of twelve keys.',
    'Check the shape against naive guesses: 29 sits far below the pairwise ceiling 12 · 11 / 2 = 66 — knowing every pair\'s relation is wildly more than knowing the ORDER — and far above the linear scan\'s 11, which could distinguish at most 2¹¹ = 2,048 outcomes.',
    'Hence the bound\'s texture at real registers: the floor is logarithmic in the OUTCOME count, not the key count — and that is exactly why it reads n lg n once Stirling is applied.',
  ], answer: 'lg(12!) = 28.8355 → 29 comparisons minimum for twelve distinct keys.' },
  { kind: 'figure', caption: 'The four-key decision tree, drawn to depth 3 with the leaf census beside it: 24 outcomes force depth ≥ lg 24 = 4.585 → 5 comparisons — and the optimal tree meets the floor with every path exactly 5 edges long.', svg: alg41DecisionTree4Svg() },
  { kind: 'para', text: 'The tree diagram compresses honestly: it draws the first three comparison levels of the four-key optimal sort and lets the census panel carry the count to all 24 leaves. Reading one path concretely: the root compares a : b; on a < b the second comparison is c : d (the two untouched keys must meet each other before they can meet the ranked pair); the third level then places one more key against the growing order. The full optimal tree is deliberately regular — every root-to-leaf path exactly 5 edges — because a tree shorter anywhere would drop below the leaf census, which is impossible.' },
  { kind: 'example', title: 'The three-key optimal sort, walked in prose', steps: [
    'The bound first: 3 distinct keys give 3! = 6 outcomes, lg 6 ≈ 2.5850 → the ceiling 3. Two comparisons cannot do it — 2² = 4 leaves short of 6 — so three is the floor and the target.',
    'Take, the first comparison a : b. Say a < b wins (the other side mirrors it exactly).',
    'Now, the loser b meets the untouched c: compare b : c. If b < c, the chain a < b < c is already total — the sort finishes in TWO comparisons on this path, one under the worst case.',
    'Check the other side: if b > c, both a and c sit below b but their mutual order is unknown — the two survivors a and c must meet: compare a : c, and the ordering settles whichever way it falls.',
    'Hence the census: two paths finish at depth 2, four paths at depth 3 — six leaves, worst case exactly 3, the bound met with the tournament-walk the exercises draw.',
  ], answer: 'the 3-key optimal sort: worst case 3 comparisons, the ⌈lg 3!⌉ floor met' },
  { kind: 'table', caption: 'The lg(n!) census at the small registers, engine-exact.', head: ['n', 'lg(n!) exact', '⌈lg(n!)⌉', 'reading'], rows: [
    ['3', '2.5850', '3', 'the 3-key optimal sort meets it'],
    ['4', '4.5850', '5', 'the optimal tree above walks it'],
    ['5', '6.9069', '7', 'the exercises re-derive it'],
    ['12', '28.8355', '29', 'the bound already far above the naive n² guesses'],
  ] },
  { kind: 'heading', text: 'Stirling: the Bound at Scale' },
  { kind: 'para', text: 'The bound\'s SHAPE is what the chapter carries forward, and the shape needs a tool. lg(n!) grows like n lg n — that is Stirling\'s census: lg n! ≈ n lg n − n lg e + ½ lg(2πn). The leading term n lg n is the linearithmic heartbeat; the − n lg e ≈ −1.4427 n term is the discount the level-sum analysis of ch.2 would predict; the final half-log is a rounding whisper. Every value below was computed exactly by the pins engine before this prose was written — the gaps are facts, not folklore.' },
  { kind: 'para', text: 'And the approximation is startlingly good: the gap is +0.0120 bits at n = 10, +0.0012 at n = 100, +0.0001 at n = 1000 — under one bit at every scale tested, exactly as the engine checks. At n = 1000 the exact census reads lg(1000!) = 8529.4 bits, and Stirling lands within a thousandth of a bit of it. The practical consequence: the bound and its n lg n shape are the SAME statement at every register a real workload touches, so from here on the chapter reads the lower bound as ~ n lg n without apology.' },
  { kind: 'derivation', title: 'Why the discount term is −1.44n: Stirling read against ch.2\'s level sums', statement: 'The bound\'s shape lg(n!) ≈ n lg n − (lg e)·n + ½ lg(2πn) carries a linear discount — and ch.2\'s logarithm census already priced it:', steps: [
    { label: 'Write lg(n!) as a sum of row censuses', explanation: 'lg(n!) = lg 1 + lg 2 + ⋯ + lg n — the sum of each key\'s logarithm, one row per key. The top rows contribute near lg n each, the bottom rows near zero — exactly the decreasing-stair shape ch.2\'s level-sum tables drew.' },
    { label: 'Read the area honestly', explanation: 'The sum of the stairs ≈ the area under y = lg x to n: ∫lg x dx = (n lg n − n lg e)/ln 2, i.e. n lg n − (lg e)·n — the leading term plus the LINEAR DISCOUNT (lg e ≈ 1.4427).' },
    { label: 'The rounding whisper', explanation: 'The ½ lg(2πn) term is the correction for the stairs\' jagged edge against the smooth curve — half a log of the register size, small at every n the chapter walks (0.0300 bits at n = 4, already 0.0001 at n = 1000).' },
  ], result: 'lg(n!) ≈ n lg n − 1.4427·n + ½ lg(2πn) — the floor\'s shape, read as ch.2\'s census of logarithms' },
  { kind: 'figure', caption: 'Stirling\'s census at five scales: exact lg(n!) (blue) beside the approximation (grey), log-scaled — the gaps shrink +0.0300 → +0.0001 bits as n grows, under one bit everywhere.', svg: alg41StirlingGapSvg() },
  { kind: 'table', caption: 'Exact versus Stirling, the five-scale census (engine values).', head: ['n', 'exact lg(n!)', 'Stirling approx', 'gap (bits)'], rows: [
    ['4', '4.5850', '4.5550', '+0.0300'],
    ['5', '6.9069', '6.8829', '+0.0240'],
    ['10', '21.7911', '21.7790', '+0.0120'],
    ['100', '524.7650', '524.7638', '+0.0012'],
    ['1000', '8529.3980', '8529.3979', '+0.0001'],
  ] },
  { kind: 'para', text: 'The bound now prices the chapter\'s own family. Mergesort at n = 8 costs 17 comparisons (seat 4.2 derives C(8) = 17 exactly); the bound reads lg(8!) = lg(40320) ≈ 15.2993 → the ceiling 16. So mergesort sits ONE comparison above the best any comparison sort could ever do at eight keys — an honest, nearly-tight bill, and seat 4.2 prices exactly where that one-unit gap comes from: the merge\'s willingness to compare even when one run has emptied its rival region. Quicksort\'s average lands inside the same corridor. The floor is what turns "n lg n is fast" into "n lg n is as fast as COMPARISONS allow".' },
  { kind: 'para', text: 'The optimal tree\'s REGULARITY is worth one more reading, because it explains a design fact the exercises will meet. A tree meeting the bound exactly must be nearly FULL: its 24 leaves (at n = 4) spread as evenly as a binary tree allows, every root-to-leaf path 5 edges — no early exits, no short paths. Any short path would leave surplus leaf capacity somewhere, which the outcome census forbids. That regularity is why the optimal four-key sort looks mechanical rather than clever: the bound LEAVES NO ROOM for cleverness, only for the disciplined spread of comparisons. Methods that beat the naive bills (mergesort\'s 17 against insertion\'s 28 at n = 8) are climbing TOWARD this regularity; no comparison method climbs past it.' },
  { kind: 'callout', tone: 'warn', title: 'The honesty census: the bound binds a model, not the world', text: 'lg(10⁶!) ≈ 18,488,885 comparisons is the minimum a comparison sort must pay to order a million DISTINCT keys — over eighteen million. Yet seat 4.3\'s counting sort touches about a million keys and finishes. No contradiction: the counting sort never compares keys — it reads their VALUES directly as addresses, an act the comparison model cannot even express. The bound is a theorem about a world, and the escape is a lawful change of world. Keep the two censuses side by side this whole chapter: 18.5M against 1M is the price of the model shift, and it is the intellectual spine of seat 4.3.' },
]

// ---------------------------------------------------------------------------
// seat 41 part part-alg41-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.1 — part C: the close, the    */
/*  quiz (key [0,4,4,1,3]) and the L1/L2/L3 exercise ladder with two   */
/*  solution figures. ORCHESTRATOR-WRITTEN (the ladder law).           */
/* ------------------------------------------------------------------ */

/* Solution figure — the 3-key optimal sort tree: 6 leaves, the two
   depth-2 fast paths marked. */
function alg41ThreeKeyTreeSolSvg(): string {
  const node = (x: number, y: number, label: string, color: string, w = 92) =>
    `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${label}</text>`
  const leaf = (x: number, y: number, label: string, color: string) =>
    `<rect x="${x - 52}" y="${y - 13}" width="104" height="26" rx="7" fill="#ffffff" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${label}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.3"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 420" role="img" aria-label="The three-key optimal decision tree: the root compares a and b; each side compares the loser against c; two paths settle at depth two and four paths take a third comparison between the survivors. Six leaves carry the six orderings; the worst case is exactly three comparisons, meeting the ceiling of lg six." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="460" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE THREE-KEY OPTIMAL TREE — 6 leaves, worst case 3</text>
  ${node(460, 64, 'a : b', '#2563eb')}
  ${edge(460, 79, 260, 130, '#059669')}
  ${edge(460, 79, 660, 130, '#dc2626')}
  <text x="330" y="112" font-size="10.5" font-weight="700" fill="#059669">a&lt;b</text>
  <text x="580" y="112" font-size="10.5" font-weight="700" fill="#dc2626">a&gt;b</text>
  ${node(260, 146, 'b : c', '#2563eb')}
  ${node(660, 146, 'b : c', '#2563eb')}
  ${edge(260, 161, 130, 214, '#059669')}
  ${edge(260, 161, 390, 214, '#dc2626')}
  ${edge(660, 161, 530, 214, '#059669')}
  ${edge(660, 161, 790, 214, '#dc2626')}
  <text x="150" y="196" font-size="10.5" fill="#059669">b&lt;c</text>
  <text x="390" y="196" font-size="10.5" fill="#dc2626">b&gt;c</text>
  <text x="540" y="196" font-size="10.5" fill="#059669">b&lt;c</text>
  <text x="780" y="196" font-size="10.5" fill="#dc2626">b&gt;c</text>
  ${leaf(130, 240, 'a &lt; b &lt; c', '#059669')}
  ${node(390, 230, 'a : c', '#7c3aed', 76)}
  ${leaf(530, 240, 'c &lt; a &lt; b', '#059669')}
  ${node(790, 230, 'a : c', '#7c3aed', 76)}
  ${edge(390, 245, 320, 296, '#7c3aed')}
  ${edge(390, 245, 460, 296, '#7c3aed')}
  ${edge(790, 245, 720, 296, '#7c3aed')}
  ${edge(790, 245, 860, 296, '#7c3aed')}
  ${leaf(320, 318, 'a &lt; c &lt; b', '#7c3aed')}
  ${leaf(460, 318, 'c &lt; a &lt; b', '#7c3aed')}
  ${leaf(720, 318, 'b &lt; c &lt; a', '#7c3aed')}
  ${leaf(860, 318, 'c &lt; b &lt; a', '#7c3aed')}
  <text x="320" y="356" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">depth 2 — the fast paths finish early</text>
  <text x="790" y="356" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">depth 3 — the survivors meet</text>
  <rect x="200" y="376" width="520" height="30" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="460" y="396" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">6 leaves = 3!; two paths of 2, four paths of 3 — worst case 3 = ⌈lg 6⌉</text>
</svg>`
}

/* Solution figure — the inversions strip: compact cells with the
   three arcs and the identity ledger beneath. */
function alg41InversionStripSolSvg(): string {
  const cells = [3, 1, 4, 1, 5, 9]
  let art = ''
  for (let i = 0; i < cells.length; i++) {
    const x = 190 + i * 90
    art += `<rect x="${x}" y="150" width="72" height="42" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>`
    art += `<text x="${x + 36}" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${cells[i]}</text>`
  }
  const arc = (i: number, j: number, label: string, color: string, yTop: number) => {
    const x1 = 190 + i * 90 + 36
    const x2 = 190 + j * 90 + 36
    return `<path d="M ${x1} 146 C ${x1} ${yTop}, ${x2} ${yTop}, ${x2} 146" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
      `<text x="${(x1 + x2) / 2}" y="${yTop - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">${label}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 400" role="img" aria-label="The inversion strip for the pi-prefix register: three dashed arcs over the cells 3 1 4 1 5 9 mark the inverted pairs (3,1), (3,1) and (4,1), and the ledger beneath reads 3 inversions plus 5 minus 1 early stop equals 7 comparisons, matching the walked bill." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="460" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE INVERSIONS STRIP — the bridge, audited</text>
  ${arc(0, 1, '(3, 1)', '#2563eb', 100)}
  ${arc(0, 3, '(3, 1)', '#7c3aed', 72)}
  ${arc(2, 3, '(4, 1)', '#059669', 100)}
  ${art}
  <rect x="120" y="230" width="680" height="58" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>
  <text x="460" y="254" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">comparisons = inversions + (n − 1) − early stops = 3 + 5 − 1 = 7</text>
  <text x="460" y="276" text-anchor="middle" font-size="11" fill="#64748b">the second 1 walks to the front — the lone early stop, the lone refund</text>
  <text x="460" y="330" text-anchor="middle" font-size="11.5" fill="#334155">sorted: 0 + 5 − 0 = 5 ✓  ·  pi-prefix: 3 + 5 − 1 = 7 ✓  ·  reversed: 15 + 5 − 5 = 15 ✓</text>
</svg>`
}

export const blocks41c: Block[] = [
  { kind: 'heading', text: 'What the Census Buys' },
  { kind: 'para', text: 'Stand back and read the seat\'s ledger. The comparison model was named so the census would have a subject; insertion sort was priced so the bill would have a shape; the inversion bridge tied the bill to the input\'s disorder; and the decision tree turned the whole question around — instead of asking how fast any method is, it asked how slow every method must be. The answer, ⌈lg(n!)⌉ ≈ n lg n − 1.44n comparisons, is now the floor of the chapter: mergesort at n = 8 costs 17 against a bound ceiling of 16, one comparison over the best possible — and seat 4.2 locates that single unit honestly.' },
  { kind: 'para', text: 'The bound also gives the chapter its honesty instrument. When seat 4.2 reports quicksort\'s worst case as n(n−1)/2, the decision tree is why that number is a scandal rather than a quirk: the floor is n lg n, the ceiling is quadratic, and the gamble between them is the whole story of the pivot. When seat 4.4 selects an order statistic in linear time, the tree explains the trick\'s boundary too — selection needs only ONE leaf of the sorting tree, the outcome family for a single rank, and the smaller outcome census is exactly what its DP exploits. The tree\'s height is a budget, and every seat after this one spends or escapes it.' },
  { kind: 'callout', tone: 'insight', title: 'Duplicates: where the tree relaxes', text: 'The n! leaf census assumed distinct keys — with duplicates, orderings that differ only in the equal keys\' positions are indistinguishable, the outcome census shrinks, and ⌈lg(n!)⌉ overstates the floor. Our pi-prefix register is the honest witness: its two 1s collapse outcomes, which is part of why insertion\'s bill of 7 sits where it does. The bridge survives untouched — comparisons ≥ inversions never needed distinctness — and that is the operative bound wherever duplicates roam. Seat 4.3\'s counting sort will meet the same relaxation from the other side: equal keys are free to it.' },
  { kind: 'example', title: 'The bridge identity on a fresh five-key register, priced cold', steps: [
    'Take [4, 2, 5, 2, 1] — five keys, one duplicate pair, never walked before in this book.',
    'Count the inversions by position: (4, 2) at 0-1, (4, 2) at 0-3, (4, 1) at 0-4, (2, 1) at 1-4, (5, 2) at 2-3, (5, 1) at 2-4, (2, 1) at 3-4 — seven arcs.',
    'Now, the identity\'s ledger: 7 + (5 − 1) − (front placements after the first). Key 2 (position 1) walks past 4 to the EDGE — front placement. Key 5 stops at 4. The second 2 stops at the first 2. Key 1 walks past 2, 2, 5, 4 to the EDGE — front placement.',
    'So, the prediction: 7 + 4 − 2 = 9 comparisons.',
    'Check by walking: 1 (insert 2 past 4, edge) + 1 (insert 5, stop at 4) + 3 (insert the second 2 past 5 and 4, stop at the first 2) + 4 (insert 1 past 2, 2, 5, 4, edge) = 9. The bridge holds on a register it has never priced — because it is a theorem, not a table.',
  ], answer: '7 inversions + 4 − 2 refunds = 9 comparisons, confirmed by the cold walk.' },
  { kind: 'para', text: 'One more reading before the drill. The census counts COMPARISONS, and comparisons are the model\'s whole economy — but a comparison is also the only act that can be wrong-footed by ignorance about the input. Every method this chapter prices pays its bill with the same coin, which is why their bills are comparable at all. Keep asking, for each register you meet: how many orderings must be distinguished, and how many comparisons does distinguishing them cost? That pair of questions is the chapter\'s census discipline.' },
  { kind: 'para', text: 'The floor also lands in the library\'s wider map. The data-structures sibling book sorts once and searches forever; this chapter prices the ONCE. The database sibling\'s ordered indexes inherit every cost this seat bounds — an index rebuild on a million distinct rows cannot beat 18,488,885 comparisons inside the model, which is exactly why engines lean on order-preserving structures that amortize the bill across writes instead of re-paying it per query. And the algorithms book\'s own later chapters keep the floor as a benchmark: seat 4.2\'s champions are measured against it, seat 4.3\'s escape is defined by leaving its world, and seat 4.4\'s selection is the art of needing only ONE leaf of the sorting tree. A bound, once proven, is the cheapest instrument in the chapter — it prices every method at once, forever.' },
  { kind: 'callout', tone: 'historical', title: 'Where the tree argument comes from', text: 'The decision-tree bound is folklore-shaped but its formal life is young: the outcome-counting argument hardened through the sorting-theory literature of the 1950s-70s (Ford and Johnson\'s tournament analysis, then the information-theoretic framing of the 70s), and Stirling\'s approximation predates it by two centuries (James Stirling, 1730, via the same asymptotic program de Moivre ran). The chapter keeps the citation honest by keeping the arithmetic honest: every gap in the Stirling table above was computed exactly by this run\'s pins engine before the prose was written.' },
  { kind: 'para', text: 'The exam registers read this seat the same way the library does. The GATE CSE sorting block asks the bound as a numerical-answer item — "the minimum comparisons to sort 4 elements" is exactly ⌈lg 4!⌉ = 5 — and asks its shape as an MCQ, where the wrong options are always the two impostors we have priced: n² (insertion\'s ceiling) and n lg n minus the discount (a form the bound never takes at finite n). The UGC-NET and Cambridge 9618 lines ask the bridge identity\'s consequence instead: given a register\'s inversions, the minimum insertion bill. Every one of those items is now derivable from this seat\'s census without a textbook open — which is the whole point of pricing a theorem instead of memorizing one.' },
  { kind: 'para', text: 'A last discipline note. Every number this seat shipped was computed twice: once by the pins engine before prose (the register\'s 7 comparisons, its 3 inversions, the Stirling gaps, the 18,488,885 honesty census) and once again by the chapter verifier after assembly, which re-reads the shipped text and demands the engine\'s values be present verbatim. That double bookkeeping is the library\'s standing law — a number that appears in prose but not in the engine is a rumor, and rumors do not ship. Carry the habit into seats 4.2 through 4.4 as you read them: every bill you are about to see was paid in arithmetic first.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The comparison model\'s census counts —',
      options: [
        'comparisons between keys — the only act in the model that reveals order.',
        'key moves — the shifting and swapping the method performs.',
        'wall-clock seconds of the method\'s execution.',
        'array writes — every cell the method overwrites.',
        'bytes of memory the method touches in total.',
      ],
      answer: 0,
      explain: 'Option A is the model\'s definition: order information enters only through comparisons, so the census counts them. B, D and E price the bookkeeping on top of the bill — real costs, but model-dependent and method-dependent, not the currency of the lower bound. C is the machine\'s clock, which varies with hardware and tells you nothing about the algorithm\'s structure.',
    },
    {
      q: 'Insertion sort on the reversed register [6, 5, 4, 3, 2, 1] costs —',
      options: ['5 comparisons — the n − 1 floor.', '7 comparisons — the pi-prefix\'s bill.', '6 comparisons — one per key.', '10 comparisons — half the pairs.', '15 comparisons — n(n−1)/2, every pair inverted.'],
      answer: 4,
      explain: 'Option E is the ceiling: every pair of the reversed register is inverted, so every key walks the full sorted prefix — 15 comparisons, and the bridge identity confirms it (15 + 5 − 5 = 15, all five late keys taking the front-placement refund). A is the sorted lane\'s floor, B is our pi-prefix register\'s bill, C confuses keys with comparisons, D has no census behind it.',
    },
    {
      q: 'The register [3, 1, 4, 1, 5, 9] carries how many inversions?',
      options: ['1 — the first pair only.', '2 — one per duplicated 1.', '4 — one per small key.', '5 — one per position.', '3 — the pairs (3,1), (3,1), (4,1), counted by position.'],
      answer: 4,
      explain: 'Option E is the engine-checked census: the 3 at position 0 stands before both 1s (positions 1 and 3), and the 4 at position 2 stands before the 1 at position 3 — three inverted pairs, counted by POSITION, which is why the duplicated 1 yields two distinct arcs. A, B and C each miss pairs; D confuses positions with pairs.',
    },
    {
      q: 'The decision-tree bound for four distinct keys reads lg(4!) = 4.5850. The worst-case bill of any comparison sort of four keys is at least —',
      options: ['4 — the floor of the log\'s integer part.', '5 — the ceiling ⌈4.5850⌉, and the optimal tree meets it.', '6 — the next even number up.', '4.5850 comparisons as a fractional bill.', '24 — the leaf count itself.'],
      answer: 1,
      explain: 'Option B: comparisons come in whole units, so the bill is at least the ceiling of the bound — 5 — and the optimal four-key tree achieves exactly 5 on every path. A truncates the bound and forgets the ceiling; C invents a parity rule; D is the honest real number but a real sort cannot pay 0.585 of a comparison; E confuses the leaf census with the height.',
    },
    {
      q: 'The decision-tree lower bound for sorting n DISTINCT keys states that every comparison sort\'s worst case is at least —',
      options: ['n lg n exactly, achieved by every method.', 'n², because all pairs must meet.', 'n!/2 comparisons, half the outcome census.', 'lg(n!) — the ceiling ⌈lg(n!)⌉ in whole comparisons.', '(n−1)², the shifted pair census.'],
      answer: 3,
      explain: 'Option D is the theorem: n! outcomes force tree height ≥ lg(n!), rounded up to a whole bill. A states the SHAPE (Stirling) as an identity no method meets exactly; B is insertion\'s ceiling, not the floor; E invents a formula the census does not support; C halves the outcome census for no reason — the tree needs all n! leaves.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises — the sorting census', sets: [
    { level: 'L1', questions: [
      {
        q: 'Price insertion sort on the two-key register [2, 1] — the smallest inverted register there is — and verify the bridge identity on it.',
        solution: [
          'Take the walk: key 2 is born with the prefix (0 comparisons); insert 1 — compare with 2, shift, hit the left edge. One comparison.',
          'So, the bill is 1, and the register reads [1, 2].',
          'Check the identity: inversions of [2, 1] = 1; the tax n − 1 = 1; front placements after the first = 1 (the 1 walks all the way). So 1 + 1 − 1 = 1 — exact.',
          'Hence the smallest ledger in the chapter already carries the whole bridge: one arc, one refund, one comparison.',
        ],
        answer: '1 comparison; the identity 1 + 1 − 1 = 1 holds exactly.',
      },
      {
        q: 'Compute lg(5!) exactly to four decimals and give the whole-comparison ceiling. Why is 6 not a legal worst case for a five-key comparison sort?',
        solution: [
          'Take the product: 5! = 120, and lg 120 ≈ 6.9069 (engine value).',
          'So, the ceiling is ⌈6.9069⌉ = 7 — the bound any five-key comparison sort must meet.',
          'Check why 6 fails: a tree of height 6 carries at most 2⁶ = 64 leaves, but 5! = 120 orderings demand 120 leaves — 64 short.',
          'Hence six comparisons cannot distinguish five keys\' orderings; 7 is the floor, and the census is the reason.',
        ],
        answer: 'lg(5!) ≈ 6.9069, ceiling 7 — height 6 carries only 64 leaves against 120 outcomes.',
      },
      {
        q: 'Count the inversions of [2, 1, 4, 3] by listing the inverted pairs, and predict insertion sort\'s bill on it before walking it.',
        solution: [
          'Take the pairs: positions 0-1 carry (2, 1) — inverted; positions 0-2 carry (2, 4) — ordered; positions 0-3 carry (2, 3) — ordered; positions 1-2 carry (1, 4) — ordered; positions 1-3 carry (1, 3) — ordered; positions 2-3 carry (4, 3) — inverted.',
          'So, the census: two inversions, (2, 1) and (4, 3).',
          'Check the prediction: 2 + (4 − 1) − 0 early stops = 5 comparisons — no key walks to the front, so no refund.',
          'Hence the walk confirms: 1 (insert 1 past 2) + 1 (insert 4) + 3 (insert 3 past 4 and 2, stopping at 1) = 5, as the bridge said.',
        ],
        answer: '2 inversions; the bill 5, predicted by 2 + 3 − 0 and confirmed by the walk.',
      },
      {
        q: 'A colleague proposes measuring sorting methods in wall-clock seconds "because that is what users feel". Give the two census objections.',
        solution: [
          'Take the first objection: seconds are machine facts, not algorithm facts — the same method bills differently on different hardware, clocks, caches and compilers, so the number measures the LAB, not the method.',
          'Now, the second: the lower bound we just proved is a theorem about COMPARISONS — lg(n!) — and no theorem about seconds can exist, because seconds inherit every machine\'s noise.',
          'So, the census discipline: count comparisons for the theory, then price moves, writes and cache behavior as engineering riders on top.',
          'Hence the model is not a limitation but the only ground where "no method can be faster" can be PROVEN.',
        ],
        answer: 'Seconds measure the machine; comparisons carry the theorem — the bound lives only in the model\'s currency.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Walk insertion sort on [3, 1, 4, 1, 5, 9] key by key, produce the comparison ledger, and audit it against the inversion bridge identity.',
        solution: [
          'Take the register and walk: key 3 scans nothing (0); insert 1 — one comparison, walk to the front; insert 4 — one comparison, stop at 3; insert the second 1 — three comparisons (past 4, past 3, stop at the first 1); insert 5 — one comparison; insert 9 — one comparison.',
          'So, the ledger reads 0 + 1 + 1 + 3 + 1 + 1 = 7, and the register ends [1, 1, 3, 4, 5, 9].',
          'Check the audit: inversions = 3 (the arcs (3,1) at 0-1, (3,1) at 0-3, (4,1) at 2-3); the tax n − 1 = 5; early stops = 1 (the second 1 hits the edge). 3 + 5 − 1 = 7 — the bridge and the walk agree.',
          'Hence the bill is verified twice: once by the scan, once by the identity — the chapter\'s preferred proof shape.',
        ],
        answer: '7 comparisons; the identity 3 + 5 − 1 = 7 audits it exactly.',
        figures: [
          {
            caption: 'The inversion strip for the audit: the three arcs of [3, 1, 4, 1, 5, 9] and the identity ledger 3 + 5 − 1 = 7 beneath.',
            svg: alg41InversionStripSolSvg(),
          },
        ],
      },
      {
        q: 'Sort {a, b, c} = {5, 2, 8} with the three-key optimal walk — a : b, loser : c, survivors — and confirm the bill sits between the bound\'s floor and its worst case.',
        solution: [
          'Take the first comparison: a : b = 5 : 2 → a > b, the loser is b.',
          'Now, the loser meets c: b : c = 2 : 8 → b < c. Survivors: a and c.',
          'Check the survivors: a : c = 5 : 8 → a < c. The chain assembles: b (2) < a (5) < c (8).',
          'Hence the bill: three comparisons, the worst-case path of the optimal tree — the floor ⌈lg 6⌉ = 3 met, and the depth-2 fast paths (drawn in the tree panel) are the reward registers that finish early.',
        ],
        answer: '3 comparisons → [2, 5, 8]; the ⌈lg 3!⌉ = 3 floor met on the worst path.',
        figures: [
          {
            caption: 'The three-key optimal tree: six leaves, two depth-2 fast paths, four depth-3 paths — the walk above traveled the b:c then a:c side.',
            svg: alg41ThreeKeyTreeSolSvg(),
          },
        ],
      },
      {
        q: 'Verify the bridge identity on the reversed lane [6, 5, 4, 3, 2, 1]: count its inversions by formula, apply the identity, and reconcile the refund.',
        solution: [
          'Take the inversion census by formula: the reversed register of 6 keys carries every pair inverted — n(n−1)/2 = 15.',
          'So, the identity: comparisons = 15 + (6 − 1) − (front placements after the first) = 15 + 5 − 5.',
          'Check the refund: every late key (5, 4, 3, 2, 1) walks the entire prefix and stops at the EDGE — five front placements, five refunds — and the scan bill lands at exactly 15.',
          'Hence the identity\'s power: on the maximally disordered lane the tax cancels itself, and the bill collapses to the pure inversion count — the sort pays for the arcs and nothing else.',
        ],
        answer: '15 inversions; 15 + 5 − 5 = 15 — the tax fully refunded by the five front placements.',
      },
      {
        q: 'The four-key optimal tree: how many outcomes must its leaves carry, what height does the census force, and why does a 4-comparison worst case fail?',
        solution: [
          'Take the leaf census: 4 distinct keys → 4! = 24 orderings, all of which must be reachable as leaves.',
          'So, the height bound: a binary tree of height 4 carries at most 2⁴ = 16 leaves — sixteen is short of twenty-four, so height 4 is impossible.',
          'Check the next rung: height 5 carries up to 32 leaves ≥ 24 — legal, and lg(4!) = 4.5850 confirms the ceiling 5.',
          'Hence the optimal four-key sort pays exactly 5 on every path (the chapter\'s drawn tree), and the census explains both the failure at 4 and the success at 5.',
        ],
        answer: '24 leaves; height ≥ 5 (16 < 24 at height 4); the optimal tree walks 5 everywhere.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Prove the height bound: every comparison sort of n distinct keys has worst case ≥ ⌈lg(n!)⌉. Structure the proof as outcome census → leaf census → logarithm, and state where DISTINCTNESS is used.',
        solution: [
          'Take the outcome census: n distinct keys admit n! orderings, and a sorting method must announce the right one for each — so its execution tree needs ≥ n! leaves (two orderings sharing a leaf would make the method lie in one of them).',
          'Now, the leaf census: each internal node is one comparison with two outcomes, so a tree of height h carries ≤ 2ʰ leaves.',
          'So, chain the two: n! ≤ 2ʰ gives h ≥ lg(n!) — and since the worst case is the deepest root-to-leaf path, the worst-case bill ≥ ⌈lg(n!)⌉ in whole comparisons.',
          'Check where distinctness enters: it builds the n! outcome count. With duplicated keys, orderings differing only in equal keys\' positions are indistinguishable, the outcome census shrinks below n!, and the bound relaxes — exactly the pi-prefix honesty the body priced.',
          'Hence the theorem, with its hypothesis honored: the floor is a floor FOR DISTINCT KEYS, and the bridge (comparisons ≥ inversions) is the distinctness-free bound that keeps working when duplicates arrive.',
        ],
        answer: 'n! outcomes ≤ 2ʰ leaves ⟹ h ≥ lg(n!); distinctness builds the n! census.',
      },
      {
        q: 'The duplicate-key honesty: for the register [1, 1, 2] compute how many DISTINCT output arrangements a sort must distinguish (orderings that differ only in swapping the equal 1s count once), and explain why ⌈lg 3!⌉ = 3 overstates the floor here.',
        solution: [
          'Take the outcome census: three keys give 3! = 6 raw orderings, but the two 1s are identical — swapping their positions changes nothing observable.',
          'So, the distinct outcomes: the 2 can sit after position 1\'s pair, between the 1s, or before both — three distinguishable arrangements, not six.',
          'Check the bound: lg 3 = 1.585 → the ceiling 2 — TWO comparisons suffice to distinguish the three outcomes, against the distinct-key floor of ⌈lg 6⌉ = 3.',
          'Hence the honesty: duplicates merge leaves, the tree relaxes, and the relaxation is lawful — while the inversion bridge (unaffected by duplicates) still prices any actual disorder the register carries.',
        ],
        answer: '3 distinguishable outcomes; the true floor is ⌈lg 3⌉ = 2 — ⌈lg 6⌉ = 3 overstates it.',
      },
      {
        q: 'Design a 5-comparison sort of four keys: state the first three comparisons of the optimal tree, justify each by the keys it leaves untouched, and show one root-to-leaf path in full.',
        solution: [
          'Take the opening: compare a : b — the ranked pair and the two untouched keys c, d.',
          'Now, the design\'s hinge: the second comparison is c : d — rank the OTHER pair, because it shares no information with a : b (comparing either of c or d against a or b first would leave a half-ranked tree and waste a comparison).',
          'So, after two comparisons the tree holds two ranked pairs {a<b or b<a} and {c<d or d<c}; the third comparison joins them — on the a<b, c<d branch, compare a : c, the two pair-minimums.',
          'Check the path a<b, c<d, a<c fully: a and c ranked (a < c); then d meets the order (d vs c, then d vs b or a as needed — the tree\'s depth-3 nodes above), and b closes the chain; five comparisons total, every path the same length.',
          'Hence the design law the bound explains: the optimal tree is REGULAR because 24 outcomes demand a nearly full binary tree — every path 5 edges, no early depth anywhere.',
        ],
        answer: 'a:b, then c:d, then the join a:c — a regular 5-deep tree meeting lg(4!) = 4.585 → 5.',
      },
      {
        q: 'The model-shift essay: price lg(10⁶!) ≈ 18,488,885 comparisons against a counting sort\'s ~10⁶ key touches, and argue why the escape is lawful rather than a violation of the bound.',
        solution: [
          'Take the comparison world: the decision-tree theorem forces ≥ lg(10⁶!) ≈ 18,488,885 comparisons to order a million DISTINCT keys — the tree must carry 10⁶! leaves and its height is the law.',
          'Now, the counting sort: it never asks "is key x smaller than key y" — it reads each key\'s VALUE and uses it as an array address, incrementing a census cell.',
          'Check the lawfulness: the theorem\'s hypothesis is the comparison model — order information flows only through comparisons. The counting sort obtains order information from the keys\' VALUES directly, an operation the model does not contain, so the theorem\'s conclusion simply does not reach it.',
          'So, the price of the escape: counting pays k census cells (the value range) and Θ(n + k) touches — the range must be small and the keys must BE array-addressable integers; the escape trades the comparison floor for a range assumption.',
          'Hence the essay\'s verdict: 18.5M against 1M is not a paradox but a boundary — the bound rules its world absolutely, and seat 4.3\'s families live lawfully outside it.',
        ],
        answer: '18,488,885 comparisons vs ~10⁶ touches — lawful because value-reading lies outside the comparison model.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// seat 42 part part-alg42-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.2 ‘Mergesort and Quicksort    */
/*  Honestly’ — part A: the opening and the mergesort census. The      */
/*  honest spine is the thesis of the whole seat: mergesort sells a    */
/*  guarantee, quicksort sells a gamble, and this seat prices both     */
/*  EXACTLY — to the unit comparison, on witnesses we walk by hand.    */
/*  Figure builder: alg42MergeLedgerSvg (the [5, 2, 8, 1] split tree   */
/*  with per-node merge bills, total 5 boxed).                         */
/* ------------------------------------------------------------------ */

/* Body figure — the mergesort ledger: the split tree of the witness
   [5, 2, 8, 1] with each internal node's n − 1 merge bill shown, the
   three bills summed to 5 in a boxed total, and the ch.3 annotation
   strip at the bottom. Absolute coordinates, DLD slate palette. */
function alg42MergeLedgerSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The mergesort ledger for the witness five two eight one. The root run of size four splits into two runs of size two, each of those splits into two leaves of size one. Each internal node bills n minus 1 for its merge: the root bills 3, each size-two node bills 1, the four leaves bill 0. The total is 1 plus 1 plus 3 equals 5 comparisons, boxed, and that 5 is exactly C of 4, the engine-exact merge census at size four. The annotation strip reminds the reader that the chapter 3 split tree has become an invoice." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MERGESORT LEDGER — [5, 2, 8, 1] PRICED AT 5 COMPARISONS</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">every internal node bills n − 1 for its merge; every leaf bills 0</text>
  <line x1="500" y1="108" x2="320" y2="150" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="500" y1="108" x2="680" y2="150" stroke="#94a3b8" stroke-width="1.4"/>
  <rect x="400" y="60" width="200" height="48" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="500" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">run [5, 2, 8, 1] · size 4</text>
  <text x="500" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">merge bill: 4 − 1 = 3</text>
  <line x1="320" y1="198" x2="255" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="320" y1="198" x2="385" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="680" y1="198" x2="615" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="680" y1="198" x2="745" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <rect x="230" y="150" width="180" height="48" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="320" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">run [5, 2] · size 2</text>
  <text x="320" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">merge bill: 2 − 1 = 1</text>
  <rect x="590" y="150" width="180" height="48" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="680" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">run [8, 1] · size 2</text>
  <text x="680" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">merge bill: 2 − 1 = 1</text>
  <rect x="220" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="255" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[5]</text>
  <rect x="350" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="385" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[2]</text>
  <rect x="580" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="615" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[8]</text>
  <rect x="710" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="745" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[1]</text>
  <text x="255" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <text x="385" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <text x="615" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <text x="745" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <rect x="390" y="306" width="220" height="40" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="500" y="331" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">1 + 1 + 3 = 5 comparisons</text>
  <text x="500" y="366" text-anchor="middle" font-size="11.5" fill="#334155">C(4) = 5 — the exact census at size four</text>
  <text x="70" y="316" font-size="12.5" font-weight="700" fill="#7c3aed">the ch.3 tree, now an invoice:</text>
  <text x="70" y="334" font-size="12" fill="#334155">the split tree you learned to draw</text>
  <text x="70" y="352" font-size="12" fill="#334155">becomes a bill you can sum to</text>
  <text x="70" y="370" font-size="12" fill="#334155">the unit comparison</text>
  <text x="500" y="388" text-anchor="middle" font-size="12" fill="#64748b">annotation strip — three facts the ledger fixes: the split is forced (2 + 2), the merge bills are forced (n − 1),</text>
  <text x="500" y="406" text-anchor="middle" font-size="12" fill="#64748b">so the total 5 is forced — no input, lucky or cruel, can move it; and at 8 keys the same ledger sums to 17,</text>
  <text x="500" y="424" text-anchor="middle" font-size="12" fill="#64748b">which is exactly n lg n − n + 1 at the power of two — the closed form the derivation below earns</text>
</svg>`
}

export const blocks42a: Block[] = [
  {
    kind: 'heading',
    text: 'Two champions, one honest ledger',
  },
  {
    kind: 'para',
    text: 'Chapter 3 taught you to trust divide-and-conquer: split the problem, conquer the halves, combine — and watch the recurrence collapse the cost. Chapter 4 has been pricing that trust all along, seat by seat, and this seat closes the sorting stage with its two champions: **mergesort** and **quicksort**. They deserve a joint chapter because they are twins with opposite temperaments. Mergesort splits every input exactly in half — $\\lfloor n/2 \\rfloor$ and $\\lceil n/2 \\rceil$ — no matter what the data looks like, so its bill is predictable to the unit comparison. Quicksort lets the *data* choose its splits, through the pivot, so its bill is a wager: brilliant on most inputs, quadratic on the cruel ones. The promise and the gamble. This seat prices both, honestly, and refuses to blur the difference between them.',
  },
  {
    kind: 'para',
    text: 'What does *honestly* mean here? It means three disciplines the previous seats have drilled. First, **exact censuses**: not $\\Theta(n \\lg n)$ as a slogan but $C(n) = 17$ at eight keys, computed and counted. Second, **walk witnesses**: every formula in this lesson is dramatized on a small array you can trace by hand — $[5, 2, 8, 1]$ for mergesort, $[3, 6, 1, 7, 2]$ for quicksort — so the abstract recurrence touches ground. Third, **the honesty of the asymptotic**: where a clean statement like $1.39\\,n \\lg n$ is only true *in the limit*, we will say so in exactly those words, and we will show the finite-$n$ correction that is still being paid at $n = 500$. Every number you are about to read is engine-verified; your job is to re-derive each one by hand, because the exam bench prices the derivation, not the memory.',
  },
  {
    kind: 'para',
    text: 'The stakes of the comparison are worth naming before any arithmetic. If you only remember slogans, mergesort and quicksort look like the same algorithm wearing different hats: both divide, both conquer, both combine, both land in $\\Theta(n \\lg n)$ on average. The honest ledger says otherwise. Mergesort\'s *worst* case is its *every* case — the split is structural, so no input can hurt it. Quicksort\'s worst case is quadratic, $n(n-1)/2$ comparisons — worse than the naive sorts of seat 4.1 on that measure — and its salvation is a probabilistic argument, the pivot-rank recursion priced in the middle of this lesson. Between those two facts sits the whole engineering culture of sorting: why libraries ship hybrids, why random pivots exist, why the guarantee has a market price. Price first, culture second.',
  },
  {
    kind: 'heading',
    text: 'Mergesort: the bill you can predict',
  },
  {
    kind: 'para',
    text: 'The mechanism takes one paragraph because chapter 3 already built it. Mergesort splits an $n$-key run into a left run of $\\lfloor n/2 \\rfloor$ keys and a right run of $\\lceil n/2 \\rceil$ keys, sorts each by the same recipe, then **merges** the two sorted runs into one. The merge is the only place comparisons happen: walking both runs left to right, it repeatedly compares the two front keys and emits the smaller — and a merge of two runs with $a$ and $b$ keys total bills *at most* $a + b - 1$ comparisons, because every comparison emits one key and the last key is emitted for free. At top level that is $n - 1$; deeper levels bill their own smaller $n - 1$s. The census writes itself.',
  },
  {
    kind: 'equation',
    latex: 'C(n) = C(\\lfloor n/2 \\rfloor) + C(\\lceil n/2 \\rceil) + (n-1), \\qquad C(1) = 0',
    note: 'the exact comparison census: two recursive halves plus the top-level merge bill n − 1. No floors are fudged and no base is waved at — every term is literal.',
  },
  {
    kind: 'para',
    text: 'One recurrence, but two regimes hide inside it, and the honest analyst keeps them separate. When $n$ is a **power of two**, every split is exact — $n/2$ and $n/2$ all the way down — and the recurrence unrolls into a closed form worth memorizing: $C(n) = n \\lg n - n + 1$. When $n$ is **not** a power of two, the floors and ceilings bite and the closed form blurs by a small amount; the recurrence itself remains the exact law. The derivation below earns the power-of-two form the substitution way; the table after the figure gives the exact engine values for every size from 2 through 8, pretty splits and awkward ones alike.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 1. The power-of-two census: C(n) = n lg n − n + 1',
    statement: 'For $n$ a power of two, unroll $C(n) = 2\\,C(n/2) + (n-1)$ level by level and sum the ledger.',
    steps: [
      {
        label: 'Level 0',
        formula: 'n - 1',
        explanation: 'The top merge bills n − 1 — the whole run passes through one merge, each comparison emitting one key and the final key free.',
      },
      {
        label: 'Level 1',
        formula: '2 \\cdot \\left(\\frac{n}{2} - 1\\right) = n - 2',
        explanation: 'Two merges of half-size runs, each billing n/2 − 1; the level total is n − 2. The ledger does not shrink as fast as the tree method intuition suggests.',
      },
      {
        label: 'Level j',
        formula: '2^{j}\\left(\\frac{n}{2^{j}} - 1\\right) = n - 2^{j}',
        explanation: 'The general row: 2 to the j merges of size n over 2 to the j. Every row of this ledger is n minus the number of nodes on the row — the combine spreads work, the nodes discounts it.',
      },
      {
        label: 'Sum the rows',
        formula: 'C(n) = n \\cdot \\lg n - \\left(1 + 2 + \\ldots + \\frac{n}{2}\\right)',
        explanation: 'There are lg n rows (merge sizes n down to 2); the n-parts contribute n·lg n, and the discounts are the node counts 1 + 2 + … + n/2 — a geometric sum worth exactly n − 1.',
      },
      {
        label: 'Collect',
        formula: 'C(n) = n\\lg n - (n - 1) = n\\lg n - n + 1',
        explanation: 'Check it at n = 2: 2·1 − 2 + 1 = 1, the single comparison of one merge. Check at n = 8: 24 − 8 + 1 = 17 — the flagship exact value of the ladder.',
      },
    ],
    result: '$C(n) = n \\lg n - n + 1$ for powers of two: $C(2) = 1$, $C(4) = 5$, $C(8) = 17$, $C(16) = 49$, $C(32) = 129$ — every one engine-exact.',
  },
  {
    kind: 'para',
    text: 'Read the ladder of values once, slowly, because it is the guarantee made concrete: at 2 keys mergesort bills $1$ comparison; at 4, $5$; at 8, $17$; at 16, $49$; at 32, $129$. The growth from 17 to 49 to 129 is the linearithmic voice you learned to hear in chapter 2 — each doubling of $n$ a bit more than doubles-plus the bill, the $n \\lg n$ term flexing. And notice what is *absent* from that sentence: any mention of the input\'s order. Sorted, reversed, scrambled — the splits are structural, the merges are forced, and the bill does not move. That is what a guarantee is.',
  },
  {
    kind: 'figure',
    caption: 'The mergesort ledger on the witness [5, 2, 8, 1]: the split tree of chapter 3 turned into an invoice, each internal node stamped with its n − 1 merge bill, the three bills boxed at 5.',
    svg: alg42MergeLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'The figure deserves a slow read because it is the template for every census in this seat. The root run of four keys splits into two runs of two — the split is forced, no judgment involved. Each size-two run pays a merge bill of $2 - 1 = 1$; the root pays $4 - 1 = 3$; the four leaves pay nothing, being already sorted by the definition of a one-key run. Sum the invoice: $1 + 1 + 3 = 5$, which is exactly $C(4)$ from the derivation. In chapter 3 you drew this tree to *explain* a recurrence; here it *prices* one — the same picture, a harder use, and the discipline of stamping every node with its bill is what keeps exact censuses honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The full merge walk on [5, 2, 8, 1], merge bill by merge bill',
    steps: [
      'Take the witness [5, 2, 8, 1] and split it structurally: left run [5, 2], right run [8, 1]; then [5, 2] splits into [5] and [2], and [8, 1] splits into [8] and [1] — three internal nodes, four leaves, the picture of Figure 1.',
      'So, merge one: [5] with [2]. One front-to-front comparison — 5 versus 2 — emits 2, then 5 follows for free. Bill: 1 comparison. Left run becomes [2, 5].',
      'Now, merge two: [8] with [1]. Identical shape: 8 versus 1 emits 1, then 8 follows free. Bill: 1 comparison. Right run becomes [1, 8].',
      'Check the final merge: [2, 5] against [1, 8]. Comparison 1: 2 versus 1 — take 1. Comparison 2: 2 versus 8 — take 2. Comparison 3: 5 versus 8 — take 5. The left run is now exhausted, so 8 is appended free. Bill: 3 comparisons; output [1, 2, 5, 8].',
      'Hence the total: 1 + 1 + 3 = 5 comparisons, matching C(4) = 5 exactly — and notice the last merge paid its full a + b − 1 = 3, the worst of its two possible bills (2 or 3 for a 2-plus-2 merge); mergesort\'s guarantee covers the sum, and this witness happened to pay top price at the top merge.',
    ],
    answer: 'The witness [5, 2, 8, 1] sorts in exactly 5 comparisons: merge bills 1, 1, and 3, summed by the ledger of Figure 1.',
  },
  {
    kind: 'table',
    head: ['n', 'C(n) exact', 'split shape', 'what the row teaches'],
    rows: [
      ['2', '1', '1 + 1', 'the base merge: one comparison, the +1 in the closed form'],
      ['3', '3', '1 + 2', 'first awkward split — the ceiling run does the extra work'],
      ['4', '5', '2 + 2', 'power of two: 4·2 − 4 + 1 = 5, the closed form lands exactly'],
      ['5', '8', '2 + 3', 'an odd child appears; the recurrence absorbs it without fuss'],
      ['6', '11', '3 + 3', 'two odd halves merge cleanly — C(6) = 2·C(3) + 5 = 11'],
      ['7', '14', '3 + 4', 'the most ragged small split, yet the bill stays near n lg n'],
      ['8', '17', '4 + 4', 'power of two: 8·3 − 8 + 1 = 17 — the flagship exact value'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The odd sizes are not rounding errors',
    text: 'Resist the temptation to treat C(3) = 3, C(5) = 8, C(6) = 11, C(7) = 14 as approximations to something prettier. They are exact, and they are the honest face of the recurrence: mergesort does not get to choose its splits, so when n is odd the floor half and the ceiling half simply differ by one, and the census tracks the difference precisely. The exam bench will hand you odd sizes on purpose. Answer from the recurrence — C(6) = C(3) + C(3) + 5 = 3 + 3 + 5 = 11 — and never from a rounded closed form.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'comparison census', def: 'the exact count of key-to-key comparisons an algorithm makes on an input of size n — for mergesort the census C(n) satisfies C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1) with C(1) = 0.' },
      { term: 'merge bill', def: 'the comparison cost of one merge: at most a + b − 1 for runs of a and b keys, because each comparison emits one key and the final key is emitted free; the top-level merge of mergesort bills exactly n − 1 comparisons of work at most, and the census charges n − 1.' },
      { term: 'structural split', def: 'a split determined by n alone, not by the data — mergesort\'s ⌊n/2⌋ / ⌈n/2⌉ split is structural, which is precisely why its bill cannot be pushed around by any input.' },
      { term: 'power-of-two closed form', def: 'for n a power of two the census collapses to C(n) = n lg n − n + 1: 1, 5, 17, 49, 129 at n = 2, 4, 8, 16, 32 — the exact spine of the linearithmic guarantee.' },
      { term: 'walk witness', def: 'a small array traced by hand so a formula touches ground — this seat\'s witnesses are [5, 2, 8, 1] for mergesort (5 comparisons) and [3, 6, 1, 7, 2] for quicksort (6 comparisons).' },
      { term: 'guarantee', def: 'a bill that no input can inflate — mergesort sells one; the rest of this seat exists to show what quicksort sells instead, and what it costs.' },
    ],
  },
  {
    kind: 'para',
    text: 'One habit to carry into the next part: the guarantee was *cheap* to prove. It cost one structural observation — the split ignores the data — plus one honest ledger. The entire drama of quicksort is that it gives up exactly that structural observation, in exchange for speed the guarantee never offered: smaller constants, in-place partitioning, cache behavior. Whether the trade is worth it is not a moral question but a priced one, and pricing it is the business of the next part. Keep Figure 1 in your head as the control: an invoice where every node\'s bill is forced before the first key is even looked at.',
  },
]

// ---------------------------------------------------------------------------
// seat 42 part part-alg42-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.2 — part B: quicksort,        */
/*  priced honestly. The Lomuto walk on the witness, the cane-tree     */
/*  worst case n(n−1)/2, the balanced best, and the average-case       */
/*  repair: the pivot-rank DP, its closed form 2(n+1)H_n − 4n, and     */
/*  the finite-n honesty (ratio 0.773 at n = 500).                     */
/*  Figure builders: alg42QuicksortGambleSvg (three lanes, bills       */
/*  15 / 6 / 13) and alg42HarmonicCurveSvg (A(n)/n engine points).     */
/* ------------------------------------------------------------------ */

/* Body figure — the gamble panel: three input lanes with their
   partition-tree shapes (cane / witness / balanced) and the bills
   15 / 6 / 13 beside them. Absolute coordinates, slate palette. */
function alg42QuicksortGambleSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The quicksort gamble panel: three input lanes. Lane one, six sorted keys, every partition strips one key, the partition tree is a cane, and the bill is 15 comparisons, the quadratic worst case at n equals 6. Lane two, the witness three six one seven two of five keys, whose partitions bill 4 then 1 and 1, six comparisons in all. Lane three, eight keys with pivots landing mid-run, a balanced partition tree billed at 13, the best-case bill at n equals 8. Same algorithm, three fates; the split shape sets the total." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE QUICKSORT GAMBLE — SAME ALGORITHM, THREE FATES</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the partition scan is honest (n − 1 comparisons); the split shape decides the total</text>
  <rect x="40" y="60" width="290" height="310" rx="10" fill="#e2e8f0" opacity="0.45"/>
  <text x="185" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">LANE 1 · SORTED INPUT</text>
  <text x="185" y="102" text-anchor="middle" font-size="11.5" fill="#334155">[1, 2, 3, 4, 5, 6] · six keys</text>
  <line x1="180" y1="130" x2="180" y2="238" stroke="#dc2626" stroke-width="1.4"/>
  <rect x="164" y="118" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="164" y="148" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="164" y="178" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="164" y="208" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <text x="218" y="133" font-size="11.5" fill="#334155">pivot 6: splits 5 | 0</text>
  <text x="218" y="163" font-size="11.5" fill="#334155">pivot 5: splits 4 | 0</text>
  <text x="218" y="193" font-size="11.5" fill="#334155">pivot 4: splits 3 | 0</text>
  <text x="218" y="223" font-size="11.5" fill="#334155">the cane continues…</text>
  <rect x="85" y="252" width="200" height="48" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>
  <text x="185" y="273" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">bill 15</text>
  <text x="185" y="291" text-anchor="middle" font-size="11.5" fill="#334155">W(6) = 6·5/2 — the cane tree</text>
  <text x="185" y="318" text-anchor="middle" font-size="11.5" fill="#64748b">every pivot is the current maximum:</text>
  <text x="185" y="334" text-anchor="middle" font-size="11.5" fill="#64748b">each partition bills n − 1 and strips one key</text>
  <rect x="355" y="60" width="290" height="310" rx="10" fill="#e2e8f0" opacity="0.45"/>
  <text x="500" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">LANE 2 · THE WITNESS</text>
  <text x="500" y="102" text-anchor="middle" font-size="11.5" fill="#334155">[3, 6, 1, 7, 2] · five keys</text>
  <line x1="500" y1="140" x2="445" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="500" y1="140" x2="555" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <rect x="478" y="118" width="44" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="500" y="133" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">5 keys</text>
  <rect x="423" y="180" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="445" y="195" text-anchor="middle" font-size="11.5" fill="#334155">1 key</text>
  <rect x="533" y="180" width="44" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="555" y="195" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">3 keys</text>
  <line x1="555" y1="202" x2="528" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="555" y1="202" x2="582" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="506" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="528" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1 key</text>
  <rect x="560" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="582" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1 key</text>
  <rect x="400" y="276" width="200" height="48" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="500" y="297" text-anchor="middle" font-size="14" font-weight="700" fill="#2563eb">bill 6</text>
  <text x="500" y="315" text-anchor="middle" font-size="11.5" fill="#334155">partition 4, then 1 + 1</text>
  <text x="500" y="342" text-anchor="middle" font-size="11.5" fill="#64748b">pivot 2 lands at rank two:</text>
  <text x="500" y="358" text-anchor="middle" font-size="11.5" fill="#64748b">[1, 2, 3, 6, 7] after the last partition</text>
  <rect x="670" y="60" width="290" height="310" rx="10" fill="#e2e8f0" opacity="0.45"/>
  <text x="815" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">LANE 3 · THE BALANCED DRAW</text>
  <text x="815" y="102" text-anchor="middle" font-size="11.5" fill="#334155">eight keys · pivots land mid-run</text>
  <line x1="815" y1="142" x2="760" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="815" y1="142" x2="870" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="760" y1="204" x2="735" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="760" y1="204" x2="785" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="870" y1="204" x2="845" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="870" y1="204" x2="895" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="793" y="122" width="44" height="22" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>
  <text x="815" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">8 keys</text>
  <rect x="738" y="180" width="44" height="22" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.3"/>
  <text x="760" y="195" text-anchor="middle" font-size="11.5" fill="#334155">3 keys</text>
  <rect x="848" y="180" width="44" height="22" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.3"/>
  <text x="870" y="195" text-anchor="middle" font-size="11.5" fill="#334155">4 keys</text>
  <rect x="713" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="735" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1</text>
  <rect x="763" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="785" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1</text>
  <rect x="823" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="845" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1</text>
  <rect x="873" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="895" y="247" text-anchor="middle" font-size="11.5" fill="#334155">2</text>
  <rect x="715" y="276" width="200" height="48" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
  <text x="815" y="297" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">bill 13</text>
  <text x="815" y="315" text-anchor="middle" font-size="11.5" fill="#334155">B(8) = 7 + B(3) + B(4) = 13</text>
  <text x="815" y="342" text-anchor="middle" font-size="11.5" fill="#64748b">the best case — a luck dividend,</text>
  <text x="815" y="358" text-anchor="middle" font-size="11.5" fill="#64748b">not a promise</text>
  <text x="500" y="396" text-anchor="middle" font-size="12" fill="#64748b">annotation strip — mergesort bills every input like lane three and calls it a guarantee; quicksort rolls for the split on every recursive call,</text>
  <text x="500" y="414" text-anchor="middle" font-size="12" fill="#64748b">and lane one is not a rare accident: sorted or nearly-sorted files — the common case in practice — produce the cane. The honest question,</text>
  <text x="500" y="430" text-anchor="middle" font-size="12" fill="#64748b">priced in the sections below: what does the typical roll cost, and what exactly do we mean by typical?</text>
</svg>`
}

/* Body figure — the harmonic climb: A(n)/n at the engine points
   n = 2, 4, 8, 16, 32, 64 with the dashed asymptote direction and
   the honest finite-n annotation. */
function alg42HarmonicCurveSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The average comparisons per key, A of n over n, plotted at the engine points: n equals 2 gives 0.5000, n equals 4 gives 1.2083, n equals 8 gives 2.1152, n equals 16 gives 3.1840, n equals 32 gives 4.3706, n equals 64 gives 5.6360. The dots climb along a dashed asymptote of slope about 1.39 per doubling step, and the honest annotation states that 1.39 n log n is asymptotic only: the minus 4 minus 2 gamma times n correction term is still priced at n equals 500, where the ratio to the lead term is 0.773." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">A(n)/n — THE HARMONIC CLIMB, ENGINE POINTS ONLY</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">comparisons per key at n = 2, 4, 8, 16, 32, 64; the dashed line is the asymptote the dots chase</text>
  <line x1="100" y1="310" x2="900" y2="310" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="280" x2="900" y2="280" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="250" x2="900" y2="250" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="220" x2="900" y2="220" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="190" x2="900" y2="190" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="160" x2="900" y2="160" stroke="#e2e8f0" stroke-width="1"/>
  <text x="88" y="314" text-anchor="end" font-size="11" fill="#94a3b8">1</text>
  <text x="88" y="284" text-anchor="end" font-size="11" fill="#94a3b8">2</text>
  <text x="88" y="254" text-anchor="end" font-size="11" fill="#94a3b8">3</text>
  <text x="88" y="224" text-anchor="end" font-size="11" fill="#94a3b8">4</text>
  <text x="88" y="194" text-anchor="end" font-size="11" fill="#94a3b8">5</text>
  <text x="88" y="164" text-anchor="end" font-size="11" fill="#94a3b8">6</text>
  <line x1="100" y1="60" x2="100" y2="340" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="100" y1="340" x2="900" y2="340" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="100" y1="298" x2="900" y2="91" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/>
  <text x="150" y="104" font-size="12" font-weight="700" fill="#d97706">the asymptote 1.39 lg n — slope 2 ln 2</text>
  <text x="150" y="120" font-size="11" fill="#d97706">the dots ride below it: the correction is real money</text>
  <polyline points="100,325 260,304 420,277 580,245 740,209 900,171" fill="none" stroke="#2563eb" stroke-width="2"/>
  <circle cx="100" cy="325" r="5" fill="#2563eb"/>
  <circle cx="260" cy="304" r="5" fill="#2563eb"/>
  <circle cx="420" cy="277" r="5" fill="#2563eb"/>
  <circle cx="580" cy="245" r="5" fill="#2563eb"/>
  <circle cx="740" cy="209" r="5" fill="#2563eb"/>
  <circle cx="900" cy="171" r="5" fill="#2563eb"/>
  <text x="112" y="342" font-size="11.5" font-weight="700" fill="#334155">0.5000</text>
  <text x="272" y="318" font-size="11.5" font-weight="700" fill="#334155">1.2083</text>
  <text x="432" y="291" font-size="11.5" font-weight="700" fill="#334155">2.1152</text>
  <text x="592" y="259" font-size="11.5" font-weight="700" fill="#334155">3.1840</text>
  <text x="752" y="223" font-size="11.5" font-weight="700" fill="#334155">4.3706</text>
  <text x="828" y="158" font-size="11.5" font-weight="700" fill="#334155">5.6360</text>
  <text x="100" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">2</text>
  <text x="260" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">4</text>
  <text x="420" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">8</text>
  <text x="580" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">16</text>
  <text x="740" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">32</text>
  <text x="900" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">64</text>
  <text x="500" y="378" text-anchor="middle" font-size="11.5" fill="#64748b">n on doubling steps — each dot is one power of two</text>
  <text x="104" y="58" font-size="11.5" font-weight="700" fill="#334155">A(n)/n</text>
  <rect x="120" y="396" width="760" height="34" rx="7" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="500" y="418" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">≈ 1.39 n lg n — asymptotic; the −(4 − 2γ)·n term still priced at n = 500 (ratio 0.773)</text>
</svg>`
}

export const blocks42b: Block[] = [
  {
    kind: 'heading',
    text: 'Quicksort: the bill you can only bet on',
  },
  {
    kind: 'para',
    text: 'Quicksort keeps half of the divide-and-conquer skeleton and gambles away the other half. The recursion is the same shape — sort a segment by splitting it into smaller segments — but the split is no longer structural. Quicksort picks a **pivot** (here: the last element of the segment, the classic textbook choice), **partitions** the segment around it, and recurses on the two sides. The partition is beautifully honest: it compares every non-pivot key against the pivot exactly once, so an $n$-key partition always bills exactly n - 1 \\text{ comparisons}. The gamble lives entirely in *where the pivot lands*: if it lands mid-segment, the two sides are near-halves and the recursion looks like mergesort\'s; if it lands at the edge, one side is empty and nothing has been learned except that one key was in the wrong place to ask about.',
  },
  {
    kind: 'para',
    text: 'The **Lomuto partition** is the scheme we census, because its bookkeeping is airtight. Walk the segment with a scan index; every key that is $\\le$ the pivot joins a growing "small side" at the front of the segment; every key that is bigger stays put on the far side; after the scan, swap the pivot into the seam between the sides — it has just met its final sorted position, so no recursive call will ever touch it again. The total bill is exactly $n - 1$ scan comparisons plus $O(1)$ swap work. Sort the two sides recursively and the whole algorithm\'s comparison census obeys $Q(n) = (n-1) + Q(L) + Q(R)$, where $L$ and $R$ are the two side sizes with $L + R = n - 1$. Mergesort\'s recurrence had $L$ and $R$ pinned to $\\lfloor n/2 \\rfloor$ and $\\lceil n/2 \\rceil$ by the gods of arithmetic; quicksort\'s $L$ and $R$ are chosen by the data. Everything that follows is the study of that one free variable.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The Lomuto walk on the witness [3, 6, 1, 7, 2], pivot = last element',
    steps: [
      'Take the witness [3, 6, 1, 7, 2]: the pivot is 2, the last key, and the scan region is the four keys before it — the pivot is never compared against itself, so this partition bills at most 4 comparisons.',
      'So, scan key 3: 3 > 2, it stays on the big side — comparison 1. Scan key 6: 6 > 2, stays — comparison 2. Scan key 1: 1 ≤ 2, it joins the small side, swapping forward: the array breathes to [1, 6, 3, 7, 2] — comparison 3. Scan key 7: 7 > 2, stays — comparison 4.',
      'Now, place the pivot: swap 2 with the first big-side key (the 6), landing it in the seam: [1, 2, 3, 7, 6]. Pivot 2 sits at its final rank; the left side is [1], the right side is [3, 7, 6]. Bill so far: 4.',
      'Check the recursion: the left side [1] is a one-key base case — free. The right side [3, 7, 6] partitions with pivot 6: scan 3 (3 ≤ 6 — comparison 5), scan 7 (7 > 6 — comparison 6), then 6 swaps into its seam: [3, 6, 7]. Its sides [3] and [7] are base cases.',
      'Hence the total: 4 + 1 + 1 = 6 comparisons — the top partition\'s four scans plus the last partition\'s two, one per scanned key — and the array reads [1, 2, 3, 6, 7]: sorted.',
    ],
    answer: 'The witness sorts in exactly 6 comparisons (partition 4 + 1 + 1), ending at [1, 2, 3, 6, 7].',
  },
  {
    kind: 'figure',
    caption: 'The gamble panel: three inputs into the same code — six sorted keys (cane tree, bill 15), the five-key witness (bill 6), eight lucky keys (balanced tree, bill 13). The scan is honest; the split shape decides everything.',
    svg: alg42QuicksortGambleSvg(),
  },
  {
    kind: 'para',
    text: 'Hold the panel\'s three bills side by side and the personality clash becomes quantitative. Lane one: six keys, already sorted, and the deterministic last-element pivot meets them like a match to kindling — every partition strips exactly one key, the tree is a cane, the bill is $15$. Lane three: eight keys whose pivots happened to land mid-run, splitting $8$ into $3$ and $4$, and the bill is $13$ — barely more than mergesort\'s $17$-comparison *guarantee* at the same size, and note that $13 < 17$: on its good days quicksort is genuinely cheaper than the guarantee it refuses to buy. Lane two is our witness, and its six comparisons are neither the best nor the worst of anything — just an honest middle showing that real inputs land on the continuum, not at the poles.',
  },
  {
    kind: 'heading',
    text: 'The worst case, priced: n(n − 1)/2',
  },
  {
    kind: 'para',
    text: 'Now the bad news, priced with the same ledger discipline. On an already-sorted segment, the last-element pivot is the *maximum*, so every partition splits into $n - 1$ keys on one side and zero on the other: one key settled per partition, at a cost of n - 1 \\text{ comparisons} each. The recursion never branches — it slithers. Writing $W(n)$ for the worst-case bill, the census is $W(n) = (n - 1) + W(n - 1)$ with $W(1) = 0$, and the unrolling is a single staircase.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 2. Unrolling the cane: W(n) = (n − 1) + W(n − 1)',
    statement: 'On sorted input the last-element pivot strips exactly one key per partition, billing $n - 1$ and recursing on $n - 1$ keys.',
    steps: [
      {
        label: 'First steps',
        formula: 'W(n) = (n-1) + (n-2) + W(n-2)',
        explanation: 'Strip two keys, pay two scans: the partition on n keys bills n − 1; the partition on the surviving n − 1 keys bills n − 2. The staircase has begun.',
      },
      {
        label: 'Full unroll',
        formula: 'W(n) = (n-1) + (n-2) + \\ldots + 2 + 1 + W(1)',
        explanation: 'The recursion slides all the way down to the one-key base case, which bills nothing — every rung of the staircase is a partition scan.',
      },
      {
        label: 'Close the sum',
        formula: 'W(n) = \\frac{n(n-1)}{2}',
        explanation: 'The staircase is the triangular number: 1 + 2 + … + (n − 1) = n(n − 1)/2. At n = 6 that is 15 — lane one of Figure 2 — and at n = 8 it is 28.',
      },
    ],
    result: '$W(n) = n(n-1)/2$: quadratic, and it arrives on *sorted input* — the most common data shape in practice, not a pathological curiosity.',
  },
  {
    kind: 'para',
    text: 'Stop and compare against the guarantee you just priced. Mergesort at $n = 8$ bills $17$ comparisons on *every* input, sorted or not. Quicksort with a last-element pivot at $n = 8$ bills $28$ on the sorted input and $13$ on a lucky one. The best case beats the guarantee; the worst case loses to it by half again — and both of quicksort\'s numbers belong to the *same deterministic algorithm on the same size*. That is what "gamble" means on a ledger: not folklore, but a spread of outcomes wide enough that the choice of algorithm is a portfolio decision. And the cruel twist deserves its own sentence: the cane is not triggered by adversarial worst cases hidden in a lab — it is triggered by data that is already in order, which is what most real data mostly is.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Nearly-sorted is still cane country',
    text: 'The exact census needs perfectly sorted input for the full n(n−1)/2, but nearly-sorted input — a few insertions into an ordered file, the classic log or ledger scenario — keeps the pivot landing near the edge, and the tree stays a short cane. The quadratic tax is not a cliff you fall off only at the exact worst case; it is a slope you start sliding down as soon as the splits go lopsided. Deterministic edge-pivot quicksort on ordered-ish data is the precise failure mode that randomized and median-of-three pivots were invented to defuse.',
  },
  {
    kind: 'heading',
    text: 'The best case: balanced pivots, billed exactly',
  },
  {
    kind: 'para',
    text: 'The good news has its own census. If every pivot lands mid-run, the recursion mirrors mergesort\'s structural split — and the census keeps the same shape, with one honest wrinkle: the pivot itself is removed from circulation after its partition, so the two sides hold $n - 1$ keys in total, not $n$. Writing $B(n)$ for the best-case bill: $B(n) = (n-1) + B(\\lfloor (n-1)/2 \\rfloor) + B(\\lceil (n-1)/2 \\rceil)$, with $B(1) = 0$. The floors and ceilings are back because $n - 1$ is odd whenever $n$ is even — the best-case splitter on eight keys must divide *seven* keys into $3$ and $4$, not two fours.',
  },
  {
    kind: 'para',
    text: 'The engine values make the ladder concrete: $B(4) = 3 + B(1) + B(2) = 3 + 0 + 1 = 4$; $B(7) = 6 + B(3) + B(3) = 6 + 2 + 2 = 10$; $B(8) = 7 + B(3) + B(4) = 7 + 2 + 4 = 13$. Growth-wise the best case rides just under $n \\lg n$ — the pivot-tax of one comparison per key, per level, with the $-n$ discount arriving because each level recursion operates on one fewer key than the level above. Two honest observations before the average case. First, $B(8) = 13 < C(8) = 17$: quicksort\'s good days are genuinely cheaper than mergesort\'s every days, which is why the gamble sells at all. Second, the best case is a *dividend, not a promise* — no deterministic pivot rule can force mid-run landings on unknown data, and the moment the data is sorted, lane one opens beneath you.',
  },
  {
    kind: 'heading',
    text: 'The average: the repair, priced by pivot rank',
  },
  {
    kind: 'para',
    text: 'So the gamble has a spread — $13$ to $28$ at eight keys — and a spread without an expectation is not a price. The repair is the classic move of this book: make the randomness *explicit*, then average over it honestly. Model the input as a random permutation, which makes the pivot\'s **rank** — its position in the sorted order — a uniformly random value from $1$ to $n$. Rank $k$ partitions the segment into sides of $k - 1$ and $n - k$ keys, bills $n - 1$ for the scan, and recurses on the two sides. Average over the $n$ equally likely ranks and the expected census $A(n)$ obeys a recurrence that is the pivot-rank recursion itself.',
  },
  {
    kind: 'equation',
    latex: 'A(n) = (n-1) + \\frac{1}{n} \\sum_{k=1}^{n} \\Bigl( A(k-1) + A(n-k) \\Bigr), \\qquad A(1) = 0',
    note: 'the pivot-rank DP: partition bill n − 1, then the average over all n ranks of the two side bills. A(0) = A(1) = 0; the sum is the expectation written out honestly.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 3. The 3 × 3 pivot-case ledger that prices A(3)',
    statement: 'Three keys, three equally likely pivot ranks; for each rank, bill the partition and the two sides — a ledger of three cases by three bill columns.',
    steps: [
      {
        label: 'Rank 1 (pivot smallest)',
        formula: '2 + A(0) + A(2) = 2 + 0 + 1 = 3',
        explanation: 'The pivot is the minimum: sides of 0 and 2 keys. The two-key side bills A(2) = 1 — its own single comparison, priced two paragraphs down.',
      },
      {
        label: 'Rank 2 (pivot middle)',
        formula: '2 + A(1) + A(1) = 2 + 0 + 0 = 2',
        explanation: 'The luckiest rank at n = 3: both sides are base cases, so the bill is the bare partition scan. This is the row the best case is made of.',
      },
      {
        label: 'Rank 3 (pivot largest)',
        formula: '2 + A(2) + A(0) = 2 + 1 + 0 = 3',
        explanation: 'The mirror of rank 1: the two-key side recurses, billing 1. The cane row — this is the rank a sorted input forces every single time.',
      },
      {
        label: 'Average the cases',
        formula: 'A(3) = \\frac{3 + 2 + 3}{3} = \\frac{8}{3} \\approx 2.6667',
        explanation: 'Each rank arrives with probability 1/3 on a random permutation, so the expected bill is the plain mean of the three case bills: 8/3. The three-case ledger and the closed-form DP agree — cross-checks all the way down.',
      },
    ],
    result: '$A(3) = 8/3 \\approx 2.6667$ comparisons — between the best case $B(3) = 2$ and the worst $W(3) = 3$, exactly as an honest average should sit.',
  },
  {
    kind: 'para',
    text: 'The same arithmetic at the next sizes, engine-exact: $A(2) = 1$ (one key, one partition, no recursion — the average *is* the partition); $A(4) = 29/6 \\approx 4.8333$; and $A(8) = 16.9214$. That last number is the headline of the whole part, so let it land: the *average* quicksort bill at eight keys is $16.9214$ comparisons, sitting between the best case $13$ and the worst $28$, and — the detail that matters — just barely *under* mergesort\'s guaranteed $17$. The gamble, priced in expectation, beats the guarantee at $n = 8$ by a quarter of a comparison. Thin margins like that are exactly why the next paragraph exists: the average needs a closed form before anyone should trust it at scale.',
  },
  {
    kind: 'para',
    text: 'The closed form is one of the small miracles of the pivot-rank recursion. Unroll the DP, regroup the double sum by *prefix sums* — each sub-census $A(j)$ gets multiplied by the number of ranks that produce a side of size $j$, which grows linearly — and the whole recurrence collapses to a harmonic number:',
  },
  {
    kind: 'equation',
    latex: 'A(n) = 2(n+1)H_n - 4n, \\qquad H_n = 1 + \\frac{1}{2} + \\frac{1}{3} + \\ldots + \\frac{1}{n}',
    note: 'exact for every n — the DP and this closed form agree to the digit at n = 8 (16.9214) and at n = 500. The harmonic number H_n is the price of averaging over ranks.',
  },
  {
    kind: 'para',
    text: 'Verify the miracle once by hand, at $n = 8$, because trusting closed forms without one contact point is exactly the habit this book forbids. $H_8 = 1 + \\tfrac{1}{2} + \\tfrac{1}{3} + \\tfrac{1}{4} + \\tfrac{1}{5} + \\tfrac{1}{6} + \\tfrac{1}{7} + \\tfrac{1}{8} = 2.717857\\ldots$; then $2 \\times 9 \\times 2.717857 = 48.9214\\ldots$, minus $4 \\times 8 = 32$ leaves $16.9214\\ldots$ — the DP\'s digit pattern, exactly. The engine confirms the same exact contact at $n = 500$. A formula that matches a hand-walked DP at both a toy size and a production size, to the last digit, has earned its keep — and it has also earned the scrutiny its leading term is about to receive.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The asymptotic honesty — read the fine print before quoting 1.39',
    text: 'Here is the sentence the exam bench will hold you to: A(n) ~ 2n ln n + O(n), which in base-2 logs reads ≈ 1.39 n lg n AS n → ∞ — an asymptotic statement, true in the limit, not an identity at any finite n. The proof is in the closed form: 2(n+1)H_n − 4n = 2n ln n − (4 − 2γ)n + (lower order), and that linear correction — 4 − 2γ ≈ 2.8456 comparisons per key — is still being paid in full at n = 500, where the engine prices A(500)/(2·500·ln 500) = 0.773. More than a fifth of the lead term\'s bill is discount at five hundred keys. Saying "quicksort averages 1.39 n lg n" without the asymptotic qualifier is the exact dishonesty this seat exists to kill.',
  },
  {
    kind: 'figure',
    caption: 'The harmonic climb: A(n)/n at the six engine points, chasing the dashed asymptote of slope 1.39 lg n — with the honest annotation that the −(4 − 2γ)·n term is still priced at n = 500 (ratio 0.773).',
    svg: alg42HarmonicCurveSvg(),
  },
  {
    kind: 'para',
    text: 'Read Figure 3 the way the seat teaches you to read censuses: dots first, story second. The dots are engine values only — $0.5000$, $1.2083$, $2.1152$, $3.1840$, $4.3706$, $5.6360$ comparisons per key at $n = 2, 4, 8, 16, 32, 64$ — and the climb from each dot to the next is a bit more than one comparison per key per doubling, which is the linearithmic voice again, now in per-key units. The dashed line above the dots is $1.39 \\lg n$, the lead term alone, and the visible gap between line and dots *is* the $-(4 - 2\\gamma)n$ correction drawn to scale: it shrinks relatively as $n$ grows, but at $n = 500$ — well past the right edge of this plot — the ratio is still $0.773$. The curve never touches its asymptote on any $n$ you will ever sort; it merely, honestly, approaches.',
  },
  {
    kind: 'para',
    text: 'One closing synthesis before the heapsort detour. The average-case DP did something subtle that deserves naming: it converted a *spread* (lane one to lane three of Figure 2) into a *price* ($16.9214$ at eight keys). That conversion is the whole content of "expected $\\Theta(n \\lg n)$" — a claim that is meaningless as a slogan and exact as a census. And the price has a fine-print clause the callout forced us to keep: the expected bill beats mergesort\'s guarantee at $n = 8$, but the guarantee is a floor while the expectation is a mean, and a mean can be dragged by its tail. The tail is quadratic, the tail is reachable by ordinary sorted data, and the next part asks the natural question: is there a sort that buys linearithmic behavior *without* the gamble?',
  },
]

// ---------------------------------------------------------------------------
// seat 42 part part-alg42-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.2 — part C: the heapsort      */
/*  cross-reference (structure belongs to the data-structures book;    */
/*  the sift census is OURS), the guarantee-vs-gamble close, the       */
/*  5-item quiz (key [2, 0, 4, 2, 3]) and the 12-exercise ladder       */
/*  with two solution-strip figures.                                   */
/*  Figure builders: alg42HeapSiftSvg (build-heap census, 14 boxed),   */
/*  alg42MergeStripSvg + alg42LomutoStripSvg (solution strips).        */
/* ------------------------------------------------------------------ */

/* Body figure — the build-heap sift census on the ten-key witness
   [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]: the array drawn as a tree, the
   five sift bills stamped beside the sifted nodes, total 14 boxed. */
function alg42HeapSiftSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The build-heap sift census on the ten-key witness four one three two sixteen nine ten fourteen eight seven. The array is drawn as a tree: node a1 holds 4, a2 holds 1, a3 holds 3, a4 holds 2, a5 holds 16, a6 holds 9, a7 holds 10, a8 holds 14, a9 holds 8, a10 holds 7. Sifting from node a5 down to a1 bills 1, 2, 2, 3 and 6 comparisons respectively, and the total 14 is boxed. The general ceiling is 2 n comparisons, twenty here. The bill is ours, engine-computed on this witness." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BUILD-HEAP SIFT CENSUS — TEN KEYS, FOURTEEN COMPARISONS</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">witness [4, 1, 3, 2, 16, 9, 10, 14, 8, 7] · sift from the last parent a5 down to the root a1</text>
  <line x1="500" y1="122" x2="350" y2="170" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="500" y1="122" x2="650" y2="170" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="350" y1="192" x2="270" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="350" y1="192" x2="430" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="650" y1="192" x2="570" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="650" y1="192" x2="730" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="270" y1="262" x2="210" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="270" y1="262" x2="330" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="430" y1="262" x2="470" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <circle cx="500" cy="100" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="500" y="105" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">4</text>
  <text x="472" y="96" text-anchor="end" font-size="11" fill="#64748b">a1</text>
  <rect x="528" y="90" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="554" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s5 · 6</text>
  <circle cx="350" cy="170" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="350" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <text x="322" y="166" text-anchor="end" font-size="11" fill="#64748b">a2</text>
  <rect x="378" y="160" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="404" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s4 · 3</text>
  <circle cx="650" cy="170" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="650" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <text x="622" y="166" text-anchor="end" font-size="11" fill="#64748b">a3</text>
  <rect x="678" y="160" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="704" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s3 · 2</text>
  <circle cx="270" cy="240" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="270" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <text x="242" y="236" text-anchor="end" font-size="11" fill="#64748b">a4</text>
  <rect x="298" y="230" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="324" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s2 · 2</text>
  <circle cx="430" cy="240" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="430" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">16</text>
  <text x="402" y="236" text-anchor="end" font-size="11" fill="#64748b">a5</text>
  <rect x="458" y="230" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="484" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s1 · 1</text>
  <circle cx="570" cy="240" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="570" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">9</text>
  <text x="542" y="236" text-anchor="end" font-size="11" fill="#64748b">a6</text>
  <circle cx="730" cy="240" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="730" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">10</text>
  <text x="702" y="236" text-anchor="end" font-size="11" fill="#64748b">a7</text>
  <circle cx="210" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="210" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">14</text>
  <text x="182" y="306" text-anchor="end" font-size="11" fill="#64748b">a8</text>
  <circle cx="330" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="330" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
  <text x="302" y="306" text-anchor="end" font-size="11" fill="#64748b">a9</text>
  <circle cx="470" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="470" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
  <text x="442" y="306" text-anchor="end" font-size="11" fill="#64748b">a10</text>
  <text x="660" y="66" text-anchor="middle" font-size="11" fill="#64748b">a sift of one level bills 1–2:</text>
  <text x="660" y="80" text-anchor="middle" font-size="11" fill="#64748b">pick the larger child, compare, sink</text>
  <rect x="800" y="86" width="176" height="150" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="812" y="106" font-size="11.5" font-weight="700" fill="#334155">s1 · sift at a5 (16): 1</text>
  <text x="812" y="128" font-size="11.5" font-weight="700" fill="#334155">s2 · sift at a4 (2): 2</text>
  <text x="812" y="150" font-size="11.5" font-weight="700" fill="#334155">s3 · sift at a3 (3): 2</text>
  <text x="812" y="172" font-size="11.5" font-weight="700" fill="#334155">s4 · sift at a2 (1): 3</text>
  <text x="812" y="194" font-size="11.5" font-weight="700" fill="#334155">s5 · sift at a1 (4): 6</text>
  <text x="812" y="220" font-size="10.8" fill="#64748b">parents a6…a10 are the only</text>
  <text x="812" y="232" font-size="10.8" fill="#64748b">nodes that own children</text>
  <rect x="800" y="252" width="176" height="46" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="888" y="272" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">1 + 2 + 2 + 3 + 6 = 14</text>
  <text x="888" y="290" text-anchor="middle" font-size="11.5" fill="#334155">the build bill, boxed</text>
  <text x="60" y="368" font-size="12.5" font-weight="700" fill="#7c3aed">what each sift pays for:</text>
  <text x="60" y="386" font-size="12" fill="#334155">every level of descent costs a larger-child pick</text>
  <text x="60" y="404" font-size="12" fill="#334155">(1 comparison for two children, 1 for one)</text>
  <text x="60" y="422" font-size="12" fill="#334155">plus one node-versus-child comparison</text>
  <text x="620" y="384" text-anchor="middle" font-size="12" fill="#64748b">the sifted heap reads [16, 14, 10, 8, 7, 9, 3, 2, 4, 1] —</text>
  <text x="620" y="402" text-anchor="middle" font-size="12" fill="#64748b">every parent now dominates its children; 14 sits well under</text>
  <text x="620" y="420" text-anchor="middle" font-size="12" fill="#64748b">the ceiling 2n = 20 — the bill is OURS, engine-computed, never borrowed</text>
</svg>`
}

/* Solution figure — the merge walk strip: two sorted runs, one pass,
   tick marks at each comparison, the free ride for the survivor. */
function alg42MergeStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="Solution strip: merging the sorted runs two five and one eight in one pass. Tick one compares two with one and emits one. Tick two compares two with eight and emits two. Tick three compares five with eight and emits five. The remaining eight rides free. Output one two five eight, three comparisons total." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">SOLUTION STRIP — MERGING [2, 5] AND [1, 8] IN ONE PASS</text>
  <text x="500" y="44" text-anchor="middle" font-size="11.5" fill="#64748b">tick by tick: three comparisons, then the survivor rides free</text>
  <line x1="165" y1="154" x2="165" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="165" y1="98" x2="225" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="225" y1="98" x2="285" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="225" y1="154" x2="345" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="100" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">run L</text>
  <rect x="140" y="64" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="165" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <rect x="200" y="64" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="225" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">5</text>
  <text x="100" y="142" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">run R</text>
  <rect x="140" y="120" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="165" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="200" y="120" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="225" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">8</text>
  <text x="100" y="212" text-anchor="end" font-size="11.5" font-weight="700" fill="#059669">merged</text>
  <rect x="140" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="165" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="200" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="225" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <rect x="260" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="285" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">5</text>
  <rect x="320" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="345" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
  <line x1="195" y1="228" x2="195" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="195" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 1</text>
  <line x1="255" y1="228" x2="255" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="255" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 2</text>
  <line x1="315" y1="228" x2="315" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="315" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 3</text>
  <rect x="560" y="64" width="400" height="130" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="576" y="90" font-size="11.5" font-weight="700" fill="#2563eb">tick 1 · compare 2 vs 1 → emit 1</text>
  <text x="576" y="118" font-size="11.5" font-weight="700" fill="#2563eb">tick 2 · compare 2 vs 8 → emit 2</text>
  <text x="576" y="146" font-size="11.5" font-weight="700" fill="#2563eb">tick 3 · compare 5 vs 8 → emit 5</text>
  <text x="576" y="176" font-size="11.5" font-weight="700" fill="#64748b">run L empty → 8 appended free</text>
  <rect x="560" y="206" width="400" height="40" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="760" y="231" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">3 comparisons — the 2 + 2 merge at its ceiling, as on the witness</text>
</svg>`
}

/* Solution figure — the Lomuto partition walk strip: five keys, one
   pivot, four scan ticks, the seam swap, the bill 4. */
function alg42LomutoStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="Solution strip: Lomuto partition of three six one seven two with pivot two. Tick one scans three, bigger, stays. Tick two scans six, bigger, stays. Tick three scans one, at most the pivot, joins the small side with a swap. Tick four scans seven, bigger, stays. The pivot swaps into the seam and lands at rank two: one two three seven six. Four comparisons, the bill n minus one." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">SOLUTION STRIP — LOMUTO PARTITION OF [3, 6, 1, 7, 2], PIVOT 2</text>
  <text x="500" y="44" text-anchor="middle" font-size="11.5" fill="#64748b">one scan pass, four ticks, one seam swap — the partition bills n − 1 = 4</text>
  <text x="88" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">before</text>
  <rect x="120" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="149" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <rect x="188" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="217" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6</text>
  <rect x="256" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="285" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="324" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="353" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7</text>
  <rect x="392" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
  <text x="421" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">2</text>
  <text x="120" y="115" font-size="11" fill="#d97706">the orange 2 is the pivot — the last key, never self-compared</text>
  <rect x="560" y="58" width="410" height="120" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="576" y="82" font-size="11.5" font-weight="700" fill="#2563eb">tick 1 · scan 3: 3 > 2 → stays put</text>
  <text x="576" y="106" font-size="11.5" font-weight="700" fill="#2563eb">tick 2 · scan 6: 6 > 2 → stays put</text>
  <text x="576" y="130" font-size="11.5" font-weight="700" fill="#2563eb">tick 3 · scan 1: 1 ≤ 2 → joins the small side (swap)</text>
  <text x="576" y="154" font-size="11.5" font-weight="700" fill="#2563eb">tick 4 · scan 7: 7 > 2 → stays put</text>
  <text x="88" y="182" text-anchor="end" font-size="11.5" font-weight="700" fill="#2563eb">after</text>
  <rect x="120" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="149" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="188" y="160" width="58" height="34" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="217" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">2</text>
  <rect x="256" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="285" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <rect x="324" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="353" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7</text>
  <rect x="392" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="421" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6</text>
  <text x="470" y="196" font-size="11" fill="#2563eb">← pivot landed at rank two, in the seam</text>
  <rect x="120" y="206" width="330" height="46" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="285" y="234" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">bill: 4 comparisons — the top partition of the witness</text>
  <text x="620" y="234" font-size="11.5" fill="#64748b">then [1] is free and [3, 7, 6] bills 1 + 1: the witness totals 6</text>
</svg>`
}

export const blocks42c: Block[] = [
  {
    kind: 'heading',
    text: 'Heapsort, billed in passing',
  },
  {
    kind: 'para',
    text: 'The guarantee-versus-gamble story has a third character, and it enters this seat only as a cross-reference: **heapsort**. The heap *structure* — the array read as a binary tree, every parent dominating its children — belongs to the data-structures book, and that is where you should go for sift-up, sift-down, and the extraction loop. What belongs *here* is the census habit: heapsort\'s build phase makes no comparisons between data and algorithm luck — no pivot, no structural split — so its bill is a pure sift ledger, and we can price one on our own witness. Take $[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]$: ten keys, five of them parents (positions $a_1$ through $a_5$; leaves $a_6$ through $a_{10}$ own no children). Build-heap sifts from the last parent, $a_5$, down to the root, $a_1$, and every comparison it ever spends is spent picking larger children and sinking keys.',
  },
  {
    kind: 'para',
    text: 'The per-sift bills, each one checkable against Figure 4: at $a_5$, the key $16$ faces a single child ($7$) — one comparison, no sink. At $a_4$, the key $2$ faces two children ($14$ and $8$): one to pick $14$, one to compare and sink — two. At $a_3$, the key $3$ mirrors that shape against $9$ and $10$ — two. At $a_2$, the key $1$ sinks twice, past $16$ and then past $7$ — three. At $a_1$, the key $4$ takes the long slide, past $16$, past $14$, past $8$ — six, the deepest sift the witness allows. Sum the ledger: $1 + 2 + 2 + 3 + 6 = 14$ comparisons, and the heap stands as $[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]$, every parent dominating its children.',
  },
  {
    kind: 'figure',
    caption: 'The build-heap sift census on [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]: the array as a tree, the five sift bills stamped at their nodes, 14 boxed — our bill, engine-computed, never a borrowed figure.',
    svg: alg42HeapSiftSvg(),
  },
  {
    kind: 'para',
    text: 'Two honesty flags before the close. First, the general law: a sift of one level costs at most two comparisons — pick the larger child, compare — so a build over $n$ keys never exceeds $2n$ comparisons in total, and our witness\'s $14$ sits comfortably under its ceiling of $20$. That $\\le 2n$ bound is why build-heap is called *linear* without apology, and it is a genuinely guarantee-flavored number: no input can inflate it. Second, provenance: the $14$ is **our** sift bill, computed by this seat\'s engine on this seat\'s witness — it must never be quoted as somebody else\'s textbook figure. Structure by citation, arithmetic by derivation: that division of labor is the whole study-never-reproduce discipline, and this figure is its cleanest demonstration.',
  },
  {
    kind: 'heading',
    text: 'The close: guarantee versus gamble, priced',
  },
  {
    kind: 'para',
    text: 'Assemble the lesson\'s three bills into one frame. Mergesort sells the **guarantee**: a structural split pins the census, $C(n) = n \\lg n - n + 1$ at powers of two — $17$ at eight keys, $129$ at thirty-two — and no input can move the number. Quicksort sells the **gamble**: the pivot\'s rank is the free variable, the deterministic version\'s worst case is the cane at $n(n-1)/2$ — $15$ at six keys on sorted input, a tax on the most common data shape there is — and its salvation is the average, priced by the pivot-rank DP at $A(8) = 16.9214$ comparisons, with the closed form $2(n+1)H_n - 4n$ matching to the digit. Heapsort sells **certainty without gambling**: no input can push build-heap past $2n$, and the extraction loop keeps the whole sort linearithmic — in exchange for constants and cache behavior the other two do not suffer.',
  },
  {
    kind: 'para',
    text: 'Now the honest decision rule, stated as a price comparison rather than a loyalty oath. If your data might already be ordered and your worst case must be bounded, the guarantee is the purchase: mergesort, or heapsort if memory is the binding constraint. If you may randomize — and randomizing the pivot is one line — the gamble collapses into the average, and the average is a genuinely better price: $1.39\\,n \\lg n$ as $n$ grows, against mergesort\'s $1\\,n \\lg n$ bill with heavier constants per comparison. What the seat forbids is the middle vice: quoting the average as if it were a promise, or the worst case as if it were typical. Each champion\'s bill is honest exactly as stated — a guarantee, a gamble, or a sift ledger — and dishonest the moment it is dressed as one of the others.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The thesis, one breath long',
    text: 'Mergesort\'s guarantee and quicksort\'s gamble are the same divide-and-conquer skeleton priced under different split regimes — one pinned by structure, one by luck — and the entire craft of sorting in practice is choosing, or randomizing away, the split regime your data deserves.',
  },
  {
    kind: 'list',
    items: [
      'Structural split, forced bills: mergesort — C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1), exactly n lg n − n + 1 at powers of two, identical on every input.',
      'Data-chosen split, gambled bills: quicksort — partition honest at n − 1, sides chosen by the pivot rank; worst n(n−1)/2 on sorted input, best-case ladder 4 / 10 / 13 at n = 4 / 7 / 8.',
      'Random ranks, priced bills: the DP A(n) = (n − 1) + (1/n)·Σ, closed form 2(n+1)H_n − 4n, exact at n = 8 and n = 500; the asymptotic lead 1.39 n lg n with the −(4 − 2γ)n correction still priced at 0.773.',
      'No split at all, sifted bills: heapsort — build-heap ≤ 2n comparisons, our ten-key witness billing exactly 14, the extraction loop carrying the sort linearithmic.',
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The mergesort census at $n = 8$ bills exactly how many comparisons — and on which inputs?',
        options: [
          '14 — the ceiling run of the merge at half size',
          '16 — two merges of 7 plus one of 2',
          '17 — and on every input, since the split is structural',
          '24 — n lg n itself, with no discount',
          'it varies — 13 on lucky inputs, 28 on sorted ones',
        ],
        answer: 2,
        explain: 'C(8) = 8·3 − 8 + 1 = 17 exactly, and the census is input-independent: the floor/ceiling split is structural, so no arrangement of eight keys can move the bill.',
      },
      {
        q: 'The witness $[5, 2, 8, 1]$ sorts in exactly 5 comparisons. Which per-merge ledger matches that bill?',
        options: [
          '1 + 1 + 3 — the two size-2 merges, then the root merge at its ceiling',
          '2 + 3 — the split itself is billed one per child',
          '4 + 1 — one partition pass plus one final merge',
          '3 + 3 — six minus the free final key, counted twice',
          '5 + 0 — the merges are free and the split pays everything',
        ],
        answer: 0,
        explain: 'Merging [5] with [2] bills 1, [8] with [1] bills 1, and the root merge of [2, 5] with [1, 8] bills 3 — one per compared pair, the survivor appended free.',
      },
      {
        q: 'Deterministic quicksort with a last-element pivot meets an already-sorted run of 8 keys. What is the bill, and why is that answer scary in practice?',
        options: [
          '13 — the balanced best case still applies',
          '17 — mergesort\'s census, since both are linearithmic',
          '15 — the six-key cane, scaled by one rung',
          '56 — double-counted partition scans',
          '28 — the cane: every partition strips one key, 7 + 6 + … + 1',
        ],
        answer: 4,
        explain: 'Sorted input makes the last key the maximum every time, so W(n) = (n−1) + W(n−1) unrolls to n(n−1)/2 = 28 at n = 8 — and sorted data is the common case, not a pathology.',
      },
      {
        q: 'The average quicksort bill at eight keys, $A(8)$, is engine-priced at what value — and which closed form lands on it exactly?',
        options: [
          '13 — the best-case bill, since averages track best cases',
          '17 — mergesort\'s census imported as a placeholder',
          '16.9214 — matched to the digit by 2(n+1)H_n − 4n',
          '28 — the worst case, since averages must cover it',
          '2.1152 — the per-key figure misread as a total',
        ],
        answer: 2,
        explain: 'The pivot-rank DP gives A(8) = 16.9214, and 2·9·H_8 − 4·8 = 48.9214 − 32 reproduces it exactly; 2.1152 is A(8)/8, the per-key dot on Figure 3.',
      },
      {
        q: 'The honest asymptotic statement for quicksort\'s average is ≈ 1.39 n lg n. What does the engine ratio $A(500)/(2 \\cdot 500 \\ln 500) = 0.773$ tell you about quoting it?',
        options: [
          '1.0 — the asymptote is reached by n = 500',
          '0.5 — half the bill is still unaccounted for',
          '0.8456 — the γ constant misquoted as a ratio',
          '0.773 — the −(4 − 2γ)·n term is still priced in full',
          '1.39 — the lead term overcharges, so double it',
        ],
        answer: 3,
        explain: 'At five hundred keys the true average sits at 77.3% of the lead term 2n ln n: the linear correction 4 − 2γ ≈ 2.8456 per key is real money, so 1.39 n lg n must be quoted as asymptotic, never as an identity.',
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
            q: 'State the mergesort census recurrence with its base case, then evaluate $C(16)$ and $C(32)$ from it — first by recurrence, then by the power-of-two closed form.',
            solution: [
              'Take the census C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1) with C(1) = 0: two recursive halves, plus the top-level merge billed at n − 1, the number of comparisons that emit n − 1 keys before the last rides free.',
              'So, by recurrence: C(2) = 1, C(4) = 1 + 1 + 3 = 5, C(8) = 5 + 5 + 7 = 17, C(16) = 17 + 17 + 15 = 49, and C(32) = 49 + 49 + 31 = 129 — each rung adds the next merge bill to two copies of the rung below.',
              'Now, by closed form at the powers of two: C(n) = n lg n − n + 1 gives C(16) = 16·4 − 16 + 1 = 49 and C(32) = 32·5 − 32 + 1 = 129 — identical digits, the derivation and the recurrence in exact contact.',
              'Hence C(16) = 49 and C(32) = 129, and the agreement of two independent routes is the receipt that the census is exact, not asymptotic.',
            ],
            answer: 'C(16) = 49; C(32) = 129',
          },
          {
            q: 'Write the worst-case census recurrence for deterministic quicksort on sorted input with a last-element pivot, and evaluate $W(10)$ both by unrolling and by the closed form.',
            solution: [
              'Take W(n) = (n − 1) + W(n − 1) with W(1) = 0: on sorted input the last key is the maximum, so each partition bills its full n − 1 scan and strips exactly one key, leaving a single recursive side.',
              'So, unroll: W(10) = 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 — one staircase rung per stripped key, nine rungs in all, no branching anywhere.',
              'Check the sum by the triangular-number closed form: W(10) = 10·9/2 = 45, and adding the nine rungs by hand gives the same 45 — the staircase and the formula agree.',
              'Hence W(10) = 45 comparisons, and the honest caption is that this bill is reached on already-sorted data — the cane tree of Figure 2, one size larger.',
            ],
            answer: 'W(10) = 45',
          },
          {
            q: 'State the best-case recurrence for quicksort and evaluate $B(16)$ from the engine ladder $B(4) = 4$, $B(7) = 10$, $B(8) = 13$.',
            solution: [
              'Take B(n) = (n − 1) + B(⌊(n − 1)/2⌋) + B(⌈(n − 1)/2⌉) with B(1) = 0: the pivot bills its scan and retires, leaving n − 1 keys to split as evenly as the floor and ceiling allow.',
              'So, at n = 16 the pivot bills 15 and the fifteen survivors split into 7 and 8: B(16) = 15 + B(7) + B(8) — note the asymmetry is forced, because fifteen is odd.',
              'Now, substitute the engine rungs: B(7) = 10 and B(8) = 13, so B(16) = 15 + 10 + 13 = 38 — every ingredient engine-verified before the sum.',
              'Hence B(16) = 38, comfortably under mergesort\'s C(16) = 49 at the same size — the luck dividend priced at sixteen keys.',
            ],
            answer: 'B(16) = 38',
          },
          {
            q: 'The closed form for the average is $A(n) = 2(n+1)H_n - 4n$. Evaluate it at $n = 2$ and confirm it lands on the DP value $A(2) = 1$.',
            solution: [
              'Take the harmonic number first: H_2 = 1 + 1/2 = 3/2 — the only input the closed form needs beyond n itself.',
              'So, 2(n + 1)H_n at n = 2 reads 2 · 3 · 3/2 = 9, and the subtraction term 4n = 8 now has something honest to subtract from.',
              'Check against the DP by hand: A(2) = 1 + (1/2)(A(0) + A(1) + A(1) + A(0)) = 1 + 0 = 1 — the partition bills its single comparison and both sides are base cases.',
              'Hence 9 − 8 = 1 = A(2): the closed form and the DP in exact contact at the smallest nontrivial size, the habit this seat demands before any formula is quoted.',
            ],
            answer: 'A(2) = 1 — closed form and DP agree',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the merge of $[2, 5]$ with $[1, 8]$ tick by tick, bill it, and confirm it reproduces the root-merge bill of the witness $[5, 2, 8, 1]$.',
            solution: [
              'Take the two runs in their front-to-front posture: run L shows 2 then 5, run R shows 1 then 8, and the merge can only compare the two fronts on each tick.',
              'So, tick 1 compares 2 with 1: the 1 wins and is emitted. Tick 2 compares 2 with 8: the 2 wins and is emitted. Tick 3 compares 5 with 8: the 5 wins and is emitted.',
              'Now, the left run is empty, so the surviving 8 is appended with no comparison at all — the free final key that every merge bill discounts for.',
              'Check the arithmetic against the census: three ticks is a + b − 1 = 2 + 2 − 1 = 3, the ceiling bill of a 2-plus-2 merge, and the solution strip below draws the ticks.',
              'Hence the bill is 3, which is exactly the root-merge line of Figure 1 — the third and largest entry in the witness ledger 1 + 1 + 3 = 5.',
            ],
            answer: '3 comparisons; output [1, 2, 5, 8] — the root-merge bill of Figure 1',
            figures: [
              {
                caption: 'Solution strip — the merge of [2, 5] and [1, 8] as a one-pass walk with tick marks at each comparison and the free ride for the final survivor.',
                svg: alg42MergeStripSvg(),
              },
            ],
          },
          {
            q: 'Walk the Lomuto partition of $[3, 6, 1, 7, 2]$ with last-element pivot, tick by tick, and state the array after the pivot lands.',
            solution: [
              'Take the pivot as the last key, 2, and remember the scan covers only the four keys before it — the pivot is never compared against itself, so the bill tops out at n − 1 = 4.',
              'So, tick 1 scans 3: bigger, stays. Tick 2 scans 6: bigger, stays. Tick 3 scans 1: at most the pivot, so it swaps forward into the small side, the array breathing to [1, 6, 3, 7, 2]. Tick 4 scans 7: bigger, stays.',
              'Now, the seam swap: the pivot 2 trades places with the first big-side key, the 6, landing at rank two — the array reads [1, 2, 3, 7, 6] with [1] and [3, 7, 6] awaiting recursion.',
              'Check the bill: four ticks for four scanned keys, the seam swap costing comparisons — zero — which is why the partition census counts scans and never swaps.',
              'Hence the partition bills exactly 4, the top line of the witness total 4 + 1 + 1 = 6, and the solution strip below draws all four ticks and the landing.',
            ],
            answer: '4 comparisons; the array reads [1, 2, 3, 7, 6] with pivot 2 at rank two',
            figures: [
              {
                caption: 'Solution strip — the Lomuto partition of [3, 6, 1, 7, 2]: four scan ticks, the seam swap, pivot 2 landing at rank two, bill 4.',
                svg: alg42LomutoStripSvg(),
              },
            ],
          },
          {
            q: 'Merge $[1, 2]$ with $[3, 4]$ and bill it. Why is the answer *smaller* than the 3 billed by merging $[2, 5]$ with $[1, 8]$, at the same sizes?',
            solution: [
              'Take the fronts: run L shows 1 then 2, run R shows 3 then 4, and every element of L is smaller than every element of R — the runs are already ordered with respect to each other.',
              'So, tick 1 compares 1 with 3: the 1 wins and is emitted. Tick 2 compares 2 with 3: the 2 wins and is emitted.',
              'Now, run L is exhausted, so the whole of run R — both the 3 and the 4 — is appended free, with no further comparisons.',
              'Check the census: two ticks, not the ceiling a + b − 1 = 3 — this merge hit its floor, because early exhaustion skipped a comparison the interleaved witness was forced to spend.',
              'Hence merging [1, 2] with [3, 4] bills 2, and the size-pair 2 + 2 can bill 2 or 3 depending on interleaving — which is precisely why the seat\'s mergesort census charges the ceiling n − 1 and says so.',
            ],
            answer: '2 comparisons — the floor of the 2 + 2 merge, met because one run exhausts early',
          },
          {
            q: 'Sort $[2, 1, 4, 3]$ by quicksort with last-element pivots, billing every partition. Confirm the total equals the best-case census $B(4) = 4$.',
            solution: [
              'Take the top partition: pivot 3 (the last key), scan region 2, 1, 4. Tick on 2: at most the pivot, stays. Tick on 1: at most, stays. Tick on 4: bigger, stays. Bill: 3.',
              'So, the seam swap puts 3 at rank three — the array reads [2, 1, 3, 4] — with left side [2, 1] and right side [4], a one-key base case.',
              'Now, the left side partitions with pivot 1: the scan of 2 bills one comparison, 2 > 1, and the seam swap lands 1 at rank one: [1, 2]. Bill: 1.',
              'Check the ladder against the census: 3 + 1 = 4 = B(4) = 3 + B(1) + B(2), and the splits were 3-and-0 then 1-and-1 — as balanced as four keys allow.',
              'Hence the total is 4 comparisons, and this small witness shows the best case is not an abstraction: it is a specific pivot luck that an input can actually earn.',
            ],
            answer: '4 comparisons — B(4) realized on [2, 1, 4, 3]',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The flagship craft item: compute $A(4)$ by walking the four-term DP sum term by term, using $A(0) = A(1) = 0$, $A(2) = 1$, $A(3) = 8/3$.',
            solution: [
              'Take the DP at n = 4: A(4) = 3 + (1/4)·[A(0) + A(3) + A(1) + A(2) + A(2) + A(1) + A(3) + A(0)] — the partition bills 3, and the four terms are the four pivot ranks, each naming its two side sizes.',
              'So, term one and term four, the edge ranks: A(0) + A(3) = 0 + 8/3 = 8/3 apiece — the pivot at either end leaves a three-key run that recurses at the full average.',
              'Now, terms two and three, the middle ranks: A(1) + A(2) = 0 + 1 = 1 apiece — the pivot splits off a lone base-case key and a pair that bills its single comparison.',
              'Check the sum: 8/3 + 1 + 1 + 8/3 = 16/3 + 2 = 22/3, and one quarter of that is 22/12 = 11/6 — the average side-bill the four ranks contribute.',
              'Hence A(4) = 3 + 11/6 = 18/6 + 11/6 = 29/6 ≈ 4.8333, engine-exact — and the same term-by-term walk at larger n is exactly what the harmonic closed form automates.',
            ],
            answer: 'A(4) = 29/6 ≈ 4.8333',
          },
          {
            q: 'Re-derive $A(3) = 8/3$ from the three pivot-case bills, then state where each case sits on the best-to-worst spectrum.',
            solution: [
              'Take the three ranks with their side sizes and bills: rank 1 (pivot smallest) bills 2 + A(0) + A(2) = 3; rank 2 (pivot middle) bills 2 + A(1) + A(1) = 2; rank 3 (pivot largest) bills 2 + A(2) + A(0) = 3.',
              'So, the ledger is 3, 2, 3 over three equally likely ranks — two cane-shaped rows bracketing one lucky middle row, the whole spectrum of a three-key sort in three numbers.',
              'Now, average honestly: each rank arrives with probability 1/3 on a random permutation, so A(3) = (3 + 2 + 3)/3 = 8/3 ≈ 2.6667.',
              'Check the placement: B(3) = 2 and W(3) = 3 bracket the average from both sides, as an expectation must — and 8/3 sits nearer the worst, a first hint of the cane\'s pull.',
              'Hence A(3) = 8/3, the derivation of part B reproduced from raw ingredients — the exam bench\'s favorite size precisely because every bill fits on one line.',
            ],
            answer: 'A(3) = 8/3 ≈ 2.6667, between B(3) = 2 and W(3) = 3',
          },
          {
            q: 'Form the per-key point $A(8)/8$ from the engine value $A(8) = 16.9214$, and place it on Figure 3\'s ladder of dots.',
            solution: [
              'Take the engine total and divide by the key count: 16.9214 / 8 = 2.115175, which the engine rounds and prints as 2.1152 — the third dot from the left on the harmonic climb.',
              'So, the per-key bill at eight keys is a bit over two comparisons per key, sitting between the four-key dot 1.2083 and the sixteen-key dot 3.1840.',
              'Now, compare with the asymptote drawn on the figure: 1.39 lg 8 = 1.39 · 3 ≈ 4.17, more than double the actual dot — the gap is the −(4 − 2γ)n correction and the small-n wiggle, drawn to scale.',
              'Check the trend: each doubling adds roughly 1.0 to 1.2 comparisons per key, the visible pace at which the dots chase the dashed line without reaching it.',
              'Hence A(8)/8 = 2.1152, engine-exact, and the honest caption is that per-key averages, not slogans, are what the figure plots.',
            ],
            answer: 'A(8)/8 = 2.1152 — the third dot of Figure 3',
          },
          {
            q: 'Asymptotic honesty, final drill: interpret the engine ratio $A(500)/(2 \\cdot 500 \\ln 500) = 0.773$, and state what may and may not be claimed about $1.39\\,n \\lg n$ at $n = 500$.',
            solution: [
              'Take the ratio apart: the denominator 2 · 500 · ln 500 is the lead term of the asymptotic expansion alone, the 1.39 n lg n slogan in its natural-log dress, with no corrections.',
              'So, a ratio of 0.773 says the true average at five hundred keys is 77.3% of that lead term — the closed form 2(n + 1)H_n − 4n is still discounting it by the −(4 − 2γ)n term, about 2.85 comparisons per key.',
              'Now, what may be claimed: A(n) ~ 2n ln n + O(n), true as n → ∞, with the harmonic closed form exact at every n the engine checks, n = 8 and n = 500 included.',
              'Check what may not: "quicksort averages 1.39 n lg n at n = 500" — false at that size by 23%, and false in spirit at every finite size, because the asymptote is a direction, not a destination.',
              'Hence the honest sentence: the average is linearithmic, its lead coefficient is 1.39 in base-2 logs, and the correction term is priced in full at n = 500 with ratio 0.773 — quoted exactly that way or not at all.',
            ],
            answer: '0.773 — the −(4 − 2γ)·n correction is still priced; 1.39 n lg n is asymptotic only',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-alg43-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.3 'Linear-Time Sorting:       */
/*  Counting, Radix, Bucket' — part A: the part-A SVG builder (DLD     */
/*  slate palette, ABSOLUTE COORDINATES) + the first third of the      */
/*  lesson blocks (the model shift named, the counting-sort walk on    */
/*  the witness, the 13-touch census, stability defined, the terms).   */
/* ------------------------------------------------------------------ */

/* Body figure — the counting register: the input row, the count row,
   the prefix row, the placement row, and the 13-touch census box. */
function alg43CountingRegisterSvg(): string {
  const input = [4, 1, 3, 4, 2, 1, 0, 4]
  const counts = [1, 2, 1, 1, 3]
  const prefix = [1, 3, 4, 5, 8]
  const result = [0, 1, 1, 2, 3, 4, 4, 4]
  let art = ''
  // the input register — 8 cells
  for (let i = 0; i < 8; i++) {
    const x = 300 + i * 64
    art += `<rect x="${x}" y="52" width="56" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 28}" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${input[i]}</text>`
    art += `<text x="${x + 28}" y="85" text-anchor="middle" font-size="10.5" fill="#64748b">[${i}]</text>`
  }
  art += `<text x="24" y="66" font-size="12" font-weight="700" fill="#334155">the input register</text>`
  art += `<text x="24" y="84" font-size="10.5" fill="#64748b">one scan, 8 keys</text>`
  // the count row — 5 cells
  for (let v = 0; v < 5; v++) {
    const x = 396 + v * 64
    art += `<rect x="${x}" y="130" width="56" height="40" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>`
    art += `<text x="${x + 28}" y="147" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">${counts[v]}</text>`
    art += `<text x="${x + 28}" y="163" text-anchor="middle" font-size="10.5" fill="#64748b">v = ${v}</text>`
  }
  art += `<text x="24" y="144" font-size="12" font-weight="700" fill="#334155">the count row</text>`
  art += `<text x="24" y="162" font-size="10.5" fill="#64748b">8 bumps on 5 cells</text>`
  // the prefix row — 5 cells
  for (let v = 0; v < 5; v++) {
    const x = 396 + v * 64
    art += `<rect x="${x}" y="210" width="56" height="40" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>`
    art += `<text x="${x + 28}" y="227" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">${prefix[v]}</text>`
    art += `<text x="${x + 28}" y="243" text-anchor="middle" font-size="10.5" fill="#64748b">keys ≤ ${v}</text>`
  }
  art += `<text x="24" y="224" font-size="12" font-weight="700" fill="#334155">the prefix row</text>`
  art += `<text x="24" y="242" font-size="10.5" fill="#64748b">C[v] = keys ≤ v</text>`
  // the result row — 8 cells
  for (let i = 0; i < 8; i++) {
    const x = 300 + i * 64
    art += `<rect x="${x}" y="290" width="56" height="40" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.4"/>`
    art += `<text x="${x + 28}" y="307" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">${result[i]}</text>`
    art += `<text x="${x + 28}" y="323" text-anchor="middle" font-size="10.5" fill="#64748b">out[${i}]</text>`
  }
  art += `<text x="24" y="304" font-size="12" font-weight="700" fill="#334155">the result row</text>`
  art += `<text x="24" y="322" font-size="10.5" fill="#64748b">8 writes, right-to-left</text>`
  // the three flow arrows with their phase labels
  const arrow = (y1: number, y2: number, label: string, color: string): string => {
    let a = `<line x1="552" y1="${y1}" x2="552" y2="${y2 - 7}" stroke="${color}" stroke-width="1.6"/>`
    a += `<path d="M ${552 - 5} ${y2 - 12} L 552 ${y2} L ${552 + 5} ${y2 - 12} Z" fill="${color}"/>`
    a += `<text x="566" y="${(y1 + y2) / 2 + 4}" font-size="11.5" fill="#334155">${label}</text>`
    return a
  }
  art += arrow(98, 126, 'scan — one bump per key (8 bumps land on 5 cells)', '#2563eb')
  art += arrow(178, 206, 'sweep — running sums turn counts into slot bounds', '#059669')
  art += arrow(258, 286, 'place — decrement C[v], write the key (right-to-left)', '#7c3aed')
  // the census box
  art += `<rect x="300" y="352" width="704" height="64" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>`
  art += `<text x="320" y="378" font-size="12.5" font-weight="700" fill="#1e293b">THE CENSUS — 5 prefix cells + 8 placement writes = 13 cell touches</text>`
  art += `<text x="320" y="400" font-size="11.5" fill="#64748b">grouped as n + (k + 1) = 8 + 5 — the Θ(n + k) reading: linear in the keys plus the value range</text>`
  art += `<circle cx="946" cy="384" r="23" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  art += `<text x="946" y="390" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">13</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 440" role="img" aria-label="The counting register on the witness 4, 1, 3, 4, 2, 1, 0, 4 with k = 4. The input row of 8 keys scans once into the count row of 5 cells holding 1, 2, 1, 1, 3; the prefix sweep turns the counts into slot bounds 1, 3, 4, 5, 8; the placement walk writes right-to-left into the result row 0, 1, 1, 2, 3, 4, 4, 4. The census box prices the register work: 5 prefix cells plus 8 placement writes equals 13 cell touches, grouped as n plus k plus 1 equals 8 plus 5, the Theta of n plus k reading." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE COUNTING REGISTER — [4, 1, 3, 4, 2, 1, 0, 4] with k = 4 — read, not compared</text>
  ${art}
</svg>`
}

export const blocks43a: Block[] = [
  {
    kind: 'heading',
    text: 'The escape named: the bound binds a model, not the world',
  },
  {
    kind: 'para',
    text: 'Chapter 4 began with a wall. Seat 4.1 built the decision tree of comparison sorting — every method that sorts by asking "is $a$ less than $b$?" grows a tree with $n!$ leaves, one per input order, and the tree\'s height is $\\lg(n!)$: the bound that forces roughly $n \\lg n$ comparisons on every comparison-based sort. Seat 4.2 then priced the two champions against that wall — mergesort\'s exact $n \\lg n - n + 1$ comparisons, quicksort\'s expected $2(n+1)H_n - 4n$ — and both bills sit honestly a constant factor above the bound. The wall is real. But notice what the wall is made of: every method priced so far sorts by COMPARING — two keys in, one ordering out, nothing else ever learned. The bound of seat 4.1 binds that model, and the model is narrower than the world.',
  },
  {
    kind: 'para',
    text: 'This seat names the escape. A key is not only an orderable thing; it is often an ADDRESSABLE thing — a value small enough to index an array cell, a digit string short enough to read column by column, a point in a range fine enough to drop into a bucket. The three families of this seat sort by reading the key\'s structure directly instead of comparing keys against each other, and each pays a different price for the privilege: counting sort pays a count row of $k + 1$ cells when the values live in $0..k$; radix sort pays $d$ passes, one per digit; bucket sort pays an assumption about how the keys spread. The bound of seat 4.1 does not vanish — it simply stops applying, because a method that reads digits never builds a comparison tree. That is the model shift, and it is the spine of everything this seat walks.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The model shift, stated once',
    text: 'The decision-tree bound $\\lg(n!)$ binds the COMPARISON model: methods whose every decision is an ordering question between two keys. Linear-time sorting escapes by leaving the model — the key\'s value or digits are read directly and used as addresses. The escape is never free: counting pays the value range $k$, radix pays the digit count $d$ times a counting pass, bucket pays the uniformity assumption. Each family buys its linearity honestly, and each fails when its price explodes — the seat prices all three.',
  },
  {
    kind: 'heading',
    text: 'Counting sort: the register that reads values instead of comparing keys',
  },
  {
    kind: 'para',
    text: 'Counting sort is the shift in its purest form. The witness register is $[4, 1, 3, 4, 2, 1, 0, 4]$ — eight keys, and every value lives in $0..4$, so $k = 4$. The method never compares two keys. It reads a key\'s value and uses the value itself as an index: key 4 means cell 4. That is direct address — the value IS the address — and it turns sorting into bookkeeping. Three phases do the work: a count pass bumps one cell per key, a prefix pass turns counts into slot bounds, and a placement walk writes each key into the slot its value earned. The result comes out $[0, 1, 1, 2, 3, 4, 4, 4]$ — sorted, with zero comparisons spent.',
  },
  {
    kind: 'algorithm',
    title: 'Counting sort on the witness — the three phases',
    lines: [
      { code: 'C[0..k] ← 0', note: 'the count row: k + 1 = 5 cells, all zero' },
      { code: 'for each key x in the input: C[x] ← C[x] + 1', note: 'the count pass — 8 bumps, no comparisons' },
      { code: 'for v ← 1 to k: C[v] ← C[v] + C[v − 1]', note: 'the prefix pass — C[v] becomes the count of keys ≤ v' },
      { code: 'for each key x, reading the input right-to-left:', note: 'the placement walk — the direction carries stability' },
      { code: '  C[x] ← C[x] − 1;  out[C[x]] ← x', note: 'decrement, then write x into the slot it earned' },
    ],
    note: 'The walk touches n keys on the way in, k + 1 cells on the sweep, and writes n keys on the way out — the census prices it at 13 cell touches on this register, the Θ(n + k) class in general.',
  },
  {
    kind: 'para',
    text: 'The count pass is one scan. Reading the witness left to right — 4, 1, 3, 4, 2, 1, 0, 4 — each key lands a bump on its own cell: $C[4]$ takes three bumps, $C[1]$ two, and $C[0]$, $C[2]$, $C[3]$ one each. After the scan the count row reads $1, 2, 1, 1, 3$ — and notice what it already knows: the register contains one 0, two 1s, one 2, one 3, three 4s. Eight bumps on five cells, and the multiset of the whole register is captured with no comparisons at all. A comparison sort would have to spend mergesort\'s seventeen comparisons — its exact bill at eight keys, seat 4.2\'s census — to learn what five bump counters now hold outright.',
  },
  {
    kind: 'table',
    caption: 'The counting census on the witness — the count row, the prefix row, and the slot ranges they certify. After the sweep, the prefix $C[v]$ counts keys $\\le v$, so value $v$ owns the slot range $C[v-1] .. C[v] - 1$, and the placement walk fills each range right-to-left.',
    head: ['value v', 'the count', 'the prefix C[v]', 'the slot range', 'the placement'],
    rows: [
      ['0', '1', '1', '0 .. 0', 'out[0] ← 0'],
      ['1', '2', '3', '1 .. 2', 'out[1] ← 1, out[2] ← 1'],
      ['2', '1', '4', '3 .. 3', 'out[3] ← 2'],
      ['3', '1', '5', '4 .. 4', 'out[4] ← 3'],
      ['4', '3', '8', '5 .. 7', 'out[5] ← 4, out[6] ← 4, out[7] ← 4'],
    ],
  },
  {
    kind: 'para',
    text: 'The prefix pass sweeps the five cells once, left to right, replacing each count with the running total: $1, 3, 4, 5, 8$. The meaning changes under the reader\'s feet — after the sweep, $C[v]$ no longer asks "how many keys equal $v$?" but answers "how many keys are $\\le v$?", and that answer is exactly a slot bound. Value 4 owns slots 5 through 7 (eight keys in all, three of them 4s, so the top three cells of the result row); value 1 owns slots 1 and 2; value 0 owns slot 0 alone. Five cells swept once — the $(k+1)$ term of the census — and the entire output layout is decided.',
  },
  {
    kind: 'para',
    text: 'The placement walk now writes the result. It reads the input right-to-left — the direction matters, and the stability section below says why — decrementing the key\'s prefix cell and writing the key into the slot the cell names. The first 4 the walk meets (the input\'s last key) takes $C[4] = 8$, decremented to 7, and lands in out[7]; the 0 takes slot 0; the first 1 takes slot 2 and the second takes slot 1; the remaining 4s fill slots 6 and 5. When the walk ends, the result row reads $[0, 1, 1, 2, 3, 4, 4, 4]$ — the pinned result, every key in the slot its value earned, eight writes on the row.',
  },
  {
    kind: 'figure',
    caption: 'The counting register on [4, 1, 3, 4, 2, 1, 0, 4]: the input row scans once into the count row (1, 2, 1, 1, 3), the prefix sweep turns the counts into slot bounds (1, 3, 4, 5, 8), and the placement walk writes right-to-left into the result row [0, 1, 1, 2, 3, 4, 4, 4]. The census box prices the register work: 5 prefix cells + 8 placement writes = 13 cell touches, the Θ(n + k) reading.',
    svg: alg43CountingRegisterSvg(),
  },
  {
    kind: 'para',
    text: 'Now price the register. The census counts what the method touches on its own cells: the $n = 8$ keys — each charged once across its bump-and-write round trip — plus the $(k + 1) = 5$ prefix cells the sweep pays: $n + (k+1) = 8 + 5 = 13$ cell touches on the 8-key/5-cell register. Read the grouping either way — $(k+1)$ prefix cells + $n$ writes, or $n$ touches + $(k+1)$ cells — the census lands on 13, and a stricter ledger that charges every read and every write separately prices the all-in bill at 21 without leaving the linear class. The general reading stands beside the census: $\\Theta(n + k)$ — linear in the keys plus the value range, no $\\lg$ anywhere, provided the range stays comparable to $n$.',
  },
  {
    kind: 'equation',
    latex: 'n + (k+1) \\;=\\; 8 + 5 \\;=\\; 13 \\quad \\text{cell touches}, \\qquad \\text{the class: } \\Theta(n + k)',
    note: 'The witness census beside its general reading: 13 touches on the 8-key/5-cell register; in general n keys plus k + 1 prefix cells — linear in n + k, and linear all-in (21) even when reads and writes are charged separately.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The full counting walk on the witness, each of the 13 touches counted',
    steps: [
      'Take the register: $[4, 1, 3, 4, 2, 1, 0, 4]$ with $k = 4$ — every value lives in $0..4$, so the count row holds $k + 1 = 5$ cells, $C[0]$ through $C[4]$.',
      'The count pass, touches 1–8, one bump per key: touch 1 — key 4 bumps $C[4]$ to 1; touch 2 — key 1 bumps $C[1]$ to 1; touch 3 — key 3 bumps $C[3]$ to 1; touch 4 — key 4 bumps $C[4]$ to 2; touch 5 — key 2 bumps $C[2]$ to 1; touch 6 — key 1 bumps $C[1]$ to 2; touch 7 — key 0 bumps $C[0]$ to 1; touch 8 — key 4 bumps $C[4]$ to 3.',
      'So, the count row reads $1, 2, 1, 1, 3$ — eight bumps absorbed by five cells, the register\'s whole multiset captured without one comparison.',
      'Now, the prefix pass, touches 9–13, the sweep: touch 9 — $C[0]$ stays 1; touch 10 — $C[1] = 1 + 2 = 3$; touch 11 — $C[2] = 3 + 1 = 4$; touch 12 — $C[3] = 4 + 1 = 5$; touch 13 — $C[4] = 5 + 3 = 8$. The row reads $1, 3, 4, 5, 8$ — slot bounds now, not counts.',
      'The placement walk lands the writes (each key\'s round trip, charged inside touches 1–8), reading the input right-to-left: key 4 takes out[7] as $C[4]$ falls 8 → 7; key 0 takes out[0]; key 1 takes out[2]; key 2 takes out[3]; key 4 takes out[6]; key 3 takes out[4]; key 1 takes out[1]; key 4 takes out[5].',
      'Check the result row: $[0, 1, 1, 2, 3, 4, 4, 4]$ — the pinned register, sorted; and check the census: 8 bumps + 5 prefix cells = 13 cell touches, with the 8 writes the round trips\' second half — all-in 21, the same linear class.',
      'Hence the reading: no comparison anywhere in the walk — the keys were read as values, addressed as indices, and sorted inside a bill that never leaves $\\Theta(n + k)$.',
    ],
    answer: 'Touches 1–8 bump the count row to 1, 2, 1, 1, 3; touches 9–13 sweep it to 1, 3, 4, 5, 8; the placement writes land [0, 1, 1, 2, 3, 4, 4, 4] — 13 cell touches, Θ(n + k).',
  },
  {
    kind: 'heading',
    text: 'Stability: the property the next walk stands on',
  },
  {
    kind: 'para',
    text: 'One property of the walk deserves a name before the seat widens the trick, because the next section stands on it. The placement walk ran right-to-left, and that direction is not cosmetic: among the three 4s, the input\'s LAST 4 was placed first, into out[7], and the input\'s FIRST 4 was placed last, into out[5]. Equal keys therefore leave the register in the same order they entered it — first in, first out — and a sort that preserves the input order of equal keys is called stable. Counting sort is stable by construction, and the construction is one line: walk the input backwards. Reverse the walk and equal keys come out reversed; the sort still sorts, but the hinge it hands to radix sort snaps.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Stability, defined — the hinge radix swings on',
    text: 'A sort is **stable** when keys that compare equal keep their input order in the output. Counting sort earns stability from the right-to-left placement: a later equal key is written at a later slot, because the prefix cell was decremented for earlier equals first. Stability sounds like a nicety — until the keys carry payloads. Sort students by score, stable, and equal scores keep their alphabetical order; sort the register by score after having sorted it by name, and the whole thing emerges ordered by name within score. That second fact is the hinge: a stable minor-key sort composes with an earlier major-key sort, and radix sort is nothing but that composition iterated $d$ times — one stable pass per digit, low digits first, each pass preserving the previous pass\'s work.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the escape costs: k is the fine print',
    text: 'The model shift bought linearity; the count row is what it charges. The census reads $n + (k + 1)$ — superb when the value range $k$ is comparable to $n$ (scores in $0..100$, bytes in $0..255$, ages in $0..120$), ruinous when the range dwarfs the register: sorting eight keys whose values spread over $0..10^9$ would need a billion count cells to save a handful of comparisons. Direct address is a trade — memory for comparisons — and the honest statement of the whole seat is exactly that trade priced three ways. Radix sort is the fix for wide ranges: it never allocates the full range, only $0..9$ per digit pass. Bucket sort is the fix for continuous keys: it replaces the count row with n buckets and an assumption. Both walks follow in this seat.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the comparison model', def: 'The seat 4.1 world: a sort may learn about its keys only by asking ordering questions between two keys at a time. Every such method grows a decision tree with n! leaves and pays at least lg(n!) comparisons — the wall the linear families walk around, not through.' },
      { term: 'direct address', def: 'Reading a key\'s VALUE as an index instead of comparing: value v means count cell C[v]. Counting sort\'s entire trick — the key is the address, so no two keys ever need to meet.' },
      { term: 'stability', def: 'Equal keys keep their input order in the output. Counting sort is stable by the right-to-left placement walk; stability is the property that lets one pass\'s work survive into the next pass — the hinge radix sort swings on.' },
      { term: 'the prefix census', def: 'The counting census on the witness: n keys, each charged once across its bump-and-write round trip, plus the k + 1 prefix cells — 8 + 5 = 13 cell touches on the 8-key/5-cell register, the Θ(n + k) class.' },
      { term: 'the digit pass', def: 'One stable counting sort over a single digit position — the unit radix sort executes. Radix sort is d digit passes back to back, low digit first, each pass a 0..9 counting sort.' },
    ],
  },
  {
    kind: 'para',
    text: 'The seat now has its spine and its first walk. The spine: a bound that binds a model, and three families that leave the model and pay real prices for it. The walk: counting sort, census 13, stable by construction. What counting cannot do is survive a wide value range — its count row IS the range. The next section widens the trick: keep the stable counting pass, but run it on one digit at a time, low digits first, and let stability carry each pass\'s order into the next. That is radix sort — the same register walked three times over, and the 457-before-657 argument that makes it work.',
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-alg43-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.3 — part B: the part-B SVG    */
/*  builder (DLD slate palette, ABSOLUTE COORDINATES) + the middle     */
/*  third of the lesson blocks (the radix walk: three stable passes    */
/*  on our digit family, the stability argument from the register,     */
/*  the d-pass theorem by induction, the bill priced).                 */
/* ------------------------------------------------------------------ */

/* Body figure — the three radix passes: three lanes of the same 7
   keys re-ordering, the active digit column highlighted per pass,
   the stability hand-offs noted between lanes. */
function alg43RadixPassesSvg(): string {
  const lanes = [
    { y: 70, vals: [329, 457, 657, 839, 436, 720, 355], pos: 0, name: 'pass 1 — the ones digit', sub: 'ones: 9, 7, 7, 9, 6, 0, 5', stroke: '#334155' },
    { y: 200, vals: [720, 355, 436, 457, 657, 329, 839], pos: 1, name: 'pass 2 — the tens digit', sub: 'tens: 2, 5, 3, 5, 5, 2, 3', stroke: '#334155' },
    { y: 330, vals: [720, 329, 436, 839, 355, 457, 657], pos: 2, name: 'pass 3 — the hundreds digit', sub: 'hundreds: 7, 3, 4, 8, 3, 4, 6', stroke: '#059669' },
  ]
  const digitNames = ['ones', 'tens', 'hundreds']
  // highlight the digit the pass reads: pos 0 = ones, 1 = tens, 2 = hundreds
  const hi = (val: number, pos: number): string => {
    const s = String(val)
    const idx = 2 - pos
    return s.slice(0, idx) + '<tspan fill="#2563eb">' + s[idx] + '</tspan>' + s.slice(idx + 1)
  }
  let art = ''
  for (const lane of lanes) {
    for (let i = 0; i < 7; i++) {
      const x = 300 + i * 96
      art += `<rect x="${x}" y="${lane.y}" width="84" height="48" rx="6" fill="#e2e8f0" stroke="${lane.stroke}" stroke-width="1.4"/>`
      art += `<text x="${x + 42}" y="${lane.y + 22}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${hi(lane.vals[i], lane.pos)}</text>`
      art += `<text x="${x + 42}" y="${lane.y + 40}" text-anchor="middle" font-size="10.5" fill="#64748b">${digitNames[lane.pos]} ${String(lane.vals[i])[2 - lane.pos]}</text>`
    }
    art += `<text x="24" y="${lane.y + 20}" font-size="12" font-weight="700" fill="#334155">${lane.name}</text>`
    art += `<text x="24" y="${lane.y + 38}" font-size="10.5" fill="#64748b">${lane.sub}</text>`
  }
  const handoff = (y1: number, y2: number, main: string, sub: string): string => {
    let a = `<line x1="552" y1="${y1}" x2="552" y2="${y2 - 7}" stroke="#94a3b8" stroke-width="1.6"/>`
    a += `<path d="M 547 ${y2 - 12} L 552 ${y2} L 557 ${y2 - 12} Z" fill="#94a3b8"/>`
    a += `<text x="566" y="${(y1 + y2) / 2 - 4}" font-size="11.5" font-weight="700" fill="#334155">${main}</text>`
    a += `<text x="566" y="${(y1 + y2) / 2 + 14}" font-size="10.5" fill="#64748b">${sub}</text>`
    return a
  }
  art += handoff(126, 196, 'stable hand-off — 457 stays ahead of 657', 'equal digit keys keep their arrival order')
  art += handoff(256, 326, 'stable hand-off — the last-two-digits order rides forward', 'pass 3 consumes it: hundreds 4 before 6')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 460" role="img" aria-label="The three radix passes on the witness 329, 457, 657, 839, 436, 720, 355. Lane one, the ones digit: the register re-orders to 720, 355, 436, 457, 657, 329, 839 — sorted by ones only. Lane two, the tens digit: 720, 329, 436, 839, 355, 457, 657 — sorted by the last two digits. Lane three, the hundreds digit: 329, 355, 436, 457, 657, 720, 839 — sorted. The active digit column is highlighted in each lane, and stability arrows between lanes note that 457 stays ahead of 657 because equal digit keys keep their arrival order." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE PASSES — [329, 457, 657, 839, 436, 720, 355] through LSD radix, base 10</text>
  <text x="520" y="46" text-anchor="middle" font-size="11.5" fill="#64748b">the blue digit is the column the pass reads — every pass a stable counting sort, low digit first</text>
  ${art}
  <text x="520" y="424" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">three stable counting sorts, one digit each — the register re-orders, never re-compares</text>
  <text x="520" y="442" text-anchor="middle" font-size="11" fill="#64748b">the class bill d·(n + k): linear in the keys, the digit range, and the digit count</text>
</svg>`
}

export const blocks43b: Block[] = [
  {
    kind: 'heading',
    text: 'Radix sort: d stable passes, the low digit first',
  },
  {
    kind: 'para',
    text: 'Counting sort\'s census hides a hostage: the count row IS the value range. Sort the eight-key witness and five cells suffice; sort a million keys spread over a billion values and the count row alone costs a billion cells — the escape\'s bill would dwarf the comparison floor it dodged. Radix sort refuses to pay for the whole range at once. It reads the key column by column — digit by digit, the low digit first — and runs one small stable counting sort per column. Each pass\'s range is the digit\'s range: ten values, ten cells, no matter how large the keys are. A three-digit key costs three passes, a nine-digit key costs nine, and the count row never grows with the magnitude of the keys, only with their length.',
  },
  {
    kind: 'para',
    text: 'The witness is $[329, 457, 657, 839, 436, 720, 355]$ — seven three-digit keys, the digit family this seat walks. Every key carries $d = 3$ digits, so the method promises three passes: pass 1 a stable counting sort on the ones digit, pass 2 on the tens, pass 3 on the hundreds. The promise looks backwards to first-time eyes — sorting by the LEAST significant digit first reads like sorting by noise — and the three registers the passes produce are pinned here so the strangeness can be watched dissolving: pass 1 ends at $[720, 355, 436, 457, 657, 329, 839]$, pass 2 at $[720, 329, 436, 839, 355, 457, 657]$, pass 3 at $[329, 355, 436, 457, 657, 720, 839]$ — sorted.',
  },
  {
    kind: 'algorithm',
    title: 'RADIX-SORT — the LSD loop over the digit family',
    lines: [
      { code: 'for p ← 1 to d:', note: 'p names the digit: 1 = ones, 2 = tens, 3 = hundreds — low digit first' },
      { code: '  digit(x) ← the p-th digit of x', note: 'a value in 0..9 — the pass\'s entire range' },
      { code: '  stable counting sort of the register on digit(x)', note: 'part A\'s machine on one column: bumps, sweep, right-to-left walk' },
      { code: 'return the register', note: 'sorted after d passes — the derivation below proves why' },
    ],
    note: 'Each pass pays n key touches plus the digit\'s ten cells; d passes give the class bill d·(n + k). The stability of every pass is load-bearing — one unstable pass corrupts the method.',
  },
  {
    kind: 'table',
    caption: 'The three-pass register on the witness [329, 457, 657, 839, 436, 720, 355]: each pass a stable counting sort on one digit, low digits first. The middle column shows the digit each pass reads, in the arrival order of the register it inherits.',
    head: ['pass', 'the digit read (arrival order)', 'the register after the pass', 'what the pass certifies'],
    rows: [
      ['1 (ones)', '9, 7, 7, 9, 6, 0, 5', '[720, 355, 436, 457, 657, 329, 839]', 'sorted by the ones digit alone'],
      ['2 (tens)', '2, 5, 3, 5, 5, 2, 3', '[720, 329, 436, 839, 355, 457, 657]', 'sorted by the last two digits'],
      ['3 (hundreds)', '7, 3, 4, 8, 3, 4, 6', '[329, 355, 436, 457, 657, 720, 839]', 'sorted by all three digits — sorted'],
    ],
  },
  {
    kind: 'para',
    text: 'Pass 1 reads the ones digit and runs the whole counting machine of the seat\'s first walk on it: ten digit cells, seven bumps, one prefix sweep, one placement walk right-to-left. The ones digits of the witness — 9, 7, 7, 9, 6, 0, 5 — sort into the groups 0 (720), 5 (355), 6 (436), 7 (457 then 657), 9 (329 then 839), and the register comes out $[720, 355, 436, 457, 657, 329, 839]$. Notice what this register is NOT: sorted. It is sorted by ones ONLY — 839 sits at the far right on the strength of its 9, and 720 leads on the strength of its 0. One digit of order has been earned; two remain.',
  },
  {
    kind: 'para',
    text: 'Pass 2 reads the tens digit of the NEW register — 2, 5, 3, 5, 5, 2, 3 — and stable-sorts on it. The tens-2 cell receives 720 then 329 (arrival order), the tens-3 cell receives 436 then 839, the tens-5 cell receives 355, 457, 657, and the register comes out $[720, 329, 436, 839, 355, 457, 657]$ — which looks WORSE than sorted, the largest-looking key now leading. But the pass certifies something subtler: the register is sorted by the last two digits. 720 leads because its last two digits, 20, precede every other pair in the register — 29, 36, 39, 55, 57, 57. The eye wants value order; the register holds suffix order. One pass remains, and it reads the only column the eye was watching.',
  },
  {
    kind: 'para',
    text: 'Pass 3 reads the hundreds digit of the pass-2 register — 7, 3, 4, 8, 3, 4, 6 — and stable-sorts on it. The hundreds-3 cell releases 329 then 355 (their last-two-digits order, carried through untouched), the hundreds-4 cell releases 436 then 457, and 657, 720, 839 follow from the cells at 6, 7, 8. The register comes out $[329, 355, 436, 457, 657, 720, 839]$ — sorted, full stop. Three passes, each a small stable counting sort on a ten-value column, and the comparison floor never engaged: no key was ever held up against another.',
  },
  {
    kind: 'figure',
    caption: 'The three radix passes as three lanes of the same register re-ordering: pass 1 (ones) ends at [720, 355, 436, 457, 657, 329, 839], pass 2 (tens) at [720, 329, 436, 839, 355, 457, 657], pass 3 (hundreds) at [329, 355, 436, 457, 657, 720, 839] — sorted. The active digit column is highlighted per pass, and the stability arrows between lanes carry the 457-before-657 note.',
    svg: alg43RadixPassesSvg(),
  },
  {
    kind: 'para',
    text: 'The panel is worth a slow read as one register, not three. The same seven keys ride down the page, re-ordering themselves lane by lane; nothing is ever removed or re-keyed. The blue digit in each lane is the column that pass reads — the only thing the pass sees — and the hand-off arrows between lanes are where the method\'s whole correctness lives: whatever order a lane inherits, a stable pass preserves among keys it cannot distinguish. Read the two 57s down the page — 457 ahead of 657 in every lane — and the next paragraph\'s argument is already visible.',
  },
  {
    kind: 'para',
    text: 'The proof that the passes compose lives in one pair. Watch 457 and 657 across the walk. Pass 1 reads ones: both read 7, so both land in the ones-7 cell, and stability releases them in arrival order — 457 first, exactly the input\'s order. Pass 2 reads tens: both read 5, so both land in the tens-5 cell, and stability releases them in arrival order again — 457 first, the ones-order surviving untouched. Pass 3 reads hundreds: 457 reads 4, 657 reads 6, and the pass separates them — 457 into the hundreds-4 cell, 657 into the hundreds-6 cell — in precisely the order stability had guarded. Nothing ever compared 457 against 657; their order was carried from pass to pass by the stable hand-off and consumed by the one pass that could tell them apart.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Stability is the hinge — and this witness flatters it',
    text: 'An honesty note the walk itself teaches. On THIS witness no two keys share their top two digits — 329 and 355 split on tens, 436 and 457 split on tens — so even a corrupted order would have been repaired by a later pass. The witness self-heals, which is why it teaches gently. The theorem does not rely on luck. Give radix the twin keys 453 and 457 — equal hundreds, equal tens, differing ones — and pass 1 banks the ones-order, 453 first; an UNSTABLE pass 2 could emit 457 before 453, and pass 3, whose hundreds both read 4, would freeze the corruption forever. One unstable pass among d is enough to ruin the method, which is why the derivation below promotes stability to a lemma — and why the seat\'s counting sort pays for stability up front, in its right-to-left walk.',
  },
  {
    kind: 'derivation',
    title: 'The d-pass theorem: why low-digits-first sorts',
    statement: 'Claim: after pass j of LSD radix sort, the register is sorted by the low j digits — keys that agree in those digits keep their input order. After pass d, "sorted by the low d digits" is "sorted" without remainder.',
    steps: [
      {
        label: 'Base: pass 1',
        formula: 'j = 1: \\text{the register is sorted by the ones digit}',
        explanation:
          'One stable counting sort on the ones digit delivers exactly that: every key with a smaller ones digit precedes every key with a larger one, and equal keys keep their arrival order. The claim is one digit deep, and one pass buys it.',
      },
      {
        label: 'The stability lemma',
        formula: 'd_{j+1}(x) = d_{j+1}(y) \\; \\Rightarrow \\; \\text{arrival order preserved}',
        explanation:
          'The lemma that does the work: a stable counting sort on digit j + 1 re-orders only keys whose (j + 1)-th digit differs. Keys sharing that digit pass through in arrival order — the previous pass\'s ordering survives untouched. Stability is not decoration; it is the only mechanism by which earlier work survives a later pass.',
      },
      {
        label: 'Inductive step: pass j + 1',
        formula: 'd_{j+1}(x) < d_{j+1}(y) \\Rightarrow x \\text{ first}; \\quad d_{j+1}(x) = d_{j+1}(y) \\Rightarrow \\text{low-} j \\text{ order first}',
        explanation:
          'After pass j + 1, take any pair x, y. If their digit j + 1 differs, the pass placed them in digit order — correct at the top of the low j + 1 digits. If it agrees, stability hands them through in arrival order, and the inductive hypothesis certifies that arrival order is sorted by the low j digits. Either way the pair sits correctly by the low j + 1 digits.',
      },
      {
        label: 'Terminate at j = d',
        formula: '\\text{sorted by digits } 1..d \\; \\Rightarrow \\; \\text{sorted}',
        explanation:
          'Two d-digit keys are equal exactly when all d digits agree, so sorting by the low d digits leaves no pair unordered. The witness shows the induction landing: pass 3\'s register [329, 355, 436, 457, 657, 720, 839] is the sorted order, and the lemma is why three passes were enough.',
      },
    ],
    result:
      'LSD radix sort sorts d-digit keys in exactly d stable counting passes — the stability lemma carries each pass\'s order past the next, and d·(n + k) cell touches buy a fully sorted register with no comparison anywhere.',
  },
  {
    kind: 'equation',
    latex: 'T(n, k, d) \\;=\\; d \\cdot (n + k) \\;=\\; \\Theta\\bigl(d\\,(n + k)\\bigr)',
    note: 'The radix bill: d stable passes, each a counting sort on one digit. At the witness: 7 keys + 10 digit cells = 17 touches per pass, 3 × 17 = 51 census touches — the class d·(n + k) with k the digit range, linear in all three of n, k, d.',
  },
  {
    kind: 'para',
    text: 'Price the family honestly. Each pass is a full counting sort on a ten-value digit: seven bumps, ten digit cells, seven placement writes — $n + k = 17$ touches per pass at this register, and $d = 3$ passes give $d \\cdot (n + k) = 3 \\times 17 = 51$ census touches, the class $\\Theta(d(n+k))$. Beside it stands the comparison world at seven keys: mergesort\'s exact bill is 14 comparisons and the decision-tree floor is $\\lg(7!) \\approx 12.3$ — at THIS register the radix census loses, and the seat says so. The families cross as registers grow: hold the keys at d digits and the radix bill scales linearly in $n$, while the comparison floor climbs as $n \\lg n$. And a third family pays neither $k$ nor $d \\cdot (n+k)$ — it pays an assumption. Bucket sort walks next.',
  },
]

// ---------------------------------------------------------------------------
// seat 43 part part-alg43-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.3 — part C: the four part-C   */
/*  SVG builders (DLD slate palette, ABSOLUTE COORDINATES) + the last  */
/*  third of the lesson blocks (bucket sort, the honesty census, the   */
/*  model-shift panel, the pinned quiz, and the twelve exercises with  */
/*  their two solution figures).                                       */
/* ------------------------------------------------------------------ */

/* Body figure — the bucket panel: 8 keys under uniformity (spread)
   beside the degenerate lane (all one bucket), censuses beside each. */
function alg43BucketUniformitySvg(): string {
  const leftLoads = [1, 1, 2, 1, 0, 1, 2, 0]
  const rightLoads = [0, 0, 8, 0, 0, 0, 0, 0]
  const disc = (cx: number, cy: number, color: string): string =>
    `<circle cx="${cx}" cy="${cy}" r="8" fill="${color}" opacity="0.85"/>`
  let art = ''
  // left panel — the spread
  for (let b = 0; b < 8; b++) {
    const x = 70 + b * 50
    art += `<rect x="${x}" y="80" width="44" height="170" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    for (let j = 0; j < leftLoads[b]; j++) art += disc(x + 22, 236 - j * 19, '#2563eb')
    art += `<text x="${x + 22}" y="268" text-anchor="middle" font-size="10.5" fill="#64748b">b${b}</text>`
  }
  art += `<text x="267" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">UNDER UNIFORMITY — the spread</text>`
  art += `<rect x="70" y="290" width="394" height="52" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>`
  art += `<text x="86" y="312" font-size="12" font-weight="700" fill="#1e293b">expected extra insertion work: 7/8 = 0.875</text>`
  art += `<text x="86" y="332" font-size="11.5" fill="#64748b">expected collisions (n − 1)/2 = 3.5 — the census stays Θ(n)</text>`
  // right panel — the degenerate lane
  for (let b = 0; b < 8; b++) {
    const x = 590 + b * 50
    const stroke = b === 2 ? '#dc2626' : '#334155'
    art += `<rect x="${x}" y="80" width="44" height="170" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.3"/>`
    for (let j = 0; j < rightLoads[b]; j++) art += disc(x + 22, 236 - j * 19, '#dc2626')
    art += `<text x="${x + 22}" y="268" text-anchor="middle" font-size="10.5" fill="#64748b">b${b}</text>`
  }
  art += `<text x="787" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">THE DEGENERATE LANE — all one bucket</text>`
  art += `<rect x="590" y="290" width="394" height="52" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>`
  art += `<text x="606" y="312" font-size="12" font-weight="700" fill="#1e293b">all eight in bucket b2: n(n − 1)/2 = 28 comparisons</text>`
  art += `<text x="606" y="332" font-size="11.5" fill="#64748b">insertion sort's quadratic — the assumption's failure priced</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 400" role="img" aria-label="The bucket panel: eight uniform keys scattered into eight buckets on the left, loads 1, 1, 2, 1, 0, 1, 2, 0, with expected extra insertion work 7/8 equals 0.875 and expected collisions 3.5 — the census stays linear. On the right, the degenerate lane: all eight keys in bucket b2, and insertion sort pays its quadratic n times n minus 1 over 2 equals 28 comparisons. Same code, same n — the difference between 0.875 and 28 is where the keys fell." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BUCKET PANEL — 8 keys into 8 buckets: the spread and the degenerate lane</text>
  ${art}
  <text x="520" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Θ(n) expected against Θ(n²) worst — the assumption named is the price tag</text>
</svg>`
}

/* Body figure — the model-shift panel: the decision tree world vs the
   direct-address row, the honesty census as the bottom band. */
function alg43ModelShiftSvg(): string {
  const node = (cx: number, y: number, w: number, h: number, label: string, stroke: string, fill: string, ink: string, fs: number): string =>
    `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>` +
    `<text x="${cx}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${ink}">${label}</text>`
  let art = ''
  // left panel — the comparison world
  art += `<text x="270" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">THE COMPARISON WORLD</text>`
  art += `<text x="270" y="74" text-anchor="middle" font-size="10.5" fill="#64748b">every verdict a comparison — the tree of n! leaves</text>`
  art += `<line x1="270" y1="124" x2="170" y2="160" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="270" y1="124" x2="370" y2="160" stroke="#94a3b8" stroke-width="1.2"/>`
  art += node(270, 90, 140, 34, 'compare a, b', '#2563eb', '#ffffff', '#1e293b', 12)
  art += node(170, 160, 120, 32, 'left half', '#334155', '#e2e8f0', '#1e293b', 11)
  art += node(370, 160, 120, 32, 'right half', '#334155', '#e2e8f0', '#1e293b', 11)
  art += `<line x1="170" y1="192" x2="120" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="170" y1="192" x2="220" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="370" y1="192" x2="320" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="370" y1="192" x2="420" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += node(120, 220, 80, 30, 'perm 1', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(220, 220, 80, 30, 'perm 2', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(320, 220, 80, 30, 'perm 3', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(420, 220, 80, 30, 'perm 4', '#334155', '#e2e8f0', '#334155', 10.5)
  art += `<text x="270" y="276" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the floor: lg(n!) ≈ n lg n − n lg e comparisons</text>`
  // right panel — the direct-address row
  art += `<text x="787" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE DIRECT-ADDRESS ROW</text>`
  art += `<text x="787" y="74" text-anchor="middle" font-size="10.5" fill="#64748b">the value is the address — no question asked</text>`
  for (let v = 0; v < 5; v++) {
    const x = 612 + v * 72
    art += `<rect x="${x}" y="170" width="64" height="44" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>`
    art += `<text x="${x + 32}" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${v}</text>`
    art += `<text x="${x + 32}" y="206" text-anchor="middle" font-size="10.5" fill="#64748b">cell ${v}</text>`
  }
  art += `<circle cx="860" cy="124" r="16" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`
  art += `<text x="860" y="129" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">3</text>`
  art += `<line x1="860" y1="142" x2="860" y2="164" stroke="#2563eb" stroke-width="1.5"/>`
  art += `<path d="M 855 160 L 860 170 L 865 160 Z" fill="#2563eb"/>`
  art += `<text x="787" y="240" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the bill: n keys + the value range — Θ(n + k)</text>`
  art += `<text x="787" y="258" text-anchor="middle" font-size="10.5" fill="#64748b">counting, radix, bucket — three pricings of this row</text>`
  // the honesty census band
  art += `<rect x="40" y="300" width="960" height="88" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  art += `<text x="520" y="326" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE HONESTY CENSUS — the model shift priced at scale</text>`
  art += `<text x="520" y="350" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">lg(10⁶!) ≈ 18,488,885 comparisons in the tree vs 1,000,000 cell touches in the row</text>`
  art += `<text x="520" y="372" text-anchor="middle" font-size="11" fill="#64748b">at n = 10⁴ the same gap: lg(10⁴!) = 118,458 comparisons vs 10,000 touches — the bound binds the left world only</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 430" role="img" aria-label="The model-shift panel. Left, the comparison world: a decision tree of compare nodes and permutation leaves, floored at lg of n factorial, about n lg n minus n lg e comparisons. Right, the direct-address row: the key 3 drops straight into cell 3, the value is the address, the bill n keys plus the value range. The bottom band is the honesty census: lg of 10 to the sixth factorial is about 18,488,885 comparisons in the tree versus 1,000,000 cell touches in the row, and at 10 to the fourth the same gap reads 118,458 comparisons versus 10,000 touches — the bound binds the left world only." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MODEL SHIFT — the decision tree vs the direct-address row</text>
  ${art}
</svg>`
}

/* Solution figure — the placement walk strip: the witness read
   right-to-left, each key's arrow landing on its earned slot. */
function alg43PlacementStripSvg(): string {
  const input = [4, 1, 3, 4, 2, 1, 0, 4]
  const dest = [5, 1, 4, 6, 3, 2, 0, 7]
  const colors: Record<number, string> = { 0: '#059669', 1: '#7c3aed', 2: '#d97706', 3: '#dc2626', 4: '#2563eb' }
  let art = ''
  for (let i = 0; i < 8; i++) {
    const x = 220 + i * 80
    art += `<rect x="${x}" y="58" width="68" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 34}" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${input[i]}</text>`
    art += `<text x="${x + 34}" y="92" text-anchor="middle" font-size="10.5" fill="#64748b">in[${i}]</text>`
    const dx = 220 + dest[i] * 80 + 34
    art += `<line x1="${x + 34}" y1="98" x2="${dx}" y2="186" stroke="${colors[input[i]]}" stroke-width="1.5" opacity="0.8"/>`
    art += `<circle cx="${dx}" cy="189" r="3.5" fill="${colors[input[i]]}"/>`
    art += `<rect x="${220 + dest[i] * 80}" y="190" width="68" height="40" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.3"/>`
    art += `<text x="${dx}" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">${input[i]}</text>`
    art += `<text x="${dx}" y="224" text-anchor="middle" font-size="10.5" fill="#64748b">out[${dest[i]}]</text>`
  }
  art += `<line x1="848" y1="44" x2="236" y2="44" stroke="#94a3b8" stroke-width="1.4"/>`
  art += `<path d="M 242 39 L 230 44 L 242 49 Z" fill="#94a3b8"/>`
  art += `<text x="520" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the walk reads the witness backwards</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 300" role="img" aria-label="The placement walk strip on the witness 4, 1, 3, 4, 2, 1, 0, 4. The walk reads the input right-to-left; each key's arrow lands on the slot its decremented prefix cell names: the last 4 takes out 7, the 0 takes out 0, the first 1 takes out 2, the 2 takes out 3, the middle 4 takes out 6, the 3 takes out 4, the second 1 takes out 1, and the first 4 takes out 5. The three 4s land at slots 5, 6, 7 in input order — that is stability." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE PLACEMENT WALK — right-to-left, slot by slot</text>
  ${art}
  <text x="520" y="262" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the three 4s land at slots 5, 6, 7 in input order — that is stability, and it is why radix leans on this sort</text>
  <text x="520" y="280" text-anchor="middle" font-size="10.5" fill="#64748b">8 writes, one per key — each the second half of a round trip the census charged once</text>
</svg>`
}

/* Solution figure — the digit table: the 7 keys × 3 digit columns with
   the three pass registers as lanes beneath. */
function alg43DigitTableSvg(): string {
  const rows = [
    [329, 9, 2, 3], [457, 7, 5, 4], [657, 7, 5, 6], [839, 9, 3, 8],
    [436, 6, 3, 4], [720, 0, 2, 7], [355, 5, 5, 3],
  ]
  const lanes = [
    { y: 296, vals: [720, 355, 436, 457, 657, 329, 839], name: 'pass 1 (ones)', stroke: '#334155', ink: '#2563eb' },
    { y: 336, vals: [720, 329, 436, 839, 355, 457, 657], name: 'pass 2 (tens)', stroke: '#334155', ink: '#7c3aed' },
    { y: 376, vals: [329, 355, 436, 457, 657, 720, 839], name: 'pass 3 (hundreds)', stroke: '#059669', ink: '#059669' },
  ]
  let art = ''
  // the digit grid
  const head = [['the key', 105, '#334155'], ['ones', 245, '#2563eb'], ['tens', 345, '#7c3aed'], ['hundreds', 445, '#059669']]
  for (const [label, cx, color] of head) {
    art += `<text x="${cx}" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="${color}">${label}</text>`
  }
  for (let i = 0; i < 7; i++) {
    const y = 56 + i * 30
    art += `<rect x="60" y="${y}" width="90" height="26" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>`
    art += `<text x="105" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${rows[i][0]}</text>`
    for (let c = 1; c <= 3; c++) {
      const x = 100 + c * 100
      art += `<rect x="${x}" y="${y}" width="90" height="26" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>`
      art += `<text x="${x + 45}" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="${head[c][2]}">${rows[i][c]}</text>`
    }
  }
  // the pass lanes
  for (const lane of lanes) {
    art += `<text x="24" y="${lane.y + 21}" font-size="11.5" font-weight="700" fill="${lane.ink}">${lane.name}</text>`
    for (let i = 0; i < 7; i++) {
      const x = 340 + i * 62
      art += `<rect x="${x}" y="${lane.y}" width="56" height="32" rx="5" fill="#e2e8f0" stroke="${lane.stroke}" stroke-width="1.3"/>`
      art += `<text x="${x + 28}" y="${lane.y + 21}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${lane.vals[i]}</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 440" role="img" aria-label="The digit table for the radix exercise: the seven keys 329, 457, 657, 839, 436, 720, 355 against their ones, tens and hundreds columns, with the three pass registers below — pass 1 gives 720, 355, 436, 457, 657, 329, 839; pass 2 gives 720, 329, 436, 839, 355, 457, 657; pass 3 gives 329, 355, 436, 457, 657, 720, 839, the sorted register. Each lane is a stable counting sort on one digit column." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="22" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE DIGIT TABLE — seven keys, three digit columns, three pass registers</text>
  ${art}
  <text x="520" y="428" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">each lane a stable counting sort on one digit column — the last lane is the sorted register</text>
</svg>`
}

export const blocks43c: Block[] = [
  {
    kind: 'heading',
    text: 'Bucket sort: the linear bill that rides an assumption',
  },
  {
    kind: 'para',
    text: 'The third family sorts keys that are not addressable integers at all — measurements, fractions, anything spread over a known range. Bucket sort scatters $n$ keys into $n$ buckets by each key\'s position in the range, sorts the buckets individually with insertion sort, and concatenates. The scatter is direct address again — the key\'s value, rescaled, names a bucket — and the concatenation is one linear sweep. The only question the census must answer is how much sorting work happens INSIDE the buckets. Under uniformity, each bucket expects about one key and the answer is almost none; the whole family\'s honesty hinges on that "under uniformity", and the seat names it before it prices anything.',
  },
  {
    kind: 'para',
    text: 'Price the assumption\'s generosity first, at the collision census. Two uniform keys land in the same bucket with probability $1/n$, and there are $n(n-1)/2$ unordered pairs, so the expected collision count is $n(n-1)/(2n) = (n-1)/2$ — at $n = 8$: 3.5. Read it structurally: a uniform scatter of eight keys into eight buckets expects three-and-a-half colliding pairs in total, which means most buckets hold a single key and a couple hold two. The scatter is not a perfect deal. It is a good enough deal — and the next census prices exactly how good.',
  },
  {
    kind: 'equation',
    latex: 'E[\\text{collisions}] \\;=\\; \\binom{n}{2} \\cdot \\frac{1}{n} \\;=\\; \\frac{n(n-1)}{2n} \\;=\\; \\frac{n-1}{2}',
    note: 'At n = 8 the expectation is 3.5 colliding pairs across all buckets — the scatter\'s generosity, priced before any bucket is sorted.',
  },
  {
    kind: 'para',
    text: 'The insertion census prices the method itself. A bucket holding $n_i$ keys costs insertion sort at most $n_i(n_i-1)/2$ comparisons, and the expected square-sum does the accounting: per bucket, $E[n_i^2] = E[n_i] + E[n_i(n_i - 1)] = 1 + (n-1)/n$, so $E[\\Sigma n_i^2] = n + (n-1) = 2n - 1$, and the expected extra work beyond the linear scatter-and-collect is $E[\\Sigma n_i^2]/n - 1 = 1 - 1/n$ — at $n = 8$: $7/8 = 0.875$ comparisons-worth. That is the family\'s headline: expected constant extra work per key, the whole bill $\\Theta(n)$ expected. Uniformity, if it holds, nearly sorts the keys by itself, and insertion sort only mops up the 0.875.',
  },
  {
    kind: 'equation',
    latex: 'E\\left[\\textstyle\\sum n_i^2\\right]\\big/n \\;-\\; 1 \\;=\\; 1 - \\frac{1}{n}',
    note: 'The expected insertion census: at n = 8, $E[\\Sigma n_i^2] = 15$ and $15/8 - 1 = 7/8 = 0.875$ — expected constant extra work per key, the Θ(n) expected headline.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The assumption named, the worst case named',
    text: 'Uniformity is an ASSUMPTION, not a fact — the entire expected census leans on it. Name the failure: if all $n$ keys land in one bucket, insertion sort pays its full quadratic $n(n-1)/2$ — at $n = 8$: 28 comparisons against the 0.875 the expectation promised, a thirty-two-fold overshoot. Real data is rarely uniform: exam scores pile near the mean, file sizes grow heavy tails, zip codes cluster by region. The honest engineering statement: bucket sort is $\\Theta(n)$ expected ONLY under a distribution the input must actually satisfy, and the practitioner must either know that distribution, sample it into equal-frequency buckets, or keep a comparison sort as the fallback inside heavy buckets. The escape from comparisons keeps presenting its bill — now in assumptions instead of cells.',
  },
  {
    kind: 'figure',
    caption: 'The bucket panel: under uniformity, 8 keys spread across 8 buckets (loads 1, 1, 2, 1, 0, 1, 2, 0) and the expected extra insertion work is 7/8 = 0.875, with (n − 1)/2 = 3.5 expected collisions — the census stays Θ(n). In the degenerate lane, all eight keys land in bucket b2 and the bill is insertion\'s n(n − 1)/2 = 28 — the quadratic the assumption was supposed to keep at bay.',
    svg: alg43BucketUniformitySvg(),
  },
  {
    kind: 'para',
    text: 'The panel draws the deal and its breakdown side by side, same code and same $n$ on both sides. Under uniformity the eight keys spread — one here, two there, a couple of empties — and the expected extra insertion work is 0.875 comparisons-worth: the census is essentially the scatter itself, $\\Theta(n)$. In the degenerate lane all eight keys land in bucket b2 and the bill is insertion\'s 28 — the quadratic the assumption was supposed to keep at bay, arriving anyway. The difference between 0.875 and 28 is not in the code; it is entirely in where the keys fell. That is why the assumption is named rather than shrugged, and why the callout above keeps a fallback on retainer.',
  },
  {
    kind: 'heading',
    text: 'The honesty census: the model shift priced at scale',
  },
  {
    kind: 'para',
    text: 'The seat can now re-price its own thesis at the registers where it matters. At a million keys, a comparison sort cannot do better than $\\lg(10^6!) \\approx 18{,}488{,}885$ comparisons — the decision-tree floor of seat 4.1, evaluated honestly — while a counting sort over a compact range touches about $10^6$ keys plus the range\'s cells: roughly eighteen times fewer touches, banked by refusing to compare. At ten thousand keys the same gap reads $\\lg(10^4!) = 118{,}458$ against $10^4$ touches — a factor of about twelve. The gap widens as registers grow, because $\\lg(n!) \\approx n \\lg n - n \\lg e$ climbs superlinearly while the linear families do not. This is the honesty census: the bound binds the tree world only, and the price of leaving it — $k$ cells, $d$ passes, or uniformity — is real but flat.',
  },
  {
    kind: 'figure',
    caption: 'The model-shift panel: the decision-tree world (every verdict a comparison, floored at lg(n!) ≈ n lg n − n lg e) beside the direct-address row (the value is the address, billed at n keys + the range). The bottom band is the honesty census: lg(10⁶!) ≈ 18,488,885 comparisons against 1,000,000 cell touches, and lg(10⁴!) = 118,458 against 10,000 — the bound binds the left world only.',
    svg: alg43ModelShiftSvg(),
  },
  {
    kind: 'para',
    text: 'Take the seat\'s census home. The model shift: $\\lg(n!)$ binds comparisons, and direct address leaves the tree to pay $k$, then $d \\cdot (n+k)$, then uniformity. The walks: counting sort on $[4, 1, 3, 4, 2, 1, 0, 4]$ at 13 touches; radix\'s three stable passes ending at $[329, 355, 436, 457, 657, 720, 839]$; bucket\'s 0.875 expected against 28 degenerate. The hinge: stability, bought in the right-to-left walk, spent three times in radix and audited by the d-pass induction. The table below sets the three bills beside the floor they dodge — the one-page answer to "how does sorting beat $n \\lg n$?"',
  },
  {
    kind: 'table',
    caption: 'The seat\'s three bills beside the comparison floor they dodge: each family\'s census, what it pays with, and the fine print that keeps the escape honest.',
    head: ['family', 'the bill', 'pays with', 'the fine print'],
    rows: [
      ['comparison sorts (seats 4.1–4.2)', 'Θ(n lg n)', 'comparisons — lg(n!) is the floor', 'optimal in its model; the model is the cage'],
      ['counting sort', 'Θ(n + k)', 'direct address — k + 1 count cells', 'k must stay comparable to n'],
      ['radix sort', 'Θ(d(n + k))', 'd stable digit passes', 'one unstable pass corrupts it'],
      ['bucket sort', 'Θ(n) expected', 'the uniformity assumption', 'all in one bucket: Θ(n²) — 28 at n = 8'],
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Seat 4.1\'s decision-tree bound lg(n!) prices every comparison sort. What exactly does the bound bind — and why do the linear-time families not pay it?',
        options: [
          'It binds any sort that reads its input more than once; the linear families read each key once, so the bound never applies to them.',
          'It binds the comparison model — every tree node is an ordering question — so a method that never compares keys, reading values or digits directly, lives outside the tree and owes the bound nothing.',
          'It binds worst cases only, and counting, radix and bucket are average-case methods, so the bound is simply irrelevant to them.',
          'It binds in-place sorts; the linear families all use auxiliary arrays, and the bound\'s proof exempts methods with extra memory.',
          'It binds binary comparisons; the linear families still compare, just with ternary three-way comparisons that halve the tree\'s depth.',
        ],
        answer: 1,
        explain: 'The tree\'s nodes ARE the comparisons: separating n! possible orderings needs lg(n!) ≈ n lg n − n·lg e levels of ordering questions. Counting, radix and bucket never ask "is a before b?" — the key\'s value or a digit of it is read and used as an array address, so no node of any comparison tree is visited and the floor never engages. The escape is real but priced: k cells for counting, d·(n + k) for radix, uniformity for bucket. A is about scan counts, which the bound never mentions; C confuses worst and average cases; D invents a memory exemption the proof does not carry; E is false — the families do not compare at all.',
      },
      {
        q: 'The seat\'s counting census prices the register work on the witness [4, 1, 3, 4, 2, 1, 0, 4] with k = 4. The pinned figure is —',
        options: [
          '8 touches — one per key; the count row\'s cells ride free.',
          '5 touches — one per count cell; the keys ride free.',
          '21 touches — every read and every write charged separately, the all-in ledger.',
          '13 touches — the (k + 1) = 5 prefix cells + the n = 8 placement writes, grouped as n + (k + 1) = 8 + 5 either way.',
          '40 touches — n × (k + 1), every key checked against every cell.',
        ],
        answer: 3,
        explain: 'The census charges each key once across its bump-and-write round trip (8) and adds the prefix sweep\'s cells (5): 8 + 5 = 13 cell touches on the 8-key/5-cell register, the Θ(n + k) reading standing beside it. A and B each count one register only; C is the stricter all-in ledger — real, still linear, but not the pinned census; D invents a product the method never computes. The census\'s lesson is that linearity survives any reasonable accounting convention — even the strictest one stays linear here.',
      },
      {
        q: 'In the radix walk, 457 sits ahead of 657 in the pass-1 register and again in the pass-2 register. What guarantees the pair\'s order survives pass 1 → pass 2?',
        options: [
          'The hundreds digits — 4 < 6 — settle the pair at pass 2, the same pass that carries them forward.',
          'Stability: both keys read tens 5, so the tens-5 cell releases them in arrival order, carrying the pass-1 order forward untouched.',
          'Nothing needs to guarantee it — pass 2 re-sorts the register from scratch by full key value.',
          'An insertion sort inside each digit cell re-orders ties by full key value.',
          'Witness luck — with different keys the pair could flip at any pass, so nothing guarantees it.',
        ],
        answer: 1,
        explain: 'The pair shares its tens digit, so pass 2 cannot distinguish 457 from 657 — a stable counting sort hands equal-digit keys through in arrival order, and that arrival order is pass 1\'s ones-order (both read ones 7). The carried order is exactly what the d-pass induction consumes at pass 3, where hundreds 4 < 6 finally separates them. A names the wrong pass\'s digit; C denies the suffix order pass 2 certifies; D describes a machine this seat never built; E mistakes the guarantee for luck — the guarantee is the stability every pass is contractually required to have.',
      },
      {
        q: 'Bucket sort scatters n = 8 uniform keys into 8 buckets. What does the expected-census arithmetic price the EXTRA insertion work at, beyond the linear scatter-and-collect?',
        options: [
          '7/8 = 0.875 comparisons-worth — E[Σ n_i²]/n − 1 = 1 − 1/n.',
          '3.5 — the expected collision count is itself the extra work.',
          '28 — the quadratic is both the worst case and the expectation.',
          '0 — uniform keys never collide, so every bucket holds exactly one key.',
          '8 — one extra comparison per bucket, on average.',
        ],
        answer: 0,
        explain: 'The insertion census: E[Σ n_i²] = n + (n − 1) = 2n − 1 = 15 at n = 8, so the expected extra beyond the linear sweep is 15/8 − 1 = 7/8 = 0.875. The 3.5 is the collision census — (n − 1)/2 expected colliding pairs — a cousin of the bill, not the bill. The 28 is the worst case, all eight keys in one bucket: the assumption\'s failure, not its expectation. Uniform keys DO collide — 3.5 expected pairs — so C and D are both wrong, and E invents a per-bucket charge the arithmetic does not carry.',
      },
      {
        q: 'The honesty census re-prices the model shift at scale. Which line is the seat\'s honest bottom line at a million keys?',
        options: [
          'lg(10⁶!) ≈ 20 — the logarithm is tiny, so comparison sorting wins at scale.',
          'lg(10⁴!) = 118,458 at every register — comparison sorting is always cheaper, so the escape never pays.',
          '≈ 18,488,885 comparisons and ≈ 18,488,885 touches — the two models bill the same at a million keys.',
          '1,000,000 comparisons vs 1,000,000 touches — a tie, so choose between the models by implementation constants alone.',
          'lg(10⁶!) ≈ 18,488,885 comparisons in the tree against 10⁶ counting touches — a factor of about eighteen, banked by refusing to compare and paying k.',
        ],
        answer: 4,
        explain: 'The floor evaluated honestly: lg(n!) ≈ n lg n − n·lg e gives ≈ 18,488,885 comparisons at n = 10⁶, while a counting sort touches about 10⁶ keys plus the range\'s cells — roughly eighteen-fold fewer touches when the range is compact. A confuses the tree\'s depth ⌊lg 10⁶⌋ + 1 = 20 with the comparison count; B quotes the ten-thousand register\'s floor and denies the widening gap the arithmetic shows; C and D pretend the models bill the same, which the eighteen-fold gap refutes. The escape pays — in cells, passes, or assumptions — and at scale the payment is the bargain.',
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
            q: 'State the model shift in two sentences: what does the decision-tree bound lg(n!) actually bind, and what do counting, radix and bucket each pay to escape it?',
            solution: [
              'Take the bound first: $\\lg(n!) \\approx n \\lg n - n \\lg e$ is the decision tree\'s floor — n! permutation verdicts separated by ordering questions — so it prices the comparison model and nothing else.',
              'So, the shift: the linear families never ask "is a before b?" — they read each key\'s value or digits and let array indexing decide, leaving the tree unbuilt and the floor unpaid.',
              'Now, the three price tags: counting pays the value range $k$ (its census $n + (k + 1)$), radix pays $d \\cdot (n + k)$ — d stable digit passes — and bucket pays the uniformity assumption that keeps every bucket light.',
              'Check the escape is not free: each family swaps comparisons for a resource the comparison world never spends — addressable values, digit columns, or a spread guarantee.',
              'Hence the seat\'s law: the bound binds a model, not the world; step outside and the floor no longer applies — but the new bill must be named, priced, and defended.',
            ],
            answer: 'lg(n!) binds comparison sorting; counting pays k, radix pays d·(n + k), bucket pays uniformity — direct address replaces comparison.',
          },
          {
            q: 'Compute the count row, the prefix row and the result for the witness [3, 1, 3, 0] with k = 3, walking the placement right-to-left.',
            solution: [
              'Take the scan: four bumps land as $C[0] = 1$, $C[1] = 1$, $C[2] = 0$, $C[3] = 2$ — the 2-cell stays empty, and emptiness is information the sweep must carry.',
              'So, the sweep: $C[0] = 1$, $C[1] = 2$, $C[2] = 2$, $C[3] = 4$ — each cell now counts keys $\\le v$, and $C[3] = 4 = n$ checks the total.',
              'Now, the placement walk right-to-left through [3, 0, 1, 3]: the 3 decrements $C[3]$ to 3 and writes out[3] ← 3; the 0 decrements $C[0]$ to 0 and writes out[0] ← 0.',
              'Check the last two: the 1 decrements $C[1]$ to 1 and writes out[1] ← 1; the final 3 decrements $C[3]$ to 2 and writes out[2] ← 3 — every slot filled exactly once.',
              'Hence the result [0, 1, 3, 3] — sorted — and the census $(k + 1)$ prefix cells + n writes = 4 + 4 = 8 cell touches keeps the $\\Theta(n + k)$ reading.',
            ],
            answer: 'counts 1, 1, 0, 2; prefix 1, 2, 2, 4; result [0, 1, 3, 3] — 8 cell touches, Θ(n + k).',
          },
          {
            q: 'Price one radix pass and the whole d-pass bill on the seat\'s seven-key witness [329, 457, 657, 839, 436, 720, 355]: n = 7, base-10 digits.',
            solution: [
              'Take one pass\'s census on the witness: $n = 7$ keys bumped and the digit\'s $k = 10$ cells swept — $n + k = 17$ touches per pass.',
              'So, $d = 3$ digits in the largest key 839: the census reads $3 \\times 17 = 51$ touch-worths, the class bill $d \\cdot (n + k)$ with $k$ the digit range.',
              'Now, the comparison side at the same register: mergesort\'s exact engine bill at $n = 7$ is 14 comparisons, and the decision-tree floor is $\\lg(7!) \\approx 12.3$ — at this register the radix census honestly loses.',
              'Check the scaling: hold d and k fixed and the radix bill grows linearly in $n$, while the comparison floor climbs as $n \\lg n$ — the crossover arrives as registers grow, which is where the family earns its name.',
              'Hence the pricing: 17 touches per pass, 51 for the witness, class $\\Theta(d(n + k))$ — linear, comparison-free, honest about its overhead at small n.',
            ],
            answer: 'per pass 7 + 10 = 17 touches; d·(n + k) = 3 × 17 = 51 for the witness — the Θ(d(n + k)) class.',
          },
          {
            q: 'Compute the bucket census at n = 8: the expected collision count, the expected extra insertion work, and the worst case beside them.',
            solution: [
              'Take the collision census: $\\binom{8}{2} = 28$ unordered pairs, each colliding with probability $1/8$, so $E[\\text{collisions}] = 28/8 = 3.5 = (n - 1)/2$.',
              'So, the insertion census: $E[\\Sigma n_i^2] = n + (n - 1) = 15$ at $n = 8$, and the expected extra beyond the linear scatter is $E[\\Sigma n_i^2]/n - 1 = 15/8 - 1 = 7/8 = 0.875$.',
              'Now, the worst case: all eight keys in one bucket, and insertion sort pays its quadratic $n(n - 1)/2 = 8 \\times 7/2 = 28$ comparisons — the assumption\'s failure priced.',
              'Check the spread: 0.875 expected against 28 worst-case — a thirty-two-fold overshoot, which is why the assumption must be named and defended, never shrugged.',
              'Hence the bucket bill at n = 8: 3.5 expected collisions, 7/8 = 0.875 expected extra comparisons-worth, 28 if uniformity breaks.',
            ],
            answer: 'E[collisions] = 3.5; expected extra = 7/8 = 0.875; worst case n(n − 1)/2 = 28.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the placement phase on the seat\'s witness [4, 1, 3, 4, 2, 1, 0, 4] right-to-left, giving every decrement of the prefix row and every write into the result row, and confirm the census.',
            solution: [
              'Take the prefix row as the walk finds it: $1, 3, 4, 5, 8$ for values 0 through 4 — $C[v]$ is the slot ceiling for value $v$.',
              'Now, right-to-left through [4, 0, 1, 2, 4, 3, 1, 4]: the 4 decrements $C[4]$ 8 → 7 and writes out[7] ← 4; the 0 decrements $C[0]$ 1 → 0 and writes out[0] ← 0.',
              'So, the next four: the 1 decrements $C[1]$ 3 → 2 and writes out[2] ← 1; the 2 decrements $C[2]$ 4 → 3 and writes out[3] ← 2; the 4 decrements $C[4]$ 7 → 6 and writes out[6] ← 4; the 3 decrements $C[3]$ 5 → 4 and writes out[4] ← 3.',
              'Check the final three: the 1 decrements $C[1]$ 2 → 1 and writes out[1] ← 1; the 4 decrements $C[4]$ 6 → 5 and writes out[5] ← 4 — every slot 0 through 7 filled exactly once.',
              'Hence the result $[0, 1, 1, 2, 3, 4, 4, 4]$ and the census $(k + 1)$ prefix cells + n writes = 5 + 8 = 13 cell touches — the strip below draws the eight arrows, key by key.',
            ],
            answer: 'out = [0, 1, 1, 2, 3, 4, 4, 4]; 5 prefix cells + 8 writes = 13 cell touches, walked right-to-left.',
            figures: [
              {
                caption: 'The placement walk strip: the witness read right-to-left, each key\'s arrow landing on the slot its decremented prefix cell names — the three 4s take slots 5, 6 and 7 in input order, which is the stability radix leans on.',
                svg: alg43PlacementStripSvg(),
              },
            ],
          },
          {
            q: 'Build the digit table for the radix witness [329, 457, 657, 839, 436, 720, 355] — ones, tens, hundreds for each key — and derive all three pass registers from it, confirming each against the seat\'s walk.',
            solution: [
              'Take the table first, reading each key\'s digits: 329 gives ones 9, tens 2, hundreds 3; 457 gives 7, 5, 4; 657 gives 7, 5, 6; 839 gives 9, 3, 8; 436 gives 6, 3, 4; 720 gives 0, 2, 7; 355 gives 5, 5, 3.',
              'So, pass 1 sorts by ones: the 0-cell releases 720, the 5-cell 355, the 6-cell 436, the 7-cell 457 then 657 (arrival order), the 9-cell 329 then 839 — the register $[720, 355, 436, 457, 657, 329, 839]$.',
              'Now, pass 2 sorts that register by tens: 2 → 720 then 329, 3 → 436 then 839, 5 → 355 then 457 then 657 — $[720, 329, 436, 839, 355, 457, 657]$, with 457 still ahead of 657 because no pass ever compared them.',
              'Check pass 3 by hundreds: 3 → 329 then 355, 4 → 436 then 457, then 657, 720, 839 — $[329, 355, 436, 457, 657, 720, 839]$, sorted, matching every register the seat walked.',
              'Hence the digit table is the whole method: three digit columns, three stable counting sorts, and the sorted register falls out of the columns alone.',
            ],
            answer: '[720, 355, 436, 457, 657, 329, 839] → [720, 329, 436, 839, 355, 457, 657] → [329, 355, 436, 457, 657, 720, 839].',
            figures: [
              {
                caption: 'The digit table: the seven keys against their three digit columns, with the pass registers as lanes below — each lane a stable counting sort on one column, the last lane the sorted register.',
                svg: alg43DigitTableSvg(),
              },
            ],
          },
          {
            q: 'Track the pair 436 and 839 through all three radix passes and name exactly which pass\'s stability guarantees their final order — then say what an unstable pass 2 would (and would not) break.',
            solution: [
              'Take the digits: 436 reads ones 6, tens 3, hundreds 4; 839 reads ones 9, tens 3, hundreds 8 — the pair shares its tens digit, so pass 2 cannot separate them.',
              'So, pass 1 decides their provisional order by ones: $6 < 9$ puts 436 ahead of 839, and the ones-cells release them in that relative position inside the pass-1 register.',
              'Now, pass 2: both land in the tens-3 cell, and stability releases them in arrival order — 436 ahead of 839, the pass-1 work carried through untouched.',
              'Check pass 3: hundreds $4 < 8$ separates them anyway, so on THIS pair the final order would survive an unstable pass 2 — which is exactly why the seat\'s guarantee is the stable hand-off itself and not witness luck.',
              'Hence the reading: stability carries lower-digit order forward; this witness happens to self-heal, and the L3 set builds the twin-key witness where no repair is possible.',
            ],
            answer: 'pass 1 orders them (ones 6 < 9); pass 2\'s stability carries the order through the shared tens-3 cell; pass 3\'s hundreds (4 < 8) agree.',
          },
          {
            q: 'Sort [2, 5, 2, 5, 2] by counting sort with k = 5 and count the register\'s cell touches under the seat\'s census convention.',
            solution: [
              'Take the scan: five bumps land as $C[2] = 3$ and $C[5] = 2$, every other cell empty — a sparse multiset whose empty cells still cost their touches.',
              'So, the sweep: $C[0] = 0$, $C[1] = 0$, $C[2] = 3$, $C[3] = 3$, $C[4] = 3$, $C[5] = 5$ — the zeros are real slot bounds; value 5 owns slots 3 and 4 alone.',
              'Now, the walk right-to-left through [2, 5, 2, 5, 2]: the 2 decrements $C[2]$ 3 → 2 and writes out[2] ← 2; the 5 decrements $C[5]$ 5 → 4 and writes out[4] ← 5; the 2 decrements $C[2]$ to 1 and writes out[1] ← 2.',
              'Check the last two: the 5 decrements $C[5]$ to 3 and writes out[3] ← 5; the 2 decrements $C[2]$ to 0 and writes out[0] ← 2 — the result $[2, 2, 2, 5, 5]$.',
              'Hence the census: $(k + 1)$ prefix cells + n writes = 6 + 5 = 11 cell touches on the 5-key/6-cell register — $\\Theta(n + k)$ with the empty cells priced honestly.',
            ],
            answer: 'result [2, 2, 2, 5, 5]; census 6 + 5 = 11 cell touches — empties are touches too.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design the model-shift argument for a specific key family: a million exam scores, each an integer in 0..100. Argue why lg(n!) does not bind, what the counting bill is, and what property of the keys direct address spends.',
            solution: [
              'Split the design into its three moves — escape, bill, and the spent property — each argued, not asserted.',
              'Take the escape: the scores are integers in $0..100$, so $k = 100$ and a method can read score $s$ and address cell $C[s]$ directly — no ordering question is ever asked, so at $n = 10^6$ the decision tree and its $\\lg(10^6!) \\approx 18{,}488{,}885$ floor never get built.',
              'So, the bill: $n + (k + 1) \\approx 1{,}000{,}101$ touches against roughly eighteen million comparisons-worth of floor — a factor of about eighteen banked by refusing to compare.',
              'Now, the spent property: the keys must be discrete and enumerable — a value that names an array index. Continuous keys (reals between 0 and 1) have no cell to address; bucket sort\'s uniformity assumption is the patch for exactly that gap.',
              'Check the honesty: the escape is priced, not free — $k = 100$ is trivial here, but a family with $k$ in the billions would pay more in cells than the floor would in comparisons.',
              'Hence the design: direct address is lawful exactly when the values form a small enumerable set, and the argument must name $k$, name the bill, and name the assumption it does not need.',
            ],
            answer: 'lg(10⁶!) ≈ 18,488,885 never binds (no comparisons are made); the bill is n + (k + 1) ≈ 1,000,101 touches; the spent property is addressability — bounded, discrete values.',
          },
          {
            q: 'Construct the smallest witness on which one unstable counting pass ruins LSD radix sort, and prove the corruption cannot be repaired.',
            solution: [
              'Split the search: corruption needs two keys whose low digit differs (so an early pass orders them) and whose remaining digits agree (so no later pass can repair) — the minimal case is two 2-digit keys with equal tens.',
              'So, take the witness [51, 52]: pass 1 reads ones, $1 < 2$, and a stable counting sort releases [51, 52] — the correct order banked after one pass.',
              'Now, pass 2 reads tens: both keys read 5, so the tens-cell holds both, and an unstable sort may release 52 before 51 — the ones-order silently destroyed by the very pass that could not tell the keys apart.',
              'Check the repair: there is no pass 3, and every digit the keys have left is the shared 5 — no future reading distinguishes 51 from 52, so the corruption is final and the output [52, 51] is wrong.',
              'Hence the design law: radix\'s correctness is exactly as strong as its weakest pass\'s stability — one unstable pass among d suffices to break it, and two keys with $d = 2$ are the cleanest witness of the break.',
            ],
            answer: '[51, 52] with an unstable tens pass — the ones-order dies at pass 2 and no later digit can repair it; stability is load-bearing.',
          },
          {
            q: 'A colleague\'s bucket sort receives keys concentrated in one decile of the range and bills like insertion sort. Design the diagnosis, price the failure at n = 8, and sketch the repair.',
            solution: [
              'Split the diagnosis into a measurement and a threshold: after the scatter, record the maximum bucket load m, and compare it against the uniform expectation of one key per bucket.',
              'Take the priced failure: one bucket holding all $m = n = 8$ keys pays insertion\'s quadratic $n(n - 1)/2 = 8 \\times 7/2 = 28$ comparisons against the $7/8 = 0.875$ the expectation promised — a thirty-two-fold overshoot.',
              'So, the reading: max load $m \\approx n$ means the uniformity assumption failed — the keys\' distribution is not flat over the range, and the bucket boundaries mis-describe it.',
              'Now, the repair, in increasing ambition: enlarge the bucket count for narrower cells; map keys through their empirical distribution (equal-frequency buckets built from a sample); or recurse into heavy buckets with a comparison sort as the escape hatch.',
              'Check the honesty: every repair re-introduces structure (the empirical distribution) or comparisons (the recursion) — the linear bill always buys itself with an assumption or a floor.',
              'Hence the design: measure m, name the broken assumption, and choose the repair that re-prices honestly rather than hoping the next batch is uniform.',
            ],
            answer: 'diagnose with max bucket load m (uniform: 1); the failure bills n(n − 1)/2 = 28 at n = 8; repair by narrower buckets, equal-frequency mapping, or comparison-sorted recursion into heavy buckets.',
          },
          {
            q: 'Craft the crossover bound: for which value ranges k does counting sort\'s census beat mergesort\'s exact bill at n = 8, where mergesort pays 17 comparisons?',
            solution: [
              'Take the two bills at $n = 8$: counting\'s census reads $n + (k + 1) = k + 9$ touches, and mergesort\'s exact engine bill is $8 \\lg 8 - 8 + 1 = 24 - 8 + 1 = 17$ comparisons.',
              'So, the crossover: $k + 9 < 17$ means $k < 8$ — the value range must stay under the register size for the escape to pay at this register.',
              'Now, check the seat\'s own witness: $k = 4$ gives $8 + 5 = 13$ touches against 17 comparisons — counting wins by four, the census the engine pinned.',
              'Check the failure side: $k = 16$ gives $8 + 17 = 25$ touches — the cells now cost more than the comparisons would, and the comparison sort at $\\Theta(n \\lg n)$ is the better buy.',
              'Hence the bound-craft: counting is the right tool exactly when $k = O(n)$ — the honest crossover at $n = 8$ is $k \\le 7$, and the general law $k < n(\\lg n - 2)$ is the same sentence solved for k.',
            ],
            answer: 'counting wins when k + 9 < 17, i.e. k ≤ 7 at n = 8; the witness\'s k = 4 gives 13 vs 17 — the law is k < n(lg n − 2), k = O(n).',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 44 part part-alg44-a.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 44 part part-alg44-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.4 'Selection: the Median in    */
/*  Linear Time' — part B: randomized select as quicksort's partition   */
/*  run selfishly, the (pivot rank r, target t) dynamic program with    */
/*  t = r allowed, the E(3) = 22/9 enumeration, and the pinned ladder   */
/*  of expected bills. Body figure: alg44SelectDPPanelSvg.              */
/* ------------------------------------------------------------------ */

/* Body figure — the select DP panel: the pivot-rank strip for n = 3
   with side-containment arrows, the three pivot cases beside it, and
   the boxed E(3) = 22/9 enumeration. */
function alg44SelectDPPanelSvg(): string {
  let art = ''
  const cx = [130, 220, 310]
  const labels = ['rank 1', 'rank 2', 'rank 3']
  for (let i = 0; i < 3; i++) {
    const sw = i === 1 ? 2.5 : 1.4
    const stroke = i === 1 ? '#7c3aed' : '#334155'
    art += `<rect x="${cx[i] - 40}" y="64" width="80" height="46" rx="6" fill="#ffffff" stroke="${stroke}" stroke-width="${sw}"/>`
    art += `<text x="${cx[i]}" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${labels[i]}</text>`
  }
  art += `<text x="220" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">the target t = 2 lives at rank 2</text>`
  art += `<line x1="130" y1="110" x2="126" y2="150" stroke="#2563eb" stroke-width="1.4"/>`
  art += `<line x1="220" y1="110" x2="276" y2="150" stroke="#059669" stroke-width="1.4"/>`
  art += `<line x1="310" y1="110" x2="426" y2="150" stroke="#2563eb" stroke-width="1.4"/>`
  art += `<rect x="56" y="150" width="140" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>`
  art += `<text x="126" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">r above t → keep LEFT</text>`
  art += `<rect x="210" y="150" width="132" height="38" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="276" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">r = t: STOP</text>`
  art += `<text x="276" y="182" text-anchor="middle" font-size="10.5" fill="#334155">0 further comparisons</text>`
  art += `<rect x="356" y="150" width="140" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>`
  art += `<text x="426" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">r below t → keep RIGHT</text>`
  art += `<text x="240" y="200" text-anchor="middle" font-size="10.5" fill="#64748b">the pivot lands at rank r: one side dies, one recurses, equality stops the hunt</text>`
  const rows = [
    { y: 64, t1: 'CASE r = 1 · probability 1/3 · the pivot is the smallest', t2: 'the target hides right: recurse on 2 keys, E(2, 1) = 1' },
    { y: 126, t1: 'CASE r = 2 · probability 1/3 · here r = t', t2: 'the model stops, honestly named — 0 further comparisons' },
    { y: 188, t1: 'CASE r = 3 · probability 1/3 · the pivot is the largest', t2: 'the target hides left: recurse on 2 keys, E(2, 2) = 1' },
  ]
  for (const row of rows) {
    art += `<rect x="500" y="${row.y}" width="440" height="52" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`
    art += `<text x="514" y="${row.y + 20}" font-size="11.5" font-weight="700" fill="#1e293b">${row.t1}</text>`
    art += `<text x="514" y="${row.y + 38}" font-size="11.5" fill="#2563eb">${row.t2}</text>`
  }
  art += `<line x1="352" y1="86" x2="498" y2="86" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="352" y1="92" x2="498" y2="148" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="352" y1="98" x2="498" y2="210" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<rect x="500" y="250" width="440" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  art += `<text x="720" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">E(3, 2) = 2 + (1/3)(1 + 0 + 1) = 8/3 ≈ 2.6667</text>`
  art += `<text x="720" y="296" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">average over t: (7/3 + 8/3 + 7/3)/3 = 22/9 ≈ 2.4444</text>`
  art += `<text x="70" y="224" font-size="11.5" fill="#334155">every partition of 3 keys costs 2 comparisons — the (n − 1) term</text>`
  art += `<text x="70" y="244" font-size="11.5" fill="#334155">then ONE side recurses — never both, the both-sides sum deleted</text>`
  art += `<text x="70" y="264" font-size="11.5" fill="#334155">E(2, 1) = E(2, 2) = 1 — the base census at n = 2</text>`
  art += `<text x="70" y="284" font-size="11.5" fill="#334155">the model allows t = r: the target may equal the pivot rank</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The select dynamic program panel for n equals 3 with target t equals 2: the pivot-rank strip shows ranks 1, 2 and 3 with containment arrows to keep left when r is greater than t, stop when r equals t, and keep right when r is less than t. Beside it the three pivot cases each carry probability one third, recursing on two keys with cost 1 or stopping at zero, and the boxed enumeration computes E of 3 comma 2 as 8 thirds, then averages over the three targets to 22 ninths, about 2.4444 comparisons." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SELECT DP PANEL — PIVOT RANK r MEETS TARGET t</text>
  <text x="240" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 3, a median hunt</text>
  ${art}
  <text x="480" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">E(2) = 1 · E(3) = 22/9 ≈ 2.4444 · E(5) = 6.0800 · E(8) = 12.5393</text>
  <text x="480" y="374" text-anchor="middle" font-size="11.5" fill="#334155">E(100) = 271.086, under 4n = 400 · E(200) = 565.741, inside (2n, 4n) = (400, 800)</text>
  <text x="480" y="398" text-anchor="middle" font-size="11" fill="#64748b">the expected bill crosses n early, then flattens under the 4n ceiling — selection is linear in expectation</text>
</svg>`
}

export const blocks44b: Block[] = [
  {
    kind: 'heading',
    text: 'Randomized select: quicksort, run selfishly',
  },
  {
    kind: 'para',
    text: 'Part A priced the extremes exactly; now the median, where no bracket helps. The chapter\'s most successful engine is the right starting point: partition, the machine seat 4.2 already priced inside quicksort. Choose a pivot, sweep the register once — n - 1 \\text{ comparisons} — and the sweep leaves the smaller keys on the left, the larger on the right, and the pivot at its FINAL rank r, the rank it would hold in the sorted order. Quicksort then recurses on both sides, and that both-sides sum is precisely what compounds into its $n \\lg n$-shaped expected bill. Selection notices something greedy and true: to find the k-th smallest, exactly one side contains the answer. If the pivot lands at $r > k$, the target hides among the $r - 1$ keys to the left; if $r < k$, among the $n - r$ keys to the right; if $r = k$, the pivot itself is the answer and the hunt is over.',
  },
  {
    kind: 'para',
    text: 'So randomized select is quicksort with the both-sides sum deleted. Run partition, look at the pivot\'s rank r against the target k, and recurse into ONE side — the other side is certified dead and never touched again. The expected cost needs a model, and the model deserves to be named honestly before it is priced. The pivot\'s rank r is uniform over $\\{1, \\dots, n\\}$ — that is what randomizing the pivot choice buys. The target t is one fixed rank of the hunt, and when the DP is averaged into a single number E(n), the target is taken uniform over the same range. Crucially, the model ALLOWS $t = r$: the case where the pivot lands exactly on the target is a legitimate, terminating case of the recurrence, not a glitch to be excluded — and this seat says so out loud, because a DP that quietly forbids the stopping case would flatter the bill.',
  },
  {
    kind: 'equation',
    latex: 'E(n, t) = (n - 1) + \\frac{1}{n} \\left( \\sum_{r < t} E(n - r,\\; t - r) + \\sum_{r > t} E(r - 1,\\; t) \\right), \\quad E(1, t) = 0',
    note: 'The (pivot rank r, target t) dynamic program: the partition tax n − 1 up front, then exactly one side recursed. The case r = t contributes the zero that stops the hunt, and the model allows it.',
  },
  {
    kind: 'para',
    text: 'Read the recurrence slowly, because its shape IS the argument. Every call pays $n - 1$ for the partition — that term is unavoidable, the sweep must classify every key against the pivot. Then the pivot\'s rank r splits three ways. When $r = t$ the recursion contributes zero: the pivot is the answer. When $r < t$ the answer is to the right, in a subproblem of size $n - r$ whose target shifts down to $t - r$ (the left side, including the pivot, is gone). When $r > t$ the answer is to the left, in a subproblem of size $r - 1$ with the target unchanged. Each branch is taken with probability $1/n$, and — this is the deletion that separates select from quicksort — no branch ever contains a sum over BOTH sides. The expected bill of a one-sided quicksort is the object this recurrence prices.',
  },
  {
    kind: 'figure',
    caption: 'The select DP panel at n = 3, target t = 2: the pivot-rank strip with the side-containment arrows, the three pivot cases each at probability 1/3, and the boxed enumeration E(3, 2) = 8/3 averaging to E(3) = 22/9 ≈ 2.4444.',
    svg: alg44SelectDPPanelSvg(),
  },
  {
    kind: 'derivation',
    title: 'The E(3) enumeration: three pivot cases, three targets',
    statement: 'Compute E(3) directly from the (r, t) dynamic program, walking every pivot case at every target, with t = r allowed as a stopping case.',
    steps: [
      { label: 'the model, named honestly', formula: 'E(n, t) = (n - 1) + \\frac{1}{n} \\big( \\sum_{r < t} E(n - r,\\, t - r) + \\sum_{r > t} E(r - 1,\\, t) \\big)', explanation: 'Each call pays n − 1 for the partition, then recurses on exactly one side; the sum r = t term is absent because it contributes zero, the case the model explicitly allows.' },
      { label: 'the base', formula: 'E(1, t) = 0, \\;\\; E(2, 1) = E(2, 2) = 1', explanation: 'A one-key hunt is free; a two-key hunt pays one partition comparison and then either stops or recurses on a single key — so E(2) = 1, the first pinned value.' },
      { label: 'target t = 1', formula: 'E(3, 1) = 2 + \\frac{1}{3}(0 + E(1, 1) + E(2, 1)) = 2 + \\frac{1}{3} = \\frac{7}{3}', explanation: 'At r = 1 the pivot IS the minimum and the hunt stops; at r = 2 and r = 3 the target hides left, in subproblems of size 1 and 2 respectively.' },
      { label: 'target t = 2', formula: 'E(3, 2) = 2 + \\frac{1}{3}(E(2, 1) + 0 + E(2, 2)) = 2 + \\frac{2}{3} = \\frac{8}{3}', explanation: 'The median hunt: r = 1 keeps the right side, r = 2 stops with t = r, r = 3 keeps the left side — the three cases the figure boxes beside the strip.' },
      { label: 'target t = 3', formula: 'E(3, 3) = \\frac{7}{3}', explanation: 'The mirror of t = 1: stopping early at r = 3, otherwise recursing right into sizes 2 and 1. Symmetry makes the two extreme targets identical, as they must be.' },
      { label: 'the average over t', formula: 'E(3) = \\frac{1}{3} \\left( \\frac{7}{3} + \\frac{8}{3} + \\frac{7}{3} \\right) = \\frac{22}{9} \\approx 2.4444', explanation: 'With the target uniform, the three rows average into the pinned E(3): the middle target is the dearest because no pivot rank stops it for free except exactly r = 2.' },
    ],
    result: 'E(3) = 22/9 ≈ 2.4444 comparisons — the full three-case walk, boxed beside the pivot-rank strip in the figure, with E(2) = 1 confirmed on the way.',
  },
  {
    kind: 'table',
    head: ['n', 'pinned E(n)', 'how to read it'],
    rows: [
      ['2', '1', 'the base census: one comparison settles any two-key hunt'],
      ['3', '22/9 ≈ 2.4444', 'the three-case enumeration walked above and boxed in the figure'],
      ['5', '6.0800', 'already above n — the partition tax compounds faster than the shrink'],
      ['8', '12.5393', 'well past n but nowhere near any sort\'s bill for one statistic'],
      ['100', '271.086', 'under 4n = 400 — the linear rate asserted for the engine'],
      ['200', '565.741', 'inside (2n, 4n) = (400, 800), the ceiling holding as n doubles'],
    ],
  },
  {
    kind: 'para',
    text: 'The ladder earns its slope honestly. At the small sizes the expected bill sits above n — $E(5) = 6.0800$ and $E(8) = 12.5393$ — because every level pays the full partition tax before it shrinks, and unlucky pivots shave only a key or two off the subproblem. But the shrink is multiplicative in expectation, not additive: a random pivot removes a random FRACTION of the remaining keys, so the expected sizes decay geometrically, and the pinned big values show it — $E(100) = 271.086$, under the $4n$ ceiling of 400, and $E(200) = 565.741$, comfortably inside $(2n, 4n) = (400, 800)$ as n doubles. Both big readings hold their ceilings at once; that is the linear rate, priced in exact decimals rather than asserted in asymptotic notation.',
  },
  {
    kind: 'para',
    text: 'Where does the fraction come from? A cleaner way to see the $4n$ ceiling: at each level of the one-sided recursion, the expected fraction of keys surviving is strictly below 1 — averaging the two worst cases (pivot smallest, pivot largest) against the favorable middle ranks gives a survival factor near $3/4$ per round, so the expected subproblem sizes form a decaying geometric series and the expected total work is a constant multiple of n. The DP computes that constant to four decimals; the median-of-medians engine in part C will prove a similar bound DETERMINISTICALLY by forcing the pivot to be good. The two parts are the same decay argument twice — once entrusted to luck, once to a guarantee.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Expected is not guaranteed',
    text: 'Keep the books honest: randomized select\'s WORST case is quadratic, and no shuffle changes that. If the pivot lands at an extreme rank over and over — adversary-chosen, not random — each partition peels off one key, the subproblem shrinks from n to n − 1 to n − 2, and the bill sums to Θ(n²). The pinned E(n) values are expectations over the pivot randomness, not promises to a worst-case client. This is exactly the gap part C closes: the median-of-medians pivot is not random at all, it is CERTIFIED to be good enough, and the guarantee that emerges — T(n) = T(n/5) + T(7n/10) + Θ(n) — holds for every input, adversarial or friendly. Expected linear first, guaranteed linear second: that ordering is the history of the problem, and this seat keeps it.',
  },
  {
    kind: 'example',
    title: 'One-sided partition, walked on our register for the 3rd order statistic',
    steps: [
      'Take the register [12, 28, 33, 47, 55, 91, 7, 3] and hunt the 3rd order statistic, t = 3. Choose pivot 47 and sweep: the keys smaller than 47 are {12, 33, 7, 3}, and 47 lands at rank r = 5. Since r = 5 exceeds t = 3, the answer hides among the r − 1 = 4 keys to the left — the entire right side, 55 and 91 included, is certified dead and never touched again.',
      'Recurse left on [12, 33, 7, 3] with target t = 3 unchanged. Choose pivot 33 and sweep its 3 keys: 33 is the largest, landing at rank r = 4 of 4. Again r exceeds t, so recurse into its left side {12, 7, 3} and abandon 33 itself.',
      'Recurse on [12, 7, 3], target t = 3. Choose pivot 12 and sweep its 2 keys: 12 is the largest of the three, at rank r = 3 — and here r = t, the case the model allows and names: the pivot is the answer, the hunt stops with zero further work.',
      'Check the answer against the sorted census of the register, [3, 7, 12, 28, 33, 47, 55, 91]: position 3 holds 12, exactly what the walk returned. The bill on this particular pivot run was 7 + 3 + 2 = 12 comparisons — three partitions, each charged n − 1 on its own subproblem, and never once a both-sides sum.',
    ],
    answer: 'The 3rd order statistic is 12, returned by three one-sided partitions; the sorted register [3, 7, 12, 28, 33, 47, 55, 91] confirms rank 3 holds 12.',
  },
  {
    kind: 'para',
    text: 'One habit of mind before the deterministic turn. Notice that the walk above never SORTED anything: after each partition, most of the register was written off without a single comparison inside it. That is the economic core of selection — partitioning certifies ranks in bulk, and certification is what the client is buying. Randomized select buys it at an expected price under $4n$, and the price is honest because the model behind E(n) was stated with its stopping case included. What remains is to remove the word expected. The next part builds a pivot good enough to guarantee the shrink, using — of all things — the very census seat 4.1 built for sorting small groups.',
  },
]

// ---------------------------------------------------------------------------
// seat 44 part part-alg44-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.4 'Selection: the Median in    */
/*  Linear Time' — part C: the median-of-medians guarantee (groups of   */
/*  five, the 7-comparison group sort, the 3n/10 discard census, the    */
/*  0.9 decay and the 10-level cap), the chapter-3 witness statistics   */
/*  walk, the quiz, twelve exercises with two solution figures, and     */
/*  the chapter close. Body figure: alg44MoMDecaySvg.                   */
/* ------------------------------------------------------------------ */

/* Body figure — the median-of-medians decay: n split into the medians
   (n/5), the guaranteed discard (3n/10), and the recursion (7n/10);
   below, the level mass shrinking by 0.9 with the 10-level cap boxed. */
function alg44MoMDecaySvg(): string {
  let art = ''
  const seg = [
    { x: 80, w: 160, stroke: '#2563eb', label: 'the medians: n/5 = 20' },
    { x: 240, w: 240, stroke: '#dc2626', label: 'the discard: ≥ 3·⌊g/2⌋ = 30' },
    { x: 480, w: 400, stroke: '#059669', label: 'the recurse: ≤ 7n/10 = 50' },
  ]
  for (const s of seg) {
    art += `<rect x="${s.x}" y="56" width="${s.w}" height="34" fill="${s.stroke}" fill-opacity="0.15" stroke="${s.stroke}" stroke-width="1.6"/>`
    art += `<text x="${s.x + s.w / 2}" y="77" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${s.label}</text>`
  }
  art += `<rect x="80" y="56" width="800" height="34" fill="none" stroke="#334155" stroke-width="1.4"/>`
  const ticks: Array<[number, string]> = [[80, '0'], [240, '0.2n'], [480, '0.5n'], [880, 'n']]
  for (const t of ticks) {
    art += `<text x="${t[0]}" y="106" text-anchor="middle" font-size="10.5" fill="#64748b">${t[1]}</text>`
  }
  const widths = [800, 720, 648, 583, 525, 472]
  const names = ['level 0: n = 100', 'level 1: 0.9n = 90', 'level 2: 0.81n = 81', 'level 3: 0.729n = 72.9', 'level 4: 0.6561n ≈ 65.6', 'level 5: 0.59n ≈ 59']
  for (let k = 0; k < 6; k++) {
    const y = 150 + k * 24
    art += `<rect x="90" y="${y}" width="${widths[k]}" height="16" fill="#7c3aed" fill-opacity="0.25" stroke="#7c3aed" stroke-width="1.2"/>`
    art += `<text x="${92 + widths[k]}" y="${y + 12.5}" font-size="10.5" fill="#334155">${names[k]}</text>`
  }
  art += `<rect x="700" y="300" width="240" height="78" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`
  art += `<text x="820" y="322" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">THE GEOMETRIC CAP</text>`
  art += `<text x="820" y="344" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">1/5 + 7/10 = 0.9, short of 1</text>`
  art += `<text x="820" y="366" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">1/(1 − 0.9) = 10 levels</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The median-of-medians decay at n equals 100: the top bar splits the register into the medians segment n over 5 equaling 20 keys, the shaded discard segment of at least 3 floor g over 2 equaling 30 keys, and the recursion segment of at most 7n over 10 equaling 50 keys. Below, the level mass shrinks from 100 to 90, 81, 72.9, about 65.6 and about 59 — a factor of 0.9 per level — and the geometric cap box reads 1/5 plus 7/10 equals 0.9, short of 1, so the sum 1 over 1 minus 0.9 caps the recursion at ten levels, which is the linear-time engine." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MEDIAN-OF-MEDIANS DECAY — n SPLITS AS 1/5, 3/10, 7/10</text>
  ${art}
  <text x="480" y="400" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">T(n) = T(n/5) + T(7n/10) + Θ(n) — the work shrinks geometrically, so the levels sum to a constant</text>
</svg>`
}

/* Solution figure — the winner's-path strip: champion 91, its three
   victims, the two-comparison runoff, and the census 7 + 2 = 9. */
function alg44WinnerPathSvg(): string {
  const vict = [
    { y: 80, v: '55', lab: 'round 1: 55 fell' },
    { y: 140, v: '7', lab: 'round 2: 7 fell' },
    { y: 200, v: '47', lab: 'the final: 47 fell' },
  ]
  let art = ''
  art += `<circle cx="150" cy="110" r="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.5"/>`
  art += `<text x="150" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">91</text>`
  for (const w of vict) {
    art += `<line x1="176" y1="102" x2="359" y2="${w.y - 4}" stroke="#d97706" stroke-width="1.4"/>`
    art += `<line x1="176" y1="118" x2="359" y2="${w.y + 4}" stroke="#d97706" stroke-width="1.4"/>`
    art += `<circle cx="380" cy="${w.y}" r="19" fill="#ffffff" stroke="#d97706" stroke-width="2"/>`
    art += `<text x="380" y="${w.y + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${w.v}</text>`
    art += `<text x="410" y="${w.y + 4}" font-size="10.5" fill="#64748b">${w.lab}</text>`
  }
  art += `<text x="150" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the champion played ⌈lg 8⌉ = 3 matches</text>`
  art += `<rect x="560" y="56" width="380" height="118" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>`
  art += `<text x="750" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE BEATEN LIST: 55, 7, 47</text>`
  art += `<text x="750" y="106" text-anchor="middle" font-size="11" fill="#334155">the second smallest lost to nobody but 91</text>`
  art += `<text x="750" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">runoff: 55 vs 7 → 7, then 7 vs 47 → 7</text>`
  art += `<text x="750" y="150" text-anchor="middle" font-size="10.5" fill="#64748b">⌈lg n⌉ − 1 = 2 comparisons settle a three-key minimum</text>`
  art += `<rect x="560" y="192" width="380" height="92" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  art += `<text x="750" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE CENSUS: 7 + 2 = 9</text>`
  art += `<text x="750" y="240" text-anchor="middle" font-size="11.5" fill="#1e293b">n − 1 + ⌈lg n⌉ − 1 = 7 + 2 = 9 = n + ⌈lg n⌉ − 2</text>`
  art += `<text x="750" y="262" text-anchor="middle" font-size="11" fill="#334155">pinned family: n = 4 → 4 · n = 6 → 7 · n = 8 → 9</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The winner's path strip for the register 12, 28, 33, 47, 55, 91, 7, 3: the champion 91 sits at the left with three amber lines to its victims, 55 from round one, 7 from round two and 47 from the final; the beaten list box runs the runoff 55 versus 7 giving 7, then 7 versus 47 giving 7, and the census box totals 7 plus 2 equals 9 comparisons, matching n plus ceiling lg n minus 2 at n equals 8." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WINNER\'S PATH — the champion\'s victims hold the second smallest</text>
  ${art}
  <text x="480" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">any key that never met the champion already lost to someone smaller — the path is the only certificate</text>
  <text x="480" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">second smallest of the register = 7 — the sorted census [3, 7, 12, 28, 33, 47, 55, 91] agrees</text>
  <text x="480" y="368" text-anchor="middle" font-size="11" fill="#64748b">the tournament paid 7, the runoff paid 2, and every one of the nine comparisons certified a rank</text>
</svg>`
}

/* Solution figure — the discard census strip for n = 25: five groups
   of five, medians row, pivot 30, and the census ≥ 6 discarded. */
function alg44DiscardCensusSvg(): string {
  const groups = [
    [4, 8, 17, 26, 91],
    [2, 11, 40, 55, 63],
    [6, 21, 30, 47, 78],
    [9, 15, 36, 70, 84],
    [3, 12, 27, 44, 58],
  ]
  let art = ''
  for (let i = 0; i < 5; i++) {
    const gx = 70 + i * 170
    art += `<text x="${gx + 80}" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">G${i + 1}</text>`
    art += `<rect x="${gx}" y="54" width="160" height="136" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>`
    for (let j = 0; j < 5; j++) {
      const cy = 62 + j * 26
      const med = j === 2
      art += `<rect x="${gx + 12}" y="${cy}" width="136" height="22" rx="4" fill="${med ? '#ffffff' : '#e2e8f0'}" stroke="${med ? '#7c3aed' : '#64748b'}" stroke-width="${med ? 2.2 : 1}"/>`
      art += `<text x="${gx + 80}" y="${cy + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${groups[i][j]}</text>`
    }
    art += `<circle cx="${gx + 80}" cy="216" r="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`
    art += `<text x="${gx + 80}" y="220.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${groups[i][2]}</text>`
  }
  art += `<text x="480" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">the medians row: g = ⌊25/5⌋ = 5 groups, each sorted at ⌈lg 5!⌉ = 7 comparisons</text>`
  art += `<rect x="330" y="274" width="300" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  art += `<text x="480" y="300" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">the pivot: the median of the medians = 30</text>`
  art += `<rect x="120" y="330" width="720" height="58" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`
  art += `<text x="480" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">eliminated ≥ 3·⌊g/2⌋ = 3·⌊5/2⌋ = 6 keys of 25 — guaranteed, not lucky</text>`
  art += `<text x="480" y="374" text-anchor="middle" font-size="11" fill="#334155">recurse ≤ 25 − 6 = 19 keys; the 7n/10 rate is this census as a fraction of n</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The discard census strip for twenty-five keys: five boxes G1 through G5 hold sorted groups of five with the middle cell of each boxed purple as the median, giving the medians row 17, 40, 30, 36, 27; the pivot box names 30 as the median of the medians, and the census box guarantees at least 3 floor g over 2 equals 6 keys eliminated of 25, leaving at most 19 for the recursion." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="960" height="420" fill="#ffffff"/>
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DISCARD CENSUS — FIVE GROUPS OF FIVE, SIX KEYS GUARANTEED GONE</text>
  ${art}
  <text x="480" y="408" text-anchor="middle" font-size="10.5" fill="#64748b">groups whose median sits above the pivot donate the median and its upper two — half the groups already suffice for the bound</text>
</svg>`
}

export const blocks44c: Block[] = [
  {
    kind: 'heading',
    text: 'Median-of-medians: a pivot with references',
  },
  {
    kind: 'para',
    text: 'Part B ended with the fine print: randomized select is linear in EXPECTATION, and its worst case is quadratic because a pivot can be catastrophically bad. The deterministic fix is not a better random seed — it is refusing to trust any pivot without references. The median-of-medians engine spends linear time CHECKING its pivot before using it: it inspects the whole register in batches of five, orders each batch, lifts out each batch\'s median, and then finds the median OF those medians by recursion. That pivot is not the true median, but it comes with a certified crowd around it — and the certified crowd is exactly what the recurrence needs. The beautiful part is the price of the certification: batching, ordering the batches, and partitioning all cost a constant number of passes over the data, so the check itself is Θ(n). Selection buys its guarantee with linear money, which is the only currency it can afford.',
  },
  {
    kind: 'para',
    text: 'The mechanics, beat by beat. Split the n keys into $g = \\lfloor n/5 \\rfloor$ groups of five — the leftover fewer-than-five keys are held aside and never enlarge the recursion. Sort each group and lift its median: a group of five needs $\\lceil \\lg 5! \\rceil$ comparisons, and here seat 4.1\'s decision-tree bound returns in the most satisfying way possible, because $\\lceil \\lg 120 \\rceil = 7$ and a bound-tight small sort spends exactly that. Recurse on the $\\lfloor n/5 \\rfloor$ medians to find their median — call it the pivot. Partition the register around the pivot, exactly as select did, and recurse into the ONE side containing the target. Every beat is linear except the recursions, and the recursions are the next two derivations\' business.',
  },
  {
    kind: 'list',
    items: [
      'Split the n keys into ⌊n/5⌋ groups of five; the leftover remainder keys are set aside and never enlarge a recursion.',
      'Sort each group at ⌈lg 5!⌉ = 7 comparisons and lift out its median — a bill of 7⌊n/5⌋, plainly linear, paid once.',
      'Recurse on the ⌊n/5⌋ medians to find their median: that element is the pivot, certified respectable rather than hoped respectable.',
      'Partition around the pivot: a guaranteed 3·⌊g/2⌋ keys sit certifiably on the pivot\'s far side and are eliminated without a single further comparison.',
      'Recurse into the one side containing the target — at most 7n/10 keys plus rounding, the same one-sided discipline as randomized select, now with references.',
    ],
  },
  {
    kind: 'derivation',
    title: 'The group census: ⌈lg 5!⌉ = 7, seat 4.1 returning',
    statement: 'Price sorting one group of five, and watch the chapter\'s opening bound reappear as selection\'s price list.',
    steps: [
      { label: 'the lower bound', formula: '\\lceil \\lg 5! \\rceil = \\lceil \\lg 120 \\rceil = 7', explanation: 'Five keys admit 5! = 120 orderings, lg 120 lies strictly between 6 and 7, so any comparison tree ordering five keys needs a leaf at depth at least 7 — seat 4.1\'s bound, evaluated at n = 5.' },
      { label: 'the match', formula: '7 comparisons suffice', explanation: 'A bound-tight five-key sort meets the floor exactly, so the census per group is 7, neither optimistic nor wasteful.' },
      { label: 'the aggregate', formula: '7 \\lfloor n/5 \\rfloor = \\Theta(n)', explanation: 'Linear in n at a constant of 7/5 comparisons per key, paid once before any recursion — the cheapest possible receipt for the information the medians row carries.' },
    ],
    result: 'Each group of five sorts at exactly ⌈lg 5!⌉ = 7 comparisons — the bound that opened the chapter closing the loop as selection\'s own price list.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why groups of FIVE — the arithmetic of the trick',
    text: 'The group size is not folklore; it is the smallest whole number that works. In a group of 5, the median dominates two keys and yields to two, so each median certifies three keys around itself; with half the medians certified on the pivot\'s side, the discard is 3·⌊g/2⌋ ≈ 3n/10 and the recursion keeps ≈ 7n/10. Try groups of 3: the discard is only ≈ n/3 and the recursion keeps ≈ 2n/3, so the level sum is 1/3 + 2/3 = 1 — decay fails, the recurrence stays quadratic. The five is exactly where the fractions first add to LESS than 1, and the seven-comparison group sort is exactly cheap enough to keep the overhead linear. The whole guarantee lives in the gap between 9/10 and 1.',
  },
  {
    kind: 'figure',
    caption: 'The decay picture at n = 100: the register splits into the medians (n/5 = 20), the guaranteed discard (≥ 3·⌊g/2⌋ = 30), and the recursion (≤ 7n/10 = 50); the level mass then shrinks by 0.9 per level, capped by the geometric sum 1/(1 − 0.9) = 10 levels.',
    svg: alg44MoMDecaySvg(),
  },
  {
    kind: 'derivation',
    title: 'The discard census: ≥ 3·⌊g/2⌋ keys eliminated',
    statement: 'Count the keys the pivot certifies off, and pin the census at n = 10, 25, 50, 100.',
    steps: [
      { label: 'the medians row', formula: 'g = \\lfloor n/5 \\rfloor \\text{ medians}', explanation: 'Each group median exceeds two keys of its own group — its lower two — so every median arrives at the pivot election carrying two certified subordinates.' },
      { label: 'the pivot election', formula: '\text{the median of the } g \text{ medians}', explanation: 'At least half the group medians are greater than or equal to the pivot; those ⌊g/2⌋ groups are the discard donors.' },
      { label: 'the donation', formula: '3 keys per donor group', explanation: 'A donor group\'s median is ≥ the pivot, and so are its two upper keys — three certifiably-large keys per donor, none of them the pivot itself.' },
      { label: 'the census', formula: 'eliminated \\geq 3 \\lfloor g/2 \\rfloor', explanation: 'Pinned and engine-verified: n = 10 discards ≥ 3, n = 25 ≥ 6, n = 50 ≥ 15, n = 100 ≥ 30 — exactly 0.30n at the hundred mark.' },
      { label: 'the recursion bound', formula: 'n - 3\\lfloor g/2 \\rfloor \\leq 7n/10 \\text{ (plus rounding)}', explanation: 'At n = 100 the survivor side holds at most 70 keys; the fraction 7n/10 in the recurrence is this census wearing asymptotic clothes.' },
    ],
    result: 'The pivot eliminates ≥ 3·⌊g/2⌋ = 3, 6, 15, 30 keys at n = 10, 25, 50, 100 — 0.30n at the pin — so the survivor recursion holds ≤ 7n/10 of the register.',
  },
  {
    kind: 'equation',
    latex: 'T(n) = T(n/5) + T(7n/10) + \\Theta(n), \\qquad \\frac{1}{5} + \\frac{7}{10} = \\frac{9}{10} < 1',
    note: 'Two recursions, one linear partition-and-census pass; the children hold n/5 + 7n/10 = 0.9n of the keys, so the level mass decays and the total stays linear.',
  },
  {
    kind: 'para',
    text: 'Now the payoff, and it is a one-line argument that took a decade to find. Each level of the recursion tree holds total subproblem mass $1/5 + 7/10 = 0.9$ of the level above: the medians\' recursion carries a fifth, the survivors\' recursion carries seven tenths, and the two together fail to reach the whole. A level mass that decays by $0.9$ per level sums to the geometric series $1 + 0.9 + 0.81 + 0.729 + \\dots$, whose infinite total is $1/(1 - 0.9) = 10$ — so even if the recursion ran forever, the linear per-level work would be multiplied by at most the constant 10. The recursion does not run forever, of course; it bottoms out quickly. The cap is the point: $T(n) = T(n/5) + T(7n/10) + \\Theta(n)$ is $\\Theta(n)$ for every input, adversarial or friendly, and the words expected and worst case finally price the same.',
  },
  {
    kind: 'para',
    text: 'Stand back and watch the two halves of the seat rhyme. Randomized select shrank by a random fraction and needed a probabilistic ceiling; median-of-medians shrank by a CERTIFIED fraction — the 3·⌊g/2⌋ census — and needs only arithmetic. Both are the same shape: partition once, certify ranks in bulk, recurse into one side. The difference is who vouches for the pivot — luck, or the groups of five. That difference is the difference between a quadratic worst case and the decade-closing guarantee, and it was bought with nothing more than seven comparisons per group and the discipline to count the discard honestly.',
  },
  {
    kind: 'example',
    title: 'The chapter-3 witness returns: every statistic named and priced',
    steps: [
      'Take the witness register from chapter 3, [12, 28, 33, 47, 55, 91, 7, 3], and its sorted census [3, 7, 12, 28, 33, 47, 55, 91] — the array this chapter has met at every seat, and the ground truth against which every machine here is checked.',
      'Now, name the statistics in rank order: the minimum is 3 and the maximum is 91, certified together by the pairwise tournament for ⌈3·8/2⌉ − 2 = 10 comparisons; the second smallest is 7, certified along the champion\'s path for n + ⌈lg n⌉ − 2 = 9; and the 3rd order statistic is the element at sorted position 3, which is 12.',
      'Now, the medians, where even n earns its keep: the lower median sits at position 4 and the upper median at position 5, so the register\'s upper median is 33, and the TRUE median is their average (28 + 33)/2 = 30.5 — a number that appears nowhere in the register, exactly as the lower/upper distinction promised in part A.',
      'Hence the witness closes the seat\'s ledger: one array, many statistics, each with its own honest price — and median-of-medians is the machine that certifies any middle rank in guaranteed linear time, without ever paying for the full sorted census.',
    ],
    answer: '3rd order statistic 12; upper median 33; true median 30.5 — all confirmed against the sorted census [3, 7, 12, 28, 33, 47, 55, 91].',
  },
  {
    kind: 'para',
    text: 'The check yourself below probes the seat\'s pinned numbers; the exercises then walk every census on our own registers, from the min/max tournament through the E(3) enumeration to the discard census of the groups of five. Two of the exercises carry solution figures — the winner\'s-path strip and the discard census strip — because these two arguments are the ones the chapter most wants you to be able to draw, not merely quote. Answer from the machines, not from memory: every number here is reachable by a walk you have already done once.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Why does sort-then-index overpay when the client wants ONE order statistic?',
        options: [
          'Because sorting is not comparison-optimal in practice',
          'Because the median of an even register is not an element of the register',
          'Because partition costs n − 1 comparisons at every level',
          'Because the client cannot specify the rank k precisely',
          'Because the full sort pays the whole census ⌈lg n!⌉, near n lg n, to obtain every rank at once, while selection certifies one rank for a linear bill',
        ],
        answer: 4,
        explain: 'The sort buys all n statistics together; selection buys the single rank named. That is the seat\'s thesis, and the censuses of this seat price both sides of it exactly.',
      },
      {
        q: 'The pairwise min/max census ⌈3n/2⌉ − 2 at n = 5 equals:',
        options: ['4', '6', '7', '8', 'the naive 2n − 3'],
        answer: 1,
        explain: 'Odd n: (n − 1)/2 = 2 pairings, and the lone survivor enters BOTH races, giving 2 + 2 + 2 = 6 — the census row for n = 5, walked pairing by pairing in part A.',
      },
      {
        q: 'The second smallest costs n + ⌈lg n⌉ − 2; at n = 8 that bill is:',
        options: ['9', '10', '7', '8', '11'],
        answer: 0,
        explain: 'At n = 8 the champion plays ⌈lg 8⌉ = 3 matches, so the runoff among the three victims costs 2 more after the n − 1 = 7 tournament: 7 + 2 = 9, our register\'s pinned bill for rank 2.',
      },
      {
        q: 'In the select DP the model allows t = r. What does that case contribute?',
        options: [
          'A second partition tax of n − 1',
          'A recursion into the left side of size r − 1',
          'A recursion into the right side of size n − r',
          'Nothing — the model excludes it from the average',
          'Zero further comparisons: the pivot lands exactly on the target and the hunt stops',
        ],
        answer: 4,
        explain: 'The stopping case is named honestly in this seat: when r = t the pivot is the answer, contributing 0 — as in the E(3, 2) enumeration where the case r = 2 stops the walk.',
      },
      {
        q: 'The median-of-medians level sum 1/5 + 7/10 = 0.9 caps the recursion at:',
        options: ['$\\lg n$ levels', 'n/5 levels', '5 levels', '$1/(1 - 0.9) = 10$ levels', 'infinitely many levels'],
        answer: 3,
        explain: 'A decay factor of 0.9 per level sums to the geometric series 1/(1 − 0.9) = 10 — the constant cap that multiplies linear per-level work into a still-linear total.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises: walk the censuses, price the statistics',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Compute the min/max census ⌈3n/2⌉ − 2 at n = 6 from the pairing argument, and confirm it against the table in part A.',
            solution: [
              'Take the pairing first: ⌊6/2⌋ = 3 pairings certify three winners and three losers, and because n is even no lone survivor remains alive in both races — every key already carries the record its races allow.',
              'Now, race the winners: a single-elimination race among 3 keys costs 3 − 1 = 2 comparisons to crown the maximum, and the mirror race among the 3 losers costs 2 to crown the minimum, so the bill is 3 + 2 + 2 = 7.',
              'Hence the census row n = 6 → 7 is reproduced exactly — 7 = ⌈3·6/2⌉ − 2 — and the adversary ledger of the L3 set below shows no comparison tree can beat it, since at most n/2 comparisons can ever be double-duty.',
            ],
            answer: '7 comparisons — 3 pairings plus 2 and 2 for the two races.',
          },
          {
            q: 'Verify the odd case at n = 7: where does the lone survivor play, and why does the census land on 9?',
            solution: [
              'Take the odd case seriously: ⌊7/2⌋ = 3 pairings leave one lone survivor that has neither won nor lost, so unlike an even register it must play in BOTH races or one of the two certificates fails.',
              'So, the bill is 3 pairings + (4 − 1) for the winners\' race + (4 − 1) for the losers\' race = 3 + 3 + 3 = 9 — the survivor costing two comparisons where a paired key costs one, which is exactly the odd-row pattern.',
              'Check the whole odd family against the pinned table: n = 3 → 3, n = 5 → 6, n = 7 → 9 — each row is 3(n − 1)/2, each equals ⌈3n/2⌉ − 2, and each was walked in part A\'s derivation.',
            ],
            answer: '9 comparisons — the survivor plays both races, 3 + 3 + 3.',
          },
          {
            q: 'Price the second smallest at n = 6 using the champion\'s-path argument.',
            solution: [
              'Take a balanced bracket over 6 keys: the champion wins n − 1 = 5 comparisons in total and, on a balanced tree, plays ⌈lg 6⌉ = 3 matches — one per round — so its direct victim list holds exactly 3 names.',
              'Now, the second smallest must be the least of those victims: it lost to nobody except the champion, because a loss to anyone else would put a smaller key between it and the top, a contradiction.',
              'Hence the runoff costs ⌈lg 6⌉ − 1 = 2 comparisons and the total is 5 + 2 = 7 = n + ⌈lg n⌉ − 2 at n = 6 — the middle pinned value of the family 4, 7, 9.',
            ],
            answer: '7 comparisons — 5 for the tournament plus 2 for the runoff.',
          },
          {
            q: 'Run the full min/max tournament on the witness register [12, 28, 33, 47, 55, 91, 7, 3] and state both trophies with the comparison bill.',
            solution: [
              'Take the pairing in order: (12, 28), (33, 47), (55, 91), (7, 3) — four comparisons producing winners 28, 47, 91, 7 and losers 12, 33, 55, 3, with no key left unpaired since 8 is even.',
              'Now, race the winners in a bracket: 47 beats 28 and 91 beats 7 in round two, then 91 beats 47 in the final — three more comparisons; race the losers: 12 beats 33 and 3 beats 55 as the smaller, then 3 beats 12 — three more.',
              'So, the maximum is 91 and the minimum is 3 at 4 + 3 + 3 = 10 comparisons — the census ⌈3·8/2⌉ − 2 — and the sorted register [3, 7, 12, 28, 33, 47, 55, 91] confirms both trophies.',
            ],
            answer: 'maximum 91 and minimum 3, in exactly 10 comparisons.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Recompute E(2) and E(3) directly from the (r, t) dynamic program, with t = r allowed, and average over the targets.',
            solution: [
              'Take the DP as stated in part B: E(n, t) = (n − 1) + (1/n)(left recursions + right recursions) with the t = r case contributing zero, and first settle the base: E(2, 1) = 1 + (1/2)(0 + E(1, 1)) = 1, and E(2, 2) = 1 by symmetry, so E(2) = 1.',
              'Now, the three targets at n = 3: E(3, 1) = 2 + (1/3)(0 + 0 + E(2, 1)) = 7/3, since r = 1 stops and r = 2, 3 recurse left; E(3, 2) = 2 + (1/3)(E(2, 1) + 0 + E(2, 2)) = 8/3, the three cases of the figure; and E(3, 3) = 7/3 by the mirror.',
              'Hence the uniform-target average is (7/3 + 8/3 + 7/3)/3 = 22/9 ≈ 2.4444 — the pinned E(3), with the stopping case r = t contributing its honest zero in the middle row of the enumeration.',
            ],
            answer: 'E(2) = 1 and E(3) = 22/9 ≈ 2.4444.',
          },
          {
            q: 'On the witness register, show that the second smallest is found along the champion\'s path, with the bill n + ⌈lg n⌉ − 2. The solution figure is the winner\'s-path strip.',
            solution: [
              'Take part A\'s tournament result on [12, 28, 33, 47, 55, 91, 7, 3]: the champion 91 played ⌈lg 8⌉ = 3 matches and beat exactly 55 in round one, 7 in round two, and 47 in the final — the strip\'s three amber victims.',
              'Now, the second smallest must live on that beaten list, because it lost to nobody except 91; the runoff therefore compares 55 with 7 (7 survives) and then 7 with 47 (7 survives), spending ⌈lg 8⌉ − 1 = 2 comparisons.',
              'So, the second smallest is 7 at a total bill of 7 + 2 = 9 = n + ⌈lg n⌉ − 2 for n = 8, and the sorted census [3, 7, 12, 28, 33, 47, 55, 91] agrees that rank 2 holds 7 — the strip\'s green box, reproduced.',
            ],
            answer: 'second smallest 7, certified in 9 comparisons.',
            figures: [
              {
                caption: 'The winner\'s-path strip: champion 91, victims 55, 7, 47, the two-comparison runoff, and the census 7 + 2 = 9.',
                svg: alg44WinnerPathSvg(),
              },
            ],
          },
          {
            q: 'Read the pinned expectations at n = 100 and n = 200 against their ceilings, and state precisely what is and is not guaranteed.',
            solution: [
              'Take the pinned ladder as the data: E(100) = 271.086, under the 4n ceiling of 400 for that size, and E(200) = 565.741, inside the band (2n, 4n) = (400, 800) for the doubled register.',
              'Now, read the two ceilings honestly: at n = 200 the bill 565.741 sits above the 2n floor of 400 and below the 4n ceiling of 800, so doubling the register kept the expectation inside the certified-linear band, which is exactly what the pinned reading asserts.',
              'Hence the guarantee is expectation-shaped: these numbers average over the pivot randomness and say nothing about the adversarial worst case, which stays quadratic until the certified pivot of the median-of-medians engine above removes the risk entirely.',
            ],
            answer: 'E(100) = 271.086 < 4n = 400; E(200) = 565.741 inside (2n, 4n) = (400, 800).',
          },
          {
            q: 'Show that sorting one group of five needs exactly ⌈lg 5!⌉ = 7 comparisons, and total the group-sorting bill for median-of-medians.',
            solution: [
              'Take seat 4.1\'s decision-tree bound ⌈lg n!⌉ and evaluate it at n = 5: 5! = 120 orderings, lg 120 lies strictly between 6 and 7, so seven comparisons are necessary to fully order five keys — and a bound-tight small sort spends exactly that.',
              'Now, multiply by the group count: median-of-medians forms g = ⌊n/5⌋ groups and sorts each at 7 comparisons, a bill of 7⌊n/5⌋ — plainly Θ(n) at a constant of 7/5 comparisons per key, paid once before any recursion.',
              'So, the certification that powers the deterministic pivot costs linear money, and the same ⌈lg n!⌉ machinery that bounded whole sorts in seat 4.1 now prices the smallest sorting task inside selection — the bound returning.',
            ],
            answer: '7 comparisons per group; 7⌊n/5⌋ = Θ(n) in total.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the lower bound ⌈3n/2⌉ − 2 with the adversary ledger, and conclude that the pairwise tournament is optimal at every n.',
            solution: [
              'Take the adversary\'s ledger: every key except the two trophies must finish with at least one loss (else it might still be the maximum) and at least one win (else it might still be the minimum) — that is 2(n − 2) certified facts, with the eventual max needing no loss and the eventual min needing no win.',
              'Now, count the yield per comparison: a match between two virgin keys certifies two facts at once (one win and one loss), but any comparison involving a key that already has a record certifies at most one NEW fact, and the adversary answers every match to force exactly that.',
              'Hence at most ⌊n/2⌋ comparisons can be double-duty and the remaining bill is single-duty, giving the floor ⌈3n/2⌉ − 2; part A\'s tournament achieves it comparison for comparison, so the census is exact at every n, even and odd.',
            ],
            answer: '⌈3n/2⌉ − 2 is tight — the tournament meets the adversary\'s floor.',
          },
          {
            q: 'For n = 25, walk the discard census of the median-of-medians engine: the groups, the medians row, the pivot, and the guaranteed elimination. The solution figure is the discard census strip.',
            solution: [
              'Take n = 25 and form g = ⌊25/5⌋ = 5 groups of five, each sorted at ⌈lg 5!⌉ = 7 comparisons; the strip lines up the medians as 17, 40, 30, 36, 27, and the pivot is their median, 30.',
              'Now, count the guaranteed discard: the groups whose medians exceed the pivot — the 40-group and the 36-group — each donate their median and its two upper keys, three certifiably-large keys per donor, so at least 3·⌊g/2⌋ = 3·⌊5/2⌋ = 3·2 = 6 keys of 25 are eliminated.',
              'Hence the recursion never sees more than 25 − 6 = 19 keys, the discard census at n = 25 is ≥ 6 exactly as pinned, and the 7n/10 in the recurrence is this same guarantee expressed as a fraction of n as n grows.',
            ],
            answer: 'at least 6 of 25 keys eliminated; at most 19 recurse.',
            figures: [
              {
                caption: 'The discard census strip at n = 25: five sorted groups of five, the medians row 17, 40, 30, 36, 27, pivot 30, and the census ≥ 6 discarded.',
                svg: alg44DiscardCensusSvg(),
              },
            ],
          },
          {
            q: 'From the level-sum decay 1/5 + 7/10 = 0.9, derive the 10-level cap and conclude T(n) = Θ(n) for the median-of-medians recurrence.',
            solution: [
              'Take the recurrence\'s level-sum view: each level\'s total subproblem mass is (1/5 + 7/10) = 0.9 of the level above, because the medians\' recursion and the survivors\' recursion are the only two children and together hold nine tenths of the keys.',
              'Now, sum the geometric series: 1 + 0.9 + 0.81 + 0.729 + … converges to 1/(1 − 0.9) = 10, so even infinitely many levels would multiply the linear per-level work by at most the constant 10 — the cap the decay figure boxes in purple.',
              'So, T(n) = T(n/5) + T(7n/10) + Θ(n) is Θ(n) for every input, with 10 as the visible constant of the cap — the entire proof living in the failure of 9/10 to reach 1, exactly as the callout on the group size promised.',
            ],
            answer: 'the decay 0.9 < 1 caps the levels at 1/(1 − 0.9) = 10, so the total is Θ(n).',
          },
          {
            q: 'On the witness register, name the 3rd order statistic, the upper median, and the true median, and price each against the machines of this chapter.',
            solution: [
              'Take the sorted census of the witness register, [3, 7, 12, 28, 33, 47, 55, 91], the ground truth every seat of this chapter has converged on: rank k of the sorted order IS the k-th order statistic, by definition.',
              'Now, read the ranks: the 3rd order statistic is the element at position 3, which is 12; the upper median at even n = 8 sits at position n/2 + 1 = 5, which is 33; and the true median averages positions 4 and 5, giving (28 + 33)/2 = 30.5 — a number that appears nowhere in the register.',
              'Hence one full sort certifies every statistic at once for the census ⌈lg n!⌉, while this seat\'s machines certify single statistics for linear bills — min and max together for ⌈3n/2⌉ − 2 = 10, rank 2 for 9, and the middle ranks by select in expectation under 4n or by median-of-medians in guaranteed linear time — and the client pays only for the rank named.',
            ],
            answer: '3rd order statistic 12; upper median 33; true median 30.5.',
          },
        ],
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Chapter 4 closes: the bound, the price, the escape, the selection',
    text: 'The four seats told one story, and now it is whole. Seat 4.1 built THE BOUND: ⌈lg n!⌉, the decision-tree floor no comparison sort can duck. Seat 4.2 priced THE SORTS HONESTLY: merge, quick and heap, each with its true worst-case and expected bills, no folklore discounts. Seat 4.3 walked THE ESCAPE: the counting and radix machines that leave the comparison model and pay by digits, dissolving the bound by refusing its currency. And seat 4.4 made THE SELECTION: the order statistics priced on their own — min and max in ⌈3n/2⌉ − 2, the second smallest in n + ⌈lg n⌉ − 2, the median in expected linear and then, with the groups of five and the 0.9 decay, in GUARANTEED linear time. The chapter\'s arc runs from a lower bound to a certificate; the next chapter asks what structures can DO with priced elements — chapter 5, Searching: Structures as Machinery, opens there.',
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson41: Lesson = {
  id: 'alg-sorting-census-bound',
  number: '4.1',
  title: 'The Sorting Census and Its Bound',
  concepts: [
    'The comparison model named: a census counts comparisons between keys — the only act that reveals order — not moves, writes or seconds',
    'The insertion warm-up priced exactly: 5 / 7 / 15 comparisons on the sorted / pi-prefix / reversed lanes, same keys, same method',
    'The inversion bridge: comparisons = inversions + (n − 1) − early stops, exact on all three lanes; comparisons ≥ inversions for every comparison sort',
    'The decision-tree bound: n! outcomes force height ≥ lg(n!) — ⌈lg 4!⌉ = 5 met by the optimal four-key tree, ⌈lg 12!⌉ = 29',
    'Stirling\'s census: lg n! ≈ n lg n − n lg e + ½ lg(2πn), gaps under one bit at n = 10/100/1000 — the bound\'s shape is n lg n',
    'The honesty census: lg(10⁶!) ≈ 18,488,885 comparisons vs 10⁶ counting touches — the bound binds a model, not the world',
  ],
  objectives: [
    'price insertion sort on any small register with the exact bridge identity and audit it twice',
    'derive the lg(n!) bound from the outcome census and the leaf census of a binary tree',
    'walk the 3-key optimal sort and say where its depth-2 fast paths come from',
    'read Stirling\'s approximation as the bound\'s shape and price its gap at any n',
    'state what the bound buys the chapter: floors for 4.2\'s champions and the boundary seat 4.3 escapes',
  ],
  prerequisites: [
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch34',
  ],
  blocks: [...blocks41a, ...blocks41b, ...blocks41c],
}

// ---------------------------------------------------------------------------
// Lesson 4.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson42: Lesson = {
  id: 'alg-mergesort-quicksort-honestly',
  number: '4.2',
  title: 'Mergesort and Quicksort Honestly',
  concepts: [
    'The honest spine: mergesort\'s guarantee vs quicksort\'s gamble — both priced EXACTLY against the lg(n!) floor',
    'Mergesort\'s census C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n−1): powers of two give n lg n − n + 1 (1/5/17/49/129), odd sizes 3/8/11/14 exactly',
    'The Lomuto walk on [3,6,1,7,2]: 6 comparisons (partition 4 + 1 + 1) → [1,2,3,6,7]',
    'The worst priced honestly: W(n) = (n−1) + W(n−1) → n(n−1)/2 — 15 at n = 6, 28 at n = 8, the cane tree',
    'The best and the average: B(4) = 4 / B(7) = 10 / B(8) = 13; A(n) = (n−1) + (1/n)Σ_k[A(k)+A(n−1−k)] with A(8) = 16.9214 and the closed form 2(n+1)H_n − 4n exact',
    'The finite-n honesty: A(500)/(2n ln n) = 0.773 — ≈ 1.39 n lg n is ASYMPTOTIC; the build-heap sift bill 14 is OUR census',
  ],
  objectives: [
    'price mergesort\'s comparison census at any n by the split recursion and read the n lg n − n + 1 law off the powers of two',
    'walk a Lomuto partition and count its bill on our witness',
    'derive the quicksort worst case from the pivot-rank recursion and name the input that triggers it',
    'compute the average DP\'s first rows and reconcile it with the closed form 2(n+1)H_n − 4n',
    'state the asymptotic honesty: why 1.39 n lg n cannot be read at n = 8 or n = 500',
  ],
  prerequisites: [
    'alg-sorting-census-bound',
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch1-2',
  ],
  blocks: [...blocks42a, ...blocks42b, ...blocks42c],
}

// ---------------------------------------------------------------------------
// Lesson 4.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson43: Lesson = {
  id: 'alg-linear-time-sorting',
  number: '4.3',
  title: 'Linear-Time Sorting: Counting, Radix, Bucket',
  concepts: [
    'The escape named: the lg(n!) bound binds the COMPARISON model; counting, radix and bucket sort by reading keys directly',
    'Counting sort walked: [4,1,3,4,2,1,0,4] → [0,1,1,2,3,4,4,4] in 13 cell touches (n + (k+1) prefix cells + n writes), Θ(n + k) priced',
    'Stability defined and why it is the hinge: radix\'s LSD passes are stable counting sorts on one digit',
    'Radix on OUR witness [329,457,657,839,436,720,355]: three passes, the stability argument read from the pass registers',
    'Bucket\'s assumption named: uniformity buys E[Σn_i²]/n − 1 = 1 − 1/n (7/8 at n = 8); the degenerate lane pays insertion\'s quadratic 28',
    'The honesty census: lg(10⁶!) ≈ 18,488,885 vs 10⁶ touches, lg(10⁴!) = 118,458 — the model shift priced',
  ],
  objectives: [
    'execute a counting sort walk and audit its cell-touch census',
    'run three radix passes and argue stability from the registers themselves',
    'state what uniformity buys bucket sort and what the degenerate lane costs',
    'price the model shift with the 18.5M-vs-1M honesty census',
    'choose the right family for a key distribution and defend the choice',
  ],
  prerequisites: [
    'alg-mergesort-quicksort-honestly',
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch34',
  ],
  blocks: [...blocks43a, ...blocks43b, ...blocks43c],
}

// ---------------------------------------------------------------------------
// Lesson 4.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson44: Lesson = {
  id: 'alg-selection-median-linear',
  number: '4.4',
  title: 'Selection: the Median in Linear Time',
  concepts: [
    'Order statistics named: sorting to find one statistic pays the whole census; selection pays linear',
    'The min/max tournament: ⌈3n/2⌉ − 2 (1/3/4/6/7/9/10 at n = 2..8), the pairwise-pairing argument, odd n\'s lone survivor',
    'The second smallest: n − 1 + the winner\'s path ⌈lg n⌉ − 1 → n + ⌈lg n⌉ − 2 (4/7/9 at n = 4/6/8)',
    'Randomized select: the quicksort partition with ONE side recursed; the (pivot, target) DP with t = r allowed — E(3) = 22/9, E(100) = 271.086 < 4n',
    'Median-of-medians: groups of 5 at ⌈lg 5!⌉ = 7 comparisons, the discard ≥ 3·⌊g/2⌋ (3/6/15/30), the decay 1/5 + 7/10 = 0.9 < 1 capped at 10 levels',
    'The ch.3 register returns: [12,28,33,47,55,91,7,3] — median 30.5, 3rd statistic 12, upper median 33',
  ],
  objectives: [
    'price the min/max tournament at any n and say where the lone survivor goes',
    'derive the second-smallest census from the winner\'s path',
    'compute the select DP\'s first rows and contrast it with quicksort\'s both-sides sum',
    'walk the median-of-medians discard census and the 0.9 decay that caps the levels at 10',
    'close the chapter\'s arc: the bound, the sorts, the escape, the statistic selected',
  ],
  prerequisites: [
    'alg-linear-time-sorting',
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch34',
  ],
  blocks: [...blocks44a, ...blocks44b, ...blocks44c],
}

// ---------------------------------------------------------------------------
// Chapter 4 export
// ---------------------------------------------------------------------------

export const chapter4: Chapter = {
  number: 4,
  slug: 'sorting-and-selection',
  title: 'Sorting and Selection',
  summary: 'The comparison model named and the sorting census opened — insertion sort priced exactly on the three lanes (5 / 7 / 15) with the inversion bridge comparisons = inversions + (n − 1) − early stops, the decision-tree bound lg(n!) (⌈lg 4!⌉ = 5, ⌈lg 12!⌉ = 29, the 3-key optimal at 3) and Stirling\'s census under one bit of error at every scale, closing with the honesty census lg(10⁶!) ≈ 18,488,885 vs 10⁶ counting touches; mergesort and quicksort honestly — C(n) = n lg n − n + 1 on the powers of two (1/5/17/49/129, odd sizes 3/8/11/14, the [5,2,8,1] walk at 5), the Lomuto walk at 6, the worst n(n−1)/2 (15/28), the best 4/10/13, the average DP A(8) = 16.9214 with the exact closed form 2(n+1)H_n − 4n and the finite-n ratio 0.773 at n = 500, plus our own build-heap sift bill 14; the linear-time escape — counting sort\'s 13-touch walk to [0,1,1,2,3,4,4,4], radix\'s three stable passes on the 7-key witness, bucket\'s expected census 7/8 against the degenerate 28; and selection — the tournament ⌈3n/2⌉ − 2, the second smallest at n + ⌈lg n⌉ − 2, randomized select\'s DP E(3) = 22/9 with E(100) = 271.086 < 4n, median-of-medians\' discard census and the 0.9 decay capped at 10 levels, closing on our ch.3 register\'s median 30.5.',
  status: 'complete',
  lessons: [
  lesson41,
  lesson42,
  lesson43,
  lesson44,
  ],
  plannedLessons: [],
}
