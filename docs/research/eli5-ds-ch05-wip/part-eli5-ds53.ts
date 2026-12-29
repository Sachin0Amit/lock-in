import type { Lesson } from '../../src/data/library/types'
/* Seat 5.3 — “BST: Search Organised as Structure”. Part A: the two-witnesses
   builder ds53TwoWitnessesSvg() (the same fifteen roster PNRs, two build
   orders: the sorted insert growing a right spine of fifteen nodes — height
   14, every node one right child, Kiran 47187 found at the eleventh probe —
   against the median-first insert’s perfect tree of height 3, the same
   search at four probes) + the FIRST third of the lesson — the order law
   named and read at three nodes (pins C09, C04 carried), the degenerate
   witness built insert by insert (C01: the spine, height 14, the eleven-probe
   walk, B08’s skew witness made concrete) and the bridge to the balanced
   build. */

/* ------------------------------------------------------------------ */
/* THE TWO WITNESSES — the same fifteen roster PNRs, two arrival orders. */
/* LEFT: the sorted build — a right spine of fifteen nodes (height 14,  */
/* every node one right child), the Kiran walk’s eleven probes badged     */
/* amber, the five unpinned roster numbers drawn as dashed placeholders. */
/* RIGHT: the median-first build — the perfect tree of height 3 (levels  */
/* 1 + 2 + 4 + 8), the Kiran path 45264 → 47828 → 46546 → 47187 in blue  */
/* with four probes badged, the found node green. The probe-census panel */
/* prices the two builds against each other (11 probes against 4).      */
/* ------------------------------------------------------------------ */
function ds53TwoWitnessesSvg(): string {
  const W = 1000
  const H = 664

  /* left panel — the degenerate right spine, ranks 1…15 */
  const labels = ['41207', '41538', '…', '42640', '…', '43952', '…', '45264', '45905', '46546', '47187', '47828', '…', '49110', '…']
  const nx = 68
  const nw = 78
  const nh = 24
  const ny = (i: number) => 122 + i * 33

  let spine = ''
  for (let i = 0; i < 15; i++) {
    const y = ny(i)
    if (i < 14) {
      spine +=
        '<path d="M ' + (nx + nw) + ' ' + (y + nh / 2) +
        ' L ' + (nx + nw + 16) + ' ' + (y + nh / 2) +
        ' L ' + (nx + nw + 16) + ' ' + (ny(i + 1) + nh / 2) +
        ' L ' + (nx + nw) + ' ' + (ny(i + 1) + nh / 2) +
        '" fill="none" stroke="#94a3b8" stroke-width="1.5"/>'
    }
    const pinned = labels[i] !== '…'
    const kiran = i === 10
    if (pinned) {
      spine +=
        '<rect x="' + nx + '" y="' + y + '" width="' + nw + '" height="' + nh + '" rx="5" fill="' + (kiran ? '#059669' : '#e2e8f0') + '" stroke="' + (kiran ? '#059669' : '#64748b') + '" stroke-width="1.2"/>' +
        '<text x="' + (nx + nw / 2) + '" y="' + (y + 16.5) + '" text-anchor="middle" font-size="12" font-weight="' + (kiran ? '700' : '400') + '" fill="' + (kiran ? '#ffffff' : '#1e293b') + '">' + labels[i] + '</text>'
    } else {
      spine +=
        '<rect x="' + nx + '" y="' + y + '" width="' + nw + '" height="' + nh + '" rx="5" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>' +
        '<text x="' + (nx + nw / 2) + '" y="' + (y + 16.5) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'
    }
  }

  let badges = ''
  for (let p = 0; p <= 10; p++) {
    badges +=
      '<circle cx="46" cy="' + (ny(p) + 12) + '" r="10.5" fill="#d97706"/>' +
      '<text x="46" y="' + (ny(p) + 16) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + (p + 1) + '</text>'
  }

  /* right panel — the median-first tree, levels 0…3 */
  const rw = 58
  const rh = 26
  const rNode = (cx: number, cy: number, label: string, hot: boolean): string =>
    '<rect x="' + (cx - rw / 2) + '" y="' + (cy - rh / 2) + '" width="' + rw + '" height="' + rh + '" rx="5" fill="' + (hot ? '#059669' : '#e2e8f0') + '" stroke="' + (hot ? '#059669' : '#64748b') + '" stroke-width="1.2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="' + (hot ? '700' : '400') + '" fill="' + (hot ? '#ffffff' : '#1e293b') + '">' + label + '</text>'
  const ph = (cx: number, cy: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string, wdt: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + wdt + '"/>'

  let tree =
    edge(730, 149, 585, 203, '#64748b', 1.2) +
    edge(730, 149, 875, 203, '#64748b', 1.2) +
    edge(585, 229, 517, 283, '#64748b', 1.2) +
    edge(585, 229, 653, 283, '#64748b', 1.2) +
    edge(875, 229, 807, 283, '#64748b', 1.2) +
    edge(875, 229, 943, 283, '#64748b', 1.2) +
    edge(517, 309, 483, 363, '#64748b', 1.2) +
    edge(517, 309, 551, 366, '#64748b', 1.2) +
    edge(653, 309, 619, 366, '#64748b', 1.2) +
    edge(653, 309, 687, 366, '#64748b', 1.2) +
    edge(807, 309, 773, 363, '#64748b', 1.2) +
    edge(807, 309, 841, 363, '#64748b', 1.2) +
    edge(943, 309, 909, 366, '#64748b', 1.2) +
    edge(943, 309, 977, 366, '#64748b', 1.2) +
    rNode(730, 136, '45264', false) +
    rNode(585, 216, '42640', false) +
    rNode(875, 216, '47828', false) +
    rNode(517, 296, '41538', false) +
    rNode(653, 296, '43952', false) +
    rNode(807, 296, '46546', false) +
    rNode(943, 296, '49110', false) +
    rNode(483, 376, '41207', false) +
    ph(551, 376) + ph(619, 376) + ph(687, 376) +
    rNode(773, 376, '45905', false) +
    rNode(841, 376, '47187', true) +
    ph(909, 376) + ph(977, 376)

  /* the Kiran path, overdrawn blue */
  let path =
    edge(730, 149, 875, 203, '#2563eb', 2.4) +
    edge(875, 229, 807, 283, '#2563eb', 2.4) +
    edge(807, 309, 841, 363, '#2563eb', 2.4)
  const kBadge = (cx: number, cy: number, n: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#2563eb"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + n + '</text>'
  path += kBadge(682, 112, 1) + kBadge(798, 218, 2) + kBadge(765, 282, 3) + kBadge(895, 350, 4)

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Two binary search trees built from the same fifteen PNR keys: on the left, inserting in sorted order grows a right spine of fifteen nodes with height fourteen, every node one right child, and Kiran’s PNR 47187 is found at the eleventh probe; on the right, inserting median-first grows a perfect tree of height three with levels holding one, two, four and eight nodes, and the same search costs four probes along the path 45264, 47828, 46546, 47187." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The two witnesses — the same fifteen PNRs, two arrival orders</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The order law is identical in both builds; only the arrival order differs — and the height differs by eleven levels.</text>' +
    '<text x="40" y="84" font-size="13" font-weight="700" fill="#1e293b">THE SORTED BUILD — THE RIGHT SPINE</text>' +
    '<text x="40" y="104" font-size="12" fill="#64748b">fifteen nodes · every node one right child · height 14</text>' +
    spine +
    badges +
    '<text x="174" y="138" font-size="12" fill="#64748b">the first insert — the root, the roster’s smallest</text>' +
    '<text x="174" y="270" font-size="12" fill="#64748b">every verdict: too small → right</text>' +
    '<text x="174" y="468" font-size="12" font-weight="700" fill="#059669">Kiran 47187 — found at probe 11</text>' +
    '<text x="40" y="630" font-size="12.5" font-weight="700" fill="#1e293b">the naive build’s honest failure — a linked list standing as a tree</text>' +
    '<text x="40" y="648" font-size="12" fill="#64748b">Kiran at the eleventh probe; the roster’s last number would cost all fifteen</text>' +
    '<text x="496" y="84" font-size="13" font-weight="700" fill="#1e293b">THE MEDIAN-FIRST BUILD — THE BALANCED TREE</text>' +
    '<text x="496" y="104" font-size="12" fill="#64748b">fifteen nodes · height 3 — the minimum for fifteen keys</text>' +
    tree +
    path +
    '<rect x="815" y="396" width="52" height="17" rx="8" fill="#059669"/>' +
    '<text x="841" y="408.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">found</text>' +
    '<text x="496" y="436" font-size="12" font-weight="700" fill="#1e293b">levels hold 1 + 2 + 4 + 8 = 15 — the perfect tree, height 3</text>' +
    '<text x="496" y="454" font-size="12" fill="#64748b">dashed circles — the roster’s five unpinned numbers, in their sorted slots</text>' +
    '<rect x="496" y="474" width="496" height="152" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="512" y="496" font-size="13" font-weight="700" fill="#1e293b">THE PROBE CENSUS — THE SAME FIFTEEN KEYS</text>' +
    '<text x="512" y="520" font-size="12" fill="#1e293b">sorted insert → the spine: height 14 · Kiran 47187 at probe 11</text>' +
    '<text x="512" y="542" font-size="12" fill="#1e293b">median-first insert → the perfect tree: height 3 · the same search at probe 4</text>' +
    '<text x="512" y="564" font-size="12" fill="#334155">the insert discipline is identical — only the arrival order differs</text>' +
    '<text x="512" y="592" font-size="12" fill="#334155">the halving arithmetic of the search works only when the shape allows it</text>' +
    '</svg>'
  )
}

export const blocks53a: Block[] = [
  { kind: 'heading', text: 'The law — the sorted manifest grown into a shape' },

  {
    kind: 'para',
    text: 'Lesson 5.2 ended with a warning. We proved it together: a binary tree has a floor and no ceiling. Fifteen nodes can stand as the perfect tree of height 3 — one root, two children, four grandchildren, eight leaves. Or they can stand as a chain of height 14, every node clinging to a single child. Both are perfectly legal binary trees. The census gave us the bounds. It could not say why anyone would build such a thing. This lesson supplies the reason. Pour one law into a binary tree, and it becomes a searching machine. The law is an old acquaintance. It is chapter 1’s binary search — the walk that read a sorted manifest probe by probe and verdict by verdict — standing upright as a structure. Lesson 5.2 asked what a binary tree is. This lesson asks what it is for. Stay close: the answer is one small law.',
  },

  {
    kind: 'para',
    text: 'The railway world gives the machine its cargo. The Amba Valley Railway’s reservation desk holds a roster of fifteen bookings. Each booking is carried by its PNR — the Passenger Name Record, the unique number the booking system stamps on every reservation it opens. Among the fifteen this lesson will walk with: Abhay 41207, Kiran 47187, Harsh 45264 and Indrayani 45905. Joining them as the walks need them: 41538, 42640, 43952, 46546, 47828 and 49110. The roster’s remaining five numbers stand in their sorted places whenever the whole fifteen must be read. The desk’s verbs are three: find a booking, add a booking, cancel a booking. Chapter 2 knew this roster as a sorted array — four probes to any PNR, but every arrival rippling the coach behind it. Chapter 3 knew it as a linked list — a two-write insert anywhere, but a search that walks node after node. The desk wants both gifts at once. Can one shape really hold both? The binary search tree is the attempt to buy them: search priced like the sorted array, insert priced like the list. And whether the price stays honest — that question is this lesson’s whole story.',
  },

  {
    kind: 'para',
    text: 'Let us define the structure precisely. The definition is one sentence, and the whole lesson grows out of it. A **binary search tree** is a binary tree obeying the **order law**. The law says: at every node, every key in the node’s left subtree is smaller than the node’s key, and every key in the node’s right subtree is larger — and the same law holds recursively inside both subtrees. Put the weight on the word subtree. The law does not merely compare a node with its two children. It compares the node with everything below it, on each side. That single sentence is the entire structure — no arrays, no offsets, no address arithmetic. And it is the second time in this book that a structure’s power has been a rule rather than a layout. The stack bought its speed by promising to touch one end only. The BST buys its speed by promising to keep one order everywhere.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'binary search tree (BST)', def: 'A binary tree where, at every node, every key in the left subtree is smaller than the node’s key and every key in the right subtree is larger — the law holding recursively at every level below.' },
      { term: 'the order law', def: 'left < node < right, understood over whole subtrees and applied recursively — the one rule that turns a plain binary tree into a searching machine.' },
      { term: 'PNR', def: 'Passenger Name Record — the unique number the booking system stamps on every reservation it opens; the roster’s fifteen PNRs are this lesson’s keys.' },
      { term: 'probe (hop)', def: 'One comparison on a search walk: the sought key measured against one node’s key, beginning at the root.' },
      { term: 'verdict', def: 'The probe’s three-part answer: too small (the sought key is larger — step right), too large (the sought key is smaller — step left), or found.' },
      { term: 'right spine', def: 'The degenerate shape a sorted build produces: a chain in which every node is its parent’s right child — the linked list wearing a tree’s clothes.' },
      { term: 'degenerate tree', def: 'A BST of height n − 1 on n keys — lawful at every node, but priced like a list: every search walks it end to end.' },
      { term: 'graft', def: 'The insert’s single write: a fresh node attached at the null link where its own search walk ended.' },
      { term: 'inorder successor', def: 'The node that follows a given node in the inorder walk — in a BST, the right subtree’s leftmost node; the stand-in a two-child delete promotes.' },
      { term: 'null link (NIL)', def: 'A child pointer that points at nothing — where every failed search ends, and therefore exactly where every insert grafts.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The BST contract — order as shape',
    text: 'A binary tree is said to be a binary search tree if, at every node, the whole left subtree falls below the node’s key, the whole right subtree rises above it, and the same law holds inside both, all the way down. That is all the contract says. In five-year-old words: everything smaller sits on the left, everything bigger sits on the right, and the same rule is kept in every little tree below. Now notice what the contract does not say. It says not one word about height, balance or shape — and this silence is the lesson’s whole plot. The same fifteen keys can keep the law as a perfect tree of height 3 or as a spine of height 14, and every verb the desk performs will pay the difference. The stack disciplined its operations to one address; the BST disciplines its data to one order. Both structures teach the same lesson from opposite ends: choose the promise carefully, because the machinery will keep exactly that promise and nothing more.',
  },

  {
    kind: 'para',
    text: 'Because the law is recursive, it must be checked along whole ancestor chains, not single edges. In the balanced tree this lesson builds, Indrayani’s 45905 is 46546’s left child. The law binds her from three directions at once. 45905 < 46546, because she is his left child. 45905 > 45264, because she stands in the root’s right subtree. And 45905 < 47828, because she hangs below 47828’s left link. Can a small edge test do this job alone? No — and it is worth seeing the failure plainly. Hang Abhay’s 41207 as the left child of 46546. Every parent-child comparison on that new edge passes: 41207 < 46546. Yet the placement is an outlaw. Why? 41207 would now stand in the root’s right subtree while being smaller than the root’s 45264. The ancestor chain catches what the single edge forgives. That is what the word recursively buys — and why a BST’s law is a treaty over the whole tree rather than a habit of its edges.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Read the law at three nodes',
    steps: [
      'Take the root, Harsh’s 45264. The left subtree holds the seven roster PNRs — Abhay’s 41207 among them — and every one must be smaller than 45264. The right side holds seven too — Indrayani’s 45905 and Kiran’s 47187 among them — and every one must be larger. So the root sits exactly at the roster’s middle: the eighth of the fifteen, the median.',
      'So, check the node 42640, the root’s left child. Its left side holds 41538 and everything below — all below 42640. Its right side holds 43952 and everything below — all above 42640. And both sides must also stay below the root’s 45264 — the ancestor law demands that of everything on the root’s left.',
      'Now, check the node 46546, deep in the root’s right subtree. Its left child is 45905 and its right child 47187, so 45905 < 46546 < 47187. The chain above adds two more bindings: 46546 > 45264 and 46546 < 47828.',
      'Check the corner the chain forbids. 45905 must exceed the root 45264, because she is in the right subtree. She must stay below 46546, because she is a left child. And she must stay below 47828, because she hangs under its left link. Three comparisons on one small key, all true at once.',
      'Hence the law is global: a BST is not a tree of local agreements but one tree-wide treaty — every key above every key on its left chain and below every key on its right chain, all the way to the root.',
    ],
    answer: 'The law holds at every node checked — 45264 the median root, 42640 with 41538 below and 43952 above, 46546 with 45905 and 47187 bracketing him — as one tree-wide order, not a set of edge agreements.',
  },

  {
    kind: 'para',
    text: 'What does the desk get for its treaty? A search that throws away half the world at every step. Watch. To find Kiran’s 47187, stand at the root and compare. 47187 is larger than 45264 — too small, says the verdict — and with one comparison the entire left subtree, seven bookings, is out of the question. Not deferred. Discarded. Step right and repeat. At 47828 the verdict is too large, and that subtree goes. At 46546 it is too small again, and the left branch goes with it. Each probe on a balanced tree cuts the remaining candidates the way chapter 1’s binary search cut the sorted manifest: fifteen, then seven, then three, then one. The one that remains is Kiran’s booking, found at the fourth probe. Four probes, and seven bookings were never even glanced at. That is the whole trick. The verdict is the machine. The structure remembers, in its very shape, which half of the world every comparison has already ruled out — so the walk never has to look back.',
  },

  {
    kind: 'para',
    text: 'Now for the honesty that gives this lesson its plot. The order law promises order, and nothing else. It promises no height. It promises no balance. It promises no shape. The same fifteen PNRs can keep the treaty as the perfect tree of height 3 or as a chain of height 14 — and every node in both shapes can be fully lawful. Lesson 5.2’s census already prepared us for this: the height of a binary tree with n nodes ranges from the logarithm’s floor to n − 1. So what decides between the shapes? Not the law. The arrival order of the inserts — the one thing the desk does not control. This lesson builds the same roster twice, with the same insert discipline, and watches the two builds part. In the first build the fifteen arrive sorted — exactly how a printed manifest reads. In the second they arrive median-first — 45264 before 42640 before 47828, and so on — which is how a careful builder would seed the tree. The discipline is innocent in both builds. Only the input differs. The price differs by eleven probes. Eleven probes: that gap is the lesson’s whole drama.',
  },

  { kind: 'heading', text: 'The degenerate witness — the naive build’s honest failure' },

  {
    kind: 'para',
    text: 'Begin with the build nobody plans and everybody meets. The desk’s manifest prints the roster sorted. Of course it does — sorted is how rosters print. A clerk with a newly emptied tree enters the bookings in manifest order. The first PNR, Abhay’s 41207, meets an empty tree and becomes the root. An insert into nothing: zero probes. The second, 41538, is larger. It walks one probe at the root, hears the verdict too small, steps to the root’s right link, finds it null, and grafts there — 41207’s right child. The roster’s third number is larger still. It walks past the root, past 41538, and grafts at the chain’s tail. Do you see the pattern forming? Every arriving key is the largest key the tree has ever seen. And a largest-so-far key never once steps left. The tree is not being careless. It is being perfectly obedient to a hostile caller. Nobody broke any rule. The rules themselves were not enough.',
  },

  {
    kind: 'table',
    caption: 'The sorted build, insert by insert — every walk goes right, every graft lands at the chain’s tail. The pattern is visible by the sixth insert: the k-th insert walks k − 1 probes, so the build itself is getting more expensive as it goes.',
    head: ['Insert', 'PNR', 'The walk — verdict at each probe', 'The graft'],
    rows: [
      ['1', '41207 · Abhay', 'the tree is empty — no probe at all', 'the root'],
      ['2', '41538', '1 probe — 41207: too small → right', '41207’s right child'],
      ['3', 'the roster’s third number', '2 probes — too small → right, too small → right', '41538’s right child'],
      ['4', '42640', '3 probes — too small → right, at every node', 'the tail’s right child'],
      ['5', 'the roster’s fifth number', '4 probes — too small → right, at every node', 'the tail’s right child'],
      ['6', '43952', '5 probes — too small → right, at every node', 'the tail’s right child'],
    ],
  },

  {
    kind: 'derivation',
    title: 'Why the sorted build must stand at height 14',
    statement: 'Fifteen keys arrive in increasing order, and the insert discipline never rearranges anything. What shape is forced, and how tall must it stand?',
    steps: [
      {
        label: 'The base',
        explanation: 'The first key, 41207, meets an empty tree and becomes the root. One node, two null links, height 0.',
      },
      {
        label: 'The inductive step',
        formula: 'k_{\\text{new}} > k_{\\text{old}} \\text{ for every stored } k_{\\text{old}}',
        explanation: 'Each arriving key exceeds every key already stored — that is what sorted arrival means. So every probe’s verdict is too small, and every step goes right. The walk cannot stop until it reaches the current tail’s null right link. The graft extends the tail by one right child.',
      },
      {
        label: 'The shape',
        explanation: 'After all fifteen inserts, every node except the last has exactly one child, and that child is a right child: the right spine. No node anywhere in the tree has a left child. So every left link in the tree is null.',
      },
      {
        label: 'The census',
        formula: 'h = n - 1 = 15 - 1 = 14',
        explanation: 'A chain of n nodes has height n − 1. That is lesson 5.2’s skew witness, arrived at by honest means. For the roster’s fifteen keys: height 14.',
      },
    ],
    result: 'Sorted arrival builds the right spine: fifteen nodes, every node one right child, height 14 — the binary tree’s worst case, wearing chapter 3’s linked list.',
  },

  {
    kind: 'para',
    text: 'The census is merciless. The spine is a legal BST — the order law holds at every node, and its inorder walk returns the sorted roster, as the next section proves. And it is useless as a search structure. Why? Its height is 14, and every verb this lesson prices pays the height. Searching Kiran’s 47187 down the spine costs eleven probes. The walk visits the roster in rank order — 41207, 41538, the third number, 42640, and so on — hearing too small at every node and turning right at every answer. Nothing is ever discarded. The spine offers the same single subtree at every node: a null left side. The roster’s own last number would cost all fifteen probes. The fourteenth would cost fourteen. The search that should halve merely scans, and the BST has degenerated into chapter 3’s linked list with one extra null pointer stored at every node.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Kiran’s walk down the spine',
    steps: [
      'Take the spine as built. The root is 41207, the roster’s smallest PNR. Below it runs the right chain, one node per rank, with the leaf at rank 15 standing fourteen levels down.',
      'So, the search for Kiran 47187 begins at the root. Probe 1 at 41207: 47187 is larger, the verdict too small, go right.',
      'Now, the walk reads the roster aloud. Probe 2 at 41538: too small, right. Probe 3 at the roster’s third number: too small, right. Probe 4 at 42640: right. Probe 5 at the roster’s fifth number: right. Probe 6 at 43952: right. Probe 7 at the roster’s seventh number: right. Probe 8 at 45264 — Harsh’s key, still too small — right. Probe 9 at 45905 — Indrayani’s key, too small — right. Probe 10 at 46546: right.',
      'Check the eleventh node: 47187 — Kiran’s own PNR. The comparison answers equal. Found, at probe 11.',
      'Hence the spine’s price. The search visited every roster PNR from the smallest up to Kiran’s — the first eleven keys in order. It was a linear scan of the manifest standing upright as a tree. The verdict never once said too large; there was never a left turn available to take.',
    ],
    answer: 'Found at the eleventh probe, after walking the roster’s first eleven keys in order — the linear scan of chapter 3 disguised as a tree search.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The naive build’s honest failure',
    text: 'Sorted input does not break the BST — it embarrasses it. The insert discipline is faithful at every step. The tree that results is lawful at every node. And the structure is a linked list all the same: height n − 1, searches O(n), every walk reading the roster in order. This is the honest reading the examination register expects. The BST’s worst case is the sorted arrival. Its shape is the right spine. Its search is a linear scan. Say it plainly: the tree is fine, and the shape is the problem. What is the cure? Not a better insert walk — the walk is already minimal. The cure is a tree that repairs its own balance, and that is lesson 5.4’s AVL discipline, which keeps this very roster at height 4 even when all fifteen arrive sorted.',
  },

  {
    kind: 'para',
    text: 'It is worth one slow paragraph on what the spine actually is, because the identification is exact and the register expects it. A node in the spine holds a key, a left link and a right link. At every node the left link is null and the right link continues the chain. Chapter 3’s singly linked rake held a record and one useful link. The spine holds a record, one useful link, and one dead null on the other side. That is the whole difference. The search down the spine is the list’s search. The graft at the spine’s tail is the list’s tail insert. The costs are the list’s costs. The lesson of the degenerate witness: a BST is a linked list plus a promise — and the promise, the order law, is exactly the part the sorted arrival never exercises. Order the input, and no verdict ever gets to discard anything. Why? Because there is only ever one side to discard from.',
  },

  {
    kind: 'para',
    text: 'The build that puts the promise to work is the same discipline with a different arrival order. Insert the roster’s middle first — 45264, the eighth of the fifteen. Then the middle of each half — 42640, then 47828. Then the middles of the quarters: 41538, 43952, 46546, 49110. And onward through the remaining eight. The next section walks that build probe by probe and shows why it lands at the minimum height the key count permits. The figure below draws the two witnesses side by side, so the failure and the cure can be taken in at one look: the same fifteen keys, the same insert discipline, two shapes fourteen and three levels tall, one search priced at eleven probes and at four.',
  },

  {
    kind: 'figure',
    caption: 'The two witnesses: on the left, the fifteen PNRs inserted in sorted order — a right spine of fifteen nodes, height 14, every node one right child, Kiran’s 47187 found at the eleventh probe (amber badges); on the right, the same fifteen inserted median-first — the perfect tree of height 3, levels holding 1, 2, 4 and 8 nodes, the same search costing four probes along the blue path 45264 → 47828 → 46546 → 47187. Dashed circles mark the roster’s five unpinned numbers standing in their sorted slots.',
    svg: ds53TwoWitnessesSvg(),
  },

  {
    kind: 'para',
    text: 'Read the two panels against each other. They hold the same keys and obey the same law. Both trees contain exactly the roster’s fifteen PNRs — the labels are the same numbers in both drawings — and both pass the order law at every node. The difference is entirely in the height: fourteen levels against three. The right panel’s census is the one lesson 5.2 proved inevitable. Fifteen nodes cannot fit in the first three levels, whose seven seats fall short at 1 + 2 + 4 = 7 < 14, so a third level is forced. A tree that fills levels 0 through 3 exactly — 1 + 2 + 4 + 8 = 15 — is the perfect tree, the minimum height the key count permits. The median-first build is not luck. It is arithmetic. The next section shows the arithmetic at work insert by insert, then walks the searches that make the whole enterprise worth building.',
  },
]

/* Seat 5.3 — “BST: Search Organised as Structure”. Part B: the search-path
   builder ds53SearchPathSvg() (the balanced roster tree with both walks
   drawn: Kiran 47187 found at the fourth probe along 45264 → 47828 →
   46546 → 47187, and the absent PNR 46000 sharing the first three hops,
   turning left at 46546 to 45905, and ending at her null right link — the
   gap verdict) + the MIDDLE third — the balanced witness (C02: median-first
   build, height 3, the minimum), THE SEARCH PATH (C04: four probes,
   verdict by verdict), the absent walk (C05), the search algorithm and the
   O(h) census, then the inorder law (C03) and the insert discipline named. */

/* ------------------------------------------------------------------ */
/* THE TWO WALKS — the balanced roster tree with both searches drawn:   */
/* the Kiran path 45264 → 47828 → 46546 → 47187 in blue with four probe  */
/* badges and the green found node; the absent walk of 46000 sharing the */
/* first three hops, parting left at 46546 down to 45905 (amber), then   */
/* out along her dashed null right link — not found. The verdict ledger  */
/* at the foot restates every probe’s comparison and verdict.            */
/* ------------------------------------------------------------------ */
function ds53SearchPathSvg(): string {
  const W = 1000
  const H = 566

  const nw = 56
  const nh = 26
  const node = (cx: number, cy: number, label: string, fill: string, stroke: string, hot: boolean, weight: string): string =>
    '<rect x="' + (cx - nw / 2) + '" y="' + (cy - nh / 2) + '" width="' + nw + '" height="' + nh + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="' + (hot ? '700' : '400') + '" fill="' + (weight) + '">' + label + '</text>'
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string, wdt: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + wdt + '"/>'
  const ph = (cx: number, cy: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="9.5" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'
  const badge = (cx: number, cy: number, n: number, color: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="' + color + '"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + n + '</text>'

  let base =
    edge(500, 109, 310, 173, '#94a3b8', 1.2) +
    edge(500, 109, 690, 173, '#94a3b8', 1.2) +
    edge(310, 199, 216, 263, '#94a3b8', 1.2) +
    edge(310, 199, 404, 263, '#94a3b8', 1.2) +
    edge(690, 199, 596, 263, '#94a3b8', 1.2) +
    edge(690, 199, 872, 263, '#94a3b8', 1.2) +
    edge(216, 289, 168, 353, '#94a3b8', 1.2) +
    edge(216, 289, 264, 357, '#94a3b8', 1.2) +
    edge(404, 289, 356, 357, '#94a3b8', 1.2) +
    edge(404, 289, 448, 357, '#94a3b8', 1.2) +
    edge(596, 289, 548, 353, '#94a3b8', 1.2) +
    edge(596, 289, 644, 353, '#94a3b8', 1.2) +
    edge(872, 289, 812, 357, '#94a3b8', 1.2) +
    edge(872, 289, 932, 357, '#94a3b8', 1.2) +
    node(500, 96, '45264', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(310, 186, '42640', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(690, 186, '47828', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(216, 276, '41538', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(404, 276, '43952', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(596, 276, '46546', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(872, 276, '49110', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(168, 366, '41207', '#e2e8f0', '#64748b', false, '#1e293b') +
    ph(264, 366) + ph(356, 366) + ph(448, 366) +
    node(548, 366, '45905', '#e2e8f0', '#d97706', false, '#1e293b') +
    node(644, 366, '47187', '#059669', '#059669', true, '#ffffff') +
    ph(812, 366) + ph(932, 366)

  /* the two walks: shared trunk drawn blue, the divergent hops coloured */
  let walks =
    edge(500, 109, 690, 173, '#2563eb', 2.4) +
    edge(690, 199, 596, 263, '#2563eb', 2.4) +
    edge(596, 289, 644, 353, '#2563eb', 2.4) +
    edge(596, 289, 548, 353, '#d97706', 2.4)
  walks += badge(450, 70, 1, '#2563eb') + badge(742, 168, 2, '#2563eb') + badge(548, 256, 3, '#2563eb') + badge(696, 340, 4, '#2563eb')
  walks += badge(550, 70, 1, '#d97706') + badge(626, 174, 2, '#d97706') + badge(556, 306, 3, '#d97706') + badge(508, 344, 4, '#d97706')

  /* the null stub off 45905’s right link */
  const nullStub =
    '<path d="M 576 366 L 600 392" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<circle cx="604" cy="396" r="7" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<text x="616" y="400" font-size="12" font-weight="700" fill="#d97706">null — not found</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The balanced roster tree with two search paths: Kiran’s PNR 47187 walks 45264, 47828, 46546, 47187 and is found at the fourth probe, while the absent PNR 46000 walks the same first three hops, turns left at 46546 down to 45905, and ends at her null right link — not found after four probes. A ledger below restates every probe’s comparison and verdict." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two walks on the balanced tree — the found booking and the gap</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Kiran 47187 found at the fourth probe (blue) · PNR 46000 not found at four probes (amber) — the walks share three hops, then part at 46546</text>' +
    base +
    walks +
    nullStub +
    '<rect x="618" y="386" width="54" height="17" rx="8" fill="#059669"/>' +
    '<text x="645" y="398.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">found</text>' +
    '<text x="512" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">the walks part at 46546</text>' +
    '<text x="512" y="244" text-anchor="middle" font-size="12" fill="#334155">Kiran goes right · 46000 goes left</text>' +
    '<rect x="40" y="428" width="920" height="122" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="56" y="450" font-size="13" font-weight="700" fill="#1e293b">THE VERDICT LEDGER — both walks, probe by probe</text>' +
    '<text x="56" y="472" font-size="12" fill="#1e293b">Kiran 47187, the blue path — 45264: too small → right · 47828: too large → left · 46546: too small → right · 47187: found — four probes.</text>' +
    '<text x="56" y="494" font-size="12" fill="#1e293b">PNR 46000, the amber path — 45264: too small → right · 47828: too large → left · 46546: too large → left · 45905: too small → right.</text>' +
    '<text x="56" y="516" font-size="12" fill="#334155">the absent walk ends at 45905’s null right link — four probes, not found: the gap verdict, chapter 1’s report.</text>' +
    '</svg>'
  )
}

export const blocks53b: Block[] = [
  { kind: 'heading', text: 'The balanced witness — median first, the minimum height' },

  {
    kind: 'para',
    text: 'The median-first discipline is one sentence: whenever you control the order, insert the middle of what remains. The desk can do this with a printed manifest, because the manifest is already sorted. The middle line is directly readable — and so is the middle of every half after that. Now watch the first three inserts buy the tree’s whole upper frame. The roster’s middle, 45264, roots the tree. The left half’s middle, 42640, walks one probe — too small at the root, go left — and grafts as the root’s left child. The right half’s middle, 47828, walks one probe the other way — too small at the root, go right — and grafts as the root’s right child. Three inserts, three probes in total — and both level-1 slots are already filled by the middles of their sides. The frame fills before the crowd arrives. Neat, is it not?',
  },

  {
    kind: 'table',
    caption: 'The median-first build, insert by insert — every walk is short because every insert lands mid-gap. Seven inserts build the perfect seven; the remaining eight roster numbers then fill the third level at three probes each.',
    head: ['Insert', 'PNR', 'The walk — verdict at each probe', 'The graft', 'Probes'],
    rows: [
      ['1', '45264', 'the tree is empty', 'the root', '0'],
      ['2', '42640', '45264: too small → left', 'the root’s left child', '1'],
      ['3', '47828', '45264: too small → right', 'the root’s right child', '1'],
      ['4', '41538', '45264: too small → left · 42640: too small → left', '42640’s left child', '2'],
      ['5', '43952', '45264: too small → left · 42640: too large → right', '42640’s right child', '2'],
      ['6', '46546', '45264: too small → right · 47828: too large → left', '47828’s left child', '2'],
      ['7', '49110', '45264: too small → right · 47828: too small → right', '47828’s right child', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'After those seven inserts the tree is the perfect seven: one root, two children, four grandchildren, every level full, height 2. The remaining eight roster numbers — Abhay’s 41207, Indrayani’s 45905, Kiran’s 47187 and the five unpinned — each walk exactly three probes. Each grafts into one of the eight open third-level slots. 41207 becomes 41538’s left child. 45905 becomes 46546’s left child. 47187 becomes 46546’s right child. The five unpinned fill the rest. And the finished census: levels holding 1, 2, 4 and 8 nodes — 1 + 2 + 4 + 8 = 15 — height 3, every leaf standing on the same level. The build ends exactly at the floor the key count permits. The reason is visible in the trace: each insert lands in the middle of an open gap, so no gap ever grows lopsided. Half by half, quarter by quarter — the tree fills the way water finds its level.',
  },

  {
    kind: 'para',
    text: 'The level census from lesson 5.2 explains why median-first is the right order. Read it as a price list. Level i of a binary tree holds at most 2ⁱ nodes — 1, 2, 4, 8 — and fifteen keys need the first four levels exactly. The median-first order fills those levels in the order the tree offers them. The first insert takes level 0. The next two fill level 1. The next four fill level 2. The last eight fill level 3. Each insert’s walk ends at the topmost open slot on its side, so each insert walks exactly the level it lands on — zero probes for the root, one apiece for level 1, two apiece for level 2, three apiece for level 3. Now add it up. The whole build costs 0 + 2·1 + 4·2 + 8·3 = 34 probes, against the sorted build’s 0 + 1 + 2 + … + 14 = 105. Thirty-four against one hundred and five — read that pair twice, because the whole lesson lives between those two numbers. The same fifteen keys. The same discipline. A third of the work and a third of the height.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The median-first build, level by level',
    steps: [
      'Take the roster printed sorted — the very manifest the naive clerk used — and read its middle line: 45264, the eighth of the fifteen. Insert: it becomes the root, at zero probes.',
      'So, the middles of the halves: 42640 grafts left of the root after one probe, and 47828 grafts right after one probe. The level-1 frame is filled with two single-probe inserts.',
      'Now, the middles of the quarters: 41538 and 43952 walk two probes each under 42640, and 46546 and 49110 walk two probes each under 47828. Level 2 is filled with four two-probe inserts, and the tree stands as the perfect seven of height 2.',
      'Check the last eight: each walks three probes into the third level — 41207 to 41538’s left, 45905 to 46546’s left, 47187 to 46546’s right, and the five unpinned roster numbers to the remaining slots. No insert in the entire build ever walks more than three probes.',
      'Hence the finished census: fifteen nodes, height 3, every leaf at level 3. That is the perfect tree — the minimum height lesson 5.2’s counting proved fifteen keys must occupy.',
    ],
    answer: 'The median-first build ends at the perfect tree — levels of 1, 2, 4 and 8 nodes, fifteen in all, height 3 — with every insert costing at most three probes.',
  },

  {
    kind: 'formula',
    name: 'The minimum-height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes cannot be shallower than this — it is the floor. For the roster’s n = 15 the law reads ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. The median-first build ends exactly at the floor. The sorted build’s spine stands at 14 — eleven levels above the minimum the same fifteen keys permit. Same keys, same law, very different trees.',
  },

  {
    kind: 'para',
    text: 'THE SEARCH PATH. Kiran’s booking, PNR 47187, is in the desk’s tree. The question every walk answers is: where, and at what price? The search begins at the root. Each probe does two things at once — it narrows the world, and it names the next node. The walk that follows is the whole point of the structure: chapter 1’s probe walk, upright. So it deserves to be traced verdict by verdict — first in a table the register would accept as a complete answer, then drawn on the tree itself. Can you guess the price before the table answers? Count the levels, and you have it.',
  },

  {
    kind: 'table',
    caption: 'The search for Kiran 47187 on the median-first tree — four probes, each verdict discarding a subtree the walk never revisits. The candidate count falls 15 → 7 → 3 → 1.',
    head: ['Probe', 'Node', 'Comparison', 'Verdict — what is discarded', 'Next step'],
    rows: [
      ['1', '45264', '47187 > 45264', 'too small — the left subtree’s seven bookings are discarded', 'go right'],
      ['2', '47828', '47187 < 47828', 'too large — 47828’s right subtree (three bookings) is discarded', 'go left'],
      ['3', '46546', '47187 > 46546', 'too small — 45905’s booking is discarded', 'go right'],
      ['4', '47187', '47187 = 47187', 'found — Kiran’s booking', 'stop'],
    ],
  },

  {
    kind: 'equation',
    latex: '15 \\to 7 \\to 3 \\to 1',
    note: 'The halving census of the balanced walk: fifteen candidates, then the right subtree’s seven, then three, then one. Four probes — against the spine’s eleven — because every verdict on a balanced tree discards the larger share of what remains, exactly as the sorted array’s mid-comparison did in chapter 1.',
  },

  {
    kind: 'figure',
    caption: 'The two walks on the balanced tree: Kiran 47187 found at the fourth probe along the blue path 45264 → 47828 → 46546 → 47187 (badges 1–4, the found node green); and the absent PNR 46000 walking the same first three hops — too small at 45264, too large at 47828 — then too large at 46546, turning left to 45905 and ending at her null right link (amber badges, the dashed null stub): four probes, not found — the gap verdict.',
    svg: ds53SearchPathSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure’s two walks together. They share their first three probes — right at the root, left at 47828, arrival at 46546 — and then part company exactly where the keys part. Kiran’s 47187 is larger than 46546, so it turns right into his own slot. The absent 46000 is smaller, so it turns left toward Indrayani. Both walks cost four probes. That equality is not a coincidence — it is worth staring at. The found walk and the failed walk pay the same price, because the search pays for the levels it descends, not for its success. A search is a question with a route. The route’s length is governed by the tree’s height. That is why the height — and not the key count — is the number this whole lesson keeps pricing. Hold that line: it is the lesson’s one-sentence summary.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The absent walk — PNR 46000',
    steps: [
      'Take the PNR 46000 — a booking the roster does not hold. The desk’s ledger calls it a cancelled booking. The question is: what does the tree say when it is asked for a key it does not store?',
      'So, the walk starts identically to Kiran’s. Probe 1 at the root 45264: 46000 > 45264, too small, go right. Probe 2 at 47828: 46000 < 47828, too large, go left. Both walks arrive together at 46546.',
      'Now, the parting: 46000 < 46546 — too large, the verdict says — so this walk turns left to 45905, where Kiran’s turned right. Probe 4 at Indrayani’s 45905: 46000 > 45905 — too small, go right.',
      'Check the right link of 45905: it is null. The walk has run out of tree. Four probes, and the verdict is not found.',
      'Hence the gap verdict — chapter 1’s name for the same report. The tree does not merely say no. It says where: 46000 belongs between 45905 and 46546, in the one gap the walk landed in. The failed search has, for free, computed the exact insertion point.',
    ],
    answer: 'Not found in four probes, the walk ending at 45905’s null right link — the gap between Indrayani’s 45905 and 46546, which is exactly where an insert of 46000 would graft.',
  },

  {
    kind: 'algorithm',
    title: 'The search — one verdict per hop',
    lines: [
      { code: 'SEARCH(T, k)', note: 'the desk’s one question: where is the booking k?' },
      { code: '  node ← T.root', note: 'every walk starts at the root' },
      { code: '  while node ≠ NIL and k ≠ node.key', note: 'NIL is the null link — the walk’s floor' },
      { code: '    if k < node.key then node ← node.left', note: 'too large — the right subtree is discarded' },
      { code: '    else node ← node.right', note: 'too small — the left subtree is discarded' },
      { code: '  return node', note: 'the found node, or NIL — the gap verdict' },
    ],
    note: 'The loop body is one comparison and one pointer step: the search’s cost is the height it descends — O(h), four probes on the balanced fifteen, eleven on the spine.',
  },

  {
    kind: 'para',
    text: 'The census of the verbs can now be stated, and the statement is one line repeated: every verb costs the height. One number prices all three verbs — hold that thought to the end of the lesson. Search walks from the root to its answer — O(h). Insert, as the next section shows, walks a failed search and then adds one link write — O(h). Delete walks a search and then a successor hunt, both descents — O(h). So the entire BST contract is priced by one number. And that number is the one thing the contract does not promise: the height belongs to the arrival order. The best case is the perfect tree. There the height sits at the logarithm’s floor, and every verb costs O(log n). The worst case is the spine of height n − 1. There every verb costs O(n). And the two witnesses built the same fifteen keys into both. Between the poles, an arbitrary arrival order usually lands somewhere moderate. Lesson 5.4 will refuse to trust usually — and that refusal is the whole reason the AVL exists.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 1, standing upright',
    text: 'Set the two bodies of the same algorithm side by side, and the correspondence is exact. The sorted array’s mid-element and the tree’s root play the same role: the one comparison whose verdict discards half the world. The array’s discarded half and the subtree never entered are the same discard. The array’s report that a missing key falls in the gap between cells j and j + 1, and the tree’s null link, are the same gap verdict. So what changed? Only the machinery underneath. The array computes where to go next — the address arithmetic of chapter 2. The tree remembers where to go next, in a pointer. One algorithm, two bodies. And the tree’s body is the one that lets the desk add a booking without moving anybody else.',
  },

  { kind: 'heading', text: 'The inorder law and the insert discipline' },

  {
    kind: 'para',
    text: 'The order law has a second reading, and it is the reading the examinations love. Lesson 5.2 defined the inorder walk: left subtree, then the node, then the right subtree, recursively. On a BST, that walk performs the sort. The proof is the law itself, read once per node. Everything the walk prints before a node comes from that node’s left subtree, and all of it is smaller. Everything it prints after comes from the right subtree, and all of it is larger. So the printed sequence ascends through the node. And the same argument, unrolled recursively, is the whole induction — from the root down to the leaves.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The inorder law',
    text: 'A binary tree is a BST if and only if its inorder walk lists the keys in ascending order. In five-year-old words: walk the tree the gentle way — everything on the left first, then the node, then everything on the right — and the numbers must come out small to big, every time. The forward direction is the order law unrolled; the reverse is the working test — walk the tree inorder, and the first descent in the printed sequence convicts the tree of breaking the order law somewhere. Both witnesses of this lesson obey it: the spine’s inorder walks straight down the chain, since every left link in a spine is null, and the balanced tree’s inorder threads its shape — and both print the identical sorted fifteen.',
  },

  {
    kind: 'table',
    caption: 'The inorder law witnessed — both trees, one sorted roster. The five unpinned roster numbers stand in their sorted places between the pinned ten; the two rows are identical, character for character, because they are both the roster.',
    head: ['Tree', 'The inorder walk — fifteen keys, ascending'],
    rows: [
      ['The degenerate spine · height 14', '41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · …'],
      ['The median-first tree · height 3', '41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · …'],
    ],
  },

  {
    kind: 'para',
    text: 'The reverse direction of the law is the examiner’s working tool, so it deserves its own sentence of method. Handed a drawn tree and asked whether it is a BST — what do you do? Do not test edges one by one. Walk it. Print the inorder sequence in your head, left to right. If the sequence never descends, the tree is lawful. If it does descend, the first descent names the outlaw node together with the ancestor it betrayed. The test costs one traversal, O(n), and it is complete where the edge test is not. Remember the outlaw placement of 41207 under 46546 from earlier in this lesson? It passes every edge test on its own edge, and the inorder descent catches it instantly. The sorted-walk test is the order law read as a single sentence instead of fifteen comparisons. That is exactly why the register likes it. One gentle walk, and the whole question is answered.',
  },

  {
    kind: 'para',
    text: 'The insert discipline is now almost a corollary. And it is the discipline both builds of this lesson have been obeying all along. A new booking walks the tree exactly as a search for its own PNR would — the same probes, the same verdicts, the same path down. And where the search ends at a null link, the insert writes one pointer: the fresh node becomes that null link’s child. The insert is a failed search plus a single link write. Nothing moves. No key shifts, and no node is re-seated. Compare chapter 2’s sorted array, where the same arrival rippled sixty-seven berths down the coach. The walk costs what a search costs, O(h), and the desk’s two verbs — find and add — turn out to be one verb walked twice. The next section watches the re-registered booking 46000 walk the very path Illustration 4 traced, and graft.',
  },
]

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
    text: 'The ledger’s morning note reads: the cancelled booking 46000 is re-registered. The passenger is back — and the desk’s tree has never heard of her. The insert discipline, promised a section ago, is one sentence long. A new key walks the tree exactly as a search for that same key would — the same probes, the same verdicts, the same lefts and rights. And where the search ended at a null link and reported a gap, the insert writes one pointer and grafts the fresh node there. The insert is a failed search plus one link write. No key shifts. No node is re-seated. Nothing moves. The arrival that rippled sixty-seven berths down chapter 2’s coach costs the pointer tree one walk and one write. One walk, one write — that is the whole verb.',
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
      'So, the walk: probe 1 at the root 45264 — 46000 is larger, the verdict too small, go right. Probe 2 at 47828 — too large, go left. Probe 3 at 46546 — too large, go left. Probe 4 at Indrayani’s 45905 — too small, go right. Four probes, and the walk stands at the null link it has walked itself to.',
      'Now, the graft: one pointer written into 45905’s null right link, and 46000 stands at level 4 — the tree’s sixteenth booking. A leaf by construction, both links null.',
      'Check the census after: sixteen bookings, and the height has risen from 3 to 4. Necessarily — because levels 0 through 3 hold 1 + 2 + 4 + 8 = 15 seats, one short of sixteen. The floor itself moved. And the graft lands exactly on the new floor, ⌈log₂ 17⌉ − 1 = 4, with the root-to-46000 path the tree’s only level-4 path.',
      'Hence the insert’s whole bill: four probes, one write, O(h). And no other booking moved — against the sixty-seven-berth ripple the same arrival cost the sorted array.',
    ],
    answer: '46000 grafts as 45905’s right child at level 4 after a four-probe walk — sixteen bookings, height 4, the census’s own floor for sixteen keys; the insert is the failed search plus one pointer write.',
  },

  {
    kind: 'para',
    text: 'The same insert prices differently on the two witnesses, and the difference is this lesson’s whole arithmetic. On the balanced tree the re-registration cost four probes. On the spine it would cost ten. The walk reads the roster in rank order — 41207, 41538, the third, 42640, the fifth, 43952, the seventh, 45264, 45905 — hearing too small nine times. At the tenth probe, 46546, the first too large of its life turns it left — where the sorted build has never once turned — and it grafts as 46546’s left child: the first left link the spine ever grew. Same key. Same discipline. Two trees. The verb pays the height, and the height belongs to the arrival order.',
  },

  {
    kind: 'formula',
    name: 'The verbs’ price',
    latex: '\\text{search} = \\text{insert} = \\text{delete} = O(h)',
    note: 'Every desk verb is a root-to-answer walk. The search descends to its verdict. The insert descends to its null link. The delete descends to its node and then hunts the successor. On the median-first fifteen, h = 3 and the worst walk pays four probes. On the spine, h = 14: Kiran’s search pays eleven, and the roster’s last number would pay all fifteen — O(n), the list’s bill.',
  },

  { kind: 'heading', text: 'The definition itself — both walks print one roster' },

  {
    kind: 'para',
    text: 'Did the graft keep the treaty? The order law must still hold at every node, and checking it node by node would be tedious. But the inorder law turns the check into a reading. Walk the tree inorder — left subtree, node, right subtree, recursively — and the walk performs the sort. Every key printed before a node comes from that node’s left subtree and is smaller. Every key printed after comes from the right subtree and is larger. So the desk’s sixteenth booking must appear in the printed walk exactly where it belongs in the roster’s order — between 45905 and 46546 — or the tree was never lawful to begin with.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The inorder of both witnesses — one roster',
    steps: [
      'Take the median-first tree as the graft left it — sixteen bookings — and walk it inorder. The rule: descend left as far as the tree allows, print on the way back up, then walk right.',
      'So, the left subtree prints first: 41207 · 41538 · the third · 42640 · the fifth · 43952 · the seventh — seven keys ascending, the roster’s smaller half. Then the root 45264 prints eighth — the roster’s median, exactly where the median-first build seated him.',
      'Now, the right subtree: 45905 · 46000 · 46546 · 47187 · 47828 · the thirteenth · 49110 · the fifteenth — eight keys ascending. And the re-registered 46000 slots precisely between Indrayani’s 45905 and 46546, in the very gap Illustration 4 named.',
      'Check the spine’s walk: every left link in the spine is null, so the recursion’s left call returns at once at every node. The walk simply descends the chain, printing 41207 first and the roster’s largest last — the roster in rank order.',
      'Hence both witnesses print the identical sorted roster — the spine as built and the balanced tree as built, fifteen keys apiece, the same sequence character for character. And the grafted tree prints the same sequence with one key added in its sorted place. The law is kept, and the keeping was free.',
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
    text: 'This is why the register treats the inorder law as the definition itself. The order law at every node and the ascending inorder are not two facts. They are one fact read two ways. So “is this tree a BST?” and “does its inorder ascend?” are the same question — and the second is the one a hand can check in a single pass. Both witnesses of this lesson pass it. The spine, shameful in height, is fully lawful in order. The balanced tree passes with the same printed sequence. And the delete, which must remove a key without breaking the treaty, will be judged by this same reading: the inorder after a delete must be the sorted roster with exactly the deleted key struck out, and nothing else changed.',
  },

  { kind: 'heading', text: 'The delete census — three cases, one invariant' },

  {
    kind: 'para',
    text: 'The desk’s third verb is the hard one. An insert only ever adds a leaf. A delete can be asked to remove any node whatever — a leaf, a branch, the root itself. The hole must close without breaking the treaty. And the treaty’s reading is fixed in advance: the inorder walk after the delete must be the sorted roster minus the deleted key, every other booking in its place. What the repair looks like depends on the deleted node’s shape. The census of shapes is short: a node has a left link and a right link, and each is either a child or null. Three cases, counted by the children present. Count them with me: no children, one child, two children — the list below walks all three.',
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
    text: 'Why the successor, and why from the right subtree? Because the seat has two constituencies, and only one key satisfies both. The stand-in must be larger than every key of the left subtree — so it must come from the right side. And it must be smaller than every other key of the right subtree — so it must be the right side’s leftmost. The inorder successor is the unique key meeting both demands at once. Two promises, one key — and the hunt finds her in a few short hops. The mirror image works equally: the left subtree’s rightmost, the inorder predecessor. The register accepts either — an examination answer naming the predecessor with a correct hunt is as right as this book’s pinned successor.',
  },

  { kind: 'heading', text: 'The delete witness — the root cancels' },

  {
    kind: 'para',
    text: 'The ledger’s afternoon note: Harsh’s booking 45264 cancels. And Harsh’s node is the root of the desk’s tree — both subtrees present, the hard case in its hardest seat. The delete begins where the search ends, and the search ends at once: one probe, and the walk is standing on the target. The census reads two children, so the successor hunt opens. It is the delete’s second walk, named hop by hop in the table below, with the verdict at each hop. Only three hops long — but every hop matters.',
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
      'Take the desk’s tree after the re-registration — sixteen bookings, 45264 at the root — and the cancellation. Harsh’s node holds the left subtree’s seven bookings below its left link and the right subtree’s eight below its right. So the census opens case 3.',
      'So, the hunt: right from the root to 47828 — hop 1, because the successor must come from the right side. Left to 46546 — hop 2, his left link is occupied. Left again to 45905 — hop 3, and her left link is null. Indrayani’s node is the right subtree’s leftmost, the inorder successor.',
      'Now, the swap: 45905’s record takes the root seat. Lawful by construction — she is larger than every key of the left subtree and smaller than every other key of the right.',
      'Check her old node: it holds exactly one child, 46000 on the right — case 2. So the splice lifts the child: 46546’s left link re-aims from 45905 to 46000, and the delete ends inside the easy cases, exactly as the census promised.',
      'Hence the after-tree: fifteen bookings, Indrayani’s 45905 at the root over 42640’s seven and 47828’s eight. The level census full again — 1 + 2 + 4 + 8 = 15, every leaf at level 3 — and the height settled back to 3. The desk’s day ends where its arithmetic began.',
    ],
    answer: 'The hunt walks 47828, then 46546, then 45905 — the leftmost; she takes the root seat, and her old node splices 46000 up: fifteen bookings at height 3, the inorder reading the sorted roster with 45264 struck out.',
  },

  {
    kind: 'para',
    text: 'The invariant reading settles the day. Walk the after-tree inorder. The left subtree prints its seven as before. The new root 45905 prints eighth — she is, after the swap, the median of what remains. And the right subtree prints 46000 · 46546 · 47187 · 47828 · the thirteenth · 49110 · the fifteenth, ascending. The whole reads the sorted roster with Harsh’s number struck out. One key removed, every other booking in its place, and the re-registered 46000 still between the root and 46546, still ascending. The delete cost one probe, three hunt hops, one swap and one splice — and the treaty never noticed the day happened. That is the mark of a good repair: the ledger stays clean, and the law stays whole.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing families',
    text: 'This lesson’s register families are three. The traces: given a drawn BST and a key, produce the search, insert or delete walk hop by hop, with the verdict at each hop — Kiran’s four probes, 46000’s four, the hunt’s three — or read a finished walk back into the tree that produced it. The cases: name the delete case from the node’s shape, give the repair, and know that the two-child case always ends inside the other two. The degenerate honesty: sorted arrival builds the spine of height n − 1, and every verb pays O(n). The register’s own trap asks hopefully whether the BST’s worst case is logarithmic. It is not — and the fifteen-key spine standing at 14 against the floor of 3 is the witness to cite. The inorder test — walk the tree and read for the first descent — completes the set.',
  },

  {
    kind: 'para',
    text: 'And so the desk’s day closes with the confession this lesson was always building toward. The tree that served it so well — four probes for Kiran, one walk and one write for the re-registration, a lawful delete for the cancellation — stands at height 3 because the build was median-first. And the median-first ritual is a luxury the desk will not always have. It needed the whole roster printed sorted before the first graft. The sixteenth booking walked in unannounced. Real desks do not get to choose their arrival order. The BST keeps whatever shape the arrival order builds — lawful at every node, priced by whatever height results, spine or perfection. What the desk needs is a tree that repairs its own balance at every operation. That is lesson 5.4’s AVL: a law checked on every path after every graft, which holds the sorted fifteen at height 4 and keeps every verb inside the logarithmic band. The balance problem has been stated honestly. The next lesson solves it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s tree stands as the median-first build left it — fifteen bookings, height 3. The cancelled booking 46000 re-registers. Where does the insert graft, and what does the walk cost?',
        options: [
          'At 46546’s null left link, after two probes — the walk stops at its first left turn.',
          'At 45905’s null right link, after four probes — too small at 45264, too large at 47828, too large at 46546, too small at 45905 — and one pointer write seats the sixteenth booking.',
          'At the spine’s tail, after eleven probes — every walk on this desk reads the roster in rank order.',
          'At the root’s right link, after one probe — a re-registered booking grafts beside the old maximum.',
          'Nowhere yet — the six bookings larger than 46000 must shift one level down to make room first.',
        ],
        answer: 1,
        explain:
          'The insert is a failed search for its own key. The walk runs 45264 (too small, go right), 47828 (too large, go left), 46546 (too large, go left), 45905 (too small, go right), and 45905’s null right link is the graft point — four probes, one write, O(h) — option 1. Option 0 stops the walk early at the wrong node: 46546’s left link is not null, it holds 45905, and no walk may stop at an occupied link. Option 2 charges the degenerate tree’s price: eleven probes is Kiran’s walk down the spine of height 14, while the median-first tree is height 3 and no walk on it can exceed four probes. Option 3 misplaces the graft twice over: the root’s right link is occupied by 47828, and 46000 is not the roster’s largest — the maximum sits on 49110’s side. Option 4 imports chapter 2’s ripple — the sixty-seven-berth shift of the sorted array — which the pointer tree exists to abolish. In a pointer tree, nothing moves but the one written link.',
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
          'The stand-in must satisfy both constituencies at once. It must be larger than the whole left subtree, so it must come from the right side. And it must be smaller than every other key of the right subtree, so it must be the right side’s leftmost — the inorder successor, 45905, the unique key that fits, and the one whose own node is at worst a one-child splice afterwards — option 2. Options 0 and 1 both promote a child that already rules its own subtree and leave the sibling subtree homeless. Re-hanging a whole subtree under a promoted child is the re-shape the successor rule exists to avoid, and neither is the census’s repair. Option 3 invents a rebuild: the delete is local — one swap plus one splice — and no median is recomputed; the median-first ritual belongs to the build, never the delete. Option 4 is unlawful in general: any right-subtree leaf except the leftmost exceeds some key it would then sit above — the roster’s largest leaf would rule 47828’s whole family from the root seat.',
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
          'Sorted arrival makes every arriving key the largest so far. So every verdict is too small, and every graft extends the chain’s tail: the right spine, fifteen nodes, height n − 1 = 14. And Kiran — the roster’s eleventh key — is found at the eleventh probe after walking the first ten in order — option 0. Option 1 is the off-by-one: a chain of n nodes has height n − 1, not n; fifteen keys give fourteen edges. Option 2 credits a repair the BST does not perform: the insert discipline inherits shape, never re-balances it — only a median-first arrival order or lesson 5.4’s AVL law repairs balance. Option 3 confuses the floor with a guarantee: ⌈log₂ 16⌉ − 1 = 3 is the minimum fifteen keys permit, and height 4 is what the AVL build delivers on the sorted fifteen — the naive build stands at 14. Option 4 libels the spine: every node is lawful and the inorder still prints the sorted roster — sorted arrival embarrasses the BST, it does not break it.',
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
          'The inorder law is the definition itself: a binary tree is a BST if and only if its inorder walk ascends. So one O(n) traversal decides the question, and the first descent in the printed sequence names the outlaw — option 2. Option 0 is the edge test, which the ancestor chain defeats: 41207 re-hung as 46546’s left child passes his own edge — 41207 < 46546 — while breaking the treaty, sitting smaller than the root’s 45264 inside the root’s right subtree. Option 1 is doubly wrong: a lawful BST need not root at any roster’s median, and a root-only check says nothing about the nodes below. Option 3 tests hierarchy, not order — preorder proves parents precede children, which every binary tree’s preorder does, lawful or not. Option 4 confuses the order law with a shape law: the BST contract says nothing about height, and the spine of height 14 on fifteen keys is a fully legal BST.',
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
          'The search finds the root in one probe. The hunt steps right to 47828, left to 46546, left to 45905, whose left link is null — the right subtree’s leftmost, the inorder successor. Her record takes the root seat, and her old node, holding only 46000, splices the child up. The desk is left with fifteen bookings, the height settled back to 3 with the level census full again, and the inorder reading the sorted roster with 45264 struck out — option 3. Option 0 leaves a hole the census never permits: the successor fills the seat at once. Option 1 misapplies the splice — that is the one-child repair, and the root has two children; re-hanging the left family under 47828 is exactly the re-shape the successor rule avoids. Option 2 names the wrong successor: 46546 has a left child, 45905, so he is not the leftmost — the hunt must continue to the null left link. Option 4 invents a rebuild: the delete is local — one swap plus one splice — and the median-first ritual is a build-time luxury the delete neither needs nor has.',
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
            q: 'The re-registered booking, walked and priced. The desk’s tree stands as the median-first build left it — fifteen bookings, height 3 — and the cancelled booking 46000 re-registers. Give the walk verdict by verdict. Name the graft point. And give the after-census: bookings, height, and why the height moved.',
            solution: [
              'Take the walk from the root: probe 1 at 45264 — 46000 > 45264, too small, go right; probe 2 at 47828 — too large, go left; probe 3 at 46546 — too large, go left; probe 4 at 45905 — too small, go right.',
              'So, the walk ends at 45905’s null right link — the very gap Illustration 4’s absent walk reported — and the graft writes one pointer: 46000 becomes 45905’s right child, a leaf by construction.',
              'Now, the census after: sixteen bookings, and the height has moved from 3 to 4. Necessarily — because levels 0 through 3 hold 1 + 2 + 4 + 8 = 15 seats, one short of sixteen.',
              'Check the floor the new count permits: ⌈log₂ 17⌉ − 1 = 5 − 1 = 4, so the graft lands the tree exactly on the floor, with the root-to-46000 path its only level-4 path.',
              'Hence the insert’s bill: four probes, one write, O(h) — and no other booking moved.',
            ],
            answer:
              'The walk: 45264 too small → right, 47828 too large → left, 46546 too large → left, 45905 too small → right; the graft at 45905’s null right link — sixteen bookings at height 4, the census’s floor for sixteen keys.',
          },
          {
            q: 'The working test convicts an outlaw. Take the median-first tree, remove 41207 from 41538’s left link, and re-hang him as 46546’s left child instead. Show that the edge test passes on the new edge. Then convict the tree with the inorder walk.',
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
            q: 'The three cases on the desk’s own bookings. After 46000’s graft, three cancellations are considered one at a time, each from the same tree: (a) Kiran 47187; (b) Indrayani 45905; (c) Harsh 45264. Name each node’s case. Give the repair and its writes. And give the inorder after each.',
            solution: [
              'Take (a): Kiran’s node stands at level 3 with both links null — the leaf; the repair is the detach: 46546’s right link becomes null, one pointer write, and the inorder loses 47187 alone.',
              'So, (b): Indrayani’s node holds exactly one child — 46000 on the right, null on the left. The repair is the splice: 46546’s left link re-aims from 45905 to 46000, the child taking the node’s seat. One link re-aimed, and the inorder loses 45905 alone — 46000 already prints after her.',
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
            q: 'Both witnesses, one walk. Walk the inorder of the two witnesses — the degenerate spine and the median-first tree, fifteen keys apiece — and show that both print the identical sorted roster. Then say why the spine’s walk needs no left turns at all.',
            solution: [
              'Take the spine first: every left link is null, so at every node the walk’s left call returns at once, the visit prints the node, and the walk continues right. The chain is read top to bottom: 41207, 41538, the third, 42640, and so on to the fifteenth.',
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
            q: 'The honest price table, both witnesses. Price the desk’s three verbs — search, insert, delete — at their worst on the two witnesses: the median-first fifteen and the sorted-arrival spine. Give the worst-case probe counts and the O-classes. And explain in one line why the same discipline bills so differently.',
            solution: [
              'Take the median-first fifteen first: height 3 with every leaf at level 3, so every search — found or absent — visits at most four nodes. The worst search costs four probes, and the worst insert walk the same four probes plus one pointer write.',
              'So, the spine: height 14, one node per level. The worst search — the roster’s last number — walks all fifteen nodes, and Kiran’s own search pays eleven. The worst insert, the next key larger than the roster’s own, walks all fifteen probes and grafts at the tail’s right link.',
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
              'So, the re-registration: 46000 walks four probes — too small at 45264, too large at 47828, too large at 46546, too small at 45905 — and grafts at her null right link, one write. The midday census: sixteen bookings, height 4, the floor the new count forces, since 15 < 16.',
              'Now, the cancellation: the search finds the root in one probe; the hunt pays three hops — right to 47828, left to 46546, left to 45905; the swap seats Indrayani at the root; the splice lifts 46000 into her old seat.',
              'Check the closing census: fifteen bookings, 45905 at the root, the level census full again, every leaf at level 3, the height settled back to 3. The two verbs have cancelled each other’s count exactly, and the tree never left the floor the key count permits.',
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


export const lesson53: Lesson = {
  id: 'ds-bst-search-as-structure',
  number: '5.3',
  title: 'BST: Search Organised as Structure',
  concepts: [
          'The BST law: left < node < right, recursively — ch.1’s binary search standing upright',
          'The degenerate witness: sorted insertion builds a right spine (height 14, Kiran at 11 hops)',
          'The balanced witness: median-first insertion builds height 3 (Kiran at 4 hops)',
          'The search path: too small / too large / found, hop by hop',
          'The inorder law: both trees’ inorder = the identical sorted roster',
          'The delete census: leaf detach, one-child splice, two-children successor swap',
  ],
  objectives: [
          'Trace the degenerate build: the 15 sorted PNRs build the height-14 spine',
          'Trace the median-first build: 45264, 42640, 47828, … height 3',
          'Walk the search: Kiran 47187 through 45264 → 47828 → 46546 → found',
          'Walk the absent case: 46000 to 45905’s null right link, 4 probes',
          'Run the delete census: Harsh 45264’s cancellation swaps in Indrayani 45905',
  ],
  prerequisites: ['ds-binary-trees-properties'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks53a,
    ...blocks53b,
    ...blocks53c,
  ],
}
