import type { Block } from '../../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part C: the twelve-question      */
/*  exercise ladder (4 L1 reads, 4 L2 walk traces, 4 L3 design         */
/*  arguments, every solution 3-5 full-sentence steps, two solution    */
/*  SVGs) and the five-item quiz keyed [0, 2, 3, 1, 4], closing on the */
/*  forward pointer to seat 5.4. DLD slate palette only.               */
/* ------------------------------------------------------------------ */

/* Solution figure for the L2 select(6) trace — the size-carry walk
   with compare chips: right at the root shedding 4, stop case at 26. */
function alg53SelectSolSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  art += `<line x1="270" y1="120" x2="400" y2="240" stroke="#7c3aed" stroke-width="2.6"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  art += `<circle cx="400" cy="240" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  art += `<rect x="520" y="66" width="480" height="140" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="540" y="94" font-size="13" font-weight="700" fill="#7c3aed">step 1 — at 20: the compare sheds four keys</text>`
  art += `<text x="540" y="120" font-size="12" fill="#334155">the left subtree carries size 3, and i = 6 exceeds 3 + 1,</text>`
  art += `<text x="540" y="142" font-size="12" fill="#334155">so the walk goes right and subtracts the carry:</text>`
  art += `<text x="540" y="170" font-size="13" font-weight="700" fill="#1e293b">i = 6 − (3 + 1) = 2 — ranks 1 through 4 abandoned</text>`
  art += `<rect x="520" y="228" width="480" height="140" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="540" y="256" font-size="13" font-weight="700" fill="#059669">step 2 — at 26: the compare hits the stop case</text>`
  art += `<text x="540" y="282" font-size="12" fill="#334155">the left subtree carries size 1 (node 23), and the</text>`
  art += `<text x="540" y="304" font-size="12" fill="#334155">carried rank equals the node's local rank: i = 2 = 1 + 1</text>`
  art += `<text x="540" y="332" font-size="13" font-weight="700" fill="#1e293b">stop — select(6) = 26, two nodes visited</text>`
  art += `<text x="520" y="424" text-anchor="middle" font-size="11.5" fill="#64748b">violet: the walk's single right turn · green ring: the stop node · blue chips: the size carries consulted</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 430" role="img" aria-label="The select(6) walk as a solution diagram. At the root 20 the left subtree carries size 3 and the rank 6 exceeds 3 plus 1, so the violet path takes the single right turn and the carry subtracts four: the rank becomes 2. At 26 the left subtree carries size 1 and the carried rank 2 equals 1 plus 1, the stop case, so the walk stops with node 26 ringed green. The verdict reads select(6) equals 26 with two nodes visited, matching the sixth entry of the in-order list 3, 8, 12, 20, 23, 26, 31." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — select(6): ONE RIGHT TURN, ONE STOP CASE</text>
  ${art}
</svg>`
}

/* Solution figure for the L2 [7, 10] overlap trace — the query band
   over the six true-to-scale bars with the two hits lit green. */
function alg53IntervalSolSvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string; hit: boolean }[] = [
    { lo: 1, hi: 6, y: 78, label: '[1, 6]', hit: false },
    { lo: 4, hi: 9, y: 106, label: '[4, 9]', hit: true },
    { lo: 8, hi: 12, y: 134, label: '[8, 12]', hit: true },
    { lo: 11, hi: 15, y: 162, label: '[11, 15]', hit: false },
    { lo: 16, hi: 21, y: 190, label: '[16, 21]', hit: false },
    { lo: 19, hi: 24, y: 218, label: '[19, 24]', hit: false },
  ]
  const X = (v: number) => 150 + v * 30
  let art = ''
  art += `<rect x="${X(7)}" y="58" width="${X(10) - X(7)}" height="196" fill="#7c3aed" fill-opacity="0.14"/>`
  art += `<line x1="${X(7)}" y1="52" x2="${X(7)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<line x1="${X(10)}" y1="52" x2="${X(10)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<text x="${(X(7) + X(10)) / 2}" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">query [7, 10]</text>`
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    const stroke = iv.hit ? '#059669' : '#94a3b8'
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="${iv.hit ? '#ffffff' : '#e2e8f0'}" stroke="${stroke}" stroke-width="${iv.hit ? 2.4 : 1.3}"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="${iv.hit ? '#059669' : '#64748b'}">${iv.label}${iv.hit ? '  — hit' : ''}</text>`
  }
  art += `<line x1="${X(0)}" y1="246" x2="${X(26)}" y2="246" stroke="#94a3b8" stroke-width="1.3"/>`
  for (const t of [0, 5, 7, 10, 15, 20, 25]) {
    art += `<line x1="${X(t)}" y1="246" x2="${X(t)}" y2="254" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="270" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<text x="520" y="304" text-anchor="middle" font-size="11.5" fill="#334155">[4, 9] and [8, 12] pierce the band — the walk reports both · [1, 6] ends at 6, one unit short of the query low 7</text>`
  art += `<text x="520" y="332" text-anchor="middle" font-size="11.5" fill="#64748b">[11, 15], [16, 21] and [19, 24] all begin past 10 — the walk checked them and reported nothing there</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 360" role="img" aria-label="The overlap query [7, 10] drawn as a shaded violet band with dashed edges at 7 and 10 over the six witness bars, true to scale. The bars 4 to 9 and 8 to 12 pierce the band and are outlined green as hits. The bar 1 to 6 ends at 6, one unit short of the query low, and the bars 11 to 15, 16 to 21 and 19 to 24 all begin after the window closes at 10, so all four are greyed as misses. The brute-force read of the six bars confirms exactly the two green hits, matching the walk's reported set." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — THE [7, 10] BAND: TWO HITS, FOUR MISSES</text>
  ${art}
</svg>`
}

export const blocks53c: Block[] = [
  {
    kind: 'heading',
    text: 'The exercise ladder: reads, traces, and design arguments',
  },
  {
    kind: 'para',
    text: 'The ladder climbs the way the lesson built: the four Level 1 questions are pure field reads — no walk, just the chips and stamps recited with their arithmetic checked; the four Level 2 questions are full walk traces on the witness, with every size carry and every accumulator charge shown line by line; the four Level 3 questions are the design arguments — the rotation audit made general, a new question answered by an old field, the cost census with and without the augmentation, and the failure mode that proves the maintenance law is the correctness argument. Every solution walks the pinned numbers: the size map 20 → 7, 8 → 3, 26 → 3, leaves → 1; the select and rank walks; the interval set [4, 9], [1, 6], [16, 21], [8, 12], [19, 24], [11, 15]; and the four brute-forced overlap answers. Work each question before opening its solution — the witness is small enough to check every claim by hand, which is exactly why it was chosen.',
  },
  {
    kind: 'exercises',
    title: 'Twelve questions in three rungs',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the size map straight off the witness tree: state size(20), size(8), size(26) and every leaf\'s size, and verify each from the children\'s chips alone — no walking.',
            solution: [
              'Start at the root: 20\'s left child 8 carries chip 3 and its right child 26 carries chip 3, so the recurrence gives size(20) = 1 + 3 + 3 = 7 — the whole register, counted at the root.',
              'Check the depth-1 nodes: 8 roots itself plus the two leaves 3 and 12, so size(8) = 1 + 1 + 1 = 3; the identical arithmetic over children 23 and 31 gives size(26) = 3.',
              'Every leaf counts only itself: 3, 12, 23 and 31 each carry size 1, because the empty subtrees below them contribute 0.',
              'Cross-check the map for internal consistency: the full map reads 20 → 7, 8 → 3, 26 → 3, 3 → 1, 12 → 1, 23 → 1, 31 → 1, and 3 + 3 + 1 = 7 confirms the root\'s split accounts for every node exactly once.',
            ],
            answer: 'size(20) = 7, size(8) = size(26) = 3, and 3, 12, 23, 31 all carry 1 — every chip re-derives as one plus its two children\'s chips.',
          },
          {
            q: 'Without any in-order walk, run the size carries for select(1) and select(7) on the witness, and cross-check both against the sorted list 3, 8, 12, 20, 23, 26, 31.',
            solution: [
              'select(1) enters at the root with i = 1: the left subtree carries size 3 and 1 ≤ 3, so the walk descends left with i unchanged — left turns subtract nothing.',
              'At 8 the left subtree carries size 1 and 1 ≤ 1, so the walk descends left again; at 3 the left subtree is empty and i = 1 = 0 + 1 fires the stop case — select(1) = 3, the leftmost key.',
              'select(7) enters at the root with i = 7: the left size is 3 and 7 exceeds 3 + 1, so the walk goes right shedding four keys, i = 7 − 4 = 3; at 26 the left size is 1 and 3 exceeds 1 + 1, so it goes right again with i = 3 − 2 = 1; at 31, i = 1 = 0 + 1 stops the walk — select(7) = 31, the rightmost key.',
              'Both answers match the sorted list\'s first and last entries, and both walks ran one root-to-leaf path each — the extremes of the order cost the same logarithmic price as any middle rank.',
            ],
            answer: 'select(1) = 3 and select(7) = 31, each landed by a single path — the carries subtracted 4 then 2 on the right-hand walk and nothing on the left-hand walk.',
          },
          {
            q: 'Read the max-high stamp at every node of the interval tree — root 8 with children 4 and 16, 4 holding 1, 16 holding 11 and 19 — and explain why the root and node 16 both stamp 24 while node 4 stamps only 9.',
            solution: [
              'Start from the leaves: node 1 holds only [1, 6] and stamps 6; node 11 holds only [11, 15] and stamps 15; node 19 holds only [19, 24] and stamps 24 — a leaf\'s stamp is its own high.',
              'Node 4 re-derives from itself and its left child: max(9, 6) = 9 — its own interval [4, 9] supplies the stamp because [1, 6] reaches only 6.',
              'Node 16 re-derives from itself and both children: max(21, 15, 24) = 24 — its own high 21 loses to the 24 stamped by its right child 19, which is exactly why the root and 16 agree on 24 while 4 does not.',
              'The root 8 re-derives max(12, 9, 24) = 24 over its left stamp 9 and right stamp 24 — and the root\'s stamp must always equal the global maximum, because the root\'s subtree is the whole set.',
            ],
            answer: 'stamps: 1 → 6, 4 → 9, 11 → 15, 19 → 24, 16 → 24, 8 → 24; 16 inherits its 24 from the [19, 24] leaf beneath it, and the root\'s 24 is the global max-high.',
          },
          {
            q: 'A node\'s local rank inside its own subtree is size(left) + 1. Read the local rank of node 8 and of node 23 off the witness, and connect each to that node\'s global rank.',
            solution: [
              'Node 8\'s left subtree is the single leaf 3 with size 1, so 8\'s local rank is 1 + 1 = 2: inside the subtree 8 roots, the in-order walk emits 3, then 8 — 8 is the 2nd smallest of the three nodes it governs.',
              'Globally, rank(8) counts every key at most 8 — exactly {3, 8} — so rank(8) = 2: the local rank survives unchanged because nothing outside 8\'s subtree sits smaller than 8.',
              'Node 23 is a leaf, so its local rank is 0 + 1 = 1 — it is the smallest node of its own subtree — yet globally rank(23) = 5, because the four keys 3, 8, 12 and 20 all precede it in the whole order.',
              'The pair teaches the scope split: size(left) + 1 is the node\'s position among its own descendants, and the global rank is that position plus whatever a rank walk charges on the right turns above it — select and rank read the same order at two different scopes.',
            ],
            answer: 'local ranks: node 8 → 2, node 23 → 1; global ranks: rank(8) = 2 and rank(23) = 5 — local position plus the charges accumulated above.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace select(6) on the witness with every size carry shown: which nodes does the walk visit, what does each compare read, and which key does it return?',
            solution: [
              'Enter at the root 20 with i = 6: the left subtree carries size 3, and 6 exceeds 3 + 1, so the walk goes right and pays the carry — i = 6 − (3 + 1) = 2, having discarded exactly the four keys 3, 8, 12 and 20.',
              'At 26 the left subtree carries size 1 (the leaf 23), and the carried rank i = 2 equals 1 + 1: the stop case fires, because within 26\'s own subtree the 2nd smallest is the node 26 itself.',
              'select(6) = 26 — the walk visited two nodes, made one subtraction, and never touched the left subtree of the root.',
              'Cross-check against the in-order list 3, 8, 12, 20, 23, 26, 31: the 6th entry is 26 — the carries agree with the brute reading, and the cost was one path against a plain tree\'s Θ(n) traversal.',
            ],
            answer: 'select(6) = 26 — right at the root with i = 6 − 4 = 2, then the stop case i = size(left) + 1 at 26.',
            figures: [
              {
                caption: 'The select(6) solution walk: at 20 the compare chip sheds four keys (i = 6 − 4 = 2 on the violet right turn); at 26 the compare chip reads i = 2 = 1 + 1 and stops (green ring) — two nodes visited, one carry subtracted.',
                svg: alg53SelectSolSvg(),
              },
            ],
          },
          {
            q: 'Trace rank(12) on the witness with the accumulator shown at every step: which turns are charged, which are free, and what does the walk return?',
            solution: [
              'Enter at the root 20 with the accumulator at 0: 12 is smaller than 20, so the walk descends left and charges nothing — every key in 20\'s right subtree exceeds 12 and belongs after it in the order.',
              'At 8: 12 exceeds 8, so the walk charges the whole left subtree of 8 plus 8 itself — size(3) + 1 = 1 + 1 = 2, accumulator 2 — and descends right.',
              'At 12 the keys match: the walk adds 12\'s own left contribution, size(empty) + 1 = 1, and stops — the accumulator reads 3.',
              'rank(12) = 3, and the honest check is the set {3, 8, 12}: exactly three keys sit at most 12, the walk charged only right turns (one at 8) plus the final match, and the free left turn at the root is what kept the count from double-charging.',
            ],
            answer: 'rank(12) = 3 — a free left turn at 20, a charge of 2 at 8, a charge of 1 at 12.',
          },
          {
            q: 'Trace the interval-tree walk for the query [7, 10] on the witness: which nodes does it visit, which subtree does a stamp dismiss, and which intervals does it report?',
            solution: [
              'Enter at the root 8: the node\'s own interval [8, 12] overlaps [7, 10] (8 ≤ 10 and 7 ≤ 12) — report it immediately; the left subtree stamps 9, which reaches the query low 7, so the walk must descend left first because an overlap may hide there.',
              'At 4: [4, 9] overlaps [7, 10] (4 ≤ 10 and 7 ≤ 9) — report it; node 4\'s left child stamps 6, which falls short of 7, so the subtree rooted at 1 is dismissed whole without entering.',
              'Back at the root, the walk enters the right subtree (stamp 24 reaches 7): at 16, [16, 21] begins past the window (16 exceeds 10) — no overlap; its left child 11 stamps 15 and holds [11, 15], which also begins past 10, and its right child 19 fails the same way.',
              'The reported set is {[4, 9], [8, 12]} — five nodes visited (8, 4, 16, 11, 19), one subtree pruned by a single stamp — and the brute-force read of the six bars confirms exactly those two hits.',
            ],
            answer: '[7, 10] overlaps [4, 9] and [8, 12]; the walk reports both, dismisses the subtree rooted at 1 by its stamp 6, and checks the three late bars without a hit.',
            figures: [
              {
                caption: 'The [7, 10] solution band over the six true-to-scale bars: [4, 9] and [8, 12] pierce the window (green hits); [1, 6] ends at 6, one unit short, and [11, 15], [16, 21], [19, 24] all begin past 10 (greyed misses).',
                svg: alg53IntervalSolSvg(),
              },
            ],
          },
          {
            q: 'Trace the interval-tree walk for the query [13, 18] and justify every decision with a stamp or a predicate comparison: which subtrees are skipped, and what set does the walk report?',
            solution: [
              'Enter at the root 8: [8, 12] does not overlap [13, 18] because 12 falls short of 13, and the left subtree stamps 9 — below the query low — so the entire subtree rooted at 4 is skipped without a single node entered; the walk goes right.',
              'At 16: [16, 21] overlaps (16 ≤ 18 and 13 ≤ 21) — report it; the left child stamps 15, which reaches 13, so the walk descends left first as the law demands.',
              'At 11: [11, 15] overlaps (15 ≥ 13 and 11 ≤ 18) — report it; node 11 has no children and the walk climbs back to 16.',
              'Right to 19: [19, 24] begins after the window closes (19 exceeds 18) — no overlap, no children, and the walk ends.',
              'The reported set is {[11, 15], [16, 21]} from four nodes visited — the two hits match the brute-forced answer exactly, and the pruning dismissed both [4, 9] and [1, 6] on the strength of one integer, the stamp 9.',
            ],
            answer: '[13, 18] overlaps [11, 15] and [16, 21]; the walk visits 8 → 16 → 11 → 19 and skips the {4, 1} subtree whole by its stamp 9.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the rotation-preservation argument in general — a rotation re-derives exactly two size fields in O(1) — and then instantiate it on the witness: rotate the root 20 right, list every node\'s size after the rotation, and say which two re-derived and which five were untouched.',
            solution: [
              'Count the structural damage first: a right rotation at x lifting y = x.left changes exactly three child pointers — x\'s left slot takes y\'s old right subtree, y\'s right slot takes x, and x\'s parent\'s link switches to y — so no node outside the pair {x, y} changes subtree membership.',
              'The promoted y now roots precisely x\'s old subtree — the same node set under a new root — so y\'s size re-derives as the old size(x), a single field copy with no arithmetic.',
              'The demoted x re-derives from its new children: size(x) = size(new left) + size(right) + 1, where the new left is y\'s borrowed old right subtree and the right is untouched — one recurrence application, O(1).',
              'Instantiate on the witness — rotate the root 20 right: 8 takes the root and re-derives to 7 (it inherited the entire tree, the old root\'s chip copied); 20 re-derives from its new children as 1 + 1 + 3 = 5 (itself, the leaf 12 that slid beneath it, and its untouched right subtree 26 of size 3).',
              'The other five chips are untouched and stay true: 3 → 1, 12 → 1, 23 → 1, 26 → 3, 31 → 1 — seven sizes, two re-derivations, five survivors, and the in-order sequence 3, 8, 12, 20, 23, 26, 31 identical before and after, which is the rotation\'s own contract.',
            ],
            answer: 'A rotation re-derives exactly the promoted child and the demoted parent in O(1); on the witness, 8 → 7 and 20 → 5, with 3, 12, 23, 26, 31 untouched — so insertion keeps its O(lg n) bill with the field installed.',
          },
          {
            q: 'Design essay: the tree already carries sizes — what single computation answers "how many keys lie in the range [a, b]?", what is its cost, and why would a dedicated per-range field be the wrong design? Verify your answer on the witness for [8, 23] and [12, 26].',
            solution: [
              'No new field is needed: rank(k) counts the keys at most k, so the keys inside [a, b] number rank(b) − rank(a) + 1 whenever a and b are themselves stored keys — the two endpoint ranks bracket the range, and the + 1 restores the lower endpoint that the subtraction discards.',
              'Each rank is one accumulator walk, one root-to-leaf path — so the range count costs two walks, O(lg n) under seat 5.2\'s height contract, with zero additional field work.',
              'Verify on the witness for [8, 23]: rank(23) = 5 (charges 4 at the root, 1 at 23) and rank(8) = 2 (the match at 8 adds 1 + 1), so the count is 5 − 2 + 1 = 4 — and the key set {8, 12, 20, 23} confirms exactly four.',
              'Verify for [12, 26]: rank(26) = 6 and rank(12) = 3 give 6 − 3 + 1 = 4, matching {12, 20, 23, 26} — two different ranges, both counted correctly by the same two-walk computation.',
              'The design verdict: a dedicated field storing per-range answers would have to anticipate every possible [a, b] — an exponential family of questions — while the sizes already installed answer the whole family with two logarithmic walks; the augmentation lesson is to store the SUMMARY, not the answers.',
            ],
            answer: 'Keys in [a, b] = rank(b) − rank(a) + 1 — two O(lg n) walks on the existing field; on the witness, [8, 23] → 4 and [12, 26] → 4, both verified against the key sets.',
          },
          {
            q: 'Cost census: compare the interval-tree walk against the same tree with the max-high field stripped out. What can a stamp-less walk still do, what does it lose, and what does the witness census measure for each of the four pinned queries with the field installed?',
            solution: [
              'Strip the stamps and the walk loses its only evidence about subtrees: a node knows its own interval but nothing about what its children hide, so the left-first rule has no way to dismiss anything and the search degenerates toward reading every node — O(n) in the worst case, the in-order census all over again.',
              'With the field installed, the pruning is measurable on the witness: the [22, 26] walk visits only 8, 16 and 19 — three of six nodes — because the root\'s left subtree stamps 9, short of 22, and node 16\'s left child stamps 15, also short of 22, so both are dismissed without entering.',
              'The full census with stamps: [13, 18] visits 4 of 6 (the {4, 1} subtree pruned), [22, 26] visits 3 of 6 (two dismissals), [7, 10] visits 5 of 6 (node 1 pruned by its stamp 6), and the point query [5, 5] visits all 6 — nothing prunable, because every stamp reaches 5.',
              'The honest asymmetry: finding ONE overlap is the clean bill — a single pruned path, O(lg n) under the height contract — while enumerating all k overlaps genuinely pays for the k reports on top of the pruned path; the stamps save subtrees, not reports.',
              'The census\'s discipline stands behind all of it: every reported set was brute-forced against the six bars before the walk claimed it — at witness scale the ground truth is checkable by eye, and that is what makes the pruning numbers trustworthy rather than anecdotal.',
            ],
            answer: 'Stamp-less, the walk cannot prune (O(n) worst case); with stamps, the witness queries visit 3, 4, 5 and 6 of 6 nodes — one-overlap search is O(lg n), enumeration pays for its k reports, and every set was brute-verified.',
          },
          {
            q: 'The stale-field failure: run the witness insert order 20, 8, 26, 3, 12, 23, 31 but skip the path bumps on the insert of 12 alone. State the stored (stale) map, trace select(4) on the lying tree, and explain why the O(1) rotation law and the path bumps are the correctness argument rather than bookkeeping hygiene.',
            solution: [
              'The skipped bumps hit exactly the search path of 12: the stored map now reads 20 → 6 and 8 → 2 — each one short of the truth — while 3 → 1, 12 → 1, 23 → 1, 26 → 3, 31 → 1 remain correct.',
              'Ask the lying tree for select(4): at the root it reads the STALE left size 2, so i = 4 exceeds 2 + 1 and the walk goes right, subtracting the false carry — i = 4 − 3 = 1; the walk has just been told that only two keys sit left of 20, which is a lie.',
              'At 26 the left child 23 carries a true size 1, and i = 1 ≤ 1 descends left; at 23, i = 1 = 0 + 1 fires the stop case — the lying tree answers select(4) = 23, while the true 4th smallest is 20.',
              'The failure is silent: no crash, no negative size, no signal at all — just a wrong key returned with total confidence, because a walk is only as honest as the fields it reads on the way down.',
              'That is the closing argument of the augmentation principle: the O(1) rotation re-derivation and the one-bump-per-path-node maintenance are what KEEP the field true, and keeping it true is what makes select and rank correct — the maintenance bill is tiny, and skipping any part of it voids every answer built on the field.',
            ],
            answer: 'Stale map 20 → 6, 8 → 2; select(4) walks to 23 instead of the true 20 — a silent wrong answer, which is why the cheap O(1) + O(lg n) maintenance is the correctness argument itself.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Five checks on the augmentation principle',
    items: [
      {
        q: 'In an order-statistic tree, what exactly does the size field at a node count?',
        options: [
          'The number of nodes in the subtree rooted at that node, itself included',
          'The number of edges on the longest path from the node down to a leaf',
          'The number of keys stored strictly to the left of the node in the whole tree',
          'The number of red nodes in the subtree rooted at that node',
          'The number of rotations the node has survived since it was inserted',
        ],
        answer: 0,
        explain: 'A is the definition: size(x) = size(left) + size(right) + 1 counts every node at or below x — the witness root 20 carries 7, the whole tree, and every leaf carries 1. B describes height, a different reading entirely (the witness has height 2 at every leaf); C describes a prefix count, which is what rank computes by walking, not what the field stores; D confuses the size field with the red-black coloring, which knows nothing about counts; E is fiction — rotations repair two fields, they are never counted into one. The recurrence is the tell: only A makes size(left) + size(right) + 1 mean anything.',
      },
      {
        q: 'An OS-SELECT walk arrives at a node whose left subtree carries size s. When does it stop and return that node?',
        options: [
          'Whenever i is less than s — the answer must be somewhere in the left subtree',
          'Whenever i exceeds s — the answer must be somewhere in the right subtree',
          'Exactly when i = s + 1 — the node itself is the i-th smallest of its own subtree',
          'Whenever the node is a leaf — the walk has run out of tree to descend',
          'Exactly when i = s — the left subtree already holds i keys in total',
        ],
        answer: 2,
        explain: 'C is the stop case: the s keys smaller than x all sit in its left subtree, so x is the (s + 1)-th smallest where it stands — the witness\'s select(4) fires this at the root, left size 3 and i = 4 = 3 + 1. A mixes up the left case (i ≤ s descends left, it does not stop) and misstates the boundary; B describes the right case, which subtracts s + 1 and descends; D is a non-rule — select(4) stopped at a root with two subtrees, and a leaf stop only coincides with i = 1; E is off by one: i = s means the answer is the largest key of the LEFT subtree, not the node itself. The three cases partition on i versus s + 1, and only C is the stop.',
      },
      {
        q: 'On the witness tree — sizes 20 → 7, 8 → 3, 26 → 3, leaves 1 — what does select(4) return, and why?',
        options: [
          '12, because the three smallest keys 3, 8, 12 sit left of the root',
          '8, because i = 4 exceeds the left size 3 by exactly one and left turns subtract',
          '26, because i = 4 forces the walk into the right subtree carrying ranks 5 through 7',
          '20 — the root itself: the left subtree carries size 3, so i = 4 = 3 + 1 is the stop case on the first node',
          '23, because rank(23) = 5 and one less than a rank points at the key of that rank',
        ],
        answer: 3,
        explain: 'D is the pinned walk: at 20 the left size is 3, so ranks 1 through 3 live left and the 4th is the node itself — i = 4 = 3 + 1, stop, one node visited. A names the 3rd smallest, not the 4th, and confuses "the keys left of the root" with the rank arithmetic; B gets the case backwards — i = 4 does not exceed 3 + 1, it equals it, and left turns subtract nothing anyway; C misreads the right subtree\'s ranks, which begin at 5, not at 4; E welds two unrelated facts together — rank(23) = 5 is true, but select(5) = 23 and select(4) = 20, and "one less than a rank" is not a rule of the walk. The in-order list settles it: 3, 8, 12, 20 — position 4 is the root.',
      },
      {
        q: 'On the same witness, rank(23) = 5. Which walk produces that accumulator honestly?',
        options: [
          'Add one at every node on the path — 20, 26, 23 — for a total of 3, then add 2 for the subtree sizes',
          'At 20: 23 exceeds 20, add size(8) + 1 = 4 and go right; at 26 go left, adding nothing; at 23 add 0 + 1 — the accumulator reads 5',
          'Read size(23) directly — the field already stores the rank, so no walk is needed',
          'Count the keys in the root\'s left subtree (3), then add every key on the path (3) — a total of 6',
          'Descend left from the root counting smaller keys as you go, then add the key 23 itself at the end',
        ],
        answer: 1,
        explain: 'B is the pinned walk: the right turn at the root charges the whole left subtree plus the root (3 + 1 = 4), the left turn at 26 is free because everything abandoned there exceeds 23, and the match at 23 adds its own local rank (0 + 1) — 0 + 4 + 1 = 5, the keys {3, 8, 12, 20, 23}. A invents a rule ("one per node") that the walk does not have and then patches the total to fit; C confuses the size field with the rank — size(23) = 1, which is not 5, and no chip stores a global rank; D double-counts: the path keys 26 and 23 are not both smaller than 23, and 3 + 3 = 6 is not 5; E describes a plain-tree in-order crawl, not the augmented walk — descending left from 20 cannot reach 23 at all. Only B charges right turns and nothing else.',
      },
      {
        q: 'An interval-tree walk stands at a node. When must it descend left FIRST, before anything else?',
        options: [
          'Whenever the node itself overlaps the query — the left side may hold more hits',
          'Whenever the left child\'s low key is smaller than the query\'s low endpoint',
          'Whenever the left subtree contains more intervals than the right subtree',
          'Whenever the query\'s high endpoint exceeds the node\'s own high endpoint',
          'Whenever the left subtree\'s max-high reaches the query low — an overlap may hide there',
        ],
        answer: 4,
        explain: 'E is the pinned law: max-high is the largest high in the subtree, so if it reaches the query low, some interval inside may straddle the window\'s left edge and the walk owes the subtree a visit first — the [13, 18] walk descended left at 16 on exactly this test (stamp 15 reaches 13) and found [11, 15]. A has the trigger backwards — the node\'s own overlap is reported when tested, it is not the reason to go left; B is always true of a BST\'s left child and therefore filters nothing; C has no basis — population size carries no information about overlap; D compares the wrong endpoints — the query\'s high against the node\'s high says nothing about whether the LEFT subtree reaches the query\'s low, which is the risk the law guards against. The stamp is the only evidence that licenses or skips the left descent.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The seat closes where it opened, with the contract paying out. Seats 5.1 and 5.2 built the machinery and contracted its logarithm; this seat taught the machinery to carry data — one integer per node, subtree-local by design, maintained at two O(1) re-derivations under the very rotations the guarantee depends on — and the same principle bought two different powers: sizes turned the tree into an order-statistic machine, max-highs turned it into an interval machine, and both turned full-traversal questions into single pruned paths. What every walk here still shares with every walk before it is the comparison: each node visited is a key examined, each decision is an ordering question, and the O(lg n) bill is paid in comparisons. Seat 5.4 attacks the currency itself — trees buy logarithmic comparisons, and hashing asks whether the comparison can be skipped entirely, trading the ordering the trees maintain for arithmetic that lands a key directly in a slot. The augmentation principle carries forward as method — find the field that summarizes the subtree, keep it true, and the machinery reports what you ask — while the next seat changes what a single unit of search work buys.',
  },
]
