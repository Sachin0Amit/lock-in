import type { Block } from '../../../src/data/library/types'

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
