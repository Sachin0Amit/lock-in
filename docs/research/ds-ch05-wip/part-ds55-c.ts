import type { Block } from '../../../src/data/library/types'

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
