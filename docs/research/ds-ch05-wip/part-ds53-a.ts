import type { Block } from '../../../src/data/library/types'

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
    text: 'Lesson 5.2 closed on a warning. The binary tree, we proved there, is a shape with a floor and no ceiling: fifteen nodes can stand as the perfect tree of height 3 — one root, two children, four grandchildren, eight leaves — or as a chain of height 14, every node clinging to a single child, and both are perfectly legal binary trees. The census gave us the bounds; it could not say why anyone would build such a thing. This lesson supplies the reason. A binary tree becomes a searching machine the moment one law is poured into it, and the law is an old acquaintance: it is chapter 1’s binary search, which walked a sorted manifest probe by probe and verdict by verdict, standing upright as a structure. Lesson 5.2 asked what a binary tree is; this lesson asks what it is for.',
  },

  {
    kind: 'para',
    text: 'The railway world gives the machine its cargo. The Amba Valley Railway’s reservation desk holds a roster of fifteen bookings, each carried by its PNR — the Passenger Name Record, the unique number the booking system stamps on every reservation it opens. Among the fifteen this lesson will walk with: Abhay 41207, Kiran 47187, Harsh 45264 and Indrayani 45905, with 41538, 42640, 43952, 46546, 47828 and 49110 joining them as the walks need them, and the roster’s remaining five numbers standing in their sorted places whenever the whole fifteen must be read. The desk’s verbs are three: find a booking, add a booking, cancel a booking. Chapter 2 knew this roster as a sorted array — four probes to any PNR, but every arrival rippling the coach behind it. Chapter 3 knew it as a linked list — a two-write insert anywhere, but a search that walks node after node. The desk wants both gifts at once, and the binary search tree is the attempt to buy them: search priced like the sorted array, insert priced like the list.',
  },

  {
    kind: 'para',
    text: 'Define the structure precisely, because the definition is one sentence and the whole lesson grows out of it. A **binary search tree** is a binary tree obeying the **order law**: at every node, every key in the node’s left subtree is smaller than the node’s key, and every key in the node’s right subtree is larger — and the same law holds recursively inside both subtrees. The emphasis falls on the word subtree. The law does not merely compare a node with its two children; it compares the node with everything below it on each side. That single sentence is the entire structure — no arrays, no offsets, no address arithmetic — and it is the second time in this book that a structure’s power has been a rule rather than a layout: the stack bought its speed by promising to touch one end only, and the BST buys its speed by promising to keep one order everywhere.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'binary search tree (BST)', def: 'A binary tree in which, at every node, every key in the left subtree is smaller than the node’s key and every key in the right subtree is larger — the law holding recursively at every level below.' },
      { term: 'the order law', def: 'left < node < right, understood over whole subtrees and applied recursively — the one rule that turns a binary tree into a searching machine.' },
      { term: 'PNR', def: 'Passenger Name Record — the unique number the booking system stamps on every reservation; the roster’s fifteen PNRs are this lesson’s keys.' },
      { term: 'probe (hop)', def: 'One comparison on a search walk: the sought key measured against one node’s key, beginning at the root.' },
      { term: 'verdict', def: 'The probe’s three-part answer: too small (the sought key is larger — step right), too large (smaller — step left), or found.' },
      { term: 'right spine', def: 'The degenerate shape a sorted build produces: a chain in which every node is its parent’s right child — the linked list wearing a tree’s clothes.' },
      { term: 'degenerate tree', def: 'A BST of height n − 1 on n keys — lawful at every node, but priced like a list: every search walks it end to end.' },
      { term: 'graft', def: 'The insert’s single write: a fresh node attached at the null link where its own search walk ended.' },
      { term: 'inorder successor', def: 'The node that follows a given node in the inorder walk — in a BST, the right subtree’s leftmost node; the stand-in a two-child delete promotes.' },
      { term: 'null link (NIL)', def: 'A child pointer that points at nothing — where every failed search ends, and therefore where every insert grafts.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The BST contract — order as shape',
    text: 'At every node: the whole left subtree below the key, the whole right subtree above it, the same law inside both, all the way down. That is all the contract says. It says not one word about height, balance or shape — and this silence is the lesson’s whole plot. The same fifteen keys can keep the law as a perfect tree of height 3 or as a spine of height 14, and every verb the desk performs will pay the difference. The stack disciplined its operations to one address; the BST disciplines its data to one order. Both structures teach the same lesson from opposite ends: choose the promise carefully, because the machinery will keep exactly that promise and nothing more.',
  },

  {
    kind: 'para',
    text: 'Because the law is recursive, it must be checked along whole ancestor chains, not single edges. In the balanced tree this lesson builds, Indrayani’s 45905 is 46546’s left child, and the law binds her from three directions at once: 45905 < 46546, because she is his left child; 45905 > 45264, because she stands in the root’s right subtree; and 45905 < 47828, because she hangs below 47828’s left link. The local edge test alone is too weak, and it is worth seeing the failure plainly: hang Abhay’s 41207 as the left child of 46546 and every parent-child comparison on that new edge passes — 41207 < 46546 — yet the placement is an outlaw, because 41207 would now stand in the root’s right subtree while being smaller than the root’s 45264. The ancestor chain catches what the single edge forgives; that is what the word recursively buys, and why a BST’s law is a treaty over the whole tree rather than a habit of its edges.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Read the law at three nodes',
    steps: [
      'Take the root, Harsh’s 45264: the seven roster PNRs of the left subtree — Abhay’s 41207 among them — must all be smaller than 45264, and the seven of the right — Indrayani’s 45905 and Kiran’s 47187 among them — must all be larger. The root sits exactly at the roster’s middle: the eighth of the fifteen, the median.',
      'So, check the node 42640, the root’s left child: its left side holds 41538 and everything below — all below 42640; its right side holds 43952 and everything below — all above 42640; and both sides must also stay below the root’s 45264, which the ancestor law demands of everything on the root’s left.',
      'Now, check the node 46546, deep in the root’s right subtree: its left child is 45905 and its right child 47187, so 45905 < 46546 < 47187 — and the chain above adds two more bindings, 46546 > 45264 and 46546 < 47828.',
      'Check the corner the chain forbids: 45905 must exceed the root 45264 (she is in the right subtree), stay below 46546 (she is a left child), and stay below 47828 (she hangs under its left link) — three comparisons on one small key, all true at once.',
      'Hence the law is global: a BST is not a tree of local agreements but one tree-wide treaty — every key simultaneously above every key on its left chain and below every key on its right chain, all the way to the root.',
    ],
    answer: 'The law holds at every node checked — 45264 the median root, 42640 with 41538 below and 43952 above, 46546 with 45905 and 47187 bracketing him — as one tree-wide order, not a set of edge agreements.',
  },

  {
    kind: 'para',
    text: 'What does the desk get for its treaty? A search that throws away half the world at every step. To find Kiran’s 47187, stand at the root and compare: 47187 is larger than 45264 — too small, says the verdict — and with one comparison the entire left subtree, seven bookings, is out of the question; not deferred, discarded. Step right and repeat: at 47828 the verdict is too large, and that subtree goes; at 46546, too small again, and the left branch with it. Each probe on a balanced tree cuts the remaining candidates the way chapter 1’s binary search cut the sorted manifest: fifteen, then seven, then three, then one — and the one that remains is Kiran’s booking, found at the fourth probe. The verdict is the machine: the structure remembers, in its very shape, which half of the world every comparison has already ruled out, so the walk never has to look back.',
  },

  {
    kind: 'para',
    text: 'Now the honesty that gives this lesson its plot: the order law promises order, and nothing else. It promises no height, no balance, no shape. The same fifteen PNRs can keep the treaty as the perfect tree of height 3 or as a chain of height 14, and every node in both shapes can be fully lawful — a fact lesson 5.2’s census already prepared us for, since the height of a binary tree with n nodes ranges from the logarithm’s floor to n − 1. What decides between the shapes is not the law but the arrival order of the inserts: the one thing the desk does not control. This lesson builds the same roster twice, with the same insert discipline, and watches the two builds part. In the first, the fifteen arrive sorted — which is exactly how a printed manifest reads. In the second, they arrive median-first — 45264 before 42640 before 47828, and so on — which is how a careful builder would seed the tree. The discipline is innocent in both builds; only the input differs; the price differs by eleven probes.',
  },

  { kind: 'heading', text: 'The degenerate witness — the naive build’s honest failure' },

  {
    kind: 'para',
    text: 'Begin with the build nobody plans and everybody meets. The desk’s manifest prints the roster sorted — of course it does; sorted is how rosters print — and a clerk with a newly emptied tree enters the bookings in manifest order. The first PNR, Abhay’s 41207, meets an empty tree and becomes the root: an insert into nothing, zero probes. The second, 41538, is larger; it walks one probe at the root, hears the verdict too small, steps to the root’s right link, finds it null, and grafts there — 41207’s right child. The roster’s third number is larger still; it walks past the root, past 41538, and grafts at the chain’s tail. Every arriving key is the largest key the tree has ever seen, and a largest-so-far key never once steps left. The tree is not being careless; it is being perfectly obedient to a hostile caller.',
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
        explanation: 'The first key, 41207, meets an empty tree and becomes the root — one node, two null links, height 0.',
      },
      {
        label: 'The inductive step',
        formula: 'k_{\\text{new}} > k_{\\text{old}} \\text{ for every stored } k_{\\text{old}}',
        explanation: 'Each arriving key exceeds every key already stored — that is what sorted arrival means. So every probe’s verdict is too small, every step goes right, and the walk cannot stop until it reaches the current tail’s null right link. The graft extends the tail by one right child.',
      },
      {
        label: 'The shape',
        explanation: 'After all fifteen inserts, every node except the last has exactly one child, and that child is a right child: the right spine. No node anywhere in the tree has a left child, so every left link in the tree is null.',
      },
      {
        label: 'The census',
        formula: 'h = n - 1 = 15 - 1 = 14',
        explanation: 'A chain of n nodes has height n − 1 — lesson 5.2’s skew witness, arrived at by honest means: for the roster’s fifteen keys, height 14.',
      },
    ],
    result: 'Sorted arrival builds the right spine: fifteen nodes, every node one right child, height 14 — the binary tree’s worst case, wearing chapter 3’s linked list.',
  },

  {
    kind: 'para',
    text: 'The census is merciless. The spine is a legal BST — the order law holds at every node, and its inorder walk returns the sorted roster, as the next section proves — and it is useless as a search structure, because its height is 14 and every verb this lesson prices pays the height. Searching Kiran’s 47187 down the spine costs eleven probes: the walk visits the roster in rank order — 41207, 41538, the third number, 42640, and so on — hearing too small at every node and turning right at every answer. Nothing is ever discarded, because the spine offers the same single subtree at every node: a null left side. The roster’s own last number would cost all fifteen probes, and the fourteenth would cost fourteen. The search that should halve merely scans, and the BST has degenerated into chapter 3’s linked list with one extra null pointer stored at every node.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Kiran’s walk down the spine',
    steps: [
      'Take the spine as built: the root 41207 — the roster’s smallest PNR — and below it the right chain, one node per rank, the leaf at rank 15 standing fourteen levels down.',
      'So, the search for Kiran 47187 begins at the root: probe 1 at 41207 — 47187 is larger — the verdict too small, go right.',
      'Now, the walk reads the roster aloud: probe 2 at 41538, too small, right; probe 3 at the roster’s third number, too small, right; probe 4 at 42640, right; probe 5 at the roster’s fifth number, right; probe 6 at 43952, right; probe 7 at the roster’s seventh number, right; probe 8 at 45264 — Harsh’s key, still too small — right; probe 9 at 45905 — Indrayani’s key, too small — right; probe 10 at 46546, right.',
      'Check the eleventh node: 47187 — Kiran’s own PNR. The comparison answers equal: found, at probe 11.',
      'Hence the spine’s price: the search visited every roster PNR from the smallest up to Kiran’s — the first eleven keys in order — a linear scan of the manifest standing upright as a tree. The verdict never once said too large; there was never a left turn available to take.',
    ],
    answer: 'Found at the eleventh probe, after walking the roster’s first eleven keys in order — the linear scan of chapter 3 disguised as a tree search.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The naive build’s honest failure',
    text: 'Sorted input does not break the BST — it embarrasses it. The insert discipline is faithful at every step; the tree that results is lawful at every node; and the structure is a linked list all the same, height n − 1, searches O(n), every walk reading the roster in order. This is the honest reading the examination register expects: the BST’s worst case is the sorted arrival, its shape the right spine, its search a linear scan. The cure is not a better insert walk — the walk is already minimal — but a tree that repairs its own balance, and that is lesson 5.4’s AVL discipline, which keeps this very roster at height 4 even when all fifteen arrive sorted.',
  },

  {
    kind: 'para',
    text: 'It is worth one slow paragraph on what the spine actually is, because the identification is exact and the register expects it. A node in the spine holds a key, a left link and a right link; at every node the left link is null and the right link continues the chain. Chapter 3’s singly linked rake held a record and one useful link; the spine holds a record, one useful link, and one dead null on the other side. The search down the spine is the list’s search; the graft at the spine’s tail is the list’s tail insert; the costs are the list’s costs. The lesson of the degenerate witness is that a BST is a linked list plus a promise — and the promise, the order law, is exactly the part the sorted arrival never exercises. Order the input, and no verdict ever gets to discard anything, because there is only ever one side to discard from.',
  },

  {
    kind: 'para',
    text: 'The build that puts the promise to work is the same discipline with a different arrival order. Insert the roster’s middle first — 45264, the eighth of the fifteen — then the middle of each half — 42640, then 47828 — then the middles of the quarters: 41538, 43952, 46546, 49110 — and onward through the remaining eight. The next section walks that build probe by probe and shows why it lands at the minimum height the key count permits; the figure below draws the two witnesses side by side so the failure and the cure can be taken in at one look — the same fifteen keys, the same insert discipline, two shapes fourteen and three levels tall, one search priced at eleven probes and at four.',
  },

  {
    kind: 'figure',
    caption: 'The two witnesses: on the left, the fifteen PNRs inserted in sorted order — a right spine of fifteen nodes, height 14, every node one right child, Kiran’s 47187 found at the eleventh probe (amber badges); on the right, the same fifteen inserted median-first — the perfect tree of height 3, levels holding 1, 2, 4 and 8 nodes, the same search costing four probes along the blue path 45264 → 47828 → 46546 → 47187. Dashed circles mark the roster’s five unpinned numbers standing in their sorted slots.',
    svg: ds53TwoWitnessesSvg(),
  },

  {
    kind: 'para',
    text: 'Read the two panels against each other, because they hold the same keys and obey the same law. Both trees contain exactly the roster’s fifteen PNRs — the labels are the same numbers in both drawings — and both pass the order law at every node; the difference is entirely in the height: fourteen levels against three. The right panel’s census is the one lesson 5.2 proved inevitable: fifteen nodes cannot fit in the first three levels, whose seven seats fall short at 1 + 2 + 4 = 7 < 14, so a third level is forced, and a tree that fills levels 0 through 3 exactly — 1 + 2 + 4 + 8 = 15 — is the perfect tree, the minimum height the key count permits. The median-first build is not luck; it is arithmetic, and the next section shows the arithmetic at work insert by insert, then walks the searches that make the whole enterprise worth building.',
  },
]
