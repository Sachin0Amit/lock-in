import type { Block } from '../../../src/data/library/types'

/* Seat 5.1 — “The Tree Idea and the Traversal Census”. Part A: the zone-tree
   builder ds51ZoneTreeSvg() (the Amba Valley Railway’s hierarchy drawn as the
   tree it is: the root HQ, the three zones West, East and North at depth 1,
   the eight stations at depth 2 — 12 nodes, 11 edges, the tree law witnessed
   in the census panel) + the FIRST third of the lesson — the branching idea
   (a node may own many children; the one-parent law; A01, A02, A06 carried;
   the ch.8 graph doorstep named; the relationship census table). */

/* ------------------------------------------------------------------ */
/* THE ZONE TREE — the Amba Valley Railway’s control hierarchy drawn    */
/* as a tree: HQ at the root (depth 0), the three zones West, East and  */
/* North one rung down (depth 1), the eight stations — Ambavane,         */
/* Bhorgiri and Cheladi under West, Dhamane and Ekveera under East,      */
/* Fagane, Ghodegoan and Hadshi under North — two rungs down (depth 2). */
/* Eleven parent-child edges join the twelve nodes: one per non-root    */
/* node, the tree law. Dashed level guides with depth chips at the      */
/* left; the census panel pins 1 + 3 + 8 = 12 nodes, 11 edges,          */
/* height 2, the leaves and the sibling order.                          */
/* ------------------------------------------------------------------ */
function ds51ZoneTreeSvg(): string {
  const W = 1000
  const H = 560

  const box = (cx: number, cy: number, w: number, h: number, fill: string, stroke: string, label: string, ink: string): string =>
    '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + ink + '">' + label + '</text>'

  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.5"/>'

  /* the 11 edges: 3 root-to-zone bonds, 8 zone-to-station bonds */
  const edges =
    link(500, 148, 230, 240) + link(500, 148, 510, 240) + link(500, 148, 790, 240) +
    link(230, 276, 128, 372) + link(230, 276, 230, 372) + link(230, 276, 332, 372) +
    link(510, 276, 448, 372) + link(510, 276, 572, 372) +
    link(790, 276, 700, 372) + link(790, 276, 790, 372) + link(790, 276, 880, 372)

  const guides =
    '<line x1="84" y1="128" x2="936" y2="128" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6"/>' +
    '<line x1="84" y1="258" x2="936" y2="258" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6"/>' +
    '<line x1="84" y1="388" x2="936" y2="388" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6"/>' +
    '<text x="16" y="132" font-size="12" font-weight="700" fill="#64748b">depth 0</text>' +
    '<text x="16" y="262" font-size="12" font-weight="700" fill="#64748b">depth 1</text>' +
    '<text x="16" y="392" font-size="12" font-weight="700" fill="#64748b">depth 2</text>'

  const nodes =
    box(500, 128, 96, 40, '#2563eb', '#2563eb', 'HQ', '#ffffff') +
    box(230, 258, 104, 36, '#059669', '#059669', 'West', '#ffffff') +
    box(510, 258, 104, 36, '#059669', '#059669', 'East', '#ffffff') +
    box(790, 258, 104, 36, '#059669', '#059669', 'North', '#ffffff') +
    box(128, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Ambavane', '#1e293b') +
    box(230, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Bhorgiri', '#1e293b') +
    box(332, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Cheladi', '#1e293b') +
    box(448, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Dhamane', '#1e293b') +
    box(572, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Ekveera', '#1e293b') +
    box(700, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Fagane', '#1e293b') +
    box(790, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Ghodegoan', '#1e293b') +
    box(880, 388, 86, 32, '#e2e8f0', '#94a3b8', 'Hadshi', '#1e293b')

  const panel =
    '<rect x="24" y="424" width="952" height="122" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="446" font-size="13" font-weight="700" fill="#1e293b">THE CENSUS — the tree law witnessed</text>' +
    '<text x="40" y="466" font-size="12" fill="#1e293b">1 root (HQ) · 3 zones (West, East, North) · 8 stations = 12 nodes</text>' +
    '<text x="40" y="484" font-size="12" fill="#334155">11 edges — every node except HQ has exactly one parent: 12 − 1 = 11</text>' +
    '<text x="40" y="502" font-size="12" fill="#334155">height 2 — HQ → zone → station; the zones at depth 1, the eight stations at depth 2</text>' +
    '<text x="40" y="520" font-size="12" fill="#334155">leaves: the eight stations · internal nodes: the root and the three zones</text>' +
    '<text x="40" y="538" font-size="12" fill="#334155">sibling order pinned: West, East, North — and each zone’s stations in their listed order</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The Amba Valley Railway’s zone tree: the root HQ at depth 0, the three zones West, East and North at depth 1, and the eight stations at depth 2 — Ambavane, Bhorgiri and Cheladi under West, Dhamane and Ekveera under East, Fagane, Ghodegoan and Hadshi under North — twelve nodes joined by eleven parent-child edges, with a census panel stating one root, three zones, eight stations, twelve nodes, eleven edges, height 2, the eight stations as leaves, and the pinned sibling order." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The Amba Valley Railway’s zone tree — 12 nodes, 11 edges</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The root HQ, the three zones at depth 1, the eight stations at depth 2 — a node may own many children, and every node except the root has exactly one parent.</text>' +
    guides +
    edges +
    nodes +
    panel +
    '</svg>'
  )
}

export const blocks51a: Block[] = [
  { kind: 'heading', text: 'The branching idea — one roof, many rooms' },

  {
    kind: 'para',
    text: 'Unit 4’s completion review left the discipline chapter standing at a signed door, and this is what the door said: two structures shipped — the stack’s one open end, the queue’s two doors — and both were the same honest admission that everything built so far in this book is a line. Chapter 2’s coach was a line of berths; chapter 3’s rake was a line of coupled records; the stack was a line with one door, the queue a line with two. A line is a fine shape for a passenger list, and the valley’s railway ran on those lists for four chapters. But a railway is not a line. It is a family of lines that branch — and chapter 5, the biggest chapter in this book, finally lets the structure branch.',
  },

  {
    kind: 'para',
    text: 'The Amba Valley Railway has been this book’s working world since chapter 1, and its organisation has been standing off-stage the whole time, waiting for a chapter that could read it. One control office — HQ — answers for the whole valley. Under HQ sit three zones: West, East and North. Under the zones sit the eight stations the valley serves — Ambavane, Bhorgiri and Cheladi in the West; Dhamane and Ekveera in the East; Fagane, Ghodegoan and Hadshi in the North. Draw the picture the surveyors draw — HQ at the top, the zones one rung down, the stations one rung below them, a line from each station up to its zone and from each zone up to HQ — and what stands on the paper is neither a list, nor a ring, nor a column. It is a tree, and this lesson’s whole work is to teach you to read it: its census, its vocabulary, and the three walks that flatten it into a line again.',
  },

  {
    kind: 'para',
    text: 'Define the structure precisely, because the definition is one sentence long and the surprise in it is the word many. A **tree** is a set of nodes in which one node is named the root, every node except the root owns exactly one parent — the node directly above it — and a node may own zero, one or many children, the nodes directly below it. The last clause is the revolution. Chapter 3’s linked node owned one forward pointer; chapter 2’s berth owned no pointers at all; a tree node owns as many children as its work requires — HQ owns three, West owns three, East owns two — and every structure in the rest of this book grows out of that one freedom. The parent-child bonds are the tree’s edges, and the zone tree’s census is small enough to hold in one line: 12 nodes, 11 edges.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'tree', def: 'A set of nodes with one designated root and exactly one parent for every other node; a node may own zero, one or many children — the first branching structure of the book.' },
      { term: 'root', def: 'The one parentless node — the zone tree’s HQ. Every other node reaches the root by following its single parent link upward.' },
      { term: 'parent', def: 'The node directly above a node — the zone a station hangs from, or HQ for a zone. Every node except the root has exactly one.' },
      { term: 'child', def: 'A node directly below a parent — the zones are HQ’s children, the stations their zones’ children. A node may own many; it owns them in a pinned sibling order.' },
      { term: 'edge', def: 'One parent-child bond. The zone tree owns 11 of them — one per non-root node, no more, no fewer.' },
      { term: 'leaf', def: 'A node that owns no children — in the zone tree, all eight stations. A leaf is where every descent ends.' },
      { term: 'internal node', def: 'A node that owns at least one child — the root and the three zones. The internal nodes are the tree’s branches; the leaves are its ends.' },
      { term: 'sibling', def: 'Nodes that share a parent — West, East and North are siblings under HQ; Ambavane, Bhorgiri and Cheladi under West.' },
      { term: 'subtree', def: 'A node together with all its descendants — West plus its three stations is a subtree, and it is itself a tree.' },
      { term: 'depth', def: 'The number of edges on the path from the root down to a node — HQ at 0, the zones at 1, the stations at 2.' },
      { term: 'height', def: 'The number of edges on the longest root-to-leaf path — the zone tree’s height is 2, the rung HQ → zone → station.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the tree — one root, one parent, no cycles',
    text: 'A tree is connected — every node reaches every other along edges; acyclic — no walk along edges returns to its own start; singular at the top — exactly one root; and singular in every family — every node except the root has exactly one parent. Each clause is load-bearing. Drop the one-parent clause and a station may hang from two zones at once; drop the acyclic clause and a loop closes somewhere below; the broken shapes are still graphs, and that is the honest doorstep this lesson names: a graph is any set of nodes and edges, and a tree is the graph that owns exactly n − 1 edges and spends none of them on cycles. Chapter 8 walks through that door in both directions; every chapter between here and there grows on the tree.',
  },

  {
    kind: 'para',
    text: 'One honest paragraph about how such a shape sits in memory, because branching has a cost the line never charged. A linked node spent one pointer on its next; a tree node must spend as many child links as it owns children — in practice a small ordered list rides beside each record: HQ’s record carries West, East, North in that order, and West’s carries Ambavane, Bhorgiri, Cheladi in theirs. The order is not decoration. This book’s trees are ordered trees — the sibling order is part of the data, pinned once for the zone tree — and that order is precisely what will make the traversal censuses of this lesson’s second half well-defined: change the sibling order and you change the census. The full representation census belongs to later lessons — 5.2 narrows the children to two and names them left and right, and 5.6 grows the family onto disk; here the plain list suffices.',
  },

  {
    kind: 'para',
    text: 'Now read the figure’s census panel, because every number in it is a rule wearing a census-taker’s badge. Count the nodes: 1 root, 3 zones, 8 stations — 12 in all. Count the edges: 11, one fewer, and the shortfall is not this drawing’s accident but the tree law itself — a tree with n nodes owns exactly n − 1 edges, and the zone tree obeys it at n = 12. Count the parents: every node except HQ has exactly one — 11 parented nodes, 11 parent links, 11 edges. The three counts are one count seen from three sides. And the deepest rung is two edges down — HQ to zone to station — which is the tree’s height, a word the next section pins precisely.',
  },

  {
    kind: 'figure',
    caption: 'The zone tree: the root HQ at depth 0, the zones West, East and North at depth 1, the eight stations at depth 2 — twelve nodes joined by eleven parent-child edges, with dashed level guides and the census panel: 1 root, 3 zones, 8 stations = 12 nodes, 11 edges, height 2, the eight stations as the leaves, the sibling order pinned.',
    svg: ds51ZoneTreeSvg(),
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE TREE LAW — n nodes, n − 1 edges',
    text: 'Count by parents. Every node except the root has exactly one parent, and each parent-child bond is one edge, so the edges are exactly the non-root nodes: n − 1. No edge is counted twice — the child contributes it, the parent does not. No bond is missing — the root is the only parentless node. And the law is the tree’s signature: a connected graph needs at least n − 1 edges, and the tree is the graph that owns the minimum and spends nothing on cycles. Add a twelfth edge to the zone tree and you have not a richer tree but a non-tree: a cycle, and somewhere a node with two parents.',
  },

  {
    kind: 'derivation',
    title: 'The edge census — count the zone tree’s edges without consulting the drawing',
    statement: 'The zone tree owns 12 nodes. Predict its edge count from the parent census alone.',
    steps: [
      { label: 'The parentless one', explanation: 'Exactly one node — HQ — owns no parent; that is the root’s definition. The remaining nodes number 12 − 1 = 11.' },
      { label: 'One parent each', formula: '11 \\times 1 = 11', explanation: 'Each of those 11 nodes owns exactly one parent, and each parent-child bond is one edge — so 11 edges exist, no more and no fewer.' },
      { label: 'No double count', explanation: 'An edge is contributed by its child alone; the parent end of the same bond adds nothing to the census, so no edge is counted twice.' },
      { label: 'The law generalises', formula: 'e = n - 1', explanation: 'The same parent count on any tree: with n nodes, the non-root nodes number n − 1, hence exactly n − 1 edges.' },
    ],
    result: 'The zone tree owns 12 − 1 = 11 edges — and every tree with n nodes owns n − 1: the tree law.',
  },

  {
    kind: 'formula',
    name: 'The tree law',
    latex: 'e = n - 1',
    note: 'A tree with n nodes owns exactly n − 1 edges — every node except the root has exactly one parent, and each bond is one edge. The zone tree: 12 nodes, 11 edges.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the zone census',
    steps: [
      'Take the census level by level, top down: level 0 holds HQ alone — one node; level 1 holds the three zones, West, East and North — three nodes; level 2 holds the eight stations — Ambavane, Bhorgiri and Cheladi under West, Dhamane and Ekveera under East, Fagane, Ghodegoan and Hadshi under North.',
      'So, the node count is 1 + 3 + 8 = 12 nodes in all, and the leaf count is 8 — every station owns no child of its own, while the root and the three zones stand as the 4 internal nodes.',
      'Now, count the parents by name: HQ parents three zones, West parents three stations, East two, North three — 3 + 3 + 2 + 3 = 11 parented nodes, and each parented node hangs by exactly one edge.',
      'Check the edge census against the tree law: 12 nodes must own 12 − 1 = 11 edges, and the parent census found exactly 11 — the two counts agree, as they must.',
      'Hence the zone tree: 12 nodes, 11 edges, 8 leaves, 4 internal nodes — one root, three zones — and not one node anywhere in the census owns two parents.',
    ],
    answer: 'The zone tree: 12 nodes — 1 root, 3 zones, 8 stations — joined by 11 edges; the eight stations are the leaves, the root and the three zones the internal nodes.',
  },

  {
    kind: 'para',
    text: 'Try to break the law and you learn what a tree is by watching the drawing refuse. Bond Ambavane directly to North, say, while its bond to West stays: the picture still holds 12 nodes, but now 12 edges, and two things have gone wrong at once. Ambavane now owns two parents — the census of families no longer has one head per family — and the rung from HQ down to North, joined through the new bond and back up through HQ’s zones, closes a cycle: a path that returns to its own start. The structure is no longer a tree; it is a graph with a loop, and the very rules that make this lesson’s traversal censuses lawful — one parent, one family head, no second way around — are gone. Graphs, which welcome any number of edges and cycles with open arms, are chapter 8’s subject; the tree is the graph disciplined to the minimum, and this chapter stays inside the discipline.',
  },

  {
    kind: 'para',
    text: 'The branching is not decoration; it is why the hierarchy works, and it is worth one paragraph of why before the vocabulary arrives. One roof with many rooms lets the railway delegate: HQ need never know the eight stations by name — three zones suffice — and each zone need know only its own stations. The shape is everywhere once you learn to look for it. This book’s own table of contents is a tree: the book owns chapters, the chapters own lessons, and this chapter — the book’s biggest — owns seven of them, six content lessons and the unit review. Chapter 6 will grow the heap on a tree’s shoulders, and chapter 8 will finally let the loops in when the track map demands them. First, though, the dictionary — because a shape that branches needs a bigger vocabulary than the line ever did.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why the tree grows root-up',
    text: 'The botanical tree grows from its root at the bottom, and the computer scientist’s tree grows from its root at the top. The convention belongs to the drawing, not the data: the root is where every question starts — the entry point of the structure, the one node the outside world addresses first — and documents are read from the top of the page. So the tree is drawn upside down, HQ above the zones above the stations, and the vocabulary follows the drawing: the nodes below a parent are its children, and the whole structure descends from the root. The census does not care which way the paper faces; the three traversal walks of this lesson run the same in either orientation.',
  },

  {
    kind: 'table',
    caption: 'The zone tree’s relationship census — every node named with its kind, its one parent, its children and its depth. The parent column holds 11 names and one dash, the root’s; the children column’s counts, summed, give the edge census again.',
    head: ['Node', 'Kind', 'Its one parent', 'Its children', 'Depth'],
    rows: [
      ['HQ', 'the root', '— none', 'West · East · North', '0'],
      ['West', 'zone', 'HQ', 'Ambavane · Bhorgiri · Cheladi', '1'],
      ['East', 'zone', 'HQ', 'Dhamane · Ekveera', '1'],
      ['North', 'zone', 'HQ', 'Fagane · Ghodegoan · Hadshi', '1'],
      ['Ambavane', 'station · leaf', 'West', '— none', '2'],
      ['Bhorgiri', 'station · leaf', 'West', '— none', '2'],
      ['Cheladi', 'station · leaf', 'West', '— none', '2'],
      ['Dhamane', 'station · leaf', 'East', '— none', '2'],
      ['Ekveera', 'station · leaf', 'East', '— none', '2'],
      ['Fagane', 'station · leaf', 'North', '— none', '2'],
      ['Ghodegoan', 'station · leaf', 'North', '— none', '2'],
      ['Hadshi', 'station · leaf', 'North', '— none', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table column by column and the tree’s census laws fall out of it. The parent column holds exactly 11 names and one dash — the root’s — which is the tree law restated one family at a time: one dash for the one parentless node, one name for each of the 11 edges. The children column, summed, gives the edge census again: 3 + 3 + 2 + 3 = 11. And the depth column owns only three values — 0, 1 and 2 — because the tree is only two rungs deep. That last observation opens the next section: the depth of a node and the height of a tree are the two rulers that measure a branching shape, and the difference between them is the first place beginners trip.',
  },
]
