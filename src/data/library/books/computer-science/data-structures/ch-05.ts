import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 5 "Trees" (THE SEVEN-SEAT CHAPTER — the book's
 * biggest; whole-chapter 7-of-7: CS RUN 60, 2026-12-12, under the owner
 * directive 'pause dbms and start authoring data structure book and finish
 * it completely'). The bank-first swarm: pins-ds5.txt 69 witnesses ALL
 * GREEN before any prose; seven seats authored against COMMON_SPEC + seat
 * specs on the SAME railway world (the zone hierarchy, the 15-PNR roster
 * BSTs, the AVL rotations, the reservation archive). Seat 5.1 walks the
 * tree idea (the zone tree 12 nodes / 11 edges — the tree law n-1; the
 * three traversals pinned exact; the recursive census); 5.2 the binary
 * census (the perfect 15 = 1+2+4+8; the height law with the 8 stations at
 * 3; the array representation parent ⌊i/2⌋ children 2i/2i+1; the skew
 * witness); 5.3 the BST (THE DEGENERATE WITNESS: the 15 sorted PNRs build
 * a right spine of height 14 with Kiran at 11 hops; THE BALANCED WITNESS:
 * median-first height 3 with Kiran at 4; the search paths found and
 * absent; the inorder law; the delete census with the successor swap);
 * 5.4 the AVL balance (the RR rotation 41207-43952-46546; the four cases;
 * the 1.44·log2(n+2) bound; the sorted 15-key spine kept at height 4);
 * 5.5 the threaded variant (the null census 16 = 15+1; the threads; the
 * stackless walk; the tag census); 5.6 the external B-family (the 3-probe
 * archive 100-cubed = 1,000,000; the t-census; the B+/B* variants; the
 * DBMS hand-off); 5.R the unit review. Quiz keys pairwise distinct,
 * banked-disjoint near-permutations against the 211-tuple ledger. The
 * palette is the DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.10.4 rooted trees + ch.12 binary
 * search trees, the banked extracts) + cs-ds-gate-s4 — absorbed, never
 * reproduced. OUR OWN Amba Valley Railway world replaces the books'
 * examples throughout.
 */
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
  { kind: 'heading', text: 'One roof, many rooms — the branching idea arrives' },

  {
    kind: 'para',
    text: 'Unit 4’s completion review left the discipline chapter standing at a signed door. Here is what the door said. Two structures shipped — the stack’s one open end, the queue’s two doors. And both made the same honest admission: everything built so far in this book is a line. Chapter 2’s coach was a line of berths. Chapter 3’s rake was a line of coupled records. The stack was a line with one door. The queue was a line with two. A line is a fine shape for a passenger list — and the valley’s railway ran on those lists for four chapters. But a railway is not a line. It is a family of lines that branch. Chapter 5, the biggest chapter in this book, finally lets the structure branch. Take a breath. Two shapes you know already — and one new shape arriving. This is where the book stops being a line.',
  },

  {
    kind: 'para',
    text: 'The Amba Valley Railway has been this book’s world since chapter 1. Its organisation has been standing off-stage the whole time — waiting for a chapter that could read it. One control office — HQ — answers for the whole valley. Under HQ sit three zones: West, East and North. Under the zones sit the eight stations the valley serves. Ambavane, Bhorgiri and Cheladi in the West. Dhamane and Ekveera in the East. Fagane, Ghodegoan and Hadshi in the North. One boss, three helpers, eight workers. Now draw the picture the surveyors draw. HQ at the top. The zones one rung down. The stations one rung below them. A line from each station up to its zone. A line from each zone up to HQ. Hold that picture. What stands on the paper is not a list. It is not a ring. It is not a column. It is a tree. And this lesson’s whole work is to teach you to read it: its census, its vocabulary, and the three walks that flatten it into a line again.',
  },

  {
    kind: 'para',
    text: 'Now the definition, said precisely. It is one sentence long. The surprise inside it is the word many. A **tree** is a set of nodes in which one node is named the root, every node except the root owns exactly one parent — the node directly above it — and a node may own zero, one or many children, the nodes directly below it. That last part is the big change. Chapter 3’s linked node owned one forward pointer. Chapter 2’s berth owned no pointers at all. A tree node owns as many children as its work requires — HQ owns three, West owns three, East owns two. Freedom is the whole point. Every structure in the rest of this book grows out of that one freedom. The parent-child bonds are the tree’s edges. And the zone tree’s census is small enough to hold in one line: 12 nodes, 11 edges.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'tree', def: 'A set of nodes with one named root and exactly one parent for every other node; a node may own zero, one or many children — the book’s first branching structure.' },
      { term: 'root', def: 'The one node with no parent — the zone tree’s HQ. Every other node climbs its single parent link upward and lands on the root.' },
      { term: 'parent', def: 'The node directly above a node — the zone a station hangs from, or HQ for a zone. Every node except the root has exactly one parent.' },
      { term: 'child', def: 'A node directly below a parent — the zones are HQ’s children, the stations are their zones’ children. A node may own many, and it owns them in a pinned sibling order.' },
      { term: 'edge', def: 'One parent-child bond. The zone tree owns 11 of them — one per non-root node, no more and no fewer.' },
      { term: 'leaf', def: 'A node that owns no children — in the zone tree, all eight stations. Every descent ends at a leaf.' },
      { term: 'internal node', def: 'A node that owns at least one child — the root and the three zones. Internal nodes are the tree’s branches; leaves are its ends.' },
      { term: 'sibling', def: 'Nodes that share a parent — West, East and North are siblings under HQ; Ambavane, Bhorgiri and Cheladi under West.' },
      { term: 'subtree', def: 'A node together with all its descendants — West plus its three stations is a subtree, and it is itself a whole tree.' },
      { term: 'depth', def: 'The number of edges on the path from the root down to a node — HQ at 0, the zones at 1, the stations at 2.' },
      { term: 'height', def: 'The number of edges on the longest root-to-leaf path — the zone tree’s height is 2, the rung HQ → zone → station.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the tree — one root, one parent, no cycles',
    text: 'A tree is connected — every node reaches every other along edges; acyclic — no walk along edges returns to its own start; singular at the top — exactly one root; and singular in every family — every node except the root has exactly one parent. In five-year-old words: you can walk from any node to any other node; you can never walk in a circle back to your own start; there is exactly one boss at the top; and every node below the boss answers to exactly one parent. Each clause carries real weight. Drop the one-parent clause and a station may hang from two zones at once. Drop the acyclic clause and a loop closes somewhere below. The broken shapes are still graphs — and that is the honest doorstep this lesson names: a graph is any set of nodes and edges, and a tree is the graph that owns exactly n − 1 edges and spends none of them on cycles. Chapter 8 walks through that door in both directions. Every chapter between here and there grows on the tree.',
  },

  {
    kind: 'para',
    text: 'How does the branching shape sit in memory? One honest paragraph, because branching has a cost the line never charged. A linked node spent one pointer on its next. A tree node must spend as many child links as it owns children. In practice, a small ordered list rides beside each record. HQ’s record carries West, East, North — in that order. West’s carries Ambavane, Bhorgiri, Cheladi — in theirs. The order is not decoration. This book’s trees are ordered trees: the sibling order is part of the data, pinned once for the zone tree. That order is precisely what will make the traversal censuses of this lesson’s second half well-defined. Change the sibling order and you change the census. The full representation census belongs to later lessons — 5.2 narrows the children to two and names them left and right; 5.6 grows the family onto disk. Here the plain list is enough.',
  },

  {
    kind: 'para',
    text: 'Now read the figure’s census panel. Every number in it is a rule wearing a census-taker’s badge. Every census starts with counting. Count the nodes: 1 root, 3 zones, 8 stations — 12 in all. Count the edges: 11. One fewer. And that shortfall is not this drawing’s accident — it is the tree law itself. A tree with n nodes owns exactly n − 1 edges, and the zone tree obeys it at n = 12. Count the parents: every node except HQ has exactly one. That makes 11 parented nodes, 11 parent links, 11 edges. The three counts are one count, seen from three sides. That is the whole trick — three views, one truth. And the deepest rung is two edges down — HQ to zone to station. That is the tree’s height. The next section pins that word precisely.',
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
    text: 'Count by parents. Every node except the root has exactly one parent. Each parent-child bond is one edge. So the edges are exactly the non-root nodes: n − 1. No edge is counted twice — the child contributes it, the parent does not. No bond is missing — the root is the only parentless node. And the law is the tree’s signature. A connected graph needs at least n − 1 edges. The tree is the graph that owns the minimum and spends nothing on cycles. That is the law, and it never breaks. Try one small experiment. Add a twelfth edge to the zone tree. You do not get a richer tree — you get a non-tree: a cycle, and somewhere a node with two parents.',
  },

  {
    kind: 'derivation',
    title: 'The edge census — count the zone tree’s edges without looking at the drawing',
    statement: 'The zone tree owns 12 nodes. Can you predict its edge count from the parent census alone?',
    steps: [
      { label: 'The parentless one', explanation: 'Exactly one node — HQ — owns no parent. That is what the root means. The remaining nodes number 12 − 1 = 11.' },
      { label: 'One parent each', formula: '11 \\times 1 = 11', explanation: 'Each of those 11 nodes owns exactly one parent. Each parent-child bond is one edge. So 11 edges exist — no more and no fewer.' },
      { label: 'No double count', explanation: 'An edge is contributed by its child alone. The parent end of the same bond adds nothing to the census. So no edge is counted twice.' },
      { label: 'The law generalises', formula: 'e = n - 1', explanation: 'Run the same parent count on any tree. With n nodes, the non-root nodes number n − 1 — hence exactly n − 1 edges.' },
    ],
    result: 'The zone tree owns 12 − 1 = 11 edges — and every tree with n nodes owns n − 1: the tree law.',
  },

  {
    kind: 'formula',
    name: 'The tree law',
    latex: 'e = n - 1',
    note: 'A tree with n nodes owns exactly n − 1 edges. Why? Every node except the root has exactly one parent, and each bond is one edge. The zone tree: 12 nodes, 11 edges.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the zone census',
    steps: [
      'Take the census level by level, top down. Level 0 holds HQ alone — one node. Level 1 holds the three zones, West, East and North — three nodes. Level 2 holds the eight stations — Ambavane, Bhorgiri and Cheladi under West, Dhamane and Ekveera under East, Fagane, Ghodegoan and Hadshi under North.',
      'So, the node count is 1 + 3 + 8 = 12 nodes in all. The leaf count is 8 — every station owns no child of its own. The root and the three zones stand as the 4 internal nodes.',
      'Now, count the parents by name. HQ parents three zones. West parents three stations. East, two. North, three. That is 3 + 3 + 2 + 3 = 11 parented nodes — and each parented node hangs by exactly one edge.',
      'Check the edge census against the tree law. 12 nodes must own 12 − 1 = 11 edges. The parent census found exactly 11. The two counts agree — as they must.',
      'Hence the zone tree: 12 nodes, 11 edges, 8 leaves, 4 internal nodes — one root, three zones — and not one node anywhere owns two parents.',
    ],
    answer: 'The zone tree: 12 nodes — 1 root, 3 zones, 8 stations — joined by 11 edges; the eight stations are the leaves, the root and the three zones the internal nodes.',
  },

  {
    kind: 'para',
    text: 'Try to break the law. The drawing will refuse — and the refusal teaches you what a tree is. Bond Ambavane directly to North, say, while its bond to West stays. The picture still holds 12 nodes. But now 12 edges — and two things have gone wrong at once. Ambavane now owns two parents. The census of families no longer has one head per family. And the rung from HQ down to North — joined through the new bond, back up through HQ’s zones — closes a cycle: a path that returns to its own start. The structure is no longer a tree. It is a graph with a loop. The very rules that make this lesson’s traversal censuses lawful — one parent, one family head, no second way around — are gone. Graphs welcome any number of edges and cycles with open arms; they are chapter 8’s subject. The tree is the graph disciplined to the minimum, and this chapter stays inside the discipline.',
  },

  {
    kind: 'para',
    text: 'The branching is not decoration. It is why the hierarchy works — and it is worth one paragraph of why before the vocabulary arrives. One roof with many rooms lets the railway delegate. HQ need never know the eight stations by name — three zones suffice. Each zone need know only its own stations. One roof, many rooms — that is the trick of it. And the shape is everywhere once you learn to look for it. This book’s own table of contents is a tree: the book owns chapters, the chapters own lessons, and this chapter — the book’s biggest — owns seven of them: six content lessons and the unit review. Chapter 6 will grow the heap on a tree’s shoulders. Chapter 8 will finally let the loops in, when the track map demands them. First, though, the dictionary — because a shape that branches needs a bigger vocabulary than the line ever did.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why the tree grows root-up',
    text: 'A tree in the garden grows from its root at the bottom. A computer scientist’s tree grows from its root at the top. Why the difference? The convention belongs to the drawing, not the data. The root is where every question starts — the entry point of the structure, the one node the outside world addresses first. And documents are read from the top of the page. So the tree is drawn upside down: HQ above the zones, the zones above the stations. Upside down — and yet it reads naturally. The vocabulary follows the drawing. The nodes below a parent are its children. The whole structure descends from the root. The census does not care which way the paper faces — the three traversal walks of this lesson run the same in either orientation.',
  },

  {
    kind: 'table',
    caption: 'The zone tree’s relationship census — every node named with its kind, its one parent, its children and its depth. Read the parent column: 11 names and one dash, the root’s. Add up the children column, and the edge census comes back again.',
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
    text: 'Read the table column by column. The tree’s census laws fall right out of it. Every column tells the same story a different way. The parent column holds exactly 11 names and one dash — the root’s. That is the tree law, restated one family at a time: one dash for the one parentless node, one name for each of the 11 edges. The children column, summed, gives the edge census again: 3 + 3 + 2 + 3 = 11. And the depth column owns only three values — 0, 1 and 2 — because the tree is only two rungs deep. That last observation opens the next section. The depth of a node and the height of a tree are the two rulers that measure a branching shape. And the difference between them is the first place beginners trip.',
  },
]

/* Seat 5.1 — “The Tree Idea and the Traversal Census”. Part B: the ladder
   builder ds51TraversalLadderSvg() (the three traversal censuses of the zone
   tree listed side by side — preorder, postorder and level order, twelve
   numbered chips per lane, the root HQ marked as the filled chip) + the
   MIDDLE third of the lesson — the vocabulary census finished (depth and
   height; the zone tree’s height 2; A06) and THE TRAVERSALS (A03 the
   preorder, A04 the postorder, A05 the level order with chapter 4’s queue
   ring at work; the queue trace table; the subtrees-are-blocks law). */

/* ------------------------------------------------------------------ */
/* THE TRAVERSAL LADDER — the three censuses side by side: three lanes  */
/* (preorder blue, postorder amber, level order violet), each holding    */
/* twelve numbered chips — the visit order top to bottom, 1 through 12.  */
/* In every lane the root HQ is the filled chip; the zones carry the      */
/* lane’s stroke; the stations the neutral stroke. Each lane’s foot      */
/* names its endpoints — which node opens and which closes the census.   */
/* ------------------------------------------------------------------ */
function ds51TraversalLadderSvg(): string {
  const W = 1000
  const H = 628
  const chipH = 30
  const step = 36
  const y0 = 112

  const pre = ['HQ', 'West', 'Ambavane', 'Bhorgiri', 'Cheladi', 'East', 'Dhamane', 'Ekveera', 'North', 'Fagane', 'Ghodegoan', 'Hadshi']
  const post = ['Ambavane', 'Bhorgiri', 'Cheladi', 'West', 'Dhamane', 'Ekveera', 'East', 'Fagane', 'Ghodegoan', 'Hadshi', 'North', 'HQ']
  const lev = ['HQ', 'West', 'East', 'North', 'Ambavane', 'Bhorgiri', 'Cheladi', 'Dhamane', 'Ekveera', 'Fagane', 'Ghodegoan', 'Hadshi']

  const lanes = [
    { x: 46, color: '#2563eb', title: 'PREORDER — visit, then each child in order', seq: pre, ends: 'opens at the root HQ · closes at Hadshi' },
    { x: 356, color: '#d97706', title: 'POSTORDER — each child first, then the node', seq: post, ends: 'opens at the leaf Ambavane · closes at the root HQ' },
    { x: 666, color: '#7c3aed', title: 'LEVEL ORDER — the queue’s ring, level by level', seq: lev, ends: 'opens at the root HQ · closes at Hadshi' },
  ]

  let lanesSvg = ''
  for (const lane of lanes) {
    lanesSvg +=
      '<text x="' + lane.x + '" y="80" font-size="13" font-weight="700" fill="' + lane.color + '">' + lane.title + '</text>'
    for (let i = 0; i < lane.seq.length; i++) {
      const y = y0 + i * step
      const name = lane.seq[i]
      const isRoot = name === 'HQ'
      const isZone = name === 'West' || name === 'East' || name === 'North'
      const fill = isRoot ? lane.color : '#e2e8f0'
      const stroke = isRoot ? lane.color : isZone ? lane.color : '#94a3b8'
      const ink = isRoot ? '#ffffff' : '#1e293b'
      const sw = isZone ? 1.5 : 1.2
      lanesSvg +=
        '<text x="' + (lane.x - 10) + '" y="' + (y + 20) + '" text-anchor="end" font-size="12" font-weight="700" fill="' + lane.color + '">' + (i + 1) + '</text>' +
        '<rect x="' + lane.x + '" y="' + y + '" width="240" height="' + chipH + '" rx="7" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
        '<text x="' + (lane.x + 14) + '" y="' + (y + 20) + '" font-size="12.5" font-weight="700" fill="' + ink + '">' + name + '</text>'
    }
    lanesSvg +=
      '<text x="' + lane.x + '" y="566" font-size="12" font-weight="700" fill="' + lane.color + '">' + lane.ends + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The traversal ladder: three lanes list the three censuses of the zone tree side by side. The preorder lane reads HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. The postorder lane reads Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. The level-order lane reads HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi. Each lane numbers its twelve visits from one to twelve, marks the root HQ as the filled chip, and names its endpoints at the foot." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The traversal ladder — one tree, three honest orders</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The same twelve names in three linearisations: preorder dives family by family, postorder closes each family before its head, level order musters rank by rank — the root HQ is the filled chip in every lane.</text>' +
    lanesSvg +
    '<text x="500" y="600" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">THE SHARED CENSUS — every walk visits each of the 12 nodes exactly once: 12 visits, no repeats, no omissions</text>' +
    '</svg>'
  )
}

export const blocks51b: Block[] = [
  { kind: 'heading', text: 'Depth and height — the two rulers' },

  {
    kind: 'para',
    text: 'The line’s dictionary was short — head, tail, top, front, rear. The branching shape needs more, because a tree offers positions no line ever had. The first ruler is depth. The ruler is tiny: just count the rungs. The **depth** of a node is the number of edges on the path from the root down to it — the length of the descent that reaches it. The root itself sits at depth 0: no descent is needed. Each zone sits at depth 1, one edge below HQ. Each station sits at depth 2 — the full rung HQ → zone → station. Depth is a fact about one node. But whole cohorts share it: West, East and North all sit at depth 1, because they all hang one edge from the root. All eight stations sit at depth 2. Siblings always share a depth, because they all hang from the same rung of the same parent.',
  },

  {
    kind: 'para',
    text: 'The second ruler measures the whole shape at once. The **height** of a tree is the number of edges on the longest root-to-leaf path — the deepest descent the tree offers anywhere. The zone tree’s height is 2. No path runs longer than the two edges from HQ down to a station. And eight different paths achieve exactly that length — one per station. Where depth belongs to a node, height belongs to a tree. Deep for one node; tall for the whole tree. Or to any subtree, because a subtree is itself a tree. North’s subtree — North with Fagane, Ghodegoan and Hadshi — owns height 1: a single rung from zone to station. So do West’s and East’s. A lone station’s subtree owns height 0 — a tree with no descent left in it. A tree of one node is all root and no rung: height 0, depth 0, both rulers agreeing out of triviality rather than out of law.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Depth is not height — and both rulers count edges, not nodes',
    text: 'Depth counts edges downward, from the root to one node. Height counts edges along the longest downward path the whole tree offers. On the zone tree, the deepest nodes — the stations, at depth 2 — sit exactly as deep as the tree is tall. So the two numbers happen to match. Do not let that coincidence teach you they are the same ruler. Slow down here; this corner trips everyone once. Two confusions stand. First: counting nodes instead of edges. The path HQ, zone, station passes three nodes but measures two edges — the census prices rungs, not the stations standing on them. Second: giving a node a height it owns only indirectly. The tree’s height is 2. A station’s depth is 2. But a station’s subtree has height 0 — the deepest node has nothing below it at all.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Run the two rulers',
    steps: [
      'Take the depth ruler to every node in turn. HQ — the path from the root to HQ has no edges — depth 0. West, East and North — one edge down from HQ — depth 1. And all eight stations — the rung HQ → zone → station, two edges — depth 2.',
      'So, the census of depths reads: one node at depth 0, three nodes at depth 1, eight nodes at depth 2 — twelve nodes in all. And not one node anywhere sits at depth 3.',
      'Now, take the height ruler to the whole tree. The longest root-to-leaf path is HQ → zone → station — two edges. So the zone tree’s height is 2. And eight paths tie for the record — one ending at each station.',
      'Check the subtrees, which are trees in their own right. West’s, East’s and North’s each own exactly one rung — zone to station. So each zone’s subtree has height 1. Each station’s subtree is a lone leaf, with height 0.',
      'Hence the plate: the stations’ depth 2 equals the tree’s height 2 only because the stations are the deepest nodes. The equality is this tree’s coincidence, not the rulers’ law. A tree with a deeper branch would break it immediately.',
    ],
    answer: 'Depths: HQ 0; the zones 1; all eight stations 2. The tree’s height: 2. Each zone’s subtree: height 1; each station’s subtree: height 0.',
  },

  {
    kind: 'para',
    text: 'The depth ruler also slices the tree into levels — the cohorts of nodes that share one depth. Level 0 holds HQ alone. Level 1 holds West, East and North. Level 2 holds the eight stations. The level census is how the third traversal of this lesson reads the tree, so stare at the shape of it: one node, then three, then eight. Say it out loud once. For a general tree no ceiling on a level is pinned. A node may own three children, or eight, or any number — so a level may swell as wide as its parents’ parenthood allows. The moment every node is restricted to at most two children, the level census acquires the sharpest ceiling in the book. That law — with the binary tree that earns it — opens lesson 5.2. Everything here, by contrast, is the general tree’s honest width.',
  },

  { kind: 'heading', text: 'The traversals — three ways to read one tree' },

  {
    kind: 'para',
    text: 'A tree is a shape. A report is a line. When the control office prints the valley’s manifest, the paper lists names one under another — first line, second line, last line. No printer can draw a two-dimensional hierarchy on a one-dimensional page. Can you see the problem? The page has one direction; the tree has many. The **traversal** is the rule that flattens the shape into a line, honestly. It visits every node exactly once. It omits none. It repeats none. The need is not new — only harder. Chapter 1’s array walk met the flattening problem in its easiest form: an array is already a line, so reading left to right was the whole rule. Chapter 3’s linked walk followed the couplings in one direction. A tree offers no single direction. From HQ the walk may descend toward West, East or North — so a rule must say not only where to step, but when to step there. This lesson pins three such rules. Each answers a different question about the same tree.',
  },

  {
    kind: 'para',
    text: 'The first rule puts the visit first. The **preorder** walk visits a node, then commits to each child’s subtree in sibling order — finishing each family entirely before the next begins. Run it on the zone tree. HQ prints first. Then the walk descends into West’s subtree and prints West, Ambavane, Bhorgiri, Cheladi. Then East’s subtree prints East, Dhamane, Ekveera. Then North’s prints North, Fagane, Ghodegoan, Hadshi. The full census: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Read it aloud — it sounds like an announcement at HQ. Notice what the rule bought. Every unit is named before its parts — the org-chart read, printed top-down. Each zone’s name tells you where its family begins. And the root opens the census, because the root is visited before any descent starts.',
  },

  {
    kind: 'para',
    text: 'The second rule moves the visit to the end of each family. The **postorder** walk runs each child’s subtree first, in sibling order, and visits the node only after its whole family has printed. Run it on the zone tree. West’s stations print before West — Ambavane, Bhorgiri, Cheladi, then West. East’s print Dhamane, Ekveera, then East. North’s print Fagane, Ghodegoan, Hadshi, then North. And HQ — the last family head standing — closes the census. The full sequence: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. The root that opened the preorder now closes the postorder. Every zone prints immediately after its own last station. Each family closes before its head is named. That is the audit read.',
  },

  {
    kind: 'figure',
    caption: 'The traversal ladder: the preorder, postorder and level-order censuses side by side, each lane holding twelve numbered chips in visit order — the root HQ is the filled chip in every lane, and each lane’s foot names its endpoints: preorder HQ … Hadshi, postorder Ambavane … HQ, level order HQ … Hadshi.',
    svg: ds51TraversalLadderSvg(),
  },

  {
    kind: 'para',
    text: 'Read the three lanes side by side. The differences are purely positional, because the membership is identical: the same twelve names, each lane visiting every node exactly once. The preorder opens at the root and closes at Hadshi. The postorder opens at a leaf — Ambavane, the first child-order leaf in the tree — and closes at the root. The level order opens at the root, like the preorder, and closes at Hadshi, like the preorder. But for a different reason, as the next paragraphs show. The preorder ends at Hadshi because Hadshi is the last node of the last subtree. The level order ends there because Hadshi is the last node of the deepest level. One shape, three honest linearisations. Same tree, three voices. And the choice between them is never about correctness. It is about which question the printed line must answer.',
  },

  {
    kind: 'para',
    text: 'Before the third walk, learn the craft that makes every traversal readable by hand: subtrees are blocks. When a preorder census prints a zone’s name, everything that prints from that moment until the zone’s family is finished belongs to that zone. West’s name at position 2 is followed immediately by its three stations at positions 3, 4 and 5. East cannot appear until all three have printed. The same holds in the postorder, mirrored: a zone’s name is the last print of its own family. West closes the block Ambavane, Bhorgiri, Cheladi, West. So a census can be read backwards into its tree. Find a zone’s name, and the block around it is the zone’s entire subtree — unbroken. That little trick is worth gold in an examination hall. This block law is the standing examination craft, and the illustration below walks it explicitly.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Walk the two depth-first censuses node by node',
    steps: [
      'Take the preorder’s opening. Visit HQ — the census prints its first name — and the rule immediately descends into HQ’s first child’s subtree, West’s, before any other name is considered.',
      'So, inside West’s subtree the rule repeats itself. Visit West — the second print. Then descend into West’s first child, Ambavane, which prints third. Ambavane owns no children, so the walk climbs back, prints Bhorgiri, then Cheladi — and West’s family is closed.',
      'Now, the walk returns to HQ’s children loop. East’s subtree prints East, Dhamane, Ekveera as a block. Then North’s prints North, Fagane, Ghodegoan, Hadshi as a block. The census ends at Hadshi — twelve names printed.',
      'Then run the postorder with the visit moved to the family’s end. At Ambavane the children loop is empty, so the visit fires immediately and the census opens Ambavane. Bhorgiri and Cheladi follow. Only when all three stations have printed may West itself print.',
      'Check the mirror on the rest of the tree. East prints after Dhamane and Ekveera. North prints after Fagane, Ghodegoan and Hadshi. And HQ — whose family is the whole tree — prints last of all. The census closes at the root.',
      'Hence the two walks are one recursion with the visit in two positions. Print on the way into a family and you get the preorder. Print on the way out and you get the postorder. The same machine — the visit moved one line of code.',
    ],
    answer: 'Preorder: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi; postorder: the same twelve names with every family head moved to the end of its own family block.',
  },

  {
    kind: 'para',
    text: 'The third rule refuses to descend at all. The **level-order** walk reads the tree rank by rank — the whole of depth 0, then the whole of depth 1, then the whole of depth 2. That is why it is also called the breadth-first walk. Its census on the zone tree: HQ; then West, East, North; then Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi. And the machinery that runs it is no newcomer. It is chapter 4’s queue — the tea-stall ring — back at work. You have met every part of this machine before. The discipline is one sentence. Serve the node at the front. As you serve it, enqueue its children at the back, in sibling order. First-in-first-served is the breadth law itself. The zones enter the ring before any station, so the zones are served first. No station can overtake a zone that queued ahead of it.',
  },

  {
    kind: 'algorithm',
    title: 'The level-order walk — chapter 4’s ring at work',
    lines: [
      { code: 'LEVEL-ORDER(T)', note: 'the breadth-first census of any tree' },
      { code: '  Q ← an empty queue', note: 'chapter 4’s ring, re-hired' },
      { code: '  ENQUEUE(Q, T.root)', note: 'the walk opens holding the root alone' },
      { code: '  while Q is not empty', note: 'every resident is served exactly once' },
      { code: '    x ← DEQUEUE(Q)', note: 'first in, first served — the ring’s law' },
      { code: '    visit(x)', note: 'the census prints the node as it is served' },
      { code: '    for each child c of x, in sibling order', note: 'the order the tree pins' },
      { code: '      ENQUEUE(Q, c)', note: 'children join the back — the next level gathers' },
    ],
    note: 'The ring never holds a station before all three zones are served, because the zones entered first: breadth is FIFO made structural.',
  },

  {
    kind: 'para',
    text: 'Walk the code once with a finger on the queue. The queue’s contents are the whole story of the walk. The ring opens holding HQ alone — the root is both the first to be served and, for one moment, the only resident. Serving HQ enqueues West, East and North. Serving West enqueues its three stations behind North. Serving East and North enqueues the remaining five stations behind those. From the fifth serve onward the ring holds nothing but stations — leaves enqueue nothing, so the ring only drains. The twelfth serve empties it. Keep your finger moving; do not skip a serve. The table below traces every step. The census it hands back is the pinned level order. And the ring’s own census — how many residents it holds at each moment — is the walk’s honest bookkeeping.',
  },

  {
    kind: 'table',
    caption: 'The level-order walk as a queue trace — who is served, which children join the back, and what the ring holds after each serve. The ring peaks at eight residents — all the stations — after North is served. From there it drains leaf by leaf to empty.',
    head: ['Serve', 'Who is served', 'Children joining the back', 'The ring after (front → back)'],
    rows: [
      ['— start', '—', 'the root joins', 'HQ'],
      ['1', 'HQ', 'West · East · North', 'West · East · North'],
      ['2', 'West', 'Ambavane · Bhorgiri · Cheladi', 'East · North · Ambavane · Bhorgiri · Cheladi'],
      ['3', 'East', 'Dhamane · Ekveera', 'North · Ambavane · Bhorgiri · Cheladi · Dhamane · Ekveera'],
      ['4', 'North', 'Fagane · Ghodegoan · Hadshi', 'Ambavane · Bhorgiri · Cheladi · Dhamane · Ekveera · Fagane · Ghodegoan · Hadshi'],
      ['5', 'Ambavane', '— none: a leaf', 'Bhorgiri · Cheladi · Dhamane · Ekveera · Fagane · Ghodegoan · Hadshi'],
      ['6', 'Bhorgiri', '— none', 'Cheladi · Dhamane · Ekveera · Fagane · Ghodegoan · Hadshi'],
      ['7', 'Cheladi', '— none', 'Dhamane · Ekveera · Fagane · Ghodegoan · Hadshi'],
      ['8', 'Dhamane', '— none', 'Ekveera · Fagane · Ghodegoan · Hadshi'],
      ['9', 'Ekveera', '— none', 'Fagane · Ghodegoan · Hadshi'],
      ['10', 'Fagane', '— none', 'Ghodegoan · Hadshi'],
      ['11', 'Ghodegoan', '— none', 'Hadshi'],
      ['12', 'Hadshi', '— none', '(empty — the census is complete)'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table’s last column downward. The queue’s biography is the walk’s law made visible. The ring holds one resident, then three, then six, then eight — its peak, exactly the eight stations, reached the moment the last zone is served. Then it only shrinks, because leaves are the end of every family line and enqueue nothing. The serve column, read top to bottom, is the pinned level order: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi. And the FIFO law explains the column without memorising it. The zones entered before the stations, so they are served before the stations. The ring cannot descend until every shallower node has been served — which is the definition of reading rank by rank. The ring never lies about its turn.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Three rules, one census each',
    text: 'Every walk visits every node exactly once. Twelve visits on twelve nodes — no repeats, no omissions. So the cost of each census is one visit per node: O(n), with n the node count. That is the whole cost story. The difference between the walks is not thoroughness. It is the question each answers. Preorder is the manifest that names each unit before its parts — the org-chart read, opening at the root. Postorder is the roll-up that closes each family before its head — the audit read, closing at the root. Level order is the muster that reads rank by rank — the breadth-first read, the queue’s own census. Three linearisations of one shape. And the tree itself never changes while you read it.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Preorder answers “who is this unit, and what does it own?” — every name precedes its family, so the census is the hierarchy printed top-down.',
      'Postorder answers “what does each family amount to before we name its head?” — every family closes before its parent prints, so the census is the roll-up.',
      'Level order answers “who stands at each rank?” — whole levels print in turn, so the census is the muster, the queue’s own reading of the tree.',
    ],
  },
]

/* Seat 5.1 — “The Tree Idea and the Traversal Census”. Part C: the LAST
   third — the recursive census (A tree = a node + subtrees; the preorder IS
   the recursion read aloud; the call stack of ch.4 at work; A08), the
   inorder honesty (the fourth walk is a BINARY-tree census — it arrives
   with 5.2; A07), the GATE S4 lens (A09: traversal traces are standing MCQ
   families), the close (the door to 5.2’s binary trees), the quiz (pinned
   key [0, 0, 2, 4, 3]) and the exercises (7 questions across L1/L2/L3) —
   plus the two SOLUTION builders: ds51HeightDepthSvg() (the height/depth
   plate with the two-rung rulers and the hypothetical graft) and
   ds51RecursionSvg() (the recursion walk with the call-stack frames). */

/* ------------------------------------------------------------------ */
/* THE HEIGHT / DEPTH PLATE (solution figure) — the zone tree drawn     */
/* compact with depth chips 0, 1 and 2 at the left; the longest         */
/* root-to-leaf path HQ → North → Hadshi highlighted in amber as the    */
/* height of 2 edges; a dashed hypothetical graft below Hadshi showing   */
/* a depth-3 node and the height rising to 3; the census panel carries   */
/* the depth census, the height path and the graft arithmetic.          */
/* ------------------------------------------------------------------ */
function ds51HeightDepthSvg(): string {
  const box = (cx: number, cy: number, w: number, h: number, fill: string, stroke: string, label: string, ink: string): string =>
    '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + label + '</text>'

  const link = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>'

  /* the eleven edges: 3 root-to-zone, 8 zone-to-station */
  const edges =
    link(416, 130, 213, 205, '#64748b', 1.2) + link(416, 130, 419, 205, '#64748b', 1.2) + link(416, 130, 619, 205, '#d97706', 2) +
    link(213, 239, 133, 319, '#64748b', 1.2) + link(213, 239, 213, 319, '#64748b', 1.2) + link(213, 239, 293, 319, '#64748b', 1.2) +
    link(419, 239, 379, 319, '#64748b', 1.2) + link(419, 239, 459, 319, '#64748b', 1.2) +
    link(619, 239, 539, 319, '#64748b', 1.2) + link(619, 239, 619, 319, '#64748b', 1.2) + link(619, 239, 699, 319, '#d97706', 2)

  const nodes =
    box(416, 112, 64, 36, '#2563eb', '#2563eb', 'HQ', '#ffffff') +
    box(213, 222, 88, 34, '#059669', '#059669', 'West', '#ffffff') +
    box(419, 222, 88, 34, '#059669', '#059669', 'East', '#ffffff') +
    box(619, 222, 88, 34, '#059669', '#059669', 'North', '#ffffff') +
    box(133, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Ambavane', '#1e293b') +
    box(213, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Bhorgiri', '#1e293b') +
    box(293, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Cheladi', '#1e293b') +
    box(379, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Dhamane', '#1e293b') +
    box(459, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Ekveera', '#1e293b') +
    box(539, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Fagane', '#1e293b') +
    box(619, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Ghodegoan', '#1e293b') +
    box(699, 334, 74, 30, '#e2e8f0', '#94a3b8', 'Hadshi', '#1e293b')

  const panel =
    '<rect x="752" y="84" width="232" height="336" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="768" y="108" font-size="13" font-weight="700" fill="#1e293b">THE DEPTH CENSUS</text>' +
    '<text x="768" y="130" font-size="12" fill="#1e293b">HQ — depth 0 (the root)</text>' +
    '<text x="768" y="150" font-size="12" fill="#1e293b">West · East · North — depth 1</text>' +
    '<text x="768" y="170" font-size="12" fill="#1e293b">the eight stations — depth 2</text>' +
    '<text x="768" y="202" font-size="13" font-weight="700" fill="#1e293b">THE HEIGHT</text>' +
    '<text x="768" y="224" font-size="12" fill="#1e293b">the longest root-to-leaf path —</text>' +
    '<text x="768" y="244" font-size="12" font-weight="700" fill="#d97706">HQ → North → Hadshi</text>' +
    '<text x="768" y="264" font-size="12" fill="#1e293b">2 edges · the height is 2</text>' +
    '<text x="768" y="296" font-size="13" font-weight="700" fill="#1e293b">THE GRAFT — hypothetical</text>' +
    '<text x="768" y="318" font-size="12" fill="#334155">one child below Hadshi would</text>' +
    '<text x="768" y="338" font-size="12" fill="#334155">sit at depth 3 — and the tree’s</text>' +
    '<text x="768" y="358" font-size="12" fill="#334155">height would rise to 3</text>'

  return (
    '<svg viewBox="0 0 1000 460" role="img" aria-label="The height and depth plate: the zone tree drawn compact with depth chips zero, one and two at the left, the longest root-to-leaf path from HQ through North to Hadshi highlighted in amber and labelled the height of two edges, a dashed hypothetical grafted child below Hadshi at depth three, and a census panel listing the depth census — HQ at depth zero, the zones at one, the eight stations at two — the height path HQ to North to Hadshi of two edges, and the graft lifting the height to three." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The height and the depth — one tree, two rulers</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Depth counts the edges from the root down to a node; height counts the longest root-to-leaf path — the deepest descent the whole tree offers.</text>' +
    '<text x="16" y="116" font-size="12" font-weight="700" fill="#64748b">depth 0</text>' +
    '<text x="16" y="226" font-size="12" font-weight="700" fill="#64748b">depth 1</text>' +
    '<text x="16" y="338" font-size="12" font-weight="700" fill="#64748b">depth 2</text>' +
    edges +
    nodes +
    '<text x="532" y="150" font-size="12" font-weight="700" fill="#d97706">the height path</text>' +
    '<text x="532" y="166" font-size="12" font-weight="700" fill="#d97706">2 edges</text>' +
    '<line x1="699" y1="349" x2="690" y2="380" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>' +
    '<rect x="635" y="380" width="110" height="32" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>' +
    '<text x="690" y="400" text-anchor="middle" font-size="12" fill="#64748b">a grafted child</text>' +
    '<text x="690" y="434" text-anchor="middle" font-size="12" fill="#64748b">depth 3 · the height would rise to 3</text>' +
    panel +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE RECURSION WALK (solution figure) — the zone tree with every      */
/* node box numbered by its preorder visit, HQ 1 through Hadshi 12      */
/* (number above, name below), and the call-stack plate at the moment   */
/* Ambavane is visited: three live frames — PREORDER(Ambavane) on top,  */
/* PREORDER(West), PREORDER(HQ) beneath — spelling the root-to-node     */
/* path HQ → West → Ambavane; the printed census read aloud beneath.   */
/* ------------------------------------------------------------------ */
function ds51RecursionSvg(): string {
  const twoLine = (cx: number, cy: number, w: number, h: number, fill: string, stroke: string, num: string, label: string, numInk: string, nameInk: string): string =>
    '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + numInk + '">' + num + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + nameInk + '">' + label + '</text>'

  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.4"/>'

  const edges =
    link(416, 128, 213, 198) + link(416, 128, 419, 198) + link(416, 128, 619, 198) +
    link(213, 238, 133, 314) + link(213, 238, 213, 314) + link(213, 238, 293, 314) +
    link(419, 238, 379, 314) + link(419, 238, 459, 314) +
    link(619, 238, 539, 314) + link(619, 238, 619, 314) + link(619, 238, 699, 314)

  const nodes =
    twoLine(416, 108, 64, 40, '#2563eb', '#2563eb', '1', 'HQ', '#ffffff', '#ffffff') +
    twoLine(213, 218, 88, 40, '#059669', '#059669', '2', 'West', '#ffffff', '#ffffff') +
    twoLine(419, 218, 88, 40, '#059669', '#059669', '6', 'East', '#ffffff', '#ffffff') +
    twoLine(619, 218, 88, 40, '#059669', '#059669', '9', 'North', '#ffffff', '#ffffff') +
    twoLine(133, 334, 74, 40, '#e2e8f0', '#94a3b8', '3', 'Ambavane', '#2563eb', '#1e293b') +
    twoLine(213, 334, 74, 40, '#e2e8f0', '#94a3b8', '4', 'Bhorgiri', '#2563eb', '#1e293b') +
    twoLine(293, 334, 74, 40, '#e2e8f0', '#94a3b8', '5', 'Cheladi', '#2563eb', '#1e293b') +
    twoLine(379, 334, 74, 40, '#e2e8f0', '#94a3b8', '7', 'Dhamane', '#2563eb', '#1e293b') +
    twoLine(459, 334, 74, 40, '#e2e8f0', '#94a3b8', '8', 'Ekveera', '#2563eb', '#1e293b') +
    twoLine(539, 334, 74, 40, '#e2e8f0', '#94a3b8', '10', 'Fagane', '#2563eb', '#1e293b') +
    twoLine(619, 334, 74, 40, '#e2e8f0', '#94a3b8', '11', 'Ghodegoan', '#2563eb', '#1e293b') +
    twoLine(699, 334, 74, 40, '#e2e8f0', '#94a3b8', '12', 'Hadshi', '#2563eb', '#1e293b')

  const stack =
    '<rect x="752" y="76" width="232" height="424" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="766" y="98" font-size="13" font-weight="700" fill="#1e293b">THE CALL STACK — at visit 3</text>' +
    '<text x="766" y="116" font-size="12" fill="#64748b">Ambavane printing — 3 frames alive</text>' +
    '<rect x="766" y="126" width="204" height="52" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>' +
    '<text x="780" y="148" font-size="12.5" font-weight="700" fill="#1e293b">PREORDER(Ambavane)</text>' +
    '<text x="780" y="168" font-size="12" fill="#334155">visit 3 fires · no children</text>' +
    '<rect x="766" y="184" width="204" height="52" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="780" y="206" font-size="12.5" font-weight="700" fill="#1e293b">PREORDER(West)</text>' +
    '<text x="780" y="226" font-size="12" fill="#334155">visit 2 done · child 1 of 3</text>' +
    '<rect x="766" y="242" width="204" height="52" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="780" y="264" font-size="12.5" font-weight="700" fill="#1e293b">PREORDER(HQ)</text>' +
    '<text x="780" y="284" font-size="12" fill="#334155">visit 1 done · child 1 of 3</text>' +
    '<line x1="766" y1="300" x2="970" y2="300" stroke="#334155" stroke-width="2"/>' +
    '<text x="766" y="318" font-size="12" fill="#64748b">the live frames spell the path</text>' +
    '<text x="766" y="336" font-size="12" font-weight="700" fill="#1e293b">HQ → West → Ambavane</text>' +
    '<text x="766" y="354" font-size="12" fill="#64748b">the stack peaks at 3 frames</text>' +
    '<text x="766" y="390" font-size="13" font-weight="700" fill="#1e293b">THE PRINT — read aloud</text>' +
    '<text x="766" y="410" font-size="12" fill="#1e293b">HQ · West · Ambavane · Bhorgiri</text>' +
    '<text x="766" y="428" font-size="12" fill="#1e293b">Cheladi · East · Dhamane · Ekveera</text>' +
    '<text x="766" y="446" font-size="12" fill="#1e293b">North · Fagane · Ghodegoan · Hadshi</text>' +
    '<text x="766" y="470" font-size="12" fill="#64748b">the visit fires before the children</text>' +
    '<text x="766" y="488" font-size="12" fill="#64748b">loop — the census IS the preorder</text>'

  return (
    '<svg viewBox="0 0 1000 510" role="img" aria-label="The recursion walk: the zone tree with each node box numbered by its preorder visit — HQ is 1, West 2, Ambavane 3, Bhorgiri 4, Cheladi 5, East 6, Dhamane 7, Ekveera 8, North 9, Fagane 10, Ghodegoan 11, Hadshi 12 — beside a call-stack plate at the moment Ambavane is visited, holding three live frames: PREORDER of Ambavane on top, PREORDER of West and PREORDER of HQ beneath, spelling the root-to-node path HQ to West to Ambavane, with the printed census reading the preorder HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The recursion walk — the preorder read aloud</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">PREORDER(T): visit the root, then run PREORDER on each child’s subtree, in order — the visit numbers ARE the census.</text>' +
    edges +
    nodes +
    '<text x="16" y="394" font-size="12" fill="#334155">each box carries its preorder visit number, HQ 1 through Hadshi 12 — the walk is the recursion read aloud</text>' +
    stack +
    '</svg>'
  )
}

export const blocks51c: Block[] = [
  { kind: 'heading', text: 'The recursive census — a tree made of trees' },

  {
    kind: 'para',
    text: 'The definition that makes the traversals inevitable is the recursive one. It is worth stating before any walk is priced. A tree is a node, together with zero or more subtrees — one subtree per child, each itself a tree. A tree inside a tree inside a tree. A leaf is the base case: a node with zero subtrees. The zone tree is HQ plus three subtrees — West’s, East’s and North’s. West’s subtree is West plus three subtrees, one per station. Each station’s subtree is the station alone. The definition bottoms out at the leaves — exactly the way chapter 1’s recursive definitions bottomed out. And it has the same self-similar honesty. Cut any edge and the tree falls into two trees. Each lawful. Each with its own root. The whole chapter ahead is this paragraph wearing different clothes.',
  },

  {
    kind: 'para',
    text: 'Now place the visit verb, and the walks become programs. PREORDER: visit the root, then run PREORDER on each child’s subtree, in sibling order. The census it prints is the pinned preorder of this lesson — which is why the honest slogan says the preorder IS the recursion read aloud. POSTORDER is the same recursion with the visit moved: run each child’s subtree first, then visit the node. Its census is the pinned postorder. The two programs differ by one line’s position — nothing more. One verb, moved — and the whole census changes. The entire difference between naming a unit before its parts and closing each family before its head is the placement of a single verb.',
  },

  {
    kind: 'algorithm',
    title: 'The two depth-first walks — one recursion, the visit moved',
    lines: [
      { code: 'PREORDER(T)', note: 'the visit on entry — the census that names a unit before its parts' },
      { code: '  if T is empty then return' },
      { code: '  visit(T.root)' },
      { code: '  for each child c of T.root, in sibling order', note: 'recurse into each subtree as a block' },
      { code: '    PREORDER(subtree(c))' },
      { code: 'POSTORDER(T)', note: 'the same recursion — the visit on exit' },
      { code: '  if T is empty then return' },
      { code: '  for each child c of T.root, in sibling order' },
      { code: '    POSTORDER(subtree(c))' },
      { code: '  visit(T.root)', note: 'children first — every family closes before its head prints' },
    ],
    note: 'Two walks, one program shape: the preorder prints on the way down, the postorder on the way up — the same eleven edges, each crossed twice.',
  },

  {
    kind: 'para',
    text: 'Run the program by hand once, frame by frame. The frames are a structure this book has already met. Each call to PREORDER is a frame — chapter 4’s call stack, the guard’s clipboard, back at work. The clipboard remembers where you left off. The frames stack as the recursion dives. When the deepest call prints Ambavane, three frames are alive: PREORDER on the whole tree, PREORDER on West’s subtree, and PREORDER on Ambavane’s subtree. Read the live frames top to bottom and they spell the path HQ → West → Ambavane. The call stack always spells the root-to-node path of the node being visited — a frame exists exactly for each ancestor whose children loop is still open. The illustration walks it. The census it prints never deviates from the recursion.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The recursion walk, frame by frame',
    steps: [
      'Take the run’s opening. PREORDER on the whole tree visits HQ — the visit prints before any recursion. Then it opens its children loop and calls PREORDER on West’s subtree, the first of three.',
      'So, the dive deepens. That call visits West — the second print — then calls PREORDER on Ambavane’s subtree. At that moment three frames are alive: the whole tree’s frame, West’s frame, and Ambavane’s frame.',
      'Now, the leaf. Ambavane owns no children, so its children loop is empty. The call prints its visit and returns at once, popping its frame. West’s loop resumes. Bhorgiri and Cheladi each run as a one-frame visit and return.',
      'Check the pattern on the rest of the run. West’s call returns, and HQ’s loop moves on. East’s subtree prints East, Dhamane, Ekveera. North’s prints North, Fagane, Ghodegoan, Hadshi. Then the last frame pops and the run ends.',
      'Hence the printed census — HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — is the pinned preorder. The recursion and the walk are one object. And the call stack peaks at three frames, because the tree is two deep and the visiting frame rides on top of its two ancestors.',
    ],
    answer: 'Three frames alive at Ambavane — PREORDER on the whole tree, PREORDER on West’s subtree, PREORDER on Ambavane’s subtree, spelling HQ → West → Ambavane; the print is the preorder; the stack peaks at 3 frames.',
  },

  {
    kind: 'para',
    text: 'The recursion also prices itself. The arithmetic is short enough to do in one breath. Every node is visited exactly once — twelve visits. Every edge is crossed exactly twice — once descending into a child’s call, once rising from it — and eleven edges make twenty-two crossings. Cheap, is it not? One visit per node, two crossings per edge. Add the bookkeeping and the census is O(n) in the node count. The same honest price the level-order ring pays through its queue. The stack’s peak is the tree’s depth plus the visiting frame — three frames on a tree two deep. That is the first hint of a law this book will return to again and again. Recursion on a tree costs memory shaped like the tree’s depth. A tree that degenerates into a chain would make that stack as tall as the tree is long. That honest worry belongs to the binary chapter, where the shape can go wrong on purpose.',
  },

  { kind: 'heading', text: 'The inorder honesty — the walk the general tree refuses' },

  {
    kind: 'para',
    text: 'There is a fourth famous walk. This lesson refuses to run it — and the refusal is the honest part, so let us state it precisely. The **inorder** walk visits the left child’s family, then the node, then the right child’s family. Read the rule again and count the lanes it demands. A left child and a right child. Two named positions — no third, no ambiguity. Two lanes only; remember that number. The walk is a binary census: it is defined for trees in which every node owns at most two children, each child sitting in a named lane, left or right. On such trees the inorder is the most important walk in this book. It is the walk that prints a search tree’s keys in sorted order. And it arrives — with those trees — in lesson 5.2.',
  },

  {
    kind: 'para',
    text: 'The zone tree cannot answer the inorder’s question. HQ owns three children — West, East and North. The rule asks which of them is the left child and which the right. The third child has no lane to stand in — and the question has no answer. West owns three as well. Three children, two lanes — the arithmetic simply refuses. “The children in order” is a list, and a list with three members has no left end and right end. That is not a failure of imagination. It is a failure of definition. And the honest data structures answer is to refuse the operation rather than invent a convention the structure never promised. So the general tree carries three censuses — preorder, postorder, level order. The fourth belongs to the binary tree alone, where every node owns at most two children and both lanes exist.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'No inorder on the general tree',
    text: 'The standing trap is the question that asks for “all four traversals” of a general tree. The honest answer names three. Preorder, postorder and level order run on any ordered tree. The inorder is a binary-tree census — lawful only where every node owns at most two children with named lanes, left and right. The zone tree — three children at HQ, three at West, three at North — cannot define its inorder. Not because the walk is hard. Because the lanes it walks on do not exist. Lesson 5.2 narrows the tree to two children per node — and the fourth census walks in immediately. The trap is set every year. Step over it.',
  },

  {
    kind: 'para',
    text: 'And the examination knows all of this. The GATE CSE syllabus’s Programming and Data Structures line keeps traversal traces as standing question families. A tree is drawn and a census is asked — the preorder, the postorder, the level order. Or a census is listed and the walk must be named. Or the endpoints are probed: which walk must open at the root, which must close there, which names a family’s head first. The traces are short to grade and merciless to guess at — which is exactly why they recur. A candidate who has walked the rules by hand can produce any of them in under a minute. A candidate who has memorised one example cannot produce the second. The drills below and in the exercises are the hand-walking kind — and hand-walking is the only way through.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — traversal traces as standing MCQ families',
    text: 'Drill the three censuses on the zone tree until the hand knows the rules. Preorder: visit, then each child’s family as a block — HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Postorder: each family closed before its head — Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. Level order: the queue’s muster — HQ, then the zones, then the stations. Then test yourself on the reverse questions. Given a census, name the walk. Given a drawn tree, produce all three. Given endpoints, name the rule. The examination’s favourite variants ride on the block law — a zone’s name opens its family in the preorder and closes it in the postorder — and on the binary refusal: an inorder trace offered for a three-child tree is wrong by definition, whatever its order.',
  },

  {
    kind: 'para',
    text: 'This lesson grew one idea and pinned three censuses. The idea: a node may own many children. The hierarchy is a structure with laws — and the laws are census-friendly. One root. One parent each. n − 1 edges. No cycles. Height 2 on a two-rung tree. The censuses: preorder, postorder and level order — three honest linearisations, each a different question, each visiting every node exactly once. Lesson 5.2 narrows the branching to two: the binary tree, every node owning at most a left child and a right child. There the refused fourth census — the inorder — becomes lawful and central. The level census acquires the book’s sharpest ceiling. And the valley’s fifteen-passenger roster will stand upright as a search tree in 5.3, where chapter 1’s binary search finally grows into a structure. Six stations stand in this chapter — the idea, the binary census, the search tree, the balance, the threads, the disk. And the branch begins, as every tree does, at a single root. You have planted it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The zone tree’s census runs 1 root, 3 zones and 8 stations — 12 nodes in all. How many edges does the tree own, and why exactly that number?',
        options: [
          '11 edges — every node except the root HQ has exactly one parent, each parent-child bond is one edge, and 12 − 1 = 11',
          '12 edges — a connected structure needs one edge per node, or some node would be stranded',
          '13 edges — the three zones need edges up to HQ and separate edges down to their stations',
          '11 edges, but because the eight stations own one edge each and the three zones share the remaining three',
          '24 edges — every parent-child bond is really two directed links, one each way, and 12 nodes own 24 links',
        ],
        answer: 0,
        explain:
          'Count by parents — the census the derivation ran. Only HQ is parentless. So 11 nodes each contribute exactly one parent link, and each link is one edge: 12 − 1 = 11, option 0. Option 1 has the law backwards. Connectivity forces at least n − 1 edges, and the tree sits at that minimum — a twelfth edge would close a cycle, not rescue a stranded node. Option 2 double-bills the zones. The edge from HQ down to West and the edge from West down to Ambavane are different bonds, and both are already counted once each, by their children. Option 3 reaches the right total by the wrong census. The eleven edges come from all eleven non-root nodes — three zones and eight stations alike — each hanging by its own single bond. Option 4 confuses an undirected edge with directed links. One bond, drawn once, is one edge — the walks may cross it both ways, but the census counts it once.',
      },
      {
        q: 'Chapter 4’s queue ring reads the zone tree level by level: serve the front node, enqueue its children at the back. Which census does the ring hand back?',
        options: [
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the root, then the three zones, then the eight stations',
          'HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the ring dives into each family before moving to the next zone',
          'Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ — the stations are served before their own zones',
          'HQ, West, East, North, Fagane, Ghodegoan, Hadshi, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera — the last zone’s stations are mustered first',
          'West, East, North, HQ, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the root takes its turn after its own zones',
        ],
        answer: 0,
        explain:
          'Trace the ring. It opens holding HQ alone. Serving HQ enqueues West, East and North. Serving West enqueues Ambavane, Bhorgiri and Cheladi behind North. So no station can be served before all three zones — the zones entered first, and the queue serves first-in-first-served. The census is root, zones, stations — option 0. Option 1 is the preorder, the depth-first walk. A queue does not dive; it spreads. A structure that finished each family before starting the next would be a stack — chapter 4’s other discipline. Option 2 is the postorder — children before parents — which no breadth-first ring can print, since the root is the walk’s very first serve. Option 3 miscounts the muster. Stations enter the ring as their own zones are served, and West is served before North — so West’s three stations are mustered first. Fagane, Ghodegoan and Hadshi entered last of all. Option 4 delays the root, but the root is the ring’s first and, for a moment, only resident. Nothing in FIFO law lets three later arrivals pass it.',
      },
      {
        q: 'A survey hands back the census: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. Which walk produced it, and what is its rule?',
        options: [
          'The preorder — visit each node before its children, so the root opens the census and every zone precedes its stations',
          'The level-order walk — the queue’s ring serves whole levels in turn, starting with the root',
          'The postorder — visit each child before its parent, so every station precedes its zone and the root HQ closes the census',
          'The inorder — the left family, then the node, then the right family, the binary census run on the zone tree',
          'A sorted census — the twelve names listed in alphabetical order, stations and zones interleaved by spelling',
        ],
        answer: 2,
        explain:
          'Read the family blocks. Ambavane, Bhorgiri and Cheladi print first — and West immediately after them. The stations before their zone. Then Dhamane, Ekveera and East. Then Fagane, Ghodegoan, Hadshi and North. And HQ last of all. Children before parents at every family — the postorder, option 2. Option 0 fails on the first name. A preorder census opens at the root, HQ, and names every zone before its stations — exactly the inversion of this listing. Option 1 fails the same way. The level order serves HQ first and the whole of depth 1 second; no level-reading prints eight stations before the root. Option 3 names the walk this lesson refused. The inorder needs a left child and a right child at every node, and the zone tree’s three-child HQ has no left and right to offer — that walk is binary-only, and it arrives with lesson 5.2. Option 4 is refuted by the block structure. Alphabetically the names run Ambavane, Bhorgiri, Cheladi, Dhamane, East, Ekveera — East would fall between Cheladi and Dhamane. But here West prints between them. The census follows family structure, not spelling.',
      },
      {
        q: 'Depth and height on the zone tree: which plate is honest?',
        options: [
          'The eight stations sit at depth 3 — HQ, then the zone, then the division, then the station',
          'The tree’s height is 3 — count the nodes on the longest path: HQ, the zone, the station',
          'The zones sit at depth 2 and their stations one rung above them at depth 1',
          'HQ sits at depth 1, the tree’s height is 12, and every level holds at most one node',
          'The zones sit at depth 1 and the stations at depth 2, and the tree’s height — the longest root-to-leaf path — is 2 edges',
        ],
        answer: 4,
        explain:
          'Depth counts edges from the root down. HQ owns none — depth 0. Each zone hangs by one edge — depth 1. Each station by two, the rung HQ → zone → station — depth 2. And the longest such path, two edges, is the tree’s height — option 4. Option 0 invents a division rung that does not exist. The tree is two deep, and no station needs a third edge to reach HQ. Option 1 counts nodes where the convention counts edges. The path HQ, zone, station is three nodes but two edges — the census prices rungs, not the stations standing on them. Option 2 inverts the ladder. Children sit below their parents — deeper, not shallower — so the zones at one edge down are shallower than their stations at two. Option 3 breaks both rulers. The root is the one node with no parent, so its depth is 0 by definition. And a height of 12 would demand a descent of twelve edges — a chain far deeper than this two-rung tree, the skew the binary chapter will meet as the linked list in disguise.',
      },
      {
        q: 'The recursive walk PREORDER — visit the root, then run PREORDER on each child’s subtree in order — runs on the zone tree. Which statement is honest?',
        options: [
          'It prints HQ first and HQ last — the root brackets the whole census, opening it and closing it',
          'It prints all eight stations before any zone — children are always visited before their parents',
          'It prints level by level — HQ, then the three zones, then the eight stations — because the recursion spreads before it dives',
          'It prints HQ, then West, then Ambavane, Bhorgiri, Cheladi, then East, Dhamane, Ekveera, then North, Fagane, Ghodegoan, Hadshi — the visit fires before the children loop, so the census is the preorder',
          'It must sort each zone’s stations before printing them — the recursion cannot run over children until they are ordered',
        ],
        answer: 3,
        explain:
          'Follow the code. The visit verb sits before the children loop, so each frame prints its own node on entry. HQ prints first. The call into West’s subtree prints West before diving further. And West’s stations print before the loop ever returns to HQ’s next child: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — option 3, the preorder. Option 0 describes no walk on this tree. The postorder closes at the root but opens at a leaf — no single walk both opens and closes with HQ. Option 1 is the postorder’s property, and it belongs to the walk with the visit moved after the children loop. This walk greets every parent before its family. Option 2 mistakes the recursion’s shape. It is depth-first — it commits to West’s entire family before ever seeing East — while the level-by-level census belongs to the queue, not the recursion. Option 4 invents a sort. The sibling order is part of the tree’s data — West, East, North, and each zone’s stations in their listed order — and the loop simply follows it.',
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
            q: 'The census walk. Count the zone tree’s nodes level by level. Check the edge census from the parent count. Then name the depth of each kind of node, the height of the tree, and the height of each zone’s subtree.',
            solution: [
              'Take the census level by level, top down. Level 0 holds HQ alone — one node. Level 1 holds the three zones West, East and North. Level 2 holds the eight stations — Ambavane, Bhorgiri and Cheladi under West, Dhamane and Ekveera under East, Fagane, Ghodegoan and Hadshi under North. So the node count is 1 + 3 + 8 = 12.',
              'So, count the parents. HQ parents three zones. West parents three stations. East, two. North, three. That is 3 + 3 + 2 + 3 = 11 parented nodes — and each parented node hangs by exactly one edge.',
              'Now, check the edge census against the tree law. 12 nodes must own 12 − 1 = 11 edges. The parent count found exactly 11. The two censuses agree — as they must.',
              'Check the depths. HQ sits at depth 0. The zones sit at depth 1, one edge down from the root. All eight stations sit at depth 2, the rung HQ → zone → station — and no node anywhere sits deeper.',
              'Hence the heights. The tree’s height is 2 — the longest root-to-leaf path. Each zone’s subtree owns height 1, a single rung. Each station’s subtree, a lone leaf, owns height 0.',
            ],
            answer:
              '12 nodes — 1 root, 3 zones, 8 stations — and 11 edges; HQ depth 0, zones depth 1, stations depth 2; the tree’s height 2, each zone’s subtree height 1, each station’s height 0.',
            figures: [
              {
                caption:
                  'The height and depth plate for this solution: the zone tree with depth chips 0, 1 and 2 at the left, the longest root-to-leaf path HQ → North → Hadshi highlighted in amber as the height of 2 edges, each zone’s one-rung subtree standing clear, and a dashed hypothetical graft below Hadshi showing a depth-3 node lifting the height to 3.',
                svg: ds51HeightDepthSvg(),
              },
            ],
          },
          {
            q: 'The subtree blocks. Write the preorder and the postorder of the North subtree alone. Then do the same for the East subtree alone. Then say exactly where each block sits inside the whole-tree preorder and postorder censuses.',
            solution: [
              'Take North’s subtree first: the node North with its three stations in sibling order — Fagane, Ghodegoan and Hadshi.',
              'So, its preorder visits the node before its family: North, Fagane, Ghodegoan, Hadshi. Its postorder visits the family before the node: Fagane, Ghodegoan, Hadshi, North.',
              'Now, East’s subtree the same way. Preorder East, Dhamane, Ekveera. Postorder Dhamane, Ekveera, East.',
              'Check the whole-tree censuses. The full preorder closes with exactly North, Fagane, Ghodegoan, Hadshi — North’s block, unbroken and untouched. The full postorder closes with Fagane, Ghodegoan, Hadshi, North, HQ — North’s block followed only by the root.',
              'Hence the block law. A traversal of a tree traverses each subtree as one unbroken block — censuses nest. That is why a zone’s name in any census tells you where its family begins and where it ends.',
            ],
            answer:
              'North: preorder North, Fagane, Ghodegoan, Hadshi; postorder Fagane, Ghodegoan, Hadshi, North. East: preorder East, Dhamane, Ekveera; postorder Dhamane, Ekveera, East. Each block appears unbroken — at the tail of the whole-tree censuses, before the root closes the postorder.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The ring’s trace. Run chapter 4’s queue on the zone tree level order: serve the front, enqueue the served node’s children at the back, in sibling order. Give the ring’s contents after each of the first four serves, the census the ring hands back, and the ring’s peak occupancy.',
            solution: [
              'Take the start. The ring opens holding HQ alone — the root is the walk’s first and, for one moment, its only resident.',
              'So, serve 1 — HQ — and its three children join the back. The ring holds West · East · North.',
              'Now, serve 2 — West — and its stations join behind North: East · North · Ambavane · Bhorgiri · Cheladi. Serve 3 — East — and Dhamane and Ekveera join behind Cheladi. Serve 4 — North — and Fagane, Ghodegoan and Hadshi join behind Ekveera.',
              'Check the peak. After serve 4 the ring holds all eight stations at once — its largest moment, eight residents. From there it only drains: each station is served in turn and enqueues nothing.',
              'Hence the census the ring hands back: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the level-order walk, breadth first. The root, the three zones, then the eight stations.',
            ],
            answer:
              'After serves 1-4 the ring holds: West · East · North; then East · North · Ambavane · Bhorgiri · Cheladi; then North · Ambavane · Bhorgiri · Cheladi · Dhamane · Ekveera; then all eight stations — the peak, 8 residents. The census: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
          },
          {
            q: 'The graft. The depot proposes a sub-depot: one new node hanging below Hadshi. Give the new census — nodes, edges, the sub-depot’s depth, the new height. Then say where the new node appears in each of the three traversal censuses.',
            solution: [
              'Take the node count. The census was 12 nodes — 1 root, 3 zones, 8 stations — and the graft adds one sub-depot: 13 nodes in all.',
              'So, the edges. The tree law prices any tree: 13 − 1 = 12 edges. The twelfth is the new bond Hadshi → sub-depot — the child’s single parent link.',
              'Now, the depths. The sub-depot hangs one rung below Hadshi, whose own depth is 2. So the sub-depot sits at depth 3 — the deepest node in the tree — and the height rises from 2 to 3. The longest path is now HQ → North → Hadshi → sub-depot.',
              'Check the censuses. The preorder visits a node before its children, so the sub-depot prints immediately after Hadshi. The postorder visits children first, so it prints immediately before Hadshi. The level order serves all of depth 2 before any of depth 3, so it prints last of all — at the census’s very end.',
              'Hence one graft, three honest updates. The censuses are rules, not stored lists. Change the tree, and the rules re-run the census for you.',
            ],
            answer:
              '13 nodes, 12 edges, the sub-depot at depth 3, the height 3. In the censuses: preorder — immediately after Hadshi; postorder — immediately before Hadshi; level order — last of all.',
          },
          {
            q: 'The refused census. A junior surveyor proposes an inorder manifest of the zone tree — “the left family, then the node, then the right family.” Refuse the proposal precisely. What does the walk demand that the zone tree cannot supply? Which of the three censuses survive on a general tree? And where does the inorder arrive?',
            solution: [
              'Take the walk’s demand. The inorder rule visits the left child’s family, then the node, then the right child’s family. It needs every node to own two named child lanes — a left and a right.',
              'So, check the zone tree. HQ owns three children — West, East and North — and the rule’s question, which child is the left one and which the right, has no answer for a third child. West owns three as well. The tree is not binary, and the lanes do not exist.',
              'Now, what survives. Preorder, postorder and level order demand only “the children in order” — a lane a node may own any number of. So all three run lawfully on the zone tree, and this lesson pinned each of their censuses.',
              'Check the boundary. The moment every node owns at most two children — a left lane and a right lane — the inorder walk becomes lawful. That structure is the binary tree, and it is lesson 5.2’s opening subject.',
              'Hence the refusal, stated honestly. The inorder is a binary-tree census — not a census the general tree forgot to run, but one the general tree cannot even define.',
            ],
            answer:
              'The inorder demands a left and a right child at each node — the zone tree’s three-child HQ cannot supply them. Preorder, postorder and level order survive on the general tree; the inorder arrives with lesson 5.2’s binary trees.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The recursion, read aloud. Run PREORDER on the zone tree — visit the root, then recurse over each child’s subtree in order. Name the frames alive at the moment Ambavane is visited. Give the census the run prints. And state the deepest the call stack grows.',
            solution: [
              'Take the run’s opening. PREORDER on the whole tree visits HQ — the visit prints before any recursion. Then it opens its children loop and calls PREORDER on West’s subtree.',
              'So, the dive. That call visits West, then calls PREORDER on Ambavane’s subtree. Three frames alive: the whole tree’s frame waiting on child 1 of 3, West’s frame waiting on child 1 of 3, and Ambavane’s own frame.',
              'Now, the leaf. Ambavane owns no children, so its call prints its visit and returns at once, popping its frame. West’s loop resumes, and Bhorgiri and Cheladi each run as a one-frame visit and return. West’s call returns, and HQ’s loop moves to East, then North — the pattern repeating zone by zone.',
              'Check the print, name by name: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the pinned preorder, because the visit verb fires before the children loop at every frame.',
              'Hence the two censuses are one object — the recursion IS the walk read aloud. And the call stack, chapter 4’s clipboard again, peaks at three frames: root, zone, station — the tree being two deep.',
            ],
            answer:
              'Frames alive at Ambavane: PREORDER on the whole tree → PREORDER on West’s subtree → PREORDER on Ambavane’s subtree — spelling HQ → West → Ambavane. The print is the preorder HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi; the stack peaks at 3 frames.',
            figures: [
              {
                caption:
                  'The recursion walk for this solution: the zone tree with each node numbered by its preorder visit — HQ 1 through Hadshi 12 — beside the call-stack plate at the moment Ambavane prints: three live frames spelling the root-to-node path HQ → West → Ambavane, with the printed census read aloud beneath.',
                svg: ds51RecursionSvg(),
              },
            ],
          },
          {
            q: 'The endpoints census. For each of the three walks on the zone tree, name the census’s first and last node, and justify each choice in one clause. Then answer the examiner’s standing question: which walks must open at the root, and which must close there?',
            solution: [
              'Take the preorder. It opens at HQ — the root is visited before any recursion begins. And it closes at Hadshi, because the walk commits to each subtree as a block, and the last block it enters is North’s, whose last child is Hadshi. Follow the last-child road from the root and you land on the census’s final name.',
              'So, the postorder. It opens at Ambavane — children print before parents, so the census’s first name is a leaf, and the first child-order leaf in the tree is West’s first station. And it closes at HQ, because every other node precedes the root and the root is the final print.',
              'Now, the level order. It opens at HQ — the ring starts holding the root alone. And it closes at Hadshi, the last node of the deepest level in sibling order: the last to enter the ring is the last to leave it.',
              'Check the pairings. Two walks open at the root — the preorder and the level order, one diving, one spreading. And one walk closes at the root: the postorder, whose rule holds every parent after its children.',
              'Hence the examiner’s law. Opening at the root belongs to the preorder and the level order on any tree. Closing at the root belongs to the postorder alone. And the shared closing name Hadshi — which this tree’s preorder and level order also happen to end on — is this shape’s coincidence, not a general law.',
            ],
            answer:
              'Preorder: HQ … Hadshi — the root first, the last-child road last. Postorder: Ambavane … HQ — the first child-order leaf first, the root last. Level order: HQ … Hadshi — the ring’s first resident first, the deepest level’s last node last. Preorder and level order must open at the root; the postorder alone must close there.',
          },
        ],
      },
    ],
  },
]


const lesson51: Lesson = {
  id: 'ds-tree-idea-traversal-census',
  number: '5.1',
  title: 'The Tree Idea and the Traversal Census',
  concepts: [
          'The branching idea: a node may own many children — the hierarchy arrives',
          'The tree law: n nodes carry exactly n − 1 edges (one parent each, no cycles)',
          'The vocabulary census: root, parent, child, leaf, sibling, depth, height',
          'The three general-tree traversals: preorder, postorder, level order',
          'The recursive census: a tree is a node and zero or more subtrees',
          'The inorder honesty: the inorder walk is a binary-tree census (5.2’s arrival)',
  ],
  objectives: [
          'Recite the zone census: 1 HQ, 3 zones, 8 stations = 12 nodes, 11 edges',
          'Walk the preorder: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi',
          'Walk the postorder: stations first, zones after their children, HQ last',
          'Walk the level order breadth first on chapter 4’s queue ring',
          'Read height and depth off the zone tree: height 2, the stations at depth 2',
  ],
  prerequisites: ['ds-unit-4-completion-review'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks51a,
    ...blocks51b,
    ...blocks51c,
  ],
}
/* Seat 5.2 — “Binary Trees and Their Properties”. Part A: the perfect-tree
   builder ds52PerfectTreeSvg() (the fifteen-passenger roster seated in the
   perfect binary tree of height 3 — P1 at the root, P2 and P3 at level 1,
   P4 through P7 at level 2, the eight leaves P8 through P15 all at level 3,
   with the census strip summing 1 + 2 + 4 + 8 = 15 = 2⁴ − 1) plus the FIRST
   third of the lesson: the binary constraint named (at most two children,
   named left and right, ordered), the level census walked storey by storey
   (levels 0/1/2/3 hold at most 1/2/4/8 — B01), and the perfect tree seated
   exactly (2⁴ − 1 = 15, the roster’s own size — B02). */

/* ------------------------------------------------------------------ */
/* THE PERFECT TREE — the fifteen-passenger roster seated in the       */
/* perfect binary tree of height 3: P1 alone at level 0, P2 and P3 at  */
/* level 1, P4–P7 at level 2, and the eight leaves P8–P15 all at       */
/* level 3. The left gutter pins each level’s census cap (1, 2, 4, 8); */
/* the right note pins the leaf law (all 8 leaves on the bottom        */
/* storey); the bottom strip sums the census 1 + 2 + 4 + 8 = 15 =      */
/* 2⁴ − 1. Every value pinned (B01, B02, B05).                         */
/* ------------------------------------------------------------------ */
function ds52PerfectTreeSvg(): string {
  const W = 1180
  const H = 500
  const r = 17
  const yOf = [96, 176, 256, 336]
  const xOf: number[][] = [
    [610],
    [370, 850],
    [250, 490, 730, 970],
    [190, 310, 430, 550, 670, 790, 910, 1030],
  ]
  const levelOf = [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3]
  const idxOf = [0, 0, 1, 0, 1, 2, 3, 0, 1, 2, 3, 4, 5, 6, 7]
  const cx = (k: number) => xOf[levelOf[k - 1]][idxOf[k - 1]]
  const cy = (k: number) => yOf[levelOf[k - 1]]

  const edge = (pk: number, ck: number): string => {
    const x1 = cx(pk)
    const y1 = cy(pk)
    const x2 = cx(ck)
    const y2 = cy(ck)
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const off = r + 1.5
    return (
      '<line x1="' + (x1 + ux * off).toFixed(1) + '" y1="' + (y1 + uy * off).toFixed(1) +
      '" x2="' + (x2 - ux * off).toFixed(1) + '" y2="' + (y2 - uy * off).toFixed(1) +
      '" stroke="#94a3b8" stroke-width="1.5"/>'
    )
  }

  let edges = ''
  for (let k = 2; k <= 15; k++) edges += edge(Math.floor(k / 2), k)

  let nodes = ''
  for (let k = 1; k <= 15; k++) {
    const leaf = levelOf[k - 1] === 3
    nodes +=
      '<circle cx="' + cx(k) + '" cy="' + cy(k) + '" r="' + r + '" fill="' + (leaf ? '#059669' : '#2563eb') + '"/>' +
      '<text x="' + cx(k) + '" y="' + (cy(k) + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">P' + k + '</text>'
  }

  let gutter = ''
  const caps = ['at most 1', 'at most 2', 'at most 4', 'at most 8']
  for (let i = 0; i < 4; i++) {
    gutter +=
      '<text x="16" y="' + (yOf[i] - 4) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>' +
      '<text x="16" y="' + (yOf[i] + 14) + '" font-size="12" fill="#64748b">' + caps[i] + '</text>'
  }

  const leafNote =
    '<text x="1056" y="332" font-size="12" font-weight="700" fill="#059669">the 8 leaves</text>' +
    '<text x="1056" y="348" font-size="12" fill="#334155">all at level 3</text>'

  const strip =
    '<rect x="140" y="388" width="1020" height="92" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="156" y="412" font-size="13" font-weight="700" fill="#1e293b">THE CENSUS — 1 + 2 + 4 + 8 = 15 = 2⁴ − 1</text>' +
    '<text x="156" y="434" font-size="12" fill="#1e293b">level 0 holds 1 · level 1 holds 2 · level 2 holds 4 · level 3 holds 8 — every level completely full</text>' +
    '<text x="156" y="452" font-size="12" fill="#334155">the roster’s fifteen passengers seated exactly — the perfect tree of height 3, the fullest shape there is</text>' +
    '<text x="156" y="470" font-size="12" fill="#334155">all 8 leaves sit at level 3, one per seat of the full bottom storey — the leaf census at its ceiling</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The perfect binary tree of height 3 seating the fifteen-passenger roster: P1 at the root on level 0, P2 and P3 on level 1, P4 through P7 on level 2, and the eight leaves P8 through P15 all on level 3, every level completely full; the left gutter pins each level’s cap of 1, 2, 4 and 8 nodes, and the census strip sums 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 with all eight leaves at level 3." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The perfect tree of height 3 — the fifteen-passenger roster seated exactly</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Every level completely full: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 nodes — the level census at its ceiling on every storey.</text>' +
    gutter +
    edges +
    nodes +
    leafNote +
    strip +
    '</svg>'
  )
}

export const blocks52a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 5.1 ended with a promise left on the platform. Do you remember the zone hierarchy? Headquarters sat at the root. Three zones sat beneath it. The eight stations sat at the leaves. You learned to read that tree three ways. The preorder speaks the root first. The postorder speaks the root last. The level order queues storey by storey. But a fourth walk was confessed missing: the **inorder**, the walk that visits the left branch, then the node, then the right branch. On a general tree that confession was honest. A node with five children has no obvious middle to visit between them. It has no named left or right to frame the question. The inorder needed a world in which every node owned exactly two named subtrees. This lesson builds that world. Take it one small step at a time. Ready? Let us go.',
  },
  {
    kind: 'para',
    text: 'The whole lesson narrows to one rule. A **binary tree** is a tree in which every node owns at most two children. Two is the limit. And the two possibilities are not a crowd but a named pair of seats: the **left child** and the **right child**. The naming is structure, not decoration. Try a tiny scene. A node whose left child is one passenger and whose right child is another is one binary tree. Swap the two passengers and you have drawn a different one — same nodes, same edges, different tree. Order is part of the contract. The binary tree is the first shape in this book whose children carry addresses of their own. Those two addresses — left and right — are about to do all of the work. Keep the two seats in mind. Every law in this lesson comes back to them.',
  },
  {
    kind: 'para',
    text: 'Why narrow the world to two? Because two is the smallest branching factor that still branches. It is also the smallest that can carry order. With one child per node there is no structure at all. That is a list, and chapter 3 already owns it. You already know that shape well. With two, a node can divide the world into “this side” and “that side”. A tree full of such divisions can index and search. The binary search tree of lesson 5.3 is exactly that: a tree whose left side means “smaller” and whose right side means “larger”. Every census in this lesson falls out of the two-child rule by doubling. The railway world rides along as always — the fifteen-passenger roster and the eight stations are the counts this lesson seats. By the end, the roster will sit in a tree that looks measured for it. Watch it happen.',
  },
  { kind: 'heading', text: 'The binary rule — two children, named and ordered' },
  {
    kind: 'para',
    text: 'Now define the shape precisely. A **binary tree** is either the **empty tree** — no nodes at all — or it is a node together with an ordered pair of binary trees: a **left subtree** and a **right subtree**, each of which may itself be empty. Yes, the empty tree counts as a binary tree. The recursion that follows will lean on that honesty. The node is the parent of its left child when that seat is filled, and of its right child when it is. Either seat may stand empty while the other is filled. That lopsidedness is real structure. Picture a node with a left child and no right child. Now picture the same node with a right child and no left child. Those are two different binary trees. A general tree, seeing only “one child”, would call them the same shape. The binary tree is more careful than that. That care is what the walks of this lesson will need.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'binary tree', def: 'Either the empty tree, or a node with an ordered pair of binary subtrees — a left subtree and a right subtree, each possibly empty. Every node owns at most two children, and the two seats have names.' },
      { term: 'left child', def: 'The node sitting in the first of a parent’s two named seats — drawn on the left in every figure of this book, and held in the node’s left link.' },
      { term: 'right child', def: 'The node sitting in the second seat, drawn on the right. One lone right child with an empty left seat is a different tree from one lone left child.' },
      { term: 'left subtree', def: 'The entire binary tree hanging under the left child’s seat — that child and all its descendants. It is the recursion’s first branch.' },
      { term: 'right subtree', def: 'The entire binary tree hanging under the right seat. It is the recursion’s second branch — walked second in every walk of this lesson.' },
      { term: 'empty tree', def: 'The binary tree with no nodes at all. It is the base case of every binary-tree recursion, and the reason the “at most two” laws hold without exceptions.' },
      { term: 'ordered structure', def: 'A shape in which positions carry meaning. The binary tree’s two children form an ordered pair, so trading a filled left seat for a filled right seat produces a different tree.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the binary tree — at most two, named and ordered',
    text: 'A tree is said to be a binary tree if every node owns at most two children and the two seats are named: a left child and a right child. Each seat may be filled or empty on its own. So a node takes one of four shapes — no children, left only, right only, or both. And the seats are ordered: swapping two filled seats produces a different tree. In five-year-old words: every node is a parent with just two named chairs, left and right. Either chair may sit empty. But swap who sits in them and you have drawn a different tree. Lesson 5.1’s general tree asked “how many children?”. The binary tree asks the sharper question: “which child, in which seat?”. That sharper question is what makes this lesson’s inorder walk meaningful. And it is what will let lesson 5.3’s search tree say “smaller keys left, larger keys right”.',
  },
  {
    kind: 'para',
    text: 'The drawing of a node follows chapter 3’s craft directly. A linked-list record was a payload plus links. A binary-tree node is that same record, except it carries two links instead of one: a left link and a right link. Each link is either null or aimed at a child. Two links instead of one — that is the only change. In the railway’s world, a passenger record with two links is a binary-tree node. The tree is the shape the links draw. An empty seat is a null link. The empty tree is the null pointer itself. Now count the links honestly. There are more of them than the tree seems to need. Every leaf wastes two. A tree full of leaves wastes plenty. Lesson 5.5 will put those wasted links to work. This lesson will not spoil how.',
  },
  {
    kind: 'para',
    text: 'Now for the first census. Every other law in this lesson stands on it. Lesson 5.1 pinned the vocabulary of levels. Level 0 is the root’s storey. Level 1 is the root’s children. Level 2 is their children, and so on down. The stations of the zone tree sat at level 2. Now count the storeys one by one. Ask the binary tree the census question: how many nodes can each level hold? Level 0 is capped at one, because a tree has one root. Level 1 is capped at two, because the root owns exactly two seats. Level 2 is capped at four, because each of the level-1 nodes owns two seats of its own. Level 3 caps at eight by the same compounding. Do you see the pattern already? Every storey can at most double the one above it. That is because every node sends down at most two children.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LEVEL CENSUS — level i holds at most 2ⁱ nodes',
    text: 'Level 0 holds at most 1. Level 1 holds at most 2. Level 2 holds at most 4. Level 3 holds at most 8. And so on forever: level i of a binary tree holds at most 2ⁱ nodes. The proof is one induction. If level i − 1 holds at most 2ⁱ⁻¹ nodes, and each of those nodes owns at most two seats, then level i holds at most 2 · 2ⁱ⁻¹ = 2ⁱ. The doubling is the branching factor made visible. Each storey can be at most twice the storey above it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the level census storey by storey',
    steps: [
      'Take a binary tree filling up seat by seat, and start at the top: level 0 holds exactly 1 node, never more, because a tree has exactly one root.',
      'So, level 1: the root owns two named seats, so at most 2 nodes can sit there — one per seat, left and right.',
      'Now, level 2: each of those at-most-2 nodes owns two seats of its own, so the storey holds at most 2 × 2 = 4 nodes.',
      'Check level 3 the same way: at most 2 × 4 = 8 nodes — the ceiling of the fourth storey from the top.',
      'Hence the census doubles by storey — 1, 2, 4, 8 across the first four — and level i holds at most 2ⁱ nodes: the branching factor two, compounded downward.',
    ],
    answer: 'Levels 0, 1, 2 and 3 hold at most 1, 2, 4 and 8 nodes — each storey at most double the one above it, because every node owns at most two seats.',
  },
  {
    kind: 'para',
    text: 'Stare at the census until the number doing the work shows itself. That number is two. The caps 1, 2, 4, 8 are the branching factor compounded storey by storey. One node begets at most two. Two beget at most four. Four beget at most eight. Chapter 1 met this same two from the other direction. Binary search halved a sorted manifest’s window step by step, and the number of halvings it could afford was a logarithm. Doubling downward and halving upward are one ladder climbed from opposite ends. So it should surprise nobody that the logarithm returns later in this lesson, as the law of how short a tree can stand. The level census is the doubling. The height law will be its shadow.',
  },
  { kind: 'heading', text: 'The perfect tree — the roster seated exactly' },
  {
    kind: 'para',
    text: 'Fill every storey to its cap at once, and a shape falls out. A **perfect binary tree** is a binary tree in which every level is completely full. No empty seat anywhere above the deepest storey. The deepest storey itself is full from end to end. So the perfect tree of height 3 holds 1 + 2 + 4 + 8 nodes across levels 0 through 3. That sum is 15. Say it slowly with me: 1 + 2 + 4 + 8. Fifteen. The chapter’s railway world carries a roster of exactly fifteen passengers. Call them P1 through P15 — the tags this lesson’s figures will use. Here is the lovely part. The perfect tree of height 3 was measured for the roster. Every passenger seated. No seat left over. No storey deeper than the census allows.',
  },
  {
    kind: 'equation',
    latex: '1 + 2 + 4 + 8 = 2^4 - 1 = 15',
    note: 'The perfect tree of height 3: the level caps summed. The geometric sum lands one short of the next power of two, and one short of 16 is exactly the roster’s fifteen.',
  },
  {
    kind: 'para',
    text: 'The identity deserves a slow walk, because it is the census in one line. Sum the powers of two from 2⁰ to 2³ and the answer is 2⁴ − 1. Each full level doubles the running total and adds one. The running total never quite catches the next power. The arithmetic holds at every height: a perfect tree of height h holds 2ʰ⁺¹ − 1 nodes. Check it against the small heights until it feels inevitable. Height 0 holds the lone root, 2¹ − 1 = 1. Height 1 holds 3 = 2² − 1. Height 2 holds 7 = 2³ − 1. Height 3 holds the roster’s fifteen, 2⁴ − 1. The perfect tree is the level census with every cap achieved at once. It is the fullest shape a binary tree of that height can be — no room for one node more.',
  },
  {
    kind: 'formula',
    name: 'The perfect census',
    latex: '2^{h+1} - 1',
    note: 'A perfect binary tree of height h holds 2ʰ⁺¹ − 1 nodes. Height 3: 2⁴ − 1 = 15, exactly the fifteen-passenger roster. The perfect tree is the maximum node count at every level, all at once.',
  },
  {
    kind: 'figure',
    caption: 'The fifteen-passenger perfect tree of height 3. P1 sits at the root on level 0. P2 and P3 sit at level 1. P4 through P7 sit at level 2. The eight leaves P8 through P15 all sit at level 3. Every level is completely full: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 nodes. The left gutter pins each storey’s census cap. The strip below sums the census and names the leaf law the next section walks.',
    svg: ds52PerfectTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure storey by storey, the way the census demands. P1 rides the root alone on level 0. P2 and P3 fill level 1’s two seats — P2 on the left, P3 on the right. The order already matters here, since swapping them makes a different tree. P4 through P7 fill level 2’s four seats. P8 through P15 fill level 3’s eight. Now notice what the bottom storey is. Eight leaves. Every one of them at the same depth. No leaf anywhere else in the drawing. The perfect tree is the only shape in which all the leaves sit on one full storey. A later section pins that eight as the ceiling on leaves that any height-3 tree can reach. This tree reaches it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Seat the roster in the perfect tree',
    steps: [
      'Take the fifteen-passenger roster, and take the empty perfect frame of height 3. Fifteen seats, no more and no less.',
      'So, seat the head of the roster first. P1 takes level 0’s single seat. That is the root of the whole shape.',
      'Now, level 1. P2 takes the left seat. P3 takes the right. The two named positions are filled in roster order, left first.',
      'Check level 2. P4 through P7 take the four seats, left to right. Remember that left-to-right fill: this lesson’s array representation will later turn it into an address.',
      'Hence level 3. P8 through P15 take the eight seats, left to right. And the seating is exact: 1 + 2 + 4 + 8 = 15. No seat free. No passenger standing.',
    ],
    answer: 'The seating is exact — every level full, all fifteen passengers placed, and the eight leaves P8 through P15 all sharing the bottom storey.',
  },
  {
    kind: 'table',
    caption: 'The level census and the roster’s seating — each storey’s ceiling, the perfect tree’s fill, and the running total. The cumulative column is the census summed: 1, 3, 7, 15. Each total sits one short of the next power of two.',
    head: ['Level', 'At most $2^i$ nodes', 'The perfect tree seats', 'Cumulative capacity'],
    rows: [
      ['0', '1', '1 — P1 at the root', '1'],
      ['1', '2', '2 — P2 left, P3 right', '1 + 2 = 3'],
      ['2', '4', '4 — P4 through P7', '3 + 4 = 7'],
      ['3', '8', '8 — P8 through P15', '7 + 8 = 15 = 2⁴ − 1'],
    ],
  },
  {
    kind: 'para',
    text: 'The cumulative column is the quiet hero of the table. After level 0 the tree holds at most 1 node. After level 1, at most 3. After level 2, at most 7. After level 3, at most 15. Each total sits one short of the next power of two, because each storey doubles the total and then adds one. Those cumulative ceilings are the entire arsenal for this lesson’s next question. Given a count of nodes, how many levels must the tree have? The seven-berth ceiling on levels 0 through 2 is about to become the reason no arrangement can seat the fifteen-passenger roster in a height-2 tree. Count first. Shape second.',
  },
  {
    kind: 'para',
    text: 'And that is the question the perfect tree begs. The roster seated exactly — but could it have seated shallower? Could fifteen nodes stand in a tree of height 2? Or does the count itself force level 3 to open? The perfect tree is the fullest shape, and fullness is height’s enemy. Piling nodes sideways fills levels before it digs new ones. The next section turns that intuition into a law — the height law. It uses the arithmetic that examination papers quote. Then it shows a witness of the law biting even one passenger short of the roster.',
  },
]

/* Seat 5.2 — “Binary Trees and Their Properties”. Part B: the array-map
   builder ds52ArrayMapSvg() (the complete tree of ten nodes beside its
   array of ten cells — node 4’s children at cells 8 and 9, node 9’s parent
   at cell 4, the last leaf at cell 10 with ghost berths 11–15 unborn; the
   address laws parent ⌊i/2⌋, children 2i and 2i + 1; the heap’s doorstep
   named) plus the MIDDLE third of the lesson: the height law derived and
   applied twice (⌈log₂ 16⌉ − 1 = 3; the 8 stations force ⌈log₂ 9⌉ − 1 = 3 —
   B03), the minimum-height witness 7 < 14 ≤ 15 = 7 + 8 (B04), the leaf
   census ≤ 2ʰ (B05), the full/complete census (B06) and the array
   representation (B07). */

/* ------------------------------------------------------------------ */
/* THE ARRAY MAP — the complete tree of ten nodes (levels 0–2 full,   */
/* level 3 filled left to right: nodes 8, 9, 10 present, ghost berths  */
/* 11–15 dashed and unborn) beside its array of ten gap-free cells.    */
/* Blue rings pair node 4 with its children at cells 8 and 9; a       */
/* violet ring pairs node 9 with its parent at cell 4; an amber ring   */
/* pairs node 5 with the last leaf at cell 10 (2·5 + 1 = 11 lies       */
/* beyond n = 10). The panel below states the address laws — the      */
/* heap’s address, chapter 6’s doorstep (B07).                        */
/* ------------------------------------------------------------------ */
function ds52ArrayMapSvg(): string {
  const W = 1000
  const H = 580
  const r = 17
  const nx: number[] = [0, 387, 217, 557, 132, 302, 472, 642, 90, 175, 260]
  const ny: number[] = [0, 80, 150, 150, 220, 220, 220, 220, 290, 290, 290]
  const ghostX = [345, 430, 515, 600, 685]
  const ghostNum = [11, 12, 13, 14, 15]
  const ghostParent = [5, 6, 6, 7, 7]
  const gy = 290

  const edgeBetween = (x1: number, y1: number, x2: number, y2: number, dashed: boolean): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const off = r + 1.5
    return (
      '<line x1="' + (x1 + ux * off).toFixed(1) + '" y1="' + (y1 + uy * off).toFixed(1) +
      '" x2="' + (x2 - ux * off).toFixed(1) + '" y2="' + (y2 - uy * off).toFixed(1) +
      '" stroke="#94a3b8" stroke-width="' + (dashed ? '1' : '1.5') + '"' + (dashed ? ' stroke-dasharray="4 3"' : '') + '/>'
    )
  }

  let edges = ''
  for (let k = 2; k <= 10; k++) edges += edgeBetween(nx[Math.floor(k / 2)], ny[Math.floor(k / 2)], nx[k], ny[k], false)
  for (let g = 0; g < 5; g++) edges += edgeBetween(nx[ghostParent[g]], ny[ghostParent[g]], ghostX[g], gy, true)

  let nodes = ''
  for (let k = 1; k <= 10; k++) {
    nodes +=
      '<circle cx="' + nx[k] + '" cy="' + ny[k] + '" r="' + r + '" fill="#2563eb"/>' +
      '<text x="' + nx[k] + '" y="' + (ny[k] + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + k + '</text>'
  }
  let ghosts = ''
  for (let g = 0; g < 5; g++) {
    ghosts +=
      '<circle cx="' + ghostX[g] + '" cy="' + gy + '" r="' + r + '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<text x="' + ghostX[g] + '" y="' + (gy + 4.5) + '" text-anchor="middle" font-size="12.5" fill="#94a3b8">' + ghostNum[g] + '</text>'
  }

  const ring = (k: number, color: string): string =>
    '<circle cx="' + nx[k] + '" cy="' + ny[k] + '" r="22" fill="none" stroke="' + color + '" stroke-width="2"/>'
  const rings = ring(4, '#2563eb') + ring(9, '#7c3aed') + ring(5, '#d97706')

  let gutter = ''
  const levelY = [80, 150, 220, 290]
  for (let i = 0; i < 4; i++) {
    gutter += '<text x="16" y="' + (levelY[i] + 4) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>'
  }

  let cells = ''
  for (let k = 1; k <= 10; k++) {
    const x = 94 + (k - 1) * 82
    const fill = k === 4 ? '#7c3aed' : k === 8 || k === 9 ? '#2563eb' : k === 10 ? '#d97706' : '#e2e8f0'
    const ink = fill === '#e2e8f0' ? '#1e293b' : '#ffffff'
    cells +=
      '<rect x="' + x + '" y="366" width="74" height="40" rx="6" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x + 37) + '" y="391" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + ink + '">P' + k + '</text>' +
      '<text x="' + (x + 37) + '" y="424" text-anchor="middle" font-size="12" fill="#64748b">' + k + '</text>'
  }

  const panel =
    '<rect x="94" y="452" width="812" height="108" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="110" y="474" font-size="13" font-weight="700" fill="#1e293b">THE ADDRESS ARITHMETIC — parent(i) = ⌊i/2⌋ · left child = 2i · right child = 2i + 1</text>' +
    '<text x="110" y="494" font-size="12" fill="#1e293b">blue — the children law: node 4 → cells 8 and 9 · violet — the parent law: node 9 → cell 4</text>' +
    '<text x="110" y="514" font-size="12" fill="#334155">amber — the last leaf: node 5 → cell 10 · the would-be right child 2·5 + 1 = 11 lies beyond n = 10</text>' +
    '<text x="110" y="534" font-size="12" fill="#334155">the left-to-right fill keeps the cells gap-free — the arithmetic would break on a gap</text>' +
    '<text x="110" y="552" font-size="12" fill="#64748b">this address is the heap’s address — chapter 6’s doorstep named</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="A complete binary tree of ten nodes beside its array of ten cells: the tree fills level by level left to right, with dashed ghost circles marking the five unborn berths of the last level; the array holds cells one through ten gap-free; a blue ring marks node four whose children sit at cells eight and nine; a violet ring marks node nine whose parent sits at cell four; an amber ring marks node five whose left child sits at cell ten while cell eleven lies beyond the count; the panel states the address laws parent i equals floor of i over two, and children at 2 i and 2 i plus one." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The complete tree and its array — one address, no pointers</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">A complete tree of ten nodes fills level by level, left to right — so the nodes pack into cells 1 through 10 with no gaps, and kinship becomes arithmetic.</text>' +
    gutter +
    edges +
    ghosts +
    nodes +
    rings +
    '<text x="712" y="286" font-size="12" fill="#64748b">ghost berths — the fill stops at n = 10</text>' +
    '<text x="712" y="304" font-size="12" fill="#64748b">the last level fills left to right</text>' +
    '<text x="94" y="352" font-size="13" font-weight="700" fill="#1e293b">THE ARRAY — cells 1 through 10, packed gap-free</text>' +
    cells +
    panel +
    '</svg>'
  )
}

export const blocks52b: Block[] = [
  { kind: 'heading', text: 'The height law — fifteen nodes force height 3' },
  {
    kind: 'para',
    text: 'The perfect tree raises the question every count asks: how short can a tree stand? Height, pinned in lesson 5.1, is the length of the longest root-to-leaf path, measured in edges. The zone tree stood at height 2. Why? Its longest walk from headquarters to a station crossed two edges. A tree of height 2 spans levels 0, 1 and 2. The level census caps those three storeys at 1, 2 and 4 nodes. That is seven berths in all. Fifteen passengers cannot sit in seven berths. Seven berths, fifteen passengers — the arithmetic itself refuses. It does not matter how cleverly the reservation clerk arranges the seating. The count itself forbids it. Turning that refusal into a general law is this section’s work. The law’s tool is the derivation.',
  },
  {
    kind: 'derivation',
    title: 'The height law — from the level census to the logarithm',
    statement: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. The proof caps what a short tree can hold, then turns the cap around.',
    steps: [
      {
        label: 'Cap a short tree',
        formula: 'n \\le 2^0 + 2^1 + \\cdots + 2^h = 2^{h+1} - 1',
        explanation: 'A tree of height h spans levels 0 through h. The level census caps level i at 2ⁱ nodes. Sum the caps — the same geometric sum that seated the roster. A height-h tree holds at most 2ʰ⁺¹ − 1 nodes.',
      },
      {
        label: 'Add one to both sides',
        formula: 'n + 1 \\le 2^{h+1}',
        explanation: 'The “minus one” is the geometric sum’s signature. Add one to each side and it cancels. What is left on the right is a clean power of two.',
      },
      {
        label: 'Take logarithms',
        formula: '\\log_2(n + 1) \\le h + 1',
        explanation: 'The logarithm base two is an increasing function, so the inequality survives the change. And the logarithm of a power of two is exactly its exponent.',
      },
      {
        label: 'Round up, then subtract one',
        formula: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
        explanation: 'Height is a whole number, so it must clear the ceiling of the bound. The smallest lawful height for n nodes is ⌈log₂(n + 1)⌉ − 1. No arrangement of the nodes beats it.',
      },
    ],
    result: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. For the fifteen-passenger roster: ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. For the eight stations: ⌈log₂ 9⌉ − 1 = 3.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HEIGHT LAW — n nodes force height ⌈log₂(n + 1)⌉ − 1',
    text: 'Height counts edges on the longest root-to-leaf path. So a tree of height h spans levels 0 through h — at most 2⁰ + 2¹ + … + 2ʰ = 2ʰ⁺¹ − 1 nodes by the level census. Now turn the cap around: n nodes force height at least ⌈log₂(n + 1)⌉ − 1. For the fifteen-passenger roster, ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. The perfect tree achieves it, so 3 is not just a floor but the exact minimum. For the eight stations, ⌈log₂ 9⌉ − 1 = 3 as well. Even the stations alone need height 3.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Apply the height law twice',
    steps: [
      'Take the roster’s fifteen nodes first. The law demands height at least ⌈log₂(15 + 1)⌉ − 1 = ⌈log₂ 16⌉ − 1.',
      'So, evaluate the ceiling. 16 is exactly 2⁴, so log₂ 16 = 4 exactly. And the demand is 4 − 1 = 3.',
      'Now, take the eight stations instead. The law demands ⌈log₂(8 + 1)⌉ − 1 = ⌈log₂ 9⌉ − 1.',
      'Check that ceiling. 8 < 9 ≤ 16 means 3 < log₂ 9 ≤ 4, so ⌈log₂ 9⌉ = 4. And the demand is again 4 − 1 = 3.',
      'Hence both counts sit in the same band. Eight through fifteen nodes all need level 3 to open. Why? Seven berths fit in levels 0 through 2, and fifteen fill levels 0 through 3 exactly. The stations and the full roster share the minimum.',
    ],
    answer: 'Fifteen nodes force height ⌈log₂ 16⌉ − 1 = 3; the eight stations force ⌈log₂ 9⌉ − 1 = 3 — the same minimum, three edges of height.',
  },
  {
    kind: 'formula',
    name: 'The height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. Fifteen nodes force 3. The eight stations force 3 too. The perfect tree of height 3 achieves the floor exactly.',
  },
  {
    kind: 'para',
    text: 'The band deserves its own witness, because examination papers love its boundary. So ask about fourteen nodes — one passenger short of the roster. Could a height-2 tree ever hold them? Levels 0 through 2 cap at 1 + 2 + 4 = 7 berths, and 7 < 14. No arrangement seats fourteen at height 2. Levels 0 through 3 cap at 15 = 7 + 8, and 14 ≤ 15. So height 3 suffices, with a berth to spare. The chain 1 + 2 + 4 = 7 < 14 ≤ 15 = 7 + 8 is the minimum-height witness in one line. Level 3 is needed even one passenger short of the roster. One passenger fewer changes nothing here. The same arithmetic shows where the band starts. Seven nodes fit exactly at height 2 — the perfect tree 1 + 2 + 4. But the eighth node has nowhere lawful to sit except level 3. That is why the eight stations and the fifteen-passenger roster were forced to the same minimum in the illustration above.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The logarithm returns',
    text: 'Chapter 1 halved a sorted coach to find a berth. The height law is the same ladder read from the bottom. A tree of height h can hold at most 2ʰ⁺¹ − 1 nodes, so n nodes need about log₂ n of height. The ⌈log₂(n + 1)⌉ − 1 form is that “about” made honest for whole-numbered heights. The logarithm that priced binary search’s probes now prices a tree’s levels. And when lesson 5.3 grows the roster into a binary search tree, the height law will price its searches too. A search walks one edge per comparison, so the height is the search cost. Tall trees search slowly. That is why the chapter will care so much about balance.',
  },
  {
    kind: 'table',
    caption: 'The height law’s band around the roster — each count’s forced minimum height. Seven nodes fit at height 2. Eight through fifteen all need height 3. The perfect tree of height 3 seats fifteen exactly.',
    head: ['Nodes n', 'The law ⌈log₂(n + 1)⌉ − 1', 'Minimum height'],
    rows: [
      ['7', '⌈log₂ 8⌉ − 1 = 3 − 1 = 2', '2 — the perfect tree 1 + 2 + 4'],
      ['8', '⌈log₂ 9⌉ − 1 = 4 − 1 = 3', '3 — the eighth node needs level 3'],
      ['14', '⌈log₂ 15⌉ − 1 = 4 − 1 = 3', '3 — the witness 7 < 14 ≤ 15'],
      ['15', '⌈log₂ 16⌉ − 1 = 4 − 1 = 3', '3 — the perfect tree achieves it'],
    ],
  },
  { kind: 'heading', text: 'Leaves, full trees and complete trees' },
  {
    kind: 'para',
    text: 'The first census counted nodes. This second census counts the ends of the lines. A **leaf** is a node with no children at all — both links null in the linked representation. In the roster’s perfect tree, the leaves are the eight passengers P8 through P15 on the bottom storey. Now ask: how many leaves can a binary tree of height h carry? The deepest storey, level h, is capped at 2ʰ seats. The perfect tree puts a leaf in every one of them, so 2ʰ is certainly reachable. Can anything beat it? No — that is the leaf census. Its proof is the same recursion the whole lesson has been building.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LEAF CENSUS — at most 2ʰ leaves at height h',
    text: 'A binary tree of height h carries at most 2ʰ leaves. The induction runs on the root. Its left and right subtrees each have height at most h − 1. So each carries at most 2ʰ⁻¹ leaves. Together they carry at most 2 · 2ʰ⁻¹ = 2ʰ. Height 3 caps the leaf count at 8. The perfect fifteen-node tree reaches the cap exactly. Its eight leaves all sit at level 3, one per seat of the full bottom storey.',
  },
  {
    kind: 'formula',
    name: 'The leaf census',
    latex: '\\text{leaves} \\le 2^h',
    note: 'A binary tree of height h carries at most 2ʰ leaves. Height 3 caps the count at 8, and the perfect tree’s eight leaves all sit at level 3.',
  },
  {
    kind: 'para',
    text: 'The perfect tree also lets you audit the census. The audit is worth doing once, because examinations ask it in exactly this form. The fifteen nodes split into 8 leaves and 7 internal nodes. Every node is one or the other, so 15 − 8 = 7. Every internal node of the perfect tree carries exactly two children. So the child links number 2 × 7 = 14. And 14 is exactly the edge count the tree law of lesson 5.1 demanded: n nodes carry n − 1 edges, and 15 − 1 = 14. The level census, the leaf census and the tree law all agree on the same drawing. Three laws, one shape, no remainder. Lovely, is it not?',
  },
  {
    kind: 'terms',
    items: [
      { term: 'leaf', def: 'A node with no children at all — both links null in the linked representation. The end of a line. A binary tree of height h carries at most 2ʰ leaves.' },
      { term: 'internal node', def: 'A node with at least one child — any node that is not a leaf. In the perfect tree of height 3, the 7 nodes of levels 0 through 2.' },
      { term: 'full binary tree', def: 'A binary tree in which every node carries either zero children or two. No node owns exactly one child. Every internal node of the roster’s perfect tree obeys it.' },
      { term: 'complete binary tree', def: 'A binary tree in which every level is completely filled except possibly the last. The last fills strictly left to right. This is the shape the array representation packs gap-free.' },
      { term: 'perfect binary tree', def: 'A binary tree in which every level is completely filled — both full and complete at once. Height 3 holds 2⁴ − 1 = 15 nodes, all leaves at level 3.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The census words — full, complete, perfect',
    text: 'A binary tree is said to be full if every node carries 0 or 2 children, never one. A binary tree is said to be complete if every level is filled except possibly the last, and the last fills strictly left to right — the packing shape. A binary tree is said to be perfect if every level is completely filled — both laws at once. In five-year-old words: full is a law about nodes, complete is a law about levels, and perfect is both together. The roster’s fifteen-node tree is perfect, therefore full and complete. But the three words are independent. A complete tree need not be full. A full tree need not be complete. And the examination’s favourite question is exactly the one that swaps them.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The full/complete swap — the standing trap',
    text: 'A complete tree of ten nodes carries a node with exactly one child. The tenth node is the left child of node 5. Node 5’s right seat stays empty. So the tree is complete, but not full. Now turn it around. Picture a root whose left child owns two children, while the right child is a leaf. Every node has 0 or 2, so it is full. But its last level is not filled left to right, so it is not complete. Only the perfect tree is guaranteed both. So when an examination option says “complete, therefore full”, check the last level’s right edge before you believe it.',
  },
  {
    kind: 'para',
    text: 'Of the three words, complete is the one about to earn a salary. The left-to-right fill means a complete tree has no gaps. Every level is solid, except possibly the last. The last is packed from its left edge. That gap-free solidity is exactly what an array needs. Chapter 2 taught that an array’s power is its computed addresses. Computed addresses need a packing rule with no holes. A complete binary tree of n nodes, seated level by level and left to right into cells 1 through n, gives the whole tree an address arithmetic. The next section writes it down.',
  },
  { kind: 'heading', text: 'The array representation — the complete tree’s address' },
  {
    kind: 'para',
    text: 'Seat a complete tree in an array. The root takes cell 1. Its children take cells 2 and 3. Level 2 takes cells 4 through 7. Level 3 takes cells 8 onward, as far as the count reaches. Always level by level. And within each level, strictly left to right. The complete shape guarantees the packing never gaps. A tree of n nodes occupies exactly cells 1 through n. Cell 0 sits unused, because the arithmetic prefers a root at 1. Once the seating is fixed, kinship stops being pointers and becomes arithmetic. Kinship means family: parent, child, sibling. The children of the node in cell i sit at cells 2i and 2i + 1. Its parent sits at cell ⌊i/2⌋. One doubling or one halving, and the family is found.',
  },
  {
    kind: 'formula',
    name: 'The array address of a complete tree',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Node i’s parent sits at ⌊i/2⌋. Its children sit at 2i and 2i + 1. Check it: node 4’s children sit at 8 and 9, and node 9’s parent sits at 4. This is the heap’s address — chapter 6’s doorstep.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Walk the array arithmetic',
    steps: [
      'Take the complete tree of the first ten passengers, P1 through P10, seated level by level, left to right, into cells 1 through 10. The left-to-right fill leaves no gap.',
      'So, find node 4’s children by the law. Left child at 2 · 4 = 8. Right child at 2 · 4 + 1 = 9. The siblings sit in adjacent cells, as siblings always do.',
      'Now, find node 9’s parent: ⌊9/2⌋ = 4. And the arithmetic is its own check. Since 9 = 2 · 4 + 1, node 9 is the right child of node 4.',
      'Check the tree’s right edge. Node 5’s left child is 2 · 5 = 10, which exists. But the right child 2 · 5 + 1 = 11 would land beyond n = 10. That is the left-to-right fill made visible as arithmetic.',
      'Hence every kinship question is one multiplication or one halving. Parent, children, siblings — no links walked, no pointers stored. The address is the relationship.',
    ],
    answer: 'Node 4 → children at cells 8 and 9; node 9 → parent at cell 4; node 5 → left child at cell 10, right child absent (2 · 5 + 1 = 11 lies beyond n = 10) — the complete tree’s whole kinship in three arithmetic facts.',
  },
  {
    kind: 'figure',
    caption: 'The complete tree of ten nodes beside its array of ten cells. The last level fills left to right — nodes 8, 9 and 10 present, the ghost berths 11 through 15 unborn — so the cells pack gap-free. Blue pairs node 4 with its children at cells 8 and 9. Violet pairs node 9 with its parent at cell 4. Amber marks the last leaf, node 5’s left child at cell 10, with 2 · 5 + 1 = 11 beyond the count. The panel states the address laws: parent ⌊i/2⌋, children 2i and 2i + 1 — the heap’s doorstep.',
    svg: ds52ArrayMapSvg(),
  },
  {
    kind: 'para',
    text: 'The arithmetic is honest only because the tree is complete. Watch the law break before you trust it. Suppose a gap sat in the middle of the seating — say cell 9 empty, its node stored further along. The children of node 4 would still compute to cells 8 and 9. But cell 9 would hold nothing. A computed address would point at a hole. The doubling law works because the packing is dense. The k-th node of any level always lands at the same computed cell, so the address never lies. A general binary tree is ragged and gapped. It cannot be seated this way without wasting cells or breaking the arithmetic. That is why the linked representation remains the honest home for the general shape. The two doors of chapters 2 and 3 divide the binary-tree world between them. Complete trees live in arrays. Everything else lives in links.',
  },
  {
    kind: 'para',
    text: 'This address has a name waiting one chapter ahead. A **heap** — chapter 6’s structure — is a complete binary tree stored in exactly this array, with one extra law inside each node: a parent’s payload outranks its children’s. The parent, children and sibling addresses this section computed are the heap’s entire navigation system. No pointers to follow. Just arithmetic. Chapter 6 will build the railway’s priority queue on this doorstep. That is the waitlist that always serves the most urgent passenger first. And its speed will ride this lesson’s laws. A complete tree of fifteen nodes stands at height 3, so every root-to-leaf walk is three edges long. The structure lesson 4.2’s queue had to scan end to end now meets the shape that beats the scan. Urgent first, always — that is the heap’s promise.',
  },
  {
    kind: 'para',
    text: 'So the complete tree is the array’s shape, and the perfect tree is its fullest case. Both are short. The height law said fifteen nodes need only reach level 3, and the complete packing achieves exactly that. But nothing in the binary tree’s definition enforces shortness. The same fifteen nodes can be hung as one long chain. Every node a single right child. Fifteen levels deep. And the height law will not complain, because it was only ever a floor. The next section draws that tallest shape. It names the structure the chain has been in disguise all along. And it closes the lesson with the three walks that read any binary tree aloud.',
  },
]

/* Seat 5.2 — “Binary Trees and Their Properties”. Part C: the LAST third —
   the skew witness (a chain of n nodes has height n − 1; the 15-node chain
   stands at 14 against the floor of 3 — B08), the three binary walks
   pre/in/post, one recursion with the visit moved (B09), the GATE S4 lens
   (B10), the close (the doorstep to 5.3’s BST), the quiz (pinned key
   [0, 3, 1, 4, 1]) and the exercises (6 questions across L1/L2/L3) — plus
   the two SOLUTION builders: ds52LevelCensusSvg() (the level census plate
   1/2/4/8 with the cumulative capacities 1/3/7/15) and ds52SkewWitnessSvg()
   (the chain of fifteen nodes, height n − 1 = 14). */

/* ------------------------------------------------------------------ */
/* THE LEVEL CENSUS PLATE (solution figure) — the four storeys’ caps   */
/* as filled slot rows: 1, 2, 4 and 8 seats, left-packed like the     */
/* complete tree’s fill; the right column carries the caps and the    */
/* cumulative capacities 1, 3, 7 and 15 = 2⁴ − 1; the bottom lines     */
/* name the doubling and the twelve-node witness 7 < 12 ≤ 15 = 7 + 8  */
/* (B01, B02, B03, B04).                                              */
/* ------------------------------------------------------------------ */
function ds52LevelCensusSvg(): string {
  const W = 1000
  const H = 380
  const caps = [1, 2, 4, 8]
  const notes = [
    'at most 2⁰ = 1 · cumulative 1',
    'at most 2¹ = 2 · cumulative 1 + 2 = 3',
    'at most 2² = 4 · cumulative 3 + 4 = 7',
    'at most 2³ = 8 · cumulative 7 + 8 = 15 = 2⁴ − 1',
  ]

  let rows = ''
  for (let i = 0; i < 4; i++) {
    const top = 64 + i * 72
    let slots = ''
    for (let s = 0; s < caps[i]; s++) {
      slots += '<rect x="' + (150 + s * 34) + '" y="' + top + '" width="26" height="26" rx="6" fill="#2563eb"/>'
    }
    rows +=
      '<text x="16" y="' + (top + 17) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>' +
      slots +
      '<text x="560" y="' + (top + 17) + '" font-size="12" fill="#1e293b">' + notes[i] + '</text>'
    if (i < 3) {
      rows += '<line x1="94" y1="' + (top + 44) + '" x2="940" y2="' + (top + 44) + '" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="5 4"/>'
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The level census plate: four storeys of slot rows holding at most 1, 2, 4 and 8 nodes, each row left-packed; the right column carries the caps 2⁰, 2¹, 2² and 2³ and the cumulative capacities 1, 3, 7 and 15 = 2⁴ − 1; the bottom lines name the doubling and the twelve-node witness 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8, so level 3 is needed." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The level census — at most 2ⁱ nodes at level i</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The four storeys’ caps as slot rows: 1, 2, 4 and 8 seats — each storey at most double the one above.</text>' +
    rows +
    '<text x="94" y="348" font-size="12" fill="#334155">The doubling: each storey doubles the last — 1, 2, 4, 8 — and the running total stays one short of the next power of two.</text>' +
    '<text x="94" y="368" font-size="12" fill="#64748b">Twelve nodes: 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8 — levels 0 through 2 hold only 7 berths, so the hierarchy needs level 3.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SKEW WITNESS (solution figure) — the fifteen passengers hung    */
/* as one right-hand chain: the head at level 0, the tail at level     */
/* 14, every left link null. The census panel names the height         */
/* n − 1 = 14, the height law’s floor ⌈log₂ 16⌉ − 1 = 3, the gap of   */
/* 11 levels, and the linked list in disguise — the balance problem’s  */
/* seed (B03, B08).                                                    */
/* ------------------------------------------------------------------ */
function ds52SkewWitnessSvg(): string {
  const W = 1000
  const H = 420
  const r = 15
  const px = (i: number) => 90 + (i - 1) * 58
  const py = (i: number) => 100 + (i - 1) * 19

  let chain = ''
  for (let i = 1; i < 15; i++) {
    const x1 = px(i)
    const y1 = py(i)
    const x2 = px(i + 1)
    const y2 = py(i + 1)
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const off = r + 1.5
    chain +=
      '<line x1="' + (x1 + ux * off).toFixed(1) + '" y1="' + (y1 + uy * off).toFixed(1) +
      '" x2="' + (x2 - ux * off).toFixed(1) + '" y2="' + (y2 - uy * off).toFixed(1) +
      '" stroke="#94a3b8" stroke-width="1.5"/>'
  }
  for (let i = 1; i <= 15; i++) {
    chain +=
      '<circle cx="' + px(i) + '" cy="' + py(i) + '" r="' + r + '" fill="' + (i === 15 ? '#059669' : '#2563eb') + '"/>' +
      '<text x="' + px(i) + '" y="' + (py(i) + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + i + '</text>'
  }

  const panel =
    '<rect x="76" y="284" width="470" height="104" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="92" y="306" font-size="13" font-weight="700" fill="#1e293b">THE SKEW WITNESS — 15 nodes, one chain, every node one right child</text>' +
    '<text x="92" y="328" font-size="12" fill="#1e293b">height = n − 1 = 14 — the head at level 0, the tail at level 14</text>' +
    '<text x="92" y="350" font-size="12" fill="#334155">the floor: ⌈log₂ 16⌉ − 1 = 3 — the chain stands 11 levels above it</text>' +
    '<text x="92" y="372" font-size="12" fill="#334155">read top to bottom — the linked list, the balance problem’s seed</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The skew witness: fifteen circular nodes in a right-hand chain, each node the single right child of the one above, the head at level 0 and the tail at level 14; the census panel states height n minus 1 equals 14, the height law’s floor of 3 for fifteen nodes, the gap of 11 levels, and that the chain is the linked list in disguise." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The skew witness — the chain of fifteen nodes, height n − 1</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">One right child per node, no left children: the binary tree’s worst case is the linked list in disguise — every level holds one node.</text>' +
    '<text x="90" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the head — level 0</text>' +
    '<text x="16" y="136" font-size="12" fill="#64748b">left links: null</text>' +
    chain +
    panel +
    '<text x="902" y="396" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">the tail — level 14</text>' +
    '</svg>'
  )
}

export const blocks52c: Block[] = [
  { kind: 'heading', text: 'The skew witness and the three binary walks' },
  {
    kind: 'para',
    text: 'The height law is a floor, and floors are easy to stand on. The opposite pole — the ceiling — is one drawing. Take the fifteen passengers and hang them as a single chain. P1 at the root. P2 as P1’s right child. P3 as P2’s right child. And so on down to P15. Every node carries exactly one child. Every left seat stands empty. The longest root-to-leaf path walks all fourteen edges from P1 down to P15. So the tree’s height is 14. In general that is n − 1: a tree of n nodes in one chain has height n − 1. Nothing in the binary tree’s contract forbids the chain. The count law demanded at least 3. The chain stands at 14. The law is silent, because a floor never said how tall a tree may grow. A tall tree is still a legal tree. That is exactly the trouble.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE SKEW WITNESS — the linked list in disguise',
    text: 'A tree of n nodes in one chain, every node one child, has height n − 1. For the fifteen-passenger roster, that is height 14 against the height law’s floor of 3. Now read the chain from the root down. Chapter 3 reappears: one head, one next link per record, one long walk to find anything. The binary tree’s worst case IS the linked list. The disguise is the balance problem’s seed. A binary tree’s height is only guaranteed short if something keeps it short. That something is lesson 5.4’s subject.',
  },
  {
    kind: 'para',
    text: 'The disguise deserves its own paragraph, because it prices the chapter ahead. Chapter 3 measured the linked list exactly. An insert at the head was two pointer writes. But a search walked the chain record by record. A walk to the far end touched every node. The skewed binary tree inherits the whole bill. The same fifteen reservation records. The same one-link-per-node layout. Finding the passenger at the chain’s end means walking all fourteen links. Same fifteen passengers — very different walks. Now picture the two ends. The perfect tree: height 3, every walk short. The chain: height 14, one walk the length of the roster. Between those two ends lies every binary tree the railway will ever grow. Lesson 5.3 grows the roster into a search structure whose fate depends on which end of that gap it lands in. Lesson 5.4 installs the rotations that keep it near the perfect end. This lesson only draws the gap. Then it keeps the promise 5.1 made about the fourth walk.',
  },
  {
    kind: 'para',
    text: 'So, to the walks. Lesson 5.1 read a general tree three ways. The preorder: a node before its subtrees. The postorder: a node after them. The level order: the queue’s census. And it confessed that a fourth walk made no sense there. That fourth walk is the **inorder**, which visits between the subtrees. “Between” needs exactly two subtrees in a known order — left first, right second. And that is precisely what the binary rule bought. Every binary-tree node has a left subtree and a right subtree. Either may be empty. The visit can sit in any of three positions: before both walks, between them, or after both. Three walks, one recursion, the visit moved. Three positions, three walks. That is all the memorizing there is.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Preorder — (node, left, right): visit the node first. Then walk the left subtree. Then the right. Every parent is read before its children, and the root of any subtree comes first.',
      'Inorder — (left, node, right): walk the left subtree first. Visit the node between. Then walk the right. This is the walk 5.1 promised the binary world, and the one 5.3’s search tree will live by.',
      'Postorder — (left, right, node): walk both subtrees first. Visit the node last. Every child is read before its parent, and the root of the whole tree comes last.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The three binary walks — one recursion, the visit moved',
    text: 'A walk of a binary tree is said to be a preorder if it visits (node, left, right); an inorder if it visits (left, node, right); and a postorder if it visits (left, right, node). In five-year-old words: the three walks are one algorithm with the visit line lifted to a different spot. The same two recursive calls, in the same order — only the visit moved. Each walk visits every node exactly once. So all three run in O(n) on a tree of n nodes. What differs is the order in which the nodes come out.',
  },
  {
    kind: 'algorithm',
    title: 'The three binary walks — one recursion, the visit moved',
    lines: [
      { code: 'WALK(node, order)', note: 'one procedure, three orders' },
      { code: '  if node = null then return', note: 'the empty tree is a binary tree — the recursion’s base' },
      { code: '  if order = preorder then visit(node)', note: 'the visit before both walks — (node, left, right)' },
      { code: '  WALK(node.left, order)', note: 'the left subtree first, always' },
      { code: '  if order = inorder then visit(node)', note: 'the visit between the walks — (left, node, right)' },
      { code: '  WALK(node.right, order)', note: 'then the right subtree, always' },
      { code: '  if order = postorder then visit(node)', note: 'the visit after both walks — (left, right, node)' },
    ],
    note: 'All three orders share every line but the visit’s position; each node is visited exactly once, so each walk costs O(n).',
  },
  {
    kind: 'para',
    text: 'Read the algorithm once, and the three walks stop being three things to memorize. The procedure descends the same way every time. Left call, then right call. The only question is when the visit fires. Before the left call? That is preorder. Between the calls? That is inorder. After the right call? That is postorder. The empty tree returns at once. That is why absent children simply add nothing to the sequence. And the recursion visits each node exactly once — one visit per call. So the cost is O(n) for all three orders alike. The sequences differ. The bill does not.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Walk the upper tree three ways',
    steps: [
      'Take the roster seating’s upper tree — the perfect tree of height 2 holding P1 at the root, P2 and P3 at level 1, and P4 through P7 at level 2, seven nodes in all.',
      'So, preorder (node, left, right). P1 comes first. Then the left subtree preorder — P2, P4, P5. Then the right — P3, P6, P7. The sequence reads P1 · P2 · P4 · P5 · P3 · P6 · P7, every parent before its children.',
      'Now, inorder (left, node, right). The left subtree inorder comes first — P4, P2, P5. Then P1. Then the right subtree — P6, P3, P7. The sequence reads P4 · P2 · P5 · P1 · P6 · P3 · P7, every node between its subtrees.',
      'Check postorder (left, right, node). The left subtree postorder comes first — P4, P5, P2. Then the right — P6, P7, P3. Then P1 comes last. The sequence reads P4 · P5 · P2 · P6 · P7 · P3 · P1, every child before its parent.',
      'Hence the same seven labels come out in three orders. The visit moved, and nothing else. The three sequences are permutations of one another, as they must be: same tree, same nodes, same recursion.',
    ],
    answer: 'Preorder P1 · P2 · P4 · P5 · P3 · P6 · P7; inorder P4 · P2 · P5 · P1 · P6 · P3 · P7; postorder P4 · P5 · P2 · P6 · P7 · P3 · P1.',
  },
  {
    kind: 'table',
    caption: 'The three walks of the fifteen-passenger perfect tree, node by node — the same fifteen tags in three orders. Preorder reads every parent before its subtree. Inorder reads every node between its subtrees. Postorder reads every child before its parent. All three are O(n): fifteen visits, once each, in every column.',
    head: ['Walk', 'The order', 'The roster read, node by node'],
    rows: [
      ['Preorder', '(node, left, right)', 'P1 · P2 · P4 · P8 · P9 · P5 · P10 · P11 · P3 · P6 · P12 · P13 · P7 · P14 · P15'],
      ['Inorder', '(left, node, right)', 'P8 · P4 · P9 · P2 · P10 · P5 · P11 · P1 · P12 · P6 · P13 · P3 · P14 · P7 · P15'],
      ['Postorder', '(left, right, node)', 'P8 · P9 · P4 · P10 · P11 · P5 · P2 · P12 · P13 · P6 · P14 · P15 · P7 · P3 · P1'],
    ],
  },
  {
    kind: 'para',
    text: 'Stare at the three rows and the fingerprints appear. The preorder begins P1. The root comes first, always, because the visit precedes both walks. The postorder ends P1. The root comes last, always, because the visit follows both. The inorder parks P1 in the middle — eighth of fifteen. The seven tags of the left subtree come before it. The seven of the right come after it. The inorder splits any tree at its root. That split is the walk lesson 5.1 owed the binary world. In this roster tree the tags sit in roster order, so the inorder sequence is not sorted. But keep the walk. When lesson 5.3 grows the roster into a binary search tree, the very same inorder walk will return the passengers in sorted order. That law will define the structure. The root tells you the walk. That is a handy check on any examination question.',
  },
  {
    kind: 'para',
    text: 'One more walk closes the loop with the previous section. Lesson 5.1’s level order reads a tree storey by storey, left to right. On a general tree it needs the queue of chapter 4 to hold the discovered children. On a complete tree in the array representation, the level order is already lying in the cells. The seating packed level by level, left to right. So the level-order walk is simply the array read from cell 1 to cell n. Of the four walks, three are one recursion with the visit moved. The fourth is the array’s own order. The complete tree keeps all four in the family. The cells are already in order. No recursion needed.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing MCQ families',
    text: 'The examination register draws on this lesson by the property, not the accident. What is the maximum node count at level i? The census 2ⁱ. The node count of a perfect tree of height h? 2ʰ⁺¹ − 1 — fifteen at height 3. The minimum height for n nodes? ⌈log₂(n + 1)⌉ − 1 — three edges for eight nodes and for fifteen alike. The leaf ceiling? 2ʰ — eight at height 3. Then come the full, complete and perfect verdicts on a drawn tree. Then the array arithmetic: node 4’s children at cells 8 and 9, node 9’s parent at cell 4. And the pre, in and post traces of a drawn binary tree. Each is a one-step census from this lesson’s laws. The numbers are few, and the families repeat.',
  },
  {
    kind: 'para',
    text: 'And so the binary tree stands measured. Two children, named and ordered. Levels capped at powers of two. Fifteen passengers seated exactly at height 3. Eight leaves on the bottom storey. The complete shape packed into an array whose arithmetic makes kinship a multiplication. The chain standing fourteen tall as the warning. And three walks — one recursion, the visit moved — that read any of it aloud. The next lesson asks the question this census was building toward. What if the tree’s order were not just left and right, but left-small and right-large? Grow the fifteen-passenger roster into a binary search tree, and chapter 1’s binary search stands upright as a structure. The height law becomes the search cost. The chain becomes the warning it already is. And the balance problem begins.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fifteen-passenger roster sits in a perfect binary tree of height 3. How many nodes does the tree hold? And how does the count read level by level?',
        options: [
          '15 nodes — level 0 holds 1, level 1 holds 2, level 2 holds 4 and level 3 holds 8, and 1 + 2 + 4 + 8 = 2⁴ − 1',
          '16 nodes — a tree of height 3 tops out at 2⁴, one node for every power-of-two storey',
          '8 nodes — the census only counts the deepest level, and level 3 holds 2³ = 8',
          '14 nodes — the tree law says n − 1, so a fifteen-passenger tree holds fourteen nodes',
          '7 nodes — the first three storeys hold 1 + 2 + 4, and the bottom level is left for the leaves’ census',
        ],
        answer: 0,
        explain:
          'The perfect tree fills every level. The level census caps a height-3 tree’s storeys at 1, 2, 4 and 8. The sum is 15 = 2⁴ − 1, one short of the next power. Option 0 it is — the roster seated exactly. Option 1 confuses the sum with the next power: 2⁴ = 16 is one more than the geometric sum, and no height-3 binary tree can hold sixteen nodes. Option 2 counts one storey and calls it the tree. The three storeys above hold 1, 2 and 4 nodes between them. Option 3 misapplies the tree law: n − 1 = 14 counts the edges of a fifteen-node tree, not its nodes. The law assumes the node count and prices the links. Option 4 stops after level 2. 1 + 2 + 4 = 7 is the perfect tree of height 2, and the roster still has eight passengers standing.',
      },
      {
        q: 'The railway wants a binary tree holding the eight stations, one node each. What is the smallest height that tree can stand? And why?',
        options: [
          'Height 2 — levels 0 through 2 hold 1 + 2 + 4 = 7 berths, and 7 is close enough to eight for the seating to squeeze',
          'Height 7 — a chain of eight nodes has height 8 − 1, and the chain is the most compact shape there is',
          'Height 4 — the law reads ⌈log₂ 8⌉ + 1, and ⌈log₂ 8⌉ = 3',
          'Height 3 — the law reads ⌈log₂(n + 1)⌉ − 1, so ⌈log₂ 9⌉ − 1 = 4 − 1 = 3: levels 0 through 2 hold only 7 berths, and the eighth station needs level 3',
          'No minimum exists — the height depends on the order the stations were grafted, not on the count',
        ],
        answer: 3,
        explain:
          'The height law is the level census turned around. n nodes need height at least ⌈log₂(n + 1)⌉ − 1. For n = 8 that is ⌈log₂ 9⌉ − 1 = 4 − 1 = 3. The witness chain reads 1 + 2 + 4 = 7 < 8 ≤ 15 = 7 + 8, so level 3 must open. A well-packed tree of height 3 holds up to fifteen — option 3. Option 0 is refuted by its own arithmetic: seven berths cannot seat eight stations, and no squeeze exists in a census. Option 1 quotes the chain — the maximum height, the least compact shape — while the question asks for the minimum. Option 2 misquotes the law twice. The n + 1 belongs inside the logarithm, and the law subtracts one rather than adding. The honest reading gives 3, not 4. Option 4 confuses the floor with the outcome. The grafting order changes the height achieved, but no arrangement beats the count’s floor. Eight nodes cannot stand shorter than three.',
      },
      {
        q: 'A complete binary tree sits in an array with the root at cell 1 and no gaps. Where do node 4’s children sit? And where does node 9’s parent sit?',
        options: [
          'Node 4’s children sit at cells 4 + 1 = 5 and 4 + 2 = 6, and node 9’s parent sits at cell 9 − 1 = 8',
          'Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9, and node 9’s parent sits at cell ⌊9/2⌋ = 4',
          'Node 4’s children sit at cells 3 and 5 — one off the parent either side — and node 9’s parent sits at cell ⌊9/2⌋ = 4',
          'Node 4’s children sit at cells 2 · 4 − 1 = 7 and 2 · 4 = 8, and node 9’s parent sits at cell ⌈9/2⌉ = 5',
          'Node 4’s children sit at cells 8 and 9, and node 9’s parent sits at cell 9 − 4 = 5',
        ],
        answer: 1,
        explain:
          'The array address is arithmetic, and the two facts check each other. Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9. Node 9’s parent sits at ⌊9/2⌋ = 4. Option 1 — and 9 = 2 · 4 + 1 confirms node 9 as the right child. Option 0 treats the array as a list. Cell neighbours are not kin, and kinship is multiplicative, not additive. Adding one or two to an index finds no family. Option 2 half-remembers the law. The parent halving is right, but children are found by doubling and adding one, never by stepping one off either side. Option 3 swaps in a zero-based habit. With the root at cell 1 the pair is 2i and 2i + 1, and the parent is the floor of the halving. The ceiling would send the odd child 9 to the wrong house at 5. Option 4 gets the children right by memory but computes the parent by subtraction. A parent is found by halving an index, not by differencing it.',
      },
      {
        q: 'Three census words describe binary-tree shapes: full, complete and perfect. Which sentence is the honest one?',
        options: [
          'Every complete binary tree is full, because the left-to-right fill leaves no node with a single child',
          'Every full binary tree is complete, because zero-or-two children fill every level evenly',
          'A perfect binary tree is one in which every node has exactly two children',
          'Full means every level is filled except possibly the last, which fills left to right',
          'The perfect tree is both full and complete — every node carries 0 or 2 children and every level sits full, so the roster’s fifteen-node tree of height 3 is all three at once',
        ],
        answer: 4,
        explain:
          'Perfect means every level completely filled, and that forces both other laws. A node above a full level must own both children (full). And there is no partial level left to fill (complete). The fifteen-node roster tree is the witness — option 4. Option 0 fails on the last level’s right edge. A complete tree of ten nodes has node 5 owning only its left child. Complete, but not full. Option 1 fails on raggedness. A root whose left child owns two children while the right child is a leaf is full, but its last level is not filled left to right. Full, but not complete. Option 2 describes an impossibility. A finite tree must end in leaves with zero children, so “every node exactly two” never terminates. The perfect law is about levels, and the height-3 tree’s eight leaves carry none. Option 3 recites the definition of complete under the name of full — exactly the swap the examination sets as its trap.',
      },
      {
        q: 'A binary tree is built as one chain of fifteen nodes — every node one right child, no left child anywhere. What is the tree’s height? And what structure is it in disguise?',
        options: [
          'Height 15 — fifteen nodes stack into fifteen storeys, one node per storey',
          'Height 14 — a chain of n nodes has height n − 1, and the chain is the linked list in disguise: one head, one next link per record',
          'Height 3 — the height law forces ⌈log₂ 16⌉ − 1 = 3 on every fifteen-node tree',
          'Height 14, and the tree is the perfect roster tree in disguise — the same fifteen nodes, merely re-hung in a line',
          'Height 14 only because the children are right children — the same chain built on left links would stand at height 7',
        ],
        answer: 1,
        explain:
          'The skew witness: one chain, every node one child, height n − 1 = 14. Read it from the root down and it is chapter 3’s linked list — one head and one next link per record, the balance problem’s seed. Option 1. Option 0 is off by one. The root’s level is level 0, so fifteen stacked nodes occupy levels 0 through 14, and the height, counting edges, is 14. Option 2 turns a floor into a verdict. The height law says fifteen nodes need at least 3, and the chain happily stands at 14. A minimum is never a maximum. Option 3 keeps the count and loses the shape. The perfect tree fills its levels and stands at height 3. Height follows shape, not count, and no re-hanging makes a chain perfect. Option 4 invents an order-sensitivity. A left chain and a right chain are indeed different binary trees, because the seats are named. But both walk fourteen edges. The height is blind to which seat is used. Keep the count and the shape apart, and this family of questions stays easy.',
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
            q: 'The level-census drill. State the most nodes a binary tree can hold at each of levels 0 through 3. Give the cumulative capacity after each level. Then find the smallest height that can seat all twelve nodes of the Amba Valley zone hierarchy (headquarters, three zones, eight stations).',
            solution: [
              'Take the census level by level. Level 0 holds at most 1 node — the root alone. Level 1 at most 2. Level 2 at most 4. Level 3 at most 8. Each storey is at most double the one above.',
              'So, the cumulative capacities: after level 0, 1; after level 1, 1 + 2 = 3; after level 2, 3 + 4 = 7; after level 3, 7 + 8 = 15 = 2⁴ − 1.',
              'Now, seat the hierarchy’s twelve nodes. A height-2 tree spans levels 0 through 2 — at most 1 + 2 + 4 = 7 berths, and 7 < 12.',
              'Check the height-3 tree. Levels 0 through 3 offer 15 = 7 + 8 berths, and 12 ≤ 15. So level 3 is needed and sufficient.',
              'Hence the smallest height that seats twelve nodes is 3 — the witness chain 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8. It is the same band arithmetic that seats eight through fifteen nodes at height 3.',
            ],
            answer:
              'Level caps 1, 2, 4, 8; cumulative capacities 1, 3, 7, 15 = 2⁴ − 1; the twelve-node hierarchy needs height 3, since levels 0 through 2 hold only 7 < 12 nodes.',
            figures: [
              {
                caption:
                  'The level census plate for this solution. The four storeys’ caps appear as filled slot rows — 1, 2, 4 and 8 seats. The right side carries the cumulative capacities 1, 3, 7 and 15 = 2⁴ − 1. And the twelve-node witness chain 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8 names level 3 as the one the hierarchy needs.',
                svg: ds52LevelCensusSvg(),
              },
            ],
          },
          {
            q: 'The perfect census, audited. The fifteen-passenger roster sits in the perfect tree of height 3. Count the leaves. Count the internal nodes. Verify the full census (every internal node exactly two children). And check the tree law’s edge count from lesson 5.1.',
            solution: [
              'Take the perfect tree of height 3: every level full, so level 3 holds all the leaves — 8 of them, one per seat of the bottom storey.',
              'So, the internal nodes are the rest: 15 − 8 = 7. These are the nodes of levels 0 through 2, and every one of them is a parent.',
              'Now, audit the full census. Every internal node of a perfect tree owns exactly two children. So the child links number 2 × 7 = 14.',
              'Check the tree law. A tree with n nodes has exactly n − 1 edges, and 15 − 1 = 14. The link audit and the tree law agree on the same fourteen edges.',
              'Hence the census closes with no remainder. 8 leaves + 7 internal = 15 nodes. 14 child links = 14 edges. And every internal node is full. The perfect tree is the full census at its ceiling.',
            ],
            answer:
              '8 leaves (all at level 3), 7 internal nodes, 2 × 7 = 14 child links — exactly the tree law’s n − 1 = 14 edges; the audit closes with no remainder.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The array arithmetic walk. The first ten passengers P1 through P10 sit in the complete tree’s array, root at cell 1, packed level by level, left to right. Locate node 4’s children. Locate node 9’s parent, node 5’s children, the root’s children, and node 10’s parent. And say exactly why node 5’s right child is absent.',
            solution: [
              'Take the address laws. The children of node i sit at cells 2i and 2i + 1. Its parent sits at cell ⌊i/2⌋.',
              'So, node 4’s children: 2 · 4 = 8 and 2 · 4 + 1 = 9. The siblings sit in adjacent cells, as doubling and doubling-plus-one always place them.',
              'Now, node 9’s parent: ⌊9/2⌋ = 4. And node 5’s children: 2 · 5 = 10, which exists, and 2 · 5 + 1 = 11, which would land beyond n = 10.',
              'Check the root and the tail. Node 1’s children sit at 2 · 1 = 2 and 2 · 1 + 1 = 3. And node 10’s parent is ⌊10/2⌋ = 5 — so node 10 is node 5’s left child.',
              'Hence node 5’s right child is absent because the tree stops at n = 10. The left-to-right fill seats the tenth node in cell 10 and leaves cell 11 unborn. The last level has three of its eight berths filled, all on the left.',
            ],
            answer:
              'Node 4 → children 8 and 9; node 9 → parent 4; node 5 → left child 10, right child absent (2 · 5 + 1 = 11 > 10); the root → children 2 and 3; node 10 → parent 5 — and the fill stops at n = 10, cell 11 unborn.',
          },
          {
            q: 'The height-law band. Apply the minimum-height law h ≥ ⌈log₂(n + 1)⌉ − 1 to n = 7, n = 8, n = 14 and n = 15. Then write the witness chain that shows why fourteen nodes still need level 3.',
            solution: [
              'Take n = 7: ⌈log₂ 8⌉ − 1 = 3 − 1 = 2. Seven nodes fit exactly in levels 0 through 2 — the perfect tree 1 + 2 + 4.',
              'So, n = 8: ⌈log₂ 9⌉ − 1 = 4 − 1 = 3. That is because 8 < 9 ≤ 16 sends the ceiling to 4. The eighth node needs level 3.',
              'Now, n = 14 and n = 15: ⌈log₂ 15⌉ − 1 = 4 − 1 = 3 and ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. Both sit in the same band of three.',
              'Check the witness chain for fourteen. Levels 0 through 2 cap at 1 + 2 + 4 = 7, and 7 < 14. Levels 0 through 3 cap at 15 = 7 + 8, and 14 ≤ 15. So level 3 is needed even one passenger short of the roster.',
              'Hence the band. Seven nodes stand at minimum height 2. Eight through fifteen all need height 3. The count alone fixes the floor, and the perfect fifteen achieves it exactly.',
            ],
            answer:
              'n = 7 → 2; n = 8 → 3; n = 14 → 3; n = 15 → 3 — the witness 1 + 2 + 4 = 7 < 14 ≤ 15 = 7 + 8 shows that levels 0 through 2 hold only seven berths, so fourteen needs level 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The skew witness, priced. The fifteen passengers arrive one by one. Each new passenger is grafted as the current tail’s right child — a single right-hand chain. Give the resulting height. Give the height law’s floor for fifteen nodes. Give the size of the gap between them. Name the structure the chain is in disguise. And name the lesson of this chapter that repairs the gap.',
            solution: [
              'Take the chain. Fifteen nodes, every node one right child. The longest root-to-leaf path walks from P1 down to P15, crossing 14 edges.',
              'So, the height is n − 1 = 15 − 1 = 14. That is the skew witness: every level holds exactly one node.',
              'Now, the floor. The height law demands at least ⌈log₂ 16⌉ − 1 = 4 − 1 = 3 for fifteen nodes. And the perfect tree achieves it.',
              'Check the gap: 14 − 3 = 11 levels above the floor. And the chain is chapter 3’s linked list in disguise — one head, one next link per record, every search a walk.',
              'Hence the repair is lesson 5.4’s rotations. The AVL tree keeps every node’s balance factor legal and holds the height near the floor. The balance problem this chain seeds is the very thing 5.4 exists to solve.',
            ],
            answer:
              'Height 14 = n − 1 against the floor of ⌈log₂ 16⌉ − 1 = 3 — a gap of 11 levels; the chain is the linked list in disguise, and lesson 5.4’s AVL rotations close the gap.',
            figures: [
              {
                caption:
                  'The skew witness plate for this solution. The fifteen passengers hang as one right-hand chain — the head at level 0, the tail at level 14, every left link null. The census panel names height n − 1 = 14, the floor ⌈log₂ 16⌉ − 1 = 3, the gap of 11 levels, and the linked list in disguise.',
                svg: ds52SkewWitnessSvg(),
              },
            ],
          },
          {
            q: 'The walk, identified. A seven-node binary tree is walked, and the visit sequence reads P4 · P2 · P5 · P1 · P6 · P3 · P7. The tree is the roster seating’s upper tree: P1 at the root, P2 and P3 its children, P4 and P5 under P2, P6 and P7 under P3. Name the walk. Then give the other two walks’ sequences.',
            solution: [
              'Take the sequence’s split. P1 sits exactly in the middle — three tags before it (P4, P2, P5) and three after it (P6, P3, P7). That is the inorder’s fingerprint: the root between its subtrees.',
              'So, confirm on the tree. The left subtree’s inorder is P4, P2, P5 — P4 under P2 on the left, P5 on the right. Then P1. Then the right subtree’s P6, P3, P7. That is the given sequence, node by node.',
              'Now, the preorder (node, left, right). P1 first, then P2, P4, P5, then P3, P6, P7 — every parent read before its children.',
              'Check the postorder (left, right, node). P4, P5, P2 first, then P6, P7, P3, and P1 last — every child read before its parent.',
              'Hence the identification. The given sequence is the inorder walk. And the three sequences are permutations of the same seven tags — one recursion with the visit moved.',
            ],
            answer:
              'The sequence is the inorder (left, node, right) — P1 sits between its two subtrees; the preorder reads P1 · P2 · P4 · P5 · P3 · P6 · P7, and the postorder reads P4 · P5 · P2 · P6 · P7 · P3 · P1.',
          },
        ],
      },
    ],
  },
]


const lesson52: Lesson = {
  id: 'ds-binary-trees-properties',
  number: '5.2',
  title: 'Binary Trees and Their Properties',
  concepts: [
          'The binary constraint: at most two named children, left and right',
          'The level census: level i holds at most 2ⁱ nodes (1/2/4/8)',
          'The perfect tree: height 3 holds 2⁴ − 1 = 15 nodes (1+2+4+8)',
          'The height law: n nodes force height at least ⌈log₂(n+1)⌉ − 1',
          'The full/complete census: the complete tree’s shape is the array representation’s',
          'The skew witness: a chain of n nodes has height n − 1 — the linked list in disguise',
  ],
  objectives: [
          'You can count the levels: 1/2/4/8 at levels 0-3',
          'You can seat the roster: the perfect 15-node tree = 1+2+4+8',
          'You can apply the height law: 15 nodes force height 3; the 8 stations force 3',
          'You can map the array representation: parent ⌊i/2⌋, children 2i and 2i+1 (node 4 to 8 and 9)',
          'You can walk pre/in/post on a binary tree: the same recursion, the visit moved',
  ],
  prerequisites: ['ds-tree-idea-traversal-census'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks52a,
    ...blocks52b,
    ...blocks52c,
  ],
}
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


const lesson53: Lesson = {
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
/* Seat 5.4 — “The Balance Problem: AVL”. Part A: the rotation-witness builder
   ds54RotationWitnessSvg() (the sorted arrival 41207 → 43952 → 46546 building
   the right spine — height 2, the root’s balance factor −2, the AVL violation —
   and the left rotation’s before/after: 43952 promoted to the root, 41207 left,
   46546 right, height 1, every BF 0; the census strip: three nodes, two links
   re-directed, one head change) + the FIRST third of the lesson — the balance
   problem recited (lesson 5.3’s degenerate spine = the linked list), the
   balance-factor census (D01, D04) and the rotation witness with its O(1)
   pointer census (D02, D06). */

/* ------------------------------------------------------------------ */
/* THE ROTATION WITNESS — the before tree: the sorted three-key build   */
/* as a right spine (41207 above 43952 above 46546, every node one      */
/* right child, height 2, the root’s BF −2 flagged in warning red —     */
/* the AVL violation, the law wants |BF| ≤ 1); the middle arrow: the    */
/* left rotation at 41207, the RR repair, O(1) pointer turns; the      */
/* after tree: 43952 promoted to the root, 41207 left, 46546 right —   */
/* height 1, every BF 0, the inorder unchanged; the census strip:      */
/* three nodes, two links re-directed, one head change, no data moved.  */
/* ------------------------------------------------------------------ */
function ds54RotationWitnessSvg(): string {
  const W = 1000
  const H = 502
  const R = 33
  const node = (cx: number, cy: number, key: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + key + '</text>'
  const pill = (x: number, y: number, label: string, fill: string): string => {
    const w = 17 + label.length * 7.2
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w.toFixed(1) + '" height="21" rx="10.5" fill="' + fill + '"/>' +
      '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The rotation witness: on the left, the bookings 41207, 43952 and 46546 inserted in sorted order build a right spine of height 2 with the root reading balance factor −2 — the AVL violation; the middle arrow marks the left rotation at 41207, the RR repair; on the right, the tree after the rotation — 43952 promoted to the root with 41207 at its left and 46546 at its right, height 1, every balance factor 0; the census strip records three nodes, two links re-directed, one head change and no data moved." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The rotation witness — the right spine and the one left turn</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Three bookings in sorted order — 41207, then 43952, then 46546 — build the spine; one left rotation repairs it.</text>' +
    '<text x="16" y="82" font-size="13" font-weight="700" fill="#1e293b">BEFORE — the sorted arrival builds the right spine</text>' +
    '<text x="16" y="100" font-size="12" fill="#64748b">every key larger than the last, every graft to the right</text>' +
    '<line x1="200" y1="160" x2="268" y2="252" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="268" y1="252" x2="336" y2="344" stroke="#64748b" stroke-width="2"/>' +
    node(200, 160, '41207', '#dc2626') +
    node(268, 252, '43952', '#334155') +
    node(336, 344, '46546', '#334155') +
    pill(246, 144, 'BF −2', '#dc2626') +
    pill(314, 236, 'BF −1', '#d97706') +
    pill(382, 328, 'BF 0', '#64748b') +
    '<text x="16" y="398" font-size="12.5" font-weight="700" fill="#dc2626">height 2 — the root reads BF −2: the AVL violation (|BF| ≤ 1 wanted)</text>' +
    '<text x="16" y="418" font-size="12" fill="#64748b">the right spine — the linked list of lesson 5.3 in a three-key dose</text>' +
    '<text x="505" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">LEFT ROTATION</text>' +
    '<text x="505" y="248" text-anchor="middle" font-size="12" fill="#2563eb">at 41207 — the RR repair</text>' +
    '<line x1="452" y1="262" x2="546" y2="262" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="558,262 544,255 544,269" fill="#2563eb"/>' +
    '<text x="505" y="288" text-anchor="middle" font-size="12" fill="#64748b">O(1) — pointer turns</text>' +
    '<text x="505" y="306" text-anchor="middle" font-size="12" fill="#64748b">no data moves</text>' +
    '<text x="584" y="82" font-size="13" font-weight="700" fill="#1e293b">AFTER — the left rotation promotes 43952</text>' +
    '<text x="584" y="100" font-size="12" fill="#64748b">the middle key rises: 41207 left · 46546 right</text>' +
    '<line x1="740" y1="168" x2="655" y2="282" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="740" y1="168" x2="825" y2="282" stroke="#64748b" stroke-width="2"/>' +
    node(740, 168, '43952', '#059669') +
    node(655, 282, '41207', '#334155') +
    node(825, 282, '46546', '#334155') +
    pill(786, 152, 'BF 0', '#059669') +
    pill(701, 290, 'BF 0', '#059669') +
    pill(871, 290, 'BF 0', '#059669') +
    '<text x="584" y="398" font-size="12.5" font-weight="700" fill="#059669">height 1 — the AVL law holds: every BF 0</text>' +
    '<text x="584" y="418" font-size="12" fill="#64748b">the inorder is unchanged: 41207 · 43952 · 46546</text>' +
    '<rect x="16" y="432" width="968" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="454" font-size="13" font-weight="700" fill="#1e293b">THE ROTATION CENSUS — three nodes · two links re-directed · one head change · no data moved</text>' +
    '<text x="32" y="476" font-size="12" fill="#334155">the head re-aims 41207 → 43952 · link 1: 43952.left ← 41207 · link 2: 41207.right ← the null</text>' +
    '</svg>'
  )
}

export const blocks54a: Block[] = [
  { kind: 'heading', text: 'The failure retold — the spine is a linked list' },

  {
    kind: 'para',
    text: 'Lesson 5.3 closed on a confession — and this lesson exists because of it. The binary search tree had made a big promise. It promised chapter 1’s binary search standing upright as a structure: every comparison a hop down the tree, every search a root-to-leaf walk. But the promise carried a hidden condition, and the structure itself never checked it. The shape depends on the order in which the keys arrive. The Amba Valley roster proved it twice. Watch. Inserted in sorted order, the fifteen PNRs built a right spine of fifteen nodes — height 14, every node one right child — and Kiran 47187’s search paid 11 hops for a booking a balanced tree reaches in 4. Rebuilt median-first, the same fifteen keys stood at height 3, and the same search cost 4 hops. Same keys. Same insertion discipline. Same BST law. Yet two trees wildly different in height. Why? Because the arrival order decided, and the structure had no opinion of its own.',
  },

  {
    kind: 'para',
    text: 'Name the problem precisely, because the whole lesson is its answer. Try one sentence first. Every binary search tree operation — search, insert, delete — walks a single root-to-node path. So every operation’s worst case is the tree’s height h: the costs are $O(h)$, and the height is the whole story. Now the two ends. At the bad end sits a chain of n nodes, each node one child, with height n − 1 — lesson 5.2’s skew witness, the linked list wearing a tree’s clothes. The other end is pinned just as firmly: a binary tree with n nodes has height at least $\\lceil \\log_2(n + 1) \\rceil - 1$, which reads 3 at n = 15, because the perfect tree of height 3 holds exactly 15 nodes. So the gap between 3 and 14 is eleven levels of pure waste — and that gap is the balance problem. The arrival order decides which tree you get, and the structure cannot complain.',
  },

  {
    kind: 'para',
    text: 'So what is the fix? Not another build ritual. This lesson installs a law the structure keeps on itself. The median-first rebuild was honest engineering, but it needs the whole sorted roster in hand before the first graft — and a reservation register never has that. Bookings arrive one at a time, in whatever order the valley’s passengers choose to book. What the register needs is a tree that repairs its own shape using only local information — the heights of the two subtrees at each node. The oldest such design is the **AVL tree**. It is the first **self-balancing tree**: a search tree that keeps its own shape law as operations arrive, with no rebuild pass. After every operation, every node must satisfy one small inequality on its two subtree heights. And a violation is repaired immediately — by a **rotation**, a local restructuring, like two passengers politely swapping seats, paid for in a handful of pointer writes. The law is small enough to check node by node, and strong enough to pin the whole tree’s height near the logarithm. The examination register lists it by name beside its younger cousin, the red-black tree, which this lesson crosses but does not duplicate.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'balance factor (BF)', def: 'At a node: height(left subtree) − height(right subtree), with an empty subtree’s height read as −1. In five-year-old words: look down the left branch, look down the right branch, subtract. The AVL legal band is −1, 0, +1. The BF is a difference of heights, never of node counts.' },
      { term: 'AVL tree', def: 'A binary search tree that keeps the balance law at every node — |BF| ≤ 1 — after every operation, repairing violations with rotations as they arise. It is named for G. M. Adelson-Velskii and E. M. Landis, who reported it in 1962.' },
      { term: 'height of a subtree', def: 'The number of edges on the longest downward path out of a node. A single node has height 0 and the empty tree −1 — lesson 5.2’s vocabulary, recited here because the BF is made of heights.' },
      { term: 'rotation', def: 'A local, order-preserving restructuring among three nodes — one promoted, one demoted — that re-aims parent-child links without moving any record. It costs a constant census of pointer writes, $O(1)$.' },
      { term: 'tipping node', def: 'After a graft, the node closest to the graft whose BF reaches ±2 — the first place the law breaks. The two steps down its taller side (node → child → grandchild) name the repair case.' },
      { term: 'self-balancing tree', def: 'A search tree that enforces its own shape law as operations arrive — no rebuild pass, no foreknowledge of the arrival order. The AVL is the first and the strictest in the register.' },
      { term: 'the AVL violation', def: 'Any node whose BF reaches +2 or −2. The tree is not an AVL tree until a rotation restores the band — two levels of height difference, and nothing milder, is a violation.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The AVL law — the balance factor band',
    text: 'At every node of an AVL tree, BF = height(left) − height(right) must read −1, 0 or +1 — equivalently, the two subtrees’ heights never differ by more than one. In five-year-old words: stand on any node and look down its two branches. Count the steps each branch reaches down — that count is the **height of a subtree**. The two counts may be equal. One branch may reach one step deeper. Never two. That is the whole law. The empty subtree reads −1 and a leaf reads 0, so a two-node chain is already legal: the root’s BF is −1 when the child sits at the right, +1 when it sits at the left. The band breaks the moment one side of some node stands two levels above the other. And the law is deliberately local — a node checks it from three integers: the left’s height, the right’s height, its own. Its power is global: keeping the band everywhere forces the whole tree to stay close to logarithmic height — the bound this lesson names at its end.',
  },

  {
    kind: 'para',
    text: 'Read the sign convention once, carefully — every number in this lesson leans on it. The **balance factor (BF)** is left minus right. So a right-heavy node reads negative, and a left-heavy node reads positive. With the sign in hand, the census of small shapes is mechanical. A single leaf — say 46546 — has an empty left (height −1) and an empty right (−1). Its BF is (−1) − (−1) = 0. Now graft one right child under 41207. The root reads (−1) − 0 = −1: right-heavy by one level, still inside the band. The band is crossed only at three nodes in a chain. Put 41207 above 43952 above 46546, all on right links. The root’s left is empty (−1), while its right subtree has height 1 — so the root’s BF is (−1) − 1 = −2. Two levels of difference — that, and nothing milder, is the **AVL violation** (D01).',
  },

  {
    kind: 'table',
    caption: 'The balance-factor census on the small shapes — how a BF is read, and where the band breaks.',
    head: ['Shape', 'Left height', 'Right height', 'BF at the top node', 'Verdict'],
    rows: [
      ['46546 alone — a leaf', '−1 (empty)', '−1 (empty)', '0', 'legal — the band’s centre'],
      ['41207 with right child 43952 — the two-node chain', '−1 (empty)', '0 (a leaf)', '−1', 'legal — one level of difference'],
      ['41207 → 43952 → 46546 — the right spine', '−1 (empty)', '1 (a chain of two)', '−2', 'VIOLATION — two levels: the AVL violation'],
    ],
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two classic balance-factor misreads',
    text: 'Two traps, and the examination room loves them both. First, the sign. BF is height(left) − height(right), so a spine growing to the right reads −2, not +2. Flip the subtraction, and every case name in the register comes out inverted. Second, the units. The BF is a difference of heights, never of node counts. Picture a node whose left subtree is a perfect seven-node tree of height 2, and whose right is a three-node chain of height 2. Its BF is 0 — balanced, by the law — even though its two sides carry four different numbers of nodes. The law does not care how many nodes each side holds. It cares only how deep they stand. Both misreads are standing examination traps, and both are cheap to dodge: write the two heights, subtract left minus right, read the band.',
  },

  {
    kind: 'para',
    text: 'Now watch the law trip — and watch the repair fire. The stage is the smallest tree that can show both. Three bookings reach the register in sorted order: PNR 41207, then PNR 43952, then PNR 46546. It is the same poison that built lesson 5.3’s fifteen-node spine, in a three-key dose. The build is walked graft by graft below, with the BF read at every node after every step. And when the violation arrives, the repair is read as a census of pointer writes — chapter 3’s linked-list craft, promoted one level up to heal a tree (D02, D06).',
  },

  { kind: 'heading', text: 'The rotation witness — one left turn' },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the three-key witness, then its RR repair',
    steps: [
      'Take the first graft. 41207 lands on the empty register as the root — a single node of height 0, BF 0, the law holding with room to spare.',
      'So, the second booking. 43952 rides the search discipline of lesson 5.3 — 43952 is larger than 41207, so the walk turns right, finds the null right link, and grafts there. Now read the root: its left is empty (−1) and its right is a leaf (0). BF(41207) = −1, legal, and the tree’s height is 1.',
      'Now, the third. 46546 walks 41207 (too small — turn right), then 43952 (too small — turn right again), and grafts at the null right link of 43952. Reading the balance factors bottom-up: BF(46546) = 0; BF(43952) = (−1) − 0 = −1; BF(41207) = (−1) − 1 = −2. The law is broken at the root — the **tipping node**, the first place the law breaks — and the tree is a right spine of height 2.',
      'Check the case from the two steps of imbalance. From the tipping node 41207, the taller side turns RIGHT to the child 43952. From 43952, the taller side turns RIGHT again to the grandchild 46546. Right, then Right: Right-Right, the RR case (D03).',
      'Hence the repair: one left rotation at 41207. 43952 rises to the root, 41207 drops to its left, and 46546 stays on the right. The after-tree stands at height 1 with every BF reading 0 — and the inorder walk 41207 · 43952 · 46546 is exactly what it was. The rotation re-shaped the tree and re-ordered nothing (lesson 5.3’s inorder law).',
    ],
    answer: 'The three sorted keys build the right spine — height 2, the root’s BF −2, the RR case; one left rotation at 41207 promotes 43952 to the root, and the tree ends at height 1 with every BF 0.',
  },

  {
    kind: 'figure',
    caption: 'The rotation witness: the sorted arrival 41207 → 43952 → 46546 builds the right spine — height 2, the root’s balance factor −2, the AVL violation — and one left rotation at 41207 promotes 43952 to the root: 41207 left, 46546 right, height 1, every balance factor 0. The census strip counts the repair: three nodes, two links re-directed, one head change, no data moved.',
    svg: ds54RotationWitnessSvg(),
  },

  {
    kind: 'para',
    text: 'Read the drawing in the order the machine lives it. On the left is the before-state: the three bookings have built the right spine, every node one right child, and the root’s badge reads BF −2 in warning red — the law’s refusal, the AVL violation. The middle arrow is the entire repair: a left rotation at 41207, the RR case’s answer. On the right is the after-state: 43952 stands at the root, with 41207 at its left and 46546 at its right — height 1, every badge reading BF 0, the law holding everywhere. And the strip below the drawing? That is the census the next paragraph prices: what the machine actually wrote to make the right-hand tree out of the left-hand one.',
  },

  {
    kind: 'para',
    text: 'Why is the rotation allowed to do this? Because it is a re-shape, never a re-sort. Recall the BST law of lesson 5.3: left subtree below the node, right subtree above, recursively. That law is a claim about key order — and key order is exactly what the rotation preserves. In the after-tree, 43952’s left subtree holds exactly the keys below 43952, and its right subtree exactly the keys above it. The inorder walk proves it in one line: 41207 · 43952 · 46546 before, 41207 · 43952 · 46546 after — the identical sorted sequence (C03’s law). So a rotation may promote a node, demote another, and re-aim links. It may never move a key across another. That is what makes it safe to fire without asking the rest of the tree.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The rotation is chapter 3’s craft at a node',
    text: 'Count what the machine wrote, because the count is the whole cost. Write one: the register’s head link re-aims from 41207 to 43952 — one head change. Write two: the child 43952’s left link, which was null, now points at 41207 — one re-direction. Write three: the old root 41207’s right link, which pointed at 43952, now releases it to the null — the second re-direction. Three pointer writes in total, zero data moves. No booking record was copied, shifted or re-inserted — where chapter 2’s contiguous slab had to ripple a coach-full of records to seat one late booking mid-coach. This is the linked list’s two-write insert, grown one level up. The AVL tree is the linked structure healing itself locally, and that locality is why a rotation is $O(1)$ no matter how large the register has grown (D02, D06).',
  },

  {
    kind: 'para',
    text: 'Now state the primitive in general, because the register will need it at nodes that are not the root. A left rotation at a node x with right child y promotes y, demotes x to y’s left, and re-homes y’s old left subtree — call it the middle keys, the block that sits between x and y in key order — as x’s new right child. Why must the middle keys travel with the demotion? Because they lie between the two nodes: below y but above x, they stay legal at x’s right. In the witness the middle block was empty — 43952 had no left child — which is why the census read so clean: the second re-direction released 41207’s right link to the null. And the right rotation is the exact mirror: y rises from the left, x drops to y’s right, and y’s old right subtree re-homes as x’s left.',
  },

  {
    kind: 'algorithm',
    title: 'LEFT-ROTATE — the RR repair at the tipping node',
    lines: [
      { code: 'LEFT-ROTATE(x)', note: 'x is the node whose BF read −2; y is its right child' },
      { code: '  y ← x.right', note: 'the child that rises — the taller side’s head' },
      { code: '  x.right ← y.left', note: 'link 1 re-directed: the middle keys adopt x as their parent' },
      { code: '  y.left ← x', note: 'link 2 re-directed: x drops to y’s left' },
      { code: '  head ← y', note: 'the head change — the parent’s link re-aims; at the root, the register’s head itself' },
      { code: '  re-read the heights and BFs of x and y', note: 'two small integers recomputed in place — the law re-checked locally' },
    ],
    note: 'Three pointer writes, no data moves: the census is O(1) whatever the register holds — D06’s law, witnessed.',
  },

  {
    kind: 'table',
    caption: 'The three-key build as a state trace — the walk, the tree, the root’s balance factor and the verdict after every step.',
    head: ['Step', 'Booking', 'The walk (lesson 5.3’s discipline)', 'The tree after', 'BF at 41207', 'Verdict'],
    rows: [
      ['1', '41207', 'the empty register — graft as the root', '41207 alone, height 0', '0', 'legal'],
      ['2', '43952', '43952 larger than 41207 → the null right link', 'the two-node right chain, height 1', '−1', 'legal — the band holds'],
      ['3', '46546', 'larger than 41207 → larger than 43952 → the null right link', 'the right spine, height 2', '−2', 'VIOLATION — the RR case fires'],
      ['3′', 'the repair', 'one left rotation at 41207', '43952 root · 41207 left · 46546 right, height 1', '0', 'legal — every BF 0'],
    ],
  },

  {
    kind: 'para',
    text: 'One case is down, and it cost three pointer writes and nothing else. But the register’s bookings do not arrive sorted — or rather, they arrive in every order the valley can produce. Sorted arrival is only one of the roads to imbalance: the straight right-hand road. A moment’s reflection shows there must be four. The taller path below the tipping node can turn left or right on its first step, and again on its second. The next section pins the four cases. It reads each from its two steps, and repairs each with the one primitive just built — one turn for the straight roads, two for the zigzags.',
  },
]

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
  { kind: 'heading', text: 'The four cases — read the imbalance in two steps' },

  {
    kind: 'para',
    text: 'Imbalance does not always arrive sorted — and the AVL discipline answers with a case census that is read the same way every time. First find the tipping node: the node closest to the fresh graft whose BF has just reached ±2. Then walk down its taller side. The first step, node → child, gives the first letter. The second step, child → grandchild, gives the second. Left then Left spells LL. Right then Right spells RR. Left then Right spells LR. Right then Left spells RL. Four cases: two straight, two zigzag. And the whole identification is two steps of walking from one node — the register reads the road, not the keys (D03). The register’s examination family runs on exactly this census: the three keys 41207, 43952 and 46546, sent in the four tripping orders, are the witnesses drawn below.',
  },

  {
    kind: 'para',
    text: 'The straight cases take one rotation. LL is repaired by a single right rotation at the tipping node. RR — the case this lesson has already witnessed at 41207 — takes a single left rotation: the promotion of the middle key. The zigzag cases take two, and the order is pinned: the child turns first, the node second. LR (left, then right) is repaired by a left rotation at the child, which straightens the zigzag into the LL shape; then a right rotation at the node finishes. RL (right, then left) is repaired by a right rotation at the child, then a left rotation at the node. Both turns are the same primitive built in the last section — each one a three-write census of pointer re-directions. So even a double repair costs a constant handful: two turns, six pointer writes, $O(1)$ altogether (D06).',
  },

  {
    kind: 'figure',
    caption: 'The four cases, each read from the two steps of imbalance below the tipping node z: LL (left, left — one right rotation at z), RR (right, right — one left rotation at z), LR (left, right — left rotation at the child y, then right at z) and RL (right, left — right rotation at the child y, then left at z), with the witness arrival orders of the three keys and the shared destination: 43952 root, 41207 left, 46546 right, height 1, every BF 0.',
    svg: ds54FourCasesSvg(),
  },

  {
    kind: 'para',
    text: 'Read the four panels as one census, and the punchline is the strip beneath them: all four repairs end at the same tree. Send the keys sorted — 41207, then 43952, then 46546 — and the RR repair promotes 43952. Send them in the LL order, or either zigzag order, and the matching repair still lands 43952 at the root, with 41207 left and 46546 right — height 1, every BF 0. So the case name tells you which road the imbalance took. It never tells you where the repair ends. The middle key of the three rises in every case, because that is where the key order wants it. Four roads, one destination. And that is the quiet promise of the whole AVL discipline: the repairs are order-preserving, so the destination is decided by the keys — and only the road is decided by the arrival order.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. The LR zigzag, walked and repaired in two turns',
    steps: [
      'Take the arrival order 46546, then 41207, then 43952. The first graft makes 46546 the root. The second booking is smaller, so it walks left and grafts as the left child. Now read the root: its left is a leaf (height 0) and its right is empty (−1). So BF(46546) = +1 — legal — and the tree’s height is 1.',
      'So, the third booking. 43952 walks 46546 (too large — turn left), then 41207 (too small — turn right), and grafts at the null right link of 41207. Reading bottom-up: BF(43952) = 0; BF(41207) = (−1) − 0 = −1; BF(46546) = height(left = 1) − height(right = −1) = +2. The law is broken at the root.',
      'Now, spell the case from the two steps. From the tipping node 46546, the taller side turns LEFT to the child 41207. From 41207, it turns RIGHT to the grandchild 43952. Left, then Right: Left-Right, the LR case (D03).',
      'Check the repair, turn one. A left rotation at the child 41207 promotes 43952. The subtree becomes 43952 standing above 41207 — exactly the LL shape, locally. Turn two: the right rotation at the node 46546 promotes 43952 to the root.',
      'Hence the after-state: 43952 root, 41207 left, 46546 right — height 1, every BF 0. It is the same tree the sorted witness ended at, reached by a two-turn road. And the inorder 41207 · 43952 · 46546 never changed.',
    ],
    answer: 'The LR order 46546 → 41207 → 43952 tips the root to BF +2; the repair is a left rotation at the child 41207, then a right rotation at 46546 — and the tree ends 43952 root, 41207 left, 46546 right, every BF 0.',
  },

  {
    kind: 'para',
    text: 'Why must the child turn first? Because a single rotation at the node on a zigzag does not repair the imbalance — it relocates it. Try it. Rotate the LR tree right once at the root, skipping the child’s turn. 41207 lands at the root, 46546 becomes its right child, and the grandchild 43952 rides along as 46546’s left child. Now read the census: BF(46546) = 0 − (−1) = +1, but BF(41207) = (−1) − 1 = −2. The violation has simply moved house — from the old root to the new one — and the tree is exactly as illegal as before. The child’s first turn exists to straighten the zigzag into a straight case. The node’s second turn then lands the promotion in the middle, where the key order wants it. One turn on a straight road, two on a zigzag — and no other roads exist. The census is complete.',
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
    text: 'Two traps catch readers every year. Trap one: reading the case from the arrival order instead of from the tree. The letters name the two turns of the taller path below the tipping node after the graft. The order 46546, then 41207, then 43952 is an LR case not because 43952 arrived third. It is LR because, from the tipping node 46546, the taller path turns left to 41207 and then right to 43952. Trap two: turning the node first on a zigzag. The double cases turn the child first, by design — the child’s turn straightens the zigzag. Turning the node first merely relocates the violation to the new root. The register’s own drill: find the tipping node, walk the two steps, spell the two letters, then turn inside-out — child, then node.',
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
    text: 'One honesty is owed before the law itself. The AVL discipline is a fence, not a treadmill — most grafts rotate nothing at all. Stand the witness tree as the rotation left it: 43952 at the root, 41207 left, 46546 right, height 1, every BF 0. Now the cancelled booking 46000 arrives. This is lesson 5.3’s own insert example, which landed as 45905’s right child in the median-first tree — but here it arrives at this tree instead. It walks 43952 (too small — turn right), then 46546 (too large — turn left), and grafts at the null left link of 46546. The balance factors re-read: BF(46546) = 0 − (−1) = +1, and BF(43952) = 0 − 1 = −1. Both sit inside the band, and no rotation fires. The tree’s height rises to 2, and the law never noticed. A rotation is spent only when a height difference of two actually appears — and on real arrival patterns, most grafts cost nothing but the walk.',
  },

  { kind: 'heading', text: 'The AVL law — the height bound' },

  {
    kind: 'para',
    text: 'Recite the law whole, because its parts have all been met separately. A binary search tree — lesson 5.3’s structure. The balance band at every node — this lesson’s census. The rotation repairs — the four cases. Now put them together: an AVL tree is a binary search tree in which |BF| ≤ 1 holds at every node after every operation. And what does that local band buy globally? The height stays within 1.44 · log₂(n + 2) — the AVL bound (D04). The constant is not arbitrary. The sparsest trees the band permits grow at the Fibonacci rate, and the logarithm of that rate lands at 1.44. But the proof is deliberately not this lesson’s work. The register needs the bound’s use, not its derivation.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The AVL height bound',
    text: 'An AVL tree holding n keys has height at most 1.44 · log₂(n + 2). In five-year-old words: keep the two sides of every node within one level of each other, and the whole tree stays short — within a small multiple of the logarithm of its size. The proof — a counting of the sparsest legal shapes, which grow at the Fibonacci rate — is not needed here; the use is. At the register’s fifteen keys the bound reads 1.44 · log₂ 16 ≈ 5.75. So no AVL build of the roster can exceed height 5 — against the spine’s 14. That is the promise: the arrival order has lost its power over the shape. Sorted, shuffled or adversarial, the keys cannot build an AVL tree whose height leaves the logarithmic band.',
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
    note: 'The AVL’s local law, in plain words: at every node v, take the left subtree’s height, subtract the right’s, and the answer must stay in the band — the empty subtree reads −1, a leaf reads 0.',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The global guarantee the local band buys: an AVL tree on n keys keeps its height within 1.44 · log₂(n + 2), whatever the arrival order. In five-year-old words: mind the little rule at every node, and no arrival order can build a tall tree.',
  },

  {
    kind: 'derivation',
    title: 'The price of one AVL insert',
    statement: 'What does one booking cost the AVL register, worst case?',
    steps: [
      { label: 'The walk', formula: 'O(h)', explanation: 'the graft rides the BST search discipline of lesson 5.3 — one root-to-null path, a verdict at every hop.' },
      { label: 'The re-reads', formula: 'h + 1 nodes', explanation: 'climbing back up the path, each node re-reads its children’s heights and its own BF. That is a couple of integer writes per node — at most h + 1 of them, since a path at height h visits at most h + 1 nodes.' },
      { label: 'The repair', formula: 'O(1)', explanation: 'if some node’s band breaks, one case fires — one rotation or two, and each rotation is a three-pointer census: two links re-directed, one head change (D02, D06).' },
      { label: 'The ceiling', formula: 'h \\le 1.44 \\cdot \\log_2(n + 2)', explanation: 'the AVL bound caps the walk’s length: the height is logarithmic in the keys held, whatever the arrival order (D04).' },
    ],
    result: 'One AVL insert costs $O(\\log n)$ — the BST’s walk plus a constant-time repair, with the law’s ceiling guaranteeing the walk’s length. The spine’s $O(n)$ search can no longer happen: the law forbids the shape that permits it.',
  },

  {
    kind: 'para',
    text: 'So much for the arithmetic of one insert. The honest test is the one lesson 5.3 failed: the sorted fifteen, fed to the AVL register key by key, with no care taken and no roster known in advance. That build is the next section’s witness — the engine’s own AVL build, run on the exact arrival order that built the height-14 spine. And its delivered height is the number the whole lesson has been earning.',
  },
]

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
  { kind: 'heading', text: 'The AVL witness — the fifteen keys, re-built' },

  {
    kind: 'para',
    text: 'Run the experiment lesson 5.3 failed. The fifteen-PNR roster, inserted in sorted order — the arrival that built the right spine of height 14 and charged Kiran 47187’s search 11 hops — goes into the AVL register instead. Nothing about the booking discipline changes. Each key still rides the BST walk and grafts at a null link, exactly as lesson 5.3 told it. What changes is the law riding underneath. As each graft climbs back up its path, the heights re-read and the balance factors re-check. The moment any node’s band breaks, the matching case fires. On the sorted arrival, every fresh key is the largest so far and lands on the right fringe. So the repairs that fire are the right-turn family: the RR rotation this lesson has already watched, and its zigzag cousin RL when the fringe zigzags. The engine’s own AVL build runs the whole roster this way. And the delivered height is 4 (D05).',
  },

  {
    kind: 'para',
    text: 'Read the census against the two builds of the same fifteen. The naive sorted build: height 14 — the linked list — and Kiran’s search paid 11 hops. The median-first build of 5.3: height 3 — the perfect minimum, ⌈log₂ 16⌉ − 1 by the height law — but bought with the whole sorted roster known in advance. The AVL build: height 4. One level above the perfect tree, comfortably under the bound’s 5.75 — and bought with nothing but the law. No roster known in advance. No ritual. No care taken. The AVL register pays that one level for repairing as the keys arrive, rather than choosing medians by hand. In exchange, the arrival order stops mattering at all: any fifteen keys, in any order, cannot build an AVL tree whose height leaves the band.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The fifteen keys, re-built under the AVL law',
    steps: [
      'Take the two builds of lesson 5.3 first. The sorted arrival built the right spine of height 14, with Kiran 47187’s search paying 11 hops. The median-first rebuild stood at height 3, with the same search costing 4 hops.',
      'So, the AVL build. The same sorted fifteen ride the same walks, but every tipping node is repaired the moment it tips — a constant handful of pointer writes each time, never a data move (D06). The engine’s own build ends at height 4 (D05).',
      'Now, the ceiling. The register’s bound for the fifteen reads 1.44 · log₂ 16 ≈ 5.75. Height 4 sits under it — and since a height is an integer, no AVL build of this roster can exceed 5 at all.',
      'Check the floor. The height law reads ⌈log₂ 16⌉ − 1 = 3: the perfect tree of height 3 holds exactly 15 nodes, and no shallower tree can. The AVL build’s 4 sits one level above that perfect minimum — the price of repairing as the keys arrive.',
      'Hence the search census. At height 4, no search can visit more than h + 1 = 5 nodes — against Kiran’s 11 hops on the spine, the worst case itself more than halved. The register’s honest ledger reads 14 against 4, with 3 below and 5.75 above.',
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
    text: 'Here is the difference in one breath. The median-first rebuild was a build-time ritual: one careful pass, needing the whole roster sorted before the first graft, powerless over the sixteenth booking. The AVL law is a run-time invariant: a condition re-checked and re-repaired at every node of every path, every operation, forever. This is the first structure in the book whose power is not a layout (chapter 2’s contiguity), not a linkage trick (chapter 3’s couplings), and not a build recipe (lesson 5.3’s median). It is a law the structure enforces on itself. And the height bound is what the law pays out: 1.44 · log₂(n + 2), guaranteed, arrival order notwithstanding.',
  },

  {
    kind: 'para',
    text: 'Price the whole build the way chapter 3 taught: count writes, not folklore. Through the entire fifteen-key run, every repair was the same three-write census. Two links re-directed. One head changed. And the booking records never moved — not one PNR was copied, shifted or re-inserted from the first graft to the last (D06). The contrast with the two earlier fixes is the whole lesson in one line. The contiguous slab pays a ripple of shifts to seat one record mid-coach. The median-first ritual pays foreknowledge of the entire roster. The AVL register pays three pointer writes, exactly when needed, and takes the bookings as they come. The rotation is the linked-list craft of chapter 3 doing structural maintenance. Its cost is a constant — so the register can afford the law at every node, forever.',
  },

  { kind: 'heading', text: 'The register’s other balanced tree — the red-black hand-off' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register lists two balanced search trees by name: the AVL and the **red-black tree**. This book’s balance story is deliberately the AVL’s. Its law is local, its census is readable at a glance, and its repairs are the four cases this lesson has pinned. The red-black tree keeps a looser law: a colour band on every root-to-leaf path, with repairs that recolour as well as rotate. Fewer forced repairs on the write side; a slightly taller tree on the read side. Its full mechanics belong to the Algorithms book, under the shelf’s no-duplication contract: cross-referenced here, never duplicated (D07). What this lesson owes you is the hand-off itself. The AVL keeps the stricter balance and the tighter height. The red-black keeps the cheaper write-time behaviour. Which one a system should choose is the Algorithms book’s question, answered with its own witnesses.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: '1962 — the tree that balances itself',
    text: 'The law is older than most of the machinery in this book’s later chapters. G. M. Adelson-Velskii and E. M. Landis, two Soviet mathematicians, published the self-balancing tree in 1962. It was the first search tree reported to keep its own shape law under inserts and deletes — years before the red-black family arrived. The name AVL is simply their initials. And the idea is the seed of everything that followed: a structure could carry an invariant and repair itself locally. A law, not a builder, could guarantee the logarithm. That idea is the seed of every self-balancing structure this shelf meets later — including the B-family that grows onto disk at lesson 5.6.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — rotation identification and after-state traces',
    text: 'The standing families from this lesson (D08). Given an arrival order, or a drawn before-shape, identify the case: the two steps from the tipping node down its taller side spell LL, RR, LR or RL. Then name the repair — one turn at the node, or the child’s turn then the node’s. Then trace the after-state: the tree’s shape, its height, and the balance factor at every node. Both families are drills on one small census. Find the tipping node. Spell the two letters. Count the pointer writes. Read the band at every node. And the four-case table with its three-key witnesses is the register’s own worked example.',
  },

  {
    kind: 'para',
    text: 'The AVL tree ends this lesson still carrying a cost the register has learned to see: its null links. A binary tree with n nodes holds n + 1 of them. The AVL build of the fifteen carries 16 null links — every one a pointer paid for and pointed at nothing. Lesson 5.5 converts that waste into work: the threaded variant, in which the null right links point at inorder successors and the null lefts at predecessors, and the inorder walk runs with no stack and no recursion. Beyond the threads, the unit’s last door opens onto disk — the B-family that fans the tree out to keep the probe count low, where the Database Management Systems book takes the story over. And the balance problem’s answer stands. The law keeps the logarithm. The arrival order has lost its power. And the register can get back to the bookings.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The bookings 41207, then 43952, then 46546 arrive at an empty AVL register, in that order. Read the imbalance, and name the repair.',
        options: [
          'The root’s balance factor reads +2 — the taller side is the left — a Left-Left case, repaired by one right rotation at the root',
          'No imbalance fires: after the third graft the root’s balance factor reads −1, and the spine of three nodes is a legal AVL tree',
          'The root 41207’s balance factor reads −2 — Right-Right, the taller path turning right, then right — and one left rotation at 41207 promotes 43952: 41207 left, 46546 right, every balance factor 0',
          'The root’s balance factor reads −2 — a Right-Left case — so the repair turns the child 43952 right first, then rotates 41207 left',
          'No single restructuring can repair a spine; the register must rebuild the three bookings median-first, 43952 at the root',
        ],
        answer: 2,
        explain:
          'Walk it graft by graft. After the third graft the tree is the right spine: the root’s left is empty (height −1) and its right subtree has height 1. So BF(41207) = (−1) − 1 = −2. From the tipping node, the taller path turns right to 43952 and right again to 46546: RR. The repair is one left rotation at 41207, which promotes 43952 to the root, with 41207 left and 46546 right — every BF 0, height 1 — option 2. Option 0 flips the sign convention. BF is left minus right, so a right-heavy tree reads negative, not +2. Option 1 misreads the arithmetic: the root’s right subtree is a chain of height 1, not a leaf, so the BF is −2 — one level too deep to be legal. Option 3 spells the wrong case: the grandchild 46546 sits on the child’s right, so the second letter is R — RR, not the zigzag RL. Option 4 invents a rebuild. The rotation is O(1) pointer craft — two links re-directed, one head change — and it repairs the spine without reinserting anything (D02, D06).',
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
          'Walk the build. 46546 roots the tree, 41207 grafts at its left, and 43952 walks left, then right, grafting as 41207’s right child. The root’s BF reads height(left = 1) − height(right = −1) = +2, and the taller path turns LEFT then RIGHT: LR. The repair turns the child first — a left rotation at 41207 promotes 43952 above it — and then the right rotation at 46546 lands 43952 in the root: 41207 left, 46546 right, height 1, every BF 0 — option 3. Option 0 applies the straight repair to a zigzag. The single right rotation at 46546 would end 41207 root with BF −2 at the new root — the imbalance relocated, not repaired — so “every balance factor 0” is false. Option 1 names the wrong case outright: 41207 is the left child, and a left rotation at 46546 is not even lawful without a right child to promote. Option 2 miscounts: with the 41207-subtree at height 1 and the right side empty, the root reads +2, not +1 — the band is broken. Option 4 has the right case but the wrong order. The zigzag turns inside-out: the child’s turn straightens the road first, and turning the node first merely relocates the violation.',
      },
      {
        q: 'The fifteen-PNR roster of lesson 5.3 goes into the engine’s own AVL build, inserted in sorted order. What does the build deliver?',
        options: [
          'Height 4 — every tipping node is repaired the moment it tips, the spine of 14 never forms, and 4 sits under the register’s bound 1.44 · log₂ 16 ≈ 5.75 and one above the perfect minimum 3',
          'Height 3 — the AVL build lands exactly on the perfect minimum ⌈log₂ 16⌉ − 1, matching the median-first rebuild of lesson 5.3',
          'Height 14 — the AVL law cannot stop a sorted arrival; the spine forms anyway, and only a median-first rebuild prevents it',
          'Height 5 — the build climbs exactly to the bound 1.44 · log₂ 16 ≈ 5.75, rounded up to the nearest integer',
          'Height 7 — the build fires a rotation only on every second graft, so half of the spine’s excess survives into the final tree',
        ],
        answer: 0,
        explain:
          'The engine’s own AVL build on the sorted fifteen delivers height 4 (D05). Each graft that pushes some ancestor to ±2 fires its matching rotation at once. The spine never gets to form. And the final height sits one level above the perfect minimum 3, and well under the bound’s 5.75 — option 0. Option 1 confuses the guarantee with the gift. The AVL law promises the logarithmic ceiling, not the perfect minimum — repairing as the keys arrive costs the build one level over the hand-picked median-first tree. Option 2 denies the whole design. The sorted arrival cannot build the spine, because every tipping node is repaired the moment it tips, at O(1) per repair (D06). Option 3 misreads the bound as a target. 5.75 is a ceiling the height stays under — and the delivered 4 proves the build does not even need the room. Option 4 invents a rotation census found nowhere in the pins. No spine excess survives, because the law is checked at every node of every path.',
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
          'The rotation is pure pointer craft. The head change plus two link re-directions — three writes on the three-key witness, and nothing else. So its cost is O(1) whatever the register holds (D02, D06) — option 0. Option 1 charges the insert’s walk to the rotation. The walk down to the graft is the BST discipline’s cost; the rotation is the constant repair waiting at its end. Option 2 invents a whole-tree recomputation. The heights re-read only along the path already walked, and the rotation itself touches three nodes. Option 3 imports chapter 2’s ripple — the contiguous slab’s shifting cost, the very cost the pointer craft exists to abolish. No record ever moves (D06). Option 4 is half right and then wrong. The zigzag repairs are two rotations, but two constant turns are still constant — the census does not grow with the subtree.',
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
          'The register lists both trees, but the shelf divides the labour. This book’s balance lesson is the AVL — the local band, the four cases, the bound. The red-black lives in the Algorithms book, cross-referenced at the hand-off and never duplicated (D07) — option 1. Option 0 would duplicate what the contract keeps separate. The two trees are different designs with different laws, not two halves of one seat. Option 2 misplaces the tree: the Database Management Systems book owns the disk-scale B-family of lesson 5.6, not the red-black. Option 3 invents a retirement. Both trees stand on the register; they simply live in different books. Option 4 misplaces both the tree and the proof. This lesson names the bound and deliberately declines its proof, and neither the proof nor the tree lives in the Mathematics shelf’s Discrete Mathematics book.',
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
            q: 'The balance-factor census, both shapes. The register holds the right spine 41207 → 43952 → 46546, every node one right child. Compute the balance factor at each node and name the violation. Then give the balance-factor census of the tree after the left rotation at 41207.',
            solution: [
              'Take the deepest node first. 46546 is a leaf: its left and right are both empty. So BF(46546) = (−1) − (−1) = 0, and its height is 0.',
              'So, the middle node. 43952 has an empty left and the leaf 46546 at its right. So BF(43952) = (−1) − 0 = −1, and its height is 1.',
              'Now, the root. 41207’s left is empty (−1) and its right subtree has height 1. So BF(41207) = (−1) − 1 = −2 — two levels of difference: the AVL violation, at the root, the tipping node.',
              'Check the rotated tree: 43952 at the root over the leaves 41207 and 46546. Each leaf reads BF 0 at height 0, and the root reads 0 − 0 = 0 at height 1.',
              'Hence the spine breaks the law in exactly one place: the root at −2. The rotated tree breaks it nowhere — every BF 0 — and the height drops from 2 to 1.',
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
            q: 'Two case reads, one straight and one zigzag. (a) The bookings arrive 46546, then 43952, then 41207. (b) The bookings arrive 41207, then 46546, then 43952. For each build, name the tipping node, spell the case from the two steps, name the repair, and give the after-state.',
            solution: [
              'Take (a). 46546 grafts as the root, 43952 walks left and grafts as its left child, and 41207 walks left, then left again — the left spine. The root’s BF reads height(left = 1) − height(right = −1) = +2: 46546 is the tipping node.',
              'So, the two steps. 46546 → 43952 turns LEFT, and 43952 → 41207 turns LEFT again: LL, the straight left case. The repair is one right rotation at 46546, promoting 43952.',
              'Now, (b). 41207 grafts as the root, 46546 walks right and grafts as its right child, and 43952 walks right, then left — grafting as 46546’s left child. The root’s BF reads (−1) − 1 = −2: 41207 tips.',
              'Check the two steps. 41207 → 46546 turns RIGHT, then 46546 → 43952 turns LEFT: RL, the zigzag. The repair turns the child first — a right rotation at 46546 promoting 43952 — then a left rotation at 41207 finishes.',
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
            q: 'The LR walk, and why one turn will not do. The bookings arrive 46546, then 41207, then 43952. Walk the build, read the case, and give both turns. Then show why a single right rotation at the root fails: compute the balance-factor census of the tree it produces.',
            solution: [
              'Take the build. 46546 grafts as the root; 41207 walks left and grafts as the left child, the root reading BF = 0 − (−1) = +1 — legal — at height 1.',
              'So, the third booking. 43952 walks 46546 (too large — turn left), then 41207 (too small — turn right), and grafts as 41207’s right child. Bottom-up: BF(41207) = (−1) − 0 = −1; BF(46546) = height(left = 1) − height(right = −1) = +2 — the root tips.',
              'Now, the case. From the tipping node 46546, the taller side turns LEFT to the child 41207, then RIGHT to the grandchild 43952: LR. The repair: a left rotation at the child 41207 promotes 43952 above it, then the right rotation at 46546 lands 43952 in the root.',
              'Check the single-turn failure. Rotate 46546 right once, skipping the child’s turn. The result is 41207 at the root, 46546 at its right, and 43952 riding along as 46546’s left child. The census: BF(46546) = 0 − (−1) = +1, but BF(41207) = (−1) − 1 = −2. The violation is not repaired — only relocated to the new root.',
              'Hence the child-first rule. The left turn at 41207 straightens the zigzag into the LL shape locally, so the right turn at 46546 can land the promotion in the middle — 43952 root, 41207 left, 46546 right, height 1, every BF 0.',
            ],
            answer:
              'LR — a left rotation at the child 41207, then a right rotation at 46546; the after-state is 43952 root, 41207 left, 46546 right, every BF 0. The single right rotation at 46546 instead leaves BF(41207) = −2 at the new root — the imbalance relocated, not repaired.',
          },
          {
            q: 'The fence, not the treadmill — three more bookings. The repaired witness tree stands: 43952 root, 41207 left, 46546 right, height 1, every BF 0. Three more bookings arrive in order: 46000 (the cancelled booking of lesson 5.3), then 47187, then 47828. For each graft, give the walk, the balance-factor census after, and whether a rotation fires. For the graft that trips the law, name the case and give the after-state.',
            solution: [
              'Take 46000. It walks 43952 (too small — turn right), then 46546 (too large — turn left), and grafts at 46546’s null left link. The census: BF(46546) = 0 − (−1) = +1, BF(43952) = 0 − 1 = −1 — both inside the band. No rotation fires, and the tree’s height is 2.',
              'So, 47187. It walks 43952 (too small — turn right), then 46546 (too small — turn right), and grafts as 46546’s right child. The census: BF(46546) = 0 − 0 = 0 with two leaf children, BF(43952) = 0 − 1 = −1 — legal again, no rotation. The height stays 2.',
              'Now, 47828. It walks 43952, then 46546, then 47187 (too small at each — turn right), and grafts as 47187’s right child. Reading up the path: BF(47187) = −1; BF(46546) = 0 − 1 = −1; BF(43952) = 0 − 2 = −2 — the root tips.',
              'Check the case. From 43952 the taller side turns RIGHT to the child 46546, and from 46546 it turns RIGHT again to the grandchild 47187: RR. One left rotation at 43952 promotes 46546. The register’s head re-aims, 43952 drops to the left with 41207 and 46000 below it, and 47187 stays right with 47828 below it.',
              'Hence the after-state census. 46546 root at height 2, BF 0. 43952 at height 1 with the leaves 41207 and 46000, BF 0. 47187 at height 1 with the leaf 47828, BF −1. The law holds everywhere — and two of the three grafts cost nothing but their walks.',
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
            q: 'Six arrival orders, four cases, one destination. The three keys 41207, 43952 and 46546 arrive in each of the six possible orders. For each order, say whether the AVL law trips at the third graft — and if it does, name the case and the repair. Which orders never trip the law, and why?',
            solution: [
              'Take the two orders that open with 43952, the middle key: 43952, 41207, 46546 and 43952, 46546, 41207. The first graft roots 43952; the second key lands on one side, the third on the other. The root ends with two leaf children — BF 0 at every node. Neither order trips the law, and no rotation fires.',
              'So, the four remaining orders trip at the third graft, and each spells one case. 41207 → 43952 → 46546 builds the right spine — RR, one left rotation at 41207 — this lesson’s witness.',
              'Now, 46546 → 43952 → 41207 builds the left spine — LL, one right rotation at 46546. Then 46546 → 41207 → 43952 builds the left zigzag — LR: a left rotation at the child 41207, then a right rotation at 46546. And 41207 → 46546 → 43952 builds the right zigzag — RL: a right rotation at the child 46546, then a left rotation at 41207.',
              'Check the destination. All four repairs end at the same tree — 43952 root, 41207 left, 46546 right, height 1, every BF 0 — and the two no-turn orders end at that same tree directly. Six orders, one final shape.',
              'Hence the honest census. The AVL law is order-sensitive in its repairs but order-insensitive in its outcome: the middle key ends at the root of the three, whether it arrived first (no repair needed) or third (one repair fired). What the law guarantees is not one road but one band.',
            ],
            answer:
              'RR (41207 → 43952 → 46546), LL (46546 → 43952 → 41207), LR (46546 → 41207 → 43952) and RL (41207 → 46546 → 43952) trip the law; the two orders starting 43952 never trip it — the root ends with two leaf children, BF 0; every road ends 43952 root, 41207 left, 46546 right.',
          },
          {
            q: 'The bound, read honestly. The engine’s AVL build of the sorted fifteen delivers height 4. Against it stand the spine’s 14, the perfect minimum 3, and the bound 1.44 · log₂ 16 ≈ 5.75. Place each number. Say what the bound promises and what it does not. And price Kiran 47187’s search in each of the three builds.',
            solution: [
              'Take the floor first. By the height law of lesson 5.2, fifteen nodes force height at least ⌈log₂ 16⌉ − 1 = 3 — the perfect tree of height 3 holds exactly 15 nodes, and no shallower tree can. The median-first build of lesson 5.3 stands exactly there, at 3.',
              'So, the ceiling. The AVL bound reads 1.44 · log₂ 16 ≈ 5.75 for the fifteen: no AVL build of this roster can exceed height 5, since the height is an integer below 5.75. The promise is the band, not a point. The law does not guarantee the minimum — only that the height can never leave the logarithmic neighbourhood.',
              'Now, the engine’s build: height 4. One level above the perfect 3, well under the 5.75 ceiling. That one level is the price of repairing as the keys arrive: the AVL register never sees the sorted roster in advance, so it cannot choose medians by hand. It lands where the local law lands it.',
              'Check the searches. On the spine of height 14, Kiran 47187’s search cost 11 hops. On the AVL build of height 4, no search can visit more than h + 1 = 5 nodes. And the median-first build’s 4 hops remain the best this roster can offer.',
              'Hence the ledger: 14 (the naive spine, arrival-ruled), 4 (the AVL build, law-ruled), 5.75 (the bound, never crossed), 3 (the perfect minimum, foreknowledge-ruled). The AVL law’s honest trade is one level above perfect, in exchange for never caring about the arrival order again.',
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


const lesson54: Lesson = {
  id: 'ds-avl-balance-problem',
  number: '5.4',
  title: 'The Balance Problem: AVL',
  concepts: [
          'The balance problem: the degenerate spine is the linked list',
          'The balance factor census: height(left) − height(right), legal −1/0/+1',
          'The rotation witness: 41207 → 43952 → 46546 and the RR left rotation',
          'The four cases: LL, RR, LR, RL — read from the two steps of imbalance',
          'The AVL law: |BF| ≤ 1 at every node, height within 1.44·log₂(n+2)',
          'The red-black hand-off: the exam’s other balanced tree lives in Algorithms',
  ],
  objectives: [
          'After this lesson you can read the BF census at every node of a drawn tree',
          'After this lesson you can run the RR rotation: 43952 promoted, height 1, every BF 0',
          'After this lesson you can identify the four cases from the node → child → grandchild directions',
          'After this lesson you can price the AVL build: the sorted 15-key spine keeps height 4 (against the spine’s 14)',
          'After this lesson you can price every rotation O(1): pointer re-directions, no data moves',
  ],
  prerequisites: ['ds-bst-search-as-structure'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks54a,
    ...blocks54b,
    ...blocks54c,
  ],
}
/* Seat 5.5 — “The Threaded Binary Tree, Named”. Part A: the null-census
   builder ds55NullCensusSvg() (the balanced 15-PNR roster tree of lesson 5.3 —
   root 45264, the perfect fifteen at height 3 — with all sixteen null links
   drawn as dashed amber stubs, two in every leaf, and the census panel deriving
   2n − (n − 1) = n + 1 = 16) + the FIRST third of the lesson — the
   wasted-pointer census recited from lesson 5.4’s close (the AVL register
   balanced at height 4 and still carrying 16 null links), the link ledger
   2n = (n − 1) + (n + 1), the shape-blind census (the spine’s 15 left nulls +
   1 right null), and the nulls read as the sorted roster’s sixteen gap
   slots. */

/* ------------------------------------------------------------------ */
/* THE NULL CENSUS — the balanced roster tree of lesson 5.3 (root      */
/* 45264; 42640 and 47828 at level 1; 41538, 43952, 46546 and 49110    */
/* at level 2; the eight leaves at level 3 — 41207, 45905 and 47187   */
/* pinned, the five unpinned roster numbers standing in their sorted   */
/* places as dashed “…” circles). The 14 child edges are solid; every  */
/* leaf draws two dashed null stubs ending in open squares — the      */
/* sixteen empty seats. The census panel carries the ledger:          */
/* 15 × 2 = 30 fields, minus the tree law’s n − 1 = 14 child links,   */
/* leaves 16 = n + 1 null links, all held by the eight leaves.        */
/* ------------------------------------------------------------------ */
function ds55NullCensusSvg(): string {
  const W = 1000
  const H = 560

  const box = (cx: number, cy: number, label: string): string =>
    '<rect x="' + (cx - 28) + '" y="' + (cy - 13) + '" width="56" height="26" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + label + '</text>'

  const ph = (cx: number, cy: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'

  const edge = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.2"/>'

  /* the two dashed null stubs of one leaf, ending in open squares */
  const nulls = (cx: number, cy: number): string => {
    const sx = cy === 366 ? 12 : 9
    const y0 = cy === 366 ? 381 : 376
    let s = ''
    for (const dir of [-1, 1]) {
      const ex = cx + dir * 27
      s +=
        '<line x1="' + (cx + dir * sx) + '" y1="' + y0 + '" x2="' + ex + '" y2="403" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<rect x="' + (ex - 4.5) + '" y="403" width="9" height="9" fill="none" stroke="#d97706" stroke-width="1.2"/>'
    }
    return s
  }

  const edges =
    edge(500, 129, 300, 185) + edge(500, 129, 700, 185) +
    edge(300, 211, 200, 267) + edge(300, 211, 400, 267) +
    edge(700, 211, 600, 267) + edge(700, 211, 800, 267) +
    edge(200, 293, 150, 353) + edge(200, 293, 250, 353) +
    edge(400, 293, 350, 353) + edge(400, 293, 450, 353) +
    edge(600, 293, 550, 353) + edge(600, 293, 650, 353) +
    edge(800, 293, 750, 353) + edge(800, 293, 850, 353)

  const nodes =
    box(500, 116, '45264') +
    box(300, 198, '42640') + box(700, 198, '47828') +
    box(200, 280, '41538') + box(400, 280, '43952') + box(600, 280, '46546') + box(800, 280, '49110') +
    box(150, 366, '41207') + ph(250, 366) + ph(350, 366) + ph(450, 366) +
    box(550, 366, '45905') + box(650, 366, '47187') + ph(750, 366) + ph(850, 366)

  const stubs =
    nulls(150, 366) + nulls(250, 366) + nulls(350, 366) + nulls(450, 366) +
    nulls(550, 366) + nulls(650, 366) + nulls(750, 366) + nulls(850, 366)

  const legend =
    '<line x1="16" y1="72" x2="44" y2="72" stroke="#64748b" stroke-width="2"/>' +
    '<text x="50" y="76" font-size="12" fill="#334155">child link — 14</text>' +
    '<line x1="170" y1="72" x2="198" y2="72" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<text x="204" y="76" font-size="12" fill="#334155">null link — 16, the empty seats</text>'

  const panel =
    '<rect x="24" y="440" width="952" height="108" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="462" font-size="13" font-weight="700" fill="#1e293b">THE NULL CENSUS — 2n − (n − 1) = n + 1 = 16</text>' +
    '<text x="40" y="482" font-size="12" fill="#1e293b">the field census: 15 nodes × 2 links = 30 — a left and a right in every record (lesson 5.2’s seats)</text>' +
    '<text x="40" y="500" font-size="12" fill="#1e293b">the tree law: every node except the root is one parent’s child — n − 1 = 14 child links (lesson 5.1)</text>' +
    '<text x="40" y="518" font-size="12" fill="#334155">the remainder: 30 − 14 = 16 null links — n + 1, one more than the roster itself, whatever the shape</text>' +
    '<text x="40" y="536" font-size="12" fill="#334155">the eight leaves hold all sixteen, two apiece: 8 × 2 = 16 · the spine of lesson 5.3 holds the same sixteen: 15 left nulls + 1 right null</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The balanced fifteen-node roster tree with its sixteen null links marked: the root 45264 over 42640 and 47828, over 41538, 43952, 46546 and 49110, and eight leaves along the bottom — 41207, the unpinned roster numbers standing in their sorted places, 45905, 47187 and the remaining unpinned numbers — every leaf drawing two dashed null stubs that end in open squares; the census panel derives thirty link fields minus fourteen child links equals sixteen null links, n plus one, all held by the eight leaves two apiece." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The wasted-pointer census — the balanced roster tree and its sixteen null links</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The median-first tree of lesson 5.3 — fifteen PNRs, height 3, eight leaves — with every null link drawn as a dashed stub ending in an open square: the fields paid for and aimed at nothing.</text>' +
    legend +
    edges +
    nodes +
    stubs +
    '<text x="500" y="428" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">sixteen empty seats — two in every leaf</text>' +
    panel +
    '</svg>'
  )
}

export const blocks55a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 5.4 ended on a number hiding in plain sight, and this lesson exists to spend it. Picture the desk one more time. The AVL register had done its work: the fifteen-PNR roster, inserted in sorted order — the arrival that once built a spine of height 14 — now stood balanced at height 4. Every balance factor sat inside the band. The arrival order had lost its power over the shape. And yet the closing ledger counted what the balance had not touched: sixteen **null links** — pointer fields the desk pays for in full, aimed at nothing at all. A null link is an empty seat: a pointer that points nowhere. Each one is a **wasted pointer** — the register’s name for a field paid for and aimed at nothing. Lesson 5.2 saw the waste first. It admitted that every leaf wastes two links, and a tree full of leaves wastes plenty. And it promised that lesson 5.5 would put those wasted links to work. You are reading that lesson now. The work it does is older than the AVL itself: an idea from 1960, one that turns the tree’s emptiest fields into its most useful ones.',
  },

  {
    kind: 'para',
    text: 'The idea deserves its own arc, because the **threaded binary tree** is a named structure of the register — not a footnote to balance. Here is the arc, step by step. First, the waste must be measured honestly. This book’s habit is a census, and this census carries a law: a binary tree with n nodes carries exactly n + 1 null links. The roster tree’s sixteen will be counted twice — once by arithmetic, once by looking. Then comes the conversion: the null links become **threads**, each aimed at a neighbour in the sorted roster. A thread is a re-aimed null — a pointer that used to say nothing, now pointing at a name. Then comes the payoff. The inorder walk — the walk that prints the roster sorted — runs with no stack and no recursion at all. Why? Because the tree now carries the answer to “what comes next?” in the very fields that used to say nothing. And then comes the honest bill: the **tags** — a small census of bits that tells a child link from a thread — and the heavier insert that threading charges. The examination register names the whole design, and this lesson closes by reading that register.',
  },

  {
    kind: 'para',
    text: 'Set the scene with the witness this lesson will carry throughout. It is the median-first roster tree of lesson 5.3 — the balanced build, with Harsh’s 45264 at the root, standing at the perfect height 3. Count the storeys with me: one root, two children, four grandchildren, eight leaves — the fifteen PNRs seated exactly. Lesson 5.4’s AVL build of the same roster stood one level taller, at height 4. Put the two trees side by side, and the coming point arrives on its own: perfect or merely balanced, both carry the same sixteen null links, because the **null census** belongs to the node count and never to the shape. Now the desk’s register is about to be audited link by link. The audit’s first finding is stark. Of the thirty pointer fields the desk pays for, fourteen carry children — and sixteen buy nothing at all.',
  },

  { kind: 'heading', text: 'The wasted-pointer census — sixteen empty seats' },

  {
    kind: 'para',
    text: 'Count the way the census-taker counts: by fields, not by nodes. Lesson 5.2 pinned the record for us — every binary-tree node carries two links, a left and a right, each either aimed at a child or null. So fifteen nodes carry fifteen times two: thirty links in all. That is the whole inventory. Every question about links is really a question about how these thirty are spent. Now price the children. The tree law of lesson 5.1 does it: every node except the root is the child of exactly one node, and each parent-child bond is one link. So exactly fourteen of the thirty are child links — no more and no fewer. The remaining sixteen are the null links, the fields that point at nothing. And the **link ledger** closes itself: 30 − 14 = 16, which is n + 1 at n = 15. The ledger’s rule is simple: child link or null, every field is one or the other, and the two together must account for all thirty.',
  },

  {
    kind: 'derivation',
    title: 'The null census — why n + 1, exactly',
    statement: 'A binary tree with n nodes carries exactly n + 1 null links. The derivation uses only two laws this book has already pinned: the two-link record of lesson 5.2 and the tree law of lesson 5.1.',
    steps: [
      { label: 'The field census', formula: '2n', explanation: 'Lesson 5.2’s record: every node carries a left link and a right link, used or not. So n nodes own 2n link fields — and the roster tree owns 30.' },
      { label: 'The tree law prices the children', formula: 'n - 1', explanation: 'Every node except the root is the child of exactly one node, and one bond is one link. So exactly n − 1 fields are child links. No child is pointed at twice, and no parentless node exists but the root.' },
      { label: 'Subtract', formula: '2n - (n - 1) = n + 1', explanation: 'Each field is either a child link or a null — there is no third kind. So the nulls are the remainder: 2n − (n − 1) = n + 1, which reads 16 at n = 15.' },
      { label: 'The leaf census confirms', formula: '8 \\times 2 = 16', explanation: 'On the perfect tree, every null belongs to a leaf, and each of the eight leaves owns two. So 8 × 2 = 16 — the same count, reached this time with no arithmetic at all.' },
    ],
    result: 'A binary tree with n nodes carries exactly n + 1 null links. The roster tree’s fifteen nodes carry sixteen — whether the tree stands perfect at height 3, AVL-balanced at 4, or degenerate at 14. The count never asks about the shape.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE NULL CENSUS — n + 1 null links, whatever the shape',
    text: 'The count is shape-blind. Say it plainly: change the shape, and the nulls stay the same. The perfect tree holds its sixteen nulls in eight leaves, two apiece. The AVL build of the same roster stands one level taller — and still holds sixteen. Its internal nodes own nulls too, so the leaf census alone no longer works there, but the link arithmetic does. Even the degenerate spine — fifteen nodes in a right-hand column — holds sixteen. Where exactly? Fifteen null left links down the column, and one null right link at the bottom. Why does the census ignore the shape? Because the two laws that derive it do. The record is two fields per node. The tree law is one parent per non-root. Neither law ever asks about the shape.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'null link', def: 'A link field that points at nothing — lesson 5.2’s empty seat, lesson 5.3’s gap verdict. It is where every failed search ends, and it is where every insert grafts.' },
      { term: 'the null census', def: 'The law that a binary tree with n nodes carries exactly n + 1 null links. In small words: 2n fields, n − 1 of them spent on children, the rest null.' },
      { term: 'wasted pointer', def: 'The register’s name for a null link before this lesson converts it. It is a field paid for — it occupies the record like any pointer — yet aimed at nothing.' },
      { term: 'the link ledger', def: 'The accounting identity 2n = (n − 1) + (n + 1). It says every one of the 2n fields is either one of the n − 1 child links or one of the n + 1 nulls. Nothing is left over.' },
    ],
  },

  {
    kind: 'para',
    text: 'Now look at the tree until the sixteen become things you can see, not just a number. The figure below draws the balanced roster tree with every null link marked. Each of the eight leaves sends out two short dashed stubs. Each stub ends in an open square — an empty seat. And the seven internal nodes send out none. Why? Because on the perfect build, every internal node owns two children. The drawing makes the waste something your eyes can see: the tree’s whole bottom storey is rimmed with empty pointers, two per leaf. Count them against the tree itself: more nulls than there are leaves, and one more null than there are nodes. The panel beneath the tree carries the arithmetic — the field census, the tree law, the subtraction — so the eye and the ledger tell one story.',
  },

  {
    kind: 'figure',
    caption: 'The wasted-pointer census, drawn: the balanced roster tree of lesson 5.3 — root 45264, height 3, eight leaves — with all sixteen null links drawn as dashed stubs ending in open squares, two in every leaf. Below, the census panel derives 2n − (n − 1) = n + 1 = 16 from the field census and the tree law. It also names the spine’s share: fifteen left nulls plus one right null — the same sixteen again.',
    svg: ds55NullCensusSvg(),
  },

  {
    kind: 'para',
    text: 'The census rewards one more reading. It explains where the nulls are allowed to sit — and therefore what they can mean. Here is the rule: a null link always hangs where a child could have stood. Look under Indrayani’s 45905. There is a left-shaped empty seat, and a right-shaped one. Lesson 5.3 already taught the desk to read them as gap verdicts. Remember? The failed search for the absent 46000 ended at her null right link. The insert that re-registered that booking grafted at exactly that seat. So every null link names a gap in the sorted roster. The seat under 45905’s right link is the gap between her name and whatever name follows hers. Sixteen nulls, sixteen gaps. The next paragraph counts the roster’s gaps, to check that the two censuses agree.',
  },

  {
    kind: 'para',
    text: 'Count the gaps in a sorted list of n names with me. There are n − 1 gaps between adjacent names — fourteen on the roster. Then there are two ends: the gap before the first name, and the gap after the last. Fourteen plus two is sixteen. And sixteen is n + 1 — the null census again, reached from the far side. The correspondence is exact. It is the deepest sentence in this lesson, so read it slowly: every null link sits at one gap of the sorted roster. And every gap of the sorted roster sits under exactly one null link. The tree’s emptiest fields are the sorted order’s own landmarks, position by position. The whole idea of threading is to make that correspondence real: aim each null across its gap, at the name on the other side.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The empty seats are the sorted order’s landmarks',
    text: 'Set the two censuses side by side and look. The link census: 2n fields, n − 1 children, n + 1 nulls. The order census: n names, n − 1 interior gaps, 2 ends. Both land on n + 1. Not by coincidence. Each null link occupies one gap position. Each gap position is one null link. When the next section threads the tree, the thread from a null link will point across its gap at the adjacent name. Fourteen threads will run between neighbours. The two end threads will anchor at the walk’s head. The waste and the order are the same sixteen objects, read two ways.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Count the sixteen nulls on the balanced roster tree',
    steps: [
      'Take the census level by level, top down. The root 45264 owns two children and no nulls. The level-1 pair — 42640 and 47828 — own two children each, and no nulls. The level-2 four — 41538, 43952, 46546 and 49110 — own two children each, and no nulls. That is seven internal nodes, fourteen child links — and not one null yet.',
      'So, look at the bottom storey: the eight leaves. They are Abhay’s 41207, the unpinned leaf beside him, the two unpinned leaves under 43952, Indrayani’s 45905, Kiran’s 47187, and the two unpinned leaves under 49110. They own no children at all. Each owns two links — so two nulls apiece.',
      'Now, multiply: 8 × 2 = 16 null links on the leaf storey. The arithmetic agrees — 2 × 15 = 30 fields, minus the 14 child links the tree law demands, leaves 16.',
      'Check the gap census too. The sorted roster’s fifteen names carry 14 interior gaps and 2 ends — 16 positions. Each one sits under exactly one null link.',
      'Hence the census, stated three ways and true every time: sixteen nulls by the leaf count, sixteen by the link arithmetic, sixteen by the order’s own gaps. That is n + 1 — the perfect tree wearing its waste evenly.',
    ],
    answer: 'The balanced roster tree carries 16 null links — two in each of its eight leaves — confirmed by the link ledger 30 − 14 = 16 and by the sorted roster’s 14 interior gaps plus 2 ends.',
  },

  {
    kind: 'para',
    text: 'The shape-blindness deserves its own witness. Examinations love to ask the census of a drawn tree — and the drawn tree is usually not perfect. So take lesson 5.3’s degenerate spine: the fifteen PNRs inserted in sorted order, every node one right child, height 14. Walk down that column with me. Every node owns a left link. None of those left links is used. That is fifteen null left links. The deepest node also owns a right link, and it points at nothing: one null right link. Fifteen plus one is sixteen. The same census as the perfect tree — on a shape as unlike perfection as fifteen nodes can build. The AVL build at height 4 lands somewhere between. Its nulls are scattered through the levels. Its census is sixteen all the same. So the null count is the tree’s fingerprint of count, not of shape. That is exactly why you can rely on it as a law.',
  },

  {
    kind: 'formula',
    name: 'The null census',
    latex: '\\text{nulls} = 2n - (n - 1) = n + 1',
    note: 'A binary tree with n nodes carries exactly n + 1 null links. On the fifteen-PNR roster that is sixteen — perfect, AVL-balanced or degenerate alike. The link ledger closes cleanly: 2n fields, n − 1 child links, n + 1 nulls.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two classic null-census misreads',
    text: 'Two traps, and both are classics. Here is the first: n − 1 is not the null census. It is the child census — the tree law’s edges. The nulls are what remains after the children are subtracted. On the roster that is 16, not 14. A candidate who answers 14 to a null-count question has priced the edges and forgotten the empties. Here is the second trap: “two nulls per leaf” is a perfect-tree fact, not a law. On the spine only the deepest node is a leaf. Yet the nulls are still sixteen, living up and down the column. The leaf census works only when every null belongs to a leaf — and that is exactly the perfect build. The safe road is the ledger, every time: two fields per node, minus one child link per non-root, equals n + 1 nulls. The shape never enters the arithmetic.',
  },

  {
    kind: 'para',
    text: 'So the register stands at the question this lesson was named for. Look at the numbers once more. The desk pays for thirty link fields. Fourteen carry children. Sixteen point at nothing. And those sixteen sit — the gap census just proved it — at exactly the sorted roster’s sixteen gap positions. Now think about the recursive inorder walk, the walk that prints that very roster. It never consults the null links. It climbs, it descends, and it borrows a stack to remember where it came from. Meanwhile the answer it keeps re-deriving — where is the next name? — sits unasked in the empty fields. What a waste of a hiding place! The next section performs the conversion the register has been waiting for since 1960: aim each null link across its gap, call the aim a thread, and let the tree answer its own walking questions.',
  },
]

/* Seat 5.5 — “The Threaded Binary Tree, Named”. Part B: the thread-walk
   builder ds55ThreadWalkSvg() (the threaded roster tree: the 14 child edges
   solid, the 16 threads as dashed curves — amber successor threads from the
   leaves’ right links, violet predecessor threads from their left links, the
   two end threads wrapping to the head chip — plus the walk lane of 15
   chips, every advance marked T for a one-hop thread or D for a descent, and
   the walk census panel) + the MIDDLE third of the lesson — THE THREAD IDEA
   (the definition, the thread census table of all sixteen, the header node,
   the two surprises) and THE STACKLESS WALK (the successor rule, the
   THREADED-INORDER algorithm, the hop-by-hop walk table, the memory trade
   against the recursion’s call stack). */

/* ------------------------------------------------------------------ */
/* THE THREADED ROSTER TREE — the same median-first tree with its     */
/* sixteen nulls converted: 14 child edges stay solid; every thread    */
/* is a dashed curve — amber from a leaf’s right link up to its        */
/* inorder successor, violet from a leaf’s left link back to its      */
/* predecessor. The first name’s left thread and the last name’s      */
/* right thread wrap around to the head chip at the far left, closing  */
/* the ring. Below, the walk lane: fifteen chips in visit order,      */
/* each advance marked T (one thread hop) or D with its hop count     */
/* (a descent: right, then left while the left link is a child), and  */
/* the census panel: 15 visits, 7 T hops, 7 D descents costing 11     */
/* hops, the 3-hop opening walk, 0 frames.                            */
/* ------------------------------------------------------------------ */
function ds55ThreadWalkSvg(): string {
  const W = 1000
  const H = 640

  const box = (cx: number, cy: number, label: string): string =>
    '<rect x="' + (cx - 28) + '" y="' + (cy - 13) + '" width="56" height="26" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + label + '</text>'

  const ph = (cx: number, cy: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'

  const edge = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.4"/>'

  /* a dashed thread curve with an arrowhead at its end, aimed along the
     tangent from the control point to the end point */
  const thread = (sx: number, sy: number, cx: number, cy: number, ex: number, ey: number, color: string): string => {
    const dx = ex - cx
    const dy = ey - cy
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const nx = -uy
    const ny = ux
    const bx = ex - 9 * ux
    const by = ey - 9 * uy
    const p1 = (bx + 3.5 * nx).toFixed(1) + ',' + (by + 3.5 * ny).toFixed(1)
    const p2 = (bx - 3.5 * nx).toFixed(1) + ',' + (by - 3.5 * ny).toFixed(1)
    return (
      '<path d="M ' + sx + ' ' + sy + ' Q ' + cx + ' ' + cy + ' ' + ex + ' ' + ey + '" fill="none" stroke="' + color + '" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      '<polygon points="' + ex + ',' + ey + ' ' + p1 + ' ' + p2 + '" fill="' + color + '"/>'
    )
  }

  /* the tree: root 45264; 42640 and 47828; 41538, 43952, 46546, 49110;
     the eight leaves — 41207, three unpinned, 45905, 47187, two unpinned */
  const edges =
    edge(500, 129, 300, 177) + edge(500, 129, 700, 177) +
    edge(300, 203, 200, 249) + edge(300, 203, 400, 249) +
    edge(700, 203, 600, 249) + edge(700, 203, 800, 249) +
    edge(200, 275, 150, 323) + edge(200, 275, 250, 323) +
    edge(400, 275, 350, 323) + edge(400, 275, 450, 323) +
    edge(600, 275, 550, 323) + edge(600, 275, 650, 323) +
    edge(800, 275, 750, 323) + edge(800, 275, 850, 323)

  const nodes =
    box(500, 116, '45264') +
    box(300, 190, '42640') + box(700, 190, '47828') +
    box(200, 262, '41538') + box(400, 262, '43952') + box(600, 262, '46546') + box(800, 262, '49110') +
    box(150, 336, '41207') + ph(250, 336) + ph(350, 336) + ph(450, 336) +
    box(550, 336, '45905') + box(650, 336, '47187') + ph(750, 336) + ph(850, 336)

  /* the head chip and the two end threads: 41207’s left thread arrives
     from the right; the last leaf’s right thread wraps under the tree */
  const head =
    '<rect x="38" y="178" width="46" height="24" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>' +
    '<text x="61" y="194" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">head</text>' +
    '<text x="96" y="228" font-size="12" fill="#7c3aed">the head — the ring’s anchor</text>'

  const wrapEnd =
    '<path d="M 874 344 C 920 372 920 426 850 426 L 100 426 C 66 426 58 372 58 206" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>' +
    '<polygon points="58,206 54.5,216 61.5,216" fill="#d97706"/>'

  /* amber successor threads — from each leaf’s right link to the next name */
  const succ =
    thread(174, 344, 222, 322, 194, 278, '#d97706') +
    thread(274, 344, 322, 300, 306, 206, '#d97706') +
    thread(374, 344, 400, 322, 394, 278, '#d97706') +
    thread(474, 344, 536, 258, 506, 132, '#d97706') +
    thread(574, 344, 622, 322, 608, 278, '#d97706') +
    thread(674, 344, 722, 300, 706, 206, '#d97706') +
    thread(774, 344, 824, 322, 808, 278, '#d97706')

  /* violet predecessor threads — from each leaf’s left link to the previous name */
  const pred =
    thread(126, 344, 70, 320, 86, 200, '#7c3aed') +
    thread(226, 344, 176, 318, 208, 278, '#7c3aed') +
    thread(326, 344, 272, 296, 294, 206, '#7c3aed') +
    thread(426, 344, 404, 320, 406, 278, '#7c3aed') +
    thread(526, 344, 464, 262, 494, 132, '#7c3aed') +
    thread(626, 344, 574, 320, 594, 278, '#7c3aed') +
    thread(726, 344, 664, 296, 688, 206, '#7c3aed') +
    thread(826, 344, 772, 318, 792, 278, '#7c3aed')

  /* the walk lane: fifteen chips in visit order, the advance between
     each pair marked T (thread hop) or D with its hop count */
  const laneNames = ['41207', '41538', '…', '42640', '…', '43952', '…', '45264', '45905', '46546', '47187', '47828', '…', '49110', '…']
  const advances = ['T', 'D¹', 'T', 'D²', 'T', 'D¹', 'T', 'D³', 'T', 'D¹', 'T', 'D²', 'T', 'D¹']
  let lane = '<text x="16" y="446" font-size="13" font-weight="700" fill="#1e293b">THE STACKLESS WALK — the fifteen visits, and how each advance was paid</text>'
  for (let i = 0; i < 15; i++) {
    const x = 20 + i * 62
    const cx = x + 23
    const unpinned = laneNames[i] === '…'
    lane +=
      '<text x="' + cx + '" y="471" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">' + (i + 1) + '</text>' +
      '<rect x="' + x + '" y="476" width="46" height="24" rx="5" fill="#e2e8f0" stroke="' + (unpinned ? '#94a3b8' : '#64748b') + '" stroke-width="1.4"' + (unpinned ? ' stroke-dasharray="4 3"' : '') + '/>' +
      '<text x="' + cx + '" y="492" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + laneNames[i] + '</text>'
    if (i < 14) {
      const isT = advances[i] === 'T'
      lane += '<text x="' + (x + 54) + '" y="491" text-anchor="middle" font-size="12" font-weight="700" fill="' + (isT ? '#d97706' : '#2563eb') + '">' + advances[i] + '</text>'
    }
  }
  lane += '<text x="938" y="491" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">→ head</text>'

  const panel =
    '<rect x="24" y="516" width="952" height="110" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="538" font-size="13" font-weight="700" fill="#1e293b">THE WALK CENSUS — 15 visits · 0 frames · no stack, no recursion</text>' +
    '<text x="40" y="558" font-size="12" fill="#1e293b">T — a one-hop thread advance (7 between names) · D — a descent: right, then left while the left link is a child (7, costing 11 hops)</text>' +
    '<text x="40" y="576" font-size="12" fill="#334155">the opening walk: 45264 → 42640 → 41538 → 41207, three hops to the first name · the longest descent D³ runs the root’s right side down to 45905</text>' +
    '<text x="40" y="594" font-size="12" fill="#334155">the closing hop: the last name’s right thread wraps to the head — the ring closes and the walk stops</text>' +
    '<text x="40" y="612" font-size="12" fill="#334155">the recursion of lesson 5.2 borrowed up to 4 live frames at height 3 · this walk holds one node pointer and borrows nothing</text>'

  const legend =
    '<line x1="16" y1="72" x2="44" y2="72" stroke="#64748b" stroke-width="2"/>' +
    '<text x="50" y="76" font-size="12" fill="#334155">child link — 14</text>' +
    '<line x1="170" y1="72" x2="198" y2="72" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<text x="204" y="76" font-size="12" fill="#334155">successor thread — the right links</text>' +
    '<line x1="440" y1="72" x2="468" y2="72" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<text x="474" y="76" font-size="12" fill="#334155">predecessor thread — the left links</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The threaded roster tree: fourteen solid child links and sixteen dashed thread curves — amber successor threads climbing from each leaf’s right link to the next name in the sorted roster, violet predecessor threads from each left link back to the previous name, and the two end threads wrapping around to a head chip at the left that closes the ring; below, a walk lane of fifteen chips in visit order — 41207, 41538, the unpinned names, 42640, 43952, 45264, 45905, 46546, 47187, 47828, 49110 and the last unpinned name — each advance marked T for a one-hop thread or D for a descent with its hop count; the census panel records fifteen visits, seven thread hops, seven descents costing eleven hops, the three-hop opening walk and zero stack frames." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The threaded roster tree — the stackless inorder walk</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The sixteen null links have become sixteen threads, and the walk lane below runs on them — no stack, no recursion.</text>' +
    legend +
    edges +
    nodes +
    succ +
    pred +
    wrapEnd +
    head +
    lane +
    panel +
    '</svg>'
  )
}

export const blocks55b: Block[] = [
  { kind: 'heading', text: 'The thread idea — pointing the nulls at the neighbours' },

  {
    kind: 'para',
    text: 'The idea is one sentence long. Every later paragraph of this lesson is its consequence. Here it is: aim each null right link at its node’s inorder successor. Aim each null left link at its inorder predecessor. Those two words deserve their glosses. The successor is the next name in the sorted roster. The predecessor is the name before it. They are roster neighbours — the names adjacent in the sorted sequence. Lesson 5.3 defined them for you already: the inorder successor is the right subtree’s leftmost node, the stand-in a two-child delete promotes. Threading simply refuses to let that adjacency live only in the walk’s computation. It welds the adjacency into the tree’s own fields. After threading, the tree carries two orders at once. In its child links: the parent-and-child order. In its threads: the sorted-roster order. And the empty seats have become signposts.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE THREADED BINARY TREE — null links re-aimed at the neighbours',
    text: 'A binary tree is threaded when its null links have been replaced by threads: every null right link points at the node’s inorder successor, and every null left link at its inorder predecessor. In five-year-old words: the empty seats stop saying nothing. Each one gets a finger pointing at the next name in line — or at the name before — so the tree always knows who comes next. The full version — both sides threaded — is the **fully threaded tree** (also called the doubly threaded tree), and it is this lesson’s witness; the variants that thread only the right links are the single-threaded or **right-threaded trees**, cheaper by half and one-directional. Two special links exist, because the sorted order has two ends: the first name’s left link and the last name’s right link have no neighbours to point at. The classic design aims them at a **header node** — one extra record, seated outside the roster, that anchors the ring. In this book’s figures, threads are drawn dashed and child links solid — the drawing convention the tag field of the next section must make machine-readable.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'thread', def: 'A null link re-aimed at a sorted-roster neighbour. It is the threaded version of a field that used to point at nothing.' },
      { term: 'successor thread', def: 'A null right link aimed at the node’s inorder successor — the next name in the sorted roster. Drawn dashed amber in this lesson’s figures.' },
      { term: 'predecessor thread', def: 'A null left link aimed at the node’s inorder predecessor — the name before it. Drawn dashed violet in this lesson’s figures.' },
      { term: 'fully threaded tree', def: 'The doubly threaded variant: both null links threaded at every node. The roster walks forward on the right threads, and backward on the left.' },
      { term: 'right-threaded tree', def: 'The single-threaded variant: only the null right links become threads, and the left links keep their nulls. One direction of walking, half the conversion.' },
      { term: 'header node', def: 'The one extra record the classic design seats outside the roster. The first name’s left thread and the last name’s right thread aim at it, closing the sorted order into a ring.' },
    ],
  },

  {
    kind: 'para',
    text: 'Count what the conversion costs. The answer is the census-taker’s favourite: nothing was added, nothing removed — only the aims changed. The roster tree carried sixteen null links before. It carries sixteen threads after — eight **successor threads** riding in the leaves’ right fields, eight **predecessor threads** in their left fields. And every one of the sixteen rides in a field the tree was already paying for. This is the thread idea’s elegance, and it deserves to be said plainly. The plain tree of lesson 5.3 and the threaded tree of this lesson hold the very same number of link fields — not one more, not one fewer. What changed is that sixteen of the thirty aims moved from “nothing” to “the neighbour”. The register was renting thirty fields and using fourteen. Now all thirty point somewhere: fourteen at children, fourteen at adjacent names, and two at the head.',
  },

  {
    kind: 'table',
    caption: 'The thread census of the roster tree, one row per leaf. Each of the eight leaves holds two threads, and the table lists the name each one aims at. Fourteen threads cross the interior gaps of the sorted roster. The two end threads — 41207’s left and the last leaf’s right — anchor at the head. The pinned leaves are named; the five unpinned roster numbers stand in their sorted places.',
    head: ['The leaf', 'Its left thread → predecessor', 'Its right thread → successor'],
    rows: [
      ['41207', 'the head', '41538'],
      ['the unpinned leaf at 41538’s right', '41538', '42640'],
      ['the unpinned leaf at 43952’s left', '42640', '43952'],
      ['the unpinned leaf at 43952’s right', '43952', '45264'],
      ['45905', '45264', '46546'],
      ['47187', '46546', '47828'],
      ['the unpinned leaf at 49110’s left', '47828', '49110'],
      ['the unpinned leaf at 49110’s right', '49110', 'the head'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the census table for its surprises — two of them are standing examination questions. Surprise one: a thread can point at the node’s own parent. Indrayani’s right thread aims at 46546 — who is also her parent. Kiran’s left thread aims at 46546, his parent too. Parentage and adjacency are different relations. Sometimes they land on the same node — and only the tag field of the next section tells the machine which is which. Surprise two: a thread can climb the whole tree. The unpinned leaf at 43952’s right holds a successor thread aimed at the root 45264 — three levels up. Threads do not respect the parent-child geometry at all. They respect only the sorted roster. That is the drawing convention’s whole job: solid edges for the family, dashed curves for the order. And any dashed curve in an examination figure can be checked by exactly one test: it must aim at the adjacent name.',
  },

  {
    kind: 'para',
    text: 'The two end threads get their own paragraph, because the sorted order has exactly two ends — and the tree must say something with them. The first name in the roster is Abhay’s 41207. He has no predecessor, so his left thread has no neighbour to aim at. The last name — the unpinned leaf at 49110’s right — has no successor. What can those two threads do? The classic answer, from the idea’s first report, is the header node: one extra record, not a booking at all, seated beside the register. The first name’s left thread aims at the head. The last name’s right thread aims at the head too. Together the threads close the sorted roster into a ring. Start at the head, follow successors all the way around, and the walk returns to the head — and stops. The header costs one record. What does it buy? A starting gun and a finish line, in the same field. That is why the design has kept it since 1960.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Thread the tree — the eight right links named',
    steps: [
      'Take the leaves in sorted order, starting at the first name. 41207’s right link is null. His successor is the roster’s second name, 41538 — who is also his parent. Thread one aims there, one storey up.',
      'So, the unpinned leaf beside him — the roster’s third name. Its successor is the fourth name, 42640, two storeys above. Thread two climbs out of the leaf storey, all the way to the level-1 node.',
      'Now, the pair under 43952 — the roster’s fifth and seventh names. Their successor threads aim at the sixth name, 43952 — their own parent — and at the eighth name, 45264: the root, three storeys up.',
      'Check the right half the same way. 45905’s successor is 46546, her parent. 47187’s is 47828, two storeys up. And the unpinned pair under 49110 aim at 49110 and — for the roster’s last name — at the head.',
      'Hence the eight successor threads. The eight predecessor threads are the same census, mirrored at the same leaves: sixteen threads in all — fourteen across the interior gaps, two anchored at the head — and not one field added to the register.',
    ],
    answer: 'The eight successor threads: 41207 → 41538, the unpinned leaf at 41538’s right → 42640, the leaf at 43952’s left → 43952, the leaf at 43952’s right → 45264, 45905 → 46546, 47187 → 47828, the leaf at 49110’s left → 49110, and the leaf at 49110’s right → the head.',
  },

  {
    kind: 'para',
    text: 'The conversion is done, and the payoff can be stated before it is walked. Remember the inorder successor — the object lesson 5.3’s delete had to hunt for, down through the right subtree? It is also the object the recursive walk re-derives every time it climbs. Well: it is now one field away from every node whose right link is a thread. Seven of the roster’s fifteen names sit at leaves whose right links are threads. For every one of them, the question “what comes next?” is pre-computed — the answer is sitting right there. For the rest, the successor is still a small hunt — right, then left while the left link is a child. But even that hunt now runs on links that never say null before the answer is found. The next section walks the whole roster this way. No stack. No recursion. Nothing in hand but the current node.',
  },

  { kind: 'heading', text: 'The stackless walk — the successor one hop away' },

  {
    kind: 'para',
    text: 'Price the old walk first, because the new one is priced against it. The recursive inorder of lessons 5.1 and 5.2 is three lines of beautiful brevity: walk the left subtree, visit the node, walk the right subtree. But its memory is invisible in those three lines. Every call pushes a frame onto the call stack — chapter 4’s LIFO discipline. Each frame stays alive until the subtree it was called on is finished. On the roster tree, the recursion stands at most four frames deep while it works — one per level. On a tree of height h it borrows O(h) memory, frame upon frame. The walk’s brevity is bought entirely on that credit. The threaded walk refuses the credit. It holds one node pointer. It borrows nothing. And it lets the tree itself remember everything the stack used to hold.',
  },

  {
    kind: 'para',
    text: 'The rule that replaces the stack is the successor rule. It is lesson 5.3’s hunt in miniature. From any node, ask the right link one question: thread or child? If thread — follow it. One hop, and the walk stands on the successor, pre-paid. If child — the successor is the leftmost node of the right subtree. Step right once. Then follow left child links while they are child links. The node where the left link turns thread is the answer. Watch both payments happen in one breath on the threaded roster tree. From 45905, the successor 46546 is one thread hop — her right link is a thread. From the root 45264, the successor 45905 is three child hops — right to 47828, left to 46546, left to 45905 — because the root’s right link is a child. Notice what the rule never asks. It never asks where the walk came from — and that was the stack’s whole job. The sorted order has been welded into the links, and the links do the remembering.',
  },

  {
    kind: 'algorithm',
    title: 'THREADED-INORDER — the stackless walk',
    lines: [
      { code: 'THREADED-INORDER(T)', note: 'T is the roster tree, its thread ring closed at the head' },
      { code: '  node ← LEFTMOST(T.root)', note: 'the opening walk: left, left, left — three hops to the first name 41207' },
      { code: '  while node ≠ head', note: 'the ring closes at the head: that is the walk’s finish line' },
      { code: '    visit(node)', note: 'fifteen visits — the sorted roster, aloud' },
      { code: '    if node.RT = 1 then node ← node.right', note: 'the thread payment: the successor is one hop away, pre-paid' },
      { code: '    else node ← LEFTMOST(node.right)', note: 'the descent payment: right, then left while the left link is a child — the leftmost of the right subtree' },
    ],
    note: 'No stack, no recursion, one node pointer in hand — the walk’s memory is the tree’s own threads. LEFTMOST follows left child links until the left link turns thread; on the balanced roster the opening walk costs three hops and the whole walk fifteen visits and twenty-two pointer steps.',
  },

  {
    kind: 'table',
    caption: 'The stackless walk, hop by hop. Every visit of the balanced roster tree is listed, with the kind of link the walk read and the advance it paid. Seven advances ride threads (T, one hop each). Seven ride descents (D, with the hop count marked). The last thread wraps to the head and closes the walk.',
    head: ['Visit', 'The node spoken', 'Its right link', 'The advance'],
    rows: [
      ['1', '41207', 'thread', 'T — one hop to 41538'],
      ['2', '41538', 'child', 'D¹ — right to the unpinned leaf at 41538’s right'],
      ['3', 'the unpinned leaf at 41538’s right', 'thread', 'T — one hop to 42640'],
      ['4', '42640', 'child', 'D² — right to 43952, left to the unpinned leaf at 43952’s left'],
      ['5', 'the unpinned leaf at 43952’s left', 'thread', 'T — one hop to 43952'],
      ['6', '43952', 'child', 'D¹ — right to the unpinned leaf at 43952’s right'],
      ['7', 'the unpinned leaf at 43952’s right', 'thread', 'T — one hop to 45264'],
      ['8', '45264', 'child', 'D³ — right to 47828, left to 46546, left to 45905: the walk’s longest descent'],
      ['9', '45905', 'thread', 'T — one hop to 46546, her own parent'],
      ['10', '46546', 'child', 'D¹ — right to 47187, himself the leftmost'],
      ['11', '47187', 'thread', 'T — one hop to 47828'],
      ['12', '47828', 'child', 'D² — right to 49110, left to the unpinned leaf at 49110’s left'],
      ['13', 'the unpinned leaf at 49110’s left', 'thread', 'T — one hop to 49110'],
      ['14', '49110', 'child', 'D¹ — right to the unpinned leaf at 49110’s right'],
      ['15', 'the unpinned leaf at 49110’s right', 'thread', 'T — one hop to the head: the ring closes, the walk stops'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The threaded roster tree: the fourteen child edges solid, the sixteen threads drawn as dashed curves — amber successor threads climbing from each leaf’s right link to the next name, violet predecessor threads from each leaf’s left link back to the previous name, and the two end threads wrapping to the head that closes the ring. Below, the lane walks the fifteen visits in order, with every advance marked: T for a one-hop thread, D with its hop count for a descent. The panel carries the census — 15 visits, 7 thread hops, 7 descents costing 11 hops, the 3-hop opening walk, zero frames.',
    svg: ds55ThreadWalkSvg(),
  },

  {
    kind: 'para',
    text: 'Read the walk’s ledger from the table and the figure together. Fifteen visits, one per name — the sorted roster, aloud. Between the names sit fourteen advances, plus the terminal hop. Seven are thread hops — the one-hop advances the threading bought. Seven are descents, costing eleven hops between them; the longest is the root’s three-hop descent to 45905. Add the opening leftmost walk, three hops, and the whole walk has taken twenty-two pointer steps — while consulting no memory but its own current node. Now compare the recursion. The same fifteen visits. The same O(n) walking — the threads never promised to shorten the walk. But the recursion holds up to four live frames of borrowed memory, against none. What threading bought is not speed. It is independence: the tree now walks itself unaided, and the stack of chapter 4 is not needed for the roster’s own census.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The walk around Indrayani’s seat — thread, descent, thread',
    steps: [
      'Take the walk at visit 9. It has just spoken 45905 — Indrayani’s booking. Now it asks her right link the one question: thread or child? Her right link is a thread aimed at 46546. The advance is one hop, and visit 10 speaks 46546.',
      'So, at visit 10 the question goes to 46546’s right link. It is a child link aimed at 47187 — the descent payment fires. Go right, then left while the left link is a child. But 47187’s left link is itself a thread, so the descent ends at once: one hop, and visit 11 speaks Kiran’s 47187.',
      'Now, at visit 11 the question goes to 47187’s right link. It is a thread aimed at 47828 — one hop, and visit 12 speaks 47828. Count what just happened: three visits, three advances, two kinds of payment — and no stack consulted at any point.',
      'Check the same stretch on the recursion. After visiting 45905, the recursive walk must climb back through its frames — 46546’s, then 47828’s — before it can speak either of them. The threaded walk simply reads the answer from the link.',
      'Hence the stackless census on this stretch: thread, descent, thread — one hop, one hop, one hop — with the successor never more than one question away.',
    ],
    answer: 'From 45905: one thread hop to 46546, a one-hop descent to 47187, one thread hop to 47828 — three advances, three visits, no stack.',
  },

  {
    kind: 'equation',
    latex: '3 + 11 + 8 = 22',
    note: 'The walk’s pointer ledger on the balanced fifteen, added up: the 3-hop opening walk, plus the 7 descents costing 11 hops between them, plus the 8 thread hops — 7 between names and the terminal hop to the head. That is twenty-two pointer steps, for fifteen visits and zero frames.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the threads are, in one sentence',
    text: 'Here is what the threads are, in one sentence: the recursion’s memory, moved into the tree. Think about what every frame of the recursive inorder really held. It held a little note — “I am 47828, come back to me when the left subtree is done.” And that note existed to answer one question the walk would ask later: where do I go next? The threading answers that question permanently, in advance, in fields that were pointing at nothing. The successor now lives in every leaf’s right link. The predecessor lives in every leaf’s left. Lesson 5.3’s two-child delete hunts the successor down the right subtree’s leftmost path; on the threaded tree that hunt is pre-paid at every node. And the predecessor hunt — the reverse audit the desk runs at day’s end — is pre-paid too. The doubly threaded tree walks the roster forward and backward with the same single pointer. That is the whole trick. Really.',
  },

  {
    kind: 'para',
    text: 'One question remains before the lesson can honestly call itself complete. It is the machine’s question, not the mathematician’s. The walk’s one question — thread or child? — has been answered so far by looking at the drawing. In this book’s figures, threads are dashed and children are solid. But memory has no dashes. Look closely: a child link and a thread are both pointers aimed at nodes. 46546’s left field aims at 45905 as a parent’s child link. 45905’s right field aims back at 46546 as a thread. Identical machinery — opposite meanings. And if the machine cannot tell them apart, the successor rule fires the wrong payment, and the walk leaves the sorted roster. So the next section installs the smallest possible answer: one bit per link, thirty bits on the roster — the tag census.',
  },
]

/* Seat 5.5 — “The Threaded Binary Tree, Named”. Part C: the LAST third —
   THE TAG CENSUS (the indistinguishability problem, the five-field record,
   the tag table on the perfect tree against the spine, the heavier insert),
   THE REGISTER (the Perlis–Thornton history, the 2026-11-15 audit’s routing —
   the UGC NET code-87 register naming the threaded tree, the GATE S4
   identification family — and the close handing off to 5.6’s disk family),
   the quiz (pinned key [3, 2, 4, 3, 1]) and the exercises (6 questions across
   L1/L2/L3) — plus the two SOLUTION builders: ds55SuccessorHopSvg() (the
   successor hop plate: the thread hop 41207 → 41538, the three-hop descent
   45264 → 47828 → 46546 → 45905, the one-hop descent 46546 → 47187, and the
   rule strip) and ds55TagPlateSvg() (the tag census plate: the five-field
   record with its one-bit LT and RT, the perfect tree’s all-or-nothing pairs
   against the spine’s mixed column, and the thirty-bit ledger). */

/* ------------------------------------------------------------------ */
/* THE SUCCESSOR HOP PLATE (solution figure) — three panels: the      */
/* thread hop (41207’s right thread aims at 41538, one hop, T badge);  */
/* the descent (the root 45264’s right link is a child — right to      */
/* 47828, left to 46546, left to 45905, three numbered blue steps);    */
/* the one-hop descent (46546’s right child 47187 is himself the      */
/* leftmost, his left link a thread aimed back at 46546). The strip:   */
/* the successor rule in one line.                                    */
/* ------------------------------------------------------------------ */
function ds55SuccessorHopSvg(): string {
  const W = 900
  const H = 470

  const box = (cx: number, cy: number, label: string): string =>
    '<rect x="' + (cx - 28) + '" y="' + (cy - 13) + '" width="56" height="26" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + label + '</text>'

  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const nx = -uy
    const ny = ux
    const bx = x2 - 9 * ux
    const by = y2 - 9 * uy
    const p1 = (bx + 3.5 * nx).toFixed(1) + ',' + (by + 3.5 * ny).toFixed(1)
    const p2 = (bx - 3.5 * nx).toFixed(1) + ',' + (by - 3.5 * ny).toFixed(1)
    return (
      '<path d="M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + '" fill="none" stroke="' + color + '" stroke-width="2"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + color + '"/>'
    )
  }

  const step = (cx: number, cy: number, n: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#2563eb"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + n + '</text>'

  /* panel 1 — the thread hop */
  const p1 =
    '<rect x="16" y="66" width="276" height="298" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="28" y="92" font-size="13" font-weight="700" fill="#1e293b">A THREAD HOP</text>' +
    '<text x="28" y="110" font-size="12" fill="#64748b">the right link is a thread</text>' +
    '<path d="M 124 306 Q 196 308 218 183" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>' +
    '<polygon points="218,183 205.5,185.5 212.5,195.2" fill="#d97706"/>' +
    '<circle cx="183" cy="276" r="10" fill="#d97706"/>' +
    '<text x="183" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">T</text>' +
    box(96, 296, '41207') +
    box(216, 168, '41538') +
    '<text x="28" y="330" font-size="12" fill="#1e293b">41207’s right link is a thread —</text>' +
    '<text x="28" y="348" font-size="12" fill="#1e293b">the successor 41538 is one hop away</text>'

  /* panel 2 — the three-hop descent from the root */
  const p2 =
    '<rect x="308" y="66" width="292" height="298" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="320" y="92" font-size="13" font-weight="700" fill="#1e293b">A DESCENT — three hops</text>' +
    '<text x="320" y="110" font-size="12" fill="#64748b">the right link is a child</text>' +
    arrow(440, 139, 398, 175, '#2563eb') +
    arrow(394, 201, 436, 233, '#2563eb') +
    arrow(442, 271, 414, 291, '#2563eb') +
    step(438, 148, '1') +
    step(404, 222, '2') +
    step(404, 282, '3') +
    box(454, 126, '45264') +
    box(386, 188, '47828') +
    box(450, 246, '46546') +
    box(386, 304, '45905') +
    '<text x="320" y="340" font-size="12" fill="#1e293b">go right to 47828, then left while LT = 0:</text>' +
    '<text x="320" y="356" font-size="12" fill="#1e293b">46546, then 45905 — the leftmost of the right subtree</text>'

  /* panel 3 — the one-hop descent */
  const p3 =
    '<rect x="616" y="66" width="268" height="298" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="628" y="92" font-size="13" font-weight="700" fill="#1e293b">A ONE-HOP DESCENT</text>' +
    '<text x="628" y="110" font-size="12" fill="#64748b">the child is itself the leftmost</text>' +
    arrow(712, 209, 780, 267, '#2563eb') +
    step(760, 226, '1') +
    box(700, 196, '46546') +
    box(790, 280, '47187') +
    '<path d="M 762 286 Q 716 296 704 218" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>' +
    '<polygon points="704,218 700.5,228 711.1,226.8" fill="#7c3aed"/>' +
    '<text x="628" y="320" font-size="12" fill="#1e293b">47187’s left link is a thread</text>' +
    '<text x="628" y="338" font-size="12" fill="#1e293b">aimed back at 46546 — he is himself</text>' +
    '<text x="628" y="356" font-size="12" fill="#1e293b">the leftmost of the subtree: one hop</text>'

  const strip =
    '<rect x="16" y="376" width="868" height="78" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="400" font-size="13" font-weight="700" fill="#1e293b">THE SUCCESSOR RULE — thread or child, one question</text>' +
    '<text x="32" y="420" font-size="12" fill="#1e293b">right link a thread: follow it — the successor is pre-paid, one hop · right link a child: go right, then left while the left link is a child</text>' +
    '<text x="32" y="440" font-size="12" fill="#334155">the rule is lesson 5.3’s successor hunt; the threads pre-compute its answer at every leaf — wherever the right link was null</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The successor hop plate in three panels: a thread hop from 41207, whose right thread aims at 41538 in one hop; a descent from the root 45264, whose right link is a child — right to 47828, left to 46546, left to 45905, three hops to the leftmost of the right subtree; and a one-hop descent from 46546 to 47187, who is himself the leftmost, his left link a thread aimed back at 46546; the rule strip states the successor rule." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The successor hop plate — one rule, three payments</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The stackless walk advances by one of two payments: the thread hop when the right link is a thread, the leftmost descent when it is a child.</text>' +
    p1 +
    p2 +
    p3 +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TAG CENSUS PLATE (solution figure) — the five-field record      */
/* (PNR, LT, left, RT, right) with the one-bit tag fields marked;     */
/* the perfect tree’s census (7 doubly internal nodes at (0, 0), 8    */
/* doubly threaded leaves at (1, 1), no mixed node); the spine’s      */
/* census (14 mixed column nodes at (1, 0), the deepest at (1, 1));   */
/* the ledger strip: 15 × 2 = 30 bits over 30 links.                  */
/* ------------------------------------------------------------------ */
function ds55TagPlateSvg(): string {
  const W = 900
  const H = 460

  const field = (x: number, label: string, tag: boolean): string =>
    '<rect x="' + x + '" y="84" width="88" height="40" rx="6" fill="' + (tag ? '#7c3aed' : '#e2e8f0') + '" stroke="' + (tag ? '#7c3aed' : '#64748b') + '" stroke-width="1.4"/>' +
    '<text x="' + (x + 44) + '" y="109" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (tag ? '#ffffff' : '#1e293b') + '">' + label + '</text>'

  const chip = (x: number, y: number, label: string, fill: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="52" height="20" rx="10" fill="' + fill + '"/>' +
    '<text x="' + (x + 26) + '" y="' + (y + 14.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'

  const record =
    field(230, 'PNR', false) +
    field(318, 'LT', true) +
    field(406, 'left', false) +
    field(494, 'RT', true) +
    field(582, 'right', false) +
    '<text x="274" y="140" text-anchor="middle" font-size="12" fill="#64748b">payload</text>' +
    '<text x="362" y="140" text-anchor="middle" font-size="12" fill="#64748b">1 bit</text>' +
    '<text x="450" y="140" text-anchor="middle" font-size="12" fill="#64748b">a link</text>' +
    '<text x="538" y="140" text-anchor="middle" font-size="12" fill="#64748b">1 bit</text>' +
    '<text x="626" y="140" text-anchor="middle" font-size="12" fill="#64748b">a link</text>' +
    '<text x="230" y="162" font-size="12" fill="#334155">the two tag bits tell the machine, at every link, whether it aims at a child (0) or along the sorted roster (1)</text>'

  const perfect =
    '<rect x="16" y="184" width="420" height="148" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="210" font-size="13" font-weight="700" fill="#1e293b">THE PERFECT TREE — no mixed nodes</text>' +
    '<text x="32" y="236" font-size="12" fill="#1e293b">7 internal nodes — LT 0 · RT 0 (child, child)</text>' +
    chip(306, 222, '(0, 0)', '#2563eb') +
    '<text x="32" y="262" font-size="12" fill="#1e293b">8 leaves — LT 1 · RT 1 (thread, thread)</text>' +
    chip(306, 250, '(1, 1)', '#d97706') +
    '<text x="32" y="288" font-size="12" fill="#334155">no node is mixed — a perfect tree is all-or-nothing</text>' +
    '<text x="32" y="310" font-size="12" fill="#334155">at every node: doubly internal or doubly threaded</text>'

  const spine =
    '<rect x="452" y="184" width="432" height="148" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="468" y="210" font-size="13" font-weight="700" fill="#1e293b">THE SPINE — a column of mixed nodes</text>' +
    '<text x="468" y="236" font-size="12" fill="#1e293b">14 column nodes — LT 1 · RT 0 (thread up, child down)</text>' +
    chip(796, 222, '(1, 0)', '#7c3aed') +
    '<text x="468" y="262" font-size="12" fill="#1e293b">the deepest node — LT 1 · RT 1: both threads</text>' +
    chip(796, 250, '(1, 1)', '#d97706') +
    '<text x="468" y="288" font-size="12" fill="#334155">the same thirty bits, arranged as a column:</text>' +
    '<text x="468" y="310" font-size="12" fill="#334155">the threaded spine is nearly a doubly linked list</text>'

  const ledger =
    '<rect x="16" y="348" width="868" height="92" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="372" font-size="13" font-weight="700" fill="#1e293b">THE LEDGER — 15 nodes × 2 tag bits = 30 bits</text>' +
    '<text x="32" y="392" font-size="12" fill="#1e293b">14 child links + 16 threads = 30 links — every link owns exactly one bit that names it: 0 child · 1 thread</text>' +
    '<text x="32" y="412" font-size="12" fill="#334155">the buy: the stackless walk, the successor and predecessor one hop from every leaf · the rent: the heavier insert</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The tag census plate: the five-field threaded record — PNR, leftTag, left link, rightTag, right link — with one tag bit per link, zero for a child and one for a thread; the perfect tree’s census of seven doubly internal nodes reading zero zero and eight doubly threaded leaves reading one one, with no mixed node; the spine’s census of fourteen mixed column nodes reading one zero and one doubly threaded end; and the ledger of thirty tag bits over thirty links." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The tag census — one bit per link, child or thread</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The five-field record; the perfect tree’s all-or-nothing tags against the spine’s mixed column; the ledger of thirty bits.</text>' +
    record +
    perfect +
    spine +
    ledger +
    '</svg>'
  )
}

export const blocks55c: Block[] = [
  { kind: 'heading', text: 'The tag census — the honest representation cost' },

  {
    kind: 'para',
    text: 'The machine’s problem is indistinguishability — and it is worth seeing plainly before a single bit is spent. Say it simply: a child link is a pointer aimed at a node; a thread is also a pointer aimed at a node. On the threaded roster, 46546’s left field aims at 45905 as a parent’s child link. And 45905’s right field aims back at 46546 as a thread. Identical machinery, opposite meanings. Can the machine settle it by looking at the target? No. Sometimes adjacency and parentage coincide; sometimes a thread climbs three levels to the root. If the walk asks “thread or child?” of a field that cannot answer, the successor rule fires the wrong payment — and the walk leaves the sorted roster. So the threaded tree tags every link with one bit: zero for a child link, one for a thread. That one-bit mark is a **tag** — the smallest name-tag a link can wear.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'tag', def: 'The one-bit mark that tells a child link from a thread: 0 for a child link, 1 for a thread. One tag per link — two per node.' },
      { term: 'LT (left tag)', def: 'The tag on a node’s left link. LT = 0 means the left field aims at a child; LT = 1 means it is a thread to the predecessor.' },
      { term: 'RT (right tag)', def: 'The tag on a node’s right link. RT = 0 means a child; RT = 1 means a thread to the successor. This is the bit the stackless walk’s one question reads.' },
      { term: 'the five-field record', def: 'The threaded node: PNR, LT, left link, RT, right link. It is lesson 5.2’s record grown two bits — nothing more.' },
      { term: 'mixed node', def: 'A node owning one child link and one thread — the spine’s ordinary record. Its left thread runs back up the column, and its right child runs down it.' },
    ],
  },

  {
    kind: 'table',
    caption: 'The tag census on the two fifteen-node witnesses: the perfect roster tree, and the degenerate spine. Both carry thirty tag bits. Only the arrangement differs — exactly as both carried the same sixteen nulls.',
    head: ['The node owns', 'LT · RT', 'On the perfect tree', 'On the spine'],
    rows: [
      ['a left child and a right child', '0 · 0', '7 nodes — every internal node', 'none'],
      ['a left thread and a right child', '1 · 0', 'none — no mixed node anywhere', '14 nodes — the column’s ordinary record'],
      ['a left thread and a right thread', '1 · 1', '8 nodes — every leaf', '1 node — the deepest, the column’s end'],
    ],
  },

  {
    kind: 'para',
    text: 'The perfect tree’s census is all-or-nothing, and that comes from the shape, not from threading. A perfect tree’s nodes are either doubly internal — both fields children — or leaves, which held two nulls before conversion and hold two threads after. No perfect-tree node is a **mixed node**. The spine is the opposite census. Fourteen of its fifteen nodes are mixed: a left thread running back up the column, beside the right child that runs down it. And in the sorted direction, the threaded spine is very nearly a doubly linked list — one hop each way along the column, the very structure chapter 3 already owned. Now count: fifteen nodes, two bits apiece, thirty bits in either arrangement. The tag census, like the null census before it, is a count the shape cannot change.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Read the tags — the perfect tree and the spine',
    steps: [
      'Take the perfect tree’s storeys, top down. The root 45264; then 42640 and 47828; then the level-2 four. That is seven internal records, each owning two children — each reading **LT (left tag)** 0, **RT (right tag)** 0.',
      'So, the leaf storey: the eight leaves, from 41207 to the unpinned last. Each owned two nulls before conversion. Each reads LT 1, RT 1 after — doubly threaded.',
      'Now, the spine. Walk the column top down. Every node but the deepest owns one right child and one left thread — LT 1, RT 0 — fourteen times over. The deepest owns two threads: LT 1, RT 1.',
      'Check the bit ledger both times: 15 nodes × 2 bits = 30 bits. Inside it sits the link ledger — 14 child links + 16 threads = 30 links, each link owning exactly the one bit that names it.',
      'Hence the census, read honestly. The perfect tree spends its thirty bits with no mixing at all. The spine spends the same thirty, the same fourteen-and-sixteen way — arranged as a column of mixed records, ending in one doubly threaded node.',
    ],
    answer: 'The perfect tree: 7 records at (0, 0) and 8 at (1, 1); the spine: 14 at (1, 0) and 1 at (1, 1) — thirty tag bits either way, one per link.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two classic threaded-tree misreads',
    text: 'Two more traps, and both are classics. Trap one: a thread does not create a child. 45905’s right thread points at 46546 — but that does not hang her under him a second time. She is already his left child by a child link, and the thread says successor, not daughter. Flip it around: the unpinned leaf at 43952’s right holds a thread aimed at the root — and nobody would read that as parentage. The tag tells you the kind of a link; the target never does. A figure drawn without tags is a figure that cannot be read. Trap two: the tag census is per link, not per threaded node. The seven internal nodes carry tags too, both reading 0. A candidate who counts only the leaves’ tags arrives at 16 bits, not 30. The machine asks its question at every link — so every link owns a bit.',
  },

  {
    kind: 'para',
    text: 'The tags also charge the write side, and the register should know the price before adopting the design. Recall lesson 5.3’s insert. It was a failed search plus one link write: the fresh booking grafts at the null link where its own search ended. But the threaded tree has no null links. The grafting seat is occupied by a thread — and that thread holds exactly the gap information this lesson built. So the threaded insert inherits work. The fresh leaf’s thread on the gap side takes over the aim the old thread held. Its other thread aims at its parent. The parent’s field re-aims at the fresh node. And the parent’s tag flips from thread to child. One link re-aimed has become a link re-aimed, a tag flipped, and two threads set at birth. Still a constant handful of writes. Still O(h) once the search walk is paid. But no longer the plain tree’s single-write graft. The AVL’s rotations pay the same rent on the links they turn. So here is the register’s honest trade: the threaded tree answers walking questions instantly, and charges for every change of shape.',
  },

  {
    kind: 'para',
    text: 'Now the full ledger, so this lesson’s idea is never mis-sold — line by line. The threads themselves are free. They ride in fields already paid for: sixteen aims moved from nothing to neighbours. The tags cost two bits per node — thirty on the roster, under four bytes for the whole register. And they are not optional, because without them the walk’s one question has no answer. The insert costs a handful of writes, where the plain tree spent one. And the walk gains: fifteen visits with zero frames. The successor and predecessor sit one hop from every leaf. The roster walks forward and backward from any node, with a single pointer in hand. Now compare the neighbours. The AVL build of lesson 5.4 bought logarithmic height with a law and its rotations. The threading buys stackless walking with sixteen re-aimed nulls and thirty bits. And the two ideas compose — an AVL tree can be threaded as well. The balance law fixes the shape; the threads sew the sorted order through it.',
  },

  { kind: 'heading', text: 'The register — the threaded tree, named' },

  {
    kind: 'callout',
    tone: 'historical',
    title: '1960 — Perlis and Thornton name the threads',
    text: 'The threaded list arrives in 1960, in a report on symbol manipulation by Alan J. Perlis and C. Thornton. That is two years before Adelson-Velskii and Landis reported the AVL — which makes the thread one of the oldest named ideas in the entire data-structures register. The name is the idea. What does a real thread do? It sews. And a thread here is what sews a linear order through a branching shape: the sorted roster stitched through the family tree, one stitch per empty seat. The 1960 report worked the device on lists. The binary-tree form followed, and settled into the survey literature. The drawing — dashed curves climbing out of the leaves — became the standard figure every examination has imitated since. So when this book draws threads dashed and children solid, it is drawing a convention older than most programming languages.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE EXAMINATION REGISTER — the 2026-11-15 audit and the identification families',
    text: 'The project’s computer-science coverage audit of 2026-11-15 swept the seven examinations it tracks — GATE, UGC NET, IOI, CUET-UG, IB, A-Level and AP. And the threaded binary tree came out named. The UGC NET Computer Science and Applications register, code 87, lists the threaded binary tree verbatim in its data-structures unit, routed to this book. And the GATE CSE Section 4 tree family carries the threaded tree as its identification territory. The standing question families are few and sharp. Which links are threads, on a drawn tree? Where does a given thread point? What is the successor from a given node — one thread hop, or a leftmost hunt? And the two censuses: n + 1 null links, and two tag bits per node. Every one of them is answerable from this lesson’s ledger — and the drills below are the hand-walking kind.',
  },

  {
    kind: 'para',
    text: 'The identification drill deserves its method written out. Why? Because a threaded-tree figure in an examination is a census question wearing a drawing. And the method is three questions, asked in order:',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Walk the solid links first, and name the parent-child shape — the family before the order. Who is the root? Who hangs under whom? Which nodes are the leaves?',
      'Write the inorder sequence next — the sorted roster — and number the names. Every thread points along this sequence, and only along it.',
      'Read each dashed link against the sequence. A thread must aim at the adjacent name — successor from a right link, predecessor from a left — and the two end threads aim at the head. Any dashed link that violates the adjacency convicts the drawing.',
    ],
  },

  {
    kind: 'para',
    text: 'And so the tree chapter’s last invention on the pointer side stands complete — with one door left in the unit. Look at what the two lessons built together. The AVL spent the arrival order’s power. The threads spent the null links. And the desk’s register can now walk its roster sorted with nothing but its own fields — balanced, stackless, threaded. The door that remains is the disk’s. Lesson 5.6 fans the tree out: nodes of many seats, short and wide — the B-family with its B+ cousin. Why the new shape? Because a disk read prices the whole node, not the single link — and the tall thin pointer tree is the wrong shape for hardware that fetches blocks. The B-family grows here, in this book’s last tree lesson. The Database Management Systems book carries the family onto the disk itself — per the shelf’s no-duplication contract, cross-referenced at the hand-off, never duplicated. The register’s balance problem is solved twice over. What is left is to seat the tree on the hardware it will actually live on.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The AVL register of lesson 5.4 stands balanced at height 4, holding the fifteen-PNR roster. How many null links does it carry, and where does the count come from?',
        options: [
          '14 — the tree law: fifteen nodes own fifteen minus one edges, and every edge is one link, so the nulls are what the tree law counts',
          '15 — one null link per node: every record in the register carries exactly one field that points at nothing',
          '30 — every node carries two links, and on a balanced tree every second link is aimed at nothing',
          '16 — two links per node make 2n = 30 fields; the tree law spends n − 1 = 14 on children; 30 − 14 = n + 1 = 16, and the same sixteen ride in the perfect tree’s eight leaves',
          '8 — one per leaf: the tree’s leaves are where the nulls live, and each leaf owns one empty field',
        ],
        answer: 3,
        explain:
          'The ledger is the arithmetic of fields. Fifteen nodes × two links = 30 fields. The tree law of lesson 5.1 spends n − 1 = 14 of them on children — every node but the root is one parent’s child, once each. The remaining 30 − 14 = 16 = n + 1 are null — option 3. The leaf census confirms it: the perfect tree’s eight leaves hold two apiece, 8 × 2 = 16. Option 0 stops at the tree law’s own count. n − 1 = 14 is the child-link census — the edges. The nulls are what the ledger has left after the children are subtracted. Answering 14 prices the edges and forgets the empties. Option 1 halves the record: every node carries two links, and on a balanced tree the internal nodes hold no nulls at all. Option 2 quotes the field total 30 and forgets the subtraction — 30 is 2n, the links in all, and fourteen of them are busy being children. Option 4 undercounts twice over. A leaf owns TWO null links, not one. And the census counts fields, not holders. The perfect tree’s eight leaves hold sixteen nulls between them — and the AVL build at height 4 is not even the perfect tree.',
      },
      {
        q: 'The roster tree is threaded: every null right link now aims at its node’s inorder successor, every null left link at its predecessor. Where does Kiran’s node 47187’s right link point?',
        options: [
          'At 49110 — the next node over on the storey above: the threads stitch the level order of lesson 5.1 into the links',
          'At 46546 — back up to his parent: a right thread always returns the walk to the parent above',
          'At 47828 — his inorder successor: 47187 is the last name of 46546’s subtree, so the sorted roster’s next name is 47828, and the right thread aims there, one hop away',
          'At the head — a leaf’s right link always anchors at the walk’s end, since leaves end the family lines',
          'It stays null — the threading only re-aims left links at predecessors; the right links keep their nulls for lesson 5.3’s grafts',
        ],
        answer: 2,
        explain:
          '47187 is 46546’s right child, and he holds no subtree of his own. So he is the last name of that whole subtree. The sorted roster’s next name after Kiran is 47828 — and the threading rule aims a null right link exactly there, one hop and two storeys up. That is option 2, and it is the walk’s visit-11 advance. Option 0 stitches the wrong order into the links. Threads carry the INORDER adjacency, never the level order — and 49110 is not even Kiran’s inorder neighbour. He stands two names later. Option 1 confuses the two relations that sometimes coincide. 46546 is indeed Kiran’s parent. But the parent sits on the LEFT thread’s side: the predecessor thread aims back at 46546, while the successor thread continues up the roster to 47828. Option 3 over-generalises the end case. Only the roster’s LAST name’s right thread anchors at the head — every other leaf’s right link has a perfectly good neighbour to aim at. Option 4 describes the single-threaded variant, and backwards: that variant threads the RIGHT links precisely because they carry the forward walk, leaving the left nulls alone.',
      },
      {
        q: 'The stackless inorder walk has just visited Indrayani’s node 45905. How does it advance, and where does it land?',
        options: [
          'It consults the call stack for the return address — the threaded walk recurses exactly as before, and the threads merely cache the frames',
          'It follows her left thread to 45264 — the left links carry the walk forward through the sorted roster',
          'It descends her right child link and hunts the right subtree’s leftmost node — lesson 5.3’s successor hunt, unchanged by the threading',
          'It advances to 47187 — the next node to the right on her own storey of the tree',
          'It reads her right link — a thread aimed at 46546, her own parent — and takes the one-hop advance to her inorder successor',
        ],
        answer: 4,
        explain:
          '45905 is a leaf. So her right link was null in the plain tree — and after conversion it is a successor thread. The rule’s first payment fires: follow it, one hop, landing at 46546, visit 10 of the walk — option 4. Option 0 denies the whole design. The threaded walk holds one node pointer and pushes no frames — that is what stackless means. The threads exist precisely so that no return address is ever needed. Option 1 walks backwards. The left threads carry the PREDECESSOR walk — the desk’s reverse audit. And 45264 is indeed her left-thread target, but the forward walk asks the right link. Option 2 fires the wrong payment. The leftmost hunt is what a CHILD right link costs — the walk from the root pays it, three hops down to 45905 herself. And a leaf has no right child to descend. Option 3 reads the drawing’s geometry instead of the roster’s order. 47187 sits two names later on her storey, but the next name after 45905 is 46546, one storey up.',
      },
      {
        q: 'What does the threaded tree pay for its stackless walk — the representation census, named honestly?',
        options: [
          'Nothing at all — the threads ride in the null links, which were already paid for, so the threaded tree is strictly cheaper than the plain one',
          'One extra pointer per node — the thread field, stored beside the two child links',
          'One anchor record per thread — each of the sixteen threads owns a header node of its own',
          'Two tag bits per node — thirty bits on the fifteen-node roster — because a thread and a child link are both pointers aimed at nodes, and only the bit tells the machine which is which',
          'A second copy of the tree — the threads draw the tree again in link form, and the register stores both',
        ],
        answer: 3,
        explain:
          'A child link and a thread are indistinguishable as pointers. 46546’s left field aims at 45905 as a child link; 45905’s right field aims back at 46546 as a thread. Identical machinery, opposite meanings. So every link needs one bit to say which: two bits per node, fifteen nodes, thirty bits — option 3, the tag census. Option 0 is half right, and therefore wrong. The threads ride free, but the TAGS are the rent. Without them the walk’s one question — thread or child — has no answer, and the design collapses. Option 1 adds a field the record never needed. The thread replaces the null in the SAME field — the record keeps its two links and gains two bits, not a third pointer. Option 2 multiplies the head by sixteen. The classic design seats ONE header record for the whole ring, anchored by the two end threads — not one per thread. Option 4 doubles the register. Nothing is copied: the same fifteen records carry the family order in their child links and the sorted order in their threads — sixteen re-aimed fields and thirty bits.',
      },
      {
        q: 'The computer-science coverage audit of 2026-11-15 swept the shelf’s examination register. Where does the threaded binary tree stand in it?',
        options: [
          'Nowhere by name — the audit retired the threaded tree when it routed the AVL and the red-black to the balance seats',
          'Named: the UGC NET Computer Science and Applications register lists the threaded binary tree verbatim in its data-structures unit, and the GATE CSE tree family carries its identification questions — which links are threads, and where each points',
          'Named only in the CUET-UG register — the 308 Computer Science section lists the threaded tree beside its stack and queue lines',
          'In the Algorithms book — the audit routed every advanced tree family there, and this lesson is a cross-reference',
          'In the Database Management Systems book — the threaded tree was routed to the disk family, beside the B-tree of lesson 5.6',
        ],
        answer: 1,
        explain:
          'The 2026-11-15 audit swept the seven examinations the project tracks. It routed each computer-science topic to the shelf book that owns it. And the threaded binary tree came out NAMED. The UGC NET code-87 register lists it verbatim among its data structures, routed to this book. And the GATE CSE Section 4 tree family is where its identification questions live — option 1. Option 0 invents a retirement. Nothing was retired. The AVL and the red-black hold the balance seats — the red-black in the Algorithms book, cross-referenced — and the threaded tree holds this seat beside them. Option 2 misplaces the name. The CUET-UG 308 register routes its stack, queue and hashing lines to this book. But the threaded tree is not among its named lines — the verbatim listing belongs to UGC NET. Option 3 misroutes the whole family. The tree structures live in THIS book; it is the red-black alone that the no-duplication contract seats in the Algorithms book. Option 4 misroutes to the disk. The B-family is routed to this book by the audit — lesson 5.6 grows it here, with the Database Management Systems book carrying the disk-scale treatment. But the threaded tree is a pointer-side structure, and it stays here.',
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
            q: 'The null census, two shapes. (a) The median-first roster tree of lesson 5.3 — the perfect fifteen at height 3. (b) The degenerate right spine the same roster built in sorted order. Count the null links on each, naming which nodes hold them, and confirm both land on the same number.',
            solution: [
              'Take (a) the perfect tree. Its bottom storey holds eight leaves, and every one is a node with no children. So each holds two null links — 8 × 2 = 16 — and the seven internal nodes above them hold none.',
              'So, the arithmetic check on the same shape. 2 × 15 = 30 fields; the tree law spends n − 1 = 14 on children; and 30 − 14 = 16 = n + 1. The leaf census and the link ledger agree.',
              'Now, (b) the spine. Fifteen nodes stack one right child deep. Every node’s LEFT link is null — fifteen left nulls down the column — while only the deepest node’s right link is null: one right null.',
              'Check the arithmetic again: 15 + 1 = 16 = n + 1, the same number the perfect tree carries, on a shape nothing like it.',
              'Hence the shape-independence. The null census is n + 1 whatever the shape. The perfect tree spreads its sixteen over eight leaves; the spine concentrates them in a column; and the count never moves.',
            ],
            answer: 'Both trees carry 16 null links: the perfect tree’s eight leaves hold two apiece; the spine holds fifteen null left links along the column plus the deepest node’s null right link — n + 1 = 16 either way.',
          },
          {
            q: 'Name the threads. The roster tree is threaded. Say where each of these four links points after threading, and name each thread’s kind. The four: (a) 45905’s null left link; (b) 45905’s null right link; (c) 47187’s null right link; (d) 41207’s null right link.',
            solution: [
              'Take (a). 45905’s left link was null. Threading aims null left links at the inorder predecessor — and the sorted roster’s name before Indrayani is Harsh’s 45264. So her left thread points at 45264.',
              'So, (b): her right thread aims at her inorder successor. 45905 is 46546’s left child and holds no right subtree. The next name after hers is 46546 — the thread points up at her own parent.',
              'Now, (c): 47187 is 46546’s right child, the last name of that subtree. So the next name in the sorted roster is 47828 — Kiran’s right thread points at 47828.',
              'Check (d): 41207 is the roster’s very first name. His null right link becomes a thread to the second name, 41538 — the tree’s smallest interior gap, crossed by its smallest thread.',
              'Hence the census of the four: one predecessor thread and three successor threads. And (b) carries the classic surprise — a successor thread that points at the node’s own parent.',
            ],
            answer: '(a) 45905’s left thread → 45264; (b) her right thread → 46546, her own parent; (c) 47187’s right thread → 47828; (d) 41207’s right thread → 41538 — one predecessor thread, three successor threads.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Successor, three ways — thread or descent. The stackless walk advances from each node it visits. For each of the five pinned nodes 41207, 45264, 45905, 46546 and 47187, say whether the advance rides a thread or descends child links, and name where it lands.',
            solution: [
              'Take 41207. His right link was null, so after threading it is a successor thread. The advance is one thread hop, landing at 41538.',
              'So, 45264. The root’s right link is a child link, and the descent rule fires. Go right to 47828, then left while the left link is a child: 47828’s left is 46546; 46546’s left is 45905; and 45905’s left is a thread. Three hops, landing at 45905.',
              'Now, 45905. Her right link is a thread aimed at 46546 — one hop, landing at her own parent.',
              'Check 46546. His right link is the child 47187, and 47187’s left link is a thread. The descent is a single hop right, landing at 47187 — himself the leftmost of that one-node subtree.',
              'Hence 47187: his right link is a thread aimed at 47828 — one hop. And the census of the five: three thread hops and two descents (three hops and one hop). The successor is one hop away whenever the right link is a thread, and a leftmost hunt whenever it is a child.',
            ],
            answer: '41207 → one thread hop to 41538; 45264 → a three-hop descent to 45905; 45905 → one thread hop to 46546; 46546 → a one-hop descent to 47187; 47187 → one thread hop to 47828 — three thread hops, two descents.',
            figures: [
              {
                caption:
                  'The successor hop plate for this solution. It shows the thread hop from 41207 to 41538 in one hop; the root’s three-hop descent — right to 47828, left to 46546, left to 45905, the leftmost of the right subtree; and 46546’s one-hop descent to 47187, whose left link is itself a thread. The rule strip states the successor rule.',
                svg: ds55SuccessorHopSvg(),
              },
            ],
          },
          {
            q: 'The predecessor walk — threading runs both ways. The roster tree is fully threaded, so the reverse inorder walk rides the left threads. Walk backward from Kiran’s 47187 until you reach Harsh’s 45264, naming each advance: thread hop or descent.',
            solution: [
              'Take the start. 47187’s left link is a thread aimed at his predecessor 46546 — the first backward step is one thread hop, up to his own parent.',
              'So, from 46546. His left link is a CHILD, aimed at 45905 — so the predecessor rule mirrors the successor rule: go left once, then right while the right link is a child. 45905’s right link is a thread, so she is herself the rightmost of that subtree. The descent is one hop, landing at 45905.',
              'Now, from 45905. Her left link is a thread aimed at her predecessor — the roster’s name before hers is 45264. One thread hop lands at the root.',
              'Check the whole walk: 47187 → 46546 → 45905 → 45264. Two thread hops and one one-hop descent — three backward steps, and no stack consulted at any of them.',
              'Hence the double threading’s gift. The same tree carries the forward walk on its right threads, and the backward walk on its left threads. And neither walk remembers anything the tree does not already hold.',
            ],
            answer: '47187 →(thread hop) 46546 →(one-hop descent: left to 45905, the rightmost of that subtree) 45905 →(thread hop) 45264 — three backward steps, no stack.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The tag census, two shapes. (a) Read the tag pairs of the median-first tree’s fifteen nodes. (b) Read the tag pairs of the fifteen-node right spine. Give each shape’s census and count the tag bits each carries.',
            solution: [
              'Take (a) the perfect tree. Its seven internal nodes — 45264, 42640, 47828, 41538, 43952, 46546 and 49110 — each own two child links, so each reads (0, 0). Its eight leaves each own two threads after conversion, so each reads (1, 1).',
              'So, the bit count: fifteen nodes × two tag bits = 30 bits. And no node on the perfect tree is mixed — a node is either doubly internal or doubly threaded.',
              'Now, (b) the spine. Fourteen of the fifteen nodes own a right child but a null left — after threading, a left thread beside a right child, the pair (1, 0). And the deepest node, owning no children at all, reads (1, 1).',
              'Check the arithmetic on the spine too: 14 nodes × 2 bits + 1 node × 2 bits = 30 bits again. The tag census is n × 2 whatever the shape — exactly as the null census was n + 1 whatever the shape.',
              'Hence the honest ledger. 30 bits buy the machine its one distinction — child or thread — at every one of the 30 links. The perfect tree spends them fourteen-and-sixteen (14 child links, 16 threads) with no mixing. And the spine spends the same fourteen-and-sixteen as a column of mixed records, ending in one doubly threaded node.',
            ],
            answer: 'The perfect tree: 7 nodes at (0, 0) and 8 at (1, 1), no mixed node; the spine: 14 nodes at (1, 0) and 1 at (1, 1) — thirty tag bits on either shape, one bit per link.',
            figures: [
              {
                caption:
                  'The tag census plate for this solution. It shows the **five-field record** with its one-bit LT and RT; the perfect tree’s all-or-nothing census — seven doubly internal nodes at (0, 0), eight doubly threaded leaves at (1, 1); the spine’s column of fourteen mixed records at (1, 0) with one doubly threaded end at (1, 1); and the ledger of thirty bits over thirty links.',
                svg: ds55TagPlateSvg(),
              },
            ],
          },
          {
            q: 'The memory ledger — what the threads buy. Put the recursive inorder walk of lesson 5.2 and the threaded walk of this lesson on the same height-3 roster tree. Census each one: the memory each consults, the visits each makes, and the threaded walk’s pointer steps in full (the opening walk, the descents, the thread hops, the terminal hop).',
            solution: [
              'Take the recursion first. The inorder of lesson 5.2 visits each node once — fifteen visits, the sorted roster aloud. And its live frames stack one per level: at most 4 frames while it stands deepest, since the tree’s height is 3.',
              'So, the threaded walk on the same tree. The same fifteen visits — the identical census — but zero frames, because the walk holds nothing but its current node pointer.',
              'Now, the pointer census of the threaded walk. The opening leftmost walk costs 3 hops (45264 → 42640 → 41538 → 41207). The seven descents cost 1 + 2 + 1 + 3 + 1 + 2 + 1 = 11 hops. The seven inter-name thread hops cost 7. And the terminal hop to the head costs 1. That is 3 + 11 + 7 + 1 = 22 pointer steps in all.',
              'Check what was bought and what was not. The stack’s memory — up to 4 frames of return addresses — is replaced by the tree’s own 16 threads, riding in links already paid for, plus the 30 tag bits that tell child from thread. The walk’s own work is unchanged: O(n) visits either way.',
              'Hence the honest ledger. The threads do not make the walk faster — fifteen visits are fifteen visits. What they make constant is the walk’s memory: one pointer in hand, where the recursion spent O(h). And on this tree, the full price of that constancy is thirty bits.',
            ],
            answer: 'The recursion: 15 visits, up to 4 live frames at height 3. The threaded walk: the same 15 visits, 0 frames, 22 pointer steps — the 3-hop opening walk, 7 descents costing 11 hops, 7 inter-name thread hops and the terminal hop to the head — with the 30 tag bits the whole design costs beyond the plain tree.',
          },
        ],
      },
    ],
  },
]


const lesson55: Lesson = {
  id: 'ds-threaded-binary-tree',
  number: '5.5',
  title: 'The Threaded Binary Tree, Named',
  concepts: [
          'The null-link census: a binary tree with n nodes carries n + 1 null links',
          'The thread idea: null right → inorder successor, null left → predecessor',
          'The stackless walk: the inorder traversal rides the threads, no stack, no recursion',
          'The tag census: child-or-thread per link, 2 bits per node',
          'The representation cost named honestly: memory against the recursion’s walk cost',
  ],
  objectives: [
          'After this lesson you can count the nulls on the balanced 15-node tree: 16 = 15 + 1',
          'After this lesson you can convert the 16 nulls to 16 threads',
          'After this lesson you can walk the threaded inorder hop by hop, the successor always one hop away',
          'After this lesson you can read the tags — which links are children, which are threads',
          'After this lesson you can identify threaded trees on the exam register: where each thread points',
  ],
  prerequisites: ['ds-avl-balance-problem'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks55a,
    ...blocks55b,
    ...blocks55c,
  ],
}
/* Seat 5.6 — “External Balance: B, B+ and B* Trees”. Part A: the two BODY
   builders — ds56ArchiveFanoutSvg() (the 20-read binary spine beside the
   3-rung 100-way fan-out: the reservation archive’s probe census, 100³ =
   1,000,000 bookings reached in 3 block reads) and ds56BTreeCensusSvg() (a
   degree-t node with its t − 1 … 2t − 1 keys over t … 2t child lanes, plus
   the t = 2 census — the 2-3-4 tree: 1 … 3 keys, 2 … 4 children) + the
   FIRST third of the lesson — the disk demand (memory trees ride pointers,
   one cheap hop each; the disk reads BLOCKS, so the tree must fan out; the
   valley’s 1,000,000-booking archive; the binary spine’s ⌈log₂ 1,000,001⌉
   = 20 reads against the 100-way height 3) and the B-tree census (minimum
   degree t ≥ 2 — the node sized to fill a block, the split that
   manufactures the floor). */

/* ------------------------------------------------------------------ */
/* THE ARCHIVE PROBE CENSUS — two indexes over the same million        */
/* bookings. Left: the binary spine, one booking per block, twenty      */
/* levels deep (⌈log₂ 1,000,001⌉ = 20, bounded by 2¹⁹ = 524,288 and    */
/* 2²⁰ = 1,048,576) — one block read per level, twenty probes. Right:   */
/* the 100-way fan-out — the root block, 100 rung-2 blocks, 10,000      */
/* leaf blocks carrying 100 bookings each — each read buys a factor    */
/* of 100, and 100 × 100 × 100 = 100³ = 1,000,000 bookings stand       */
/* three reads tall: the 3-probe archive.                               */
/* ------------------------------------------------------------------ */
function ds56ArchiveFanoutSvg(): string {
  const W = 1000
  const H = 700

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  const DA = (x: number, y1: number, y2: number, color: string): string =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 7}" stroke="${color}" stroke-width="1.6"/><polygon points="${x},${y2} ${x - 4},${y2 - 8} ${x + 4},${y2 - 8}" fill="${color}"/>`

  /* LEFT — the binary spine: 20 zigzag nodes, one per level, reads 1 … 20 */
  let spine = ''
  let prevX = 250
  let prevY = 106
  for (let i = 0; i < 20; i++) {
    const cy = 106 + i * 23
    const cx = i % 2 === 0 ? 250 : 308
    if (i > 0) spine += L(prevX, prevY + 6, cx, cy - 6, '#dc2626', 1.4)
    spine +=
      `<circle cx="${cx}" cy="${cy}" r="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4"/>` +
      T(170, cy + 4, String(i + 1), i === 0 || i === 19 ? '#dc2626' : '#64748b', i === 0 || i === 19, 'end', 12)
    prevX = cx
    prevY = cy
  }

  const left =
    T(48, 78, 'THE BINARY SPINE — one booking per block', '#dc2626', true, 'start', 13) +
    spine +
    T(352, 110, 'read 1', '#dc2626', true) +
    T(352, 326, '…', '#dc2626', true) +
    T(352, 547, 'read 20', '#dc2626', true) +
    T(48, 584, 'the census: ⌈log₂ 1,000,001⌉ = 20 levels', '#dc2626', true, 'start', 13) +
    T(48, 606, '2¹⁹ = 524,288 falls short · 2²⁰ = 1,048,576 covers 1,000,001', '#334155', false, 'start', 12.5) +
    T(48, 628, 'each read buys a factor of 2 — the worst case pays 20 probes', '#334155', false, 'start', 12.5)

  /* RIGHT — the 100-way fan-out: three rungs, three reads */
  const right =
    T(524, 78, 'THE 100-WAY FAN-OUT — the 3-probe archive', '#059669', true, 'start', 13) +
    T(524, 111, 'read 1', '#059669', true) +
    R(580, 92, 356, 30, '#059669', '#059669', 1.5) +
    T(758, 111, 'rung 1 — the root block · 1 block', '#ffffff', true, 'middle', 12.5) +
    DA(758, 122, 146, '#334155') +
    T(524, 167, 'read 2', '#059669', true) +
    R(580, 148, 356, 30, '#e2e8f0', '#059669', 2) +
    T(758, 167, 'rung 2 — 100 blocks · each routes 100 ways', '#1e293b', true, 'middle', 12.5) +
    DA(758, 178, 202, '#334155') +
    T(524, 223, 'read 3', '#059669', true) +
    R(580, 204, 356, 30, '#e2e8f0', '#059669', 2) +
    T(758, 223, 'rung 3 — 10,000 leaf blocks · 100 bookings each', '#1e293b', true, 'middle', 12.5) +
    T(758, 262, 'each read buys a factor of 100', '#334155', false, 'middle', 12.5) +
    T(758, 286, '100 × 100 × 100 = 100³ = 1,000,000 bookings', '#059669', true, 'middle', 13.5) +
    R(524, 310, 452, 118, '#e2e8f0', '#94a3b8', 1) +
    T(540, 334, 'THE 3-PROBE ARCHIVE', '#059669', true, 'start', 13) +
    T(540, 356, 'read 1 — the root block: 100 ways down', '#1e293b', false, 'start', 12) +
    T(540, 376, 'read 2 — one rung-2 block: 100 ways down again', '#1e293b', false, 'start', 12) +
    T(540, 396, 'read 3 — one leaf block: its 100 bookings scanned in memory', '#1e293b', false, 'start', 12) +
    T(540, 416, 'the block arrives whole — the scan itself costs no probe', '#334155', false, 'start', 12) +
    R(524, 448, 452, 152, 'none', '#2563eb', 1.5) +
    T(540, 472, 'THE VERDICT — the same archive, the same disk', '#2563eb', true, 'start', 13) +
    T(540, 496, 'the binary spine: 20 probes — one per level', '#1e293b', false, 'start', 12.5) +
    T(540, 518, 'the 100-way archive: 3 probes — one per rung', '#1e293b', false, 'start', 12.5) +
    T(540, 540, 'both trees balanced; the bookings never moved', '#334155', false, 'start', 12) +
    T(540, 562, 'the difference is the fan-out: 2 against 100', '#334155', false, 'start', 12) +
    T(540, 584, 'the tree that fits the block wins the disk', '#2563eb', true, 'start', 12.5)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The archive’s probe census in two panels. Left: the binary spine, twenty levels of one booking per block, numbered read one through read twenty down a red zigzag, with the census that the height is the ceiling of log base two of 1,000,001, which is 20, because 524,288 falls short and 1,048,576 covers it — the worst case pays twenty block reads. Right: the 100-way fan-out — the root block at rung one, one hundred blocks at rung two, ten thousand leaf blocks carrying one hundred bookings each at rung three — each read buys a factor of one hundred, so one hundred times one hundred times one hundred equals one million bookings reached in three block reads: the 3-probe archive." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The archive’s probe census — twenty reads against three', '#1e293b', true, 'start', 14) +
    T(16, 46, 'One million bookings, two indexes: the binary spine pays one block read per level of twenty; the 100-way archive pays one read per rung of three.', '#64748b', false, 'start', 12) +
    L(498, 70, 498, 648, '#94a3b8', 1) +
    left +
    right +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE B-TREE CENSUS PLATE — above, one degree-t node drawn wide:      */
/* key cells k₁ … k₂ₜ₋₁, sorted, over child lanes c₀ … c₂ₜ, keys       */
/* always one fewer than children, the routing law stated beneath.    */
/* Below, the t = 2 census as three mini-nodes: the 2-node (1 key,     */
/* 2 children), the 3-node (2 keys, 3 children) and the 4-node (3      */
/* keys, 4 children) — the 2-3-4 tree. The bottom panel carries the     */
/* full contract: degree at least 2, the bands, the root exemption,    */
/* the same-rung leaves, and the split that manufactures the floor.    */
/* ------------------------------------------------------------------ */
function ds56BTreeCensusSvg(): string {
  const W = 1000
  const H = 620

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  /* the degree-t node: five key-cell slots (1, 2, ellipsis, 2t−2, 2t−1) */
  const cellXs = [256, 356, 456, 556, 656]
  let cells = ''
  for (let i = 0; i < 5; i++) {
    const x = cellXs[i]
    if (i === 2) {
      cells += T(x + 44, 128, '…', '#64748b', true, 'middle', 13)
    } else {
      const label = i === 0 ? 'k₁' : i === 1 ? 'k₂' : i === 3 ? 'k₂ₜ₋₂' : 'k₂ₜ₋₁'
      cells += R(x, 108, 88, 30, '#ffffff', '#2563eb', 1.3, 6) + T(x + 44, 128, label, '#1e293b', true, 'middle', 12.5)
    }
  }

  /* the child lanes: six slots c₀ … c₂ₜ, hanging below the node */
  const laneXs = [273, 351, 429, 507, 585, 663]
  let lanes = ''
  for (let i = 0; i < 6; i++) {
    const x = laneXs[i]
    if (i === 3) {
      lanes += T(x + 32, 214, '…', '#64748b', true, 'middle', 13)
    } else {
      const label = i === 0 ? 'c₀' : i === 1 ? 'c₁' : i === 2 ? 'c₂' : i === 4 ? 'c₂ₜ₋₁' : 'c₂ₜ'
      lanes += L(x + 32, 162, x + 32, 196, '#94a3b8', 1.2) + R(x, 196, 64, 24, '#e2e8f0', '#2563eb', 1.3, 6) + T(x + 32, 213, label, '#1e293b', true, 'middle', 12)
    }
  }

  /* the t = 2 strip: 2-node, 3-node, 4-node */
  const mini = (bx: number, keys: number, keyLabels: string[], laneLabels: string[]): string => {
    let s = R(bx, 312, 216, 40, '#e2e8f0', '#7c3aed', 1.6)
    const kw = keys === 1 ? 72 : keys === 2 ? 72 : 64
    const kx0 = bx + 108 - (keys * kw + (keys - 1) * 10) / 2
    for (let i = 0; i < keys; i++) {
      const x = kx0 + i * (kw + 10)
      s += R(x, 319, kw, 26, '#ffffff', '#7c3aed', 1.2, 6) + T(x + kw / 2, 337, keyLabels[i], '#1e293b', true, 'middle', 12.5)
    }
    const lw = 30
    const lx0 = bx + 108 - (laneLabels.length * lw + (laneLabels.length - 1) * 14) / 2
    for (let i = 0; i < laneLabels.length; i++) {
      const x = lx0 + i * (lw + 14)
      s += L(x + lw / 2, 352, x + lw / 2, 368, '#94a3b8', 1.2) + R(x, 368, lw, 20, '#e2e8f0', '#7c3aed', 1.1, 5) + T(x + lw / 2, 382, laneLabels[i], '#334155', false, 'middle', 12)
    }
    return s
  }

  const strip =
    mini(96, 1, ['k₁'], ['c₀', 'c₁']) +
    mini(392, 2, ['k₁', 'k₂'], ['c₀', 'c₁', 'c₂']) +
    mini(688, 3, ['k₁', 'k₂', 'k₃'], ['c₀', 'c₁', 'c₂', 'c₃']) +
    T(204, 412, '1 key · 2 children — the floor', '#334155', false, 'middle', 12) +
    T(500, 412, '2 keys · 3 children', '#334155', false, 'middle', 12) +
    T(796, 412, '3 keys · 4 children — the ceiling', '#334155', false, 'middle', 12) +
    T(204, 432, 'the 2-node', '#7c3aed', true, 'middle', 12.5) +
    T(500, 432, 'the 3-node', '#7c3aed', true, 'middle', 12.5) +
    T(796, 432, 'the 4-node', '#7c3aed', true, 'middle', 12.5) +
    T(500, 462, 'THE t = 2 CENSUS — the 2-3-4 tree: 1 … 3 keys, 2 … 4 children', '#7c3aed', true, 'middle', 13)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The B-tree census. Above, one degree-t node drawn wide: sorted key cells k one through k two t minus one, over child lanes c zero through c two t — every non-root node holds between t minus one and two t minus one keys, every non-root internal node owns between t and two t children, keys always one fewer than children, and key k i stands over the boundary between lane c i minus one and lane c i. Below, the t equals two census: a 2-node with one key and two children, a 3-node with two keys and three children, and a 4-node with three keys and four children — the 2-3-4 census of one to three keys and two to four children. A bottom panel states the contract: minimum degree at least two, the root exempt from the floors, every leaf on the same rung, and the split around the median paying out two legal minimum nodes." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The B-tree census — a node the size of a block', '#1e293b', true, 'start', 14) +
    T(16, 46, 'A degree-t node holds t − 1 … 2t − 1 sorted keys over t … 2t child lanes; at t = 2 the census is the 2-3-4 tree.', '#64748b', false, 'start', 12) +
    T(500, 74, 'every non-root node: t − 1 … 2t − 1 keys, sorted', '#2563eb', true, 'middle', 12.5) +
    R(90, 84, 820, 78, '#e2e8f0', '#2563eb', 1.8, 10) +
    cells +
    lanes +
    T(500, 248, 'every non-root internal node: t … 2t children — keys always one fewer', '#2563eb', true, 'middle', 12.5) +
    T(500, 268, 'key kᵢ separates lane cᵢ₋₁ from lane cᵢ — smaller keys below it left, larger below it right', '#64748b', false, 'middle', 12) +
    strip +
    R(24, 486, 952, 118, '#e2e8f0', '#94a3b8', 1) +
    T(40, 510, 'THE B-TREE CENSUS — the contract every node signs', '#1e293b', true, 'start', 13) +
    T(40, 532, 'minimum degree t ≥ 2 · every non-root node: t − 1 … 2t − 1 keys · every non-root internal: t … 2t children', '#334155', false, 'start', 12.5) +
    T(40, 552, 'the root is exempt — as little as one key between two children', '#334155', false, 'start', 12) +
    T(40, 572, 'every leaf on the same rung — every descent pays the same probe count', '#334155', false, 'start', 12) +
    T(40, 592, 'a full node splits around its median — (t − 1) + 1 + (t − 1) = 2t − 1 — the split manufactures the floor', '#334155', false, 'start', 12) +
    '</svg>'
  )
}

export const blocks56a: Block[] = [
  { kind: 'heading', text: 'The disk demand — the tree leaves the memory chip' },

  {
    kind: 'para',
    text: 'Lesson 5.5 gave us the threaded tree — a binary search tree whose empty child lanes carry threads to predecessor and successor, so a full walk across the roster needs no stack and no recursion. That was the last tree this book builds on the memory chip. Now pause and notice a quiet assumption. Every tree from 5.1 to 5.5 rode it without saying so: to visit a child, follow a pointer. In memory, that little hop is among the cheapest things a processor does. The plain search tree of 5.3, the AVL rotations of 5.4 and the threads of 5.5 all spent hops the way a tea-stall ledger spends ink — nobody counted them. This lesson takes the tree off the memory chip and puts it on the disk. And the hop, free until now, turns out to be the only cost worth counting. That one swap — memory chip for disk — is the whole story of this lesson.',
  },

  {
    kind: 'para',
    text: 'Here is the reason: the disk has its own unit of trade. Memory answers a request for one word at a time. A disk never does. A disk reads **blocks** — the **block**, or **page**, is the fixed-size unit of transfer, and every read moves a whole block, whether the query wanted one booking from it or all of it. Think of a thali plate: the kitchen always sends the whole plate, and you take what you like. The disk is the same. You ask for one booking. It sends the whole block. But here is the good news: once the block is home, everything inside it is yours to read for free. One read also outlasts many thousands of memory hops. The arm must seek. The platter must spin. Only then does the block arrive — whole — in a small region of memory the database calls its **buffer**. So the cost unit of this lesson is not the comparison but the **disk probe**: one probe is one block read. And once a block has arrived, scanning any part of it is free. A structure for the disk is judged by a single question, asked in this currency: how many probes does a lookup pay?',
  },

  {
    kind: 'para',
    text: 'Notice what the block does to every structure this book has already built. The linked list of chapter 3. The stack and the queue of chapter 4. The search trees of this chapter. In memory, they were judged by comparisons and pointer hops, and both were nearly free. On disk, the same shapes are judged by probes. A linked-list walk across a million records is a million probes, one block at a time. The binary spine, as the next paragraph counts, is twenty. The lesson for the designer is blunt: on disk, width is worth more than cleverness. A structure that touches fewer blocks wins — even when it does more arithmetic inside each one. Why? Because the arithmetic happens in the buffer, on a block that has already been paid for.',
  },

  {
    kind: 'para',
    text: 'The valley’s reservation archive makes the question urgent. The archive holds 1,000,000 bookings — years of the Amba Valley Railway’s ticketing history — and it lives on the disk. Now index it with the balanced binary search tree of 5.3 and 5.4, one node per block. The arithmetic of the spine is unforgiving: a binary tree over 1,000,000 keys runs ⌈log₂ 1,000,001⌉ = 20 levels tall. The bounding powers show why the ceiling lands there. 2¹⁹ = 524,288 falls short of 1,000,001. 2²⁰ = 1,048,576 covers it. Nineteen levels cannot hold a million and one keys; twenty can. Try it yourself: keep doubling from 1, and you cross a million only at the twentieth step. Every level of a worst-case descent sits in its own block. Each read buys a factor of 2. So the spine pays twenty probes to find one booking. On an archive queried all day long, that is a census the railway cannot afford.',
  },

  {
    kind: 'para',
    text: 'The repair is not a cleverer balance. The binary spine is already perfectly balanced. The repair is the **fan-out** — how many ways down one node offers. A binary node spends an entire block to separate just two ways down. And a block is roomy. So the waste, not the balance, is the problem. Size the node to the block instead. Let one node hold not one key but a sorted run of keys. Let it hold not two children but a whole family of child lanes. Then a single read buys not a factor of 2 but a factor of a hundred. The census then writes itself, and it is the census this lesson pins. The archive’s index stands three rungs tall: a root block, then 100 blocks, then 10,000 leaf blocks carrying 100 bookings each. Read the census slowly. One block at the top. One hundred below it. Ten thousand at the bottom. Behind it stand 100 × 100 × 100 = 100³ = 1,000,000 booking slots. A lookup reads one block per rung. That is the **3-probe archive**. Twenty probes became three, and not one booking moved.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'external memory', def: 'Storage beyond the memory chip — the disk, where the archive lives. Its unit of trade is the block, and its cost unit is the probe; every structure in this lesson is priced in probes.' },
      { term: 'block (page)', def: 'The fixed-size unit of disk transfer. A read moves a whole block into the buffer, whether one booking or a hundred was wanted from it. The plate always arrives full.' },
      { term: 'disk probe', def: 'One block read — the unit that counts external work. Scanning inside an arrived block runs at memory speed and costs no further probe.' },
      { term: 'buffer', def: 'The region of memory where an arrived block is held. All comparisons and scans happen here, on blocks already paid for.' },
      { term: 'fan-out', def: 'The number of children a node offers a descent — 2 for the binary node, 100 for the archive’s node. Each probe buys one factor of the fan-out, like one step of the ladder.' },
      { term: 'multiway node', def: 'A node holding many sorted keys over many child lanes. It is the node sized to fill a block, so every probe buys a whole block’s worth of narrowing.' },
    ],
  },

  {
    kind: 'figure',
    caption: 'The archive’s probe census. Left: the binary spine — one booking per block, ⌈log₂ 1,000,001⌉ = 20 levels, bounded by 2¹⁹ = 524,288 and 2²⁰ = 1,048,576 — a worst-case lookup reads one block per level: twenty probes. Right: the 100-way fan-out — the root block, 100 rung-2 blocks, 10,000 leaf blocks carrying 100 bookings each — each read buys a factor of 100, and 100 × 100 × 100 = 100³ = 1,000,000 bookings stand three reads tall: the 3-probe archive.',
    svg: ds56ArchiveFanoutSvg(),
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The probe census — comparisons are free, block reads are priced',
    text: 'In memory, balance was about comparison counts: the AVL rotations of 5.4 saved comparisons by keeping the height near the logarithm of n. On disk, the comparison count barely matters. A block that has arrived is scanned in the buffer at no probe cost. What matters is the height measured in block reads — the number of rungs a descent must touch. So the whole external-balance project of this lesson is one sentence: make every probe buy as much narrowing as a block can hold. In five-year-old words: the trip to the disk is the only thing you pay for. Once the block is home, the comparisons inside it are free. The binary node buys a factor of 2 with a whole block. The archive’s node buys a factor of 100 with the same block. The tree that fits the block wins the disk.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Count the archive’s probes',
    steps: [
      'Take the binary spine first. The archive holds 1,000,000 bookings, one node per block, so the tree needs levels enough for 1,000,001 keys. The bounding powers settle the height: 2¹⁹ = 524,288 falls short, 2²⁰ = 1,048,576 covers, so the height is ⌈log₂ 1,000,001⌉ = 20 levels, each in its own block.',
      'So, a worst-case lookup reads one block per level — twenty probes. Every hop crosses a block boundary, and the disk sells nothing smaller than a block.',
      'Now, take the 100-way archive. Rung 1 is one root block. Rung 2 holds 100 blocks. Rung 3 holds 10,000 leaf blocks carrying 100 bookings each. The capacity census is 100 × 100 × 100 = 100³ = 1,000,000 booking slots.',
      'Check the descent. Read the root — one probe, a hundred ways down. Read one rung-2 block — a second probe, a hundred ways down again. Read one leaf block — the third probe — and its hundred bookings scan in the buffer at no further read.',
      'Hence the census: twenty probes against three, on the same million bookings. The fan-out, not the balance, is what the disk pays for.',
    ],
    answer: 'Binary spine: height ⌈log₂ 1,000,001⌉ = 20 levels, one read per level — 20 probes. The 100-way archive: three rungs, one read per rung — 3 probes, with capacity census 100³ = 1,000,000.',
  },

  { kind: 'heading', text: 'The B-tree census — a node the size of a block' },

  {
    kind: 'para',
    text: 'The structure that formalises the fan-out is the **B-tree**. Think of a station board that lists many trains, not just two. Its whole discipline is a census — a band of fullness every node must live inside. Fix one number, the **minimum degree** t ≥ 2. Now the rules. Every node except the root holds between t − 1 and 2t − 1 keys, sorted within the node. Every internal node except the root owns between t and 2t children. The root is exempt from the floors — it may hold as little as a single key. And every leaf sits on the same rung, so every descent is the same length, whatever it seeks. Between the keys sit the child lanes. There is always one more lane than there are keys: a node holding k keys owns k + 1 lanes. And key kᵢ routes the descent. Everything in the lane before it is smaller than kᵢ. Everything in the lane after it is larger. The search law of 5.3 arrives intact. Only the arity — how many children a node may own — has changed. So a B-tree is the binary search tree, taught to carry a hundred keys instead of one.',
  },

  {
    kind: 'para',
    text: 'The smallest legal degree is already instructive, and the census has a name for it. At t = 2, every non-root node holds between 1 and 3 keys. Every non-root internal node owns between 2 and 4 children. The children count names the shape: the **2-3-4 tree**, whose nodes are 2-nodes, 3-nodes and 4-nodes. This is the narrowest tree the law permits. It is already twice as wide as the binary node. The census has no t = 1. A degree-1 band would run from t − 1 = 0 keys to 2t − 1 = 1 key. That would let a node go empty while buying a factor of barely two with its block — the law refuses both. A node that empty could promise nothing. At the archive’s end, t = 100: every non-root node holds between 99 and 199 keys and routes among 100 to 200 lanes. A block that can carry 199 sorted keys of routing is a roomy block. That room is the entire design. The node is sized to fill the block, so every probe buys a whole block’s worth of narrowing.',
  },

  {
    kind: 'para',
    text: 'Why does the band have edges? Both edges are earned, and both are block arithmetic. The ceiling exists because a node must fit its block. Pack a node past 2t − 1 keys and it no longer fits the page it lives on. The census simply forbids the overpacking. The floor exists because of the **split** — the move that cuts one full node in two. When a descent meets a full node — 2t − 1 keys — it splits the node before asking it to absorb anything. The median key, the t-th, moves up to the parent. The two sides land with t − 1 keys each. Now count the payout: (t − 1) + 1 + (t − 1) = 2t − 1 — the full node’s census, exactly redistributed into two legal minimum nodes and one promoted key. The floor is not an arbitrary kindness. It is precisely what a split manufactures, which is why the tree can promise it forever. The full mechanics of splits, borrows and merges on insert and delete are the database’s daily business. This lesson hands them over with the index itself. The census and the promise are ours; the maintenance schedule is not.',
  },

  {
    kind: 'figure',
    caption: 'The B-tree census. Above: a degree-t node — sorted key cells k₁ … k₂ₜ₋₁ over child lanes c₀ … c₂ₜ; every non-root node holds t − 1 … 2t − 1 keys, every non-root internal owns t … 2t children, keys always one fewer than children, and key kᵢ separates lane cᵢ₋₁ from lane cᵢ. Below: the t = 2 census — the 2-node, the 3-node and the 4-node of the 2-3-4 tree: 1 … 3 keys, 2 … 4 children. The panel carries the contract: degree at least 2, the root exempt, every leaf on the same rung, the split that manufactures the floor.',
    svg: ds56BTreeCensusSvg(),
  },

  {
    kind: 'terms',
    items: [
      { term: 'B-tree', def: 'The multiway search tree of the census. Every non-root node holds t − 1 … 2t − 1 sorted keys; every non-root internal owns t … 2t children; and every leaf sits on the same rung.' },
      { term: 'minimum degree', def: 'The number t ≥ 2 that pins a tree’s band. It sets the floors — t − 1 keys and t children — and the ceilings — 2t − 1 keys and 2t children — for every node but the root.' },
      { term: '2-3-4 tree', def: 'The B-tree at t = 2. Every non-root node holds 1 … 3 keys, and every non-root internal owns 2 … 4 children; the nodes are 2-nodes, 3-nodes and 4-nodes.' },
      { term: 'root exemption', def: 'The root owes no floor. It may hold a single key between two children, while every other node obeys the band.' },
      { term: 'split', def: 'The move that manufactures the floor. A full node’s median key moves up, and the two sides land at t − 1 keys each — (t − 1) + 1 + (t − 1) = 2t − 1.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE B-TREE CENSUS — the contract every node signs',
    text: 'Minimum degree t ≥ 2, fixed once for the whole tree. Keys sorted within every node. Every non-root node: at least t − 1 and at most 2t − 1 keys. Every non-root internal node: at least t and at most 2t children — keys always one fewer than children. The root: exempt from the floors, as little as one key between two children. Every leaf: the same rung, so every descent pays the same probe count. And the routing law inside every node: key kᵢ stands over the boundary between lane cᵢ₋₁ and lane cᵢ — smaller keys live below it left, larger below it right. Six clauses, one contract — and the height law of the next section is the wage the contract pays. In five-year-old words: every box but the top one keeps a fair number of keys — never too empty, never too full for its block. The top box may be small. All the leaves stand on the same floor, so every search climbs the same number of steps. And each key in a box is a signpost: smaller things live to its left, bigger things to its right.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Read the census at t = 2 and t = 100',
    steps: [
      'Take t = 2 first. The key band runs t − 1 = 1 to 2t − 1 = 3. The children band runs t = 2 to 2t = 4. So every non-root node holds 1 … 3 keys, and every non-root internal node owns 2 … 4 children: the 2-3-4 census.',
      'So, check the keys-children law at both edges: the minimum 1 = 2 − 1, and the maximum 3 = 4 − 1. A node holding k keys always owns k + 1 lanes.',
      'Now, take t = 100, the archive’s degree. The key band runs 99 to 199, and the children band 100 to 200. Again 99 = 100 − 1 and 199 = 200 − 1 — the same law at the top of the band.',
      'Check the block budget behind it. A full archive node routes among 200 lanes with 199 keys. A block that carries 199 sorted keys of routing is the roominess the whole design spends. And at the floor, even a sparse node still routes 100 ways.',
      'Hence the census at both degrees. t = 2 — 1 … 3 keys over 2 … 4 children. t = 100 — 99 … 199 keys over 100 … 200 children. The band slides with t; the law never changes.',
    ],
    answer: 'At t = 2: 1 … 3 keys, 2 … 4 children — the 2-3-4 census. At t = 100: 99 … 199 keys, 100 … 200 children. Keys = children − 1 at every edge of both bands; the root owes no floor.',
  },

  {
    kind: 'table',
    caption: 'The degree census — the band every node lives in, at the three degrees this lesson carries. Keys are one fewer than children at every edge; the root is exempt from the floors; the band slides with t while the law stands still.',
    head: ['Degree', 'Keys · minimum', 'Keys · maximum', 'Children · minimum', 'Children · maximum', 'The census name'],
    rows: [
      ['t = 2', 't − 1 = 1', '2t − 1 = 3', 't = 2', '2t = 4', 'the 2-3-4 tree — 2-, 3- and 4-nodes'],
      ['t = 3', 't − 1 = 2', '2t − 1 = 5', 't = 3', '2t = 6', 'nodes of 3 … 6 children'],
      ['t = 100', 't − 1 = 99', '2t − 1 = 199', 't = 100', '2t = 200', 'the archive’s degree — the 3-probe index'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the census as a promise, and the archive’s arithmetic begins to close by itself. A degree-100 node routes among at least 100 lanes. Even the sparsest legal node still buys a factor of a hundred. So even the emptiest archive the law permits fans out fast, rung after rung. The chapter’s standing question, asked now in probes, follows at once: how tall can a million-key tree of degree 100 possibly be? The answer is a closed formula — the height law. Proving it is the next section’s first work. Before that, one piece of housekeeping: the search itself. On disk it becomes the simplest possible loop. Read a block. Scan it in the buffer. Follow one lane. Repeat. Its whole cost is the rung count.',
  },
]

/* Seat 5.6 — “External Balance: B, B+ and B* Trees”. Part B: the MIDDLE
   third — B-TREE-SEARCH (one probe per rung, the algorithm block), THE
   HEIGHT LAW (the sparsest census n ≥ 2tʰ⁻¹ − 1 walked to h ≤
   ⌈logₜ((n + 1)/2)⌉; the archive evaluated: ⌈log₁₀₀ 500,000.5⌉ = 3; the
   sandwich — 19,999 keys fit in three reads, 1,999,999 would be needed
   to force four; the fullest census (2t)ʰ − 1) and THE B+ VARIANT (the
   pure index, all data in the leaves, the leaf chain — the sequential
   set; the between-dates walk 3 + 2 = 5 against 3 × 3 = 9; the B+-RANGE-
   WALK algorithm; the variant census table). */

export const blocks56b: Block[] = [
  { kind: 'heading', text: 'The height law — the 3-probe archive walked' },

  {
    kind: 'para',
    text: 'The search on a B-tree is the binary search of chapter 1 wearing blocks. It is worth writing down before the law, because the law prices exactly this loop. Read the root block. It arrives whole in the buffer. Finding the first key at or past the target inside it costs no probe — memory-speed work on a block already paid for. If that key equals the target, the booking is found. If the node is a leaf, the archive holds no such booking — a miss, honestly priced. Otherwise follow the one lane the keys point to, read that block, and repeat. One probe per rung, and nothing else. Try it in your head. Read a block. Scan it. Step down. That is the whole loop. The loop’s whole cost is the rung count. And the rung count is exactly what the height law bounds.',
  },

  {
    kind: 'algorithm',
    title: 'B-TREE-SEARCH — one probe per rung',
    lines: [
      { code: 'read the root block x', note: 'probe 1 — the block arrives whole in the buffer' },
      { code: 'find the least i with key[i] >= k', note: 'the scan runs in memory — no probe' },
      { code: 'if key[i] = k: return the booking', note: 'found — the descent stops here' },
      { code: 'if x is a leaf: report no such booking', note: 'the bottom rung — a miss, honestly priced' },
      { code: 'x ← child[i]; read block x', note: 'the next probe — one rung down' },
      { code: 'repeat the scan', note: 'h probes on a tree h rungs tall' },
    ],
    note: 'The loop’s cost is the rung count and nothing else — comparisons are free inside an arrived block. On the archive’s index the count is 3; on the binary spine it is 20.',
  },

  {
    kind: 'para',
    text: 'Now the law, stated plainly. A B-tree of n keys and minimum degree t stands at most ⌈logₜ((n + 1)/2)⌉ rungs tall. Rungs are counted in block reads, the root’s block included. This is the census this chapter has used since the zone tree of 5.1: the height is the length of the longest descent. The reservation archive evaluates the law on the spot. With n = 1,000,000 and t = 100, the law reads ⌈log₁₀₀ 500,000.5⌉, because (n + 1)/2 = 500,000.5. The bounding powers settle the ceiling. 100² = 10,000 falls short of 500,000.5. 100³ = 1,000,000 covers it. So the logarithm sits strictly between 2 and 3, and its ceiling is 3. Even the emptiest legal degree-100 tree over a million keys is three reads tall. The 3-probe archive is not a lucky drawing. It is a theorem.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HEIGHT LAW — the sparsest census pays the bound',
    text: 'Count the sparsest tree the census allows. The root sits at its exempt minimum of 1 key and 2 children. Every node past the root sits at its floor of t − 1 keys and t children. Rung 2 then holds at least 2 nodes. Rung 3 holds at least 2t. Rung i holds at least 2tⁱ⁻². The geometric sum pays out to n ≥ 2tʰ⁻¹ − 1 for a tree h rungs tall. Solve for h and take the whole-block ceiling: h ≤ ⌈logₜ((n + 1)/2)⌉. At the archive, t = 100 and n = 1,000,000. The argument (n + 1)/2 = 500,000.5 sits between 100² = 10,000 and 100³ = 1,000,000. So the law reads ⌈log₁₀₀ 500,000.5⌉ = 3 — three reads, even for the emptiest legal shape. In five-year-old words: even the emptiest legal tree is short, because every box on the way down offers at least t doors.',
  },

  {
    kind: 'derivation',
    title: 'The height law — why a million keys never need a fourth read',
    statement: 'The reservation archive holds n = 1,000,000 bookings at minimum degree t = 100. Bound h, the height — the number of block reads a worst-case descent pays.',
    steps: [
      {
        label: 'The sparsest census',
        formula: 'n \\ge 2t^{h-1} - 1',
        explanation: 'The root holds its exempt minimum — 1 key, 2 children. Every node past the root holds its floor: t − 1 keys, t children. Rung 2 carries at least 2 nodes. Rung 3 carries at least 2t. Rung i carries at least 2tⁱ⁻² nodes. The geometric sum of all the floors is 2tʰ⁻¹ − 1 keys, even in the emptiest legal shape.',
      },
      {
        label: 'Solve for the height',
        formula: 't^{h-1} \\le \\frac{n+1}{2}',
        explanation: 'Rearrange the sparsest census. The h − 1 rungs of t-fold fan-out must reach at least (n + 1)/2 keys’ worth of room. So tʰ⁻¹ cannot exceed (n + 1)/2. The 2 that divides is the sparsest root’s two children. The census counts the tree as one key on top and two sparse families below.',
      },
      {
        label: 'The whole-block ceiling',
        formula: 'h \\le \\lceil \\log_t \\frac{n+1}{2} \\rceil',
        explanation: 'The height is a whole number of block reads. The tight whole-number reading of the inequality is the pinned law: take the ceiling of the logarithm. The archive’s own arithmetic below will confirm the form.',
      },
      {
        label: 'The archive walked',
        formula: '\\lceil \\log_{100} 500{,}000.5 \\rceil = 3',
        explanation: 'With (n + 1)/2 = 500,000.5: the base-100 ladder reads 100² = 10,000 below it, and 100³ = 1,000,000 above it. So the logarithm sits strictly between 2 and 3 — and its ceiling is 3.',
      },
    ],
    result: 'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3 — even the sparsest degree-100 archive over 1,000,000 keys stands three reads tall: the 3-probe archive, now a theorem.',
  },

  {
    kind: 'formula',
    name: 'The B-tree height law',
    latex: 'h \\le \\lceil \\log_t \\frac{n+1}{2} \\rceil',
    note: 'A B-tree of n keys and minimum degree t ≥ 2 stands at most ⌈logₜ((n + 1)/2)⌉ rungs tall — rungs counted in block reads, the root’s block included. The archive: ⌈log₁₀₀ 500,000.5⌉ = 3.',
  },

  {
    kind: 'formula',
    name: 'The fullest census',
    latex: 'n \\le (2t)^h - 1',
    note: 'A degree-t tree h rungs tall holds at most (2t)ʰ − 1 keys — every node packed at 2t − 1 keys, every lane filled. At t = 2, h = 2, that is 4² − 1 = 15 keys: a root of 3 over 4 leaves of 3. The archive’s million sits far under its ceiling.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The archive’s height, walked and checked',
    steps: [
      'Take the law’s argument first: (n + 1)/2 = (1,000,000 + 1)/2 = 500,000.5. The 2 divides because the sparsest root owns 2 children. The census counts the tree as one key on top and two sparse families below, each carrying its half.',
      'So, place the argument on the base-100 ladder. 100² = 10,000 falls short of 500,000.5. 100³ = 1,000,000 covers it. The logarithm sits strictly between 2 and 3, so its ceiling is 3.',
      'Now, check the sandwich from below. The sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys. The archive’s 1,000,000 fits with room to spare. Three reads always suffice.',
      'Check the sandwich from above. The sparsest 4-read tree holds at least 2 × 100³ − 1 = 1,999,999 keys. That is more than the archive owns, so a fourth read can never be forced on a million keys.',
      'Hence the height census closes. Every degree-100 B-tree over a million bookings — the emptiest legal shape included — stands three reads tall. The valley’s archive is exactly that: the 3-probe archive, walked.',
    ],
    answer: 'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3. The sparsest 3-read tree holds at least 19,999 keys — a million fits; the sparsest 4-read tree needs at least 1,999,999 — never forceable. The archive stands three reads tall.',
  },

  {
    kind: 'para',
    text: 'Two readings of the law deserve a pause, because both are examiners’ favourites. First, the bound is a worst case over the sparsest legal shape. A tree kept fuller stands only shallower, never taller, than the bound. The law prices the emptiest archive the census permits, and still returns 3. Second, the dividing 2 is not decoration. The census counts the sparsest root’s two children. That halving turns a plain logarithm of n into a logarithm of (n + 1)/2. It is worth exactly one read at the narrow degrees: at t = 2 over the same million keys, the law pins 19 reads, where the balanced binary spine needs 20 levels. Forget the halving and you will answer 20 where the law pins 19 — one whole read, invented from nothing.',
  },

  { kind: 'heading', text: 'The B+ variant — a pure index over a chain of leaves' },

  {
    kind: 'para',
    text: 'The B-tree serves a single lookup perfectly. But the railway asks a second question, and the plain B-tree answers it badly: the between-dates query. The fare archive must return every fare revision whose date falls between two given dates. That is not one booking. It is a run of them, packed leaf to leaf in date order. Say the dates aloud: from April to December. The archive must fetch every fare in that window, in order, leaf by leaf. A plain B-tree can serve the run. But each new leaf it finds demands a fresh descent from the root: three probes, three probes, three probes again. And all for leaf blocks that were sitting side by side on the disk all along. The waste is structural — the tree has no way down except from the top. The **B+ tree** fixes it with two changes. Both are worth pinning precisely.',
  },

  {
    kind: 'para',
    text: 'First, the internal nodes become a **pure index** — a signpost store that carries no records of its own. No fare record rides an internal key. The internals hold route markers only: copies of keys that also live down below. And **all the data sits in the leaves**. Second, the leaves are chained. Each leaf block carries a pointer to its right neighbour, leaf to leaf in key order. So the whole bottom rung becomes one walkable sequence — the **leaf chain**. The database’s own name for it is the sequential set. Everything else survives from the census unchanged: the key band, the children band, the same-rung leaves, the height law as derived. The B+ tree is the B census, with the data evicted from the floors above and the ground floor sewn together.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'B+ tree', def: 'The B census rearranged. The internals are a pure index, all data sits in the leaves, and the leaves are chained in key order — the database’s index of practice.' },
      { term: 'pure index', def: 'An internal store of route markers only. Its keys are copied from below and carry no records; the leaves hold every record.' },
      { term: 'leaf chain', def: 'The pointer from each leaf block to its right neighbour. The whole leaf rung becomes one walkable sequence — the sequential set.' },
      { term: 'sequential set', def: 'The database’s name for the chained leaves: the level where records live in key order, and you can walk it end to end in one pass.' },
    ],
  },

  {
    kind: 'para',
    text: 'Now the between-dates walk. Descend once — three probes on the archive’s discipline — to the first leaf whose dates meet the range. Scan it in the buffer. Then follow the chain. Each further leaf costs exactly one probe. One hop per new leaf — like walking coach to coach along one platform, not climbing the stairs again. The walk stops at the first leaf past the upper date. A range spanning three leaf blocks costs 3 + 2 = 5 probes. A plain B-tree pays a fresh descent per leaf: 3 × 3 = 9. And the gap only grows with the range. A span of m leaves costs 3 + (m − 1) with the chain, against 3m without. The chain reads each in-range leaf exactly once. It never re-reads the spine above it. The walk is the algorithm block below, and its census is the whole argument for the variant.',
  },

  {
    kind: 'algorithm',
    title: 'B+-RANGE-WALK — the between-dates query',
    lines: [
      { code: 'descend to the first leaf meeting the date range', note: 'one descent — 3 probes on the archive’s index' },
      { code: 'scan the leaf in the buffer; collect the fares in range', note: 'the block arrived whole — no probe' },
      { code: 'while the next leaf’s first date ≤ the upper date:', note: 'the chain decides — one comparison' },
      { code: '    read the next leaf along the chain', note: 'one probe per further leaf — never a re-descent' },
      { code: 'stop past the upper date; return the collected fares', note: 'every in-range leaf read exactly once' },
    ],
    note: 'The census: 3 + (m − 1) probes for m in-range leaves, against 3m for a plain B-tree re-descending per leaf. The pure index above never changes while the chain is walked.',
  },

  {
    kind: 'para',
    text: 'The pure index has one honest cost, and it should be named. A B-tree search may stop early: the record rides the key, so a hit at an internal node ends the descent. A B+ search never stops early. Every lookup runs to a leaf, because only leaves carry records. But the census prices this fairly. The leaves sit on the rung every full descent was heading for anyway. So the B+ lookup pays the same probe count as a B-tree miss. And the higher fan-out above repays the missing shortcut with a shallower spine — internal blocks freed of records pack more route keys into the same page. The examiner’s version of the trade: the B+ gives up the early exit and buys the leaf chain. A workload of point lookups barely notices. A workload of range queries cannot live without it.',
  },

  {
    kind: 'table',
    caption: 'The variant census — the B-tree against the B+ tree, property by property. The internals’ role is the whole difference: route-and-carry against pure route; the leaf chain is the whole argument for it.',
    head: ['Property', 'The B-tree', 'The B+ tree'],
    rows: [
      ['Where the data lives', 'in every node — each key is a record', 'only in the leaves — the internals carry none'],
      ['The internal keys', 'the records themselves', 'route markers — copies, reappearing at the leaves'],
      ['The leaves', 'unlinked', 'chained in key order — the sequential set'],
      ['A single-key lookup', 'one descent — may stop early at an internal hit', 'one descent, always to the leaf'],
      ['A range query', 'a fresh descent per leaf found', 'one descent, then the chain — each leaf once'],
      ['Why the disk likes it', 'one structure carries all', 'the index above stays small; the data sits packed in order'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the pure index earns its keep',
    text: 'A B+ internal node that carries no records packs more route keys into the same block. That is a higher fan-out for the same block budget, and a shallower tree for the same archive. The leaves, freed of routing duty, pack records in date order. That is exactly the order the between-dates query wants. The price is honesty about duplication: a key can appear in an index block and again in a leaf. The census calls the index keys copies, and the leaf is always the truth. One more dividend falls out for free. Because the internals carry no data, the index above can be rebuilt or re-balanced without moving a single fare record below it.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Count the between-dates probes',
    steps: [
      'Take the query: every fare revision from April through December. The fare archive rides the same 100-way, 3-probe discipline. Suppose the in-range run fills three leaf blocks, L₂, L₃ and L₄ on the chain.',
      'So, pay the descent once: root block, one index block, the first in-range leaf L₂ — three probes. L₂ scans whole in the buffer.',
      'Now, walk the chain: L₃ is one probe, and L₄ is one more. Each leaf block is read exactly once. The walk stops at L₅’s first date, which sits past the upper date: 3 + 2 = 5 probes.',
      'Check the census against the plain B-tree on the same range. It must re-descend for each in-range leaf — L₂, L₃, L₄ at 3 probes apiece — 3 × 3 = 9 probes for the same three blocks.',
      'Hence the arithmetic of the chain: 5 against 9. And the wider the range, the wider the gap. The chain pays one probe per further leaf, while the re-descent pays a full spine per leaf.',
    ],
    answer: 'The B+ walk: 3 + 2 = 5 probes for three in-range leaves. The plain B-tree: 3 × 3 = 9. The chain reads each in-range leaf exactly once, and the margin grows a leaf at a time.',
  },

  {
    kind: 'para',
    text: 'The B+ tree is the disk index of practice — the database default. It is worth saying plainly what this book owns and what it hands over. The shape, the census and the walks above are ours: the data structures book built them from the block up. The running of them at scale — page layouts, buffer management, concurrency on a hot index, bulk loading — belongs to the shelf’s Database Management Systems volume. The hand-off is the last section’s business. First, the census has one more honesty to deliver: how full a node must be kept, and the B* answer that tightens it.',
  },
]

/* Seat 5.6 — “External Balance: B, B+ and B* Trees”. Part C: the LAST
   third — the B* variant (the 2/3 floor against the B-tree’s 1/2; the
   2-into-3 split at t = 2: 3 + 3 + the arriving key = 4t − 1 = 7 keys
   spread 2, 2, 3; the variant census table), THE DBMS HAND-OFF (the B+
   index cross-referenced to the shelf’s Database Management Systems
   volume — never duplicated), the historical note (Bayer and McCreight,
   Boeing, 1972), the GATE S4 lens (order ↔ degree, the height family,
   the node-count census), the close, the quiz (pinned key [4, 2, 3, 1,
   1]) and the exercises (6 questions across L1/L2/L3) — plus the two
   SOLUTION builders: ds56BPlusChainSvg() (the B+ archive: pure-index
   internals, all fares in the linked leaves, the between-dates range
   walk) and ds56HeightLawSvg() (the height-law plate: the sparsest
   census stack, the base-100 log ladder, the sandwich). */

/* ------------------------------------------------------------------ */
/* THE B+ ARCHIVE (solution figure) — the root index block and three    */
/* internal index blocks carry route keys only, no data; five leaf     */
/* blocks below hold every fare record in date order and are chained   */
/* left to right by next pointers — the sequential set. Three leaves    */
/* (L₂ Apr–Jun, L₃ Jul–Sep, L₄ Oct–Dec) are highlighted in amber for   */
/* the between-dates range Apr … Dec: the walk descends once — root,   */
/* one index block, the first in-range leaf L₂: reads 1–3 — then       */
/* follows the chain, one probe per further leaf: reads 4–5. Census    */
/* panel: 3 + 2 = 5 probes against the plain B-tree’s 3 × 3 = 9.       */
/* ------------------------------------------------------------------ */
function ds56BPlusChainSvg(): string {
  const W = 1000
  const H = 580

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  const RA = (x1: number, x2: number, y: number, color: string): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 7}" y2="${y}" stroke="${color}" stroke-width="1.6"/><polygon points="${x2},${y} ${x2 - 8},${y - 4} ${x2 - 8},${y + 4}" fill="${color}"/>`

  /* the internals: a pure index — route keys only */
  const internals =
    L(500, 108, 230, 150, '#94a3b8') +
    L(500, 108, 500, 150, '#94a3b8') +
    L(500, 108, 770, 150, '#94a3b8') +
    L(500, 108, 230, 150, '#2563eb', 2) +
    R(140, 150, 180, 32, '#e2e8f0', '#2563eb', 1.4) +
    R(410, 150, 180, 32, '#e2e8f0', '#2563eb', 1.4) +
    R(680, 150, 180, 32, '#e2e8f0', '#2563eb', 1.4) +
    T(230, 170, 'index block · route keys', '#1e293b', false, 'middle', 12) +
    T(500, 170, 'index block · route keys', '#1e293b', false, 'middle', 12) +
    T(770, 170, 'index block · route keys', '#1e293b', false, 'middle', 12)

  /* the five leaves, chained; L2–L4 highlighted for the range Apr … Dec */
  const leafXs = [48, 246, 444, 642, 840]
  const leafTitles = ['leaf · Jan … Mar', 'leaf · Apr … Jun', 'leaf · Jul … Sep', 'leaf · Oct … Dec', 'leaf · next year']
  let leaves = ''
  for (let i = 0; i < 5; i++) {
    const x = leafXs[i]
    const hot = i === 1 || i === 2 || i === 3
    leaves +=
      R(x, 268, 150, 64, '#e2e8f0', hot ? '#d97706' : '#94a3b8', hot ? 2 : 1.2) +
      T(x + 75, 288, leafTitles[i], hot ? '#d97706' : '#1e293b', true, 'middle', 12) +
      L(x + 16, 302, x + 134, 302, '#94a3b8', 1) +
      L(x + 16, 314, x + 134, 314, '#94a3b8', 1) +
      L(x + 16, 326, x + 134, 326, '#94a3b8', 1)
  }

  /* internal-to-leaf edges; the descent path (root → first index → L₂) in blue */
  const edges =
    L(230, 182, 123, 268, '#94a3b8') +
    L(230, 182, 321, 268, '#94a3b8') +
    L(500, 182, 519, 268, '#94a3b8') +
    L(770, 182, 717, 268, '#94a3b8') +
    L(770, 182, 915, 268, '#94a3b8') +
    L(230, 182, 321, 268, '#2563eb', 2)

  /* the chain: next pointers leaf to leaf, plus the amber walk bracket */
  const chain =
    RA(204, 240, 300, '#059669') +
    RA(402, 438, 300, '#059669') +
    RA(600, 636, 300, '#059669') +
    RA(798, 834, 300, '#059669') +
    L(321, 250, 717, 250, '#d97706', 1.5) +
    L(321, 244, 321, 256, '#d97706', 1.5) +
    L(717, 244, 717, 256, '#d97706', 1.5) +
    T(519, 240, 'the between-dates walk: L₂ → L₃ → L₄', '#d97706', true, 'middle', 12.5) +
    T(519, 356, 'the leaf chain — each leaf points to its right neighbour: the sequential set', '#059669', true, 'middle', 12.5)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="A B+ tree for the between-dates fare query. A root index block and three internal index blocks carry route keys only, with no data; five leaf blocks below hold all the fare records in date order and are chained left to right by next pointers — the sequential set. Three leaves, covering April through June, July through September, and October through December, are highlighted in amber for a range covering April through December: the walk reads the root, one index block, and the first in-range leaf — three probes — then follows the chain at one probe per further leaf. The census panel totals five probes for the three in-range leaves against the nine a plain B-tree pays by re-descending per leaf." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The B+ archive — pure index above, the leaf chain below', '#1e293b', true, 'start', 14) +
    T(16, 46, 'The internals carry route keys only; every fare record lives in a leaf, and the leaves are chained in date order — the sequential set.', '#64748b', false, 'start', 12) +
    R(400, 74, 200, 34, '#2563eb', '#2563eb', 1.5, 9) +
    T(500, 95, 'index root — route keys only', '#ffffff', true, 'middle', 12) +
    internals +
    edges +
    leaves +
    chain +
    R(24, 384, 952, 130, '#e2e8f0', '#94a3b8', 1) +
    T(40, 408, 'THE BETWEEN-DATES WALK — fares Apr … Dec, three in-range leaves', '#d97706', true, 'start', 13) +
    T(40, 432, 'reads 1–3 — the descent: root block, one index block, the first in-range leaf L₂', '#1e293b', false, 'start', 12.5) +
    T(40, 454, 'reads 4–5 — the chain: L₃, then L₄ — one probe per further leaf, no re-descent', '#1e293b', false, 'start', 12.5) +
    T(40, 476, 'the census: 3 + 2 = 5 probes — a plain B-tree would re-descend per leaf: 3 × 3 = 9', '#334155', false, 'start', 12.5) +
    T(40, 498, 'the internals are pure index — their keys are route markers; every fare record lives in a leaf', '#334155', false, 'start', 12) +
    T(500, 548, 'range queries walk the chain once — each in-range leaf read exactly once, the spine never re-read', '#334155', false, 'middle', 12.5) +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE HEIGHT-LAW PLATE (solution figure) — left, the sparsest legal   */
/* census stacked rung by rung: 1 node, 2, 2t, 2t², … down to 2tʰ⁻²     */
/* nodes on rung h, summing to n ≥ 2tʰ⁻¹ − 1. Right, the base-100 log   */
/* ladder with ticks at 1, 100 = t, 10,000 = 100² and 1,000,000 = 100³; */
/* the archive’s argument (n + 1)/2 = 500,000.5 sits between 100² and  */
/* 100³, so its logarithm sits between 2 and 3 — the ceiling is 3. The  */
/* sandwich panel: 19,999 keys fit in three reads; 1,999,999 would be  */
/* needed to force a fourth.                                            */
/* ------------------------------------------------------------------ */
function ds56HeightLawSvg(): string {
  const W = 1000
  const H = 540

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  /* the sparsest census, rung by rung */
  const rows: { w: number; label: string }[] = [
    { w: 22, label: '1 node · the root — 1 key, 2 children' },
    { w: 44, label: '2 nodes · t − 1 keys, t children each' },
    { w: 88, label: '2t nodes' },
    { w: 176, label: '2t² nodes' },
    { w: 330, label: '2tʰ⁻² nodes — the leaf rung' },
  ]
  const rowYs = [116, 148, 180, 212, 276]
  let stack = ''
  for (let i = 0; i < rows.length; i++) {
    const cy = rowYs[i]
    const rung = i === 4 ? 'rung h' : `rung ${i + 1}`
    stack +=
      T(88, cy + 4, rung, '#334155', true, 'end', 12) +
      R(100, cy - 11, rows[i].w, 22, '#e2e8f0', '#2563eb', 1.4) +
      T(100 + rows[i].w + 12, cy + 4, rows[i].label, '#334155', false, 'start', 12)
  }
  stack += T(88, 244 + 4, '…', '#64748b', true, 'end', 12) + T(134, 248, '…', '#64748b', true, 'start', 13)

  const ladder =
    T(560, 96, 'the law: h ≤ ⌈logₜ((n + 1)/2)⌉', '#2563eb', true, 'start', 13) +
    T(560, 120, 'the archive: ⌈log₁₀₀ 500,000.5⌉ = 3', '#1e293b', true, 'start', 12.5) +
    T(560, 142, '100² = 10,000 falls short · 100³ = 1,000,000 covers 500,000.5', '#334155', false, 'start', 12.5) +
    R(760, 156, 200, 32, '#d97706', '#d97706', 1.5) +
    T(860, 176, 'the ceiling is 3', '#ffffff', true, 'middle', 13) +
    T(860, 208, 'the log sits strictly between 2 and 3', '#7c3aed', true, 'middle', 12.5) +
    L(800, 220, 920, 220, '#7c3aed', 1.5) +
    L(800, 214, 800, 226, '#7c3aed', 1.5) +
    L(920, 214, 920, 226, '#7c3aed', 1.5) +
    T(902, 258, '(n + 1)/2', '#d97706', false, 'middle', 12) +
    T(902, 276, '500,000.5', '#d97706', true, 'middle', 12.5) +
    `<circle cx="902" cy="300" r="5.5" fill="#d97706" stroke="#d97706" stroke-width="1.2"/>` +
    L(560, 300, 944, 300, '#334155', 1.6) +
    `<polygon points="944,300 936,296 936,304" fill="#334155"/>` +
    L(560, 292, 560, 308, '#334155', 1.4) +
    L(680, 292, 680, 308, '#334155', 1.4) +
    L(800, 292, 800, 308, '#334155', 1.4) +
    L(920, 292, 920, 308, '#334155', 1.4) +
    T(560, 326, '1', '#334155', false, 'middle', 12) +
    T(680, 326, '100 = t', '#334155', false, 'middle', 12) +
    T(800, 326, '10,000 = 100²', '#334155', false, 'middle', 12) +
    T(920, 326, '1,000,000 = 100³', '#334155', false, 'middle', 12) +
    T(752, 352, 'the base-100 log ladder — each step right multiplies by 100', '#64748b', false, 'middle', 12)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The height-law plate. Left: the sparsest legal census stacked rung by rung — rung one holds one node, the root with one key and two children; rung two at least two nodes with t minus one keys each; rung three at least two t nodes; rung four at least two t squared nodes; down to rung h at least two t to the h minus two nodes — summing to n at least two t to the h minus one, minus one. Right: a base-one-hundred log ladder with ticks at one, one hundred, ten thousand and one million; the archive’s argument five hundred thousand point five sits between ten thousand and one million, so its logarithm sits between two and three and the ceiling is three. The sandwich panel: the sparsest three-read tree holds at least nineteen thousand nine hundred ninety-nine keys, so a million fits; the sparsest four-read tree would need one million nine hundred ninety-nine thousand nine hundred ninety-nine, so a fourth read is never forced." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The height law — the sparsest archive is three reads tall', '#1e293b', true, 'start', 14) +
    T(16, 46, 'The sparsest census pays out to n ≥ 2tʰ⁻¹ − 1; the archive’s argument 500,000.5 sits between 100² and 100³ on the log ladder.', '#64748b', false, 'start', 12) +
    stack +
    T(36, 316, 'the key census of the sparsest shape:', '#1e293b', true, 'start', 12.5) +
    T(36, 338, 'n ≥ 1 + (t − 1)(2 + 2t + 2t² + … + 2tʰ⁻²)', '#2563eb', true, 'start', 12.5) +
    T(36, 360, 'n ≥ 2tʰ⁻¹ − 1', '#2563eb', true, 'start', 13) +
    ladder +
    R(24, 396, 952, 118, '#e2e8f0', '#94a3b8', 1) +
    T(40, 420, 'THE SANDWICH — why three reads always suffice', '#1e293b', true, 'start', 13) +
    T(40, 444, 'the sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys — the archive’s 1,000,000 fits with room to spare', '#334155', false, 'start', 12.5) +
    T(40, 466, 'the sparsest 4-read tree needs at least 2 × 100³ − 1 = 1,999,999 keys — 1,000,000 can never force a fourth read', '#334155', false, 'start', 12.5) +
    T(40, 488, 'hence every degree-100 archive of a million keys stands three reads tall — the 3-probe archive', '#059669', true, 'start', 12.5) +
    '</svg>'
  )
}

export const blocks56c: Block[] = [
  { kind: 'heading', text: 'The B* variant — the census of fill' },

  {
    kind: 'para',
    text: 'The B-tree census pins a floor of t − 1 keys per node. In the children census, that floor reads as exactly half: a node owns at least t children of at most 2t, and t of 2t is 1/2. Half full, always. That is the deal the split manufactures — two legal minimum nodes from one full one — and it is the honest standing statement of B-tree occupancy. The **B* tree** tightens the deal. A B* node is kept at least 2/3 full, against the B-tree’s 1/2. The arithmetic of the tighter floor shows up in the split. Where the B-tree splits one full node into two, the B* splits two full siblings into three. Count it at t = 2, the smallest legal degree. Two full siblings hold 3 + 3 = 6 keys. The arriving key makes the working set 4t − 1 = 7. Three nodes carrying 2, 2 and 3 keys hold all seven. Say it as one line: 3 + 3 + the arriving key = 7, shared as 2, 2 and 3. Every node sits at or past the 2/3 floor of a 3-key capacity, which is 2 keys. The split pays for the floor, and the floor pays for the tree.',
  },

  {
    kind: 'para',
    text: 'Why bother? Because fill is height in disguise. A node kept two-thirds full carries more keys per block, rung after rung, than a node allowed to sink to half. So the same million bookings pack into fewer blocks. Fewer blocks mean fewer rungs. Fewer rungs mean fewer probes between the root and any leaf. The tree stands shallower, and shallower is the only currency the disk respects. The price is paid at insert time. Keeping nodes two-thirds full demands redistribution across siblings before any split is allowed: borrow from a neighbour. Only when two nodes together cannot absorb does the 2-into-3 split fire. So the bookkeeping is heavier precisely so the tree can be shorter. The census names the trade honestly: fuller nodes, fewer of them, costlier rebalancing to keep them full. And one candid footnote belongs here. At t = 2 the keys census would call the B floor 1 of 3. The standing “half full” is the children census — and it is the children the descent buys. That is the trade in one line: pay more work at insert time, climb fewer steps forever after.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE B* FLOOR — at least two-thirds full',
    text: 'A B-tree node is at least half full — t children of a 2t maximum, a ratio of 1/2 the ordinary split manufactures. The B* floor is 2/3: nodes are kept at least two-thirds full, and the split that enforces it is 2-into-3, not 1-into-2. At t = 2 the arithmetic is small enough to hold: capacity 2t − 1 = 3 keys, B floor t − 1 = 1 key, B* floor 2/3 × 3 = 2 keys — and the 2-into-3 split of 4t − 1 = 7 keys lands 2, 2, 3, every node past the floor. Fuller nodes mean more keys per block, fewer blocks, a shallower tree — bought with heavier insert-time rebalancing. In five-year-old words: a B-tree box promises to stay at least half full; a B* box promises more — at least two-thirds full. Fuller boxes need fewer boxes in all, and fewer boxes make a shorter climb.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'B* tree', def: 'The B census with the tighter floor. Nodes are kept at least 2/3 full, enforced by 2-into-3 splits of two full siblings — shallower trees, heavier rebalancing.' },
      { term: 'occupancy (fill factor)', def: 'The fraction of a node’s capacity in use — how full the box is. The B census holds it at 1/2 or better; the B* census holds it at 2/3 or better.' },
      { term: 'index', def: 'The DBMS sense: a disk tree built over a table’s column, so lookups and ranges need not scan the whole table — this chapter’s B+ tree, run by the database.' },
    ],
  },

  {
    kind: 'table',
    caption: 'The three variants side by side — the census this chapter ships to the database. The B row is the law; the B+ row is the index of practice; the B* row is the tighter fill. The rows are honest about what each variant changes and nothing else.',
    head: ['Census question', 'The B-tree', 'The B+ tree', 'The B* tree'],
    rows: [
      ['Where the data lives', 'in every node', 'only in the leaves', 'in every node'],
      ['The node fill floor', 'at least 1/2', 'at least 1/2', 'at least 2/3'],
      ['The split', 'one full node into two', 'one full node into two', 'two full siblings into three'],
      ['The leaf chain', 'none', 'the sequential set', 'not its business — it tightens the fill'],
      ['The standing use', 'the general law', 'the database index of practice', 'the tighter, shallower variant'],
    ],
  },

  { kind: 'heading', text: 'The DBMS hand-off — the index becomes a subject' },

  {
    kind: 'para',
    text: 'Here the data structures book stops, and it stops on purpose. Everything above — the block-sized node, the census, the height law, the leaf chain — is the structure. The structure ships. What a running database does with that structure is another book’s work, and this shelf owns that book: Database Management Systems. There the B+ tree returns as the index of practice. Its rooms are worth naming from the doorway, so you know what is being handed over and what is not. The census of this lesson — the bands, the 3-read descent over a million keys, the chained leaves — arrives complete. Everything below is the database’s daily work on top of it.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'page layout and record formats — how a leaf block actually packs its bookings',
      'the buffer pool — which hot blocks stay in memory, and for how long',
      'concurrency control — a crowd of descents sharing one root without corrupting it',
      'bulk loading — building a fresh index over 1,000,000 keys without re-reading',
      'the logging of splits and merges — the index’s own ledger of its rebalancings',
    ],
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'The B in B-tree',
    text: 'Rudolf Bayer and Edward McCreight built the tree at Boeing’s research labs and published it in 1972. They never pinned what the B stands for. Boeing, balanced, broad, bushy, Bayer — every reading has been offered, and none was blessed by the authors. The honest census is that the letter was left open on purpose. What was not left open was the shape. The 1972 tree is recognisably today’s: block-sized nodes, the sorted key band, the same-rung leaves. Half a century of database engineering has refined rather than replaced it. The AVL of 5.4 promised its height for memory. The B-tree promises it for the disk. Both promises are the same idea: a tree that answers for its height before anyone asks.',
  },

  {
    kind: 'para',
    text: 'The examiner’s eye on this family is arithmetical. Its questions come in three standing shapes. The first is the order translation. An order-m B-tree is one of at most m children per node, which in the degree census is m = 2t. So order 4 is t = 2 by another name: at most 4 children and 3 keys, at least ⌈4/2⌉ = 2 children and 1 key in every non-root node — the 2-3-4 census complete. The second is the height bound: h ≤ ⌈logₜ((n + 1)/2)⌉ — at a million keys and t = 100, three reads. The third is the node-count census. The fullest degree-t tree h rungs tall holds (2t)ʰ − 1 keys — every node packed at 2t − 1, every lane filled. At t = 2, h = 2, that is 4² − 1 = 15 keys: a root of 3 keys over 4 leaves of 3. Given any two of n, t and h, the examiner asks for the third. Every version is one of the three laws above wearing a badge.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the order and height family',
    text: 'Drill the translations until they are reflexes. Order m to degree: m = 2t. So order 4 is t = 2 — 1 … 3 keys, 2 … 4 children. And order 200 is t = 100 — 99 … 199 keys, 100 … 200 children, the archive’s own census. Height bound: h ≤ ⌈logₜ((n + 1)/2)⌉ — at a million keys, t = 100 gives 3. Fullest census: (2t)ʰ − 1 keys at h rungs — 15 at t = 2, h = 2. The archive’s million sits far under its ceiling. The distractors the examination plants: plugging n where the law carries (n + 1)/2; forgetting the root’s exemption; swapping the keys band for the children band. The census above answers every one of them before the paper is turned over.',
  },

  {
    kind: 'para',
    text: 'This lesson ends the chapter’s journey, and the journey deserves its census. Lesson 5.1 drew the tree itself — one root, one parent each, n − 1 edges. Lesson 5.2 narrowed it to two children and named the walks. Lesson 5.3 ordered the keys into a search tree. Lesson 5.4 balanced it for memory. Lesson 5.5 threaded it. And this lesson moved it to the disk and let it fan out. What did the journey give us? The binary spine’s twenty reads against the archive’s three. The census of keys that fills a block. The height law that makes three a theorem. The leaf chain that walks a range. And the two-thirds floor that keeps the blocks full. The unit review gathers the six stations next. And the doorstep forward stays open: the shelf’s Database Management Systems volume takes the B+ index exactly where this chapter leaves it — a shape with laws, standing on the disk, waiting for a database.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The reservation archive holds 1,000,000 bookings on disk. The index is a balanced binary search tree, one node per block. What does a worst-case lookup pay, and why?',
        options: [
          'About 10 reads — every read halves what remains, and ten halvings of a million leave one booking',
          'A million reads in the worst case — a degenerate spine can lean into a linked list, and the archive must plan for the lean',
          'Two hundred reads — the tree doubles at every level, and the archive doubles with it: 2 × 100 = 200',
          'About 19 reads — the root’s block stays in the buffer, so the descent pays only the levels below the root',
          'About 20 reads — the height is ⌈log₂ 1,000,001⌉ = 20 levels, because 2¹⁹ = 524,288 falls short of 1,000,001 and 2²⁰ = 1,048,576 covers it, and the descent pays one block read per level',
        ],
        answer: 4,
        explain:
          'Count the levels with the bounding powers, as the illustration walked them. 2¹⁹ = 524,288 cannot hold 1,000,001 keys. 2²⁰ = 1,048,576 can. So the balanced binary tree stands ⌈log₂ 1,000,001⌉ = 20 levels tall. And with one node per block, the worst-case descent reads one block per level: about twenty probes, option 4. Option 0 is a thousand-fold short of the arithmetic. Ten halvings leave about 977 bookings standing, because 2¹⁰ = 1,024, not a million. Option 1 prices the degenerate tree, not the balanced one. The rotations of 5.4 exist precisely to forbid that lean, and this spine is balanced by hypothesis. Option 2 invents a doubling of the archive that never happens. The tree narrows as it descends; nothing doubles. Option 3 may be roughly the buffer-adjusted count, but the census of this lesson counts the spine’s levels — twenty. The pinned arithmetic is the ceiling, not the buffer’s charity.',
      },
      {
        q: 'The archive is re-indexed as a 100-way B-tree. How do three block reads reach any one of 1,000,000 bookings?',
        options: [
          'The root block holds the whole archive — a single read returns any booking from it',
          'The archive keeps three copies of every booking, one per rung, so whichever copy is read answers the query',
          'Each read buys a factor of 100 — the census is 100 × 100 × 100 = 100³ = 1,000,000 booking slots — and the descent reads one block per rung: three probes',
          'The disk returns ten blocks per probe, so three probes deliver thirty blocks — enough to hold any booking',
          'Three probes is the B+ tree’s census only — a plain B-tree pays one probe per key compared',
        ],
        answer: 2,
        explain:
          'Walk the rungs. The root block routes among 100 ways down — probe 1. One rung-2 block routes among 100 more — probe 2. One leaf block carries 100 bookings and scans whole in the buffer — probe 3. The capacity census behind it: 100 × 100 × 100 = 100³ = 1,000,000 booking slots, option 2. Option 0 breaks the block law. A block is a page, and a million bookings do not fit one; the whole design exists because they do not. Option 1 invents replication the census never asked for. The archive holds each booking once, in a leaf. Option 3 invents a ten-block probe. One probe is one block, by definition — the disk sells nothing in bundles. Option 4 misplaces the census. The 3-read descent belongs to the B-tree and the B+ tree alike — the variant changes where the data sits, not the probe count of a descent. And no tree pays one probe per key compared, for comparisons happen inside arrived blocks, free.',
      },
      {
        q: 'A B-tree of minimum degree t = 2 — the 2-3-4 tree. What does the census pin for every non-root node?',
        options: [
          'Between 2 and 4 keys, and every non-root internal node between 1 and 3 children — the two bands swap their places',
          'Exactly 2 keys per node — the minimum degree is a fixed degree, not a floor',
          'Between 1 and 4 keys — the floor of the children band and the ceiling of the key band, blended into one band',
          'Between 1 and 3 keys — t − 1 to 2t − 1 — and every non-root internal node between 2 and 4 children — t to 2t',
          'At least 3 keys per node — the census holds every node two-thirds full from the start',
        ],
        answer: 3,
        explain:
          'Substitute t = 2 into the bands. Keys run t − 1 = 1 to 2t − 1 = 3. Children run t = 2 to 2t = 4. So every non-root node holds 1 … 3 keys, and every non-root internal node owns 2 … 4 children: the 2-3-4 census, option 3, with keys always one fewer than children at both edges. Option 0 swaps the bands. A 4-key node would own 5 lanes, past the census ceiling; the keys band is the narrower one. Option 1 mistakes the minimum degree for a fixed degree. t is a floor, not a count — a 2-node holds a single key lawfully. Option 2 blends the bands. No legal t = 2 node holds 4 keys; the key ceiling is 3 and the children ceiling is 4, and the two are never mixed. Option 4 confuses the B* occupancy floor with the census floor. Two-thirds full is the B* deal (2 of 3 keys at t = 2); the ordinary B floor is t − 1 = 1 key.',
      },
      {
        q: 'The archive’s index: n = 1,000,000 bookings at minimum degree t = 100. What does the height law pin?',
        options: [
          'h ≤ ⌈log₁₀₀ 1,000,000⌉ = 3 — the law’s argument is n itself, since 100³ = 1,000,000',
          'h ≤ ⌈log₁₀₀((n + 1)/2)⌉ = ⌈log₁₀₀ 500,000.5⌉ = 3 — because 100² = 10,000 falls short of 500,000.5 and 100³ = 1,000,000 covers it',
          'h ≤ ⌈log₂ 500,000.5⌉ = 19 — the law’s base is 2 whatever the degree',
          'h ≤ 100² = 10,000 — the height is at most the square of the degree',
          'h ≤ 3 only when every node is full — a sparse archive may stand taller',
        ],
        answer: 1,
        explain:
          'The law’s argument is (n + 1)/2, from the sparsest census n ≥ 2tʰ⁻¹ − 1. The 2 that divides is the sparsest root’s two children. So with n = 1,000,000, the argument is 500,000.5. Since 100² = 10,000 falls short of it while 100³ = 1,000,000 covers it, the logarithm sits strictly between 2 and 3, and the ceiling is 3: option 1. Option 0 plugs n where the law carries (n + 1)/2. It lands on 3 here only because 100³ = n exactly — a coincidence of this archive, not the law. On the narrow degrees the omission costs a whole read. Option 2 keeps the base of the binary spine. The law’s base is the degree t — 100 here — and the base-2 census, 19, belongs to t = 2, not t = 100. Option 3 is dimensionally lost: the height is logarithmic in n, not quadratic in t. Option 4 reads the law backwards. The bound is taken over the sparsest legal shape, so fuller trees stand only shallower, never taller.',
      },
      {
        q: 'The fare archive’s between-dates query, and the B* floor. Which statement is honest?',
        options: [
          'The B+ moves all the data into the internal nodes so the leaves stay light, and the B* caps every tree at three reads',
          'The B+ keeps the internals a pure index — all data in the linked leaves, the between-dates walk descends once and then follows the chain — and the B* keeps nodes at least 2/3 full against the B-tree’s 1/2',
          'The B+ chains the internal nodes and leaves the data where it falls, while the B* doubles the minimum degree',
          'The B+ is the binary tree moved to disk — two children per block — and the B* is its AVL rebalancing',
          'The B+ needs no leaves at all — the root block carries the chain — and the B* sorts each node two-thirds by key count',
        ],
        answer: 1,
        explain:
          'Two changes define the B+ tree, and the walk prices them. The internals become a pure index — route markers only, every record in a leaf. And the leaves are chained in key order. So the between-dates query pays one descent (3 probes on the archive’s discipline) plus one probe per further leaf, never a re-descent: option 1. The B* census is the fill floor: at least 2/3 full, against the B-tree’s 1/2 — enforced by 2-into-3 splits. Option 0 inverts the B+. It is the internals that are emptied, not the leaves. And the B* tightens fill — it caps nothing at three reads. Option 2 chains the wrong level. Chaining internals leaves the range query re-seeking leaves; the chain belongs to the ground floor. Option 3 walks back two chapters. The two-children-per-block shape is the binary spine this lesson retired, and AVL is its memory-scale answer. Option 4 abolishes the leaves — the one level that holds the data — and invents a sort. The chain imposes the order once, at build time.',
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
            q: 'The census arithmetic. Write the key and children bands for minimum degree t = 2, then for t = 100. Verify keys = children − 1 at every edge of both bands. And justify the 2-3-4 name from the children band.',
            solution: [
              'Take t = 2. The key band runs t − 1 = 1 to 2t − 1 = 3. The children band runs t = 2 to 2t = 4. So every non-root node holds 1 … 3 keys, and every non-root internal node owns 2 … 4 children.',
              'So, check the keys-children law at both edges: the minimum 1 = 2 − 1, and the maximum 3 = 4 − 1. A node holding k keys always owns k + 1 child lanes.',
              'Now, take t = 100, the archive’s degree. The key band runs 99 to 199, and the children band 100 to 200. Again 99 = 100 − 1 and 199 = 200 − 1 — the same law at the top of the band.',
              'Check the name. At t = 2 the children band is 2, 3 or 4 — a 2-node, a 3-node or a 4-node. That is the census the name 2-3-4 tree carries.',
              'Hence both bands. t = 2 — 1 … 3 keys over 2 … 4 children. t = 100 — 99 … 199 keys over 100 … 200 children. Keys are one fewer than children at every edge, and the root is exempt from the floors.',
            ],
            answer:
              't = 2: 1 … 3 keys, 2 … 4 children — the 2-3-4 census. t = 100: 99 … 199 keys, 100 … 200 children. Keys = children − 1 at every edge of both bands.',
          },
          {
            q: 'The probe census. The archive holds 1,000,000 bookings. Show that the balanced binary spine’s worst case is 20 block reads — justify the ceiling with the bounding powers. Then show the 100-way archive’s census 100³ = 1,000,000, with its 3 probes.',
            solution: [
              'Take the binary spine first. One node per block, so the tree needs levels enough for 1,000,001 keys. The bounding powers settle it: 2¹⁹ = 524,288 falls short of 1,000,001, and 2²⁰ = 1,048,576 covers it. So the height is ⌈log₂ 1,000,001⌉ = 20 levels.',
              'So, the worst-case descent touches one block per level — twenty probes. The disk sells nothing smaller than a block, and every hop crosses one.',
              'Now, the 100-way archive. Rung 1 is the root block. Rung 2 holds 100 blocks. Rung 3 holds 10,000 leaf blocks carrying 100 bookings each. The capacity census is 100 × 100 × 100 = 100³ = 1,000,000 booking slots.',
              'Check the descent against it. Read the root — probe 1, a hundred ways down. Read one rung-2 block — probe 2, a hundred ways down again. Read one leaf block — probe 3 — and its 100 bookings scan in the buffer at no further read.',
              'Hence the census: twenty reads against three, on the same million bookings. Each read buys a factor of 2 on the spine, a factor of 100 on the archive.',
            ],
            answer:
              'Binary spine: ⌈log₂ 1,000,001⌉ = 20 levels, one read per level — 20 probes. The 100-way archive: 100³ = 1,000,000 booking slots, one read per rung — 3 probes.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The height law, walked. Bound the archive’s height — n = 1,000,000 bookings at minimum degree t = 100. Walk the sparsest census n ≥ 2tʰ⁻¹ − 1 to the law. Evaluate the ceiling. And confirm the answer with the sandwich: the sparsest 3-read tree against the sparsest 4-read tree.',
            solution: [
              'Take the sparsest census. The root holds its exempt minimum — 1 key, 2 children. Every node past the root holds its floor: t − 1 = 99 keys and t = 100 children. Rung 2 carries at least 2 nodes. Rung 3 carries at least 2t = 200. Rung i carries at least 2tⁱ⁻². The geometric sum pays out to n ≥ 2tʰ⁻¹ − 1 for a tree h rungs tall.',
              'So, solve for the height: tʰ⁻¹ ≤ (n + 1)/2. With whole block reads, the ceiling form is the law — h ≤ ⌈logₜ((n + 1)/2)⌉.',
              'Now, evaluate at the archive. (n + 1)/2 = 500,000.5. The base-100 ladder reads 100² = 10,000 below it, and 100³ = 1,000,000 above it. The log sits strictly between 2 and 3, so ⌈log₁₀₀ 500,000.5⌉ = 3.',
              'Check the sandwich from below. The sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys. The archive’s 1,000,000 fits — three reads suffice.',
              'Hence, check it from above. The sparsest 4-read tree needs at least 2 × 100³ − 1 = 1,999,999 keys, more than the archive owns. A fourth read can never be forced, and the height census closes at 3.',
            ],
            answer:
              'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3, for 100² = 10,000 falls short of 500,000.5 and 100³ = 1,000,000 covers it. The sparsest 3-read tree holds at least 19,999 keys — a million fits; the sparsest 4-read tree needs 1,999,999 — never forceable. The archive stands three reads tall.',
            figures: [
              {
                caption:
                  'The height-law plate for this solution: the sparsest census stacks 1, 2, 2t, 2t², … nodes per rung and pays out to n ≥ 2tʰ⁻¹ − 1; the archive’s argument (n + 1)/2 = 500,000.5 sits between 100² = 10,000 and 100³ = 1,000,000 on the base-100 log ladder, so the ceiling is 3 — and the sandwich confirms it: 19,999 keys fit in three reads, 1,999,999 would be needed to force four.',
                svg: ds56HeightLawSvg(),
              },
            ],
          },
          {
            q: 'The between-dates chain. A fare range spans 4 leaf blocks of the B+ fare archive, which rides the same 3-probe descent. Count the block reads for the B+ walk — one descent, then the chain — against a plain B-tree’s fresh descent per leaf. Then give the general census for a range spanning m leaves, and say why the gap grows with the range.',
            solution: [
              'Take the descent first: root block, one index block, the first in-range leaf — 3 probes, paid once. That is exactly the archive’s own census.',
              'So, walk the chain: the second, third and fourth in-range leaves each cost one probe — 3 further reads. That makes 3 + 3 = 6 probes in all.',
              'Now, price the plain B-tree on the same range. Each of the 4 leaves demands its own descent at 3 probes apiece — 4 × 3 = 12 probes, re-reading the same spine four times.',
              'Check the general census: m in-range leaves cost 3 + (m − 1) with the chain, against 3m without. The chain pays one probe per further leaf; the re-descent pays a full spine per leaf.',
              'Hence the gap grows a leaf at a time. At m = 4 it is 6 against 12, and every further leaf widens it by two probes. The chain reads each in-range leaf exactly once, and it never re-reads what it has already walked.',
            ],
            answer:
              'The B+ walk: 3 + 3 = 6 probes. The plain B-tree: 4 × 3 = 12. General census: 3 + (m − 1) against 3m for m in-range leaves — the chain wins, and the margin grows a leaf at a time.',
            figures: [
              {
                caption:
                  'The B+ archive for this solution: pure-index internals above, all fares in the chained leaves below; the between-dates walk descends once — 3 probes — then follows the chain at one probe per further leaf. The drawn range covers three leaves: 3 + 2 = 5 probes against the 3 × 3 = 9 a re-descending B-tree pays; the exercise’s four-leaf range reads 3 + 3 = 6 against 4 × 3 = 12.',
                svg: ds56BPlusChainSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The census of fill. Show that the B-tree’s floor is exactly half by the children count — t of 2t. Then find the B* floor 2/3 at t = 2: capacity 3 keys, floor 2 of them. Then run the 2-into-3 split census: two full siblings at 3 + 3 = 6 keys, the arriving key making 4t − 1 = 7, spread across three nodes as 2, 2 and 3. And close with why fuller nodes buy a shallower tree.',
            solution: [
              'Take the B floor by the children census. A non-root internal node owns at least t children of at most 2t — and t of 2t is exactly 1/2. That is the half-full law the ordinary split manufactures with every 1-into-2.',
              'So, the B* floor at t = 2. A node’s capacity is 2t − 1 = 3 keys, and two-thirds full is 2/3 × 3 = 2 keys. That is one key more than the B census’s floor of t − 1 = 1.',
              'Now, the 2-into-3 split. Two full siblings hold 3 + 3 = 6 keys. The arriving key makes the working set 4t − 1 = 7. Three nodes carrying 2, 2 and 3 keys hold all seven — each at or past the 2-key floor.',
              'Check the contrast with the B-tree’s own split. One full node at 2t − 1 = 3 keys splits around its median into two nodes of 1 key each — t − 1 apiece, exactly the floor. The B* split lands every node at two-thirds or better.',
              'Hence the shallower tree. A node kept two-thirds full carries more keys per block, rung after rung. So the same million bookings pack into fewer blocks — fewer blocks, fewer rungs, fewer probes. Fill is height in disguise.',
            ],
            answer:
              'B floor: t of 2t = 1/2. B* floor at t = 2: 2/3 × 3 = 2 keys of a 3-key capacity, against the B floor of 1. The 2-into-3 split: 3 + 3 + the arriving key = 4t − 1 = 7 keys spread 2, 2, 3 — every node past the floor — and fuller nodes mean fewer blocks and a shallower tree.',
          },
          {
            q: 'The examiner’s family. An examiner states: “a B-tree of order 4 over 1,000,000 records stands at most ⌈log₂ 500,000.5⌉ = 19 reads tall.” Translate order 4 into the minimum degree. Verify the bound against the height law with the bounding powers. Explain why the answer is 19 where the balanced binary spine needs 20 levels. And name the shelf volume that owns the disk-scale running of these indexes.',
            solution: [
              'Take the translation. Order m is the maximum children count, and m = 2t in the degree census. So order 4 is t = 2: at most 4 children and 2t − 1 = 3 keys, at least ⌈4/2⌉ = 2 children and t − 1 = 1 key in every non-root node — the 2-3-4 census complete.',
              'So, run the law at t = 2: h ≤ ⌈log₂((n + 1)/2)⌉ = ⌈log₂ 500,000.5⌉. The bounding powers settle it: 2¹⁸ = 262,144 falls short of 500,000.5, and 2¹⁹ = 524,288 covers it. So the logarithm sits strictly between 18 and 19, and its ceiling is 19: the examiner’s bound is right.',
              'Now, explain the 19 against the spine’s 20. The binary node holds one key, so a read buys a factor of 2, and the spine needs ⌈log₂ 1,000,001⌉ = 20 levels. But the t = 2 census forbids the single-child lean outright — every non-root internal node owns at least 2 children. So the sparsest legal shape doubles every rung and holds 2ʰ − 1 keys at h reads: a million keys never force a twentieth.',
              'Check the census against the archive’s own. At t = 100 the law gave 3 — the wider node buys the shallower tree. That is the whole external-balance project in one line: the degree sets the divisor, and the divisor sets the height.',
              'Hence the hand-off. The disk-scale running of these indexes — page layout, buffer pools, concurrency, bulk loading — belongs to the shelf’s Database Management Systems volume. This chapter ships the census and the law, and the database picks them up.',
            ],
            answer:
              'Order 4 is t = 2 — the 2-3-4 census: 1 … 3 keys, 2 … 4 children per non-root node. The bound holds: ⌈log₂ 500,000.5⌉ = 19, for 2¹⁸ = 262,144 falls short and 2¹⁹ = 524,288 covers it. The 19 against the spine’s 20: the census floor forbids the single-child lean, so the sparsest legal shape doubles every rung — 2ʰ − 1 keys at h reads. The disk-scale running belongs to Database Management Systems.',
          },
        ],
      },
    ],
  },
]


const lesson56: Lesson = {
  id: 'ds-external-balance-b-trees',
  number: '5.6',
  title: 'External Balance: B, B+ and B* Trees',
  concepts: [
          'The disk demand: disk reads blocks, the tree must fan out (the 3-probe archive)',
          'The B-tree census: degree t, t−1..2t−1 keys, t..2t children per node',
          'The height law: height at most ⌈logₜ((n+1)/2)⌉',
          'The B+ variant: all data in the linked leaves, pure-index internals',
          'The B* variant: nodes at least 2/3 full — shallower trees',
          'The DBMS hand-off: B+ trees as indexes are the DBMS book’s subject',
  ],
  objectives: [
          'Price the binary tree on disk: 1,000,000 bookings ≈ 20 reads',
          'Price the 100-way B-tree: height 3 (100³ = 1,000,000)',
          'Run the t-census: t = 2 is the 2-3-4 tree (1-3 keys, 2-4 children)',
          'Walk the between-dates query along the B+ leaf chain once',
          'Do the order/height arithmetic the GATE register demands',
  ],
  prerequisites: ['ds-threaded-binary-tree'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks56a,
    ...blocks56b,
    ...blocks56c,
  ],
}
/* Seat 5.R — “Unit 5 Completion Review”. Part A: the FOUR builders this
   review owns — ds5RConceptMapSvg() (the six stations and the five named
   edges: 5.1 the idea → 5.2 the binary census → 5.3 the BST → 5.4 the AVL
   → 5.5 the threads → 5.6 the disk family, with the chapter 6 doorstep),
   ds5RCostTableSvg() (the structure map with costs — every structure the
   book has priced so far, called by part C), ds5RTraversalDrillSvg() and
   ds5RRotationDrillSvg() (the two fresh drill plates, called by part C’s
   exercises; the word-check and the book assembly concatenate the three
   parts into one lesson, so the hoisted builders are in scope there) —
   plus the FIRST third of the lesson: the unit recited (6 + 1 = 7, the
   book’s biggest chapter; the census table) and THE CONCEPT MAP (the
   figure, the five edges read one by one, the ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — six stations inside the unit boundary, joined by   */
/* five named edges: the narrowing (5.1 → 5.2, two named seats), the    */
/* order law (5.2 → 5.3, search as shape), the height problem          */
/* (5.3 → 5.4, arrival order rules), the wasted sixteen (5.4 → 5.5,     */
/* nulls become threads) and the memory wall (5.5 → 5.6, blocks, not   */
/* bytes). Each station carries its flagship witness in numbers. One   */
/* exit arrow leaves the boundary: the doorstep to chapter 6, where    */
/* the waitlist is served in O(log n) on the heap’s array address.     */
/* ------------------------------------------------------------------ */
function ds5RConceptMapSvg(): string {
  const W = 1000
  const H = 640

  const head = (x2: number, y2: number, dx: number, dy: number, col: string): string => {
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 10
    const by = y2 - uy * 10
    const w = 4
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * w).toFixed(1) + ',' + (by + ux * w).toFixed(1) + ' ' + (bx + uy * w).toFixed(1) + ',' + (by - ux * w).toFixed(1) + '" fill="' + col + '"/>'
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string, wd: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + wd + '"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const station = (cx: number, top: number, col: string, line1: string, line2: string, line3: string): string =>
    '<rect x="' + (cx - 110) + '" y="' + top + '" width="220" height="76" rx="9" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.6"/>' +
    '<text x="' + cx + '" y="' + (top + 22) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + col + '">' + line1 + '</text>' +
    '<text x="' + cx + '" y="' + (top + 43) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + line2 + '</text>' +
    '<text x="' + cx + '" y="' + (top + 62) + '" text-anchor="middle" font-size="12" fill="#334155">' + line3 + '</text>'

  const edgeLabel = (cx: number, yAbove: number, name: string, detail: string, col: string): string =>
    '<text x="' + cx + '" y="' + yAbove + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + col + '">' + name + '</text>' +
    '<text x="' + cx + '" y="' + (yAbove + 26) + '" text-anchor="middle" font-size="12" fill="#64748b">' + detail + '</text>'

  const stations =
    station(150, 96, '#059669', '5.1 — the tree idea', 'the zone tree', '12 nodes · 11 edges · height 2') +
    station(500, 96, '#2563eb', '5.2 — the binary census', 'the perfect fifteen', '1 + 2 + 4 + 8 = 2⁴ − 1') +
    station(850, 96, '#2563eb', '5.3 — the BST', 'the two builds', 'heights 14 and 3 · Kiran 11 and 4') +
    station(850, 306, '#7c3aed', '5.4 — the AVL balance', 'the RR rotation', '43952 promoted · every BF 0') +
    station(500, 306, '#7c3aed', '5.5 — the threads', 'the null census', '16 = 15 + 1 null links') +
    station(150, 306, '#d97706', '5.6 — the disk family', 'the reservation archive', '100³ = 1,000,000 · 3 probes')

  const edges =
    arrow(266, 134, 384, 134, '#2563eb', 1.6) +
    arrow(616, 134, 740, 134, '#2563eb', 1.6) +
    arrow(850, 176, 850, 300, '#7c3aed', 1.6) +
    arrow(740, 344, 616, 344, '#7c3aed', 1.6) +
    arrow(390, 344, 266, 344, '#d97706', 1.6)

  const labels =
    edgeLabel(325, 128, 'the narrowing', 'two named seats', '#2563eb') +
    edgeLabel(678, 128, 'the order law', 'search as shape', '#2563eb') +
    '<text x="838" y="226" text-anchor="end" font-size="12" font-weight="700" fill="#7c3aed">the height problem</text>' +
    '<text x="838" y="244" text-anchor="end" font-size="12" fill="#64748b">arrival order rules</text>' +
    edgeLabel(678, 338, 'the wasted sixteen', 'nulls become threads', '#7c3aed') +
    edgeLabel(328, 338, 'the memory wall', 'blocks, not bytes', '#d97706')

  const boundary =
    '<rect x="20" y="62" width="960" height="430" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="964" y="84" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">UNIT 5 — TREES</text>'

  const exit =
    arrow(500, 492, 500, 534, '#1e293b', 1.5) +
    '<text x="516" y="518" font-size="12" fill="#64748b">the doorstep — 5.2’s array address becomes the heap</text>' +
    '<rect x="300" y="540" width="400" height="68" rx="9" fill="#059669" stroke="#059669" stroke-width="1.6"/>' +
    '<text x="500" y="566" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">chapter 6 — heaps and priority queues</text>' +
    '<text x="500" y="586" text-anchor="middle" font-size="12" fill="#ffffff">the waitlist served in O(log n) — the heap’s address</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit 5 concept map: six stations inside a dashed boundary labelled unit 5 trees — 5.1 the tree idea with the zone tree of 12 nodes, 11 edges and height 2; 5.2 the binary census with the perfect fifteen 1 + 2 + 4 + 8 = 2⁴ − 1; 5.3 the BST with the two builds of heights 14 and 3 and Kiran’s search at 11 and 4 probes; 5.4 the AVL balance with the RR rotation promoting 43952 and every balance factor 0; 5.5 the threads with the null census 16 = 15 + 1; 5.6 the disk family with the reservation archive 100³ = 1,000,000 reached in 3 probes — joined by five named edges: the narrowing from 5.1 to 5.2, two named seats; the order law from 5.2 to 5.3, search as shape; the height problem from 5.3 to 5.4, arrival order rules; the wasted sixteen from 5.4 to 5.5, nulls become threads; and the memory wall from 5.5 to 5.6, blocks not bytes. An exit arrow leaves the boundary to chapter 6, heaps and priority queues, where the waitlist is served in O(log n)." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The unit’s concept map — six stations, five named edges</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One structure refining itself six times: the idea narrows, takes an order, takes a law, recovers its waste, and moves to disk.</text>' +
    boundary +
    edges +
    labels +
    stations +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST TABLE — the structure map with costs: nine rows, every     */
/* structure the book has priced so far. Columns: the structure (with  */
/* its home chapter or lesson), its search price, its insert or serve */
/* price, and the one-line law behind the prices. A coloured tab      */
/* marks the family: blue for the linear chapters, emerald for the    */
/* stack-and-queue family, violet for the tree seats of this unit,    */
/* amber for the disk family. The waitlist row is the debt chapter 6  */
/* collects at last.                                                  */
/* ------------------------------------------------------------------ */
function ds5RCostTableSvg(): string {
  const W = 1000
  const H = 656

  const rows: { name: string; tag: string; col: string; search: string; insert: string; law1: string; law2: string }[] = [
    { name: 'the array', tag: 'chapter 2’s coach', col: '#2563eb', search: 'O(log n) sorted — 4 probes at 15', insert: 'O(n) — the mid-coach ripple', law1: 'the computed address — contiguity', law2: 'is the gift and the price' },
    { name: 'the linked list', tag: 'chapter 3’s rake', col: '#2563eb', search: 'O(n) — walk the couplings', insert: 'O(1) at a known node — 2 writes', law1: 'the insert the array cannot', law2: 'afford; the walk it cannot dodge' },
    { name: 'the stack', tag: 'chapter 4 · one open end', col: '#059669', search: '— not a searching structure', insert: 'push · pop · peek — all O(1)', law1: 'one open end: the discipline', law2: 'is the speed' },
    { name: 'the queue ring', tag: 'chapter 4 · two doors', col: '#059669', search: '— not a searching structure', insert: 'enqueue · dequeue — O(1)', law1: 'two doors and a ring', law2: 'of reused cells' },
    { name: 'the priority waitlist', tag: 'lesson 4.2’s scan', col: '#059669', search: 'serve by the O(n) scan', insert: 'O(1) — insert cheap', law1: 'the debt chapter 6’s heap', law2: 'collects at last' },
    { name: 'the BST', tag: 'lesson 5.3’s desk', col: '#7c3aed', search: 'O(h) — 4 balanced · 11 spine', insert: 'O(h) — a failed search, 1 write', law1: 'the order law; the arrival order', law2: 'sets the height' },
    { name: 'the AVL', tag: 'lesson 5.4’s register', col: '#7c3aed', search: 'O(log n) — at most 5 hops at 15', insert: 'O(log n), plus O(1) repairs', law1: 'the balance band keeps', law2: 'the logarithm guaranteed' },
    { name: 'the threaded tree', tag: 'lesson 5.5’s threads', col: '#7c3aed', search: 'the inorder walk — O(n), no stack', insert: 'the BST’s, threads re-aimed', law1: 'the 16 nulls become threads —', law2: 'the successor in one hop' },
    { name: 'the B-family', tag: 'lesson 5.6’s archive', col: '#d97706', search: '3 node reads at 1,000,000', insert: 'one node read per level', law1: 'the fan-out flattens the tree —', law2: '100³ = 1,000,000 bookings' },
  ]

  let body = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 102 + i * 60
    const fill = i % 2 === 0 ? '#ffffff' : '#e2e8f0'
    body +=
      '<rect x="20" y="' + y + '" width="960" height="52" rx="8" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="20" y="' + y + '" width="7" height="52" rx="3" fill="' + r.col + '"/>' +
      '<text x="38" y="' + (y + 22) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="38" y="' + (y + 41) + '" font-size="12" fill="#64748b">' + r.tag + '</text>' +
      '<text x="274" y="' + (y + 31) + '" font-size="12" fill="#1e293b">' + r.search + '</text>' +
      '<text x="520" y="' + (y + 31) + '" font-size="12" fill="#1e293b">' + r.insert + '</text>' +
      '<text x="738" y="' + (y + 23) + '" font-size="12" font-weight="700" fill="#334155">' + r.law1 + '</text>' +
      '<text x="738" y="' + (y + 41) + '" font-size="12" fill="#334155">' + r.law2 + '</text>'
  }

  const headers =
    '<text x="38" y="88" font-size="12.5" font-weight="700" fill="#334155">STRUCTURE</text>' +
    '<text x="274" y="88" font-size="12.5" font-weight="700" fill="#334155">SEARCH</text>' +
    '<text x="520" y="88" font-size="12.5" font-weight="700" fill="#334155">INSERT · SERVE</text>' +
    '<text x="738" y="88" font-size="12.5" font-weight="700" fill="#334155">THE HONEST LAW</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table: nine structure rows priced on search, insert or serve, and the law behind each price. The array: search O of log n on the sorted roster, four probes at fifteen, insert O of n, the mid-coach ripple. The linked list: search O of n walking the couplings, insert O of 1 at a known node, two writes. The stack: push, pop and peek all O of 1. The queue ring: enqueue and dequeue O of 1. The priority waitlist of lesson 4.2: serve by the O of n scan, insert O of 1 — the debt chapter 6 collects. The BST: search O of h, four probes balanced and eleven on the spine, insert a failed search plus one write. The AVL: search O of log n, at most five hops at fifteen, insert O of log n plus O of 1 repairs. The threaded tree: the inorder walk O of n with no stack, the successor in one hop. The B-family: three node reads at a million bookings, the fan-out flattening the tree, 100 cubed equals 1,000,000." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table — every structure the book has priced so far</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Nine rows, one honest ledger: what each structure charges to find, to add, to serve — and the law behind the price.</text>' +
    headers +
    body +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TRAVERSAL DRILL PLATE (solution figure) — the zone tree drawn    */
/* with each node carrying its preorder visit rank (the number above   */
/* the name, HQ 1 through Hadshi 12), beside the rank ledger: every    */
/* node’s preorder, postorder and level-order ranks in three          */
/* coloured columns. The drill strip at the foot: cover a column,       */
/* recite the walk, then check.                                        */
/* ------------------------------------------------------------------ */
function ds5RTraversalDrillSvg(): string {
  const W = 1000
  const H = 560

  const twoLine = (cx: number, cy: number, w: number, rank: string, name: string, stroke: string, fill: string, rankInk: string, nameInk: string): string =>
    '<rect x="' + (cx - w / 2) + '" y="' + (cy - 20) + '" width="' + w + '" height="40" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + rankInk + '">' + rank + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + nameInk + '">' + name + '</text>'

  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.4"/>'

  const edges =
    link(330, 120, 170, 180) + link(330, 120, 330, 180) + link(330, 120, 490, 180) +
    link(170, 220, 60, 290) + link(170, 220, 136, 290) + link(170, 220, 212, 290) +
    link(330, 220, 288, 290) + link(330, 220, 364, 290) +
    link(490, 220, 440, 290) + link(490, 220, 516, 290) + link(490, 220, 592, 290)

  const nodes =
    twoLine(330, 100, 88, '1', 'HQ', '#2563eb', '#2563eb', '#ffffff', '#ffffff') +
    twoLine(170, 200, 96, '2', 'West', '#059669', '#059669', '#ffffff', '#ffffff') +
    twoLine(330, 200, 96, '6', 'East', '#059669', '#059669', '#ffffff', '#ffffff') +
    twoLine(490, 200, 96, '9', 'North', '#059669', '#059669', '#ffffff', '#ffffff') +
    twoLine(60, 310, 72, '3', 'Ambavane', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(136, 310, 72, '4', 'Bhorgiri', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(212, 310, 72, '5', 'Cheladi', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(288, 310, 72, '7', 'Dhamane', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(364, 310, 72, '8', 'Ekveera', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(440, 310, 72, '10', 'Fagane', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(516, 310, 76, '11', 'Ghodegoan', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(592, 310, 72, '12', 'Hadshi', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b')

  const ledger: { node: string; pre: string; post: string; lev: string }[] = [
    { node: 'HQ', pre: '1', post: '12', lev: '1' },
    { node: 'West', pre: '2', post: '4', lev: '2' },
    { node: 'Ambavane', pre: '3', post: '1', lev: '5' },
    { node: 'Bhorgiri', pre: '4', post: '2', lev: '6' },
    { node: 'Cheladi', pre: '5', post: '3', lev: '7' },
    { node: 'East', pre: '6', post: '7', lev: '3' },
    { node: 'Dhamane', pre: '7', post: '5', lev: '8' },
    { node: 'Ekveera', pre: '8', post: '6', lev: '9' },
    { node: 'North', pre: '9', post: '11', lev: '4' },
    { node: 'Fagane', pre: '10', post: '8', lev: '10' },
    { node: 'Ghodegoan', pre: '11', post: '9', lev: '11' },
    { node: 'Hadshi', pre: '12', post: '10', lev: '12' },
  ]
  let ledgerSvg =
    '<rect x="656" y="64" width="328" height="404" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="672" y="88" font-size="13" font-weight="700" fill="#1e293b">THE RANK LEDGER</text>' +
    '<text x="672" y="112" font-size="12" font-weight="700" fill="#334155">node</text>' +
    '<text x="792" y="112" font-size="12" font-weight="700" fill="#2563eb">pre</text>' +
    '<text x="856" y="112" font-size="12" font-weight="700" fill="#d97706">post</text>' +
    '<text x="924" y="112" font-size="12" font-weight="700" fill="#7c3aed">level</text>' +
    '<line x1="672" y1="120" x2="968" y2="120" stroke="#94a3b8" stroke-width="1"/>'
  for (let i = 0; i < ledger.length; i++) {
    const r = ledger[i]
    const y = 138 + i * 27
    ledgerSvg +=
      '<text x="672" y="' + y + '" font-size="12" font-weight="700" fill="#1e293b">' + r.node + '</text>' +
      '<text x="792" y="' + y + '" font-size="12" font-weight="700" fill="#2563eb">' + r.pre + '</text>' +
      '<text x="856" y="' + y + '" font-size="12" font-weight="700" fill="#d97706">' + r.post + '</text>' +
      '<text x="924" y="' + y + '" font-size="12" font-weight="700" fill="#7c3aed">' + r.lev + '</text>'
  }

  const strip =
    '<rect x="20" y="484" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="504" font-size="13" font-weight="700" fill="#1e293b">THE DRILL — cover a column, recite the walk, then check</text>' +
    '<text x="36" y="522" font-size="12" fill="#334155">preorder — the manifest read · postorder — the audit read · level order — the muster, rank by rank</text>' +
    '<text x="36" y="538" font-size="12" fill="#334155">every walk visits each of the 12 nodes exactly once — 12 visits, no repeats, no omissions</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The traversal drill plate: the zone tree with each node box carrying its preorder visit rank — HQ 1, West 2, Ambavane 3, Bhorgiri 4, Cheladi 5, East 6, Dhamane 7, Ekveera 8, North 9, Fagane 10, Ghodegoan 11, Hadshi 12 — beside a rank ledger listing every node’s preorder rank in blue, postorder rank in amber and level-order rank in violet, with a drill strip at the foot: cover a column, recite the walk, then check — every walk visits each of the twelve nodes exactly once." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The traversal drill — one tree, three rank columns</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Each box carries its preorder visit number; the ledger holds all three walks’ ranks — cover a column and recite.</text>' +
    '<text x="24" y="374" font-size="12" fill="#64748b">the visit numbers ARE the preorder census — the recursion read aloud, HQ 1 through Hadshi 12</text>' +
    edges +
    nodes +
    ledgerSvg +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE ROTATION DRILL PLATE (solution figure) — two fresh arrivals at  */
/* the AVL register. Panel (a): 46546, then 47187, then 47828 — the    */
/* right spine, the root reading BF −2, the two steps both RIGHT —    */
/* RR. Panel (b): 47828, then 46546, then 47187 — the zigzag, the     */
/* root reading BF +2, the steps LEFT then RIGHT — LR. Both roads     */
/* end at the shared after-tree: 47187 root, 46546 left, 47828       */
/* right — height 1, every BF 0, the inorder unchanged.               */
/* ------------------------------------------------------------------ */
function ds5RRotationDrillSvg(): string {
  const W = 1000
  const H = 644

  const circle = (cx: number, cy: number, key: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + key + '</text>'

  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.8"/>'

  const pill = (x: number, y: number, label: string, fill: string): string => {
    const w = 22 + label.length * 7
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="21" rx="10.5" fill="' + fill + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }
  const stepChip = (cx: number, cy: number, letter: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + letter + '</text>'

  const head = (x2: number, y2: number, dx: number, dy: number, col: string): string => {
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 10
    const by = y2 - uy * 10
    const w = 4
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * w).toFixed(1) + ',' + (by + ux * w).toFixed(1) + ' ' + (bx + uy * w).toFixed(1) + ',' + (by - ux * w).toFixed(1) + '" fill="' + col + '"/>'
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.5"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const panelA =
    '<text x="36" y="84" font-size="13" font-weight="700" fill="#1e293b">DRILL (a) — 46546, then 47187, then 47828</text>' +
    link(170, 150, 250, 248) + link(250, 248, 330, 346) +
    circle(170, 150, '46546', '#dc2626') +
    circle(250, 248, '47187', '#334155') +
    circle(330, 346, '47828', '#334155') +
    pill(40, 118, 'BF −2', '#dc2626') +
    stepChip(224, 192, 'R') + stepChip(304, 290, 'R') +
    '<text x="36" y="400" font-size="12" fill="#334155">the taller path turns RIGHT to 47187, then RIGHT to 47828 —</text>' +
    '<text x="36" y="418" font-size="12" font-weight="700" fill="#1e293b">the RR case: one left rotation at 46546</text>'

  const panelB =
    '<text x="516" y="84" font-size="13" font-weight="700" fill="#1e293b">DRILL (b) — 47828, then 46546, then 47187</text>' +
    link(750, 150, 640, 258) + link(640, 258, 742, 366) +
    circle(750, 150, '47828', '#dc2626') +
    circle(640, 258, '46546', '#334155') +
    circle(742, 366, '47187', '#334155') +
    pill(806, 118, 'BF +2', '#dc2626') +
    stepChip(684, 198, 'L') + stepChip(700, 306, 'R') +
    '<text x="516" y="400" font-size="12" fill="#334155">the taller path turns LEFT to 46546, then RIGHT to 47187 —</text>' +
    '<text x="516" y="418" font-size="12" font-weight="700" fill="#1e293b">the LR case: left at the child, then right at the node</text>'

  const arrows =
    arrow(250, 432, 426, 462, '#2563eb') +
    arrow(750, 432, 574, 462, '#7c3aed') +
    '<text x="36" y="466" font-size="12" font-weight="700" fill="#2563eb">one left rotation at 46546</text>' +
    '<text x="964" y="466" text-anchor="end" font-size="12" font-weight="700" fill="#7c3aed">left at 46546, then right at 47828</text>'

  const after =
    '<text x="500" y="448" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE SHARED AFTER-TREE</text>' +
    link(500, 496, 404, 576) + link(500, 496, 596, 576) +
    circle(500, 496, '47187', '#059669') +
    circle(404, 576, '46546', '#334155') +
    circle(596, 576, '47828', '#334155') +
    pill(552, 470, 'BF 0', '#059669') +
    pill(316, 588, 'BF 0', '#059669') +
    pill(676, 588, 'BF 0', '#059669') +
    '<text x="500" y="626" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">height 1 · every BF 0 · the inorder 46546 · 47187 · 47828 unchanged — two roads, one destination</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The rotation drill: panel (a) shows the bookings 46546, 47187 and 47828 arriving in that order to build a right spine, the root 46546 reading balance factor −2, the two steps both turning right — the RR case, repaired by one left rotation at 46546. Panel (b) shows 47828, 46546 and 47187 building a zigzag, the root 47828 reading balance factor +2, the steps turning left then right — the LR case, repaired by a left rotation at the child 46546 and then a right rotation at 47828. Both roads end at the shared after-tree: 47187 at the root with 46546 at its left and 47828 at its right, height 1, every balance factor 0, the inorder 46546 · 47187 · 47828 unchanged." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The rotation drill — two fresh arrivals, one destination</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Read the balance factor at the tipping node, spell the two steps down the taller side, name the repair — then check the shared after-tree.</text>' +
    panelA +
    panelB +
    arrows +
    after +
    '</svg>'
  )
}

export const blocks5Ra: Block[] = [
  { kind: 'heading', text: 'The whole unit, said out loud — six lessons and one review' },

  {
    kind: 'para',
    text: 'Unit 4’s review ended at a door with a sign. The sign read: everything shipped so far is a line. Chapter 2’s coach was a line of berths. Chapter 3’s rake was a line of coupled records. Chapter 4’s stack was a line with one door. Its queue was a line with two. The door promised one thing. The next unit would finally let a structure branch. Chapter 5 kept that promise in the biggest way this book knows. ‘Trees’ is the longest chapter of the nine. It holds six content lessons plus this completion review — seven seats in all. And every one of the six grows on the same branching root. The tree idea of lesson 5.1 was not a sixth structure beside the five before it. It was the shape the whole second half of the book stands on. And the five lessons that followed were one structure refining itself five times. Have you read the six in order? Then you already own everything this review says out loud. This review has a different job. It wants you to say it too — out loud, numbers first — until the witnesses answer before you even think. That is the whole game: say it until it says itself.',
  },

  {
    kind: 'para',
    text: 'The railway carried the whole unit. One short paragraph can name its four carriers. The zone tree of lesson 5.1 gave the hierarchy its names. HQ sits at the root. The zones West, East and North sit one rung down. The eight stations sit two rungs down. That is twelve nodes, eleven edges, height 2. The reservation desk of lesson 5.3 gave the searching its cargo. That is the fifteen-PNR roster, Abhay’s 41207 through the roster’s last number. Kiran’s 47187 is the booking every walk kept pricing. The AVL register of lesson 5.4 gave the balance problem its repair. One left rotation on the three-key witness. Three pointer writes. The height falling from 2 to 1. And the reservation archive behind the desk gave the unit’s last lesson its scale. A million bookings on disk. Any one of them reached in three probes. All of this lives on the book’s own railway — the Amba Valley line. No witness below is borrowed from any textbook. Every number in this review was first walked in the valley. You walked them once. Now you walk them again.',
  },

  {
    kind: 'para',
    text: 'Take the census before the recital. Why first? Because the census is this review’s table of contents: six seats, six flagship witnesses, six one-line laws. The witnesses are the unit’s engine receipts — every number was computed, not asserted, in the seat that owns it. And this review’s third section re-walks each receipt as a drill. Read the law column as a ladder. Climb it slowly, one rung at a time. Each rung stands on the rung below it. Drop one rung, and everything above it collapses. That is not decoration. It is the unit’s actual shape — which lesson needs which. And the concept map that follows draws it.',
  },

  {
    kind: 'table',
    caption: 'The unit census — six seats. Each seat brings its flagship witness and its one-line law. Every number comes back in this review’s witness section, re-walked.',
    head: ['Seat', 'The seat’s name', 'Its flagship witness', 'Its one-line law'],
    rows: [
      ['5.1', 'The Tree Idea and the Traversal Census', 'the zone tree — 12 nodes, 11 edges, height 2', 'one root, one parent per node, n − 1 edges — and three walks flatten the shape into a line'],
      ['5.2', 'Binary Trees and Their Properties', 'the perfect fifteen — 1 + 2 + 4 + 8 = 2⁴ − 1', 'level i holds at most 2ⁱ nodes, and n nodes force height ⌈log₂(n + 1)⌉ − 1'],
      ['5.3', 'BST: Search Organised as Structure', 'the two builds — heights 14 and 3, Kiran at 11 hops and 4', 'left subtree below the key, right subtree above — and the inorder walk prints the sorted roster'],
      ['5.4', 'The Balance Problem: AVL', 'the RR rotation — 43952 promoted, every BF 0', 'keep the balance factor inside −1, 0, +1 at every node; repair violations with O(1) rotations'],
      ['5.5', 'The Threaded Binary Tree, Named', 'the null census — 16 = 15 + 1', 'the n + 1 null links become threads, and the inorder walk runs with no stack and no recursion'],
      ['5.6', 'External Balance: B, B+ and B* Trees', 'the archive — 100³ = 1,000,000 bookings in 3 probes', 'each node holds t − 1 to 2t − 1 keys: the fan-out flattens the tree for the disk'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table once, column by column, the way an auditor would. The seat names are the chapter’s table of contents, word for word. The witnesses are concrete. You can point at every one of them. Not “a tree with n nodes” — twelve nodes and eleven edges. Not “a balanced build” — the same fifteen keys standing at heights 14 and 3. Not “a local repair” — one specific rotation promoting one specific key, 43952. And the law column is the unit’s spine in six sentences. The tree law. The level census. The order law. The balance band. The null census. The t-census. Six laws, one structure. That is the review’s first real claim, and the concept map’s whole point.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this chapter is the book’s biggest',
    text: 'The chapter count is not a scheduling accident. It is the subject’s shape. Trees carry this book’s search structures. The BST and the AVL are trees with laws poured in. The threaded tree is a tree with its waste recycled. And the B-family is a tree rebuilt for the disk. Chapter 6 grows the heap on the complete tree’s shoulders — on the same array address lesson 5.2 pinned. Chapter 8 finally lets the loops in. Why? Because a graph is exactly a tree plus permission to cycle. Even the shelf’s neighbours lean on this unit. The Algorithms book’s red-black trees and the Database Management Systems book’s B+ trees are this unit’s two named hand-offs. They are cross-referenced at their doors, never copied here. Six seats is what the branching idea honestly costs. That is a fair price for the book’s biggest idea.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, said out loud',
    steps: [
      'Take 5.1 first: the zone tree owns 1 root, 3 zones and 8 stations — 12 nodes in all. The tree law gives it exactly 12 − 1 = 11 edges. The height is 2, because the longest walk HQ → zone → station crosses two edges. And its three walks — preorder, postorder, level order — each visit all twelve nodes exactly once.',
      'So, 5.2 narrows the world to two named seats per node. Now the censuses turn into arithmetic. Level i holds at most 2ⁱ nodes — 1, 2, 4, 8. And the perfect tree of height 3 seats the fifteen-passenger roster exactly: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1.',
      'Now, 5.3 pours the order law in. Every left subtree sits below the key. Every right subtree sits above. And the same fifteen keys build twice. The sorted arrival grows a right spine of height 14, and Kiran 47187 is found at the eleventh probe. The median-first perfect tree stands at height 3, and the same search takes four probes.',
      'Check 5.4: the balance law keeps every node’s balance factor inside −1, 0, +1. The three-key witness 41207 → 43952 → 46546 tips the root to −2. One left rotation promotes 43952. Height 1, every BF 0, three pointer writes, no data moved. And the engine’s own AVL build holds the sorted fifteen at height 4.',
      'Now, 5.5 counts the waste. The fifteen-node tree owns 2 × 15 = 30 child links. It spends n − 1 = 14 of them on edges. That leaves 16 = 15 + 1 null links. The threads convert them into predecessor and successor hops. And the inorder walk runs with no stack and no recursion.',
      'Hence 5.6 moves to disk. Each B-tree node holds t − 1 to 2t − 1 keys over t to 2t children. And the archive’s 100-way fan-out makes the height arithmetic 100³ = 1,000,000. That is a million bookings, three node reads — against a binary tree’s twenty-ish.',
    ],
    answer: 'The six laws in one breath: n − 1 edges; at most 2ⁱ per level and ⌈log₂(n + 1)⌉ − 1 forced height; order as shape with O(h) verbs; the balance band with O(1) repairs; n + 1 nulls made into threads; the t-census with the fan-out flattening the tree — 100³ = 1,000,000 in 3 probes.',
  },

  { kind: 'heading', text: 'The concept map — six stations joined by five named edges' },

  {
    kind: 'para',
    text: 'An honest review map is not a decoration. It is a check of which lesson needs which. So fix the grammar before the drawing. A station is a lesson. It sits on the map for one reason: the station before it left a door open. An edge is that door. It is the exact, nameable reason the next lesson had to exist — the question the old shape could receive but could not answer. Six stations, five edges. That is a path, not a web. Why? Because the unit is one structure refining itself six times. Each refinement is forced by a specific failure of the shape before it. Learn the five edges by name, and you can rebuild the whole chapter’s story from an empty page. Try it now: name the five edges, then read on and check.',
  },

  {
    kind: 'para',
    text: 'Name the five edges now, before any drawing. Each name is one sentence of chapter history. The **narrowing** runs 5.1 → 5.2. Here the general tree’s many-children freedom is traded away. In return, every node gets at most two children, in two named seats, left and right — and the fourth walk, the inorder, which 5.1 had to refuse, becomes a thing you can define. The **order law** runs 5.2 → 5.3. Pour in one rule: “smaller keys left, larger keys right, recursively.” The binary shape becomes a searching machine — chapter 1’s binary search standing upright as a structure. The **height problem** runs 5.3 → 5.4. The order law promises order and nothing about shape. The arrival order rules the height — the spine of 14 against the perfect 3. So the tree needs a law that repairs its own balance, right there, at O(1) a repair. The **wasted sixteen** runs 5.4 → 5.5. Even balanced, the fifteen-node tree still pays for n + 1 = 16 null links that point at nothing. The threaded variant puts exactly that waste to work. The **memory wall** runs 5.5 → 5.6. A RAM pointer cannot ride a disk block. On disk, a block read is the unit of cost. So the tree must fan out wide to keep the node reads few. Say each edge name out loud once. The map is yours after that.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map: six stations inside the dashed unit boundary — 5.1 the tree idea (the zone tree, 12 nodes · 11 edges · height 2), 5.2 the binary census (the perfect fifteen, 1 + 2 + 4 + 8 = 2⁴ − 1), 5.3 the BST (the two builds, heights 14 and 3, Kiran 11 and 4), 5.4 the AVL balance (the RR rotation, 43952 promoted, every BF 0), 5.5 the threads (the null census 16 = 15 + 1), 5.6 the disk family (the archive, 100³ = 1,000,000 in 3 probes) — joined by the five named edges: the narrowing, the order law, the height problem, the wasted sixteen, the memory wall; one exit arrow leaves the boundary for chapter 6’s heaps, where the waitlist is finally served in O(log n).',
    svg: ds5RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The narrowing is visible in the witnesses. The zone tree’s HQ owns three children. That is lawful for a general tree — and impossible in the binary world. The perfect fifteen’s every node owns at most two, named left and right. The order law is visible in the two builds. The same fifteen keys are lawful at every node in both trees. And yet the sorted build’s spine stands at 14 while the median-first stands at 3. The law says nothing about which. The height problem is visible in the probe census. Kiran’s 47187 costs eleven hops on the spine and four on the balanced tree. Nothing in the BST contract preferred either. The wasted sixteen is visible in the link count: 30 links bought, 14 spent on edges, 16 aimed at nothing — until the threads aim them. And the memory wall is visible in the archive’s arithmetic. A binary tree of a million keys costs twenty node reads. The 100-way fan-out costs three. Why? A disk pays per block, not per byte. That is the whole map, read honestly: every number has a home.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the six seats as six structures',
    text: 'Here is the classic misreading of a chapter this size. You file the seats away as six unrelated structures — “general trees, binary trees, BSTs, AVLs, threaded trees, B-trees” — and then you reach for the right file by memory. The map refuses the filing cabinet. There is one structure here, the rooted branching tree. Six laws were added to it, one at a time. The BST is a binary tree plus the order law. The AVL is a BST plus the balance band. The threaded tree is any of these plus the thread convention on the nulls. The B-tree is the whole idea rebuilt around the block instead of the pointer. Drop a middle rung, and the later stations lose their meaning. An AVL question you cannot answer without the order law is a rotation you cannot check — because the inorder, not the shape, is what the rotation must preserve. One tree, six laws — hold that, and the chapter shrinks to size.',
  },

  {
    kind: 'table',
    caption: 'The five edges of the concept map. Each row shows the exact hand-off the edge carries, and the witness number that rides it.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the narrowing', '5.1 → 5.2', 'at most two children, in two named seats — left and right; the inorder walk becomes definable', 'level caps 1, 2, 4, 8'],
      ['the order law', '5.2 → 5.3', 'smaller keys left, larger keys right, recursively — the shape remembers every comparison’s discard', 'the two builds: heights 14 and 3'],
      ['the height problem', '5.3 → 5.4', 'the order law promises order and no shape; the arrival order decides, so the tree must enforce a balance law on itself', 'Kiran 11 hops against 4'],
      ['the wasted sixteen', '5.4 → 5.5', 'the balanced tree still pays for n + 1 null links — threads convert the waste into predecessor and successor hops', '16 = 15 + 1'],
      ['the memory wall', '5.5 → 5.6', 'a pointer cannot ride a disk block; the node fans out to keep the block reads few', '100³ = 1,000,000 at height 3'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the five hand-offs, in numbers',
    steps: [
      'Take the first station: the zone tree’s census stands at 12 nodes — 1 root, 3 zones, 8 stations. The tree law gives it 11 edges. And the two-rung walk HQ → zone → station gives it height 2.',
      'So, cross the narrowing: with two named seats per node, the level caps double storey by storey — 1, 2, 4, 8. And the fifteen-passenger roster seats exactly in the perfect tree of height 3: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1.',
      'Now, cross the order law: the same fifteen PNRs, poured into the binary shape, build twice. Arrive sorted, and they grow the spine of height 14. Arrive median-first, and they grow the perfect tree of height 3. Kiran’s search pays 11 probes on the first build and 4 on the second.',
      'Check the height problem’s answer: the AVL law repairs every tipping node at O(1). The witness 41207 → 43952 → 46546 falls from a BF of −2 to every BF 0 in three pointer writes. And the engine’s own build holds the sorted fifteen at height 4, with no search above h + 1 = 5 nodes.',
      'Now, cross the wasted sixteen: the fifteen-node tree owns 16 null links — 15 + 1, the census. The threads aim them at inorder predecessors and successors. So the sorted roster walks with no stack and no recursion.',
      'Hence the last crossing, the memory wall: the archive fans out 100 ways per node. Three levels of that fan-out reach 100³ = 1,000,000 bookings. That is 3 node reads against the binary tree’s twenty-ish — the unit’s last receipt.',
    ],
    answer: 'The ride in one line: 12 nodes and 11 edges → caps 1, 2, 4, 8 summing to 2⁴ − 1 → heights 14 against 3 with Kiran at 11 against 4 → the AVL’s height 4 at three writes a repair → the threaded 16 = 15 + 1 → 100³ = 1,000,000 in 3 probes.',
  },
]

/* Seat 5.R — “Unit 5 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 12-node zone tree’s three traversals (Illustration 3 + the census
   table + the ring’s algorithm re-hired); the perfect fifteen and the
   height laws (the band table, the two height laws’ callout); the two
   roster builds with Kiran’s 11-and-4 walks and the absent 46000
   (Illustration 4, the search ledger, the inorder law); the RR rotation
   read as a census with the three-build register’s ledger (Illustration
   5); the null census 16 = 15 + 1 (the derivation); the 3-probe archive
   with the t-census (Illustration 6, the two-homes insight). */

export const blocks5Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that only lists its numbers would be a table of contents wearing a hat. So this section re-runs the unit’s witnesses the way the seats first ran them. Node by node. Probe by probe. Census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand. Say out loud what you believe the numbers were. Then check. The one you get wrong is the seat to reopen tonight. The one you get right costs you thirty seconds. Every number below was first computed in a content seat of this chapter. Nothing new is derived here. Nothing is asserted that the seats did not walk. Ready? Cover the first one now.',
  },

  {
    kind: 'para',
    text: 'The witnesses are also the unit’s receipts — in the accountant’s sense. A receipt is proof: the laws were not merely stated. They were run against the railway’s own data. The zone tree proves the tree law on twelve named nodes. The perfect fifteen proves the level census at every cap at once. The two builds prove that the order law is silent on shape. And the AVL build proves that a law can speak where the order law would not. The null census proves the linked representation’s hidden inventory. The archive proves the fan-out’s arithmetic at a million-bookmark scale. Six receipts, one per station of the concept map. The review walks them in map order. A receipt cannot lie. That is why the register trusts numbers.',
  },

  {
    kind: 'para',
    text: '**Witness one — the zone tree and its three walks.** The unit’s founding witness is the Amba Valley control hierarchy. HQ sits at the root. The zones West, East and North sit at depth 1. The eight stations sit at depth 2: Ambavane, Bhorgiri and Cheladi under West; Dhamane and Ekveera under East; Fagane, Ghodegoan and Hadshi under North. Its census is three counts that agree: 12 nodes, 11 edges (one per non-root node, the tree law), height 2 (the two-rung walk HQ → zone → station). And because a report is a line, the seat’s second half was the traversal census. That is the three rules that flatten the shape honestly. Each rule visits every node exactly once. Re-run all three now, from the sibling order pinned in 5.1: West, East, North under HQ, and each zone’s stations in their listed order. Walk them slowly, and count out loud as you go.',
  },

  {
    kind: 'algorithm',
    title: 'The level-order walk — the ring, re-hired',
    lines: [
      { code: 'LEVEL-ORDER(T)', note: 'the muster’s machine, unchanged from lesson 5.1' },
      { code: '  Q ← an empty queue', note: 'chapter 4’s ring, back at work' },
      { code: '  ENQUEUE(Q, T.root)', note: 'the walk opens holding the root alone' },
      { code: '  while Q is not empty', note: 'every resident is served exactly once' },
      { code: '    x ← DEQUEUE(Q)', note: 'first in, first served — the breadth law' },
      { code: '    visit(x)', note: 'the census prints the node as it is served' },
      { code: '    for each child c of x, in sibling order', note: 'the order the tree pins' },
      { code: '      ENQUEUE(Q, c)', note: 'the next level gathers at the back' },
    ],
    note: 'The ring peaks at eight residents — all eight stations, reached the moment North is served — and then only drains, because leaves enqueue nothing; the serve column, read top to bottom, is the level-order census.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The three traversals, walked again',
    steps: [
      'Take the preorder first — visit the node, then each child’s subtree in sibling order. HQ prints. Then West’s family as one unbroken block: West, Ambavane, Bhorgiri, Cheladi. Then East’s: East, Dhamane, Ekveera. Then North’s: North, Fagane, Ghodegoan, Hadshi. The full census: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Twelve names, one line, no repeats.',
      'So, the postorder — each family closes before its head. Ambavane, Bhorgiri, Cheladi print, and only then West. Dhamane, Ekveera, then East. Fagane, Ghodegoan, Hadshi, then North. And HQ — whose family is the whole tree — prints last of all. The census closes at the root.',
      'Now, the level order — the ring at work. The ring opens holding HQ alone. Serving HQ enqueues West, East and North. Serving West enqueues its three stations behind North. Serving East and North enqueues the remaining five stations behind those. The ring’s peak: eight residents, all stations. And the leaves drain it serve by serve.',
      'Check the endpoints. The preorder opens at the root and closes at Hadshi, the last child of the last family. The postorder opens at Ambavane, the first child-order leaf, and closes at the root. The level order opens at the root — the ring’s first resident — and closes at Hadshi, the deepest level’s last node.',
      'Hence the shared census: every walk visits each of the 12 nodes exactly once. Twelve visits, no repeats, no omissions, O(n) apiece. And the choice between the three is never about correctness. It is about which question the printed line must answer: the manifest, the audit, or the muster.',
    ],
    answer: 'Preorder: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Postorder: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. Level order: HQ, West, East, North, then the eight stations in sibling order.',
  },

  {
    kind: 'table',
    caption: 'The three censuses of the zone tree, side by side. The same twelve names, in three honest orders — each walk opens and closes exactly where its rule forces.',
    head: ['The walk', 'The twelve names, in visit order', 'Opens at', 'Closes at', 'The question it answers'],
    rows: [
      ['preorder — visit, then each child in order', 'HQ · West · Ambavane · Bhorgiri · Cheladi · East · Dhamane · Ekveera · North · Fagane · Ghodegoan · Hadshi', 'the root HQ', 'Hadshi', '“who is this unit, and what does it own?” — the manifest'],
      ['postorder — each child first, then the node', 'Ambavane · Bhorgiri · Cheladi · West · Dhamane · Ekveera · East · Fagane · Ghodegoan · Hadshi · North · HQ', 'Ambavane — a leaf', 'the root HQ', '“what does each family amount to before we name its head?” — the audit'],
      ['level order — the ring, rank by rank', 'HQ · West · East · North · Ambavane · Bhorgiri · Cheladi · Dhamane · Ekveera · Fagane · Ghodegoan · Hadshi', 'the root HQ', 'Hadshi', '“who stands at each rank?” — the muster'],
    ],
  },

  {
    kind: 'para',
    text: 'One law from this witness deserves its own sentence, because the examination register loves it: subtrees are blocks. In the preorder, a zone’s name is followed at once by its family and nothing else. In the postorder, a zone’s name closes its family. The block law lets you run a census backwards. Find a name, and the block around it is that node’s entire subtree, unbroken. It is also the first tool for rebuilding a tree from two of its walks. Drill it on the North subtree tonight. Preorder: North, Fagane, Ghodegoan, Hadshi. Postorder: Fagane, Ghodegoan, Hadshi, North. The four names, one block, closed by their head at the census’s tail. Say it as a rule: find the name, own the block.',
  },

  {
    kind: 'para',
    text: '**Witness two — the perfect fifteen and the height laws.** The binary seat’s witness was a seating. The fifteen-passenger roster, P1 through P15, sits in the perfect binary tree of height 3. P1 sits alone on level 0. P2 and P3 sit on level 1. P4 through P7 sit on level 2. The eight leaves P8 through P15 fill every seat of level 3. The census behind the seating is the level law: level i holds at most 2ⁱ nodes — 1, 2, 4, 8 — because every node owns at most two named seats. Sum the caps, and the perfect tree’s size falls out as a geometric identity the seat proved twice. Each full level doubles the running total and adds one. The total always stays one short of the next power of two. One cap per storey — that is the whole seating chart.',
  },

  {
    kind: 'equation',
    latex: '1 + 2 + 4 + 8 = 2^4 - 1 = 15',
    note: 'The perfect tree of height 3: every level cap achieved at once. The identity holds at every height — a perfect tree of height h holds 2ʰ⁺¹ − 1 nodes — and one short of 16 is exactly the roster’s fifteen.',
  },

  {
    kind: 'formula',
    name: 'The height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes cannot stand any shallower: just turn the level caps around. For the roster’s fifteen, ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. For the eight stations alone, ⌈log₂ 9⌉ − 1 = 3 — the same minimum. Why? Seven berths fit in levels 0 through 2, and the eighth has nowhere lawful to sit but level 3.',
  },

  {
    kind: 'table',
    caption: 'The height law’s band around the roster. Each row gives a node count, its forced minimum height, and the shape that achieves it — or defies it.',
    head: ['Nodes n', 'The law ⌈log₂(n + 1)⌉ − 1', 'Minimum height', 'The witness'],
    rows: [
      ['7', '⌈log₂ 8⌉ − 1 = 3 − 1 = 2', '2', 'the perfect tree 1 + 2 + 4 achieves it exactly'],
      ['8', '⌈log₂ 9⌉ − 1 = 4 − 1 = 3', '3', 'the eighth node opens level 3 — as the eight stations do'],
      ['14', '⌈log₂ 15⌉ − 1 = 4 − 1 = 3', '3', 'the band witness: 7 < 14 ≤ 15 = 7 + 8'],
      ['15', '⌈log₂ 16⌉ − 1 = 4 − 1 = 3', '3', 'the perfect fifteen achieve it — the median-first build’s tree'],
      ['15, badly', '— the law is a floor, not a ceiling', '14', 'the sorted build’s spine: n − 1 = 14, lawful at every node'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The two height laws — the floor and the AVL’s ceiling',
    text: 'The binary height law is a floor. n nodes force height at least ⌈log₂(n + 1)⌉ − 1. And nothing in the binary tree’s definition stops the height from running all the way to n − 1. The skew witness — a chain of fifteen nodes standing fourteen levels tall — is a perfectly legal binary tree. The AVL law installs the ceiling. Keep the balance factor — height(left) − height(right) — inside −1, 0, +1 at every node, and the height can never cross about 1.44 · log₂(n + 2). For the fifteen, that bound reads 1.44 · log₂ 16 ≈ 5.75. The engine’s own AVL build of the sorted fifteen delivered height 4. That is one level above the perfect minimum 3, and two under the bound. The whole balance story in one line: the floor is arithmetic, the ceiling is law. Floors come free. Ceilings are built.',
  },

  {
    kind: 'para',
    text: '**Witness three — the two builds, and the walks that price them.** The searching seat’s witness was a tale of two builds. Its law was one sentence: at every node, every key in the left subtree is smaller than the node’s key, and every key in the right subtree is larger — recursively, all the way down. Poured into the fifteen-PNR roster, that order law is silent about exactly one thing: shape. Insert the roster sorted — the way manifests print — and every arriving key is the largest so far. Every verdict says too small. Every graft lands at the tail. That is the right spine: fifteen nodes, height n − 1 = 14 — a linked list wearing a tree’s clothes. Insert the same keys median-first — 45264, then 42640, then 47828, then the middles of the quarters — and the build lands exactly on the height law’s floor: the perfect tree, height 3. Same keys, two shapes — that is the whole lesson in four words.',
  },

  {
    kind: 'para',
    text: 'The walks price the difference. The desk’s favourite booking is Kiran’s 47187. Down the spine, the search reads the roster in rank order — a linear scan standing upright. On the median-first tree, the search halves. Fifteen candidates, then the right subtree’s seven, then three, then one. The found booking arrives at the fourth probe. And the walks cost the same when they fail. The absent PNR 46000 shares Kiran’s first three hops. It parts left at 46546, where Kiran turns right. It ends at Indrayani’s 45905, with her null right link saying not found. Four probes — and the gap verdict for free: 46000 belongs between 45905 and 46546, exactly where an insert would graft. Count the probes yourself if you doubt it.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Kiran’s walk on both trees — and the gap',
    steps: [
      'Take the spine first: the search for Kiran 47187 begins at the root 41207 — too small, right — and walks the roster in rank order. Probe 2 lands at 41538, probe 3 at the roster’s third number, probe 4 at 42640, probe 5 at the fifth, probe 6 at 43952, probe 7 at the seventh, probe 8 at Harsh’s 45264, probe 9 at Indrayani’s 45905, probe 10 at 46546. Every verdict: too small. Every step: right.',
      'So, probe 11 lands on 47187 itself: found. Eleven probes. The roster’s first eleven keys, read in order. Nothing was ever discarded, because the spine offers only one side to discard from.',
      'Now, the median-first tree. Probe 1 at the root 45264: 47187 is larger — too small, go right — and the left subtree’s seven bookings are discarded. Probe 2 at 47828: too large, left. Probe 3 at 46546: too small, right. Probe 4 at 47187: found. The candidate count falls 15 → 7 → 3 → 1 — exactly the halving of chapter 1’s binary search.',
      'Check the absent walk of 46000 on the same tree. Probes 1, 2 and 3 are identical — 45264, 47828, 46546. But 46000 is smaller than 46546, so the walk turns left to 45905. Probe 4 finds 46000 larger than her: the right link is null. The verdict is not found, in the gap between 45905 and 46546.',
      'Hence the ledger: found at 4, refused at 4. The search pays for the levels it descends, not for its success. And on the spine, both walks would merely read the roster: found at the eleventh probe, and the same absent booking refused at the tenth, at 46546’s null left link.',
    ],
    answer: 'Kiran 47187: found at probe 11 on the spine (reading ranks 1 through 11), at probe 4 on the balanced tree (45264 → 47828 → 46546 → 47187). The absent 46000: refused at probe 4 at 45905’s null right link on the balanced tree, and at probe 10 at 46546’s null left link on the spine.',
  },

  {
    kind: 'table',
    caption: 'The search ledger — the same fifteen keys in three builds, and what fixes each price. The AVL row is the seat 5.4 engine, run on the same sorted arrival.',
    head: ['The tree', 'Height', 'Kiran 47187', 'The absent 46000', 'What fixes the price'],
    rows: [
      ['the degenerate spine — the sorted build', '14', 'found at probe 11', 'refused at probe 10 — 46546’s null left link', 'nothing: the arrival order rules'],
      ['the median-first tree — the rebuild', '3', 'found at probe 4', 'refused at probe 4 — 45905’s null right link', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — the law at every graft', '4', 'at most h + 1 = 5 nodes visited', 'the same law bounds the refusal', 'the structural law — every graft, every time'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The inorder law — the unit’s most-loved theorem',
    text: 'A binary tree is a BST if and only if its inorder walk lists the keys in ascending order. The forward direction is the order law unrolled. Everything printed before a node comes from its left subtree, and is smaller. Everything after comes from the right, and is larger. The reverse is the examiner’s working test. Walk the tree inorder, and the first descent in the printed sequence convicts the tree of breaking the order law somewhere. That is one O(n) traversal — complete, where edge-by-edge checking is not. Both builds of the witness obey it identically. The spine’s inorder walks straight down the chain — every left link in a spine is null. The balanced tree’s inorder threads its shape. And both print the same sorted fifteen. One walk, one read, and the tree confesses.',
  },

  {
    kind: 'para',
    text: '**Witness four — the rotation, read as a census.** The balance seat’s witness was three bookings and one turn. The PNRs 41207, then 43952, then 46546 arrive in sorted order — the spine’s poison in a three-key dose. Walk the build graft by graft. 41207 roots the register. 43952 grafts at its right link. 46546 grafts at 43952’s right link. Now read the balance factors bottom-up, and the law’s refusal appears at the top. BF(46546) = 0. BF(43952) = −1. And BF(41207) = (−1) − 1 = −2 — two levels of difference, the AVL violation, at the root, the tipping node. The two steps down the taller side spell RIGHT, then RIGHT: the RR case. The repair is one left rotation at 41207. Watch it happen twice more in the drills.',
  },

  {
    kind: 'para',
    text: 'Why is the rotation safe? Because it is a re-shape, never a re-sort. 43952 rises to the root. 41207 drops to its left. 46546 stays on the right. And the inorder walk prints 41207 · 43952 · 46546 before and after — the sorted sequence the order law demands. The census of writes is the repair’s whole cost. The head link is re-aimed from 41207 to 43952 — one head change. 43952’s left link, null before, is now aimed at 41207 — one re-direction. 41207’s right link is released to the null — the second re-direction. Three pointer writes. No data moved. Height 2 fallen to 1. Every balance factor 0. The AVL law is restored, at O(1), whatever the register holds. Nothing else was touched. That is what O(1) means here.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The rotation census — and the AVL’s own build',
    steps: [
      'Take the before-state: the three-key right spine, height 2, the root’s badge reading BF −2 in warning red. The taller path turns right, then right — the RR case, named from the two steps alone.',
      'So, fire the repair: one left rotation at 41207. 43952 rises. 41207 drops to the left. 46546 keeps the right. Now re-read the census: height 1, every node’s balance factor 0, the inorder unchanged at 41207 · 43952 · 46546.',
      'Now, count the cost as the register counts it: one head change, two link re-directions — three pointer writes, zero data moves. The linked list’s two-write craft, promoted one level up to heal a tree.',
      'Check the engine’s own run: the same fifteen PNRs, inserted in sorted order into the AVL build, keep the height at 4. Every tipping node is repaired the moment it tips. The spine of 14 never forms. And no search can visit more than h + 1 = 5 nodes — against Kiran’s eleven hops down the naive spine.',
      'Hence the ledger of three builds on one roster of keys: 14 against 3 against 4, with 11 against 4 against at-most-5. Only the AVL column is a promise about the sixteenth booking. And that is the column a register actually needs.',
    ],
    answer: 'The RR witness: BF −2 at the root, one left rotation at 41207 promoting 43952, three pointer writes, height 1, every BF 0. The AVL build of the sorted fifteen: height 4, under the bound 1.44 · log₂ 16 ≈ 5.75, one level above the perfect minimum 3.',
  },

  {
    kind: 'table',
    caption: 'The register’s ledger — three builds of the same fifteen keys, and what fixes each height. This table is the unit’s balance story in four columns.',
    head: ['The build', 'Height', 'Kiran 47187’s search', 'What fixes the height'],
    rows: [
      ['the sorted naive build — 5.3’s spine', '14', '11 hops', 'nothing — the arrival order rules the shape'],
      ['the median-first build — 5.3’s rebuild', '3', '4 hops', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — 5.4’s engine run', '4', 'at most 5 hops — h + 1 at height 4', 'the structural law — every graft, every time, O(1) repairs'],
    ],
  },

  {
    kind: 'para',
    text: '**Witness five — the null census, and the threads that inherit it.** The threaded seat’s witness was an inventory of waste. A binary tree node owns two child links. On the roster’s fifteen nodes, that is 2 × 15 = 30 links bought. But the tree law spends only n − 1 = 14 of them on edges. The remaining 30 − 14 = 16 point at nothing. That is the null census: n + 1 null links, one more than the node count. Lesson 5.5’s move was to refuse the waste. In the threaded variant, the null right links become threads aimed at inorder successors, and the null lefts at predecessors. And the inorder walk — the walk the BST seat proved is the sorted roster — runs with no stack and no recursion. It follows child links down, and threads across. Sixteen links aimed at nothing on a fifteen-node tree — count them twice.',
  },

  {
    kind: 'derivation',
    title: 'The null census — why a fifteen-node tree owns exactly 16 null links',
    statement: 'The threaded variant of lesson 5.5 is built on an exact count of the waste a binary tree carries. Derive that count for the roster’s fifteen nodes.',
    steps: [
      { label: 'Count the links', explanation: 'Each of the n = 15 nodes owns two child links — a left and a right. So the whole tree pays for 2 × 15 = 30 links, whatever the shape.' },
      { label: 'Count the edges', formula: 'n - 1 = 15 - 1 = 14', explanation: 'The tree law of lesson 5.1 prices any tree at exactly n − 1 edges. Every edge is one link doing parent-child work — the same count the zone tree witnessed at 12 − 1 = 11.' },
      { label: 'Subtract', formula: '2n - (n - 1) = n + 1 = 16', explanation: 'The links that point at nothing number 30 − 14 = 16. That is the null census, n + 1 — one more than the node count, whatever the shape.' },
      { label: 'Check the small cases', explanation: 'A single node owns 2 links and 0 edges, hence 2 nulls = 1 + 1. A two-node tree owns 4 links and 1 edge, hence 3 nulls = 2 + 1. The law holds at every size, and the perfect fifteen waste exactly 16.' },
    ],
    result: 'A binary tree with n nodes owns exactly n + 1 null links — 16 = 15 + 1 on the roster — the inventory the threads inherit and convert into predecessor and successor hops.',
  },

  {
    kind: 'para',
    text: 'Say exactly what the conversion buys, because the register asks it in one line. The inorder walk of a plain tree needs recursion — a call stack of frames, one per open ancestor. Or it needs an explicit stack of paused nodes. The threaded tree needs neither. Why? Every null the walk would fall into is now a thread aimed at the next name in the sorted sequence. Walk down child links until a leaf. Take the thread up to the successor. Repeat. The sorted roster prints with no stack at all, and the successor of any node is one hop away. The waste was 16 links. The gift is the walk they were wasted on. Hold that sentence: it is a favourite exam line.',
  },

  {
    kind: 'para',
    text: '**Witness six — the archive, and the t-census.** The disk seat’s witness was the reservation archive: 1,000,000 bookings, and the desk’s question — how many node reads does one search pay? The unit of cost changed. On disk you pay per block read, not per pointer followed. A binary tree of a million keys stands about twenty levels tall — 2²⁰ = 1,048,576 is the first power of two past a million — so the binary archive pays twenty-ish reads per search. The B-family’s answer is the fan-out. Widen the node until a block holds many keys and many children, and the height collapses. The archive’s nodes are 100-way — up to 100 children each. Three levels of that fan-out reach 100 × 100 × 100 = 1,000,000 bookings exactly. The height-3 archive: three probes per search. Three reads, any booking — that is the archive’s whole boast.',
  },

  {
    kind: 'formula',
    name: 'The t-census of a B-tree node',
    latex: 't - 1 \\le \\text{keys} \\le 2t - 1, \\quad t \\le \\text{children} \\le 2t',
    note: 'Every node holds between t − 1 and 2t − 1 keys, over between t and 2t children. At t = 2 the census reads 1 to 3 keys over 2 to 4 children — the 2-3-4 tree. The archive’s 100-way fan-out reads t = 50: 49 to 99 keys over 50 to 100 children.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The archive’s three probes',
    steps: [
      'Take the opening read: the search begins at the root — one disk block, one read. The root’s keys steer the walk to exactly one of up to 100 children. Ninety-nine ways down are discarded at a stroke. The verdict does for the fan-out what it did for the BST’s two ways.',
      'So, the second read: the chosen child steers again — one read, one child chosen, ninety-nine ways discarded. The walk is now one level from the bookings.',
      'Now, the third read: the chosen node holds the bookings, and the census the fan-out bought stands revealed. Three levels of 100-way branching cover 100 × 100 × 100 = 1,000,000 of them — exactly the archive’s size.',
      'Check the minimum: two levels cover only 100 × 100 = 10,000 — short of a million by two orders. So height 3 is forced, exactly as the binary height law forced level 3 to open for the fifteenth booking. It is the same law, read in base 100.',
      'Hence the price: three node reads, one per level, against the binary tree’s twenty-ish. The fan-out is the only difference between the two archives. And the t-census is what keeps every node fat enough for the arithmetic to hold.',
    ],
    answer: 'Height 3 is exact — 100² = 10,000 falls short, 100³ = 1,000,000 does not — and the search reads one node per level: 3 probes, against the binary tree’s ≈ 20 reads (2²⁰ = 1,048,576 first passes a million).',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The height law’s two homes — RAM and disk',
    text: 'Stand back, and the unit’s two height laws are one law wearing two bases. In RAM, the binary fan-out is 2, and fifteen keys need ⌈log₂ 16⌉ − 1 = 3 levels. On disk, the block pays per read, so the fan-out is widened to 100, and a million bookings need ⌈log₁₀₀ 1,000,000⌉ = 3 levels. The same logarithm, a different base — and the same engineering move underneath both. Buy balance once, in the medium’s own currency. The AVL buys it in pointer writes. The B-tree buys it in node width. That is the unit’s final lesson, and the door to the Database Management Systems book. There the disk family is grown in full — B+, B*, and their kin — on exactly this arithmetic. Same law, two homes — that is the unit’s last surprise.',
  },
]

/* Seat 5.R — “Unit 5 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the register’s four trace families; the cost table
   figure ds5RCostTableSvg(); the week plan), THE CH.6 DOORSTEP (heaps
   and priority queues — 4.2’s O(n) waitlist scan improved to O(log n);
   the complete tree’s array representation as the heap’s address;
   Illustration 7), the quiz (pinned key [4, 4, 1, 0, 3]) and the
   exercise census (13 questions across L1/L2/L3 spanning all six seats,
   at least two drills per seat, every solution a worked chain of 4+
   connective-led steps) — the solution builders ds5RTraversalDrillSvg()
   and ds5RRotationDrillSvg() are defined in part A and called here. */

export const blocks5Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register’s four families of questions, and the cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history. It examines it as craft. And the craft arrives in four families of trace questions. Every one of them is answered by a witness this review has already re-run. That is the whole point of re-running them. The register’s questions are the witnesses with the names changed. Learn the family. Recognise the question. Reach for the matching drill. The four families, with the drill that owns each, are the census below. Treat it as your menu of drills.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Traversal traces — given a drawn tree, produce or identify a walk: the zone tree’s three pinned censuses, the block law for reading a census backwards into its subtree, and the endpoints law — which walks must open at the root, and which must close there.',
      'BST walks — probe-by-probe verdict ledgers on the two builds: found walks like Kiran’s 11-and-4, absent walks ending at a named null link like 46000’s, and the inorder test that convicts or clears a drawn tree in one O(n) pass.',
      'Rotation identification — find the tipping node, read the balance factor with the sign convention (left minus right), spell the two steps down the taller side into LL, RR, LR or RL, name the repair, and trace the after-state with every balance factor.',
      'B-tree arithmetic — the t-census band, the height forced by the fan-out, and the node-read count: 100³ = 1,000,000 at height 3, against 2²⁰ = 1,048,576 for the binary tree of the same million bookings.',
    ],
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the unit’s one-page ledger of prices. Every structure this book has shipped so far is in it. The linear chapters’ three. The stack-and-queue family. The unit’s four tree seats. Each is priced on its search, its insert or serve, and named with the law behind the price. Read it the way an engineer reads a catalogue — not as a ranking, but as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform. And the waitlist row is printed in this table for exactly one reason: its serve price is the debt chapter 6 was waiting to collect. Read the columns as questions, and the table reads itself.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced so far: the array (O(log n) sorted search, O(n) insert, the ripple), the linked list (O(n) search, the two-write insert), the stack and the queue ring (all O(1) at their doors), the priority waitlist of 4.2 (O(1) insert, the O(n) serve scan), the BST (O(h) — 4 balanced, 11 on the spine), the AVL (O(log n) guaranteed, at most 5 hops at fifteen), the threaded tree (the inorder walk O(n) with no stack, the successor in one hop), and the B-family (3 node reads at 1,000,000 — the fan-out flattening the tree, 100³ = 1,000,000).',
    svg: ds5RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row. Each row is a chapter’s honest confession. The array confesses that computed addresses and the mid-coach ripple are one contract, not two gifts. The linked list confesses the mirror: cheap writes, expensive walks. The stack and the ring confess nothing. Their disciplines are their speeds, and O(1) at one end or two is the whole story. The waitlist confesses the unit’s outstanding debt: insert O(1), serve O(n) — cheap to join, expensive to judge. And the four tree rows confess together that the unit was never about trees for their own sake. Each row is a search price. The price falls from O(h) to a guaranteed O(log n), to a no-stack O(n) walk, to 3 reads at a million — exactly as the laws were added one at a time. Every price on the page has a reason.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides. Nothing in this unit decays at the same rate. So the re-practice plan should not treat it as one subject. The census-shaped laws — the tree law, the level caps, the height law, the t-census — are single-glance sentences with receipts. They keep themselves. The two skills that decay fastest are the procedures: tracing a traversal and identifying a rotation. Both must run under pressure, with no intermediate receipt, until the last line lands. Schedule the procedures, not the laws. Your calendar is a structure too.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the three traversals of Illustration 3 from memory — cover the drill plate’s columns and recite before you check a single rank.',
      'In three days, cold: work the exercise census below as a self-test — write every verdict down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh traversal trace on the zone tree, and a fresh rotation identification on three arriving keys — the register loves exactly these two, and they are the ones Friday takes first.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Two of the four families dominate the tree questions the register asks. Both are procedures. The traversal trace appears as “give the postorder of this tree” — or, harder, “which of these sequences can be a preorder.” It is answered by the endpoints law and the block law together. The rotation identification appears as “the keys arrive in this order; give the tree after the repair.” It is answered by the tipping node, the two steps, and the after-state census with every balance factor. The B-tree arithmetic appears as a number: the maximum keys a tree of given height and t holds, or the minimum height for a given count. That is pure t-census and fan-out work. Practise what decays. The laws will keep themselves. Name the family, and the drill picks itself.',
  },

  { kind: 'heading', text: 'The doorstep to chapter 6 — the heap’s home address' },

  {
    kind: 'para',
    text: 'Stand on the doorstep, and look back at the debt one last time. Lesson 4.2 shipped the priority queue as the queue family’s honest confession. It is a waitlist that inserts in O(1). But it serves the most urgent passenger only by scanning all n names. Insert cheap. Judge expensive. Nothing in chapters 2 through 4 could collect that debt. Why? Nothing shipped so far keeps its extreme at a fixed address. The heap — chapter 6’s first structure — collects it. And the unit you have just reviewed already owns its entire address system. That is why this section is a doorstep, not a cliff. A doorstep is still your own floor.',
  },

  {
    kind: 'para',
    text: 'The heap’s shape is lesson 5.2’s complete tree. Every level is filled except possibly the last. The last fills strictly left to right — gap-free packing that seats into array cells 1 through n, with no holes. The heap’s law is one sentence added inside each node: a parent’s payload outranks its children’s. Together they put the most urgent passenger permanently in cell 1 — the root. So serving the waitlist is no longer a search at all. Read cell 1, and the answer is standing there. What remains after a serve is the repair. Move the last leaf to the root, and sift it down along at most the height’s edges. On the fifteen-name waitlist that height is 3 — the perfect tree’s own height. That is O(log n), against the scan of all fifteen. And the address arithmetic is the doorstep’s gift. Node i’s parent sits at ⌊i/2⌋. Its children sit at 2i and 2i + 1. No pointers, no links — kinship as multiplication and halving. Multiply to go down, halve to climb up.',
  },

  {
    kind: 'formula',
    name: 'The heap’s address — the complete tree’s array arithmetic',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Lesson 5.2’s array representation, re-hired entire. Node 4’s children sit at cells 8 and 9; node 9’s parent at cell 4. The sift that restores the heap law walks these addresses, one level per step — O(log n) on a complete tree of n nodes.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. The waitlist’s new shape',
    steps: [
      'Take the fifteen-name waitlist stored as the complete tree. The names seat level by level, left to right, into cells 1 through 15. The census is the perfect tree itself: 1 + 2 + 4 + 8 = 15, height 3.',
      'So, walk the address laws on it. Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9. Node 9’s parent sits at ⌊9/2⌋ = 4. And the arithmetic checks itself: 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
      'Now, walk to the right edge. Node 7’s children sit at cells 14 and 15 — both present, since n = 15. But node 8’s would sit at 16 and 17, beyond the count. Those are the leaves of the bottom storey, identified by arithmetic alone. No drawing consulted.',
      'Check the serve. The root — cell 1, the most urgent name — leaves. The last leaf, cell 15, moves to the root and sifts down. It compares at most one parent against its children per level — at most the height, three edges, of comparisons. Lesson 4.2’s list scanned all fifteen names every serve.',
      'Hence the debt collected: O(log n) serves, on the same array chapter 2 taught, with the tree that chapter 5 spent six lessons sharpening. The doorstep is not a new world. It is this one, re-addressed.',
    ],
    answer: 'The fifteen-name waitlist is the perfect tree of height 3 in cells 1 through 15: node 4 → children 8 and 9; node 9 → parent 4; node 7 → children 14 and 15; node 8 → none (16 and 17 lie beyond n). The serve reads cell 1 and sifts down at most 3 edges — O(log n) against 4.2’s O(n) scan.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete. One branching idea, refined six times — narrowed, ordered, balanced, threaded, and finally re-built for the disk. Every refinement was witnessed on the railway’s own numbers. Every one is priced on the cost table you can now draw from memory. Chapter 6 grows the heap and the priority queue on the address you have just walked, and hands heapsort onward to the Algorithms book. Chapter 7 refuses trees outright for the direct-address idea. Chapter 8 lets the loops in at last. The review’s own last act is below. Five questions to check yourself against. Thirteen drills — the census — to take cold. The valley’s trees are yours. Go prove it. Say the numbers once more tonight, and let them sleep.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The night supervisor wants the valley mustered rank by rank. First every node of depth 0, then every node of depth 1, then the whole of depth 2. And she wants it from the machine that runs on chapter 4’s ring. Which census does the desk print, and what is the law that produces it?',
        options: [
          'HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the walk that finishes each family block before the next one begins, opening at the root and closing at the last leaf',
          'Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ — the roll-up that closes each family before naming its head, opening at a leaf and closing at the root',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — because the recursion visits the root first, then runs through each child’s subtree in sibling order',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — because every zone’s subtree is walked as one unbroken block before the next zone’s begins',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the ring serves the zones before any station, because the zones entered the ring first: first in, first served is the breadth law itself',
        ],
        answer: 4,
        explain:
          'The muster is the level-order census, and its machine is the queue. Serve the node at the front. Enqueue its children at the back, in sibling order. The prints happen as the serves happen. HQ is served first. The zones enter the ring before any station can. FIFO is the breadth law made structural. So the sequence is HQ, then West, East, North, then the eight stations in sibling order — option 4. Option 0 prints the preorder, the manifest read. It does open at the root. But it commits to West’s whole family before East is ever seen — Ambavane prints before East, which no rank-by-rank muster allows. Option 1 prints the postorder, the audit read. It opens at a leaf — children before parents — and closes at the root, the opposite of a muster’s shape. Options 2 and 3 print the right twelve names for the wrong reason. That is the classic half-mark trap. Option 2 credits the depth-first recursion, which cannot produce a level-by-level census, because it finishes each subtree as a block before the next begins. Option 3 cites the block law, which is precisely the preorder’s family-block property — the reason the preorder dives family-first, not the reason a census reads rank by rank. Only the ring’s law explains why no station overtakes a zone: the zones queued first, so they are served first. The machine and the law are the same story.',
      },
      {
        q: 'Kiran’s booking, PNR 47187, was priced on both of lesson 5.3’s builds of the same fifteen keys. What does her search cost on each build? And what fixes the price?',
        options: [
          '4 probes on both builds — the order law halves the world at every verdict, whatever the shape',
          '11 hops on both builds — a BST search always reads the roster in rank order',
          '4 hops on the spine and 11 on the balanced tree — the perfect tree’s depth wastes the probes the spine saves',
          '11 hops on the spine and 4 probes on the balanced tree — but the price is really fixed by the key count: fifteen keys cost fifteen-ish probes, and the balanced build only gets lucky',
          '11 hops down the spine of height 14, and 4 probes on the median-first tree of height 3 — the height, and never the key count, fixes the price: a search walks one edge per verdict, so it pays exactly the levels it descends',
        ],
        answer: 4,
        explain:
          'Walk both trees. Down the spine, the search reads the roster in rank order. It visits 41207, 41538 and onward. Every verdict: too small. Every step: right. It finds 47187, the roster’s eleventh key, at the eleventh probe. On the median-first tree, the walk is 45264 → 47828 → 46546 → 47187 — found at the fourth probe. The price-setter is the height. A search walks one edge per verdict, so it pays the levels it descends: 14 versus 3 — option 4. Option 0 awards the halving to the law instead of the shape. The order law permits discarding, but on the spine every verdict discards only a null left side. The candidate set never shrinks. Option 1 inverts the witness. Only the degenerate spine reads the roster in rank order. The balanced tree’s first probe discards seven bookings at a stroke. Option 2 swaps the two prices — and with them the whole moral. The height-14 spine is the expensive build, and the perfect tree the cheap one. Option 3 has both numbers but the wrong law. Fifteen keys do not cost fifteen-ish probes. The same fifteen cost 11 on one tree and 4 on the other. That is the proof that the height, set by the arrival order, is the entire price.',
      },
      {
        q: 'The bookings arrive 43952, then 41207, then 46546. The junior clerk reaches for the rotation table before reading the tree. What actually fires?',
        options: [
          'the RR case — the arrival grows a right spine, so one left rotation at 43952 promotes 41207 to the root',
          'nothing fires — 43952 roots the register with 41207 at its left and 46546 at its right: height 1, every balance factor 0, the tree already lawful',
          'the LL case — one right rotation at 43952 promotes 41207 to the root, with 46546 re-attached below it',
          'the LR case — the second graft zigzags, so the child turns first, then the node: two rotations in sequence',
          'the RL case — 46546 walks right to become the right child, and the zigzag demands a right rotation at the child, then a left rotation at 43952',
        ],
        answer: 1,
        explain:
          'Walk the build before the table. 43952 roots the empty register. 41207 is smaller: it walks one probe, turns left, and grafts as the left child. 46546 is larger: it walks one probe, turns right, and grafts as the right child. The finished tree is 43952 over two leaves — height 1. At the root, height(left) − height(right) = 0 − 0 = 0, and both leaves read 0 as well. No balance factor even leaves the band’s centre. So no violation exists, and no rotation fires — option 1. The AVL law is a fence, not a treadmill. It demands a repair when a factor reaches ±2, and nothing here comes close. Option 0 invents a spine. The arrival is not sorted — 41207 turns left before 46546 ever arrives. And then it errs mechanically: a left rotation at 43952 promotes the right child, so it would raise 46546, never 41207. Option 2 makes the mirror error. A right rotation at 43952 would indeed promote 41207, the left child. But there is nothing to repair — and rotating a balanced tree is vandalism, not maintenance. Options 3 and 4 name zigzags that need a grandchild on the child’s far side. LR wants the left child to own a right child. RL wants the right child a left one. This tree has no grandchild at all. Both are answers to a different arrival — the kind the drills below supply.',
      },
      {
        q: 'The reservation archive holds 1,000,000 bookings in a 100-way B-tree — every node fans out to as many as 100 children. What does one search cost there? And what would the same archive cost on a binary search tree?',
        options: [
          '3 node reads on the B-tree — the height-3 fan-out reaches any booking, because 100 × 100 × 100 = 1,000,000 exactly — against about 20 reads on a binary tree, since 2²⁰ = 1,048,576 is the first power of two past a million',
          '3 node reads on the B-tree, because the t-census forces every node to hold exactly 99 keys and exactly 100 children, full at every level',
          '20 node reads on the B-tree and 3 on the binary tree — the wide nodes cost more to read than a pointer hop, so the binary tree wins on disk',
          '1,000,000 node reads — even a fan-out cannot beat a scan; only hashing, in chapter 7, could',
          '100 node reads — one probe per way of the fan-out, since the search must try every child at each level',
        ],
        answer: 0,
        explain:
          'The archive’s arithmetic is the height law in base 100. Three levels of 100-way branching cover 100 × 100 × 100 = 1,000,000 bookings. A search reads one node per level — three probes. Two levels would cover only 100 × 100 = 10,000, so height 3 is the exact minimum. The binary tree of the same million keys stands about twenty levels tall, because 2²⁰ = 1,048,576 is the first power of two past a million — option 0. Option 1 misreads the t-census. The census is a band — t − 1 to 2t − 1 keys, and t to 2t children, 49 to 99 keys at t = 50 — not a demand for exactly full nodes. The root may hold a single key, and the height arithmetic still holds. Option 2 inverts the prices. The wide node is exactly what makes the read cheap, because one read buys a factor-100 discard. The binary tree pays per level precisely because each read discards only a factor of 2. Option 3 declares defeat against a scan the fan-out beats by chapter 1’s own halving logic — base 100 instead of base 2. And hashing is chapter 7’s door, named here only to be postponed. Option 4 charges one probe per way of the fan-out, as if the search tried every child. The keys inside the node steer the walk to one child and discard the other ninety-nine. That is the entire point of carrying 99 keys in one block. Wide nodes, few reads — that is the whole trade.',
      },
      {
        q: 'Lesson 4.2’s priority waitlist inserts in O(1) but serves the most urgent passenger with an O(n) scan. Which structure finally collects the debt, and what is its address?',
        options: [
          'the AVL tree — its balance law keeps the most urgent booking at the root, and the rotation serves it in O(1)',
          'the binary search tree — the inorder walk serves urgency order, one successor at a time',
          'the threaded tree — the threads hand over the successor in one hop, so the head of the waitlist is an O(1) find',
          'the heap — chapter 6’s complete tree stored in the array, node i’s parent at ⌊i/2⌋ and children at 2i and 2i + 1: the root is always the most urgent, and the sift that restores the law after a serve walks at most the height — O(log n)',
          'the B-tree — the 100-way fan-out reaches the most urgent booking in 3 node reads',
        ],
        answer: 3,
        explain:
          'The debt is the serve: finding the extreme. The heap collects it. A heap is a complete binary tree stored in the array, with one law inside each node: a parent’s payload outranks its children’s. So the most urgent passenger sits permanently in cell 1. Serving is reading the root, rather than searching. And the sift that repairs the law afterwards walks at most the height, on the address lesson 5.2 already pinned: parent ⌊i/2⌋, children 2i and 2i + 1 — option 3. Option 0 hands the job to the wrong law. The balance factor keeps two subtrees equal in height — it does not keep urgent payloads at the top. Nothing in a BF knows which passenger matters. Option 1 reaches for the inorder. But that is a full O(n) pass to reach the smallest key. Even a BST keyed by urgency makes you descend from the root to the minimum, paying the height to find what the heap simply stores at cell 1. Option 2 half-remembers 5.5. The threads hand over successors in key order from any node. But the waitlist’s head is the minimum, and no thread leads there. Reaching the minimum still costs the root-to-leftmost walk. Option 4 imports the disk family into memory. The B-tree’s arithmetic buys few block reads on disk. But the waitlist lives in RAM, and pays in comparisons — and a 100-way node would ask for a 99-key scan inside every read, the very scan the heap abolishes.',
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
            q: 'R1 (5.1). The three censuses, cold. Say the zone tree’s preorder, postorder and level-order walks out loud. Name each walk’s opening and closing node. Then state the census every walk shares.',
            solution: [
              'Take the preorder first — visit the node, then each child’s subtree in sibling order: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. It opens at the root and closes at Hadshi, the last child of the last family.',
              'So, the postorder — each family closed before its head: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. It opens at Ambavane, the first child-order leaf, and closes at the root, whose family is the whole tree.',
              'Now, the level order — the ring’s census: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi. The zones are served before any station, because they entered the ring first. The eight stations follow in sibling order.',
              'Check the endpoints law. Two walks open at the root — the preorder and the level order, one diving, one spreading. Only the postorder closes there. The level order closes at Hadshi, because the deepest level’s last node is the last to enter the ring.',
              'Hence the shared census: every walk visits each of the 12 nodes exactly once — twelve visits, no repeats, no omissions, O(n) apiece. And the choice between the three is which question the printed line must answer: manifest, audit or muster. Twelve names, three honest orders.',
            ],
            answer:
              'Preorder HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi; postorder Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ; level order HQ, West, East, North, then the eight stations. Endpoints: preorder HQ … Hadshi, postorder Ambavane … HQ, level order HQ … Hadshi. Every walk: 12 visits, exactly once each.',
            figures: [
              {
                caption:
                  'The traversal drill plate for this solution: the zone tree with each node carrying its preorder visit rank — HQ 1 through Hadshi 12 — beside the rank ledger’s preorder, postorder and level-order columns, with the drill strip: cover a column, recite the walk, then check.',
                svg: ds5RTraversalDrillSvg(),
              },
            ],
          },
          {
            q: 'R2 (5.2). The perfect fifteen, and the height law twice. Seat the roster P1 through P15 in the perfect binary tree. Give the level census and its sum. Then apply the height law to the fifteen, and to the eight stations alone.',
            solution: [
              'Take the seating level by level. Level 0 holds P1 alone. Level 1 holds P2 left and P3 right. Level 2 holds P4 through P7. Level 3 holds the eight leaves P8 through P15, left to right.',
              'So, the census: level i holds at most 2ⁱ nodes — 1, 2, 4, 8. The perfect fill achieves every cap at once, summing 1 + 2 + 4 + 8 = 15 = 2⁴ − 1, with all eight leaves on the bottom storey.',
              'Now, apply the height law to the fifteen: h ≥ ⌈log₂(15 + 1)⌉ − 1 = ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. The perfect tree achieves the floor exactly. So 3 is not just a bound — it is the minimum.',
              'Check the eight stations alone: ⌈log₂(8 + 1)⌉ − 1 = ⌈log₂ 9⌉ − 1. And 8 < 9 ≤ 16 means 3 < log₂ 9 ≤ 4, so the ceiling is 4, and the demand is again 4 − 1 = 3. The eighth node opens level 3, exactly as the eighth station does.',
              'Hence both counts share the minimum height 3. Seven berths fit in levels 0 through 2, and the eighth has nowhere lawful to sit but level 3. Meanwhile the sorted build’s spine at 14 shows the law’s other face: it is a floor, never a ceiling. The law speaks loudest at the thresholds.',
            ],
            answer:
              'Levels: 1, 2, 4, 8 seats, filled exactly — 1 + 2 + 4 + 8 = 15 = 2⁴ − 1. The fifteen force height ⌈log₂ 16⌉ − 1 = 3; the eight stations force ⌈log₂ 9⌉ − 1 = 3 — the same minimum, because 8 opens level 3 and 15 fills it.',
          },
          {
            q: 'R3 (5.3). Kiran on both trees. Walk the search for Kiran’s 47187 on the degenerate spine and on the median-first tree, probe by probe. Give each price with its cause.',
            solution: [
              'Take the spine: the search begins at the root 41207 — too small, right — and reads the roster in rank order. Probe 2 at 41538. Probe 3 at the roster’s third number. Probe 4 at 42640. Probe 5 at the fifth. Probe 6 at 43952. Probe 7 at the seventh. Probe 8 at Harsh’s 45264. Probe 9 at Indrayani’s 45905. Probe 10 at 46546. Every verdict too small. Every step right.',
              'So, probe 11 lands on 47187 itself: found. The roster’s first eleven keys, read in order — a linear scan standing upright. Nothing was discarded, because the spine offers only a null left side at every probe.',
              'Now, the median-first tree. Probe 1 at the root 45264: 47187 is larger — too small, right — and the left subtree’s seven bookings are discarded. Probe 2 at 47828: too large, left. Probe 3 at 46546: too small, right. Probe 4 at 47187: found.',
              'Check the halving census: fifteen candidates, then the right subtree’s seven, then three, then one. Each verdict discards the larger share — exactly as chapter 1’s binary search did on the sorted coach.',
              'Hence the prices: 11 probes on the height-14 spine against 4 on the height-3 balanced tree. The height — and never the key count — fixes the walk, because a search pays one edge per verdict.',
            ],
            answer:
              'On the spine: found at the eleventh probe, having read ranks 1 through 11 in order. On the balanced tree: found at the fourth probe along 45264 → 47828 → 46546 → 47187, the candidates halving 15 → 7 → 3 → 1. The height sets the price: 14 against 3.',
          },
          {
            q: 'R4 (5.5). The null census. Count the null links on the fifteen-node roster tree. Derive the general law. Then say what the threaded variant does with every one of them.',
            solution: [
              'Take the link census first: each of the 15 nodes owns exactly two child links — a left and a right. So the tree pays for 2 × 15 = 30 links, whatever the shape.',
              'So, count the edges: the tree law of lesson 5.1 prices any tree at n − 1 edges. And 15 − 1 = 14 of the links are real parent-child bonds.',
              'Now, subtract: 30 − 14 = 16 links point at nothing. That is the null census, n + 1 = 15 + 1 = 16 — one more than the node count.',
              'Check the law on the small cases. A single node owns 2 links and 0 edges, hence 2 = 1 + 1 nulls. A two-node tree owns 4 links and 1 edge, hence 3 = 2 + 1. The law n + 1 holds at every size.',
              'Hence the threads’ inheritance: the null right links become threads aimed at inorder successors, and the null lefts at predecessors. And the inorder walk — the sorted roster itself — runs with no stack and no recursion, the successor always one hop away.',
            ],
            answer:
              '2 × 15 = 30 links bought, 14 spent on edges, 16 = 15 + 1 null links — the census n + 1. The threads convert them: right nulls to inorder successors, left nulls to predecessors, and the inorder walk needs no stack and no recursion.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R5 (5.1 + 5.3). The two rulers, on the search tree. Take the median-first roster tree. Give the depth of every pinned node, the tree’s height, and the height of 46546’s subtree. Then say which nodes’ depths equal the tree’s height — and why.',
            solution: [
              'Take the root: Harsh’s 45264 sits alone at depth 0 — the tree’s one parentless node.',
              'So, level 1 holds the two single-probe grafts — 42640 left and 47828 right — both at depth 1. Level 2 holds the middles of the quarters — 41538, 43952, 46546 and 49110 — all at depth 2.',
              'Now, level 3 holds the last eight. Among them are the pinned 41207 (41538’s left child) and 45905 and 47187 (46546’s left and right children) — depth 3, with the roster’s five unpinned numbers in their sorted slots beside them.',
              'Check the height: the deepest rung is the three-edge walk 45264 → 47828 → 46546 → 47187. So the tree’s height is 3. And 46546’s own subtree — 45905 and 47187 beneath him — owns height 1, while a lone leaf’s subtree owns 0.',
              'Hence the nodes whose depth equals the height are exactly the eight leaves of level 3. That equality is the perfect tree’s signature, not the rulers’ law. In the zone tree, the stations’ depth 2 equalled the height 2 only because every leaf sat on the bottom storey. The same shape-dependent coincidence holds here.',
            ],
            answer:
              '45264 depth 0; 42640 and 47828 depth 1; 41538, 43952, 46546 and 49110 depth 2; 41207, 45905 and 47187 depth 3. The tree’s height is 3; 46546’s subtree has height 1. The eight leaves of level 3 — and only they — have depth equal to the height.',
          },
          {
            q: 'R6 (5.3). The absent booking and the gap. PNR 46000 is asked of both builds. Walk both refusals. Then say exactly where an insert of 46000 would graft on the balanced tree.',
            solution: [
              'Take the balanced walk first. Probe 1 at 45264: 46000 is larger — too small, right. Probe 2 at 47828: too large, left. Probe 3 at 46546: too large, left. Probe 4 arrives at Indrayani’s 45905: 46000 is larger — too small, right — and the right link of 45905 is null. Not found, four probes.',
              'So, the spine walk: 46000 reads the rank order exactly as Kiran’s search did. Probes 1 through 9 land at 41207, 41538, the third number, 42640, the fifth, 43952, the seventh, 45264 and 45905. At probe 10 it reaches 46546, where 46000 is smaller. The verdict turns left, into 46546’s null left link — refused, at the tenth probe.',
              'Now, the gap verdict on the balanced tree. The walk ended between 45905 and 46546. So the failed search has computed the insertion point for free. The tree said no — and also said where.',
              'Check the insert: a booking numbered 46000 rides the same four probes and grafts at 45905’s null right link. One pointer write, nothing moves — the failed search plus a single write, the discipline lesson 5.3 named the insert.',
              'Hence the two refusals are priced by the same law as the finds: four probes on the height-3 tree, ten on the height-14 spine. The search pays the levels it descends — success or failure notwithstanding.',
            ],
            answer:
              'Balanced tree: not found in 4 probes, ending at 45905’s null right link — the gap between 45905 and 46546, exactly where an insert of 46000 grafts. Spine: refused at the tenth probe, at 46546’s null left link.',
          },
          {
            q: 'R7 (5.4). Two fresh arrivals at the AVL register. (a) 46546, then 47187, then 47828. (b) 47828, then 46546, then 47187. For each build: read the tipping node’s balance factor. Spell the case from the two steps. Name the repair. Give the after-state.',
            solution: [
              'Take (a): 46546 roots the register. 47187 is larger: it walks right and grafts. 47828 is larger again: it walks right then right — the right spine of three nodes. The root’s balance factor reads (−1) − 1 = −2. 46546 is the tipping node.',
              'So, spell the case: from 46546, the taller path turns RIGHT to 47187, then RIGHT to 47828 — RR. The repair is one left rotation at 46546, promoting 47187. 46546 drops to the left. 47828 stays on the right.',
              'Now, (b): 47828 roots the register. 46546 walks left and grafts. 47187 walks left, then right, grafting as 46546’s right child — the zigzag. The root’s balance factor reads 1 − (−1) = +2: 47828 tips.',
              'Check the case and repair: the two steps spell LEFT, then RIGHT — LR. So the child turns first: a left rotation at 46546 promotes 47187 above it. Then the right rotation at 47828 lands 47187 in the root.',
              'Hence both roads end at the same destination: 47187 at the root, 46546 at its left, 47828 at its right — height 1, every balance factor 0. And the inorder 46546 · 47187 · 47828 prints identically before and after both repairs. Rotations re-shape, never re-sort. Two roads, one destination — say it twice, it helps.',
            ],
            answer:
              '(a) BF −2 at 46546, the steps RIGHT then RIGHT — RR; one left rotation at 46546. (b) BF +2 at 47828, the steps LEFT then RIGHT — LR; left rotation at the child 46546, then right rotation at 47828. Both end: 47187 root, 46546 left, 47828 right, height 1, every BF 0.',
            figures: [
              {
                caption:
                  'The rotation drill plate for this solution: panel (a), the arrival 46546, 47187, 47828 building the right spine with the root reading BF −2 — the RR case, one left rotation at 46546; panel (b), the arrival 47828, 46546, 47187 building the zigzag with the root reading BF +2 — the LR case, left at the child then right at the node; both roads ending at the shared after-tree 47187 root, 46546 left, 47828 right, height 1, every BF 0.',
                svg: ds5RRotationDrillSvg(),
              },
            ],
          },
          {
            q: 'R8 (5.6). The archive’s arithmetic. Show that height 3 is the exact minimum for the 1,000,000-booking archive at 100-way. Price the same archive on a binary search tree. Then read the node census the t-census demands.',
            solution: [
              'Take the capacity ladder. One level of the 100-way fan-out opens 100 ways down. Two levels open 100 × 100 = 10,000. Three levels open 100 × 100 × 100 = 1,000,000.',
              'So, the demand: 10,000 falls short of the archive by two orders, and 1,000,000 is reached exactly at three levels. Height 3 is the exact minimum — the height law read in base 100.',
              'Now, the binary price: a binary tree of a million keys needs 2²⁰ = 1,048,576 leaves to cover the count — the first power of two past a million. So the binary archive stands about twenty levels tall. It pays twenty-ish node reads where the 100-way pays three.',
              'Check the node census: 100-way means up to 2t = 100 children, hence t = 50. Each node holds between t − 1 = 49 and 2t − 1 = 99 keys, over between t = 50 and 2t = 100 children.',
              'Hence the fan-out is the whole trick: the same logarithm that prices the binary tree, with base 100 instead of base 2. Three reads instead of twenty. And the t-census is what keeps every node fat enough for the arithmetic to hold.',
            ],
            answer:
              'Height 3 is exact: 100² = 10,000 < 1,000,000 = 100³. The binary archive pays ≈ 20 reads (2²⁰ = 1,048,576 first passes a million). The nodes hold 49 to 99 keys over 50 to 100 children — t = 50.',
          },
          {
            q: 'R9 (5.2). The band, and one more booking. Prove that fourteen nodes still force height 3. Then give the minimum height for the desk’s roster grown to thirty-one bookings — and say what changes at thirty-two.',
            solution: [
              'Take the cumulative caps: levels 0 through 2 hold at most 1 + 2 + 4 = 7 berths. And 7 < 14. So height 2 cannot seat fourteen, no matter the arrangement.',
              'So, levels 0 through 3 hold at most 7 + 8 = 15, and 14 ≤ 15 — height 3 suffices. That is the minimum-height witness 7 < 14 ≤ 15 = 7 + 8, in one line. Level 3 opens even one passenger short of the roster.',
              'Now, thirty-one bookings: the law demands ⌈log₂(31 + 1)⌉ − 1 = ⌈log₂ 32⌉ − 1 = 5 − 1 = 4. And 31 = 2⁵ − 1 is exactly the perfect tree of height 4. So the minimum is achieved, not merely approached.',
              'Check thirty-two: ⌈log₂ 33⌉ − 1, and 32 < 33 ≤ 64 gives 5 < log₂ 33 ≤ 6. So the demand rises to 6 − 1 = 5 — the thirty-second booking opens level 5.',
              'Hence the band’s pattern: every power of two is a threshold. 8 opened level 3. 16 opens level 4. 32 opens level 5. And the desk’s roster can double twice, from 15 to 31, before a new storey is forced.',
            ],
            answer:
              'Fourteen: 7 < 14 ≤ 15 forces height 3. Thirty-one: ⌈log₂ 32⌉ − 1 = 4 — the perfect tree 2⁵ − 1 = 31 achieves it. Thirty-two: ⌈log₂ 33⌉ − 1 = 5 — the thirty-second booking opens level 5, as the sixteenth opened level 4 and the eighth level 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (5.3 + 5.4). The register’s ledger, rebuilt from cold. The same fifteen PNRs arrive in sorted order. Give the height and Kiran’s search price under (a) the naive BST build, (b) the median-first rebuild, (c) the AVL build. For each, name in one clause what fixes the height.',
            solution: [
              'Take (a): sorted arrival grows the right spine. Every arriving key is the largest so far. Every verdict too small. Every graft at the tail. So the build lands at height n − 1 = 14. And Kiran’s 47187, the roster’s eleventh key, is found at the eleventh probe. Nothing fixes this height — the arrival order rules it.',
              'So, (b): the median-first rebuild — 45264 first, then 42640 and 47828, then the middles of the quarters, then the last eight — lands on the height law’s floor: the perfect tree of height 3. The same search costs 4 probes. The builder’s care fixes it — spent once, on the whole sorted roster, before the first graft of the second phase.',
              'Now, (c): the AVL build takes the bookings exactly as they arrive. It repairs every tipping node the moment it tips — three pointer writes a repair, no data moved. The engine’s own run delivers height 4. The structural law fixes it — at every graft, forever.',
              'Check the search prices against the heights. 11 probes on the height-14 spine. 4 on the height-3 perfect tree. And at height 4, no search can visit more than h + 1 = 5 nodes. The worst case is more than halved against the spine, with no care spent at all.',
              'Hence the ledger reads 14 / 3 / 4 against 11 / 4 / at most 5. Only the AVL row is a promise about the sixteenth booking — a promise no arrival order can break. The median-first row was a gift. The spine row was a warning.',
            ],
            answer:
              '(a) Height 14, Kiran at 11 probes — the arrival order rules. (b) Height 3, Kiran at 4 probes — the builder’s one-time care. (c) Height 4, Kiran at at most 5 hops — the law at every graft, O(1) a repair.',
          },
          {
            q: 'R11 (5.5). Thread identification. On the median-first roster tree: say where the threads from 45905’s two null links aim. Say where 47187’s right thread aims. Say what the leftmost node’s left thread does. Then give the walk these threads make possible.',
            solution: [
              'Take the inorder law first — the walk prints the sorted roster: 41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · … — the sequence every thread must respect.',
              'So, 45905: her right null link aims at her inorder successor — the next name in the sequence, 46546. Her left null link aims at her predecessor — 45264, the root, whose right subtree she hangs in.',
              'Now, Kiran’s 47187: he is a leaf — both links null. So his right thread aims at his successor 47828, and his left thread at his predecessor 46546, the parent he hangs from.',
              'Check the leftmost node, 41207: he is the sequence’s first name, so no inorder predecessor exists. His left thread has nowhere to aim. And the walk that follows threads starts precisely there — at the roster’s smallest key.',
              'Hence the walk the threads buy. Start at the leftmost node. Print it. Then follow — child links down, threads across to successors. The whole sorted roster prints with no stack and no recursion, every successor exactly one hop away.',
            ],
            answer:
              '45905: right thread → 46546, left thread → 45264. 47187: right thread → 47828 (left thread → 46546). 41207, the leftmost node: his left thread aims nowhere — no predecessor exists; the walk starts there. The threaded inorder walk needs no stack and no recursion.',
          },
          {
            q: 'R12 (5.2 + chapter 6’s doorstep). The waitlist’s new address. The fifteen-name waitlist is stored as a complete binary tree in an array, cells 1 through 15. Give the parent of node 9. Give the children of node 7. Give the children of node 8. Give the tree’s height. Then price one serve-and-sift against 4.2’s scan.',
            solution: [
              'Take the address laws: parent(i) = ⌊i/2⌋, left(i) = 2i, right(i) = 2i + 1. That is the arithmetic lesson 5.2 pinned, and chapter 6 re-hires it as the heap’s entire navigation system.',
              'So, node 9’s parent: ⌊9/2⌋ = 4. And the arithmetic checks itself — 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
              'Now, node 7’s children: 2 · 7 = 14 and 2 · 7 + 1 = 15 — both present, since n = 15. Node 7 owns the waitlist’s last two names.',
              'Check node 8: its children would sit at 16 and 17, both beyond n = 15. So node 8 is a leaf of the bottom storey, identified by arithmetic alone — no drawing consulted. And the height is 3, the census 1 + 2 + 4 + 8 = 15 filling levels 0 through 3 exactly.',
              'Hence the serve: read cell 1 — the most urgent name, no search at all. Then move the last leaf to the root and sift down — at most one comparison per level, against the height’s three edges. That is O(log n), against 4.2’s scan of all fifteen: the debt collected, on an address the unit already owned.',
            ],
            answer:
              'Node 9 → parent ⌊9/2⌋ = 4. Node 7 → children 14 and 15. Node 8 → none (16 and 17 lie beyond n = 15). Height 3 — the perfect tree 1 + 2 + 4 + 8 = 15. The serve reads cell 1 and sifts at most 3 edges — O(log n) against the O(n) scan.',
          },
          {
            q: 'R13 (5.6). The disk sibling of the height law. State the minimum height the 100-way archive needs for 1,000,000 bookings. Prove it is the minimum. Then extend: how many bookings would force a fourth level?',
            solution: [
              'Take the capacity ladder again, this time as a law: a 100-way tree of height h covers at most 100 multiplied by itself h times bookings. That is 100 at height 1, 10,000 at height 2, 1,000,000 at height 3.',
              'So, the demand: 1,000,000 bookings need height at least 3, because height 2 tops out at 100 × 100 = 10,000 — two orders short. And height 3 achieves the count exactly. The minimum is 3: the logarithm base 100 of a million.',
              'Now, the fourth level: it is forced the moment the bookings exceed 1,000,000. The million-and-first booking opens level 4, whose own ceiling is 100 × 100 × 100 × 100 = 100,000,000.',
              'Check the parallel with the binary world: the sixteenth booking opened level 4 there (⌈log₂ 17⌉ − 1 = 4), and the million-and-first opens it here. It is the same threshold law — one base 2, one base 100 — because both are the height law’s turning of the level caps around.',
              'Hence the disk sibling, stated honestly: n bookings need height ⌈log₁₀₀ n⌉ in the 100-way family, exactly as they need ⌈log₂(n + 1)⌉ − 1 in the binary family. The same logarithm, a wider base — bought by widening the node to the block. Same law, wider base, bigger world.',
            ],
            answer:
              'Minimum height 3: 100² = 10,000 < 1,000,000 = 100³, achieved exactly. The fourth level opens at the million-and-first booking — 1,000,001 — with a ceiling of 100⁴ = 100,000,000; the binary parallel opens level 4 at its own sixteenth node.',
          },
        ],
      },
    ],
  },
]


const lesson5R: Lesson = {
  id: 'ds-unit-5-completion-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: [
          'The unit recited: six content seats + the review, the book’s biggest chapter',
          'The concept map: idea → binary census → BST → AVL → threads → disk',
          'The witnesses re-run: every engine-pinned number walked again',
          'The craft census: traversal traces, BST walks, rotation identification, B-tree arithmetic',
          'The cost table: every structure priced so far',
  ],
  objectives: [
          'You can re-run the zone tree’s three traversals',
          'You can re-run the height laws: the perfect 15 and the 8 stations at 3',
          'You can re-run the two BST builds: Kiran at 11 hops against 4',
          'You can re-run the RR rotation and the null census 16 = 15 + 1',
          'You can re-run the 3-probe archive and the t-census',
          'You can name the ch.6 doorstep: heaps — the waitlist’s O(n) scan improved to O(log n)',
  ],
  prerequisites: ['ds-tree-idea-traversal-census', 'ds-binary-trees-properties', 'ds-bst-search-as-structure', 'ds-avl-balance-problem', 'ds-threaded-binary-tree', 'ds-external-balance-b-trees'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks5Ra,
    ...blocks5Rb,
    ...blocks5Rc,
  ],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'trees',
  title: 'Trees',
  summary: 'Trees branch. One root, many children, no loops. The chapter learns their words: root, height, depth, and the four walks — preorder, inorder, postorder, level order. Then binary trees: two children each, counted level by level. The BST turns search into a shape. AVL keeps that shape standing straight with rotations. Threads replace empty links so walks need no stack. And when the disk reads whole blocks, the tree fans out into B, B+ and B* trees.',
  status: 'complete',
  lessons: [
  lesson51,
  lesson52,
  lesson53,
  lesson54,
  lesson55,
  lesson56,
  lesson5R
  ],
  plannedLessons: [],
}
