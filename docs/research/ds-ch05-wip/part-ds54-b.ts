import type { Block } from '../../../src/data/library/types'

/* Seat 5.4 — “The Balance Problem: AVL”. Part B: the four-cases builder
   ds54FourCasesSvg() (the LL / RR / LR / RL panels — the tipping node z, the
   child y, the grandchild x, the two direction steps spelled per panel, the
   repair recipe, the witness arrival order, and the shared destination strip:
   43952 root, 41207 left, 46546 right) + the MIDDLE third of the lesson — the
   four cases read from the two steps of imbalance (D03), the LR walk worked
   (Illustration 2), the AVL-INSERT algorithm with the four-way dispatch, the
   fence-not-treadmill honesty (an insert that rotates nothing) and the AVL
   height bound with the derivation of one insert’s price (D04, D06). */

/* ------------------------------------------------------------------ */
/* THE FOUR CASES — four panels in a 2 × 2 grid: LL (right rotation),    */
/* RR (left rotation), LR (left at the child, then right at the node),  */
/* RL (right at the child, then left at the node). Each panel draws    */
/* the tipping node z with its child y and grandchild x on the two     */
/* steps of the taller path, spells the two turns, pins BF(z) = ±2,    */
/* gives the repair and the witness arrival order of the three keys    */
/* 41207 / 43952 / 46546. The bottom strip: all four roads end at      */
/* one tree — 43952 root, 41207 left, 46546 right, height 1, every     */
/* BF 0.                                                                */
/* ------------------------------------------------------------------ */
function ds54FourCasesSvg(): string {
  const W = 1000
  const H = 548
  const r = 19
  const circle = (cx: number, cy: number, label: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + label + '</text>'

  const panel = (
    px: number,
    py: number,
    header: string,
    sub: string,
    d1: string,
    d2: string,
    bfz: string,
    repair1: string,
    repair2: string,
    witness: string,
  ): string => {
    const zx = px + (d1 === 'L' ? 186 : 62)
    const yx = px + 124
    const xx = px + (d2 === 'L' ? 62 : 186)
    const zy = py + 84
    const yy = py + 140
    const xy = py + 196
    const e1mx = (zx + yx) / 2
    const e2mx = (yx + xx) / 2
    return (
      '<rect x="' + px + '" y="' + py + '" width="472" height="206" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (px + 16) + '" y="' + (py + 26) + '" font-size="13" font-weight="700" fill="#1e293b">' + header + '</text>' +
      '<text x="' + (px + 16) + '" y="' + (py + 44) + '" font-size="12" fill="#64748b">' + sub + '</text>' +
      '<line x1="' + zx + '" y1="' + zy + '" x2="' + yx + '" y2="' + yy + '" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="' + yx + '" y1="' + yy + '" x2="' + xx + '" y2="' + xy + '" stroke="#94a3b8" stroke-width="2"/>' +
      circle(zx, zy, 'z', '#dc2626') +
      circle(yx, yy, 'y', '#334155') +
      circle(xx, xy, 'x', '#334155') +
      '<text x="' + (e1mx + 9) + '" y="' + (py + 106) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">' + d1 + '</text>' +
      '<text x="' + (e2mx + 9) + '" y="' + (py + 158) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">' + d2 + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 76) + '" font-size="12" fill="#334155">step 1: z → y turns ' + (d1 === 'L' ? 'LEFT' : 'RIGHT') + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 94) + '" font-size="12" fill="#334155">step 2: y → x turns ' + (d2 === 'L' ? 'LEFT' : 'RIGHT') + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 118) + '" font-size="12.5" font-weight="700" fill="#dc2626">' + bfz + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 140) + '" font-size="12.5" font-weight="700" fill="#059669">' + repair1 + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 158) + '" font-size="12.5" font-weight="700" fill="#059669">' + repair2 + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 180) + '" font-size="12" fill="#64748b">' + witness + '</text>'
    )
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The four AVL cases in four panels: LL, the taller path turning left then left, repaired by one right rotation at the node; RR, right then right, repaired by one left rotation at the node; LR, left then right, repaired by a left rotation at the child then a right rotation at the node; RL, right then left, repaired by a right rotation at the child then a left rotation at the node. Each panel shows the tipping node z, the child y and the grandchild x with the two direction letters on the edges, the balance factor of z at plus two or minus two, and the witness arrival order of the keys 41207, 43952 and 46546. The bottom strip records that all four repairs end at the same tree: 43952 root, 41207 left, 46546 right, height 1, every balance factor 0." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The four cases — the imbalance read in two steps</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">From the tipping node z, walk the taller side two steps — node → child, child → grandchild: the two turns spell the case.</text>' +
    panel(16, 60, 'LL — LEFT, then LEFT', 'the straight left case — one rotation', 'L', 'L', 'BF(z) = +2', 'repair: ONE RIGHT rotation', 'at z — one turn', 'witness: 46546 → 43952 → 41207') +
    panel(512, 60, 'RR — RIGHT, then RIGHT', 'the straight right case — one rotation', 'R', 'R', 'BF(z) = −2', 'repair: ONE LEFT rotation', 'at z — one turn', 'witness: 41207 → 43952 → 46546') +
    panel(16, 286, 'LR — LEFT, then RIGHT', 'the zigzag case — two rotations', 'L', 'R', 'BF(z) = +2', 'repair: LEFT at the child y,', 'THEN RIGHT at z — two turns', 'witness: 46546 → 41207 → 43952') +
    panel(512, 286, 'RL — RIGHT, then LEFT', 'the zigzag case — two rotations', 'R', 'L', 'BF(z) = −2', 'repair: RIGHT at the child y,', 'THEN LEFT at z — two turns', 'witness: 41207 → 46546 → 43952') +
    '<rect x="16" y="502" width="968" height="32" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="500" y="523" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">ALL FOUR ROADS, ONE DESTINATION — 43952 root · 41207 left · 46546 right — height 1, every BF 0</text>' +
    '</svg>'
  )
}

export const blocks54b: Block[] = [
  { kind: 'heading', text: 'The four cases — the imbalance read in two steps' },

  {
    kind: 'para',
    text: 'Imbalance does not always arrive sorted, and the AVL discipline answers with a case census that is read the same way every time. Find the tipping node — the node closest to the fresh graft whose BF has just reached ±2 — and walk down its taller side: the first step, node → child, gives the first letter; the second step, child → grandchild, gives the second. Left then Left spells LL; Right then Right spells RR; Left then Right spells LR; Right then Left spells RL. Four cases, two straight and two zigzag, and the whole identification is two steps of walking from one node — the register reads the road, not the keys (D03). The register’s examination family runs on exactly this census: the three keys 41207, 43952 and 46546, sent in the four tripping orders, are the witnesses drawn below.',
  },

  {
    kind: 'para',
    text: 'The straight cases take one rotation. LL is repaired by a single right rotation at the tipping node; RR, the case this lesson has already witnessed at 41207, by a single left rotation — the promotion of the middle key. The zigzag cases take two, and the order is pinned: the child turns first, the node second. LR (left, then right) is repaired by a left rotation at the child, which straightens the zigzag into the LL shape, and then a right rotation at the node finishes; RL (right, then left) by a right rotation at the child, then a left rotation at the node. Both turns are the same primitive built in the last section — each one a three-write census of pointer re-directions — so even a double repair costs a constant handful: two turns, six pointer writes, $O(1)$ altogether (D06).',
  },

  {
    kind: 'figure',
    caption: 'The four cases, each read from the two steps of imbalance below the tipping node z: LL (left, left — one right rotation at z), RR (right, right — one left rotation at z), LR (left, right — left rotation at the child y, then right at z) and RL (right, left — right rotation at the child y, then left at z), with the witness arrival orders of the three keys and the shared destination: 43952 root, 41207 left, 46546 right, height 1, every BF 0.',
    svg: ds54FourCasesSvg(),
  },

  {
    kind: 'para',
    text: 'Read the four panels as one census and the punchline is the strip beneath them: all four repairs end at the same tree. Send the keys sorted — 41207, then 43952, then 46546 — and the RR repair promotes 43952. Send them in the LL order, or either zigzag order, and the matching repair still lands 43952 at the root with 41207 left and 46546 right — height 1, every BF 0. The case name tells you which road the imbalance took, never where the repair ends: the middle key of the three rises in every case, because that is where the key order wants it. Four roads, one destination — and that is the quiet promise of the whole AVL discipline: the repairs are order-preserving, so the destination is decided by the keys, and only the road is decided by the arrival order.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the LR zigzag and its two-turn repair',
    steps: [
      'Take the arrival order 46546, then 41207, then 43952. The first graft makes 46546 the root. The second booking is smaller, so it walks left and grafts as the left child: the root’s left is a leaf (height 0) and its right is empty (−1), so BF(46546) = +1 — legal, and the tree’s height is 1.',
      'So, the third booking: 43952 walks 46546 (too large — turn left), then 41207 (too small — turn right), and grafts at the null right link of 41207. Reading bottom-up: BF(43952) = 0; BF(41207) = (−1) − 0 = −1; BF(46546) = height(left = 1) − height(right = −1) = +2 — the law is broken at the root.',
      'Now, spell the case from the two steps: from the tipping node 46546, the taller side turns LEFT to the child 41207; from 41207 it turns RIGHT to the grandchild 43952 — Left-Right, the LR case (D03).',
      'Check the repair, turn one: a left rotation at the child 41207 promotes 43952 — the subtree becomes 43952 standing above 41207, which is exactly the LL shape locally. Turn two: the right rotation at the node 46546 promotes 43952 to the root.',
      'Hence the after-state: 43952 root, 41207 left, 46546 right — height 1, every BF 0 — the same tree the sorted witness ended at, reached by a two-turn road, and the inorder 41207 · 43952 · 46546 never changed.',
    ],
    answer: 'The LR order 46546 → 41207 → 43952 tips the root to BF +2; the repair is a left rotation at the child 41207, then a right rotation at 46546 — and the tree ends 43952 root, 41207 left, 46546 right, every BF 0.',
  },

  {
    kind: 'para',
    text: 'Why must the child turn first? Because a single rotation at the node on a zigzag does not repair the imbalance — it relocates it. Rotate the LR tree right once at the root, skipping the child’s turn: 41207 lands at the root, 46546 becomes its right child, and the grandchild 43952 rides along as 46546’s left child. Now read the census: BF(46546) = 0 − (−1) = +1, but BF(41207) = (−1) − 1 = −2 — the violation has simply moved house, from the old root to the new one, and the tree is exactly as illegal as before. The child’s first turn exists to straighten the zigzag into a straight case; the node’s second turn then lands the promotion in the middle, where the key order wants it. One turn on a straight road, two on a zigzag, and no other roads exist — the census is complete.',
  },

  {
    kind: 'table',
    caption: 'The four cases pinned — the two steps of imbalance, the witness arrival, the repair and the after-state.',
    head: ['Case', 'The two steps (tipping node → child → grandchild)', 'Witness arrival', 'The repair', 'The after-state'],
    rows: [
      ['LL — left, left', 'z → y turns LEFT · y → x turns LEFT · BF(z) = +2', '46546 → 43952 → 41207', 'ONE RIGHT rotation at z', '43952 root · 41207 left · 46546 right'],
      ['RR — right, right', 'z → y turns RIGHT · y → x turns RIGHT · BF(z) = −2', '41207 → 43952 → 46546', 'ONE LEFT rotation at z', '43952 root · 41207 left · 46546 right'],
      ['LR — left, right', 'z → y turns LEFT · y → x turns RIGHT · BF(z) = +2', '46546 → 41207 → 43952', 'LEFT rotation at y, THEN RIGHT at z', '43952 root · 41207 left · 46546 right'],
      ['RL — right, left', 'z → y turns RIGHT · y → x turns LEFT · BF(z) = −2', '41207 → 46546 → 43952', 'RIGHT rotation at y, THEN LEFT at z', '43952 root · 41207 left · 46546 right'],
    ],
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Reading the case — the two standing traps',
    text: 'Trap one: reading the case from the arrival order instead of from the tree. The letters name the two turns of the taller path below the tipping node after the graft — 46546 then 41207 then 43952 is an LR case not because 43952 arrived third, but because from the tipping node 46546 the taller path turns left to 41207 and then right to 43952. Trap two: turning the node first on a zigzag. The double cases turn the child first, by design — the child’s turn straightens the zigzag; turning the node first merely relocates the violation to the new root. The register’s own drill: find the tipping node, walk the two steps, spell the two letters, then turn inside-out — child, then node.',
  },

  {
    kind: 'algorithm',
    title: 'AVL-INSERT — the graft, the law re-read, the four-way dispatch',
    lines: [
      { code: 'AVL-INSERT(node, key)', note: 'the BST insert of lesson 5.3 plus the balance law' },
      { code: '  if node = null: grow a leaf carrying key', note: 'the graft — the same null-link landing as 5.3' },
      { code: '  else if key < node.key: AVL-INSERT(node.left, key)', note: 'the walk left' },
      { code: '  else if key > node.key: AVL-INSERT(node.right, key)', note: 'the walk right' },
      { code: '  node.height ← 1 + max(height(node.left), height(node.right))', note: 'the height re-read on the way back up — one integer per node on the path' },
      { code: '  bf ← height(node.left) − height(node.right)', note: 'the law re-checked locally' },
      { code: '  if bf = −2 and key > node.right.key: LEFT-ROTATE(node)', note: 'RR — the straight right case, one turn' },
      { code: '  if bf = −2 and key < node.right.key: RIGHT-ROTATE(node.right); LEFT-ROTATE(node)', note: 'RL — the child turns first' },
      { code: '  if bf = +2 and key < node.left.key: RIGHT-ROTATE(node)', note: 'LL — the straight left case' },
      { code: '  if bf = +2 and key > node.left.key: LEFT-ROTATE(node.left); RIGHT-ROTATE(node)', note: 'LR — the child turns first' },
    ],
    note: 'At most one case fires per insert, and each case is one or two constant rotations — the repair never leaves the path the graft already walked (D06).',
  },

  {
    kind: 'para',
    text: 'An honesty is owed before the law itself: the AVL discipline is a fence, not a treadmill — most grafts rotate nothing at all. Stand the witness tree as the rotation left it: 43952 at the root, 41207 left, 46546 right, height 1, every BF 0. Now the cancelled booking 46000 — lesson 5.3’s own insert example, which landed as 45905’s right child in the median-first tree — arrives at this tree instead. It walks 43952 (too small — turn right), then 46546 (too large — turn left), and grafts at the null left link of 46546. The balance factors re-read: BF(46546) = 0 − (−1) = +1, BF(43952) = 0 − 1 = −1 — both inside the band, and no rotation fires. The tree’s height rises to 2 and the law never noticed: a rotation is spent only when a height difference of two actually appears, and on real arrival patterns most grafts cost nothing but the walk.',
  },

  { kind: 'heading', text: 'The AVL law — the height bound' },

  {
    kind: 'para',
    text: 'Recite the law whole, because its parts have all been met separately: a binary search tree (lesson 5.3’s structure), the balance band at every node (this lesson’s census), and the rotation repairs (the four cases). An AVL tree is a binary search tree in which |BF| ≤ 1 holds at every node after every operation. What does that local band buy globally? The height stays within 1.44 · log₂(n + 2) — the AVL bound (D04). The constant is not arbitrary: the sparsest trees the band permits grow at the Fibonacci rate, and the logarithm of that rate lands at 1.44 — but the proof is deliberately not this lesson’s work; the register needs the bound’s use, not its derivation.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The AVL height bound',
    text: 'An AVL tree holding n keys has height at most 1.44 · log₂(n + 2). The proof — a counting of the sparsest legal shapes, which grow at the Fibonacci rate — is not needed here; the use is. At the register’s fifteen keys the bound reads 1.44 · log₂ 16 ≈ 5.75, so no AVL build of the roster can exceed height 5 — against the spine’s 14. That is the promise: the arrival order has lost its power over the shape. Sorted, shuffled or adversarial, the keys cannot build an AVL tree whose height leaves the logarithmic band.',
  },

  {
    kind: 'equation',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The AVL bound: a tree that keeps |BF| ≤ 1 at every node keeps its height within 1.44 · log₂(n + 2) — at the roster’s fifteen keys the reading is 1.44 · log₂ 16 ≈ 5.75.',
  },

  {
    kind: 'formula',
    name: 'The balance factor',
    latex: '\\mathrm{BF}(v) \\;=\\; h(\\mathrm{left}(v)) - h(\\mathrm{right}(v)) \\;\\in\\; \\{-1,\\; 0,\\; +1\\}',
    note: 'The AVL’s local law: at every node v, the left subtree’s height minus the right’s stays in the band — the empty subtree reads −1, a leaf reads 0.',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The global guarantee the local band buys: an AVL tree on n keys keeps its height within 1.44 · log₂(n + 2), whatever the arrival order.',
  },

  {
    kind: 'derivation',
    title: 'The price of one AVL insert',
    statement: 'What does one booking cost the AVL register, worst case?',
    steps: [
      { label: 'The walk', formula: 'O(h)', explanation: 'the graft rides the BST search discipline of lesson 5.3 — one root-to-null path, a verdict at every hop.' },
      { label: 'The re-reads', formula: 'h + 1 nodes', explanation: 'climbing back up the path, each node re-reads its children’s heights and its own BF — a couple of integer writes per node, at most h + 1 of them, since a path at height h visits at most h + 1 nodes.' },
      { label: 'The repair', formula: 'O(1)', explanation: 'if some node’s band breaks, one case fires: one rotation or two, each a three-pointer census — two links re-directed, one head change (D02, D06).' },
      { label: 'The ceiling', formula: 'h \\le 1.44 \\cdot \\log_2(n + 2)', explanation: 'the AVL bound caps the walk’s length: the height is logarithmic in the keys held, whatever the arrival order (D04).' },
    ],
    result: 'One AVL insert costs $O(\\log n)$ — the BST’s walk plus a constant-time repair, with the law’s ceiling guaranteeing the walk’s length. The spine’s $O(n)$ search can no longer happen: the law forbids the shape that permits it.',
  },

  {
    kind: 'para',
    text: 'So much for the arithmetic of one insert. The honest test is the one lesson 5.3 failed: the sorted fifteen, fed to the AVL register key by key, with no care taken and no roster known in advance. That build is the next section’s witness — the engine’s own AVL build, run on the exact arrival order that built the height-14 spine — and its delivered height is the number the whole lesson has been earning.',
  },
]
