import type { Block } from '../../../src/data/library/types'

/* =================================================================== */
/* THE TWO-POINTER DISCIPLINE (pins B01, B04, B05): the guard’s prev  */
/* and curr hands on the six-coach short turn — the pair marched      */
/* from (engine, C1) to (C3, C4), and the deletion re-direction        */
/* prev.next = curr.next drawn: C3’s coupling re-directed past the    */
/* doomed C4 to C5, C4’s own coupling dying (dashed) as the coach     */
/* walks away. One link written; the head never walks.                */
/* =================================================================== */
function ds32TwoPointerSvg(): string {
  const W = 940
  const H = 392
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const light = '#94a3b8'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const amber = '#d97706'
  const warning = '#dc2626'

  const engX = 16
  const engW = 100
  const xs = [157, 284, 411, 538, 665, 792]
  const cw = 86
  const dataW = 52
  const boxY = 110
  const boxH = 36
  const boxMid = 128

  let svg =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The two-pointer discipline — prev and curr on the six-coach short turn</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">The hands walk from the engine; the deletion is one re-direction: prev.next ← curr.next</text>' +
    '<text x="594" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="' + emerald + '">prev.next ← curr.next — one re-direction: C3 → C5</text>'

  // the bypass arc (the re-direction), from C3’s next-cell top to C5’s top
  svg +=
    '<path d="M 480,' + boxY + ' V 66 H 708 V ' + boxY + '" fill="none" stroke="' + emerald + '" stroke-width="1.8"/>' +
    '<polygon points="708,' + boxY + ' 703,' + (boxY - 9) + ' 713,' + (boxY - 9) + '" fill="' + emerald + '"/>'

  // engine box (the header): data cell + next cell
  svg +=
    '<rect x="' + engX + '" y="' + boxY + '" width="' + engW + '" height="' + boxH + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
    '<line x1="' + (engX + 62) + '" y1="' + boxY + '" x2="' + (engX + 62) + '" y2="' + (boxY + boxH) + '" stroke="' + light + '" stroke-width="1"/>' +
    '<text x="' + (engX + 31) + '" y="' + (boxY + 16) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">engine</text>' +
    '<text x="' + (engX + 31) + '" y="' + (boxY + 30) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">header</text>' +
    '<text x="' + (engX + 81) + '" y="' + (boxMid + 4) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">next</text>'

  // coach boxes with data | next cells
  for (let i = 0; i < 6; i++) {
    const doomed = i === 3
    svg +=
      '<rect x="' + xs[i] + '" y="' + boxY + '" width="' + cw + '" height="' + boxH + '" fill="' + panel + '" stroke="' + (doomed ? warning : midInk) + '" stroke-width="' + (doomed ? '2' : '1.4') + '"/>' +
      '<line x1="' + (xs[i] + dataW) + '" y1="' + boxY + '" x2="' + (xs[i] + dataW) + '" y2="' + (boxY + boxH) + '" stroke="' + light + '" stroke-width="1"/>' +
      '<text x="' + (xs[i] + dataW / 2) + '" y="' + (boxMid + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">C' + (i + 1) + '</text>' +
      '<text x="' + (xs[i] + dataW + 17) + '" y="' + (boxMid + 4) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">next</text>'
  }

  // live couplings (blue): engine→C1, C1→C2, C2→C3, C5→C6
  const arrow = (x1: number, x2: number, color: string, dashed: boolean): string =>
    '<line x1="' + x1 + '" y1="' + boxMid + '" x2="' + (x2 - 8) + '" y2="' + boxMid + '" stroke="' + color + '" stroke-width="1.6"' + (dashed ? ' stroke-dasharray="5 4"' : '') + '/>' +
    '<polygon points="' + x2 + ',' + boxMid + ' ' + (x2 - 9) + ',' + (boxMid - 4.5) + ' ' + (x2 - 9) + ',' + (boxMid + 4.5) + '" fill="' + color + '"/>'
  svg += arrow(engX + engW, xs[0], structure, false)
  svg += arrow(xs[0] + cw, xs[1], structure, false)
  svg += arrow(xs[1] + cw, xs[2], structure, false)
  svg += arrow(xs[4] + cw, xs[5], structure, false)
  // the dying coupling C4 → C5 (dashed)
  svg += arrow(xs[3] + cw, xs[4], light, true)
  // the van-end null
  svg +=
    '<line x1="' + (xs[5] + cw) + '" y1="' + boxMid + '" x2="' + (xs[5] + cw + 22) + '" y2="' + boxMid + '" stroke="' + secondary + '" stroke-width="1.6"/>' +
    '<polygon points="' + (xs[5] + cw + 30) + ',' + boxMid + ' ' + (xs[5] + cw + 21) + ',' + (boxMid - 4.5) + ' ' + (xs[5] + cw + 21) + ',' + (boxMid + 4.5) + '" fill="' + secondary + '"/>' +
    '<text x="' + (xs[5] + cw + 36) + '" y="' + (boxMid + 4) + '" font-size="12" fill="' + secondary + '">null</text>'

  // C4 walks away
  svg +=
    '<path d="M 581,' + (boxY + boxH) + ' V 178 H 640" fill="none" stroke="' + light + '" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    '<polygon points="648,178 639,173.5 639,182.5" fill="' + light + '"/>' +
    '<text x="656" y="182" font-size="12" fill="' + secondary + '">C4 walks away, coupled to nothing</text>'

  // the two hands, as chips above C3 and C4
  const chip = (label: string, cxx: number, color: string): string => {
    const w = Math.round(label.length * 7) + 14
    return (
      '<rect x="' + (cxx - w / 2) + '" y="84" width="' + w + '" height="16" rx="8" fill="' + panel + '" stroke="' + color + '" stroke-width="1.4"/>' +
      '<text x="' + cxx + '" y="96" text-anchor="middle" font-size="12" fill="' + ink + '">' + label + '</text>'
    )
  }
  svg += chip('prev', xs[2] + cw / 2, '#7c3aed')
  svg += chip('curr', xs[3] + cw / 2, amber)
  svg += '<text x="16" y="166" font-size="12" fill="' + secondary + '">the header — owns the first coupling, holds no berths</text>'

  // the march of the hands
  svg += '<text x="16" y="216" font-size="12" font-weight="700" fill="' + ink + '">How the hands marched:</text>'
  const stops = ['(E, C1)', '(C1, C2)', '(C2, C3)', '(C3, C4)']
  let px = 16
  for (let i = 0; i < stops.length; i++) {
    const w = Math.round(stops[i].length * 6.4) + 16
    svg +=
      '<rect x="' + px + '" y="224" width="' + w + '" height="18" rx="9" fill="' + panel + '" stroke="' + light + '" stroke-width="1"/>' +
      '<text x="' + (px + w / 2) + '" y="237" text-anchor="middle" font-size="12" fill="' + midInk + '">' + stops[i] + '</text>'
    px += w
    if (i < stops.length - 1) {
      svg +=
        '<line x1="' + px + '" y1="233" x2="' + (px + 16) + '" y2="233" stroke="' + secondary + '" stroke-width="1.4"/>' +
        '<polygon points="' + (px + 23) + ',233 ' + (px + 15) + ',229.5 ' + (px + 15) + ',236.5" fill="' + secondary + '"/>'
      px += 28
    }
  }
  svg += '<text x="' + (px + 10) + '" y="237" font-size="12" fill="' + midInk + '">— stop when curr is the doomed C4</text>'

  // the cost ledger
  svg +=
    '<rect x="16" y="260" width="430" height="62" fill="' + panel + '" stroke="' + light + '" stroke-width="1"/>' +
    '<text x="30" y="280" font-size="12" font-weight="700" fill="' + ink + '">the coupled rake — unhook C4</text>' +
    '<text x="30" y="299" font-size="12" fill="' + midInk + '">one link re-directed: C3 → C5</text>' +
    '<text x="30" y="315" font-size="12" fill="' + midInk + '">the hands never leave the rake · an O(1) splice after the walk</text>' +
    '<rect x="466" y="260" width="458" height="62" fill="' + panel + '" stroke="' + light + '" stroke-width="1"/>' +
    '<text x="480" y="280" font-size="12" font-weight="700" fill="' + ink + '">the contiguous slab — delete at berth 5 (ch. 2)</text>' +
    '<text x="480" y="299" font-size="12" fill="' + warning + '">67 records shift one berth toward the head</text>' +
    '<text x="480" y="315" font-size="12" fill="' + midInk + '">the ripple that the coupling trades away</text>'

  svg +=
    '<text x="16" y="350" font-size="12" fill="' + ink + '">The head never walks: the engine holds it, and prev starts there — the guard always returns to the engine.</text>' +
    '<text x="16" y="370" font-size="12" fill="' + secondary + '">The walk to find the pair is the hidden invoice — the price the next structure, with two couplings per coach, will cancel.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The two-pointer discipline on the six-coach short turn: the engine as header, then coaches C1 to C6. The hands prev and curr marched from the pair engine C1 through C1 C2, C2 C3, to C3 C4, where curr rests on the doomed C4. The deletion re-direction prev.next equals curr.next re-points C3’s coupling past C4 to C5 in one write; C4’s own coupling dies and the coach walks away. One link is written, against the 67-record ripple of the contiguous slab." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    svg +
    '</svg>'
  )
}

export const blocks32b: Block[] = [
  {
    kind: 'para',
    text: 'Walk it slowly, the way the yard master teaches it, naming every hand at every hop. Hop 1, standing at M1: prev = null, curr = M1. The anchor goes first — next ← curr.next, so M2 is held before anything turns. Then the turn: curr.next ← prev, which writes M1.next ← null. In one line the old head has become the new tail: M1 is still the first coach in the siding, but nothing points to it from behind any more, and the reversed portion of the rake — read from M1 forward — is already finished, a prefix of length one. The hands advance: prev ← curr, which is M1, and curr ← next, which is M2, and the walk steps on.',
  },

  {
    kind: 'para',
    text: 'Hop 2, standing at M2 with prev = M1: the anchor next ← M3, the turn M2.next ← M1, and the reversed prefix reads M2-M1 — two coaches long. Hop 3, standing at M3 with prev = M2: anchor M4, turn M3.next ← M2, prefix M3-M2-M1. Notice what has not happened: no coach has moved, no coupling has been written twice, and the untouched part of the rake — M3 to M4 at hop 3, then only M4 — still points forward, an ordinary rake attached to a backwards one. The walk is a moving boundary: everything behind the boundary is reversed, everything ahead of it is untouched, and the boundary itself is the pair of hands.',
  },

  {
    kind: 'para',
    text: 'Hop 4, standing at M4 with prev = M3: the anchor next ← curr.next reads null — M4 is the van of this little rake — and the turn M4.next ← M3 completes the reversed prefix: M4-M3-M2-M1. The hands advance: prev ← M4, curr ← null, and the loop condition fails — the walk is over. One act remains, and the census insists on counting it separately: the head re-assignment, head ← prev. The head pointer, which has named M1 since the siding was made up, now names M4 — one write, the only write the whole walk makes outside the loop. The rake reads M4-M3-M2-M1, and M1’s coupling, turned at hop 1, holds the null that ends it.',
  },

  {
    kind: 'algorithm',
    title: 'REVERSE — the canonical in-place walk',
    lines: [
      { code: 'reverse(rake):', note: 'the maintenance rake, bare: the head names M1 directly' },
      { code: '  prev ← null', note: 'the one walk where prev genuinely starts empty — the loop absorbs the boundary' },
      { code: '  curr ← head', note: 'the hand at hand takes the first coach' },
      { code: '  while curr ≠ null:', note: 'one iteration per coach — four on the maintenance rake' },
      { code: '    next ← curr.next', note: 'ANCHOR FIRST — hold the coach ahead before its only road turns' },
      { code: '    curr.next ← prev', note: 'the turn: this coupling now points where it was pointed from' },
      { code: '    prev ← curr', note: 'the hand behind advances' },
      { code: '    curr ← next', note: 'the hand at hand advances along the saved anchor' },
      { code: '  head ← prev', note: 'the ONE head re-assignment — prev rests on the old van, M4' },
    ],
    note: 'The loop body runs once per coach and turns exactly one coupling per run; the head is written once, after the loop. On the maintenance rake: four iterations, four turns, one head write — and the anchor next is what keeps hop 1 from being the last useful thing the walk ever does.',
  },

  {
    kind: 'table',
    caption: 'The reversal ledger — every hand named at every hop',
    head: ['Hop', 'curr (standing at)', 'prev (hand behind)', 'The turn', 'Reversed prefix after'],
    rows: [
      ['1', 'M1', 'null', 'M1.next ← null', 'M1'],
      ['2', 'M2', 'M1', 'M2.next ← M1', 'M2-M1'],
      ['3', 'M3', 'M2', 'M3.next ← M2', 'M3-M2-M1'],
      ['4', 'M4', 'M3', 'M4.next ← M3', 'M4-M3-M2-M1'],
      ['after', 'null — loop ends', 'M4', 'head ← prev', 'the rake reads M4-M3-M2-M1'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the reversal — the maintenance rake by dusk',
    steps: [
      'Take the siding as it stands: the head naming M1, the couplings running M1 → M2 → M3 → M4 → null, and the inspection line waiting for M4 first.',
      'So, run the four hops with every hand named: at M1 (prev = null) turn M1.next ← null; at M2 (prev = M1) turn M2.next ← M1; at M3 (prev = M2) turn M3.next ← M2; at M4 (prev = M3) turn M4.next ← M3 — each turn preceded by the anchor save, each turn writing exactly one coupling.',
      'Now, end the walk: curr ← null fails the loop, prev rests on M4, and the single head re-assignment head ← prev names M4.',
      'Check the reading from the new head: M4-M3-M2-M1 — every coupling now points where it was pointed from, and M1’s null ends the rake where M4’s null used to.',
      'Hence the census, exactly as the pins record it: four coaches, four coupling re-directions, one head re-assignment — and no coach re-spotted in the siding; the steel never moved, only the couplings turned.',
    ],
    answer: 'The rake reads M4-M3-M2-M1 after four re-directions (M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3) and one head re-assignment (head ← M4); no coach moved.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The reversal census',
    text: 'Four coaches, four coupling re-directions, ONE head re-assignment — and nothing else. The count generalizes honestly: a rake of $n$ coaches reverses with $n$ coupling writes and one head write, which is $O(n)$ — the same class as the traversal it rides on, and the cheapest possible full reversal, since every coupling must be written at least once and the head must move at least once. What the census forbids is just as instructive: no coach moves, no coupling is written twice, and no new memory is spent — the reversal is in place, and only the links learn a new direction.',
  },

  {
    kind: 'para',
    text: 'The reversal shows the two hands at full stretch — three, counting the anchor. Before the craft moves on to rakes with more couplings than directions, it is worth one long look at the quieter job the same hands do every morning, because the deletion re-direction walked earlier in this lesson is the operation the next structure will be judged against. The plate below gathers the whole discipline on the six-coach short turn: the walk from the engine, the stop at the doomed coach, and the single re-direction that unhooks it — with the chapter 2 ghost standing in the second panel for the contrast.',
  },

  {
    kind: 'figure',
    caption: 'The two-pointer discipline on the short turn: prev and curr advanced from (engine, C1) through (C1, C2) and (C2, C3) to (C3, C4), and the deletion re-direction prev.next ← curr.next — C3’s coupling re-directed past the doomed C4 straight to C5 (emerald), C4’s own coupling dying with it (dashed) as the coach walks away. One link written, against the slab’s 67-record ripple — and the engine never moved.',
    svg: ds32TwoPointerSvg(),
  },

  {
    kind: 'para',
    text: 'Read the plate in the order the yard works it. The hands start at the engine — the header again, converting the boundary into just another starting position — and advance by couplings until curr rests on the failed coach. The re-direction is the one emerald write: prev.next ← curr.next, C3’s coupling now reaching past C4 to C5. The array chapter’s ghost stands in the second panel: the same “remove the fourth item” on the contiguous slab of berths is a 67-record ripple, one berth at a time. The coupled rake pays one re-direction — but notice what it paid earlier, in time the plate does not show: the walk that found the pair, reading couplings from the engine, is the hidden invoice. That invoice is what the next structure cancels.',
  },

  { kind: 'heading', text: 'The doubly linked craft — a coupling for each direction' },

  {
    kind: 'para',
    text: 'The unhooking’s honest price was never the re-direction — that was one write. The price was the walk: to unhook C4, the guard had to reach C3 first, because a singly linked coach does not know its own predecessor. The fix is to give every coach a second coupling. A doubly linked list is a list in which each node carries two pointers — a front coupling to its predecessor and a back coupling to its successor — so every coach knows both its neighbours at once. The express, re-coupled this way, carries two couplings per coach, and the chapter’s census counts the difference: 16 links on the eight-coach doubly rake — 14 live, each adjacent pair coupled in both directions, plus two nulls. The nulls sit at the bookends: C1’s front coupling, hanging where the engine’s side begins, and the van C8’s back coupling, hanging where the rake ends.',
  },

  {
    kind: 'para',
    text: 'The first dividend is the backward walk. On the singly rake the guard van was a dead end — its coupling was null, and the rake could only be read forward. On the doubly rake the van turns around and walks home: C8 → C7 → C6 → …, riding the front couplings, seven hops from the van to C1. The traversal verb now takes a direction, and the census walk can start from either end. Lesson 3.1’s access honesty is unchanged — reaching C5 still costs the forward walk — but the rake has grown a second face, and the yard master who needs to check the tail no longer pays the full walk to reach it.',
  },

  {
    kind: 'para',
    text: 'The second dividend is the one the plate was building to. Deleting a known coach — a direct hand already on the node, say C4 itself — costs no walk at all, because C4’s own two couplings hand over both neighbours at once: the front coupling gives C3, the back coupling gives C5. The splice is two re-directions, and the pins’ phrasing is exact: the neighbours are re-coupled to each other — C3’s back coupling now points at C5, and C5’s front coupling now points at C3, so the rake closes over the gap from both sides. That is $O(1)$: constant work, independent of the rake’s length. The honest caveat travels with it — the $O(1)$ buys the re-wiring of a node already in hand. Finding C4 by number from the engine is still the forward walk; the doubly craft cheapens the edit, not the search.',
  },

  {
    kind: 'algorithm',
    title: 'UNHOOK-KNOWN — the doubly splice, two re-directions',
    lines: [
      { code: 'unhookKnown(X):', note: 'X is the coach itself — a direct hand on the node, no walk needed' },
      { code: '  X.prev.next ← X.next', note: 'the front neighbour’s back coupling now bypasses X' },
      { code: '  X.next.prev ← X.prev', note: 'the back neighbour’s front coupling now bypasses X' },
      { code: '  X.prev ← null · X.next ← null', note: 'hygiene — the departing coach carries no live couplings' },
    ],
    note: 'Two writes, no walk, $O(1)$ — the neighbours re-coupled to each other from both sides. On the singly rake the same deletion needed the two-pointer walk first, because a one-coupling coach cannot hand over its predecessor.',
  },

  {
    kind: 'para',
    text: 'The second coupling is not free, and the honest ledger records both columns. Every coach now spends a field on its front coupling — the rake’s link census doubles, from 8 coupling fields to 16 — and every insertion inherits double duty: a coach coupled between C3 and C4 must be stitched with its own two couplings while each neighbour’s matching coupling is re-directed, where the singly insert re-directed two links in total. The trade is the chapter’s whole story at a new octave: the doubly rake buys $O(1)$ deletion at a known node and a walkable tail, and pays in link fields and in re-direction discipline. Every edit now maintains two invariants instead of one, and the classic doubly bug — one side re-directed, the other forgotten — tears the rake on the next backward walk.',
  },

  {
    kind: 'para',
    text: 'The railway has one more variant in service, and it changes the craft’s last rule. The valley’s loop service closes the ring: the van’s coupling, null on the ordinary rake, is hooked back to the engine, so the rake has no end at all — walk forward from any coach and you come home. This is the circular variant, and the craft change is exactly the termination discipline. The ordinary walk stops at null, and on a ring there is no null to meet; a census walk must therefore remember where it started. The discipline is stop-at-the-head: begin at the engine’s first coupling, touch each coach once, and stop the moment the cursor is back at the engine. The pins pair the two traps deliberately — the line’s classic bug loses the head and orphans the rake; the ring’s classic bug never checks the start and walks forever. The cure is the same both times: the engine is the fixed point — never overwritten on the line, never passed unmarked on the ring.',
  },

  {
    kind: 'algorithm',
    title: 'WALK-THE-RING — the circular census, stop-at-the-head',
    lines: [
      { code: 'walkRing(rake):', note: 'the loop service: the van’s coupling returns to the engine' },
      { code: '  curr ← engine.next', note: 'start one step off the fixed point, at the first coach' },
      { code: '  while curr ≠ engine:', note: 'the termination discipline — stop at the head, never at null (there is none)' },
      { code: '    visit(curr)', note: 'one coach, once — eight on the express' },
      { code: '    curr ← curr.next', note: 'the walk never meets null; only the engine ends it' },
    ],
    note: 'Touch every coach exactly once and come home: $O(n)$, the same traversal census as the line — with the boundary check riding on position, not on null.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'doubly linked list', def: 'A list in which every node carries two pointers — a front coupling to its predecessor and a back coupling to its successor; the 8-coach express carries 16 links: 14 live plus two nulls.' },
      { term: 'front coupling', def: 'The pointer to the node behind — C1’s front coupling is the engine-side null of the doubly rake.' },
      { term: 'back coupling', def: 'The pointer to the node ahead — the ordinary coupling of the singly rake, now one of a pair.' },
      { term: 'backward walk', def: 'A traversal ridden on the front couplings — from the van C8 home to C1 in 7 hops.' },
      { term: 'circular list', def: 'A list whose last node is coupled back to the first — the loop service: the van’s coupling returns to the engine, no null anywhere, and walks stop at the head, not at null.' },
      { term: 'known-node deletion', def: 'Deleting a node already in hand — the doubly splice of two re-directions, $O(1)$, against the singly walk that must first find the predecessor.' },
    ],
  },
]
