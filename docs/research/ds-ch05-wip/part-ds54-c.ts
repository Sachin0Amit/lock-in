import type { Block } from '../../../src/data/library/types'

/* Seat 5.4 — “The Balance Problem: AVL”. Part C: the LAST third — the AVL
   witness (the degenerate 15-key spine of lesson 5.3, inserted into the
   engine’s AVL build, keeps the height at 4 — D05), the O(1) rotation census
   at build scale (D06), the red-black hand-off (D07 — the exam register’s
   other balanced tree lives in the Algorithms book, cross-referenced, never
   duplicated), the GATE S4 lens (D08 — rotation identification and
   after-state traces), the quiz (pinned key [2, 3, 0, 0, 1]) and the
   exercises (6 questions across L1/L2/L3) — plus the two SOLUTION builders:
   ds54BfPlateSvg() (the BF census plate: the spine and the rotated tree, the
   height and BF at every node, the reading discipline strip) and
   ds54AvlBoundSvg() (the AVL bound chart: the spine’s linear climb to 14
   against the 1.44 · log₂(n + 2) curve, the AVL build’s height 4 and the
   minimum 3 at n = 15, with the ledger). */

/* ------------------------------------------------------------------ */
/* THE BF CENSUS PLATE (solution figure) — left: the right spine        */
/* 41207 → 43952 → 46546 with each node’s height and BF (h 2 · BF −2 at  */
/* the root — the violation; h 1 · BF −1; h 0 · BF 0); right: the        */
/* rotated tree — 43952 root (h 1 · BF 0) over the leaves 41207 and     */
/* 46546 (h 0 · BF 0 each); the bottom strip: the reading discipline —   */
/* leaf, two-node chain, spine root, rotated root.                      */
/* ------------------------------------------------------------------ */
function ds54BfPlateSvg(): string {
  const W = 900
  const H = 430
  const R = 31
  const node = (cx: number, cy: number, key: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + key + '</text>'
  const badge = (x: number, y: number, label: string, fill: string): string =>
    '<text x="' + x + '" y="' + y + '" font-size="12.5" font-weight="700" fill="' + fill + '">' + label + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The balance-factor census plate: on the left the right spine of 41207, 43952 and 46546 with heights 2, 1 and 0 and balance factors −2, −1 and 0 — the root breaks the legal band; on the right the rotated tree with 43952 at the root of height 1 and balance factor 0 over two leaves of height 0 and balance factor 0; the bottom strip computes the leaf reading, the two-node chain reading, the spine root reading and the rotated root reading." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The balance-factor census — the spine against the rotated tree</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">BF = height(left) − height(right) · the empty subtree reads −1 · a leaf reads 0 · the legal band is −1, 0, +1.</text>' +
    '<text x="16" y="84" font-size="13" font-weight="700" fill="#dc2626">THE SPINE — height 2, the root breaks the band</text>' +
    '<text x="16" y="102" font-size="12" fill="#64748b">the sorted arrival — every graft to the right</text>' +
    '<line x1="140" y1="168" x2="212" y2="258" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="212" y1="258" x2="284" y2="340" stroke="#64748b" stroke-width="2"/>' +
    node(140, 168, '41207', '#dc2626') +
    node(212, 258, '43952', '#334155') +
    node(284, 340, '46546', '#334155') +
    badge(182, 172, 'h 2 · BF −2', '#dc2626') +
    badge(254, 262, 'h 1 · BF −1', '#d97706') +
    badge(326, 344, 'h 0 · BF 0', '#64748b') +
    '<text x="470" y="84" font-size="13" font-weight="700" fill="#059669">THE ROTATED TREE — height 1, every BF 0</text>' +
    '<text x="470" y="102" font-size="12" fill="#64748b">after the left rotation at 41207 — 43952 promoted</text>' +
    '<line x1="650" y1="168" x2="566" y2="272" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="650" y1="168" x2="734" y2="272" stroke="#64748b" stroke-width="2"/>' +
    node(650, 168, '43952', '#059669') +
    node(566, 272, '41207', '#334155') +
    node(734, 272, '46546', '#334155') +
    badge(698, 148, 'h 1 · BF 0', '#059669') +
    badge(610, 292, 'h 0 · BF 0', '#64748b') +
    badge(778, 292, 'h 0 · BF 0', '#64748b') +
    '<rect x="16" y="376" width="868" height="46" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="450" y="394" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE READING — the leaf: (−1) − (−1) = 0 · the two-node chain: (−1) − 0 = −1</text>' +
    '<text x="450" y="412" text-anchor="middle" font-size="12.5" fill="#1e293b">the spine’s root: (−1) − 1 = −2 · the rotated root: 0 − 0 = 0</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE AVL BOUND CHART (solution figure) — the horizontal axis counts    */
/* the keys n from 1 to 15 (the roster at 15), the vertical axis the     */
/* height. The sorted spine climbs as a straight warning line,         */
/* height n − 1, reaching 14 at n = 15; the AVL bound curve             */
/* h = 1.44 · log₂(n + 2) rises gently in accent; at n = 15 the AVL      */
/* build stands at height 4 (emerald dot) and the theoretical           */
/* minimum ⌈log₂ 16⌉ − 1 = 3 (structure dot); the right-hand ledger     */
/* pins every number: spine 14, Kiran’s 11 hops, AVL 4, at most 5       */
/* hops per search, the bound 1.44 · log₂ 16 ≈ 5.75, the minimum 3.     */
/* ------------------------------------------------------------------ */
function ds54AvlBoundSvg(): string {
  const W = 1000
  const H = 440
  const xOf = (n: number) => 130 + (n - 1) * 40
  const yOf = (h: number) => 372 - h * 22.4

  let curve = ''
  for (let n = 1; n <= 15; n++) {
    const h = 1.44 * Math.log2(n + 2)
    curve += (n === 1 ? 'M ' : 'L ') + xOf(n).toFixed(1) + ' ' + yOf(h).toFixed(1) + ' '
  }

  let ticks = ''
  for (const n of [1, 5, 10, 15]) {
    ticks += '<text x="' + xOf(n) + '" y="392" text-anchor="middle" font-size="12" fill="#64748b">' + n + '</text>'
  }
  for (const h of [0, 5, 10, 14]) {
    ticks += '<text x="100" y="' + (yOf(h) + 4) + '" text-anchor="end" font-size="12" fill="#64748b">' + h + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The AVL bound chart: the horizontal axis counts the keys from one to fifteen and the vertical axis the height. The sorted spine climbs as a straight red line, height n minus one, reaching 14 at fifteen keys; the AVL bound curve 1.44 times log base two of n plus two rises gently in accent; at fifteen keys the AVL build stands at height 4 as an emerald dot and the theoretical minimum height 3 as a blue dot. The right-hand ledger lists the spine’s 14 with Kiran’s 11 hops, the AVL build’s 4 with at most 5 hops per search, the bound 1.44 times log base two of 16 at about 5.75, and the minimum 3." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The AVL bound — the spine’s 14 against the AVL build’s 4</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Three builds of the fifteen: the spine climbs to 14, the AVL build stays at 4 — under the bound 1.44 · log₂ 16 ≈ 5.75.</text>' +
    '<line x1="110" y1="372" x2="706" y2="372" stroke="#334155" stroke-width="1.5"/>' +
    '<line x1="110" y1="54" x2="110" y2="372" stroke="#334155" stroke-width="1.5"/>' +
    '<line x1="130" y1="372" x2="690" y2="58.4" stroke="#dc2626" stroke-width="2"/>' +
    '<path d="' + curve + '" fill="none" stroke="#7c3aed" stroke-width="2"/>' +
    '<circle cx="690" cy="282.4" r="6" fill="#059669"/>' +
    '<circle cx="690" cy="304.8" r="6" fill="#2563eb"/>' +
    '<text x="438" y="150" font-size="12.5" font-weight="700" fill="#dc2626">the sorted spine — height n − 1</text>' +
    '<text x="146" y="268" font-size="12.5" font-weight="700" fill="#7c3aed">the AVL bound — 1.44 · log₂(n + 2)</text>' +
    '<text x="678" y="286" text-anchor="end" font-size="12.5" font-weight="700" fill="#059669">the AVL build: height 4</text>' +
    '<text x="678" y="312" text-anchor="end" font-size="12.5" font-weight="700" fill="#2563eb">the minimum: ⌈log₂ 16⌉ − 1 = 3</text>' +
    '<text x="408" y="414" text-anchor="middle" font-size="12" fill="#64748b">n — the roster’s keys, 1 to 15</text>' +
    '<text x="96" y="354" text-anchor="middle" font-size="12" fill="#64748b">h</text>' +
    ticks +
    '<rect x="736" y="54" width="248" height="330" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="752" y="78" font-size="13" font-weight="700" fill="#1e293b">THE LEDGER — n = 15</text>' +
    '<text x="752" y="104" font-size="12.5" font-weight="700" fill="#dc2626">the sorted spine: height 14</text>' +
    '<text x="752" y="122" font-size="12" fill="#dc2626">Kiran 47187’s search: 11 hops</text>' +
    '<text x="752" y="148" font-size="12.5" font-weight="700" fill="#059669">the AVL build: height 4</text>' +
    '<text x="752" y="166" font-size="12" fill="#059669">every search at most 5 hops</text>' +
    '<text x="752" y="184" font-size="12" fill="#64748b">(h + 1 = 5 at height 4)</text>' +
    '<text x="752" y="210" font-size="12" fill="#7c3aed">the bound at the fifteen:</text>' +
    '<text x="752" y="228" font-size="12.5" font-weight="700" fill="#7c3aed">1.44 · log₂ 16 ≈ 5.75</text>' +
    '<text x="752" y="246" font-size="12" fill="#7c3aed">the height never crosses it</text>' +
    '<text x="752" y="272" font-size="12" fill="#2563eb">the minimum: ⌈log₂ 16⌉ − 1 = 3</text>' +
    '<text x="752" y="290" font-size="12" fill="#64748b">(the perfect tree of 15 nodes)</text>' +
    '<text x="752" y="316" font-size="12" fill="#334155">one level above the perfect 3,</text>' +
    '<text x="752" y="334" font-size="12" fill="#334155">well under the 5.75 bound</text>' +
    '</svg>'
  )
}

export const blocks54c: Block[] = [
  { kind: 'heading', text: 'The AVL witness — the fifteen, re-built' },

  {
    kind: 'para',
    text: 'Run the experiment lesson 5.3 failed. The fifteen-PNR roster, inserted in sorted order — the arrival that built the right spine of height 14 and charged Kiran 47187’s search 11 hops — goes into the AVL register instead. Nothing about the booking discipline changes: each key still rides the BST walk and grafts at a null link, exactly as lesson 5.3 told it. What changes is the law riding underneath: as each graft climbs back up its path, the heights re-read and the balance factors re-check, and the moment any node’s band breaks, the matching case fires. On the sorted arrival every fresh key is the largest so far and lands on the right fringe, so the repairs that fire are the right-turn family — the RR rotation this lesson has already watched, and its zigzag cousin RL when the fringe zigzags. The engine’s own AVL build runs the whole roster this way, and the delivered height is 4 (D05).',
  },

  {
    kind: 'para',
    text: 'Read the census against the two builds of the same fifteen. The naive sorted build: height 14 — the linked list; Kiran’s search: 11 hops. The median-first build of 5.3: height 3 — the perfect minimum, ⌈log₂ 16⌉ − 1 by the height law, but bought with the whole sorted roster known in advance. The AVL build: height 4 — one level above the perfect tree, comfortably under the bound’s 5.75, and bought with nothing but the law: no roster known in advance, no ritual, no care taken. The AVL register pays that one level for repairing as the keys arrive rather than choosing medians by hand — and in exchange the arrival order stops mattering at all: any fifteen keys, in any order, cannot build an AVL tree whose height leaves the band.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The fifteen, re-built under the AVL law',
    steps: [
      'Take the two builds of lesson 5.3 first: the sorted arrival built the right spine of height 14, with Kiran 47187’s search paying 11 hops; the median-first rebuild stood at height 3, with the same search costing 4 hops.',
      'So, the AVL build: the same sorted fifteen ride the same walks, but every tipping node is repaired the moment it tips — a constant handful of pointer writes each time, never a data move (D06). The engine’s own build ends at height 4 (D05).',
      'Now, the ceiling: the register’s bound for the fifteen reads 1.44 · log₂ 16 ≈ 5.75 — height 4 sits under it, and since a height is an integer, no AVL build of this roster can exceed 5 at all.',
      'Check the floor: the height law reads ⌈log₂ 16⌉ − 1 = 3 — the perfect tree of height 3 holds exactly 15 nodes, and no shallower tree can. The AVL build’s 4 sits one level above that perfect minimum: the price of repairing as the keys arrive.',
      'Hence the search census: at height 4 no search can visit more than h + 1 = 5 nodes, against Kiran’s 11 hops on the spine — the worst case itself more than halved, and the register’s honest ledger reads 14 against 4, with 3 below and 5.75 above.',
    ],
    answer: 'The AVL build of the sorted fifteen delivers height 4 — one above the perfect minimum 3, well under the bound 1.44 · log₂ 16 ≈ 5.75, and ten levels under the spine’s 14; no search can exceed 5 hops.',
  },

  {
    kind: 'table',
    caption: 'The register’s ledger — three builds of the same fifteen keys, and what fixes each height.',
    head: ['The build', 'Height', 'Kiran 47187’s search', 'What fixes the height'],
    rows: [
      ['the sorted naive build — lesson 5.3’s spine', '14', '11 hops', 'nothing — the arrival order rules the shape'],
      ['the median-first build — lesson 5.3’s rebuild', '3', '4 hops', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — this lesson', '4', 'at most 5 hops — h + 1 at height 4', 'the structural law — every graft, every time, O(1) repairs'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'A ritual becomes an invariant',
    text: 'The median-first rebuild was a build-time ritual: one careful pass, needing the whole roster sorted before the first graft, powerless over the sixteenth booking. The AVL law is a run-time invariant: a condition re-checked and re-repaired at every node of every path, every operation, forever. This is the first structure in the book whose power is not a layout (chapter 2’s contiguity), not a linkage trick (chapter 3’s couplings) and not a build recipe (lesson 5.3’s median) — it is a law the structure enforces on itself, and the height bound is what the law pays out: 1.44 · log₂(n + 2), guaranteed, arrival order notwithstanding.',
  },

  {
    kind: 'para',
    text: 'Price the whole build the way chapter 3 taught — count writes, not folklore. Through the entire fifteen-key run, every repair was the same three-write census: two links re-directed, one head changed, and the booking records never moved — not one PNR was copied, shifted or re-inserted from the first graft to the last (D06). The contrast with the two earlier fixes is the whole lesson in one line: the contiguous slab pays a ripple of shifts to seat one record mid-coach, and the median-first ritual pays foreknowledge of the entire roster; the AVL register pays three pointer writes, exactly when needed, and takes the bookings as they come. The rotation is the linked-list craft of chapter 3 doing structural maintenance — and its cost is a constant, so the register can afford the law at every node forever.',
  },

  { kind: 'heading', text: 'The register’s other balanced tree — the red-black hand-off' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register lists two balanced search trees by name: the AVL and the red-black. This book’s balance story is deliberately the AVL’s — the law is local, the census is readable at a glance, and the repairs are the four cases this lesson has pinned. The red-black tree keeps a looser law: a colour band on every root-to-leaf path, with repairs that recolour as well as rotate — fewer forced repairs on the write side, a slightly taller tree on the read side. Its full mechanics belong to the Algorithms book, under the shelf’s no-duplication contract: cross-referenced here, never duplicated (D07). What this lesson owes the reader is the hand-off itself — the AVL keeps the stricter balance and the tighter height; the red-black keeps the cheaper write-time behaviour; which one a system should choose is the Algorithms book’s question, answered with its own witnesses.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: '1962 — the tree that balances itself',
    text: 'The law is older than most of the machinery in this book’s later chapters: G. M. Adelson-Velskii and E. M. Landis, two Soviet mathematicians, published the self-balancing tree in 1962 — the first search tree reported to keep its own shape law under inserts and deletes, years before the red-black family arrived. The name AVL is simply their initials. The idea that a structure could carry an invariant and repair itself locally — that a law, not a builder, could guarantee the logarithm — is the seed of every self-balancing structure this shelf meets later, including the B-family that grows onto disk at lesson 5.6.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — rotation identification and after-state traces',
    text: 'The standing families from this lesson (D08): given an arrival order or a drawn before-shape, identify the case — the two steps from the tipping node down its taller side spell LL, RR, LR or RL — and name the repair, one turn at the node or the child’s turn then the node’s. Then trace the after-state: the tree’s shape, its height, and the balance factor at every node. Both families are drills on one small census — find the tipping node, spell the two letters, count the pointer writes, read the band at every node — and the four-case table with its three-key witnesses is the register’s own worked example.',
  },

  {
    kind: 'para',
    text: 'The AVL tree ends this lesson still carrying a cost the register has learned to see: its null links. A binary tree with n nodes holds n + 1 of them, and the AVL build of the fifteen carries 16 null links — every one a pointer paid for and pointed at nothing. Lesson 5.5 converts that waste into work: the threaded variant, in which the null right links point at inorder successors and the null lefts at predecessors, and the inorder walk runs with no stack and no recursion. Beyond the threads, the unit’s last door opens onto disk — the B-family that fans the tree out to keep the probe count low, where the Database Management Systems book takes the story over. The balance problem’s answer stands: the law keeps the logarithm, the arrival order has lost its power, and the register can get back to the bookings.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The bookings 41207, then 43952, then 46546 arrive at an empty AVL register in that order. Read the imbalance and the repair.',
        options: [
          'The root’s balance factor reads +2 — the taller side is the left — a Left-Left case, repaired by one right rotation at the root',
          'No imbalance fires: after the third graft the root’s balance factor reads −1, and the spine of three nodes is a legal AVL tree',
          'The root 41207’s balance factor reads −2 — Right-Right, the taller path turning right, then right — and one left rotation at 41207 promotes 43952: 41207 left, 46546 right, every balance factor 0',
          'The root’s balance factor reads −2 — a Right-Left case — so the repair turns the child 43952 right first, then rotates 41207 left',
          'No single restructuring can repair a spine; the register must rebuild the three bookings median-first, 43952 at the root',
        ],
        answer: 2,
        explain:
          'After the third graft the tree is the right spine: the root’s left is empty (height −1) and its right subtree has height 1, so BF(41207) = (−1) − 1 = −2, and from the tipping node the taller path turns right to 43952 and right again to 46546 — RR, repaired by one left rotation at 41207 that promotes 43952 to the root with 41207 left and 46546 right, every BF 0, height 1 — option 2. Option 0 flips the sign convention: BF is left minus right, so a right-heavy tree reads negative, not +2. Option 1 misreads the arithmetic: the root’s right subtree is a chain of height 1, not a leaf, so the BF is −2 — one level too deep to be legal. Option 3 spells the wrong case: the grandchild 46546 sits on the child’s right, so the second letter is R — RR, not the zigzag RL. Option 4 invents a rebuild: the rotation is O(1) pointer craft — two links re-directed, one head change — and repairs the spine without reinserting anything (D02, D06).',
      },
      {
        q: 'The bookings arrive 46546, then 41207, then 43952. Name the case, the repair, and the after-state.',
        options: [
          'Left-Left — one right rotation at 46546 promotes 41207 to the root, with 43952 re-attached as 46546’s left child; the tree ends 41207 root, height 2, every balance factor 0',
          'Right-Right — one left rotation at 46546 promotes 41207 to the root, and 43952 rides along as its right child',
          'No rotation fires: after the third graft the root’s balance factor reads +1, and the tree is already legal',
          'Left-Right — the first turn is a left rotation at the child 41207 promoting 43952, the second a right rotation at 46546; the tree ends 43952 root, 41207 left, 46546 right — height 1, every balance factor 0',
          'Left-Right — but the turns go outside-in: a right rotation at the root 46546 first, then a left rotation at the child 41207',
        ],
        answer: 3,
        explain:
          'The build: 46546 roots the tree, 41207 grafts at its left, and 43952 walks left, then right, grafting as 41207’s right child — the root’s BF reads height(left = 1) − height(right = −1) = +2, the taller path turning LEFT then RIGHT: LR. The repair turns the child first — a left rotation at 41207 promotes 43952 above it — and then the right rotation at 46546 lands 43952 in the root: 41207 left, 46546 right, height 1, every BF 0 — option 3. Option 0 applies the straight repair to a zigzag: the single right rotation at 46546 would end 41207 root with BF −2 at the new root — the imbalance relocated, not repaired, so “every balance factor 0” is false. Option 1 names the wrong case outright: 41207 is the left child, and a left rotation at 46546 is not even lawful without a right child to promote. Option 2 miscounts: with the 41207-subtree at height 1 and the right side empty, the root reads +2, not +1 — the band is broken. Option 4 has the right case but the wrong order: the zigzag turns inside-out — the child’s turn straightens the road first; turning the node first merely relocates the violation.',
      },
      {
        q: 'The fifteen-PNR roster of lesson 5.3, inserted in sorted order into the engine’s own AVL build. What does the build deliver?',
        options: [
          'Height 4 — every tipping node is repaired the moment it tips, the spine of 14 never forms, and 4 sits under the register’s bound 1.44 · log₂ 16 ≈ 5.75 and one above the perfect minimum 3',
          'Height 3 — the AVL build lands exactly on the perfect minimum ⌈log₂ 16⌉ − 1, matching the median-first rebuild of lesson 5.3',
          'Height 14 — the AVL law cannot stop a sorted arrival; the spine forms anyway, and only a median-first rebuild prevents it',
          'Height 5 — the build climbs exactly to the bound 1.44 · log₂ 16 ≈ 5.75, rounded up to the nearest integer',
          'Height 7 — the build fires a rotation only on every second graft, so half of the spine’s excess survives into the final tree',
        ],
        answer: 0,
        explain:
          'The engine’s own AVL build on the sorted fifteen delivers height 4 (D05): each graft that pushes some ancestor to ±2 fires its matching rotation at once, the spine never gets to form, and the final height sits one level above the perfect minimum 3 and well under the bound’s 5.75 — option 0. Option 1 confuses the guarantee with the gift: the AVL law promises the logarithmic ceiling, not the perfect minimum — repairing as the keys arrive costs the build one level over the hand-picked median-first tree. Option 2 denies the whole design: the sorted arrival cannot build the spine, because every tipping node is repaired the moment it tips, at O(1) per repair (D06). Option 3 misreads the bound as a target: 5.75 is a ceiling the height stays under — and the delivered 4 proves the build does not even need the room. Option 4 invents a rotation census found nowhere in the pins: no spine excess survives, because the law is checked at every node of every path.',
      },
      {
        q: 'What does one rotation cost, and what does it touch?',
        options: [
          'O(1) — a constant handful of pointer re-directions: on the three-key witness, two links re-directed and one head change; no booking record moves, no key is re-inserted',
          'O(log n) — the rotation must first walk from the root down to the tipping node before it can turn',
          'O(n) — every node’s balance factor must be recomputed after the turn, from the root to every leaf',
          'O(n) — the subtree’s records must be re-seated in key order, the tree’s version of the berth slab’s ripple',
          'O(1) for the straight cases only — the LR and RL repairs pay double, growing with the size of the subtree they re-shape',
        ],
        answer: 0,
        explain:
          'The rotation is pure pointer craft: the head change plus two link re-directions — three writes on the three-key witness, and nothing else — so its cost is O(1) whatever the register holds (D02, D06) — option 0. Option 1 charges the insert’s walk to the rotation: the walk down to the graft is the BST discipline’s cost, and the rotation is the constant repair waiting at its end. Option 2 invents a whole-tree recomputation: the heights re-read only along the path already walked, and the rotation itself touches three nodes. Option 3 imports chapter 2’s ripple — the contiguous slab’s shifting cost that the pointer craft exists to abolish; no record ever moves (D06). Option 4 is half right and then wrong: the zigzag repairs are two rotations, but two constant turns are still constant — the census does not grow with the subtree.',
      },
      {
        q: 'The examination register lists two balanced search trees, the AVL and the red-black. Where does this book treat the red-black tree, and why?',
        options: [
          'Here in chapter 5 — the AVL and the red-black share one balance seat, each getting two of the four rotation cases',
          'In the Algorithms book — the shelf’s no-duplication contract keeps this book’s balance story to the AVL; the red-black is cross-referenced, never duplicated',
          'In Database Management Systems, alongside the B+ trees of lesson 5.6’s disk family',
          'Nowhere on the shelf — the red-black was retired from the register when the AVL was pinned for this lesson',
          'In the Mathematics shelf’s Discrete Mathematics book, beside the proof of the 1.44 bound that this lesson declined',
        ],
        answer: 1,
        explain:
          'The register lists both trees, but the shelf divides the labour: this book’s balance lesson is the AVL — the local band, the four cases, the bound — and the red-black lives in the Algorithms book, cross-referenced at the hand-off and never duplicated (D07) — option 1. Option 0 would duplicate what the contract keeps separate; the two trees are different designs with different laws, not two halves of one seat. Option 2 misplaces the tree: the Database Management Systems book owns the disk-scale B-family of lesson 5.6, not the red-black. Option 3 invents a retirement — both trees stand on the register; they simply live in different books. Option 4 misplaces both the tree and the proof: this lesson names the bound and deliberately declines its proof, and neither the proof nor the tree lives in the Mathematics shelf’s Discrete Mathematics book.',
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
            q: 'The balance-factor census, both shapes. The register holds the right spine 41207 → 43952 → 46546, every node one right child. Compute the balance factor at each node, name the violation, then give the balance-factor census of the tree after the left rotation at 41207.',
            solution: [
              'Take the deepest node first: 46546 is a leaf — its left and right are both empty, so BF(46546) = (−1) − (−1) = 0, and its height is 0.',
              'So, the middle node: 43952 has an empty left and the leaf 46546 at its right, so BF(43952) = (−1) − 0 = −1, and its height is 1.',
              'Now, the root: 41207’s left is empty (−1) and its right subtree has height 1, so BF(41207) = (−1) − 1 = −2 — two levels of difference: the AVL violation, at the root, the tipping node.',
              'Check the rotated tree — 43952 at the root over the leaves 41207 and 46546: each leaf reads BF 0 at height 0, and the root reads 0 − 0 = 0 at height 1.',
              'Hence the spine breaks the law in exactly one place, the root at −2; the rotated tree breaks it nowhere — every BF 0 — and the height drops from 2 to 1.',
            ],
            answer:
              'The spine reads BF −2 at 41207, −1 at 43952, 0 at 46546 — the violation at the root; after the left rotation every node reads 0 and the height falls from 2 to 1.',
            figures: [
              {
                caption:
                  'The BF census plate for this solution: the spine on the left with heights 2, 1, 0 and balance factors −2, −1, 0 — the root breaking the band — and the rotated tree on the right with every balance factor 0; the strip computes the leaf, the two-node chain, the spine root and the rotated root.',
                svg: ds54BfPlateSvg(),
              },
            ],
          },
          {
            q: 'Two case reads, straight and zigzag. (a) The bookings arrive 46546, then 43952, then 41207. (b) The bookings arrive 41207, then 46546, then 43952. For each build: name the tipping node, spell the case from the two steps, name the repair, and give the after-state.',
            solution: [
              'Take (a): 46546 grafts as the root, 43952 walks left and grafts as its left child, and 41207 walks left, then left again — the left spine. The root’s BF reads height(left = 1) − height(right = −1) = +2: 46546 is the tipping node.',
              'So, the two steps: 46546 → 43952 turns LEFT, and 43952 → 41207 turns LEFT again — LL, the straight left case; the repair is one right rotation at 46546, promoting 43952.',
              'Now, (b): 41207 grafts as the root, 46546 walks right and grafts as its right child, and 43952 walks right, then left — grafting as 46546’s left child. The root’s BF reads (−1) − 1 = −2: 41207 tips.',
              'Check the two steps: 41207 → 46546 turns RIGHT, then 46546 → 43952 turns LEFT — RL, the zigzag; the repair turns the child first, a right rotation at 46546 promoting 43952, then a left rotation at 41207 finishes.',
              'Hence both after-states are the tree the RR witness ended at: 43952 root, 41207 left, 46546 right — height 1, every BF 0. Four cases, one destination.',
            ],
            answer:
              '(a) LL — one right rotation at 46546; (b) RL — right rotation at the child 46546, then left rotation at 41207; both end 43952 root, 41207 left, 46546 right, every BF 0.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The LR walk, and why one turn will not do. The bookings arrive 46546, then 41207, then 43952. Walk the build, read the case, give both turns — and then show why a single right rotation at the root fails, by computing the balance-factor census of the tree it produces.',
            solution: [
              'Take the build: 46546 grafts as the root; 41207 walks left and grafts as the left child, the root reading BF = 0 − (−1) = +1, legal, at height 1.',
              'So, the third booking: 43952 walks 46546 (too large — turn left), then 41207 (too small — turn right), and grafts as 41207’s right child. Bottom-up: BF(41207) = (−1) − 0 = −1; BF(46546) = height(left = 1) − height(right = −1) = +2 — the root tips.',
              'Now, the case: from the tipping node 46546 the taller side turns LEFT to the child 41207, then RIGHT to the grandchild 43952 — LR. The repair: a left rotation at the child 41207 promotes 43952 above it, then the right rotation at 46546 lands 43952 in the root.',
              'Check the single-turn failure: rotate 46546 right once, skipping the child’s turn. The result is 41207 at the root, 46546 at its right, and 43952 riding along as 46546’s left child. The census: BF(46546) = 0 − (−1) = +1, but BF(41207) = (−1) − 1 = −2 — the violation is not repaired, only relocated to the new root.',
              'Hence the child-first rule: the left turn at 41207 straightens the zigzag into the LL shape locally, so the right turn at 46546 can land the promotion in the middle — 43952 root, 41207 left, 46546 right, height 1, every BF 0.',
            ],
            answer:
              'LR — a left rotation at the child 41207, then a right rotation at 46546; the after-state is 43952 root, 41207 left, 46546 right, every BF 0. The single right rotation at 46546 instead leaves BF(41207) = −2 at the new root — the imbalance relocated, not repaired.',
          },
          {
            q: 'The fence, not the treadmill — three more bookings. The repaired witness tree stands: 43952 root, 41207 left, 46546 right, height 1, every BF 0. Three more bookings arrive in order: 46000 (the cancelled booking of lesson 5.3), then 47187, then 47828. For each graft give the walk, the balance-factor census after, and whether a rotation fires; for the graft that trips the law, name the case and give the after-state.',
            solution: [
              'Take 46000: it walks 43952 (too small — turn right), then 46546 (too large — turn left), and grafts at 46546’s null left link. The census: BF(46546) = 0 − (−1) = +1, BF(43952) = 0 − 1 = −1 — both inside the band; no rotation fires, and the tree’s height is 2.',
              'So, 47187: it walks 43952 (too small — turn right), then 46546 (too small — turn right), and grafts as 46546’s right child. The census: BF(46546) = 0 − 0 = 0 with two leaf children, BF(43952) = 0 − 1 = −1 — legal again, no rotation; the height stays 2.',
              'Now, 47828: it walks 43952, then 46546, then 47187 (too small at each — turn right) and grafts as 47187’s right child. Reading up the path: BF(47187) = −1; BF(46546) = 0 − 1 = −1; BF(43952) = 0 − 2 = −2 — the root tips.',
              'Check the case: from 43952 the taller side turns RIGHT to the child 46546, and from 46546 it turns RIGHT again to the grandchild 47187 — RR. One left rotation at 43952 promotes 46546: the register’s head re-aims, 43952 drops to the left with 41207 and 46000 below it, and 47187 stays right with 47828 below it.',
              'Hence the after-state census: 46546 root at height 2, BF 0; 43952 at height 1 with the leaves 41207 and 46000, BF 0; 47187 at height 1 with the leaf 47828, BF −1 — the law holds everywhere, and two of the three grafts cost nothing but their walks.',
            ],
            answer:
              '46000 and 47187 are absorbed with no rotation (the BFs stay inside the band); 47828 tips the root to BF −2 — the RR case — and one left rotation at 43952 delivers 46546 as the root at height 2, every balance factor legal.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Six arrival orders, four cases, one destination. The three keys 41207, 43952 and 46546 arrive in each of the six possible orders. For each order, state whether the AVL law trips at the third graft, and if it does, name the case and the repair. Which orders never trip the law, and why?',
            solution: [
              'Take the two orders that open with 43952 — the middle key: 43952, 41207, 46546 and 43952, 46546, 41207. The first graft roots 43952; the second key lands on one side, the third on the other, and the root ends with two leaf children — BF 0 at every node. Neither order trips the law, and no rotation fires.',
              'So, the four remaining orders trip at the third graft, and each spells one case. 41207 → 43952 → 46546 builds the right spine — RR, one left rotation at 41207 (this lesson’s witness).',
              'Now, 46546 → 43952 → 41207 builds the left spine — LL, one right rotation at 46546. Then 46546 → 41207 → 43952 builds the left zigzag — LR, a left rotation at the child 41207, then a right rotation at 46546. And 41207 → 46546 → 43952 builds the right zigzag — RL, a right rotation at the child 46546, then a left rotation at 41207.',
              'Check the destination: all four repairs end at the same tree — 43952 root, 41207 left, 46546 right, height 1, every BF 0 — and the two no-turn orders end at that same tree directly. Six orders, one final shape.',
              'Hence the honest census: the AVL law is order-sensitive in its repairs but order-insensitive in its outcome — the middle key ends at the root of the three whether it arrived first (no repair needed) or third (one repair fired). What the law guarantees is not one road but one band.',
            ],
            answer:
              'RR (41207 → 43952 → 46546), LL (46546 → 43952 → 41207), LR (46546 → 41207 → 43952) and RL (41207 → 46546 → 43952) trip the law; the two orders starting 43952 never trip it — the root ends with two leaf children, BF 0; every road ends 43952 root, 41207 left, 46546 right.',
          },
          {
            q: 'The bound, read honestly. The engine’s AVL build of the sorted fifteen delivers height 4. Against it stand the spine’s 14, the perfect minimum 3, and the bound 1.44 · log₂ 16 ≈ 5.75. Place each number, say what the bound promises and what it does not, and price Kiran 47187’s search in each of the three builds.',
            solution: [
              'Take the floor first: by the height law of lesson 5.2, fifteen nodes force height at least ⌈log₂ 16⌉ − 1 = 3 — the perfect tree of height 3 holds exactly 15 nodes, and no shallower tree can. The median-first build of lesson 5.3 stands exactly there, at 3.',
              'So, the ceiling: the AVL bound reads 1.44 · log₂ 16 ≈ 5.75 for the fifteen — no AVL build of this roster can exceed height 5, since the height is an integer below 5.75. The promise is the band, not a point: the law does not guarantee the minimum, only that the height can never leave the logarithmic neighbourhood.',
              'Now, the engine’s build: height 4 — one level above the perfect 3, well under the 5.75 ceiling. That one level is the price of repairing as the keys arrive: the AVL register never sees the sorted roster in advance, so it cannot choose medians by hand; it lands where the local law lands it.',
              'Check the searches: on the spine of height 14, Kiran 47187’s search cost 11 hops; on the AVL build of height 4, no search can visit more than h + 1 = 5 nodes; and the median-first build’s 4 hops remain the best this roster can offer.',
              'Hence the ledger: 14 (the naive spine, arrival-ruled), 4 (the AVL build, law-ruled), 5.75 (the bound, never crossed), 3 (the perfect minimum, foreknowledge-ruled) — the AVL law’s honest trade is one level above perfect, in exchange for never caring about the arrival order again.',
            ],
            answer:
              'Heights: spine 14, AVL 4, minimum 3, bound 5.75 — so no AVL build of the fifteen can exceed height 5. Kiran’s search: 11 hops on the spine, at most 5 on the AVL build, 4 on the median-first tree. The bound promises the logarithmic band, never the perfect minimum.',
            figures: [
              {
                caption:
                  'The AVL bound chart for this solution: the sorted spine’s linear climb to height 14 against the AVL bound curve 1.44 · log₂(n + 2), with the AVL build’s height 4 and the theoretical minimum 3 marked at n = 15, and the ledger of every number — 14, 11 hops, 4, at most 5 hops, 5.75, 3.',
                svg: ds54AvlBoundSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
