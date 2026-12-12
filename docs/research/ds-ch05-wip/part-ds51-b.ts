import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'Depth, height and the vocabulary census' },

  {
    kind: 'para',
    text: 'The line’s dictionary was short — head, tail, top, front, rear — and the branching shape needs more, because a tree offers positions no line ever had. The first ruler is depth. The **depth** of a node is the number of edges on the path from the root down to it — the length of the descent that reaches it. The root itself sits at depth 0: no descent is needed. Each zone sits at depth 1, one edge below HQ. Each station sits at depth 2, the full rung HQ → zone → station. Depth is a fact about one node, and it is shared by whole cohorts: West, East and North all sit at depth 1 because they all hang one edge from the root, and all eight stations sit at depth 2. Siblings always share a depth, because they all hang from the same rung of the same parent.',
  },

  {
    kind: 'para',
    text: 'The second ruler measures the whole shape at once. The **height** of a tree is the number of edges on the longest root-to-leaf path — the deepest descent the tree offers anywhere. The zone tree’s height is 2: no path runs longer than the two edges from HQ down to a station, and eight different paths achieve exactly that length, one per station. Where depth belongs to a node, height belongs to a tree — or to any subtree, because a subtree is itself a tree. North’s subtree — North with Fagane, Ghodegoan and Hadshi — owns height 1, a single rung from zone to station; so do West’s and East’s; a lone station’s subtree owns height 0, a tree with no descent left in it. A tree of one node is all root and no rung: height 0, depth 0, and both rulers agreeing out of triviality rather than out of law.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Depth is not height — and both rulers count edges, not nodes',
    text: 'Depth counts edges downward from the root to one node; height counts edges along the longest downward path the whole tree offers. On the zone tree the deepest nodes — the stations, at depth 2 — sit exactly as deep as the tree is tall, so the numbers coincide; do not let the coincidence teach you they are the same ruler. The two standing confusions are these. First, counting nodes instead of edges: the path HQ, zone, station passes three nodes but measures two edges, and the census prices rungs, not stations on them. Second, assigning height to nodes that own it only indirectly: the tree’s height is 2, a station’s depth is 2, but a station’s subtree has height 0 — the deepest node has nothing below it at all.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Run the two rulers',
    steps: [
      'Take the depth ruler to every node in turn: HQ — the path from the root to HQ has no edges — depth 0; West, East and North — one edge down from HQ — depth 1; and all eight stations — the rung HQ → zone → station, two edges — depth 2.',
      'So, the census of depths reads: one node at depth 0, three nodes at depth 1, eight nodes at depth 2 — twelve nodes in all, and not one node anywhere sits at depth 3.',
      'Now, take the height ruler to the whole tree: the longest root-to-leaf path is HQ → zone → station — two edges — so the zone tree’s height is 2, and eight paths tie for the record, one ending at each station.',
      'Check the subtrees, which are trees in their own right: West’s subtree, East’s and North’s each own exactly one rung — zone to station — so each zone’s subtree has height 1; each station’s subtree is a lone leaf with height 0.',
      'Hence the plate: the stations’ depth 2 equals the tree’s height 2 only because the stations are the deepest nodes — the equality is this tree’s coincidence, not the rulers’ law, and a tree with a deeper branch would break it immediately.',
    ],
    answer: 'Depths: HQ 0; the zones 1; all eight stations 2. The tree’s height: 2. Each zone’s subtree: height 1; each station’s subtree: height 0.',
  },

  {
    kind: 'para',
    text: 'The depth ruler also slices the tree into levels — the cohorts of nodes that share one depth. Level 0 holds HQ alone; level 1 holds West, East and North; level 2 holds the eight stations. The level census is how the third traversal of this lesson reads the tree, so it is worth staring at the shape of it: one node, then three, then eight. For a general tree no ceiling on a level is pinned — a node may own three children, or eight, or any number, so a level may swell as wide as its parents’ parenthood allows. The moment every node is restricted to at most two children, the level census acquires the sharpest ceiling in the book, and that law — with the binary tree that earns it — opens lesson 5.2. Everything here, by contrast, is the general tree’s honest width.',
  },

  { kind: 'heading', text: 'The traversals — three ways to read one tree' },

  {
    kind: 'para',
    text: 'A tree is a shape; a report is a line. When the control office prints the valley’s manifest, the paper lists names one under another — first line, second line, last line — and no printer can draw a two-dimensional hierarchy on a one-dimensional page. The traversal is the rule that flattens the shape into a line honestly: a rule that visits every node exactly once, omits none, and repeats none. The need is not new, only harder. Chapter 1’s array walk met the flattening problem in its easiest form — an array is already a line, so reading left to right was the whole rule — and chapter 3’s linked walk followed the couplings in one direction. A tree offers no single direction: from HQ the walk may descend toward West, East or North, and a rule must say not only where to step but when to step there. This lesson pins three such rules, and each answers a different question about the same tree.',
  },

  {
    kind: 'para',
    text: 'The first rule puts the visit first. The **preorder** walk visits a node, then commits to each child’s subtree in sibling order, finishing each family entirely before the next begins. Run it on the zone tree: HQ prints first; then the walk descends into West’s subtree and prints West, Ambavane, Bhorgiri, Cheladi; then East’s subtree prints East, Dhamane, Ekveera; then North’s prints North, Fagane, Ghodegoan, Hadshi. The full census: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Notice what the rule bought: every unit is named before its parts — the org-chart read, printed top-down, so each zone’s name tells you where its family begins. The root opens the census because the root is visited before any descent starts.',
  },

  {
    kind: 'para',
    text: 'The second rule moves the visit to the end of each family. The **postorder** walk runs each child’s subtree first, in sibling order, and visits the node only after its whole family has printed. Run it on the zone tree: West’s stations print before West — Ambavane, Bhorgiri, Cheladi, then West; East’s print Dhamane, Ekveera, then East; North’s print Fagane, Ghodegoan, Hadshi, then North; and HQ, the last family head standing, closes the census. The full sequence: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. The root that opened the preorder now closes the postorder, and every zone prints immediately after its own last station — each family closes before its head is named, the audit read.',
  },

  {
    kind: 'figure',
    caption: 'The traversal ladder: the preorder, postorder and level-order censuses side by side, each lane holding twelve numbered chips in visit order — the root HQ is the filled chip in every lane, and each lane’s foot names its endpoints: preorder HQ … Hadshi, postorder Ambavane … HQ, level order HQ … Hadshi.',
    svg: ds51TraversalLadderSvg(),
  },

  {
    kind: 'para',
    text: 'Read the three lanes side by side and the differences are purely positional, because the membership is identical: the same twelve names, each lane visiting every node exactly once. The preorder opens at the root and closes at Hadshi. The postorder opens at a leaf — Ambavane, the first child-order leaf in the tree — and closes at the root. The level order opens at the root, like the preorder, and closes at Hadshi, like the preorder — but for a different reason, as the next paragraphs show: the preorder ends at Hadshi because Hadshi is the last node of the last subtree, while the level order ends there because Hadshi is the last node of the deepest level. One shape, three honest linearisations — and the choice between them is never about correctness. It is about which question the printed line must answer.',
  },

  {
    kind: 'para',
    text: 'Before the third walk, learn the craft that makes every traversal readable by hand: subtrees are blocks. When a preorder census prints a zone’s name, everything that prints from that moment until the zone’s family is finished belongs to that zone — West’s name at position 2 is followed immediately by its three stations at positions 3, 4 and 5, and East cannot appear until all three have printed. The same holds in the postorder mirrored: a zone’s name is the last print of its own family — West closes the block Ambavane, Bhorgiri, Cheladi, West. So a census can be read backwards into its tree: find a zone’s name, and the block around it is the zone’s entire subtree, unbroken. This block law is the standing examination craft, and the illustration below walks it explicitly.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Walk the two depth-first censuses node by node',
    steps: [
      'Take the preorder’s opening: visit HQ — the census prints its first name — and the rule immediately descends into HQ’s first child’s subtree, West’s, before any other name is considered.',
      'So, inside West’s subtree the rule repeats itself: visit West — the second print — then descend into West’s first child, Ambavane, which prints third; Ambavane owns no children, so the walk climbs back, prints Bhorgiri, then Cheladi, and West’s family is closed.',
      'Now, the walk returns to HQ’s children loop: East’s subtree prints East, Dhamane, Ekveera as a block; then North’s prints North, Fagane, Ghodegoan, Hadshi as a block — and the census ends at Hadshi, twelve names printed.',
      'Then run the postorder with the visit moved to the family’s end: at Ambavane the children loop is empty, so the visit fires immediately and the census opens Ambavane; Bhorgiri and Cheladi follow, and only when all three stations have printed may West itself print.',
      'Check the mirror on the rest of the tree: East prints after Dhamane and Ekveera; North prints after Fagane, Ghodegoan and Hadshi; and HQ, whose family is the whole tree, prints last of all — the census closes at the root.',
      'Hence the two walks are one recursion with the visit in two positions: printing on the way into a family gives the preorder, printing on the way out gives the postorder — the same machine, the visit moved one line of code.',
    ],
    answer: 'Preorder: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi; postorder: the same twelve names with every family head moved to the end of its own family block.',
  },

  {
    kind: 'para',
    text: 'The third rule refuses to descend at all. The **level-order** walk reads the tree rank by rank — the whole of depth 0, then the whole of depth 1, then the whole of depth 2 — which is why it is also called the breadth-first walk. Its census on the zone tree: HQ; then West, East, North; then Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi. And the machinery that runs it is no newcomer: it is chapter 4’s queue, the tea-stall ring, back at work. The discipline is one sentence — serve the node at the front, and as you serve it, enqueue its children at the back in sibling order. First-in-first-served is the breadth law itself: the zones enter the ring before any station, so the zones are served first, and no station can overtake a zone that queued ahead of it.',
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
    text: 'Walk the code once with a finger on the queue, because the queue’s contents are the whole story of the walk. The ring opens holding HQ alone — the root is both the first to be served and, for one moment, the only resident. Serving HQ enqueues West, East and North; serving West enqueues its three stations behind North; serving East and North enqueue the remaining five stations behind those. From the fifth serve onward the ring holds nothing but stations — leaves enqueue nothing, so the ring only drains — and the twelfth serve empties it. The table below traces every step; the census it hands back is the pinned level order, and the ring’s own census — how many residents it holds at each moment — is the walk’s honest bookkeeping.',
  },

  {
    kind: 'table',
    caption: 'The level-order walk as a queue trace — who is served, which children join the back, and what the ring holds after each serve. The ring peaks at eight residents — all the stations — after North is served, and drains leaf by leaf to empty.',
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
    text: 'Read the table’s last column downward and the queue’s biography is the walk’s law made visible. The ring holds one resident, then three, then six, then eight — its peak, exactly the eight stations, reached the moment the last zone is served — and then it only shrinks, because leaves are the end of every family line and enqueue nothing. The serve column, read top to bottom, is the pinned level order: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi. And the FIFO law explains the column without memorising it: the zones entered before the stations, so they are served before the stations — the ring cannot descend until every shallower node has been served, which is the definition of reading rank by rank.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Three rules, one census each',
    text: 'Every walk visits every node exactly once — twelve visits on twelve nodes, no repeats, no omissions — so the cost of each census is one visit per node: O(n), with n the node count. The difference between the walks is not thoroughness but the question each answers. Preorder is the manifest that names each unit before its parts — the org-chart read, opening at the root. Postorder is the roll-up that closes each family before its head — the audit read, closing at the root. Level order is the muster that reads rank by rank — the breadth-first read, the queue’s own census. Three linearisations of one shape; the tree itself never changes while you read it.',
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
