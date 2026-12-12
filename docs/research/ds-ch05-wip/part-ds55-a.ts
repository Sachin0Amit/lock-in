import type { Block } from '../../../src/data/library/types'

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
