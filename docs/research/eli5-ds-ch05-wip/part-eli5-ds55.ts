import type { Lesson } from '../../src/data/library/types'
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
    text: 'Lesson 5.4 closed on a number hiding in plain sight, and this lesson exists to spend it. The AVL register had done its work: the fifteen-PNR roster, inserted in sorted order — the arrival that once built a spine of height 14 — stood balanced at height 4, every balance factor inside the band, the arrival order stripped of its power over the shape. And yet the closing ledger counted what the balance had not touched: sixteen null links, every one a pointer field paid for in full and aimed at nothing. Lesson 5.2 had seen the waste first — every leaf wastes two links, it admitted, and a tree full of leaves wastes plenty — and promised that lesson 5.5 would put those wasted links to work. This is that lesson, and the work it performs is older than the AVL itself: an idea from 1960 that turns the tree’s emptiest fields into its most useful ones.',
  },

  {
    kind: 'para',
    text: 'The idea deserves its own arc, because the threaded binary tree is a named structure of the register, not a footnote to balance. First the waste must be measured honestly — a census, in this book’s habit, with a law attached: a binary tree with n nodes carries exactly n + 1 null links, and the roster tree’s sixteen will be counted twice, once by arithmetic and once by looking. Then the conversion: the null links become threads, each aimed at a neighbour in the sorted roster. Then the payoff: the inorder walk — the walk that prints the roster sorted — runs with no stack and no recursion at all, because the tree now carries the answer to “what comes next?” in the very fields that used to say nothing. And then the honest bill: the tags, a small census of bits that tells a child link from a thread, and the heavier insert that threading charges. The examination register names the whole design, and this lesson closes by reading that register.',
  },

  {
    kind: 'para',
    text: 'Set the scene with the witness this lesson will carry throughout: the median-first roster tree of lesson 5.3, the balanced build with Harsh’s 45264 at the root, standing at the perfect height 3 — one root, two children, four grandchildren, eight leaves, the fifteen PNRs seated exactly. Lesson 5.4’s AVL build of the same roster stood one level taller at height 4, and the two trees make the coming point together: perfect or merely balanced, both carry the same sixteen null links, because the null census belongs to the node count and never to the shape. The desk’s register is about to be audited link by link, and the audit’s first finding is stark: of the thirty pointer fields the desk pays for, fourteen carry children and sixteen buy nothing at all.',
  },

  { kind: 'heading', text: 'The wasted-pointer census — sixteen empty seats' },

  {
    kind: 'para',
    text: 'Count the way the census-taker counts: by fields, not by nodes. Lesson 5.2 pinned the record — every binary-tree node carries two links, a left and a right, each either aimed at a child or null. Fifteen nodes therefore carry fifteen times two, thirty links in all: that is the whole inventory, and every question about links is a question about how these thirty are spent. The tree law of lesson 5.1 prices the children: every node except the root is the child of exactly one node, and each parent-child bond is one link — so exactly fourteen of the thirty are child links, no more and no fewer. The remaining sixteen are the null links, the fields that point at nothing, and the ledger closes itself: 30 − 14 = 16, which is n + 1 at n = 15.',
  },

  {
    kind: 'derivation',
    title: 'The null census — why n + 1, exactly',
    statement: 'A binary tree with n nodes carries exactly n + 1 null links. The derivation uses only two laws this book has already pinned: the two-link record of lesson 5.2 and the tree law of lesson 5.1.',
    steps: [
      { label: 'The field census', formula: '2n', explanation: 'Lesson 5.2’s record: every node carries a left link and a right link, used or not — n nodes own 2n link fields, and the roster tree owns 30.' },
      { label: 'The tree law prices the children', formula: 'n - 1', explanation: 'Every node except the root is the child of exactly one node, and one bond is one link — so exactly n − 1 fields are child links. No child is pointed at twice, and no parentless node exists but the root.' },
      { label: 'Subtract', formula: '2n - (n - 1) = n + 1', explanation: 'Each field is either a child link or a null — there is no third kind — so the nulls are the remainder: 2n − (n − 1) = n + 1, which reads 16 at n = 15.' },
      { label: 'The leaf census confirms', formula: '8 \\times 2 = 16', explanation: 'On the perfect tree every null belongs to a leaf, and each of the eight leaves owns two — 8 × 2 = 16, the same count reached without any arithmetic at all.' },
    ],
    result: 'A binary tree with n nodes carries exactly n + 1 null links — the roster tree’s fifteen nodes carry sixteen, whether the tree stands perfect at height 3, AVL-balanced at 4, or degenerate at 14.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE NULL CENSUS — n + 1 null links, whatever the shape',
    text: 'The count is shape-blind. The perfect tree holds its sixteen nulls in eight leaves, two apiece. The AVL build of the same roster, one level taller, still holds sixteen — its internal nodes own nulls too, so the leaf census alone no longer suffices, but the link arithmetic does. Even the degenerate spine — fifteen nodes in a right-hand column — holds sixteen: fifteen null left links down the column and one null right link at the bottom. The census belongs to the node count because the two laws that derive it do: the record is two fields per node, the tree law is one parent per non-root, and neither law ever asks about the shape.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'null link', def: 'A link field that points at nothing — lesson 5.2’s empty seat, lesson 5.3’s gap verdict: where every failed search ends and every insert grafts.' },
      { term: 'the null census', def: 'The law that a binary tree with n nodes carries exactly n + 1 null links: 2n fields, n − 1 of them spent on children, the remainder null.' },
      { term: 'wasted pointer', def: 'The register’s name for a null link before this lesson converts it: a field paid for — it occupies the record like any pointer — and aimed at nothing.' },
      { term: 'the link ledger', def: 'The accounting identity 2n = (n − 1) + (n + 1): every one of the 2n fields is either one of the n − 1 child links or one of the n + 1 nulls.' },
    ],
  },

  {
    kind: 'para',
    text: 'Now look at the tree until the sixteen are visible as objects rather than a number. The figure below draws the balanced roster tree with every null link marked: each of the eight leaves sends out two short dashed stubs ending in open squares — the empty seats — and the seven internal nodes send out none, because on the perfect build every internal node owns two children. The drawing makes the waste spatial: the tree’s entire bottom storey is rimmed with empty pointers, two per leaf, more nulls than there are leaves and one more null than there are nodes. The panel beneath the tree carries the arithmetic — the field census, the tree law, the subtraction — so that the eye and the ledger tell one story.',
  },

  {
    kind: 'figure',
    caption: 'The wasted-pointer census: the balanced roster tree of lesson 5.3 — root 45264, height 3, eight leaves — with all sixteen null links drawn as dashed stubs ending in open squares, two in every leaf; the census panel derives 2n − (n − 1) = n + 1 = 16 from the field census and the tree law, and names the spine’s share: fifteen left nulls plus one right null, the same sixteen.',
    svg: ds55NullCensusSvg(),
  },

  {
    kind: 'para',
    text: 'The census rewards one more reading, because it explains where the nulls are allowed to sit — and therefore what they can mean. A null link always hangs where a child could have stood: under Indrayani’s 45905 there is a left-shaped empty seat and a right-shaped one, and lesson 5.3 already taught the desk to read them as gap verdicts — the failed search for the absent 46000 ended at her null right link, and the insert that re-registered that booking grafted at exactly that seat. So every null link names a gap in the sorted roster: the seat under 45905’s right link is the gap between her name and whatever name follows hers. Sixteen nulls, sixteen gaps — and the next paragraph counts the roster’s gaps to check that the two censuses agree.',
  },

  {
    kind: 'para',
    text: 'Count the gaps in a sorted list of n names. There are n − 1 gaps between adjacent names — fourteen on the roster — and two ends: the gap before the first name and the gap after the last. Fourteen plus two is sixteen, which is n + 1: the null census again, reached from the far side. The correspondence is exact, and it is the deepest sentence in this lesson: every null link sits at one gap of the sorted roster, and every gap of the sorted roster sits under exactly one null link. The tree’s emptiest fields are, position by position, the sorted order’s own landmarks — and the whole idea of threading is to make that correspondence literal by aiming each null across its gap at the name on the other side.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The empty seats are the sorted order’s landmarks',
    text: 'Set the two censuses side by side. The link census: 2n fields, n − 1 children, n + 1 nulls. The order census: n names, n − 1 interior gaps, 2 ends. Both land on n + 1, and not by coincidence — each null link occupies one gap position, and each gap position is one null link. When the next section threads the tree, the thread from a null link will point across its gap at the adjacent name: fourteen threads between neighbours, and the two end threads anchored at the walk’s head. The waste and the order are the same sixteen objects, read two ways.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Count the sixteen nulls on the balanced roster tree',
    steps: [
      'Take the census level by level, top down: the root 45264 owns two children and no nulls; the level-1 pair, 42640 and 47828, own two children each and no nulls; the level-2 four — 41538, 43952, 46546 and 49110 — own two children each and no nulls: seven internal nodes, fourteen child links, and not one null yet.',
      'So, the bottom storey: the eight leaves — Abhay’s 41207, the unpinned leaf beside him, the two unpinned leaves under 43952, Indrayani’s 45905, Kiran’s 47187, and the two unpinned leaves under 49110 — own no children at all, and each owns two links: two nulls apiece.',
      'Now, multiply: 8 × 2 = 16 null links on the leaf storey, and the arithmetic agrees — 2 × 15 = 30 fields, minus the 14 child links the tree law demands, leaves 16.',
      'Check the gap census too: the sorted roster’s fifteen names carry 14 interior gaps and 2 ends — 16 positions — and each sits under exactly one null link.',
      'Hence the census, stated three ways and true every time: sixteen nulls by the leaf count, sixteen by the link arithmetic, sixteen by the order’s own gaps — n + 1, the perfect tree wearing its waste evenly.',
    ],
    answer: 'The balanced roster tree carries 16 null links — two in each of its eight leaves — confirmed by the link ledger 30 − 14 = 16 and by the sorted roster’s 14 interior gaps plus 2 ends.',
  },

  {
    kind: 'para',
    text: 'The shape-blindness deserves its own witness, because examinations love to ask the census of a drawn tree, and the drawn tree is usually not perfect. Take lesson 5.3’s degenerate spine — the fifteen PNRs inserted in sorted order, every node one right child, height 14. Every node on that column owns a left link, and none of those left links is used: fifteen null left links. The deepest node also owns a right link, and it points at nothing: one null right link. Fifteen plus one is sixteen — the same census as the perfect tree, on a shape as unlike perfection as fifteen nodes can build. The AVL build at height 4 lands somewhere between, its nulls scattered through the levels, and its census is sixteen all the same. The null count is the tree’s fingerprint of count, not of shape — which is precisely why it can be relied upon as a law.',
  },

  {
    kind: 'formula',
    name: 'The null census',
    latex: '\\text{nulls} = 2n - (n - 1) = n + 1',
    note: 'A binary tree with n nodes carries exactly n + 1 null links — sixteen on the fifteen-PNR roster, perfect, AVL-balanced or degenerate alike. The link ledger closes: 2n fields, n − 1 child links, n + 1 nulls.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two classic null-census misreads',
    text: 'First, n − 1 is not the null census — it is the child census, the tree law’s edges; the nulls are what remains after the children are subtracted, and on the roster that is 16, not 14. A candidate who answers 14 to a null-count question has priced the edges and forgotten the empties. Second, “two nulls per leaf” is a perfect-tree fact, not a law: on the spine only the deepest node is a leaf, yet the nulls are still sixteen, living up and down the column — the leaf census works only when every null belongs to a leaf, which is exactly the perfect build. The safe road is the ledger every time: two fields per node, minus one child link per non-root, equals n + 1 nulls — the shape never enters the arithmetic.',
  },

  {
    kind: 'para',
    text: 'So the register stands at the question this lesson was named for. The desk pays for thirty link fields; fourteen carry children; sixteen point at nothing, and those sixteen sit — the gap census just proved it — at exactly the sorted roster’s sixteen gap positions. The recursive inorder walk, which prints that very roster, never consults the null links: it climbs and descends and borrows a stack to remember where it came from, while the answer it keeps re-deriving — where is the next name? — sits unasked in the empty fields. The next section performs the conversion the register has been waiting for since 1960: aim each null link across its gap, call the aim a thread, and let the tree answer its own walking questions.',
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
    text: 'The machine’s problem is indistinguishability, and it is worth seeing plainly before any bit is spent. A child link is a pointer aimed at a node; a thread is a pointer aimed at a node. On the threaded roster, 46546’s left field aims at 45905 as a parent’s child link, and 45905’s right field aims back at 46546 as a thread — identical machinery, opposite meanings, and no reading of the target can settle which is which, because sometimes adjacency and parentage coincide and sometimes a thread climbs three levels to the root. If the walk asks “thread or child?” of a field that cannot answer, the successor rule fires the wrong payment and the walk leaves the sorted roster. The threaded tree therefore tags every link with one bit: zero for a child link, one for a thread.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'tag', def: 'The one-bit mark that tells a child link from a thread: 0 for a child link, 1 for a thread. One tag per link — two per node.' },
      { term: 'LT (left tag)', def: 'The tag on a node’s left link: LT = 0 means the left field aims at a child, LT = 1 means it is a thread to the predecessor.' },
      { term: 'RT (right tag)', def: 'The tag on a node’s right link: RT = 0 means a child, RT = 1 a thread to the successor — the bit the stackless walk’s one question reads.' },
      { term: 'the five-field record', def: 'The threaded node: PNR, LT, left link, RT, right link — lesson 5.2’s record grown two bits, nothing more.' },
      { term: 'mixed node', def: 'A node owning one child link and one thread — the spine’s ordinary record: left thread running back up the column, right child running down it.' },
    ],
  },

  {
    kind: 'table',
    caption: 'The tag census on the two fifteen-node witnesses — the perfect roster tree and the degenerate spine. Both carry thirty tag bits; only the arrangement differs, exactly as both carried the same sixteen nulls.',
    head: ['The node owns', 'LT · RT', 'On the perfect tree', 'On the spine'],
    rows: [
      ['a left child and a right child', '0 · 0', '7 nodes — every internal node', 'none'],
      ['a left thread and a right child', '1 · 0', 'none — no mixed node anywhere', '14 nodes — the column’s ordinary record'],
      ['a left thread and a right thread', '1 · 1', '8 nodes — every leaf', '1 node — the deepest, the column’s end'],
    ],
  },

  {
    kind: 'para',
    text: 'The perfect tree’s census is all-or-nothing, and that is a property of the shape rather than of threading: a perfect tree’s nodes are either doubly internal — both fields children — or leaves — both fields null, and after conversion both threads. No perfect-tree node is mixed. The spine is the opposite census: fourteen of its fifteen nodes are mixed, a left thread running back up the column beside the right child that runs down it — and in the sorted direction the threaded spine is very nearly a doubly linked list, one hop each way along the column, the structure chapter 3 already owned. Fifteen nodes, two bits apiece, thirty bits in either arrangement — the tag census, like the null census before it, is a count the shape cannot change.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Read the tags — the perfect tree and the spine',
    steps: [
      'Take the perfect tree’s storeys top down: the root 45264, then 42640 and 47828, then the level-2 four — seven internal records, each owning two children, each reading LT 0, RT 0.',
      'So, the leaf storey: the eight leaves, from 41207 to the unpinned last — each owned two nulls before conversion, and each reads LT 1, RT 1 after: doubly threaded.',
      'Now, the spine: walk the column top down — every node but the deepest owns one right child and one left thread, LT 1, RT 0, fourteen times; the deepest owns two threads, LT 1, RT 1.',
      'Check the bit ledger both times: 15 nodes × 2 bits = 30 bits, and inside it the link ledger — 14 child links + 16 threads = 30 links, each link owning exactly the one bit that names it.',
      'Hence the census read honestly: the perfect tree spends its thirty bits with no mixing at all, and the spine spends the same thirty the same fourteen-and-sixteen way, arranged as a column of mixed records ending in one doubly threaded node.',
    ],
    answer: 'The perfect tree: 7 records at (0, 0) and 8 at (1, 1); the spine: 14 at (1, 0) and 1 at (1, 1) — thirty tag bits either way, one per link.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two classic threaded-tree misreads',
    text: 'First, a thread does not create a child: 45905’s right thread points at 46546, but that does not hang her under him a second time — she is already his left child by a child link, and the thread says successor, not daughter. Conversely, the unpinned leaf at 43952’s right holds a thread aimed at the root, and no one would read that as parentage. The tag, never the target, tells the kind — a figure drawn without tags is a figure that cannot be read. Second, the tag census is per link, not per threaded node: the seven internal nodes carry tags too, both reading 0, and a candidate who counts only the leaves’ tags arrives at 16 bits, not 30 — the machine asks its question at every link, so every link owns a bit.',
  },

  {
    kind: 'para',
    text: 'The tags also charge the write side, and the register should know the price before adopting the design. Lesson 5.3’s insert was a failed search plus one link write: the fresh booking grafts at the null link where its own search ended. But the threaded tree has no null links — the grafting seat is occupied by a thread, and that thread holds exactly the gap information this lesson built. So the threaded insert inherits: the fresh leaf’s thread on the gap side takes over the aim the old thread held, its other thread aims at its parent, the parent’s field re-aims at the fresh node, and the parent’s tag flips from thread to child. One link re-aimed has become a link re-aimed, a tag flipped and two threads set at birth — still a constant handful of writes, still O(h) once the search walk is paid, but no longer the plain tree’s single-write graft. The AVL’s rotations pay the same rent on the links they turn. The threaded tree is a structure that answers walking questions instantly and charges for every change of shape — that is the register’s honest trade.',
  },

  {
    kind: 'para',
    text: 'The full ledger, then, so this lesson’s idea is never mis-sold. The threads themselves are free — they ride in fields already paid for, sixteen aims moved from nothing to neighbours. The tags cost two bits per node, thirty on the roster — under four bytes for the whole register — and they are not optional, because without them the walk’s one question has no answer. The insert costs a handful of writes where the plain tree spent one. And the walk gains: fifteen visits with zero frames, the successor and predecessor one hop from every leaf, the roster walkable forward and backward from any node with a single pointer in hand. The AVL build of lesson 5.4 bought logarithmic height with a law and its rotations; the threading buys stackless walking with sixteen re-aimed nulls and thirty bits — and the two ideas compose, because an AVL tree can be threaded as well: the balance law fixes the shape, the threads sew the sorted order through it.',
  },

  { kind: 'heading', text: 'The register — the threaded tree, named' },

  {
    kind: 'callout',
    tone: 'historical',
    title: '1960 — Perlis and Thornton name the threads',
    text: 'The threaded list arrives in 1960, in a report on symbol manipulation by Alan J. Perlis and C. Thornton — two years before Adelson-Velskii and Landis reported the AVL, which makes the thread one of the oldest named ideas in the entire data-structures register. The name is the idea: a thread is what sews a linear order through a branching shape — the sorted roster stitched through the family tree, one stitch per empty seat. The 1960 report worked the device on lists; the binary-tree form followed and settled into the survey literature, and the drawing with dashed curves climbing out of the leaves became the standard figure every examination has imitated since. When this book draws threads dashed and children solid, it is drawing a convention older than most programming languages.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE EXAMINATION REGISTER — the 2026-11-15 audit and the identification families',
    text: 'The project’s computer-science coverage audit of 2026-11-15 swept the seven examinations it tracks — GATE, UGC NET, IOI, CUET-UG, IB, A-Level and AP — and the threaded binary tree came out named: the UGC NET Computer Science and Applications register, code 87, lists the threaded binary tree verbatim in its data-structures unit, routed to this book, and the GATE CSE Section 4 tree family carries the threaded tree as its identification territory. The standing question families are few and sharp: which links are threads on a drawn tree; where a given thread points; the successor from a given node — one thread hop or a leftmost hunt; and the two censuses, n + 1 null links and two tag bits per node. Every one of them is answerable from this lesson’s ledger, and the drills below are the hand-walking kind.',
  },

  {
    kind: 'para',
    text: 'The identification drill deserves its method written out, because a threaded-tree figure in an examination is a census question wearing a drawing, and the method is three questions asked in order:',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Walk the solid links first and name the parent-child shape — the family before the order: who is the root, who hangs under whom, which nodes are the leaves.',
      'Write the inorder sequence next — the sorted roster — and number the names: every thread points along this sequence and only along it.',
      'Read each dashed link against the sequence: a thread must aim at the adjacent name — successor from a right link, predecessor from a left — and the two end threads aim at the head. Any dashed link that violates the adjacency convicts the drawing.',
    ],
  },

  {
    kind: 'para',
    text: 'And so the tree chapter’s last invention on the pointer side stands complete, with one door left in the unit. The AVL spent the arrival order’s power; the threads spent the null links; and the desk’s register can now walk its roster sorted with nothing but its own fields — balanced, stackless, threaded. The door that remains is the disk’s: lesson 5.6 fans the tree out — nodes of many seats, short and wide, the B-family with its B+ cousin — because a disk read prices the whole node and not the single link, and the tall thin pointer tree is the wrong shape for hardware that fetches blocks. The B-family grows here in this book’s last tree lesson, and the Database Management Systems book carries the family onto the disk itself, per the shelf’s no-duplication contract, cross-referenced at the hand-off and never duplicated. The register’s balance problem is solved twice over; what is left is to seat the tree on the hardware it will actually live on.',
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
          'The ledger is the arithmetic of fields: fifteen nodes × two links = 30 fields; the tree law of lesson 5.1 spends n − 1 = 14 of them on children — every node but the root is one parent’s child, once each — and the remaining 30 − 14 = 16 = n + 1 are null — option 3, confirmed by the leaf census: the perfect tree’s eight leaves hold two apiece, 8 × 2 = 16. Option 0 stops at the tree law’s own count: n − 1 = 14 is the child-link census, the edges — the nulls are what the ledger has left after the children are subtracted, so answering 14 prices the edges and forgets the empties. Option 1 halves the record: every node carries two links, and on a balanced tree the internal nodes hold no nulls at all. Option 2 quotes the field total 30 and forgets the subtraction — 30 is 2n, the links in all, and fourteen of them are busy being children. Option 4 undercounts twice over: a leaf owns TWO null links, not one, and the census counts fields rather than holders — the perfect tree’s eight leaves hold sixteen nulls between them, and the AVL build at height 4 is not even the perfect tree.',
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
          '47187 is 46546’s right child and holds no subtree of his own, so he is the last name of that whole subtree — the sorted roster’s next name after Kiran is 47828, and the threading rule aims a null right link exactly there, one hop and two storeys up — option 2, and this is the walk’s visit-11 advance. Option 0 stitches the wrong order into the links: threads carry the INORDER adjacency, never the level order, and 49110 is not even Kiran’s inorder neighbour — he stands two names later. Option 1 confuses the two relations that sometimes coincide: 46546 is indeed Kiran’s parent, but the parent sits on the LEFT thread’s side — the predecessor thread aims back at 46546, while the successor thread continues up the roster to 47828. Option 3 over-generalises the end case: only the roster’s LAST name’s right thread anchors at the head — every other leaf’s right link has a perfectly good neighbour to aim at. Option 4 describes the single-threaded variant, and backwards: that variant threads the RIGHT links precisely because they carry the forward walk, leaving the left nulls alone.',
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
          '45905 is a leaf, so her right link was null in the plain tree and is a successor thread after conversion — the rule’s first payment fires: follow it, one hop, landing at 46546, visit 10 of the walk — option 4. Option 0 denies the whole design: the threaded walk holds one node pointer and pushes no frames — that is what stackless means, and the threads exist precisely so no return address is ever needed. Option 1 walks backwards: the left threads carry the PREDECESSOR walk, the desk’s reverse audit — and 45264 is indeed her left-thread target, but the forward walk asks the right link. Option 2 fires the wrong payment: the leftmost hunt is what a CHILD right link costs — the walk from the root pays it, three hops down to 45905 herself — and a leaf has no right child to descend. Option 3 reads the drawing’s geometry instead of the roster’s order: 47187 sits two names later on her storey, but the next name after 45905 is 46546, one storey up.',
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
          'A child link and a thread are indistinguishable as pointers — 46546’s left field aims at 45905 as a child link, and 45905’s right field aims back at 46546 as a thread, identical machinery, opposite meanings — so every link needs one bit to say which: two bits per node, fifteen nodes, thirty bits — option 3, the tag census. Option 0 is half right and therefore wrong: the threads ride free, but the TAGS are the rent — without them the walk’s one question, thread or child, has no answer, and the design collapses. Option 1 adds a field the record never needed: the thread replaces the null in the SAME field — the record keeps its two links and gains two bits, not a third pointer. Option 2 multiplies the head by sixteen: the classic design seats ONE header record for the whole ring, anchored by the two end threads — not one per thread. Option 4 doubles the register: nothing is copied — the same fifteen records carry the family order in their child links and the sorted order in their threads, sixteen re-aimed fields and thirty bits.',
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
          'The 2026-11-15 audit swept the seven examinations the project tracks and routed each computer-science topic to the shelf book that owns it, and the threaded binary tree came out NAMED — the UGC NET code-87 register lists it verbatim among its data structures, routed to this book, and the GATE CSE Section 4 tree family is where its identification questions live — option 1. Option 0 invents a retirement: nothing was retired — the AVL and the red-black hold the balance seats (the red-black in the Algorithms book, cross-referenced), and the threaded tree holds this seat beside them. Option 2 misplaces the name: the CUET-UG 308 register routes its stack, queue and hashing lines to this book, but the threaded tree is not among its named lines — the verbatim listing belongs to UGC NET. Option 3 misroutes the whole family: the tree structures live in THIS book — it is the red-black alone that the no-duplication contract seats in the Algorithms book. Option 4 misroutes to the disk: the B-family is routed to this book by the audit — lesson 5.6 grows it here, with the Database Management Systems book carrying the disk-scale treatment — but the threaded tree is a pointer-side structure and stays here.',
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
              'Take (a) the perfect tree: its bottom storey holds eight leaves, every one a node with no children, so each holds two null links — 8 × 2 = 16 — and the seven internal nodes above them hold none.',
              'So, the arithmetic check on the same shape: 2 × 15 = 30 fields, the tree law spends n − 1 = 14 on children, and 30 − 14 = 16 = n + 1 — the leaf census and the link ledger agree.',
              'Now, (b) the spine: fifteen nodes stack one right child deep, and every node’s LEFT link is null — fifteen left nulls down the column — while only the deepest node’s right link is null — one right null.',
              'Check the arithmetic again: 15 + 1 = 16 = n + 1, the same number the perfect tree carries, on a shape nothing like it.',
              'Hence the shape-independence: the null census is n + 1 whatever the shape — the perfect tree spreads its sixteen over eight leaves, the spine concentrates them in a column, and the count never moves.',
            ],
            answer: 'Both trees carry 16 null links: the perfect tree’s eight leaves hold two apiece; the spine holds fifteen null left links along the column plus the deepest node’s null right link — n + 1 = 16 either way.',
          },
          {
            q: 'Name the threads. The roster tree is threaded. Say where each of these four links points after threading, and name each thread’s kind: (a) 45905’s null left link; (b) 45905’s null right link; (c) 47187’s null right link; (d) 41207’s null right link.',
            solution: [
              'Take (a): 45905’s left link was null, and threading aims null left links at the inorder predecessor — the sorted roster’s name before Indrayani is Harsh’s 45264, so her left thread points at 45264.',
              'So, (b): her right thread aims at her inorder successor — 45905 is 46546’s left child and holds no right subtree, so the next name after hers is 46546: the thread points up at her own parent.',
              'Now, (c): 47187 is 46546’s right child, the last name of that subtree, so the next name in the sorted roster is 47828 — Kiran’s right thread points at 47828.',
              'Check (d): 41207 is the roster’s very first name; his null right link becomes a thread to the second name, 41538 — the tree’s smallest interior gap, crossed by its smallest thread.',
              'Hence the census of the four: one predecessor thread and three successor threads — and (b) carries the classic surprise, a successor thread that points at the node’s own parent.',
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
              'Take 41207: his right link was null, so after threading it is a successor thread — the advance is one thread hop, landing at 41538.',
              'So, 45264: the root’s right link is a child link, and the descent rule fires — go right to 47828, then left while the left link is a child: 47828’s left is 46546, 46546’s left is 45905, and 45905’s left is a thread — three hops, landing at 45905.',
              'Now, 45905: her right link is a thread aimed at 46546 — one hop, landing at her own parent.',
              'Check 46546: his right link is the child 47187, and 47187’s left link is a thread — the descent is a single hop right, landing at 47187, himself the leftmost of that one-node subtree.',
              'Hence 47187: his right link is a thread aimed at 47828 — one hop. The census of the five: three thread hops and two descents (three hops and one hop) — the successor is one hop away whenever the right link is a thread, a leftmost hunt whenever it is a child.',
            ],
            answer: '41207 → one thread hop to 41538; 45264 → a three-hop descent to 45905; 45905 → one thread hop to 46546; 46546 → a one-hop descent to 47187; 47187 → one thread hop to 47828 — three thread hops, two descents.',
            figures: [
              {
                caption:
                  'The successor hop plate for this solution: the thread hop from 41207 to 41538 in one hop; the root’s three-hop descent — right to 47828, left to 46546, left to 45905, the leftmost of the right subtree; and 46546’s one-hop descent to 47187, whose left link is itself a thread — with the rule strip stating the successor rule.',
                svg: ds55SuccessorHopSvg(),
              },
            ],
          },
          {
            q: 'The predecessor walk — threading runs both ways. The roster tree is fully threaded, so the reverse inorder walk rides the left threads. Walk backward from Kiran’s 47187 until you reach Harsh’s 45264, naming each advance: thread hop or descent.',
            solution: [
              'Take the start: 47187’s left link is a thread aimed at his predecessor 46546 — the first backward step is one thread hop, up to his own parent.',
              'So, from 46546: his left link is a CHILD, aimed at 45905, so the predecessor rule mirrors the successor rule — go left once, then right while the right link is a child. 45905’s right link is a thread, so she is herself the rightmost of that subtree: the descent is one hop, landing at 45905.',
              'Now, from 45905: her left link is a thread aimed at her predecessor — the roster’s name before hers is 45264 — one thread hop lands at the root.',
              'Check the whole walk: 47187 → 46546 → 45905 → 45264 — two thread hops and one one-hop descent, three backward steps, no stack consulted at any of them.',
              'Hence the double threading’s gift: the same tree carries the forward walk on its right threads and the backward walk on its left threads, and neither walk remembers anything the tree does not already hold.',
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
              'Take (a) the perfect tree: its seven internal nodes — 45264, 42640, 47828, 41538, 43952, 46546 and 49110 — each own two child links, so each reads (0, 0); its eight leaves each own two threads after conversion, so each reads (1, 1).',
              'So, the bit count: fifteen nodes × two tag bits = 30 bits, and no node on the perfect tree is mixed — a node is either doubly internal or doubly threaded.',
              'Now, (b) the spine: fourteen of the fifteen nodes own a right child but a null left — after threading, a left thread beside a right child, the pair (1, 0) — and the deepest node, owning no children at all, reads (1, 1).',
              'Check the arithmetic on the spine too: 14 nodes × 2 bits + 1 node × 2 bits = 30 bits again — the tag census is n × 2 whatever the shape, exactly as the null census was n + 1 whatever the shape.',
              'Hence the honest ledger: 30 bits buy the machine its one distinction — child or thread — at every one of the 30 links; the perfect tree spends them fourteen-and-sixteen (14 child links, 16 threads) with no mixing, and the spine spends the same fourteen-and-sixteen as a column of mixed records ending in one doubly threaded node.',
            ],
            answer: 'The perfect tree: 7 nodes at (0, 0) and 8 at (1, 1), no mixed node; the spine: 14 nodes at (1, 0) and 1 at (1, 1) — thirty tag bits on either shape, one bit per link.',
            figures: [
              {
                caption:
                  'The tag census plate for this solution: the five-field record with its one-bit LT and RT; the perfect tree’s all-or-nothing census — seven doubly internal nodes at (0, 0), eight doubly threaded leaves at (1, 1); the spine’s column of fourteen mixed records at (1, 0) with one doubly threaded end at (1, 1); and the ledger of thirty bits over thirty links.',
                svg: ds55TagPlateSvg(),
              },
            ],
          },
          {
            q: 'The memory ledger — what the threads buy. The recursive inorder walk of lesson 5.2 and the threaded walk of this lesson, both on the height-3 roster tree. Census each: the memory each consults, the visits each makes, and the threaded walk’s pointer steps in full (the opening walk, the descents, the thread hops, the terminal hop).',
            solution: [
              'Take the recursion first: the inorder of lesson 5.2 visits each node once — fifteen visits, the sorted roster aloud — and its live frames stack one per level: at most 4 frames while it stands deepest, since the tree’s height is 3.',
              'So, the threaded walk on the same tree: the same fifteen visits — the identical census — but zero frames, because the walk holds nothing but its current node pointer.',
              'Now, the pointer census of the threaded walk: the opening leftmost walk costs 3 hops (45264 → 42640 → 41538 → 41207); the seven descents cost 1 + 2 + 1 + 3 + 1 + 2 + 1 = 11 hops; the seven inter-name thread hops cost 7; and the terminal hop to the head costs 1 — 3 + 11 + 7 + 1 = 22 pointer steps in all.',
              'Check what was bought and what was not: the stack’s memory — up to 4 frames of return addresses — is replaced by the tree’s own 16 threads riding in links already paid for, plus the 30 tag bits that tell child from thread; the walk’s own work is unchanged, O(n) visits either way.',
              'Hence the honest ledger: the threads do not make the walk faster — fifteen visits are fifteen visits — they make the walk’s memory constant: one pointer in hand where the recursion spent O(h), and on this tree the full price of that constancy is thirty bits.',
            ],
            answer: 'The recursion: 15 visits, up to 4 live frames at height 3. The threaded walk: the same 15 visits, 0 frames, 22 pointer steps — the 3-hop opening walk, 7 descents costing 11 hops, 7 inter-name thread hops and the terminal hop to the head — with the 30 tag bits the whole design costs beyond the plain tree.',
          },
        ],
      },
    ],
  },
]


export const lesson55: Lesson = {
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
          'Count the nulls on the balanced 15-node tree: 16 = 15 + 1',
          'Convert the 16 nulls to 16 threads',
          'Walk the threaded inorder hop by hop: the successor always one hop away',
          'Read the tags: which links are children, which are threads',
          'Identify threaded trees on the exam register: where each thread points',
  ],
  prerequisites: ['ds-avl-balance-problem'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks55a,
    ...blocks55b,
    ...blocks55c,
  ],
}
