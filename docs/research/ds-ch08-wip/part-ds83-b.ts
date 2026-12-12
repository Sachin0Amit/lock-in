import type { Block } from '../../../src/data/library/types'

/* Seat 8.3 — “Traversals as Structure Discipline”. Part B: the MIDDLE
   third of the lesson: THE DFS — the stack’s discipline (C03: the walk
   from Ambavane is one unbroken eight-station corridor, Ambavane →
   Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane,
   seven descents = V − 1 tree edges, four scanned-only tracks), the
   recursive algorithm, the stack’s ledger table, the DFS walk figure,
   Illustration 2, the depth-first misreads — then THE ORDER HONESTY
   (C04): one reach, two orders, the linear bill derived
   (V + 2E = 8 + 22 = 30 touches, Θ(V + E)), the comparison table and
   the order-honesty theorem. */

export const blocks83b: Block[] = [
  { kind: 'heading', text: 'Depth-first — the stack’s discipline' },

  {
    kind: 'para',
    text: 'Chapter 5 built the stack and then let it disappear into a syntax: recursion is a program calling itself, and the machine’s quiet bookkeeping — push a frame, run it, pop the frame — was the whole machinery underneath. Depth-first search is chapter 5’s recursion pointed at a graph. The walk stands inside one station’s frame, reads that station’s list, and takes the first fresh neighbour it finds — not as a place to remember for later, but as the very next place to be: it calls itself there. From that new frame the same rule applies immediately, before any of the first station’s remaining neighbours are even glanced at. The discipline is not a policy of preferring depth; it is the total absence of a reason to return. The walk returns only when the thread in hand has no fresh neighbour left, and not one step sooner.',
  },
  {
    kind: 'para',
    text: 'The marking discipline moves with the temperament. In the queue’s walk a station was marked at the door of the ring, on entry; in the stack’s walk a station is marked at the push — the moment the walk descends into it, which is the moment it is first touched. The difference sounds cosmetic and is not. Mark at the pop instead, and a station sitting in several lists could be pushed several times: Fagane sits in three lists on this map — Ambavane’s, Ekveera’s and Ghodegoan’s — and only the push-time stamp guarantees that the first list to reach it wins and the others find it seen. The pop, when it comes, is the finish: a station whose list is fully scanned is done, its frame leaves the stack, and the walk resumes in the caller’s frame exactly where it left off — with the next entry of the caller’s list.',
  },
  {
    kind: 'algorithm',
    title: 'Depth-first search — the stack’s walk (recursive form)',
    lines: [
      { code: 'DFS-WALK(u):', note: 'called once on the source — Ambavane — and then only on fresh neighbours.' },
      { code: '  mark u · record u', note: 'marking at the push: the visit number is stamped on the way down.' },
      { code: '  for each neighbour v of u, in u’s list order:', note: 'the same 22 entries, the same order as the queue’s walk — only the service law differs.' },
      { code: '    if v is unmarked: DFS-WALK(v)', note: 'the descent — the deepest fresh turn is always taken at once.' },
      { code: '  return to the caller', note: 'the pop: u’s list is done; the walk backtracks only when no fresh neighbour remains.' },
    ],
    note: 'On the pinned lists from Ambavane the recursion pushes eight frames and never pops before the last push — the whole network in one corridor; 8 visits, 22 scans, $\\Theta(V + E)$.',
  },
  {
    kind: 'para',
    text: 'The engine has run the stack’s walk over the same pinned lists, and the ledger below records it frame by frame: each visit is a push, the move that caused it is a descent into a fresh neighbour, and the stack underneath is printed bottom to top. Read the visit column first and keep your finger on the stack column — the two together are the recursion made visible.',
  },
  {
    kind: 'table',
    caption: 'The stack’s ledger — the DFS walk from Ambavane traced frame by frame, engine-verified (C03). Letters: A Ambavane · B Bhorgiri · C Cheladi · D Dhamane · E Ekveera · F Fagane · G Ghodegoan · H Hadshi. The pops — Fagane, Ghodegoan, Hadshi, Cheladi, Ekveera, Dhamane, Bhorgiri, Ambavane, in that order — all come after the eighth visit.',
    head: ['Visit', 'The move — a descent into a fresh neighbour', 'The stack underneath (bottom → top)'],
    rows: [
      ['1', 'Ambavane — the source frame; its list begins Bhorgiri', 'A'],
      ['2', 'descend Ambavane → Bhorgiri: the first fresh entry of Ambavane’s list', 'A · B'],
      ['3', 'descend Bhorgiri → Dhamane: Ambavane seen, Dhamane fresh', 'A · B · D'],
      ['4', 'descend Dhamane → Ekveera: Bhorgiri seen, Ekveera fresh', 'A · B · D · E'],
      ['5', 'descend Ekveera → Cheladi: Dhamane seen, Cheladi fresh', 'A · B · D · E · C'],
      ['6', 'descend Cheladi → Hadshi: Ambavane and Ekveera seen, Hadshi fresh', 'A · B · D · E · C · H'],
      ['7', 'descend Hadshi → Ghodegoan: Cheladi seen, Ghodegoan fresh', 'A · B · D · E · C · H · G'],
      ['8', 'descend Ghodegoan → Fagane: Dhamane and Hadshi seen, Fagane fresh — the eighth frame', 'A · B · D · E · C · H · G · F'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The DFS walk from Ambavane on the maintenance map: the seven accent descents form the corridor Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane, visit numbers 1 through 8 stamped at the stations; the four dashed tracks — Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan and Ekveera–Fagane — are scanned, never descended. The strip below shows the stack at visit 8: all eight frames, the whole network in one corridor — V − 1 = 7 tree edges inside the 11-track network.',
    svg: ds83DfsWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Read the walk’s shape before its details, because the shape is the surprise. The eight visits are eight pushes and nothing else: between visit 1 and visit 8 the stack never pops, never doubles back, never hesitates. The corridor runs Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane — seven descents through all eight stations, the entire network walked in one unbroken thread, because the pinned lists happened to offer exactly this: each station’s first fresh entry led onward until every station had been pushed. The deepest moment is therefore not in the middle of the walk but at its end — visit 8 finds all eight frames on the stack at once, the whole map held inside one recursion. A queue that never held more than four stations produced this walk’s level-headed twin; a stack that held all eight produced this one. The containers’ widths are the disciplines made visible.',
  },
  {
    kind: 'para',
    text: 'The seven descents deserve their own reading, because they are not merely the walk’s history — they are a structure the walk hands back. No station is descended into twice, so the descents form a tree: every station except the source is entered exactly once, through exactly one track, from exactly one parent. Seven tracks carry the walk; the remaining four of the map’s eleven — Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane — are scanned but never ridden down, their turns coming only as the recursion unwinds. And the count seven is no accident: V − 1, the tree law of chapter 5, resurfacing inside the graph. A connected graph on V stations always contains such a tree — the walk’s descents find one — and the tracks the walk does not ride are exactly the graph’s freedom over the tree: the cycles that made this chapter necessary, measured out at four tracks on this map.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The stack’s walk from Ambavane, read frame by frame',
    steps: [
      'Take the source under the deepest-first rule: Ambavane is pushed and marked (visit 1), and the walk reads its list for the first fresh entry — Bhorgiri.',
      'So, the plunge builds one descent at a time: Bhorgiri (visit 2), whose only fresh neighbour is Dhamane; Dhamane (visit 3), whose first fresh entry is Ekveera; Ekveera (visit 4), whose first fresh is Cheladi; Cheladi (visit 5), whose fresh is Hadshi; Hadshi (visit 6), whose fresh is Ghodegoan.',
      'Now, at Ghodegoan (visit 7) the list reads Dhamane — seen; Fagane — fresh; Hadshi — seen: the walk descends to Fagane (visit 8), and the stack now holds A · B · D · E · C · H · G · F — all eight stations, the deepest moment arriving at the last visit.',
      'Check the pops: after visit 8 no fresh station remains anywhere, so the frames finish in reverse — Fagane, Ghodegoan, Hadshi, Cheladi, Ekveera, Dhamane, Bhorgiri, Ambavane — and the four tracks scanned on the way back up (Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane) were never descended through.',
      'Hence the order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one unbroken corridor of seven descents, V − 1 tree edges, chapter 5’s tree law resurfacing inside the graph.',
    ],
    answer: 'The stack’s walk: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — eight pushes, no pop before the last, and seven descents forming a spanning tree.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three depth-first misreads, named before they cost marks',
    text: 'First, deepest is not farthest. The discipline takes the newest thread, not the globally farthest station: visit 5, Cheladi, sits one hop from the source, taken mid-corridor because it is Ekveera’s first fresh entry — while a farthest-first rule would have gone hunting elsewhere and produced someone else’s walk entirely. Second, the walk follows the lists, not the degrees. Dhamane’s fresh options at visit 3 are Ekveera and Ghodegoan (Bhorgiri is seen), and the walk takes Ekveera because Dhamane’s list offers Ekveera first; a highest-degree-neighbour rule is nobody’s traversal. Third, marking must happen at the push, not the pop. Fagane sits in three lists — Ambavane’s, Ekveera’s and Ghodegoan’s — and only the stamp at first touch guarantees that the later scans, Ekveera’s and Ambavane’s, find it seen; mark at the pop and the same station can ride the stack twice. The honest slogan: depth-first is a discipline of the thread, not a ranking of the map.',
  },

  { kind: 'heading', text: 'The order honesty — one reach, two disciplines, one bill' },

  {
    kind: 'para',
    text: 'Set the two walks side by side and the first honesty is reach: both orders contain all eight stations, and they must — reachability is a property of the map (one component, every station reachable from every other), and any complete traversal records exactly the reachable set, whichever container serves it. The second honesty is order, and it is a standing indictment of any claim that the orders should agree: they differ from the second visit onward. The queue prints Bhorgiri, Cheladi, Fagane before any level-2 station appears; the stack prints Bhorgiri, Dhamane, Ekveera before it ever returns to level 1’s Cheladi — and Fagane, third in the queue’s order, is the stack’s last visit of all. Same reach, same eight visits, two sequences — because the sequences are written by the containers, and the containers disagree about fairness: the ring serves the oldest waiter, the stack serves the newest arrival.',
  },
  {
    kind: 'para',
    text: 'The third honesty is the bill, and it is the same bill twice. Count what either walk does: it visits each station once — marking at first touch forbids seconds — and it scans each station’s list exactly once, during that station’s single visit. The lists hold the handshake’s 22 entries in all — lesson 8.1 pinned the degree census 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11, and lesson 8.2 stored exactly those entries — so the scans total 22 for the queue’s walk and 22 for the stack’s walk alike. The container changes the order of the work, never the amount of it: both walks are linear in the network itself, and the derivation below turns the count from an observation into a theorem.',
  },
  {
    kind: 'derivation',
    title: 'The linear bill — why both walks cost V + E',
    statement: 'On the adjacency-list map, the queue’s walk and the stack’s walk from any single source each finish in time linear in the network itself.',
    steps: [
      {
        label: 'Count the visits',
        formula: 'V = 8',
        explanation: 'Marking at first touch means a station is recorded once and never touched again — the walk records exactly V visits, eight on the maintenance map, whichever container serves the frontier.',
      },
      {
        label: 'Count the scans',
        formula: '2E = 22',
        explanation: 'Each visit scans that station’s list once, and the lists hold the handshake’s 22 entries in all — the entire walk reads each of the 22 entries exactly once.',
      },
      {
        label: 'Price a scan',
        explanation: 'One entry scan is one pointer step and one three-state test — constant work, for the ring and the stack alike.',
      },
      {
        label: 'Sum the touches',
        formula: 'V + 2E = 8 + 22 = 30',
        explanation: 'The total work is the eight markings plus the twenty-two scans — thirty constant-sized touches, the same count for the queue and the stack.',
      },
    ],
    result: 'Both walks are $\\Theta(V + E)$: every station touched once, every track’s two entries scanned once — the disciplines differ in order, never in bill.',
  },
  {
    kind: 'formula',
    name: 'The traversal bill',
    latex: 'T_{\\text{walk}} = \\Theta(V + E)',
    note: 'On the adjacency lists — the house this chapter chose at 8.2 for its 22 entries against the matrix’s 64 cells; a matrix-based walk would scan all 64 cells instead, $\\Theta(V^2)$, and on a sparse map that is the difference between 30 touches and 64.',
  },
  {
    kind: 'table',
    caption: 'One reach, two disciplines, one bill — the comparison on a plate (C01, C03, C04).',
    head: ['', 'The queue’s walk (BFS)', 'The stack’s walk (DFS)'],
    rows: [
      ['the service law', 'the oldest waiter first — first in, first out', 'the newest discovery first — last in, first out'],
      ['the container', 'chapter 4’s ring queue', 'chapter 5’s call stack — recursion itself'],
      ['the order from Ambavane', 'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan', 'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane'],
      ['the shape of the walk', 'level by level: 1, then 3, then 4 — the whole map within two hops', 'one eight-station corridor — all eight frames on the stack at visit 8'],
      ['the frontier census', 'levels — the hop-distance table', 'the walk tree — 7 descents, V − 1'],
      ['the bill', '8 visits + 22 scans — Θ(V + E)', '8 visits + 22 scans — Θ(V + E)'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE ORDER HONESTY — same reach, same bill, two orders',
    text: 'Both walks from Ambavane record all eight stations — the reachability is the map’s, not the container’s — and both touch each station once and each of the 22 list entries once: 8 visits + 22 scans, $\\Theta(V + E)$ (C04). What differs is the order, and only the order: the queue prints Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan; the stack prints Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. The difference is structural, not cosmetic. The first order is a distance table read aloud — levels 0, 1, 1, 1, 2, 2, 2, 2, each band completed before the next. The second is a call sequence read aloud — one unbroken corridor eight frames deep, with level 1’s Cheladi visited fifth and Fagane last. When an examination asks which walk produced an order, it is asking which of these two reports the order is.',
  },
  {
    kind: 'para',
    text: 'So the honesty census stands: one reach, two orders, one bill. What remains is to take the census seriously as structure — to ask not merely what the walks cost or in what order they print, but what each one knows when it is done. The answer is the lesson’s title claim. These traversals are not bookkeeping at all: each is a container computing a census of the map while it walks — and the final section reads the two censuses out loud.',
  },
]
