import type { Block } from '../../../src/data/library/types'

/* Seat 5.3 — “BST: Search Organised as Structure”. Part C: the LAST third —
   the insert discipline witnessed (C06: the re-registered booking 46000 walks
   Illustration 4’s own path and grafts at 45905’s null right link; the census
   forces the height from 3 to 4 because 1 + 2 + 4 + 8 = 15 < 16), the
   inorder law carried as the definition itself (C03: both witnesses’ walks
   arriving at the identical sorted fifteen), the delete census (C07: detach,
   splice, the successor swap — the right subtree’s leftmost), the delete
   witness (C08: Harsh 45264 cancels; the hunt finds Indrayani 45905; the day
   ends at fifteen bookings, height 3), the GATE S4 lens (C10), the close
   toward 5.4 — plus the quiz (pinned key [1, 2, 0, 2, 3]) and the exercises
   (7 questions across L1/L2/L3) with the two SOLUTION builders:
   ds53InorderLawSvg() (both trees’ inorder walks arriving at the identical
   sorted roster) and ds53DeleteCasesSvg() (the three delete cases drawn). */

/* ------------------------------------------------------------------ */
/* THE INORDER LAW PLATE (solution figure) — both witnesses, one walk. */
/* LEFT: the degenerate spine, ranks 1…15 down the chain, every left     */
/* link null, so the inorder walk simply descends. RIGHT: the median-   */
/* first tree, the walk threading left subtree, node, right subtree.    */
/* Every node on both trees carries its inorder rank badge 1–15, and   */
/* both walks arrive at the shared strip below — the identical sorted   */
/* roster of fifteen keys. The footer states the definition itself: a   */
/* binary tree is a BST if and only if its inorder walk ascends.        */
/* ------------------------------------------------------------------ */
function ds53InorderLawSvg(): string {
  const W = 1000
  const H = 704

  /* left panel — the degenerate spine, ranks 1…15, inorder = the chain */
  const labels = ['41207', '41538', '…', '42640', '…', '43952', '…', '45264', '45905', '46546', '47187', '47828', '…', '49110', '…']
  const nx = 74
  const nw = 82
  const nh = 22
  const ny = (i: number) => 122 + i * 30

  let spine = ''
  for (let i = 0; i < 15; i++) {
    const y = ny(i)
    if (i < 14) {
      spine +=
        '<path d="M ' + (nx + nw) + ' ' + (y + nh / 2) +
        ' L ' + (nx + nw + 16) + ' ' + (y + nh / 2) +
        ' L ' + (nx + nw + 16) + ' ' + (ny(i + 1) + nh / 2) +
        ' L ' + (nx + nw) + ' ' + (ny(i + 1) + nh / 2) +
        '" fill="none" stroke="#94a3b8" stroke-width="1.2"/>'
    }
    const pinned = labels[i] !== '…'
    if (pinned) {
      spine +=
        '<rect x="' + nx + '" y="' + y + '" width="' + nw + '" height="' + nh + '" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>' +
        '<text x="' + (nx + nw / 2) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + labels[i] + '</text>'
    } else {
      spine +=
        '<rect x="' + nx + '" y="' + y + '" width="' + nw + '" height="' + nh + '" rx="5" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>' +
        '<text x="' + (nx + nw / 2) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'
    }
    spine +=
      '<circle cx="58" cy="' + (y + 11) + '" r="10" fill="#2563eb"/>' +
      '<text x="58" y="' + (y + 15) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + (i + 1) + '</text>'
  }

  /* right panel — the median-first tree with inorder rank badges */
  const tw = 50
  const th = 22
  const tNode = (cx: number, cy: number, label: string): string =>
    '<rect x="' + (cx - tw / 2) + '" y="' + (cy - th / 2) + '" width="' + tw + '" height="' + th + '" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + label + '</text>'
  const tPh = (cx: number, cy: number, rank: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>' +
    tBadge(cx, cy, rank)
  const tBadge = (cx: number, cy: number, rank: number): string =>
    '<circle cx="' + (cx - tw / 2) + '" cy="' + (cy - th / 2) + '" r="10" fill="#2563eb"/>' +
    '<text x="' + (cx - tw / 2) + '" y="' + (cy - th / 2 + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + rank + '</text>'
  const tEdge = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#94a3b8" stroke-width="1.2"/>'

  let tree =
    tEdge(749, 143, 633, 181) + tEdge(749, 143, 865, 181) +
    tEdge(633, 203, 575, 241) + tEdge(633, 203, 691, 241) +
    tEdge(865, 203, 807, 241) + tEdge(865, 203, 923, 241) +
    tEdge(575, 263, 546, 301) + tEdge(575, 263, 604, 301) +
    tEdge(691, 263, 662, 301) + tEdge(691, 263, 720, 301) +
    tEdge(807, 263, 778, 301) + tEdge(807, 263, 836, 301) +
    tEdge(923, 263, 894, 301) + tEdge(923, 263, 952, 301) +
    tNode(749, 132, '45264') + tBadge(749, 132, 8) +
    tNode(633, 192, '42640') + tBadge(633, 192, 4) +
    tNode(865, 192, '47828') + tBadge(865, 192, 12) +
    tNode(575, 252, '41538') + tBadge(575, 252, 2) +
    tNode(691, 252, '43952') + tBadge(691, 252, 6) +
    tNode(807, 252, '46546') + tBadge(807, 252, 10) +
    tNode(923, 252, '49110') + tBadge(923, 252, 14) +
    tNode(546, 312, '41207') + tBadge(546, 312, 1) +
    tPh(604, 312, 3) + tPh(662, 312, 5) + tPh(720, 312, 7) +
    tNode(778, 312, '45905') + tBadge(778, 312, 9) +
    tNode(836, 312, '47187') + tBadge(836, 312, 11) +
    tPh(894, 312, 13) + tPh(952, 312, 15)

  /* the shared strip — the identical sorted roster of fifteen keys */
  let strip = ''
  for (let i = 0; i < 15; i++) {
    const x = 35 + i * 63
    const pinned = labels[i] !== '…'
    if (pinned) {
      strip +=
        '<rect x="' + x + '" y="628" width="56" height="26" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>' +
        '<text x="' + (x + 28) + '" y="645.5" text-anchor="middle" font-size="12" fill="#1e293b">' + labels[i] + '</text>'
    } else {
      strip +=
        '<rect x="' + x + '" y="628" width="56" height="26" rx="5" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>' +
        '<text x="' + (x + 28) + '" y="645.5" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'
    }
    strip += '<text x="' + (x + 28) + '" y="668" text-anchor="middle" font-size="12" fill="#64748b">' + (i + 1) + '</text>'
  }

  const arrow = (x: number, y1: number, y2: number, label: string, lx: number, ly: number): string =>
    '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="#059669" stroke-width="2"/>' +
    '<path d="M ' + x + ' ' + (y2 + 4) + ' L ' + (x - 5) + ' ' + y2 + ' L ' + (x + 5) + ' ' + y2 + ' Z" fill="#059669"/>' +
    '<text x="' + lx + '" y="' + ly + '" font-size="12" font-weight="700" fill="#059669">' + label + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The inorder law witnessed: on the left, the degenerate spine of fifteen nodes with every left link null, its inorder walk descending the chain from 41207 to the roster’s largest, each node badged with its inorder rank 1 to 15; on the right, the median-first tree of height 3 with the same rank badges, its inorder walk threading left subtree, node, right subtree; arrows carry both walks down to the shared strip below — the identical sorted roster of fifteen keys, ranks 1 to 15 left to right. A binary tree is a BST if and only if its inorder walk ascends." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The inorder law — both witnesses, one printed roster</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Two shapes, two heights — one law, one output: the inorder walk of the spine and of the balanced tree print the identical sorted fifteen.</text>' +
    '<text x="40" y="84" font-size="13" font-weight="700" fill="#1e293b">THE DEGENERATE SPINE · HEIGHT 14</text>' +
    '<text x="40" y="102" font-size="12" fill="#64748b">every left link is null — the walk simply descends the chain</text>' +
    spine +
    '<text x="40" y="590" font-size="12" fill="#334155">the walk prints rank 1 down the chain to rank 15 — the roster, ascending</text>' +
    '<text x="520" y="84" font-size="13" font-weight="700" fill="#1e293b">THE MEDIAN-FIRST TREE · HEIGHT 3</text>' +
    '<text x="520" y="102" font-size="12" fill="#64748b">left subtree, node, right subtree — the walk threads the shape</text>' +
    tree +
    '<text x="520" y="352" font-size="12" fill="#334155">the walk opens at the leftmost leaf 41207 — rank 1 — and threads to the rightmost</text>' +
    arrow(115, 598, 622, 'the spine’s walk', 126, 608) +
    arrow(749, 362, 622, 'the median-first walk', 758, 470) +
    '<text x="500" y="614" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">BOTH WALKS ARRIVE HERE — THE IDENTICAL SORTED FIFTEEN</text>' +
    strip +
    '<text x="16" y="690" font-size="12" fill="#334155">A binary tree is a BST if and only if its inorder walk ascends — the definition itself, read as a walk; the shape differs, the printed roster cannot.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE DELETE CENSUS PLATE (solution figure) — the three cases drawn.   */
/* ROW 1: the leaf detaches — Kiran 47187 under 46546, one write.       */
/* ROW 2: the one-child node splices — Indrayani 45905 holding only     */
/* 46000; the child rises into her seat.                                */
/* ROW 3: the two-child root 45264 swaps in the successor 45905 — the   */
/* right subtree’s leftmost, found by the hunt right, left, left — and  */
/* her old node then splices: the hard case ends inside the easy ones.  */
/* ------------------------------------------------------------------ */
function ds53DeleteCasesSvg(): string {
  const W = 1000
  const H = 696

  const nw = 52
  const nh = 22
  const node = (cx: number, cy: number, label: string, stroke: string, fill: string, ink: string): string =>
    '<rect x="' + (cx - nw / 2) + '" y="' + (cy - nh / 2) + '" width="' + nw + '" height="' + nh + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + label + '</text>'
  const plain = (cx: number, cy: number, label: string) => node(cx, cy, label, '#64748b', '#e2e8f0', '#1e293b')
  const marked = (cx: number, cy: number, label: string) =>
    node(cx, cy, label, '#dc2626', '#e2e8f0', '#1e293b') +
    '<line x1="' + (cx - 16) + '" y1="' + (cy - 5) + '" x2="' + (cx + 16) + '" y2="' + (cy + 5) + '" stroke="#dc2626" stroke-width="1.6"/>' +
    '<line x1="' + (cx - 16) + '" y1="' + (cy + 5) + '" x2="' + (cx + 16) + '" y2="' + (cy - 5) + '" stroke="#dc2626" stroke-width="1.6"/>'
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string, wdt: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + wdt + '"/>'
  const block = (cx: number, top: number, owner: string): string =>
    '<path d="M ' + cx + ' ' + top + ' L ' + (cx - 44) + ' ' + (top + 44) + ' L ' + (cx + 44) + ' ' + (top + 44) + ' Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>' +
    '<text x="' + cx + '" y="' + (top + 40) + '" text-anchor="middle" font-size="12" fill="#1e293b">the left seven</text>' +
    '<text x="' + cx + '" y="' + (top + 60) + '" text-anchor="middle" font-size="12" fill="#64748b">all &lt; ' + owner + '</text>'
  const tag = (x: number, y: number, t: string): string =>
    '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="12" font-weight="700" fill="#94a3b8">' + t + '</text>'
  const step = (y: number): string =>
    '<line x1="588" y1="' + y + '" x2="644" y2="' + y + '" stroke="#2563eb" stroke-width="2"/>' +
    '<path d="M 652 ' + y + ' L 642 ' + (y - 5) + ' L 642 ' + (y + 5) + ' Z" fill="#2563eb"/>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The delete census, three cases drawn: case one, the leaf — Kiran’s 47187 detaches from under 46546 with one pointer write; case two, the one-child node — Indrayani’s 45905, holding only the right child 46000, splices the child up into her seat; case three, the two-child node — the root 45264 swaps in the inorder successor 45905, found by the hunt stepping right to 47828 then left, left to the leftmost, whose old node then splices. Every case ends with the inorder walking the sorted roster minus the deleted key." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The delete census — three cases, one invariant</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">the leaf detaches · the one-child node splices · the two-child node swaps in the inorder successor — the right subtree’s leftmost</text>' +

    /* row 1 — the leaf detaches */
    '<text x="16" y="88" font-size="13" font-weight="700" fill="#1e293b">CASE 1 — THE LEAF: DETACH</text>' +
    '<text x="16" y="106" font-size="12" fill="#334155">Kiran 47187 cancels — a leaf at level 3</text>' +
    '<text x="16" y="124" font-size="12" fill="#334155">the repair: 46546’s right link becomes null</text>' +
    '<text x="16" y="142" font-size="12" fill="#64748b">one pointer write — the inorder loses 47187 alone</text>' +
    tag(450, 78, 'before') + tag(810, 78, 'after') +
    edge(442, 123, 396, 152, '#94a3b8', 1.2) + edge(458, 123, 508, 152, '#94a3b8', 1.2) +
    plain(450, 112, '46546') + plain(390, 164, '45905') + marked(510, 164, '47187') +
    step(138) + '<text x="618" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">detach — one write</text>' +
    edge(802, 123, 756, 152, '#94a3b8', 1.2) + edge(818, 123, 866, 153, '#94a3b8', 1.2) +
    plain(810, 112, '46546') + plain(750, 164, '45905') +
    '<circle cx="870" cy="164" r="9" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="886" y="168" font-size="12" fill="#94a3b8">null</text>' +

    /* row 2 — the one-child node splices */
    '<text x="16" y="248" font-size="13" font-weight="700" fill="#1e293b">CASE 2 — THE ONE-CHILD NODE: SPLICE</text>' +
    '<text x="16" y="266" font-size="12" fill="#334155">Indrayani 45905 cancels — her node holds only 46000</text>' +
    '<text x="16" y="284" font-size="12" fill="#334155">the repair: the parent’s link re-aims past her at the child</text>' +
    '<text x="16" y="302" font-size="12" fill="#64748b">the child takes the seat — the inorder loses 45905 alone</text>' +
    tag(450, 238, 'before') + tag(810, 238, 'after') +
    edge(442, 283, 396, 313, '#94a3b8', 1.2) + edge(458, 283, 508, 313, '#94a3b8', 1.2) +
    '<path d="M 416 335 L 432 335 L 432 376 L 429 376" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    plain(450, 272, '46546') + plain(510, 324, '47187') + marked(390, 324, '45905') + plain(455, 376, '46000') +
    step(300) + '<text x="618" y="292" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">splice — the child rises</text>' +
    edge(802, 283, 756, 313, '#94a3b8', 1.2) + edge(818, 283, 864, 313, '#94a3b8', 1.2) +
    plain(810, 272, '46546') + plain(750, 324, '46000') + plain(870, 324, '47187') +

    /* row 3 — the two-child node swaps in the successor */
    '<text x="16" y="438" font-size="13" font-weight="700" fill="#1e293b">CASE 3 — THE TWO-CHILD NODE: SWAP IN THE SUCCESSOR</text>' +
    '<text x="16" y="456" font-size="12" fill="#334155">Harsh 45264 cancels — the root, both subtrees present</text>' +
    '<text x="16" y="474" font-size="12" fill="#334155">the hunt: right to 47828, then leftmost — 45905</text>' +
    '<text x="16" y="492" font-size="12" fill="#64748b">her record takes the seat; her old node splices — case 2</text>' +
    tag(450, 428, 'before') + tag(810, 428, 'after') +
    edge(388, 479, 306, 510, '#94a3b8', 1.2) + edge(414, 479, 520, 516, '#d97706', 1.8) +
    edge(522, 539, 481, 568, '#d97706', 1.8) + edge(467, 591, 436, 612, '#d97706', 1.8) +
    edge(483, 591, 519, 612, '#94a3b8', 1.2) +
    block(300, 512, '45264') +
    marked(400, 468, '45264') +
    plain(530, 528, '47828') + plain(475, 580, '46546') + plain(525, 624, '47187') +
    node(430, 624, '45905', '#d97706', '#e2e8f0', '#1e293b') +
    '<circle cx="404" cy="613" r="10" fill="#d97706"/>' +
    '<text x="404" y="617" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">S</text>' +
    '<text x="458" y="488" font-size="12" font-weight="700" fill="#d97706">right</text>' +
    '<text x="514" y="550" font-size="12" font-weight="700" fill="#d97706">left</text>' +
    '<text x="446" y="606" font-size="12" font-weight="700" fill="#d97706">left</text>' +
    '<text x="420" y="656" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">her left link is null — the leftmost</text>' +
    step(480) + '<text x="618" y="472" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">swap, then splice</text>' +
    edge(798, 479, 716, 510, '#94a3b8', 1.2) + edge(822, 479, 912, 516, '#94a3b8', 1.2) +
    edge(908, 539, 879, 568, '#94a3b8', 1.2) + edge(863, 591, 836, 612, '#94a3b8', 1.2) + edge(887, 591, 919, 612, '#94a3b8', 1.2) +
    block(710, 512, '45905') +
    node(810, 468, '45905', '#059669', '#059669', '#ffffff') +
    plain(920, 528, '47828') + plain(875, 580, '46546') + plain(830, 624, '46000') + plain(925, 624, '47187') +
    '<text x="830" y="656" text-anchor="middle" font-size="12" fill="#64748b">46000 spliced up into her old seat</text>' +

    '<text x="16" y="684" font-size="12" fill="#334155">Every hard case ends inside the easy ones: the successor has no left child, so the swap always lands in a splice or a detach — never deeper.</text>' +
    '</svg>'
  )
}

export const blocks53c: Block[] = [
  { kind: 'heading', text: 'The insert discipline — the re-registered booking walks its own search' },

  {
    kind: 'para',
    text: 'The ledger’s morning note reads: the cancelled booking 46000 is re-registered — the passenger is back, and the desk’s tree has never heard of her. The insert discipline, promised a section ago, is one sentence long: a new key walks the tree exactly as a search for that same key would — the same probes, the same verdicts, the same lefts and rights — and where the search ended at a null link and reported a gap, the insert writes one pointer and grafts the fresh node there. The insert is a failed search plus one link write. No key shifts, no node is re-seated, nothing moves: the arrival that rippled sixty-seven berths down chapter 2’s coach costs the pointer tree one walk and one write.',
  },

  {
    kind: 'table',
    caption: 'The re-registered booking 46000 walks its own search on the median-first tree — four probes, then the graft at the very link Illustration 4 named. The walk is the absent walk replayed, because it is the same question: where does 46000 belong?',
    head: ['Probe', 'Node', 'Comparison', 'Verdict — what is discarded', 'Next step'],
    rows: [
      ['1', '45264', '46000 > 45264', 'too small — the left subtree’s seven bookings are out', 'go right'],
      ['2', '47828', '46000 < 47828', 'too large — 47828’s right subtree (three bookings) is out', 'go left'],
      ['3', '46546', '46000 < 46546', 'too large — 47187’s booking is out', 'go left'],
      ['4', '45905', '46000 > 45905', 'too small — go right, and the right link is null', 'the walk ends at the graft point'],
      ['—', 'the graft', 'one pointer written into 45905’s null right link', 'the sixteenth booking takes her seat', 'done'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'The insert — a failed search plus one write',
    lines: [
      { code: 'INSERT(T, k)', note: 'add booking k to the desk’s tree' },
      { code: '  parent ← NIL', note: 'the walker never loses sight of the node above' },
      { code: '  node ← T.root', note: 'every walk starts at the root' },
      { code: '  while node ≠ NIL', note: 'the walk — a search for k that cannot stop early' },
      { code: '    parent ← node', note: 'remember the last real node seen' },
      { code: '    if k < node.key then node ← node.left', note: 'too large — descend left' },
      { code: '    else node ← node.right', note: 'too small — descend right' },
      { code: '  fresh ← a new leaf node holding k', note: 'both links null — a leaf by construction' },
      { code: '  if parent = NIL then T.root ← fresh', note: 'the empty tree: the insert roots it, at zero probes' },
      { code: '  else if k < parent.key then parent.left ← fresh', note: 'the graft — one pointer write' },
      { code: '  else parent.right ← fresh', note: 'the graft — one pointer write' },
    ],
    note: 'The walk is the search’s walk verbatim, so the insert costs O(h) — the height it descends — plus one write; the tree’s shape is inherited, never repaired.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The re-registered booking grafts',
    steps: [
      'Take the tree as the median-first build left it — fifteen bookings, height 3, every leaf at level 3 — and the ledger’s note that the cancelled booking 46000 is re-registered.',
      'So, the walk: probe 1 at the root 45264 — 46000 is larger, the verdict too small, go right; probe 2 at 47828 — too large, go left; probe 3 at 46546 — too large, go left; probe 4 at Indrayani’s 45905 — too small, go right. Four probes, and the walk stands at the null link it has walked itself to.',
      'Now, the graft: one pointer written into 45905’s null right link, and 46000 stands at level 4 — the tree’s sixteenth booking, a leaf by construction, both links null.',
      'Check the census after: sixteen bookings, and the height has risen from 3 to 4 — necessarily, because levels 0 through 3 hold 1 + 2 + 4 + 8 = 15 seats, one short of sixteen. The floor itself moved, and the graft lands exactly on the new floor, ⌈log₂ 17⌉ − 1 = 4, with the root-to-46000 path the tree’s only level-4 path.',
      'Hence the insert’s whole bill: four probes, one write, O(h) — and no other booking moved, against the sixty-seven-berth ripple the same arrival cost the sorted array.',
    ],
    answer: '46000 grafts as 45905’s right child at level 4 after a four-probe walk — sixteen bookings, height 4, the census’s own floor for sixteen keys; the insert is the failed search plus one pointer write.',
  },

  {
    kind: 'para',
    text: 'The same insert prices differently on the two witnesses, and the difference is this lesson’s whole arithmetic. On the balanced tree the re-registration cost four probes. On the spine it would cost ten: the walk reads the roster in rank order — 41207, 41538, the third, 42640, the fifth, 43952, the seventh, 45264, 45905 — hearing too small nine times, and at the tenth probe, 46546, the first too large of its life turns it left, where the sorted build has never once turned, and it grafts as 46546’s left child — the first left link the spine ever grew. Same key, same discipline, two trees: the verb pays the height, and the height belongs to the arrival order.',
  },

  {
    kind: 'formula',
    name: 'The verbs’ price',
    latex: '\\text{search} = \\text{insert} = \\text{delete} = O(h)',
    note: 'Every desk verb is a root-to-answer walk: the search descends to its verdict, the insert descends to its null link, the delete descends to its node and then hunts the successor. On the median-first fifteen, h = 3 and the worst walk pays four probes; on the spine, h = 14, Kiran’s search pays eleven, and the roster’s last number would pay all fifteen — O(n), the list’s bill.',
  },

  { kind: 'heading', text: 'The definition itself — both walks print one roster' },

  {
    kind: 'para',
    text: 'Did the graft keep the treaty? The order law must still hold at every node, and checking it node by node would be tedious — but the inorder law turns the check into a reading. Walk the tree inorder — left subtree, node, right subtree, recursively — and the walk performs the sort: every key printed before a node comes from that node’s left subtree and is smaller; every key printed after comes from the right subtree and is larger. So the desk’s sixteenth booking must appear in the printed walk exactly where it belongs in the roster’s order — between 45905 and 46546 — or the tree was never lawful to begin with.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The inorder of both witnesses — one roster',
    steps: [
      'Take the median-first tree as the graft left it — sixteen bookings — and walk it inorder: descend left as far as the tree allows, print on the way back up, then walk right.',
      'So, the left subtree prints first: 41207 · 41538 · the third · 42640 · the fifth · 43952 · the seventh — seven keys ascending, the roster’s smaller half; then the root 45264 prints eighth, the roster’s median, exactly where the median-first build seated him.',
      'Now, the right subtree: 45905 · 46000 · 46546 · 47187 · 47828 · the thirteenth · 49110 · the fifteenth — eight keys ascending, and the re-registered 46000 slots precisely between Indrayani’s 45905 and 46546, in the very gap Illustration 4 named.',
      'Check the spine’s walk: every left link in the spine is null, so the recursion’s left call returns at once at every node — the walk simply descends the chain, printing 41207 first and the roster’s largest last, the roster in rank order.',
      'Hence both witnesses print the identical sorted roster — the spine as built and the balanced tree as built, fifteen keys apiece, the same sequence character for character — and the grafted tree prints the same sequence with one key added in its sorted place. The law is kept, and the keeping was free.',
    ],
    answer: 'Both trees’ inorder walks return the identical sorted fifteen — the spine descending its chain, the balanced tree threading its shape; after the graft, the same walk prints the sorted sixteen, with 46000 in her slot between 45905 and 46546.',
  },

  {
    kind: 'figure',
    caption: 'The inorder law witnessed: on the left, the degenerate spine — every left link null, the walk simply descending the chain; on the right, the median-first tree — the walk threading left subtree, node, right subtree, each node badged with its rank in the printed sequence. Both walks arrive at the identical sorted roster of fifteen keys, drawn as the shared strip below. A binary tree is a BST if and only if its inorder walk ascends — the definition itself, read as a walk.',
    svg: ds53InorderLawSvg(),
  },

  {
    kind: 'para',
    text: 'This is why the register treats the inorder law as the definition itself. The order law at every node and the ascending inorder are not two facts but one fact read two ways, so “is this tree a BST?” and “does its inorder ascend?” are the same question — and the second is the one a hand can check in a single pass. Both witnesses of this lesson pass it: the spine, shameful in height, is fully lawful in order; the balanced tree passes with the same printed sequence. And the delete, which must remove a key without breaking the treaty, will be judged by this same reading — the inorder after a delete must be the sorted roster with exactly the deleted key struck out, and nothing else changed.',
  },

  { kind: 'heading', text: 'The delete census — three cases, one invariant' },

  {
    kind: 'para',
    text: 'The desk’s third verb is the hard one, because an insert only ever adds a leaf, while a delete can be asked to remove any node whatever — a leaf, a branch, the root itself. The hole must close without breaking the treaty, and the treaty’s reading is fixed in advance: the inorder walk after the delete must be the sorted roster minus the deleted key, every other booking in its place. What the repair looks like depends on the deleted node’s shape, and the census of shapes is short — a node has a left link and a right link, and each is either a child or null: three cases, counted by the children present.',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The leaf — no children. Detach: the parent’s link becomes null, one pointer write. The inorder loses the key and nothing else; the law holds trivially, since the node ruled nothing below it.',
      'The one-child node — a child on one side, null on the other. Splice: the parent’s link re-aims past the deleted node at the child, and the child takes the node’s seat; a walk through the tree never notices the exchange. One link re-aimed, and the inorder again loses exactly the one key.',
      'The two-child node — children on both sides. Neither child can simply be promoted — each already rules its own subtree — so the node swaps in its inorder successor: the right subtree’s leftmost key, the one key larger than everything on the left and smaller than everything else on the right. The successor takes the seat; the successor’s own node — which by construction has no left child — is then deleted there, at worst a one-child splice.',
    ],
  },

  {
    kind: 'terms',
    items: [
      { term: 'detach (the leaf case)', def: 'The one-write delete of a leaf: the parent’s link becomes null, and the inorder loses the key alone.' },
      { term: 'splice (the one-child case)', def: 'The delete of a node holding exactly one child: the parent’s link re-aims at the child, and the child rises into the node’s seat.' },
      { term: 'the successor hunt', def: 'The two-child delete’s second walk: step into the right subtree, then follow left links until one is null — the leftmost node, the inorder successor.' },
    ],
  },

  {
    kind: 'figure',
    caption: 'The delete census drawn: case 1 — the leaf 47187 detaching under 46546, one pointer write; case 2 — the one-child node 45905 splicing her child 46000 up into her seat; case 3 — the two-child root 45264 swapping in the successor 45905, found by the hunt right, then left, left — whose own node then splices, the hard case ending inside the easy ones.',
    svg: ds53DeleteCasesSvg(),
  },

  {
    kind: 'table',
    caption: 'The three cases of the delete census — the node’s shape decides the repair, and every repair ends with the inorder walking the sorted roster minus the deleted key.',
    head: ['Case', 'The node’s shape', 'The repair', 'The writes', 'The roster’s witness'],
    rows: [
      ['1 — the leaf', 'both links null', 'detach — the parent’s link becomes null', 'one pointer write', 'Kiran 47187 at level 3: cancel him, and 46546’s right link goes null'],
      ['2 — the one-child node', 'exactly one child', 'splice — the child takes the node’s seat', 'one link re-aimed', 'Indrayani 45905, holding only 46000 after the re-registration: cancel her, and 46000 rises'],
      ['3 — the two-child node', 'children on both sides', 'swap in the inorder successor, then delete it there', 'one record swap plus a case-1-or-2 delete', 'Harsh 45264 at the root: the successor 45905 takes the seat'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'The delete — search, then the case census',
    lines: [
      { code: 'DELETE(T, k)', note: 'cancel the booking k' },
      { code: '  node ← SEARCH(T, k)', note: 'the delete begins where the search ends' },
      { code: '  if node = NIL then return', note: 'the gap verdict — nothing to cancel' },
      { code: '  if node.left = NIL then SPLICE(node, node.right)', note: 'case 1 or 2 — the right side is the survivor' },
      { code: '  else if node.right = NIL then SPLICE(node, node.left)', note: 'case 1 or 2 — the left side is the survivor' },
      { code: '  else', note: 'case 3 — two children: the successor swap' },
      { code: '    s ← node.right', note: 'the hunt opens one step into the right subtree' },
      { code: '    while s.left ≠ NIL do s ← s.left', note: 'leftmost — the inorder successor' },
      { code: '    node.key ← s.key', note: 'the swap: the successor’s record takes the seat' },
      { code: '    SPLICE(s, s.right)', note: 'the successor has no left child — at worst a splice' },
      { code: 'SPLICE(x, child)', note: 'the child rises into x’s seat' },
      { code: '  if x = T.root then T.root ← child', note: 'the head itself re-aims' },
      { code: '  else if x is a left child then x.parent.left ← child', note: 'the parent’s left link re-aims' },
      { code: '  else x.parent.right ← child', note: 'the parent’s right link re-aims' },
    ],
    note: 'The search costs O(h), the hunt O(h), the splice O(1) — the whole delete is priced by the height, like every verb; and because the successor is leftmost by construction, case 3 always ends inside case 1 or case 2 and never recurses further.',
  },

  {
    kind: 'para',
    text: 'Why the successor, and why from the right subtree? Because the seat has two constituencies and only one key satisfies both. The stand-in must be larger than every key of the left subtree — so it must come from the right side — and smaller than every other key of the right subtree — so it must be the right side’s leftmost. The inorder successor is the unique key meeting both demands at once. The mirror image works equally: the left subtree’s rightmost, the inorder predecessor, and the register accepts either — an examination answer naming the predecessor with a correct hunt is as right as this book’s pinned successor.',
  },

  { kind: 'heading', text: 'The delete witness — the root cancels' },

  {
    kind: 'para',
    text: 'The ledger’s afternoon note: Harsh’s booking 45264 cancels — and Harsh’s node is the root of the desk’s tree, both subtrees present, the hard case in its hardest seat. The delete begins where the search ends, and the search ends at once: one probe, and the walk is standing on the target. The census reads two children, so the successor hunt opens — the delete’s second walk, named hop by hop in the table below, with the verdict at each hop.',
  },

  {
    kind: 'table',
    caption: 'The delete of the root 45264 on the desk’s tree after the re-registration — the search finds at one probe, the hunt walks three hops to the leftmost of the right subtree, and the repair is one swap plus one splice.',
    head: ['Walk', 'Hop', 'Node', 'What the hunt asks', 'The verdict'],
    rows: [
      ['the search', 'probe 1', '45264', 'is this Harsh’s node?', 'found at the root — two children: case 3'],
      ['the hunt', 'hop 1', '47828', 'where does the successor hide?', 'in the right subtree — step right; 47828 has a left child'],
      ['the hunt', 'hop 2', '46546', 'any left child?', 'yes — 46546’s left is 45905: keep descending'],
      ['the hunt', 'hop 3', '45905', 'any left child?', 'no — her left link is null: the leftmost, the successor found'],
      ['the repair', '—', 'the swap and the splice', 'who takes the root seat?', '45905 — the successor’s record; her old node splices 46000 up'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 7. The root cancels — the successor takes the seat',
    steps: [
      'Take the desk’s tree after the re-registration — sixteen bookings, 45264 at the root — and the cancellation: Harsh’s node holds the left subtree’s seven bookings below its left link and the right subtree’s eight below its right, so the census opens case 3.',
      'So, the hunt: right from the root to 47828 — hop 1, because the successor must come from the right side; left to 46546 — hop 2, his left link is occupied; left again to 45905 — hop 3, and her left link is null: Indrayani’s node is the right subtree’s leftmost, the inorder successor.',
      'Now, the swap: 45905’s record takes the root seat — lawful by construction, since she is larger than every key of the left subtree and smaller than every other key of the right.',
      'Check her old node: it holds exactly one child, 46000 on the right — case 2 — so the splice lifts the child: 46546’s left link re-aims from 45905 to 46000, and the delete ends inside the easy cases, exactly as the census promised.',
      'Hence the after-tree: fifteen bookings, Indrayani’s 45905 at the root over 42640’s seven and 47828’s eight; the level census full again — 1 + 2 + 4 + 8 = 15, every leaf at level 3 — and the height settled back to 3. The desk’s day ends where its arithmetic began.',
    ],
    answer: 'The hunt walks 47828, then 46546, then 45905 — the leftmost; she takes the root seat, and her old node splices 46000 up: fifteen bookings at height 3, the inorder reading the sorted roster with 45264 struck out.',
  },

  {
    kind: 'para',
    text: 'The invariant reading settles the day. Walk the after-tree inorder: the left subtree prints its seven as before; the new root 45905 prints eighth — she is, after the swap, the median of what remains; and the right subtree prints 46000 · 46546 · 47187 · 47828 · the thirteenth · 49110 · the fifteenth, ascending. The whole reads the sorted roster with Harsh’s number struck out — one key removed, every other booking in its place, and the re-registered 46000 still between the root and 46546, still ascending. The delete cost one probe, three hunt hops, one swap and one splice — and the treaty never noticed the day happened.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing families',
    text: 'This lesson’s register families are three. The traces: given a drawn BST and a key, produce the search, insert or delete walk hop by hop with the verdict at each hop — Kiran’s four probes, 46000’s four, the hunt’s three — or read a finished walk back into the tree that produced it. The cases: name the delete case from the node’s shape, give the repair, and know that the two-child case always ends inside the other two. The degenerate honesty: sorted arrival builds the spine of height n − 1, and every verb pays O(n) — the register’s own trap asks hopefully whether the BST’s worst case is logarithmic; it is not, and the fifteen-key spine standing at 14 against the floor of 3 is the witness to cite. The inorder test — walk the tree and read for the first descent — completes the set.',
  },

  {
    kind: 'para',
    text: 'And so the desk’s day closes with the confession this lesson was always building toward. The tree that served it so well — four probes for Kiran, one walk and one write for the re-registration, a lawful delete for the cancellation — stands at height 3 because the build was median-first, and the median-first ritual is a luxury the desk will not always have: it needed the whole roster printed sorted before the first graft, and the sixteenth booking walked in unannounced. The BST keeps whatever shape the arrival order builds — lawful at every node, priced by whatever height results, spine or perfection. What the desk needs is a tree that repairs its own balance at every operation, and that is lesson 5.4’s AVL: a law checked on every path after every graft, which holds the sorted fifteen at height 4 and keeps every verb inside the logarithmic band. The balance problem has been stated honestly; the next lesson solves it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s tree stands as the median-first build left it — fifteen bookings, height 3 — and the cancelled booking 46000 re-registers. Where does the insert graft, and what does the walk cost?',
        options: [
          'At 46546’s null left link, after two probes — the walk stops at its first left turn.',
          'At 45905’s null right link, after four probes — too small at 45264, too large at 47828, too large at 46546, too small at 45905 — and one pointer write seats the sixteenth booking.',
          'At the spine’s tail, after eleven probes — every walk on this desk reads the roster in rank order.',
          'At the root’s right link, after one probe — a re-registered booking grafts beside the old maximum.',
          'Nowhere yet — the six bookings larger than 46000 must shift one level down to make room first.',
        ],
        answer: 1,
        explain:
          'The insert is a failed search for its own key: the walk runs 45264 (too small, go right), 47828 (too large, go left), 46546 (too large, go left), 45905 (too small, go right), and 45905’s null right link is the graft point — four probes, one write, O(h) — option 1. Option 0 stops the walk early at the wrong node: 46546’s left link is not null, it holds 45905, and no walk may stop at an occupied link. Option 2 charges the degenerate tree’s price: eleven probes is Kiran’s walk down the spine of height 14, while the median-first tree is height 3 and no walk on it can exceed four probes. Option 3 misplaces the graft twice over: the root’s right link is occupied by 47828, and 46000 is not the roster’s largest — the maximum sits on 49110’s side. Option 4 imports chapter 2’s ripple — the sixty-seven-berth shift of the sorted array — which the pointer tree exists to abolish: nothing moves but the one written link.',
      },
      {
        q: 'Harsh’s booking 45264 — the root, with both subtrees present — cancels. Which stand-in takes the root seat, and why that one?',
        options: [
          'The left child 42640 — the left subtree’s root rises, and the right subtree re-hangs beneath it.',
          'The right child 47828 — the taller side keeps its own subtree and adopts the other.',
          'The inorder successor 45905 — the right subtree’s leftmost: larger than every key on the left, smaller than every other key on the right.',
          'The roster’s new median, recomputed over the bookings that remain — the delete re-roots the tree at the middle.',
          'Any leaf of the right subtree — a leaf is lawful in any seat.',
        ],
        answer: 2,
        explain:
          'The stand-in must satisfy both constituencies at once: larger than the whole left subtree, so it must come from the right side, and smaller than every other key of the right subtree, so it must be the right side’s leftmost — the inorder successor, 45905, the unique key that fits, and the one whose own node is at worst a one-child splice afterwards — option 2. Options 0 and 1 both promote a child that already rules its own subtree and leave the sibling subtree homeless — re-hanging a whole subtree under a promoted child is the re-shape the successor rule exists to avoid, and neither is the census’s repair. Option 3 invents a rebuild: the delete is local — one swap plus one splice — and no median is recomputed; the median-first ritual belongs to the build, never the delete. Option 4 is unlawful in general: any right-subtree leaf except the leftmost exceeds some key it would then sit above — the roster’s largest leaf would rule 47828’s whole family from the root seat.',
      },
      {
        q: 'The desk’s fifteen PNRs arrive in manifest order — sorted. What does the insert discipline build, and what does searching Kiran 47187 pay?',
        options: [
          'A right spine of fifteen nodes, height 14 — lawful at every node and priced like chapter 3’s list: Kiran’s search pays eleven probes.',
          'A right spine of height 15 — one level per arriving key.',
          'The perfect tree of height 3 — the insert discipline re-balances as it grafts.',
          'A tree of height 4 — the minimum-height law ⌈log₂ 16⌉ − 1 forces the floor on every build.',
          'An unlawful tree — sorted arrival breaks the order law at the spine’s nodes.',
        ],
        answer: 0,
        explain:
          'Sorted arrival makes every arriving key the largest so far, so every verdict is too small and every graft extends the chain’s tail: the right spine, fifteen nodes, height n − 1 = 14, and Kiran — the roster’s eleventh key — is found at the eleventh probe after walking the first ten in order — option 0. Option 1 is the off-by-one: a chain of n nodes has height n − 1, not n; fifteen keys give fourteen edges. Option 2 credits a repair the BST does not perform: the insert discipline inherits shape, never re-balances it — only a median-first arrival order or lesson 5.4’s AVL law repairs balance. Option 3 confuses the floor with a guarantee: ⌈log₂ 16⌉ − 1 = 3 is the minimum fifteen keys permit, and height 4 is what the AVL build delivers on the sorted fifteen — the naive build stands at 14. Option 4 libels the spine: every node is lawful and the inorder still prints the sorted roster — sorted arrival embarrasses the BST, it does not break it.',
      },
      {
        q: 'The register hands you a drawn binary tree and asks whether it is a BST. The working test is:',
        options: [
          'Compare every node with its two children — smaller on the left, larger on the right — and pass the tree if every edge agrees.',
          'Compare every node with the root — a BST must root at the roster’s median.',
          'Walk the tree inorder — left, node, right — and read the printed sequence: the tree is a BST if and only if the sequence never descends.',
          'Walk the tree preorder and check that every parent prints before its children.',
          'Count the levels — a BST must stand perfect, at the minimum height ⌈log₂(n + 1)⌉ − 1.',
        ],
        answer: 2,
        explain:
          'The inorder law is the definition itself: a binary tree is a BST if and only if its inorder walk ascends, so one O(n) traversal decides the question, and the first descent in the printed sequence names the outlaw — option 2. Option 0 is the edge test, which the ancestor chain defeats: 41207 re-hung as 46546’s left child passes his own edge — 41207 < 46546 — while breaking the treaty, sitting smaller than the root’s 45264 inside the root’s right subtree. Option 1 is doubly wrong: a lawful BST need not root at any roster’s median, and a root-only check says nothing about the nodes below. Option 3 tests hierarchy, not order — preorder proves parents precede children, which every binary tree’s preorder does, lawful or not. Option 4 confuses the order law with a shape law: the BST contract says nothing about height, and the spine of height 14 on fifteen keys is a fully legal BST.',
      },
      {
        q: 'After the re-registered 46000’s graft, Harsh 45264 cancels — the root, two children. Trace the delete: what does the desk end with?',
        options: [
          'An empty root seat — the tree splits into two subtrees until the next insert re-links them.',
          'A splice at the root: 47828 rises to the seat, and 42640’s family re-hangs beneath him.',
          'The successor 46546 — the right subtree’s root is its leftmost node — takes the seat.',
          'The hunt walks 47828, 46546, 45905 — the leftmost; 45905 takes the seat, and her old node splices 46000 up: fifteen bookings, height 3, the inorder the sorted roster minus 45264.',
          'A rebuild — the delete re-runs the median-first ritual on the bookings that remain.',
        ],
        answer: 3,
        explain:
          'The search finds the root in one probe; the hunt steps right to 47828, left to 46546, left to 45905, whose left link is null — the right subtree’s leftmost, the inorder successor; her record takes the root seat, and her old node, holding only 46000, splices the child up — leaving fifteen bookings, the height settled back to 3 with the level census full again, and the inorder reading the sorted roster with 45264 struck out — option 3. Option 0 leaves a hole the census never permits: the successor fills the seat at once. Option 1 misapplies the splice — that is the one-child repair, and the root has two children; re-hanging the left family under 47828 is exactly the re-shape the successor rule avoids. Option 2 names the wrong successor: 46546 has a left child, 45905, so he is not the leftmost — the hunt must continue to the null left link. Option 4 invents a rebuild: the delete is local — one swap plus one splice — and the median-first ritual is a build-time luxury the delete neither needs nor has.',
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
            q: 'The re-registered booking, walked and priced. The desk’s tree stands as the median-first build left it — fifteen bookings, height 3 — and the cancelled booking 46000 re-registers. Give the walk verdict by verdict, name the graft point, and give the after-census: bookings, height, and why the height moved.',
            solution: [
              'Take the walk from the root: probe 1 at 45264 — 46000 > 45264, too small, go right; probe 2 at 47828 — too large, go left; probe 3 at 46546 — too large, go left; probe 4 at 45905 — too small, go right.',
              'So, the walk ends at 45905’s null right link — the very gap Illustration 4’s absent walk reported — and the graft writes one pointer: 46000 becomes 45905’s right child, a leaf by construction.',
              'Now, the census after: sixteen bookings, and the height has moved from 3 to 4 — necessarily, because levels 0 through 3 hold 1 + 2 + 4 + 8 = 15 seats, one short of sixteen.',
              'Check the floor the new count permits: ⌈log₂ 17⌉ − 1 = 5 − 1 = 4, so the graft lands the tree exactly on the floor, with the root-to-46000 path its only level-4 path.',
              'Hence the insert’s bill: four probes, one write, O(h) — and no other booking moved.',
            ],
            answer:
              'The walk: 45264 too small → right, 47828 too large → left, 46546 too large → left, 45905 too small → right; the graft at 45905’s null right link — sixteen bookings at height 4, the census’s floor for sixteen keys.',
          },
          {
            q: 'The working test convicts an outlaw. Take the median-first tree, remove 41207 from 41538’s left link, and re-hang him as 46546’s left child instead. Show that the edge test passes on the new edge, and convict the tree with the inorder walk.',
            solution: [
              'Take the new edge alone: 41207 < 46546, so the parent-child comparison passes — the edge test has nothing to complain of on this edge.',
              'So, ask the ancestor question the edge test never asks: 41207 now stands in the root’s right subtree while being smaller than the root’s 45264 — the tree-wide treaty is broken, and no single edge shows it.',
              'Now, walk the tree inorder: the root’s left subtree prints its smaller half, 45264 prints eighth — and the right subtree prints 41207 · 46546 · 47187 · 47828 · …, so the sequence reads … 45264 · 41207 · 46546 …',
              'Check the first descent: it lands immediately after the root — 45264, then 41207 — and it names the outlaw: 41207, out of order in the very seat he was re-hung into.',
              'Hence the inorder test’s power: one O(n) traversal catches what per-edge checking forgives, because the law is a treaty over whole subtrees and only the walk reads it whole.',
            ],
            answer:
              'The edge 41207 < 46546 passes; the inorder reads 45264 · 41207 · 46546 — the first descent, immediately after the root, convicts the tree: 41207 sits in the right subtree smaller than the root 45264.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The three cases on the desk’s own bookings. After 46000’s graft, three cancellations are considered one at a time, each from the same tree: (a) Kiran 47187; (b) Indrayani 45905; (c) Harsh 45264. Name each node’s case, give the repair and its writes, and give the inorder after each.',
            solution: [
              'Take (a): Kiran’s node stands at level 3 with both links null — the leaf; the repair is the detach: 46546’s right link becomes null, one pointer write, and the inorder loses 47187 alone.',
              'So, (b): Indrayani’s node holds exactly one child — 46000 on the right, null on the left; the repair is the splice: 46546’s left link re-aims from 45905 to 46000, the child taking the node’s seat, one link re-aimed, and the inorder loses 45905 alone — 46000 already prints after her.',
              'Now, (c): the root holds both subtrees — the successor swap: the hunt walks right to 47828, left to 46546, left to 45905, the right subtree’s leftmost; her record takes the seat, and her old node — exactly case (b)’s shape — splices 46000 up.',
              'Check the writes: (a) one pointer, (b) one link re-aimed, (c) one record swap plus one splice — and the hard case borrows the easy ones, because the successor has no left child by construction.',
              'Hence the three inorders: (a) the sorted sixteen minus 47187; (b) the sorted sixteen minus 45905, with 46000 keeping the gap; (c) the sorted roster with 45264 struck out — every walk ascending, the treaty unbroken in all three.',
            ],
            answer:
              '(a) the leaf — detach, one write; (b) the one-child node — splice, one link re-aimed; (c) the two-child root — the successor 45905 swaps in and her node splices 46000 up; each inorder is the sorted holding minus the one key, ascending.',
            figures: [
              {
                caption:
                  'The three delete cases drawn for this solution: the leaf 47187 detaching under 46546; the one-child node 45905 splicing her child 46000 into her seat; the two-child root 45264 swapping in the successor 45905 — the right subtree’s leftmost — whose old node then splices, the hard case ending inside the easy ones.',
                svg: ds53DeleteCasesSvg(),
              },
            ],
          },
          {
            q: 'Both witnesses, one walk. Walk the inorder of the two witnesses — the degenerate spine and the median-first tree, fifteen keys apiece — and show that both print the identical sorted roster; then say why the spine’s walk needs no left turns at all.',
            solution: [
              'Take the spine first: every left link is null, so at every node the walk’s left call returns at once, the visit prints the node, and the walk continues right — the chain read top to bottom: 41207, 41538, the third, 42640, and so on to the fifteenth.',
              'So, the median-first tree: the walk opens at the leftmost leaf — 41207, rank 1 — climbs to 41538, threads the unpinned third, climbs to 42640, and so threads the whole shape, each node printed between its left subtree and its right.',
              'Now, read the two printed sequences side by side: both begin 41207 · 41538, both park 45264 in the eighth seat — the roster’s median — and both close on the roster’s largest; they are identical, character for character, all fifteen keys.',
              'Check the reason: the spine prints the keys in arrival order and the balanced tree prints them in tree order, but the order law forces both orders to be the same sorted order — the shape differs, the walk’s output cannot.',
              'Hence the definition itself: a binary tree is a BST if and only if its inorder walk ascends — and the degenerate witness keeps the law as fully as the perfect one, which is exactly why it shames the structure without breaking it.',
            ],
            answer:
              'Both walks print the identical sorted fifteen — 41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · … — the spine descending its chain without one left turn, the balanced tree threading its shape.',
            figures: [
              {
                caption:
                  'The inorder law plate for this solution: the spine’s walk descending the chain — every left link null — and the median-first tree’s walk threading the shape, both arriving at the shared sorted roster of fifteen keys below; the rank badges 1–15 mark each node’s place in the printed sequence on both trees.',
                svg: ds53InorderLawSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The honest price table, both witnesses. Price the desk’s three verbs — search, insert, delete — at their worst on the two witnesses: the median-first fifteen and the sorted-arrival spine. Give the worst-case probe counts and the O-classes, and explain in one line why the same discipline bills so differently.',
            solution: [
              'Take the median-first fifteen first: height 3 with every leaf at level 3, so every search — found or absent — visits at most four nodes: the worst search costs four probes, and the worst insert walk the same four probes plus one pointer write.',
              'So, the spine: height 14, one node per level. The worst search — the roster’s last number — walks all fifteen nodes, and Kiran’s own search pays eleven; the worst insert, the next key larger than the roster’s own, walks all fifteen probes and grafts at the tail’s right link.',
              'Now, the deletes: on the balanced tree a delete costs its search — at most four probes — plus the hunt, itself at most three hops; on the spine, deleting the tail costs the full fifteen-probe walk and repairs nothing, since the tail is a leaf — the detach.',
              'Check the classes: four probes on fifteen keys is the halving census 15 → 7 → 3 → 1 — O(log n); fifteen probes on fifteen keys is chapter 3’s linear scan — O(n).',
              'Hence the honest table: one discipline, two bills — the verbs are priced by the height, the height is priced by the arrival order, and the contract is silent on the arrival order. That silence is lesson 5.4’s whole agenda.',
            ],
            answer:
              'Balanced: worst search 4 probes, worst insert 4 probes plus one write, delete at most 4 probes plus a short hunt — O(log n); spine: worst search 15 probes, Kiran 11, worst insert 15 — O(n): the same discipline billed by two different heights.',
          },
          {
            q: 'The desk’s day, end to end. The desk opens with the median-first fifteen — height 3 — and through the day: 46000 re-registers, then Harsh 45264 cancels. Price every walk of the day, give the closing census — bookings, root, height, level fill — and say in one sentence what the day proves about the BST contract.',
            solution: [
              'Take the opening census: fifteen bookings, height 3, the level census full — 1 + 2 + 4 + 8 = 15, every leaf at level 3.',
              'So, the re-registration: 46000 walks four probes — too small at 45264, too large at 47828, too large at 46546, too small at 45905 — and grafts at her null right link, one write; the midday census: sixteen bookings, height 4, the floor the new count forces, since 15 < 16.',
              'Now, the cancellation: the search finds the root in one probe; the hunt pays three hops — right to 47828, left to 46546, left to 45905; the swap seats Indrayani at the root; the splice lifts 46000 into her old seat.',
              'Check the closing census: fifteen bookings, 45905 at the root, the level census full again, every leaf at level 3, the height settled back to 3 — the two verbs have cancelled each other’s count exactly, and the tree never left the floor the key count permits.',
              'Hence what the day proves: the BST contract prices every verb by the height and promises nothing about the height — the day went well because the build was median-first, and the contract would have said nothing at all had the day gone otherwise.',
            ],
            answer:
              'Insert: 4 probes and one write — sixteen bookings at height 4; delete: 1 probe, 3 hunt hops, one swap, one splice — fifteen bookings at height 3 under 45905, the level census full; the day proves the verbs pay the height, and the height belongs to the arrival order.',
            figures: [
              {
                caption:
                  'The delete half of the day drawn: the two-child root 45264 swapping in the successor 45905 — the right subtree’s leftmost — while her old node, holding only 46000, splices the child up; the day’s hard verb ends inside the easy cases.',
                svg: ds53DeleteCasesSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
