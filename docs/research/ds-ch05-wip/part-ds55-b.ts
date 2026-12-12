import type { Block } from '../../../src/data/library/types'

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
    text: 'The idea is one sentence long, and every later paragraph of this lesson is its consequence: aim each null right link at its node’s inorder successor, and aim each null left link at its inorder predecessor. The successor and predecessor are roster neighbours — the names adjacent in the sorted sequence, the very objects lesson 5.3 defined when it named the inorder successor as the right subtree’s leftmost node, the stand-in a two-child delete promotes. Threading simply refuses to let that adjacency live only in the walk’s computation: it welds the adjacency into the tree’s own fields. After threading, the tree carries two orders at once — the parent-and-child order in its child links, and the sorted-roster order in its threads — and the empty seats have become signposts.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE THREADED BINARY TREE — null links re-aimed at the neighbours',
    text: 'A binary tree is threaded when its null links have been replaced by threads: every null right link points at the node’s inorder successor, and every null left link at its inorder predecessor. The full version — both sides threaded — is the doubly threaded tree, and it is this lesson’s witness; variants that thread only the right links are the single-threaded or right-threaded trees, cheaper by half and one-directional. Two special links exist because the sorted order has two ends: the first name’s left link and the last name’s right link have no neighbours to point at, and the classic design aims them at a header node that anchors the ring. Threads are drawn dashed in this book’s figures, child links solid — the drawing convention the tag field of the next section must make machine-readable.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'thread', def: 'A null link re-aimed at a sorted-roster neighbour: the threaded version of a field that used to point at nothing.' },
      { term: 'successor thread', def: 'A null right link aimed at the node’s inorder successor — the next name in the sorted roster; drawn dashed amber in this lesson’s figures.' },
      { term: 'predecessor thread', def: 'A null left link aimed at the node’s inorder predecessor — the previous name; drawn dashed violet.' },
      { term: 'fully threaded tree', def: 'The doubly threaded variant: both null links threaded at every node, so the roster walks forward on the right threads and backward on the left.' },
      { term: 'right-threaded tree', def: 'The single-threaded variant: only the null right links become threads, the left links keep their nulls — one direction of walking, half the conversion.' },
      { term: 'header node', def: 'The one extra record the classic design seats outside the roster: the first name’s left thread and the last name’s right thread aim at it, closing the sorted order into a ring.' },
    ],
  },

  {
    kind: 'para',
    text: 'Count what the conversion costs, and the answer is the census-taker’s favourite: nothing was added, nothing removed, only aims changed. The roster tree carried sixteen null links before; it carries sixteen threads after — eight successor threads riding in the leaves’ right fields, eight predecessor threads in their left fields — and every one of the sixteen rides in a field the tree was already paying for. This is the thread idea’s elegance, and it deserves to be said plainly: the plain tree of lesson 5.3 and the threaded tree of this lesson hold byte-for-byte the same number of link fields. What changed is that sixteen of the thirty aims moved from “nothing” to “the neighbour” — the register was renting thirty fields and using fourteen, and now all thirty point somewhere: fourteen at children, fourteen at adjacent names, two at the head.',
  },

  {
    kind: 'table',
    caption: 'The thread census of the roster tree — each of the eight leaves holds two threads, listed with the name each aims at. Fourteen threads cross the interior gaps of the sorted roster; the two end threads — 41207’s left and the last leaf’s right — anchor at the head. The pinned leaves are named; the five unpinned roster numbers stand in their sorted places.',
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
    text: 'Read the census table for its surprises, because two of them are standing examination questions. First, a thread can point at the node’s own parent: Indrayani’s right thread aims at 46546, who is also her parent, and Kiran’s left thread aims at 46546, his parent too — parentage and adjacency are different relations that sometimes land on the same node, and only the tag field of the next section tells the machine which is which. Second, a thread can climb the whole tree: the unpinned leaf at 43952’s right holds a successor thread aimed at the root 45264, three levels up. Threads do not respect the parent-child geometry at all; they respect only the sorted roster. That is the drawing convention’s whole job — solid edges for the family, dashed curves for the order — and any dashed curve in an examination figure can be checked by exactly one test: it must aim at the adjacent name.',
  },

  {
    kind: 'para',
    text: 'The two end threads deserve their own paragraph, because the sorted order has exactly two ends and the tree must say something with them. The first name in the roster — Abhay’s 41207 — has no predecessor, so his left thread has no neighbour to aim at; the last name — the unpinned leaf at 49110’s right — has no successor. The classic answer, from the idea’s first report, is the header node: one extra record, not a booking at all, seated beside the register. The first name’s left thread aims at the head and the last name’s right thread aims at the head, so the threads close the sorted roster into a ring — start at the head, follow successors all the way around, and the walk returns to the head and stops. The header costs one record and buys the walk a starting gun and a finish line in the same field, which is why the design has kept it since 1960.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Thread the tree — the eight right links named',
    steps: [
      'Take the leaves in sorted order, starting at the first name: 41207’s right link is null, and his successor is the roster’s second name, 41538 — who is also his parent. Thread one aims there, one storey up.',
      'So, the unpinned leaf beside him, the roster’s third name: its successor is the fourth name, 42640, two storeys above — thread two climbs out of the leaf storey to the level-1 node.',
      'Now, the pair under 43952, the roster’s fifth and seventh names: their successor threads aim at the sixth name 43952 — their own parent — and at the eighth name 45264, the root, three storeys up.',
      'Check the right half the same way: 45905’s successor is 46546, her parent; 47187’s is 47828, two storeys up; and the unpinned pair under 49110 aim at 49110 and, for the roster’s last name, at the head.',
      'Hence the eight successor threads, and the eight predecessor threads are the same census mirrored at the same leaves: sixteen threads in all — fourteen across the interior gaps, two anchored at the head — with not one field added to the register.',
    ],
    answer: 'The eight successor threads: 41207 → 41538, the unpinned leaf at 41538’s right → 42640, the leaf at 43952’s left → 43952, the leaf at 43952’s right → 45264, 45905 → 46546, 47187 → 47828, the leaf at 49110’s left → 49110, and the leaf at 49110’s right → the head.',
  },

  {
    kind: 'para',
    text: 'The conversion is done, and the payoff can be stated before it is walked. The inorder successor — the object lesson 5.3’s delete had to hunt for through the right subtree, and the object the recursive walk re-derives every time it climbs — is now one field away from every node whose right link is a thread. Seven of the roster’s fifteen names sit at leaves whose right links are threads, and for every one of them the question “what comes next?” is pre-computed. For the rest, the successor is still a small hunt — right, then left while the left link is a child — but even that hunt now runs on links that never say null before the answer is found. The next section walks the whole roster this way: no stack, no recursion, nothing in hand but the current node.',
  },

  { kind: 'heading', text: 'The stackless walk — the successor one hop away' },

  {
    kind: 'para',
    text: 'Price the old walk first, because the new one is priced against it. The recursive inorder of lessons 5.1 and 5.2 is three lines of beautiful brevity — walk the left subtree, visit the node, walk the right subtree — and its memory is invisible in the three lines: every call pushes a frame onto the call stack, chapter 4’s LIFO discipline, and each frame stays alive until the subtree it was called on is finished. On the roster tree the recursion stands at most four frames deep — one per level — while it works; on a tree of height h it borrows O(h) memory, frame upon frame, and the walk’s brevity is bought entirely on that credit. The threaded walk refuses the credit. It holds one node pointer, borrows nothing, and lets the tree itself remember everything the stack used to hold.',
  },

  {
    kind: 'para',
    text: 'The rule that replaces the stack is the successor rule, and it is lesson 5.3’s hunt in miniature. From any node, ask the right link one question: thread or child? If thread — follow it: one hop, and the walk stands on the successor, pre-paid. If child — the successor is the leftmost node of the right subtree: step right once, then follow left child links while they are child links, and the node where the left link turns thread is the answer. On the threaded roster tree both payments are visible in one breath: from 45905 the successor 46546 is one thread hop, because her right link is a thread; from the root 45264 the successor 45905 is three child hops — right to 47828, left to 46546, left to 45905 — because the root’s right link is a child. The rule never asks where the walk came from, which is the stack’s whole job; the sorted order has been welded into the links, and the links do the remembering.',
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
    caption: 'The stackless walk, hop by hop — every visit of the balanced roster tree, the kind of link the walk read, and the advance it paid. Seven advances ride threads (T, one hop each); seven ride descents (D, the hop count marked); the last thread wraps to the head and closes the walk.',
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
    caption: 'The threaded roster tree: the fourteen child edges solid, the sixteen threads as dashed curves — amber successor threads climbing from each leaf’s right link to the next name, violet predecessor threads from each left link back to the previous name, and the two end threads wrapping to the head that closes the ring. The lane below walks the fifteen visits in order with every advance marked: T for a one-hop thread, D with its hop count for a descent; the panel carries the census — 15 visits, 7 thread hops, 7 descents costing 11 hops, the 3-hop opening walk, zero frames.',
    svg: ds55ThreadWalkSvg(),
  },

  {
    kind: 'para',
    text: 'Read the walk’s ledger from the table and the figure together. Fifteen visits, one per name, the sorted roster aloud. Fourteen advances between names plus the terminal hop: seven thread hops — the one-hop advances the threading bought — and seven descents costing eleven hops between them, the longest the root’s three-hop descent to 45905. Add the opening leftmost walk, three hops, and the whole walk has taken twenty-two pointer steps while consulting no memory but its own current node. Compare the recursion: the same fifteen visits, the same O(n) walking — the threads never promised to shorten the walk — but up to four live frames of borrowed memory against none. What threading bought is not speed but independence: the tree now walks itself unaided, and the stack of chapter 4 is not needed for the roster’s own census.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The walk around Indrayani’s seat — thread, descent, thread',
    steps: [
      'Take the walk at visit 9: it has just spoken 45905 — Indrayani’s booking — and asks her right link the one question, thread or child. Her right link is a thread aimed at 46546: the advance is one hop, and visit 10 speaks 46546.',
      'So, at visit 10 the question goes to 46546’s right link: a child link aimed at 47187 — the descent payment fires. Go right, then left while the left link is a child: 47187’s left link is itself a thread, so the descent ends at once — one hop, and visit 11 speaks Kiran’s 47187.',
      'Now, at visit 11 the question goes to 47187’s right link: a thread aimed at 47828 — one hop, and visit 12 speaks 47828. Three visits, three advances, two kinds of payment, and no stack consulted at any point.',
      'Check the same stretch on the recursion: after visiting 45905 the recursive walk must climb back through its frames — 46546’s, then 47828’s — before it can speak either of them; the threaded walk simply reads the answer from the link.',
      'Hence the stackless census on this stretch: thread, descent, thread — one hop, one hop, one hop — with the successor never more than one question away.',
    ],
    answer: 'From 45905: one thread hop to 46546, a one-hop descent to 47187, one thread hop to 47828 — three advances, three visits, no stack.',
  },

  {
    kind: 'equation',
    latex: '3 + 11 + 8 = 22',
    note: 'The walk’s pointer ledger on the balanced fifteen: the 3-hop opening walk, the 7 descents costing 11 hops between them, and the 8 thread hops — 7 between names plus the terminal hop to the head — twenty-two pointer steps for fifteen visits and zero frames.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the threads are, in one sentence',
    text: 'The threads are the recursion’s memory, moved into the tree. Every frame the recursive inorder pushed — “I am 47828, come back to me when the left subtree is done” — existed to answer one question the walk would ask later: where do I go next? The threading answers that question permanently, in advance, in fields that were pointing at nothing: the successor from every leaf’s right link, the predecessor from every leaf’s left. Lesson 5.3’s two-child delete hunts the successor down the right subtree’s leftmost path; on the threaded tree that hunt is pre-paid at every node, and the predecessor hunt — the reverse audit the desk runs at day’s end — is pre-paid too. The doubly threaded tree walks the roster forward and backward with the same single pointer.',
  },

  {
    kind: 'para',
    text: 'One question remains before the lesson can honestly call itself complete, and it is the machine’s question rather than the mathematician’s. The walk’s one question — thread or child? — has been answered so far by looking at the drawing, where this book draws threads dashed and children solid. Memory has no dashes. A child link and a thread are both pointers aimed at nodes — 46546’s left field aims at 45905 as a parent’s child link, and 45905’s right field aims back at 46546 as a thread, identical machinery, opposite meanings — and if the machine cannot tell them apart, the successor rule fires the wrong payment and the walk leaves the sorted roster. The next section installs the smallest possible answer: one bit per link, thirty bits on the roster — the tag census.',
  },
]
