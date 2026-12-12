import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The recursive census — the tree defined by itself' },

  {
    kind: 'para',
    text: 'The definition that makes the traversals inevitable is the recursive one, and it is worth stating before any walk is priced. A tree is a node, together with zero or more subtrees — one subtree per child, each itself a tree. A leaf is the base case: a node with zero subtrees. The zone tree is HQ plus three subtrees — West’s, East’s and North’s; West’s subtree is West plus three subtrees, one per station; each station’s subtree is the station alone. The definition bottoms out at the leaves, exactly the way chapter 1’s recursive definitions bottomed out, and it has the same self-similar honesty: cut any edge and the tree falls into two trees, each lawful, each with its own root. The whole chapter ahead is this paragraph wearing different clothes.',
  },

  {
    kind: 'para',
    text: 'Now place the visit verb, and the walks become programs. PREORDER: visit the root, then run PREORDER on each child’s subtree, in sibling order — and the census it prints is the pinned preorder of this lesson, which is why the honest slogan is that the preorder IS the recursion read aloud. POSTORDER is the same recursion with the visit moved: run each child’s subtree first, then visit the node — and its census is the pinned postorder. The two programs differ by one line’s position, nothing more; the entire difference between naming a unit before its parts and closing each family before its head is the placement of a single verb.',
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
    text: 'Run the program by hand once, frame by frame, because the frames are a structure this book has already met. Each call to PREORDER is a frame — chapter 4’s call stack, the guard’s clipboard, back at work — and the frames stack as the recursion dives. When the deepest call prints Ambavane, three frames are alive: PREORDER on the whole tree, PREORDER on West’s subtree, and PREORDER on Ambavane’s subtree. Read the live frames top to bottom and they spell the path HQ → West → Ambavane — the call stack always spells the root-to-node path of the node being visited, because a frame exists exactly for each ancestor whose children loop is still open. The illustration walks it; the census it prints never deviates from the recursion.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The recursion walk, frame by frame',
    steps: [
      'Take the run’s opening: PREORDER on the whole tree visits HQ — the visit prints before any recursion — then opens its children loop and calls PREORDER on West’s subtree, the first of three.',
      'So, the dive deepens: that call visits West — the second print — then calls PREORDER on Ambavane’s subtree, and at that moment three frames are alive: the whole tree’s frame, West’s frame, and Ambavane’s frame.',
      'Now, the leaf: Ambavane owns no children, so its children loop is empty; the call prints its visit and returns at once, popping its frame — West’s loop resumes, and Bhorgiri and Cheladi each run as a one-frame visit and return.',
      'Check the pattern on the rest of the run: West’s call returns, and HQ’s loop moves on — East’s subtree prints East, Dhamane, Ekveera; North’s prints North, Fagane, Ghodegoan, Hadshi; then the last frame pops and the run ends.',
      'Hence the printed census — HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — is the pinned preorder: the recursion and the walk are one object, and the call stack peaks at three frames, because the tree is two deep and the visiting frame rides on top of its two ancestors.',
    ],
    answer: 'Three frames alive at Ambavane — PREORDER on the whole tree, PREORDER on West’s subtree, PREORDER on Ambavane’s subtree, spelling HQ → West → Ambavane; the print is the preorder; the stack peaks at 3 frames.',
  },

  {
    kind: 'para',
    text: 'The recursion also prices itself, and the arithmetic is short enough to do in one breath. Every node is visited exactly once — twelve visits. Every edge is crossed exactly twice — once descending into a child’s call, once rising from it — and eleven edges make twenty-two crossings. Add the bookkeeping and the census is O(n) in the node count, the same honest price the level-order ring pays through its queue. The stack’s peak is the tree’s depth plus the visiting frame — three frames on a tree two deep — which is the first hint of a law this book will return to repeatedly: recursion on a tree costs memory shaped like the tree’s depth, and a tree that degenerates into a chain would make that stack as tall as the tree is long. That honest worry belongs to the binary chapter, where the shape can go wrong on purpose.',
  },

  { kind: 'heading', text: 'The inorder honesty — a census the general tree refuses' },

  {
    kind: 'para',
    text: 'There is a fourth famous walk, and this lesson refuses to run it — the refusal is the honest part, so state it precisely. The **inorder** walk visits the left child’s family, then the node, then the right child’s family. Read the rule again and count the lanes it demands: a left child and a right child — two named positions, no third, no ambiguity. The walk is a binary census: it is defined for trees in which every node owns at most two children, each child sitting in a named lane, left or right. On such trees the inorder is the most important walk in this book — it is the walk that prints a search tree’s keys in sorted order — and it arrives, with those trees, in lesson 5.2.',
  },

  {
    kind: 'para',
    text: 'The zone tree cannot answer the inorder’s question. HQ owns three children — West, East and North — and the rule asks which of them is the left child and which the right; the third child has no lane to stand in, and the question has no answer. West owns three as well. “The children in order” is a list, and a list with three members has no left end and right end — that is not a failure of imagination but a failure of definition, and the honest data structures answer is to refuse the operation rather than to invent a convention the structure never promised. So the general tree carries three censuses — preorder, postorder, level order — and the fourth belongs to the binary tree alone, where every node owns at most two children and both lanes exist.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'No inorder on the general tree',
    text: 'The standing trap is the question that asks for “all four traversals” of a general tree. The honest answer names three: preorder, postorder and level order run on any ordered tree; the inorder is a binary-tree census, lawful only where every node owns at most two children with named lanes, left and right. The zone tree — three children at HQ, three at West, three at North — cannot define its inorder, not because the walk is hard but because the lanes it walks on do not exist. Lesson 5.2 narrows the tree to two children per node, and the fourth census walks in immediately.',
  },

  {
    kind: 'para',
    text: 'And the examination knows all of this. The GATE CSE syllabus’s Programming and Data Structures line keeps traversal traces as standing question families: a tree is drawn and a census is asked — the preorder, the postorder, the level order; or a census is listed and the walk must be named; or the endpoints are probed — which walk must open at the root, which must close there, which names a family’s head first. The traces are short to grade and merciless to guess at, which is exactly why they recur: a candidate who has walked the rules by hand can produce any of them in under a minute, and a candidate who has memorised one example cannot produce the second. The drills below and in the exercises are the hand-walking kind.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — traversal traces as standing MCQ families',
    text: 'Drill the three censuses on the zone tree until the hand knows the rules. Preorder: visit, then each child’s family as a block — HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Postorder: each family closed before its head — Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. Level order: the queue’s muster — HQ, then the zones, then the stations. Then test yourself on the reverse questions: given a census, name the walk; given a drawn tree, produce all three; given endpoints, name the rule. The examination’s favourite variants ride on the block law — a zone’s name opens its family in the preorder and closes it in the postorder — and on the binary refusal: an inorder trace offered for a three-child tree is wrong by definition, whatever its order.',
  },

  {
    kind: 'para',
    text: 'This lesson grew one idea and pinned three censuses. The idea: a node may own many children — the hierarchy is a structure with laws, and the laws are census-friendly: one root, one parent each, n − 1 edges, no cycles, height 2 on a two-rung tree. The censuses: preorder, postorder and level order — three honest linearisations, each a different question, each visiting every node exactly once. Lesson 5.2 narrows the branching to two: the binary tree, every node owning at most a left child and a right child. There the refused fourth census — the inorder — becomes lawful and central; the level census acquires the book’s sharpest ceiling; and the valley’s fifteen-passenger roster will stand upright as a search tree in 5.3, where chapter 1’s binary search finally grows into a structure. Six stations stand in this chapter — the idea, the binary census, the search tree, the balance, the threads, the disk — and the branch begins, as every tree does, at a single root.',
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
          'Count by parents, the census the derivation ran: only HQ is parentless, so 11 nodes each contribute exactly one parent link, and each link is one edge — 12 − 1 = 11, option 0. Option 1 has the law backwards: connectivity forces at least n − 1 edges, and the tree sits at that minimum — a twelfth edge would close a cycle, not rescue a stranded node. Option 2 double-bills the zones: the edge from HQ down to West and the edge from West down to Ambavane are different bonds, and both are already counted once each, by their children. Option 3 reaches the right total by the wrong census — the eleven edges come from all eleven non-root nodes, three zones and eight stations alike, each hanging by its own single bond. Option 4 confuses an undirected edge with directed links: one bond, drawn once, is one edge — the walks may cross it both ways, but the census counts it once.',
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
          'Trace the ring: it opens holding HQ alone; serving HQ enqueues West, East and North; serving West enqueues Ambavane, Bhorgiri and Cheladi behind North — so no station can be served before all three zones, because the zones entered first and the queue serves first-in-first-served: the census is root, zones, stations — option 0. Option 1 is the preorder, the depth-first walk: a queue does not dive, it spreads, and a structure that finished each family before starting the next would be a stack, chapter 4’s other discipline. Option 2 is the postorder — children before parents — which no breadth-first ring can print, since the root is the walk’s very first serve. Option 3 miscounts the muster: stations enter the ring as their own zones are served, and West is served before North, so West’s three stations are mustered first — Fagane, Ghodegoan and Hadshi entered last of all. Option 4 delays the root, but the root is the ring’s first and, for a moment, only resident — nothing in FIFO law lets three later arrivals pass it.',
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
          'Read the family blocks: Ambavane, Bhorgiri and Cheladi print first and West immediately after them — the stations before their zone; then Dhamane, Ekveera and East; then Fagane, Ghodegoan, Hadshi and North; and HQ last of all. Children before parents at every family — the postorder, option 2. Option 0 fails on the first name: a preorder census opens at the root, HQ, and names every zone before its stations — exactly the inversion of this listing. Option 1 fails the same way: the level order serves HQ first and the whole of depth 1 second; no level-reading prints eight stations before the root. Option 3 names the walk this lesson refused: the inorder needs a left child and a right child at every node, and the zone tree’s three-child HQ has no left and right to offer — that walk is binary-only, and it arrives with lesson 5.2. Option 4 is refuted by the block structure: alphabetically the names run Ambavane, Bhorgiri, Cheladi, Dhamane, East, Ekveera — East would fall between Cheladi and Dhamane, but here West prints between them: the census follows family structure, not spelling.',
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
          'Depth counts edges from the root down: HQ owns none — depth 0; each zone hangs by one edge — depth 1; each station by two, the rung HQ → zone → station — depth 2; and the longest such path, two edges, is the tree’s height — option 4. Option 0 invents a division rung that does not exist: the tree is two deep, and no station needs a third edge to reach HQ. Option 1 counts nodes where the convention counts edges — the path HQ, zone, station is three nodes but two edges, and the census prices rungs, not the stations standing on them. Option 2 inverts the ladder: children sit below their parents — deeper, not shallower — so the zones at one edge down are shallower than their stations at two. Option 3 breaks both rulers: the root is the one node with no parent, so its depth is 0 by definition, and a height of 12 would demand a descent of twelve edges — a chain far deeper than this two-rung tree, the skew the binary chapter will meet as the linked list in disguise.',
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
          'Follow the code: the visit verb sits before the children loop, so each frame prints its own node on entry — HQ prints first, the call into West’s subtree prints West before diving further, and West’s stations print before the loop ever returns to HQ’s next child: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — option 3, the preorder. Option 0 describes no walk on this tree: the postorder closes at the root but opens at a leaf — no single walk both opens and closes with HQ. Option 1 is the postorder’s property, and it belongs to the walk with the visit moved after the children loop — this walk greets every parent before its family. Option 2 mistakes the recursion’s shape: it is depth-first — it commits to West’s entire family before ever seeing East — while the level-by-level census belongs to the queue, not the recursion. Option 4 invents a sort: the sibling order is part of the tree’s data — West, East, North, and each zone’s stations in their listed order — and the loop simply follows it.',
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
            q: 'The census walk. Count the zone tree’s nodes level by level, verify the edge census from the parent count, and name the depth of each kind of node together with the height of the tree and of each zone’s subtree.',
            solution: [
              'Take the census level by level, top down: level 0 holds HQ alone — one node; level 1 holds the three zones West, East and North; level 2 holds the eight stations — Ambavane, Bhorgiri and Cheladi under West, Dhamane and Ekveera under East, Fagane, Ghodegoan and Hadshi under North — so the node count is 1 + 3 + 8 = 12.',
              'So, count the parents: HQ parents three zones, West parents three stations, East two, North three — 3 + 3 + 2 + 3 = 11 parented nodes, and each parented node hangs by exactly one edge.',
              'Now, check the edge census against the tree law: 12 nodes must own 12 − 1 = 11 edges, and the parent count found exactly 11 — the two censuses agree, as they must.',
              'Check the depths: HQ sits at depth 0; the zones at depth 1, one edge down from the root; all eight stations at depth 2, the rung HQ → zone → station — and no node anywhere sits deeper.',
              'Hence the heights: the tree’s height is 2, the longest root-to-leaf path; each zone’s subtree owns height 1, a single rung; each station’s subtree, a lone leaf, owns height 0.',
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
            q: 'The subtree blocks. Write the preorder and the postorder of the North subtree alone, and of the East subtree alone; then say exactly where each block sits inside the whole-tree preorder and postorder censuses.',
            solution: [
              'Take North’s subtree first: the node North with its three stations in sibling order — Fagane, Ghodegoan and Hadshi.',
              'So, its preorder visits the node before its family: North, Fagane, Ghodegoan, Hadshi; its postorder visits the family before the node: Fagane, Ghodegoan, Hadshi, North.',
              'Now, East’s subtree the same way: preorder East, Dhamane, Ekveera; postorder Dhamane, Ekveera, East.',
              'Check the whole-tree censuses: the full preorder closes with exactly North, Fagane, Ghodegoan, Hadshi — North’s block, unbroken and untouched — and the full postorder closes with Fagane, Ghodegoan, Hadshi, North, HQ — North’s block followed only by the root.',
              'Hence the block law: a traversal of a tree traverses each subtree as one unbroken block — censuses nest — which is why a zone’s name in any census tells you where its family begins and where it ends.',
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
            q: 'The ring’s trace. Run chapter 4’s queue on the zone tree level-order: serve the front, enqueue the served node’s children at the back, in sibling order. Give the ring’s contents after each of the first four serves, the census the ring hands back, and the peak occupancy of the ring.',
            solution: [
              'Take the start: the ring opens holding HQ alone — the root is the walk’s first and, for one moment, its only resident.',
              'So, serve 1 — HQ — and its three children join the back: the ring holds West · East · North.',
              'Now, serve 2 — West — and its stations join behind North: East · North · Ambavane · Bhorgiri · Cheladi; serve 3 — East — joins Dhamane and Ekveera behind Cheladi; serve 4 — North — joins Fagane, Ghodegoan and Hadshi behind Ekveera.',
              'Check the peak: after serve 4 the ring holds all eight stations at once — its largest moment, eight residents — and from there it only drains, each station served in turn and enqueuing nothing.',
              'Hence the census the ring hands back: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the level-order walk, breadth first: the root, the three zones, then the eight stations.',
            ],
            answer:
              'After serves 1-4 the ring holds: West · East · North; then East · North · Ambavane · Bhorgiri · Cheladi; then North · Ambavane · Bhorgiri · Cheladi · Dhamane · Ekveera; then all eight stations — the peak, 8 residents. The census: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
          },
          {
            q: 'The graft. The depot proposes a sub-depot: one new node hanging below Hadshi. Give the new census — nodes, edges, the sub-depot’s depth, the new height — and say where the new node appears in each of the three traversal censuses.',
            solution: [
              'Take the node count: the census was 12 nodes — 1 root, 3 zones, 8 stations — and the graft adds one sub-depot: 13 nodes in all.',
              'So, the edges: the tree law prices any tree — 13 − 1 = 12 edges — and the twelfth is the new bond Hadshi → sub-depot, the child’s single parent link.',
              'Now, the depths: the sub-depot hangs one rung below Hadshi, whose own depth is 2 — so the sub-depot sits at depth 3, the deepest node in the tree, and the height rises from 2 to 3, the longest path now HQ → North → Hadshi → sub-depot.',
              'Check the censuses: the preorder visits a node before its children, so the sub-depot prints immediately after Hadshi; the postorder visits children first, so it prints immediately before Hadshi; the level order serves all of depth 2 before any of depth 3, so it prints last of all, at the census’s very end.',
              'Hence one graft, three honest updates — the censuses are rules, not stored lists: change the tree, and the rules re-run the census for you.',
            ],
            answer:
              '13 nodes, 12 edges, the sub-depot at depth 3, the height 3. In the censuses: preorder — immediately after Hadshi; postorder — immediately before Hadshi; level order — last of all.',
          },
          {
            q: 'The refused census. A junior surveyor proposes to add an inorder manifest of the zone tree — “the left family, then the node, then the right family.” Refuse the proposal precisely: what does the walk demand that the zone tree cannot supply, which of the three censuses survive on a general tree, and where does the inorder arrive?',
            solution: [
              'Take the walk’s demand: the inorder rule visits the left child’s family, then the node, then the right child’s family — it needs every node to own two named child lanes, a left and a right.',
              'So, check the zone tree: HQ owns three children — West, East and North — and the rule’s question, which child is the left one and which the right, has no answer for a third child; West owns three as well; the tree is not binary and the lanes do not exist.',
              'Now, what survives: preorder, postorder and level order demand only “the children in order” — a lane a node may own any number of — so all three run lawfully on the zone tree, and this lesson pinned each of their censuses.',
              'Check the boundary: the moment every node owns at most two children — a left lane and a right lane — the inorder walk becomes lawful; that structure is the binary tree, and it is lesson 5.2’s opening subject.',
              'Hence the refusal, stated honestly: the inorder is a binary-tree census — not a census the general tree forgot to run, but one the general tree cannot even define.',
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
            q: 'The recursion, read aloud. Run PREORDER on the zone tree — visit the root, then recurse over each child’s subtree in order. Name the frames alive at the moment Ambavane is visited, give the census the run prints, and state the deepest the call stack grows.',
            solution: [
              'Take the run’s opening: PREORDER on the whole tree visits HQ — the visit prints before any recursion — then opens its children loop and calls PREORDER on West’s subtree.',
              'So, the dive: that call visits West, then calls PREORDER on Ambavane’s subtree — three frames alive: the whole tree’s frame waiting on child 1 of 3, West’s frame waiting on child 1 of 3, and Ambavane’s own frame.',
              'Now, the leaf: Ambavane owns no children, so its call prints its visit and returns at once, popping its frame; West’s loop resumes, and Bhorgiri and Cheladi each run as a one-frame visit and return; West’s call returns and HQ’s loop moves to East, then North — the pattern repeating zone by zone.',
              'Check the print, name by name: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the pinned preorder, because the visit verb fires before the children loop at every frame.',
              'Hence the two censuses are one object — the recursion IS the walk read aloud — and the call stack, chapter 4’s clipboard again, peaks at three frames: root, zone, station, the tree being two deep.',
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
            q: 'The endpoints census. For each of the three walks on the zone tree, name the first and the last node of the census and justify each choice in one clause; then answer the examiner’s standing question: which walks must open at the root, and which must close there?',
            solution: [
              'Take the preorder: it opens at HQ — the root is visited before any recursion begins — and it closes at Hadshi, because the walk commits to each subtree as a block and the last block it enters is North’s, whose last child is Hadshi: follow the last-child road from the root and you land on the census’s final name.',
              'So, the postorder: it opens at Ambavane — children print before parents, so the census’s first name is a leaf, and the first child-order leaf in the tree is West’s first station — and it closes at HQ, because every other node precedes the root and the root is the final print.',
              'Now, the level order: it opens at HQ — the ring starts holding the root alone — and it closes at Hadshi, the last node of the deepest level in sibling order: the last to enter the ring is the last to leave it.',
              'Check the pairings: two walks open at the root — the preorder and the level order, one diving, one spreading — and one walk closes at the root: the postorder, whose rule holds every parent after its children.',
              'Hence the examiner’s law: opening at the root belongs to the preorder and the level order on any tree; closing at the root belongs to the postorder alone — and the shared closing name Hadshi, which this tree’s preorder and level order also happen to end on, is this shape’s coincidence, not a general law.',
            ],
            answer:
              'Preorder: HQ … Hadshi — the root first, the last-child road last. Postorder: Ambavane … HQ — the first child-order leaf first, the root last. Level order: HQ … Hadshi — the ring’s first resident first, the deepest level’s last node last. Preorder and level order must open at the root; the postorder alone must close there.',
          },
        ],
      },
    ],
  },
]
