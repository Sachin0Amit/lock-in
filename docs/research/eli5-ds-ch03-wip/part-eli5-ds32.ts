import type { Lesson } from '../../src/data/library/types'
/* =================================================================== */
/* THE REVERSAL WALK — the maintenance rake M1-M2-M3-M4 drawn at its   */
/* four visit moments (pins B02, B03): prev and curr named at every    */
/* hop (at M1 prev is null), each visit turning one coupling around    */
/* (emerald arcs below the coaches), until one head re-assignment     */
/* leaves the rake reading M4-M3-M2-M1. Four coaches, four coupling   */
/* re-directions, ONE head re-assignment, no coach moved.            */
/* =================================================================== */
function ds32ReversalWalkSvg(): string {
  const W = 940
  const H = 476
  const xs = [232, 396, 560, 724]
  const bw = 92
  const bh = 32
  const rowY = (k: number) => 58 + (k - 1) * 90
  const cx = (j: number) => xs[j] + bw / 2
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const accent = '#7c3aed'
  const amber = '#d97706'

  let rows = ''
  for (let k = 1; k <= 4; k++) {
    const y = rowY(k)
    const boxTop = y + 24
    const boxMid = y + 40
    const boxBot = boxTop + bh

    // label column
    rows +=
      '<text x="16" y="' + (y + 14) + '" font-size="12" font-weight="700" fill="' + ink + '">Hop ' + k + ' — standing at M' + k + '</text>' +
      '<text x="16" y="' + (y + 30) + '" font-size="12" fill="' + midInk + '">prev = ' + (k === 1 ? 'null' : 'M' + (k - 1)) + ' · curr = M' + k + '</text>' +
      '<text x="16" y="' + (y + 46) + '" font-size="12" fill="' + emerald + '">turn: M' + k + '.next ← ' + (k === 1 ? 'null' : 'M' + (k - 1)) + '</text>' +
      '<text x="16" y="' + (y + 62) + '" font-size="12" fill="' + secondary + '">anchor first: save next ← ' + (k === 4 ? 'null' : 'M' + (k + 1)) + '</text>'

    // row separator
    rows += '<line x1="16" y1="' + (y + 80) + '" x2="924" y2="' + (y + 80) + '" stroke="' + panel + '" stroke-width="1"/>'

    // coach boxes
    for (let j = 0; j < 4; j++) {
      rows +=
        '<rect x="' + xs[j] + '" y="' + boxTop + '" width="' + bw + '" height="' + bh + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
        '<text x="' + cx(j) + '" y="' + (boxTop + 21) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">M' + (j + 1) + '</text>'
    }

    // forward couplings still alive: gaps m = k..3 (M_m → M_{m+1})
    for (let m = k; m <= 3; m++) {
      const x1 = xs[m - 1] + bw
      const x2 = xs[m]
      rows +=
        '<line x1="' + x1 + '" y1="' + boxMid + '" x2="' + (x2 - 8) + '" y2="' + boxMid + '" stroke="' + structure + '" stroke-width="1.6"/>' +
        '<polygon points="' + x2 + ',' + boxMid + ' ' + (x2 - 9) + ',' + (boxMid - 4.5) + ' ' + (x2 - 9) + ',' + (boxMid + 4.5) + '" fill="' + structure + '"/>'
    }

    // M1’s turned coupling → null (present from hop 2 onward)
    if (k >= 2) {
      rows +=
        '<line x1="' + xs[0] + '" y1="' + boxMid + '" x2="215" y2="' + boxMid + '" stroke="' + emerald + '" stroke-width="1.6"/>' +
        '<polygon points="206,' + boxMid + ' 215,' + (boxMid - 4.5) + ' 215,' + (boxMid + 4.5) + '" fill="' + emerald + '"/>' +
        '<text x="212" y="' + (boxMid - 10) + '" text-anchor="middle" font-size="12" fill="' + emerald + '">null</text>'
    }

    // turned couplings M_j.next ← M_{j-1}, drawn as emerald arcs below
    for (let j = 2; j <= k - 1; j++) {
      const xFrom = cx(j - 1)
      const xTo = cx(j - 2)
      const yArc = boxBot + 14
      rows +=
        '<path d="M ' + xFrom + ',' + boxBot + ' V ' + yArc + ' H ' + xTo + ' V ' + boxBot + '" fill="none" stroke="' + emerald + '" stroke-width="1.6"/>' +
        '<polygon points="' + xTo + ',' + boxBot + ' ' + (xTo - 5) + ',' + (boxBot + 9) + ' ' + (xTo + 5) + ',' + (boxBot + 9) + '" fill="' + emerald + '"/>'
    }

    // the two hands
    const chip = (label: string, cxx: number, color: string): string => {
      const w = Math.round(label.length * 7) + 14
      return (
        '<rect x="' + (cxx - w / 2) + '" y="' + (y + 2) + '" width="' + w + '" height="16" rx="8" fill="' + panel + '" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + cxx + '" y="' + (y + 14) + '" text-anchor="middle" font-size="12" fill="' + ink + '">' + label + '</text>'
      )
    }
    rows += chip('curr', cx(k - 1), amber)
    if (k >= 2) rows += chip('prev', cx(k - 2), accent)
  }

  // the finished strip
  let strip = ''
  strip += '<text x="16" y="418" font-size="13" font-weight="700" fill="' + ink + '">After the loop — one head re-assignment: the rake reads M4-M3-M2-M1</text>'
  const hw = 4 * 7 + 14
  strip +=
    '<rect x="16" y="434" width="' + hw + '" height="16" rx="8" fill="' + panel + '" stroke="' + structure + '" stroke-width="1.4"/>' +
    '<text x="' + (16 + hw / 2) + '" y="446" text-anchor="middle" font-size="12" fill="' + ink + '">head</text>' +
    '<line x1="' + (16 + hw + 4) + '" y1="442" x2="93" y2="442" stroke="' + structure + '" stroke-width="1.6"/>' +
    '<polygon points="100,442 91,437.5 91,446.5" fill="' + structure + '"/>'
  const order = [3, 2, 1, 0] // drawn reading order: M4 M3 M2 M1
  for (let i = 0; i < 4; i++) {
    const j = order[i]
    const bx = 100 + i * 132
    strip +=
      '<rect x="' + bx + '" y="428" width="' + bw + '" height="28" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
      '<text x="' + (bx + bw / 2) + '" y="447" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">M' + (j + 1) + '</text>'
    if (i < 3) {
      const x2 = bx + bw + 40
      strip +=
        '<line x1="' + (bx + bw + 4) + '" y1="442" x2="' + (x2 - 8) + '" y2="442" stroke="' + structure + '" stroke-width="1.6"/>' +
        '<polygon points="' + x2 + ',442 ' + (x2 - 9) + ',437.5 ' + (x2 - 9) + ',446.5" fill="' + structure + '"/>'
    }
  }
  strip +=
    '<line x1="592" y1="442" x2="620" y2="442" stroke="' + secondary + '" stroke-width="1.6"/>' +
    '<polygon points="627,442 618,437.5 618,446.5" fill="' + secondary + '"/>' +
    '<text x="633" y="446" font-size="12" fill="' + secondary + '">null</text>' +
    '<text x="672" y="440" font-size="12" font-weight="700" fill="' + ink + '">4 coupling re-directions</text>' +
    '<text x="672" y="458" font-size="12" fill="' + midInk + '">1 head re-assignment · 0 coaches moved</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The reversal walk: the maintenance rake M1 to M4 drawn at its four visit moments. At M1 prev is null; at M2 prev is M1; at M3 prev is M2; at M4 prev is M3. Each visit turns one coupling around, drawn as emerald arcs below the coaches, and M1’s coupling turns to null. After the loop, one head re-assignment leaves the rake reading M4 M3 M2 M1 — four coupling re-directions, one head re-assignment, no coach moved in the siding." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The reversal walk — the maintenance rake M1-M2-M3-M4</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">Each visit turns one coupling around; the head is re-assigned once, at the end. No coach moves in the siding — only the couplings turn.</text>' +
    rows +
    strip +
    '</svg>'
  )
}

export const blocks32a: Block[] = [
  { kind: 'heading', text: 'The craft the coupling asks of you' },

  {
    kind: 'para',
    text: 'Lesson 3.1 left the Amba Valley Railway with a new structure and a signed trade agreement. The deal was this. The coupled rake — eight coaches, C1 through C8, each carrying its berths and one coupling to the next — buys its insertions at two re-directions. In exchange, it pays with the walk. Reaching coach C5 means reading four couplings from the engine. And the contiguous slab of chapter 2 reached berth 37 in a single stride. That agreement is signed, and this lesson will not re-negotiate it. A deal is a deal, on the railway as anywhere. What the agreement did not cover is the craft of operating on the rake — the discipline of hands and couplings that lets a yard guard edit a moving structure without wrecking it. This lesson is that craft. It begins with an uncomfortable admission: the coupling is a jealous mechanism.',
  },

  {
    kind: 'para',
    text: 'The array forgave a certain carelessness. Suppose a clerk put a record in the wrong berth. No disaster — the berth arithmetic found it again. Any berth was one computed address away, and the slab’s geometry survived a clerk’s bad day. A linked rake forgives nothing. Each coach is reachable by exactly one road: the chain of couplings leading forward from the engine. No arithmetic replaces that road. Drop the chain, and the coach is gone from the system’s point of view. Its steel still stands in the siding. Every berth is still intact. Yet nobody can reach it. The whole craft of pointer work follows from this one fact, and it is worth saying as a law: the coupling is the only road back.',
  },

  {
    kind: 'para',
    text: 'Fix the vocabulary before the first edit. Think of a hand resting on one coach. A **pointer** is a variable whose content is not data but the location of a node — a hand laid on one specific coach, able to pull the whole coach along. On our railway every coupling is a pointer. The engine’s head coupling points at C1. C3’s coupling points at C4. And the guard van’s back coupling points at null — the special location that means “nothing further, the rake ends here”. Now meet the verb that uses them. A **traversal** is a walk along the couplings, one node at a time, from a starting pointer toward a target or the end. And the tool that keeps a traversal honest is the **cursor**: a pointer variable whose only job is to hold the walk’s current position. It is deliberately distinct from the **head pointer**, which names the rake’s first node, so that the walk may move without the rake moving. Hold onto these four words — the whole lesson leans on them.',
  },

  {
    kind: 'list',
    items: [
      'Never lose the head. The head pointer is the only road into the rake; a walk that overwrites it orphans every coach at a stroke.',
      'Never turn a coupling your other hand has not anchored. Before any coupling is re-directed, some live pointer must already reach the coaches behind it — otherwise they are lost the moment the link turns.',
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The only road back',
    text: 'The slab keeps a map — every berth’s address is computed from its number, so a lost note costs one multiplication. The rake keeps a rope — the only way to a coach is to hold some coupling that leads to it, directly or through neighbours. Can you see the difference? Every rule in this lesson, from the header node to the two-pointer walk, is a protection for that rope. And every classic bug of pointer work — the **orphaned rake**, the lost tail, the self-pointing coach — is a violation of the two laws above, wearing a different costume.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'pointer', def: 'A variable whose content is the location of a node rather than data — on the railway, a hand resting on a coach; every coupling on the rake is a pointer.' },
      { term: 'head pointer', def: 'The pointer that names the rake’s first node — the engine’s record of where the chain begins. Lose it, and every coach behind it becomes unreachable.' },
      { term: 'traversal', def: 'A walk along the couplings from a starting pointer, one node per step — the linked list’s fundamental verb, and the very discipline this lesson teaches.' },
      { term: 'cursor', def: 'A pointer variable that carries a walk’s current position, deliberately separate from the head pointer — the walk may move, while the head stays put.' },
      { term: 'orphaned rake', def: 'A chain of nodes still coupled and still in memory, with no live pointer leading to it — the sad fate that every rule in this lesson exists to prevent.' },
    ],
  },

  { kind: 'heading', text: 'The engine as header — making the front ordinary' },

  {
    kind: 'para',
    text: 'Begin with the boundary that causes the most trouble: the front of the rake. The clerk must couple a fresh coach X directly behind the engine, ahead of C1. Now suppose — for one unhappy moment — that the rake has no header. The head pointer stands alone before C1, pointing at it. The front insert must then re-couple the head itself: head ← X, and X’s coupling ← C1. Compare that with an interior insert, which never writes the head. Lesson 3.1’s witness coupled X between C3 and C4 with two re-directions — C3 → X and X → C4 — and left the head untouched. Two spellings for one verb — and the yard has no patience for that. Worse, every routine that edits the front must branch first: “is the coach behind me nothing, or a node?” And a branch that some code path forgets is a bug, quietly waiting for the morning it matters.',
  },

  {
    kind: 'para',
    text: 'The railway’s own furniture dissolves the special case. The engine already stands before C1. This chapter simply gives it a promotion: let the engine be a node — the **header node** — that holds no berths and carries one real coupling, engine.next, which points at C1. A header node (a sentinel in the classical literature, a dummy node in the trade) is a node whose data means nothing. Its whole job is to stand permanently at the boundary: never deleted, never re-coupled from outside, always the coach behind the first coach. Now the front of the rake is a coupling like any other. Couple X at the front, and the code is simply insert-after-the-engine: X’s coupling ← engine.next, which held C1, and then engine.next ← X. Two re-directions — the same two re-directions, in the same order, as inserting after C3. One verb, one spelling — and the branch has nowhere left to live. The special case is simply gone.',
  },

  {
    kind: 'para',
    text: 'The sameness reaches all the way down to the empty rake — the very place boundary bugs love to hide. Lesson 3.1’s empty-rake law: the engine with no coaches is the head pointing at null. The empty list is one pointer, not nothing. With the header in place, even that case runs the ordinary spelling. engine.next holds null, so X’s coupling ← null and engine.next ← X are the same two writes. And the rake reads X: one coach, coupled to the engine ahead and to null behind. Front, middle, empty — three situations, one spelling. Test it yourself on all three rows of the ledger below. That is the header’s whole gift. It converts the question “am I at the boundary?” into a question that can always be answered: “who is behind me?” And behind every coach, worst case, stands the engine.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the header — two front insertions, one single spelling',
    steps: [
      'Take the express as the yard opens: the engine stands in place as the header, engine.next holds C1, and the fresh coach X waits in the siding, coupled to nothing.',
      'So, run the uniform insert: X.next ← engine.next — the newcomer anchors the old first coach before anything turns — and then engine.next ← X. Two re-directions. And the head pointer, which names the engine, is never written.',
      'Now, read the rake: X C1 C2 … C8 — X sits at the front, every original coach exactly where it stood, nothing re-spotted, nothing searched.',
      'Now, take a second fresh coach Y and run the very same spelling: Y.next ← engine.next, which now holds X, and then engine.next ← Y. The rake reads Y X C1 … C8.',
      'Hence the census: two insertions, four re-directions, zero branches consulted. And had the rake been empty? The identical two writes would have coupled X alone, because engine.next holding null is just another value to anchor.',
    ],
    answer: 'Every front insertion is insert-after-the-engine — two re-directions, one spelling — and the head pointer itself never changes.',
  },

  {
    kind: 'algorithm',
    title: 'INSERT-AFTER-NODE — the uniform coupling',
    lines: [
      { code: 'insertAfter(node, newCoach):', note: 'one verb for every position: behind the engine, behind C3, into an empty rake' },
      { code: '  newCoach.next ← node.next', note: 'ANCHOR FIRST — the newcomer adopts the old coupling’s target before anything turns' },
      { code: '  node.next ← newCoach', note: 'only now does the old coupling turn — at no instant was any coach unreachable' },
    ],
    note: 'Two writes, no branch, $O(1)$ — and the order of the two lines is not style. Reverse them and the anchor is destroyed before it is used.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The clerk who re-couples too soon',
    text: 'Swap the two lines — write node.next ← newCoach first — and the damage is instant and silent. The old value of node.next is overwritten before anyone saved it. The whole tail of the rake is still coupled to itself. But no pointer from the engine reaches it any more. And the second line, newCoach.next ← node.next, now copies the newcomer’s own position into itself. No error is raised. The ledger simply lies. This is the **anchor law** in miniature, and it is why every correct re-coupling in this lesson is written in the same order: the new coupling holds the old target before the old coupling turns.',
  },

  {
    kind: 'table',
    caption: 'The header ledger — three different situations at the front, and one single spelling for all three',
    head: ['Situation', 'engine.next before', 'The two writes', 'The rake reads after'],
    rows: [
      ['Fresh X behind the engine', 'C1', 'X.next ← C1 · engine.next ← X', 'X C1 C2 … C8'],
      ['Fresh Y behind the engine', 'X', 'Y.next ← X · engine.next ← Y', 'Y X C1 … C8'],
      ['First coach into an empty rake', 'null', 'X.next ← null · engine.next ← X', 'X'],
    ],
  },

  { kind: 'heading', text: 'The traversal craft — two hands on the rake' },

  {
    kind: 'para',
    text: 'Now the walk itself — and a job that needs it. A coach must come out of the middle of a rake. A brake test failed. A berth board must be swapped. But the yard guard cannot “just pull it”. Why not? A singly linked coach knows exactly one neighbour: the coach its own coupling points at. It does not know who points at it. To unhook C4 you must write the coupling of C3, the coach behind. And to write C3’s coupling you must first reach C3 — which means walking from the engine. Lesson 3.1’s access honesty now carries a working purpose. The walk is not a cost to grumble at. It is how the predecessor is found at all.',
  },

  {
    kind: 'para',
    text: 'The discipline that does this safely uses two pointers, never one — the pins name it the **two-pointer discipline**. prev is the hand on the coach behind. curr is the hand on the coach at hand. The pair advances one coach at a time: curr steps onto the next coach, and prev follows onto the coach curr just left. Because the engine stands permanently at the front, prev starts at the engine — never at null. So even the first coach of the rake has a “coach behind it”. That is the header’s gift to the walk, just as much as to the insert. The pair starts at (engine, C1), and the boundary case is gone before the first step is taken.',
  },

  {
    kind: 'para',
    text: 'Why two hands rather than one? Because the edit is written in prev’s coupling while curr is being examined. Picture a one-handed walk. It arrives at the doomed coach holding only curr. The predecessor is already behind it, one coupling back — with no hand on it. The walker must either start over and walk again, or guess. Neither is good. Two hands make the walk single-pass: prev is already standing where the write will happen, curr is already what the write will bypass, and the re-direction is one line. Two hands, one pass — that is the whole trick. This is the shape of every careful list edit in this book — walk to the pair, then write one coupling. And the deletion re-direction walked below is spelled with exactly these two hands.',
  },

  {
    kind: 'para',
    text: 'The discipline’s other half protects the walk’s start, and the pins name it the **sentinel discipline**: never lose the head. The guard always returns to the engine. The engine is the fixed home the rake is reached through, and no walk may write it. Now for the classic bug. A count-walk uses the head pointer itself as its cursor, and each step overwrites the only record of where the rake begins. The walk ends with the head pointer holding null. The engine still stands in the yard. The coaches are still coupled. But no pointer reaches either — and the rake is orphaned. The fix is the vocabulary of this section: the head is read into a cursor, and the cursor — prev and curr — does the moving.',
  },

  {
    kind: 'algorithm',
    title: 'THE ORPHAN WALK — a bug on the plate',
    lines: [
      { code: 'countWalk(rake):   // WRONG — the bug, kept for the lesson', note: 'the intent is innocent: count the coaches by walking to the end' },
      { code: '  while head ≠ null:', note: 'the head itself is the walking variable — every iteration overwrites it' },
      { code: '    head ← head.next', note: 'after the van’s null coupling is read, the head pointer holds null and the rake is orphaned' },
    ],
    note: 'Trace it on the express: the head walks C1, C2, … C8, then null — and the eight coaches, still coupled, are unreachable. The fix is one declaration different: copy the head into a cursor, walk with curr, and never write head.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The orphaned rake',
    text: 'The orphan does not crash anything — and that is exactly what makes it the classic bug. The coaches stand in the siding, coupled exactly as before. A program that happened to keep another pointer into the middle of the rake would still find its coach. What is lost is the entrance. The head was the only pointer into the chain, and it now holds null. In languages with manual memory management, the orphaned nodes are also unfreed: memory booked forever for a rake nobody can reach. The sentinel discipline is the standing rule. The head is read, never written. Every walk moves a cursor, and the guard always returns to the engine.',
  },

  {
    kind: 'para',
    text: 'With both hands and the head law in place, the deletion re-direction is one line of craft. Watch a real job. The short six-coach turn of the express — C1 through C6, with C7 and C8 laid up in the siding — rolls into the yard, and C4 has failed its brake test. The hands start at (engine, C1) and advance by couplings — (C1, C2), then (C2, C3) — until curr rests on the doomed coach: prev = C3, curr = C4. Can you see the two hands doing all the work? The unhooking is a single write, the deletion re-direction: prev.next ← curr.next. C3’s coupling, which pointed at C4, now points at C5. C4 walks away to the siding, coupled to nothing that reaches it. And the turn reads C1 C2 C3 C5 C6. One link written, no coach moved — against the chapter 2 delete at berth 5, which pulled 67 records one berth toward the head.',
  },

  {
    kind: 'algorithm',
    title: 'UNHOOK — the deletion re-direction, guarded by the header',
    lines: [
      { code: 'unhook(prev, curr):', note: 'the two-pointer pair already stands: prev behind, curr doomed' },
      { code: '  prev.next ← curr.next', note: 'the one re-direction — the coach behind is re-coupled past the doomed coach' },
      { code: '  curr.next ← null', note: 'hygiene: the departing coach carries no live coupling into the siding' },
      { code: '  return curr', note: 'the coach itself is handed back — to the siding, to the records, to memory' },
    ],
    note: 'Because prev starts at the engine, the first coach is unhooked by the same line — prev.next is then the engine’s own coupling. The bare head would have needed a branch here; the header has already absorbed it.',
  },

  {
    kind: 'table',
    caption: 'The unhooking on the short turn — before and after, with one link written',
    head: ['State', 'The turn reads', 'The coupling that changed'],
    rows: [
      ['Before the brake test fails', 'engine · C1 C2 C3 C4 C5 C6', 'C3.next → C4, and C4.next → C5'],
      ['Hands in position', 'prev = C3 · curr = C4', 'the walk read engine.next, C1.next, C2.next, C3.next'],
      ['After prev.next ← curr.next', 'engine · C1 C2 C3 C5 C6', 'C3.next → C5 — one write, and C4 is uncoupled'],
    ],
  },

  {
    kind: 'para',
    text: 'The two hands have now done the yard’s quiet daily work: find a predecessor, write one coupling. Their masterpiece is louder. It is dusk in the maintenance siding, and the four-coach rake M1-M2-M3-M4 stands there. The far depot’s inspection line will only take it from the far end first — the rake must present M4 where it now presents M1. The yard could drag four coaches around the siding, of course. But the craft does something quieter, and stranger. It leaves every coach exactly where it stands. And it turns every coupling around.',
  },

  { kind: 'heading', text: 'THE REVERSAL — turning every coupling around' },

  {
    kind: 'para',
    text: 'A **reversal** re-orients a linked list in place: same coaches, same sidings, every coupling turned to point where it was pointed from — so that the rake reads backwards without a single coach moving. The maintenance siding keeps no spare engine. Its head pointer names M1 directly. So this is the one walk of the lesson where prev genuinely starts at null. Watch how the craft absorbs that boundary. Not with a branch before the loop — but as the loop’s own first turn. And the walk needs a third hand beyond prev and curr: the anchor next, saved before any coupling turns. Why? Because the moment M1’s coupling is re-directed, the forward road to M2 is gone. The walk must already be holding M2 somewhere. Three hands, then: prev behind, curr at hand, next ahead — the anchor law of this lesson’s opening, now drawn with three fingers. The figure below walks all four hops. The next section names every hand at every hop.',
  },

  {
    kind: 'figure',
    caption: 'The reversal walk: the maintenance rake M1-M2-M3-M4 drawn at its four visit moments — prev and curr named at every hop (at M1, prev is null), each visit turning one coupling around (emerald arcs), until one head re-assignment leaves the rake reading M4-M3-M2-M1. Four coaches, four coupling re-directions, one head re-assignment — and no coach moved in the siding.',
    svg: ds32ReversalWalkSvg(),
  },
]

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
    text: 'Walk it slowly now, the way the yard master teaches it — naming every hand at every hop. Slow is smooth, the yard master says. Hop 1, standing at M1: prev = null, curr = M1. The anchor goes first — next ← curr.next, so M2 is held before anything turns. Then the turn: curr.next ← prev, which writes M1.next ← null. In one line the old head has become the new tail. M1 is still the first coach in the siding. But nothing points to it from behind any more. And the reversed portion of the rake — read from M1 forward — is already finished: a prefix of length one. The hands advance: prev ← curr, which is M1, and curr ← next, which is M2. The walk steps on.',
  },

  {
    kind: 'para',
    text: 'Hop 2, standing at M2 with prev = M1: the anchor next ← M3, the turn M2.next ← M1 — and the reversed prefix reads M2-M1, two coaches long. Hop 3, standing at M3 with prev = M2: anchor M4, turn M3.next ← M2, prefix M3-M2-M1. Now notice what has not happened. No coach has moved. No coupling has been written twice. And the untouched part of the rake — M3 to M4 at hop 3, then only M4 — still points forward: an ordinary rake attached to a backwards one. The walk is a moving boundary. Everything behind the boundary is reversed. Everything ahead of it is untouched. And the boundary itself is the pair of hands. Keep that picture, and the walk reads itself.',
  },

  {
    kind: 'para',
    text: 'Hop 4, standing at M4 with prev = M3: the anchor next ← curr.next reads null — M4 is the van of this little rake. And the turn M4.next ← M3 completes the reversed prefix: M4-M3-M2-M1. The hands advance: prev ← M4, curr ← null — and the loop condition fails. The walk is over. One act remains, and the census insists on counting it separately: the head re-assignment, head ← prev. The head pointer, which has named M1 since the siding was made up, now names M4. One write — the only write the whole walk makes outside the loop. The rake reads M4-M3-M2-M1. And M1’s coupling, turned at hop 1, holds the null that ends it.',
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
    title: 'Illustration 2. Walk the reversal — the maintenance rake at dusk',
    steps: [
      'Take the siding as it stands: the head names M1, the couplings run M1 → M2 → M3 → M4 → null, and the inspection line waits for M4 first.',
      'So, run the four hops with every hand named: at M1 (prev = null) turn M1.next ← null; at M2 (prev = M1) turn M2.next ← M1; at M3 (prev = M2) turn M3.next ← M2; at M4 (prev = M3) turn M4.next ← M3 — the anchor save comes before every turn, and every turn writes exactly one coupling.',
      'Now, end the walk: curr ← null fails the loop, prev rests on M4, and the single head re-assignment, head ← prev, names M4.',
      'Check the reading from the new head: M4-M3-M2-M1 — every coupling now points where it was pointed from, and M1’s null ends the rake exactly where M4’s null used to.',
      'Hence the census, exactly as the pins record it: four coaches, four coupling re-directions, one head re-assignment — and no coach re-spotted in the siding. The steel never moved. Only the couplings turned.',
    ],
    answer: 'The rake reads M4-M3-M2-M1 after four re-directions (M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3) and one head re-assignment (head ← M4); no coach moved.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The reversal census',
    text: 'Four coaches, four coupling re-directions, ONE head re-assignment — and nothing else. The count generalizes honestly. A rake of $n$ coaches reverses with $n$ coupling writes and one head write, which is $O(n)$ — the same class as the traversal it rides on. And it is the cheapest possible full reversal, since every coupling must be written at least once, and the head must move at least once. What the census forbids is just as instructive. No coach moves. No coupling is written twice. No new memory is spent. The reversal is **in place** — only the links learn a new direction.',
  },

  {
    kind: 'para',
    text: 'The reversal shows the two hands at full stretch — three hands, counting the anchor. Before the craft moves on to rakes with more couplings than directions, it is worth one long look at the quieter job these same hands do every morning. Why does it matter? Because the deletion re-direction walked earlier in this lesson is the operation the next structure will be judged against. The plate below gathers the whole discipline on the six-coach short turn: the walk from the engine, the stop at the doomed coach, and the single re-direction that unhooks it. And in the second panel, for the contrast, stands the chapter 2 ghost.',
  },

  {
    kind: 'figure',
    caption: 'The two-pointer discipline on the short turn: prev and curr marched from (engine, C1) through (C1, C2) and (C2, C3) all the way to (C3, C4), and the deletion re-direction prev.next ← curr.next — C3’s coupling re-directed past the doomed C4 straight to C5 (emerald), C4’s own coupling dying with it (dashed) as the coach walks away. One link written, against the slab’s 67-record ripple — and the engine never moved.',
    svg: ds32TwoPointerSvg(),
  },

  {
    kind: 'para',
    text: 'Read the plate in the order the yard works it. The hands start at the engine — the header again, turning the boundary into just another starting position — and advance by couplings until curr rests on the failed coach. The re-direction is the one emerald write: prev.next ← curr.next, C3’s coupling now reaching past C4 to C5. The array chapter’s ghost stands in the second panel. The same “remove the fourth item” on the contiguous slab of berths is a 67-record ripple, one berth at a time. The coupled rake pays one re-direction. But notice what it paid earlier, in a time the plate does not show: the walk that found the pair, reading couplings from the engine — that is the hidden invoice. And that invoice is exactly what the next structure cancels.',
  },

  { kind: 'heading', text: 'The doubly linked craft — one coupling for each direction' },

  {
    kind: 'para',
    text: 'What was the honest price of the unhooking? Never the re-direction — that was one write. The price was the walk. To unhook C4, the guard had to reach C3 first, because a singly linked coach does not know its own predecessor. The fix is easy to say: give every coach a second coupling. A **doubly linked list** is a list in which each node carries two pointers — a **front coupling** to its predecessor and a **back coupling** to its successor — so every coach knows both its neighbours at once. Two hands per coach, if you like: one for each neighbour. The express, re-coupled this way, carries two couplings per coach. And the chapter’s census counts the difference: 16 links on the eight-coach doubly rake — 14 live, each adjacent pair coupled in both directions, plus two nulls. The nulls sit at the bookends. C1’s front coupling hangs where the engine’s side begins. And the van C8’s back coupling hangs where the rake ends.',
  },

  {
    kind: 'para',
    text: 'The first dividend is the **backward walk**. On the singly rake the guard van was a dead end. Its coupling was null, and the rake could only be read forward. On the doubly rake the van turns around and walks home: C8 → C7 → C6 → …, riding the front couplings — seven hops from the van to C1. Try it in your head: C8, then C7, then C6, and so on all the way home. The traversal verb now takes a direction, and the census walk can start from either end. Lesson 3.1’s access honesty is unchanged: reaching C5 still costs the forward walk. But the rake has grown a second face. The yard master who needs to check the tail no longer pays the full walk to reach it.',
  },

  {
    kind: 'para',
    text: 'The second dividend is the one the plate was building to: **known-node deletion** — deleting a node already in hand. A direct hand on the node, say C4 itself, costs no walk at all. Why? Because C4’s own two couplings hand over both neighbours at once: the front coupling gives C3, the back coupling gives C5. The splice is two re-directions, and the pins’ phrasing is exact: the neighbours are re-coupled to each other. C3’s back coupling now points at C5. C5’s front coupling now points at C3. The rake closes over the gap from both sides. Two writes, and the coach is gone. That is $O(1)$: constant work, independent of the rake’s length. One honest caveat travels with it. The $O(1)$ buys the re-wiring of a node already in hand. Finding C4 by number from the engine is still the forward walk. The doubly craft cheapens the edit — not the search.',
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
    text: 'The second coupling is not free, and the honest ledger records both columns. Every coach now spends a field on its front coupling. The rake’s link census doubles, from 8 coupling fields to 16. And every insertion inherits double duty: a coach coupled between C3 and C4 must be stitched with its own two couplings, while each neighbour’s matching coupling is re-directed — where the singly insert re-directed two links in total. The trade is the chapter’s whole story at a new octave. The doubly rake buys $O(1)$ deletion at a known node, and a walkable tail. It pays in link fields and in re-direction discipline. Every edit now maintains two invariants instead of one. And the classic doubly bug — one side re-directed, the other forgotten — tears the rake on the next backward walk.',
  },

  {
    kind: 'para',
    text: 'The railway has one more variant in service, and it changes the craft’s last rule. The valley’s loop service closes the ring: the van’s coupling, null on the ordinary rake, is hooked back to the engine. So the rake has no end at all — walk forward from any coach, and you come home. This is the **circular list**, and the craft change is exactly the termination discipline. One rule changes; everything else you know still holds. The ordinary walk stops at null. On a ring there is no null to meet — so the walk needs a landmark. A census walk must remember where it started. The discipline is **stop-at-the-head**: begin at the engine’s first coupling, touch each coach once, and stop the moment the cursor is back at the engine. The pins pair the two traps deliberately. The line’s classic bug loses the head and orphans the rake. The ring’s classic bug never checks the start and walks forever. The cure is the same both times: the engine is the fixed point — never overwritten on the line, never passed unmarked on the ring.',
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
      { term: 'doubly linked list', def: 'A list in which every node carries two pointers — a front coupling to its predecessor and a back coupling to its successor. The 8-coach express carries 16 links this way: 14 live plus two nulls.' },
      { term: 'front coupling', def: 'The pointer to the node behind — on the express, C1’s front coupling is the engine-side null of the doubly rake.' },
      { term: 'back coupling', def: 'The pointer to the node ahead — the ordinary coupling of the singly rake, now one of a pair.' },
      { term: 'backward walk', def: 'A traversal ridden on the front couplings — from the van C8 all the way home to C1 in 7 hops.' },
      { term: 'circular list', def: 'A list whose last node is coupled back to the first — the loop service: the van’s coupling returns to the engine, there is no null anywhere, and walks stop at the head, not at null.' },
      { term: 'known-node deletion', def: 'Deleting a node already in hand — the doubly splice of two re-directions, $O(1)$, against the singly walk that must first find the predecessor.' },
    ],
  },
]

/* =================================================================== */
/* THE DOUBLY PLATE (solution figure, pins A07, B06): the first five  */
/* coaches of the express, each carrying a front and a back          */
/* coupling — forward couplings drawn above each gap, backward       */
/* below — the two nulls at C1’s front and C5’s back, and the        */
/* backward walk drawn beneath (C5 → C1 in 4 hops; on the full      */
/* 8-coach rake the same walk runs C8 → C1 in 7 hops).              */
/* =================================================================== */
function ds32DoublyPlateSvg(): string {
  const W = 940
  const H = 336
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const light = '#94a3b8'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const accent = '#7c3aed'
  const warning = '#dc2626'

  const xs = [16, 213, 410, 607, 804]
  const cw = 118
  const bh = 40
  const y = 120
  const midF = 136
  const midB = 152

  let svg =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The doubly linked plate — a coupling for each direction</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">The first five coaches of the express: every coach carries a back coupling (drawn above each gap) and a front coupling (below).</text>'

  // coach boxes with front | data | back cells
  for (let i = 0; i < 5; i++) {
    svg +=
      '<rect x="' + xs[i] + '" y="' + y + '" width="' + cw + '" height="' + bh + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
      '<line x1="' + (xs[i] + 40) + '" y1="' + y + '" x2="' + (xs[i] + 40) + '" y2="' + (y + bh) + '" stroke="' + light + '" stroke-width="1"/>' +
      '<line x1="' + (xs[i] + 80) + '" y1="' + y + '" x2="' + (xs[i] + 80) + '" y2="' + (y + bh) + '" stroke="' + light + '" stroke-width="1"/>' +
      '<text x="' + (xs[i] + 20) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">front</text>' +
      '<text x="' + (xs[i] + 60) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">C' + (i + 1) + '</text>' +
      '<text x="' + (xs[i] + 99) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">back</text>'
  }

  // forward couplings (back cells) above the gaps
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + cw
    const x2 = xs[i + 1]
    svg +=
      '<line x1="' + x1 + '" y1="' + midF + '" x2="' + (x2 - 8) + '" y2="' + midF + '" stroke="' + structure + '" stroke-width="1.6"/>' +
      '<polygon points="' + x2 + ',' + midF + ' ' + (x2 - 9) + ',' + (midF - 4.5) + ' ' + (x2 - 9) + ',' + (midF + 4.5) + '" fill="' + structure + '"/>'
  }

  // backward couplings (front cells) below the gaps
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i + 1]
    const x2 = xs[i] + cw
    svg +=
      '<line x1="' + x1 + '" y1="' + midB + '" x2="' + (x2 + 8) + '" y2="' + midB + '" stroke="' + emerald + '" stroke-width="1.6"/>' +
      '<polygon points="' + x2 + ',' + midB + ' ' + (x2 + 9) + ',' + (midB - 4.5) + ' ' + (x2 + 9) + ',' + (midB + 4.5) + '" fill="' + emerald + '"/>'
  }

  // the two nulls, as slashes through the bookend cells
  svg +=
    '<line x1="18" y1="158" x2="54" y2="122" stroke="' + warning + '" stroke-width="1.6"/>' +
    '<text x="36" y="176" text-anchor="middle" font-size="12" fill="' + warning + '">null</text>' +
    '<line x1="886" y1="158" x2="920" y2="122" stroke="' + warning + '" stroke-width="1.6"/>' +
    '<text x="903" y="176" text-anchor="middle" font-size="12" fill="' + warning + '">null</text>'

  // the backward walk: C5 → C1, drawn beneath
  svg +=
    '<path d="M 863,160 V 208 H 75 V 160" fill="none" stroke="' + accent + '" stroke-width="2"/>' +
    '<polygon points="75,160 70,169 80,169" fill="' + accent + '"/>'
  const hopX = [764, 567, 370, 173]
  for (let i = 0; i < 4; i++) {
    svg += '<text x="' + hopX[i] + '" y="230" text-anchor="middle" font-size="12" fill="' + accent + '">hop ' + (i + 1) + '</text>'
  }
  svg +=
    '<text x="863" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="' + accent + '">start: C5</text>' +
    '<text x="75" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="' + accent + '">home: C1 — 4 hops</text>'

  // the census
  svg +=
    '<text x="16" y="292" font-size="12" fill="' + ink + '">The full 8-coach doubly rake: 2 couplings per coach → 16 links = 14 live + 2 null (C1’s front · the van C8’s back).</text>' +
    '<text x="16" y="312" font-size="12" fill="' + midInk + '">On the full rake the same backward walk runs C8 → C1: 7 hops · delete a known coach: two re-directions, O(1).</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The doubly linked plate: five coaches, each carrying a front coupling drawn below each gap and a back coupling drawn above, with a null at C1’s front cell and another null at C5’s back cell. The backward walk is drawn beneath, starting at C5 and running home to C1 in four hops; on the full eight-coach rake the same backward walk costs seven hops, and the full doubly census is sixteen links: fourteen live plus two nulls." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    svg +
    '</svg>'
  )
}

/* =================================================================== */
/* THE CIRCULAR PLATE (solution figure, pins B07, B08): the valley’s  */
/* loop service — the eight coaches and the engine closed into a     */
/* ring, the van’s coupling (emerald) returning to the engine; the  */
/* census walk starts at the engine’s first coupling and stops at    */
/* the engine — stop-at-the-head, never at null.                     */
/* =================================================================== */
function ds32CircularPlateSvg(): string {
  const W = 940
  const H = 448
  const ink = '#1e293b'
  const midInk = '#334155'
  const secondary = '#64748b'
  const panel = '#e2e8f0'
  const structure = '#2563eb'
  const emerald = '#059669'
  const amber = '#d97706'

  const cx = 470
  const cy = 250
  const rx = 330
  const ry = 140
  const pt = (deg: number): [number, number] => [
    cx + rx * Math.cos((deg * Math.PI) / 180),
    cy + ry * Math.sin((deg * Math.PI) / 180),
  ]

  // node centres: the engine at the bottom, C1..C8 clockwise around the ring
  const nodes: { x: number; y: number; w: number; h: number; label: string[] }[] = []
  const [ex, ey] = pt(90)
  nodes.push({ x: ex, y: ey, w: 96, h: 30, label: ['engine', 'header'] })
  for (let i = 1; i <= 8; i++) {
    const [nx, ny] = pt(50 - 40 * (i - 1))
    nodes.push({ x: nx, y: ny, w: 52, h: 26, label: ['C' + i] })
  }

  let svg =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="' + ink + '">The loop service — the van coupled back to the engine</text>' +
    '<text x="16" y="40" font-size="12" fill="' + secondary + '">The valley’s loop service: the van’s coupling returns to the engine, closing the rake into a ring — the walk never meets null.</text>'

  // couplings around the ring; the closing one (C8 → engine) in emerald
  for (let i = 0; i < 9; i++) {
    const src = nodes[i]
    const dst = nodes[(i + 1) % 9]
    const dx = dst.x - src.x
    const dy = dst.y - src.y
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const rS = i === 0 || i === 8 ? 56 : 36
    const rD = (i + 1) % 9 === 0 ? 56 : 36
    const x1 = src.x + ux * rS
    const y1 = src.y + uy * rS
    const x2 = dst.x - ux * rD
    const y2 = dst.y - uy * rD
    const color = i === 8 ? emerald : structure
    const sw = i === 8 ? '2' : '1.6'
    svg +=
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - ux * 9) + '" y2="' + (y2 - uy * 9) + '" stroke="' + color + '" stroke-width="' + sw + '"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - ux * 9 - uy * 4.5) + ',' + (y2 - uy * 9 + ux * 4.5) + ' ' + (x2 - ux * 9 + uy * 4.5) + ',' + (y2 - uy * 9 - ux * 4.5) + '" fill="' + color + '"/>'
    if (i === 8) {
      svg += '<text x="354" y="366" text-anchor="middle" font-size="12" font-weight="700" fill="' + emerald + '">the closing link</text>'
    }
  }

  // node boxes
  for (let i = 0; i < 9; i++) {
    const n = nodes[i]
    const bx = n.x - n.w / 2
    const by = n.y - n.h / 2
    if (i === 0) {
      svg +=
        '<rect x="' + bx + '" y="' + by + '" width="' + n.w + '" height="' + n.h + '" fill="' + panel + '" stroke="' + ink + '" stroke-width="1.6"/>' +
        '<text x="' + n.x + '" y="' + (n.y - 1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">engine</text>' +
        '<text x="' + n.x + '" y="' + (n.y + 12) + '" text-anchor="middle" font-size="12" fill="' + secondary + '">header</text>'
    } else {
      svg +=
        '<rect x="' + bx + '" y="' + by + '" width="' + n.w + '" height="' + n.h + '" fill="' + panel + '" stroke="' + midInk + '" stroke-width="1.4"/>' +
        '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + n.label[0] + '</text>'
    }
  }

  // the start · stop chip above the engine, inside the ring
  const chipW = Math.round('start · stop'.length * 7) + 14
  svg +=
    '<rect x="' + (cx - chipW / 2) + '" y="351" width="' + chipW + '" height="16" rx="8" fill="' + panel + '" stroke="' + amber + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="363" text-anchor="middle" font-size="12" fill="' + ink + '">start · stop</text>'

  // the discipline, written in the ring’s hollow centre
  svg +=
    '<text x="' + cx + '" y="228" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">the census walk: curr ← engine.next</text>' +
    '<text x="' + cx + '" y="250" text-anchor="middle" font-size="12" fill="' + midInk + '">touch every coach once around the ring — eight on the express</text>' +
    '<text x="' + cx + '" y="270" text-anchor="middle" font-size="12" fill="' + midInk + '">stop when curr = engine — never at null</text>'

  // the census line
  svg +=
    '<text x="' + cx + '" y="426" text-anchor="middle" font-size="12" fill="' + ink + '">no null anywhere on the ring — the van’s coupling is the live closing link home (emerald)</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The loop service: the engine as header at the bottom of a ring of eight coaches, with the forward couplings running from the engine to C1 and onward through C8, and the van’s coupling returning to the engine as the live closing link. The census walk starts at the engine’s first coupling, touches every coach once, and stops when the cursor is back at the engine — stop-at-the-head, never at null, for there is no null on the ring." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    svg +
    '</svg>'
  )
}

export const blocks32c: Block[] = [
  { kind: 'heading', text: 'The census, the exam lens, and the door ahead' },

  {
    kind: 'para',
    text: 'Close the lesson with the count that owns it all — the **traversal census**. Walking the whole 8-coach rake touches every coupling once: the seven live couplings, read one after another, and the van’s null that ends the walk. That is $O(n)$ work, and the class is no accident. It is the access honesty of lesson 3.1, grown to full size. Reaching C5 was four coupling hops — a traversal stopped early. Searching for a coach is a traversal with a verdict at every stop. The reversal is a traversal that writes as it walks. One verb, one price: on a linked structure, any job that must see an arbitrary portion of the rake pays linearly. And the craft of this lesson — two hands, anchored turns, a header — is what lets that linear walk be done safely, rather than not at all.',
  },

  {
    kind: 'para',
    text: 'The search census of the pins deserves its last hearing, because it decides what a linked structure can never do. Searching for a coach means walking to it. And the binary search of chapter 1 cannot ride here. Why? Jumping to the middle of a linked rake is impossible, because there is no middle to jump to. The couplings name no arithmetic, so no probe can skip a coach. The linked search is honest linear work, every time. The structure’s answer to “search faster” is to change structures, not to strain this one. That honesty is the border of this chapter. The slab and the rake split the workload between them. And chapter 4 will build its stacks and queues on both sides of that border.',
  },

  {
    kind: 'para',
    text: 'Stand the two columns side by side one last time, now with the craft complete. The array: access $O(1)$ — one computed read for any berth — and insert $O(n)$, the 67-shift ripple on a full coach. The coupled rake: access $O(n)$ — the walk — and insert at a known node $O(1)$, two re-directions. Deletion at a known node is $O(1)$ on the doubly rake: two re-directions and no walk at all. Neither column wins. They price different work. When the day’s job is reach-into-the-middle-and-read, the slab is the honest tool. When it is couple and uncouple at points already in hand, the rake is. Chapter 1’s promised cost table has been telling the truth all along. And the lesson of this chapter is simply this: know which job the day is doing, before choosing the structure.',
  },

  {
    kind: 'para',
    text: 'One cost the table does not show, because it lives below the structure: locality. The slab’s records sit side by side. Walking it, the machine strides contiguous memory, and modern hardware rewards the stride. The coupled rake’s coaches sit wherever the yard work put them. Each coupling is a jump to a fresh address, and nothing about a link promises that the next coach stands near the last. This is the honest price under the price. It is named lightly here, and owned fully by the machine-level view on the systems shelf. And it is why a linked structure that merely imitates an array’s job list pays for nothing. The coupling earns its keep where the day’s verbs are inserts, deletions and walks. The language-level list libraries of the C Programming and Java books are built on exactly that earning.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — the after-state is the question',
    text: 'The GATE CSE Section 4 families for this material are the reversal trace and the pointer-rewiring MCQ: given a sequence of coupling assignments, what does the rake read afterwards? The discipline is the one this lesson drilled. Track prev and curr on paper, hop by hop. Distrust any answer reached by staring at the code. The standing traps are all in this lesson: the swapped-order insert that orphans the tail (the anchor law), the head-as-cursor walk that ends at null, the reversal option that forgets the head re-assignment or M1’s turn to null, and the doubly deletion that re-directs one side only. In every family the options are **after-states** — the couplings as they stand when the dust settles. Draw the couplings, not the code, and the wrong options eliminate themselves.',
  },

  {
    kind: 'para',
    text: 'The craft is complete. The header made the front uniform. The two hands made the walk safe. The reversal turned the whole rake in place — four coaches, four re-directions, one head write. The second coupling made deletion constant. And the ring made null optional. That is the whole craft, start to finish. What the railway now owns is a structure that edits cheaply anywhere a hand already rests. So the obvious next question is: what does the world do with such a structure? The applications seat (3.3) answers with the classic pair. Fare polynomials, stored as coupled coefficient lists. And the off-season booking grid, stored sparse — both sparse in the index, both selling the trade this chapter priced. The off-season grid holds only 26 bookings in its 576 cells. And the doorstep beyond is chapter 4, where the plate dispenser and the tea-stall line return as the stack and the queue — implemented now on both structures, slab and couplings, so that the two columns of the cost table can be compared on real work.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'traversal census', def: 'Walking the whole rake, every coupling touched once — the list’s $O(n)$ honesty, the very class that access, search and reversal all share.' },
      { term: 'reversal', def: 'Re-orienting a linked list in place — every coupling turned ($n$ writes) and the head re-assigned once. No node moves.' },
      { term: 'in place', def: 'Without new memory and without moving the records — only the couplings are re-directed. The census of an in-place operation is couplings written, plus one head write if the structure has a head.' },
      { term: 'after-state', def: 'The configuration of couplings after a re-wiring sequence — the very thing examination questions and production bug reports both ask about.' },
    ],
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The yard clerk must couple a fresh coach X at the very front of the rake — directly behind the engine, ahead of C1. With the engine as a header node, how is the insertion priced? And what does the code branch on?',
        options: [
          'Two re-directions — engine → X and X → C1 — and the head pointer itself must be re-coupled to X',
          'One re-direction — X → C1 — because the engine’s coupling is already correct',
          'Two re-directions — engine → X and X → C1 — but a check for the empty rake adds a special case',
          'Four re-directions — the coupling turns at both the engine and at C1, twice each',
          'Two re-directions — engine → X and X → C1 — with no branch at all: the front insert is spelled exactly like any interior insert',
        ],
        answer: 4,
        explain:
          'The header’s whole gift is uniformity. The engine is a real node, standing permanently before C1, so the front insert is insert-after-the-engine — X.next ← engine.next, then engine.next ← X — the same two writes, in the same order, as inserting X after C3. Option 0 re-couples the head pointer, and that is precisely what the header makes unnecessary: the head names the engine and never changes. Option 1 undercounts — a front insert always writes two couplings, the newcomer’s and the anchor node’s. Option 2 invents a branch that does not exist. The empty rake runs the identical two writes with engine.next holding null, and that is why the empty-rake law — the head pointing at null, one pointer, not nothing — costs no special case. Option 3 doubles the count with no mechanism behind it: no insert anywhere re-directs a coupling twice.',
      },
      {
        q: 'A careless count-walk runs on the 8-coach express: while head ≠ null: head ← head.next. What does the head pointer hold when the walk ends? And what has become of the rake?',
        options: [
          'C8, the last coach visited — the count simply stands there',
          'null — the eight coaches are still coupled to one another, but no pointer reaches them: the rake is orphaned',
          'C1 again — the couplings wrap around and the walk comes home',
          'the number 8 — the loop leaves a count behind',
          'Nothing changes — reading a pointer’s target never alters the pointer',
        ],
        answer: 1,
        explain:
          'The walk uses the head pointer itself as the cursor, and each step overwrites it. After arriving at C8 the loop runs once more. That final step reads the van’s null coupling. The loop condition fails, and the head pointer ends holding null. The coaches are still coupled to one another in the siding — but the head was the only road in. The rake is orphaned, the classic bug this lesson names. Option 0 stops the trace one step early: the step that departs from C8 writes the van’s null into the head, so the walk never ends holding C8. Option 2 describes the circular loop service, where a coupling does return home — but this rake is the ordinary singly one, and the van’s coupling is null. Option 3 confuses a pointer with a counter: nothing in the loop counts anything. Option 4 names the fix, not the bug: a correct walk copies the head into a separate cursor and never writes head.',
      },
      {
        q: 'The maintenance rake M1-M2-M3-M4 is reversed in place, coupling by coupling. Give the census: re-directions, head re-assignments, and coaches re-spotted in the siding.',
        options: [
          'Four coupling re-directions, one head re-assignment (head ← M4), zero coaches moved',
          'Three coupling re-directions — only the interior couplings turn — and one head re-assignment',
          'Four coupling re-directions, one head re-assignment, and the four coaches re-spotted in reverse order',
          'Eight coupling re-directions — each coupling is turned and then turned back',
          'Three coupling re-directions and no head re-assignment — M1 keeps the head',
        ],
        answer: 0,
        explain:
          'The loop body runs once per coach, and it turns exactly one coupling per run: M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3 — four re-directions. Then one head write lands the head on M4, and the rake reads M4-M3-M2-M1. Option 1 forgets the first turn: M1’s coupling to null is a genuine re-direction — it terminates the new tail, and without it a walk off the reversed rake would never find its end. Option 2 imports the array’s habit — reversal by moving records. On a coupled rake the coaches never move; only the couplings turn. Option 3 doubles the count: the walk turns each coupling exactly once, never back. Option 4 keeps the head at M1, which leaves the entrance coupled to what is now the tail — the walk’s final act is precisely the one head re-assignment to M4.',
      },
      {
        q: 'On the 8-coach doubly linked rake, the guard already holds coach C4 itself — a direct hand on the node — and must delete it. So what does the deletion cost?',
        options: [
          '$O(n)$ — the guard must still walk from C1 until a hand rests on C3',
          '$O(n)$ — the deletion re-directs a coupling for every coach behind C4',
          '$O(1)$ — one link re-directed, C3 → C5, and C5’s front coupling needs no change',
          '$O(1)$ — two links re-directed: C3’s back coupling to C5 and C5’s front coupling to C3, the neighbours re-coupled to each other',
          '$O(1)$ — zero links: a doubly linked coach can simply uncouple itself',
        ],
        answer: 3,
        explain:
          'C4’s own two couplings hand over both neighbours at once — the front coupling gives C3, the back coupling gives C5. So the splice is two writes: C3’s back coupling re-directed to C5, and C5’s front coupling re-directed to C3. The neighbours are re-coupled to each other, C4 walks away, and all of it is constant work. Option 0 is the singly price — the two-pointer walk to find the predecessor is exactly what the second coupling buys away. Option 1 invents a ripple: nothing behind C4 moves. That habit belongs to the contiguous slab, where a delete at berth 5 shifted 67 records. Option 2 re-directs one side only, and leaves C5’s front coupling pointing at the departed coach — the rake tears on the next backward walk. Option 4 forgets the neighbours: a coach that simply leaves would leave two dangling couplings behind, and the two re-directions are the deletion.',
      },
      {
        q: 'The valley’s loop service couples the van’s coupling back to the engine, closing the rake into a ring. How does a walk of the whole ring know when to stop?',
        options: [
          'At null, as before — the van still ends the rake somewhere',
          'By counting: eight coaches, so the walk stops after exactly eight recorded steps',
          'It cannot — a circular list admits no terminating walk, which is why rings are never used',
          'By position: the walk never meets null, so it must remember its start — it stops when the current coach is the engine again',
          'At the van — the ring’s last coach, which ends the service',
        ],
        answer: 3,
        explain:
          'On a ring there is no null to meet. So the walk marks where it began — the engine — and stops when the cursor returns to it: start at engine.next, end when curr = engine, having touched every coach once. Option 0 searches for a null that no longer exists — the van’s coupling is now the live closing link home. Option 1 substitutes a count for a discipline. Hop-counting is brittle, because a walk that starts mid-ring, or a service that adds a coach, silently overruns — while stop-at-the-head is structural. Option 2 overstates the trap: the endless walk is real (a walk that checks nothing runs forever), but it is the mirror of the orphan bug, not a verdict on rings. Option 4 re-names a null in coach form — the van no longer ends anything; its coupling is the road home.',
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
            q: 'The header ledger on the express. The rake stands engine-coupled to C1 through C8. Couple a fresh coach X at the very front. Then couple a fresh coach Y at the very front again. State the re-directions for each insertion in order, what the rake reads after each, and what the empty rake would have run instead.',
            solution: [
              'Take the uniform spelling: an insert after any node runs newCoach.next ← node.next first, then node.next ← newCoach — always anchor before turn.',
              'So, for X: X.next ← engine.next, which holds C1, and then engine.next ← X — two re-directions. The rake reads X C1 C2 … C8, every original coach unmoved.',
              'Now, for Y: Y.next ← engine.next, which now holds X, and then engine.next ← Y — the very same two writes, and the rake reads Y X C1 … C8.',
              'Check the head: no step ever wrote the head pointer. It named the engine before X arrived, and it names the engine still — only engine.next turned, twice.',
              'Hence the empty rake runs the identical code — engine.next holds null, so X.next ← null and engine.next ← X. Three situations, one spelling — and the branch the bare head needed never existed.',
            ],
            answer: 'X: X.next ← C1, engine.next ← X (reads X C1 … C8); Y: Y.next ← X, engine.next ← Y (reads Y X C1 … C8); the empty rake runs the same two writes — no branch anywhere.',
          },
          {
            q: 'The reversal ledger on the maintenance rake. Walk the reversal of M1-M2-M3-M4 hop by hop. At each hop, name prev and curr, the coupling turned, and the reversed prefix. Finish with the census.',
            solution: [
              'Take the walk as pinned: prev starts at null, curr starts at M1, and a third hand — the anchor next — saves the coach ahead before anything turns.',
              'So, hop 1 at M1: save next ← M2, turn M1.next ← null — M1 becomes the new tail — then advance: prev ← M1, curr ← M2. The reversed prefix is M1.',
              'Now, hop 2 at M2 with prev = M1: save M3, turn M2.next ← M1, advance to prev = M2, curr = M3 — and the prefix reads M2-M1. Hop 3 at M3 with prev = M2: turn M3.next ← M2 — prefix M3-M2-M1 — leaving prev = M3, curr = M4.',
              'Check hop 4 at M4 with prev = M3: the save reads null, the turn M4.next ← M3 completes the prefix M4-M3-M2-M1, and curr becomes null — so the loop ends.',
              'Hence the census: four coaches, four coupling re-directions, one head re-assignment (head ← prev = M4), and no coach re-spotted in the siding. The rake reads M4-M3-M2-M1.',
            ],
            answer: 'Hops at M1 (prev null), M2 (prev M1), M3 (prev M2), M4 (prev M3); turns M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3; head ← M4; census: 4 coaches, 4 re-directions, 1 head write, 0 coaches moved.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The unhooking on the six-coach short turn. The short turn rolls C1 through C6, and C4 fails its brake test. Walk the two-pointer discipline: where the hands start, each advance, where they stop, the single re-direction, and the after-state. Then say what changes if C1 itself is the coach that fails.',
            solution: [
              'Take the discipline: prev and curr start as the pair (engine, C1). The header guarantees a node — the engine — behind every position, so prev is never null at the start.',
              'So, the pair advances by couplings: (engine, C1) → (C1, C2) → (C2, C3) → (C3, C4) — and the hands stop the moment curr is the doomed coach.',
              'Now, the re-direction: prev.next ← curr.next writes C3’s coupling to C5 — one link. C4, coupled to nothing that reaches it, walks away; and the turn reads C1 C2 C3 C5 C6.',
              'Check the contrast: the same removal on the contiguous slab — a delete at berth 5 — pulled 67 records one berth toward the head. Here, one coupling turns, and no coach moves.',
              'Hence the C1 case: if the first coach fails, prev simply stands at the engine, and prev.next ← curr.next re-directs the engine’s own coupling to C2 — the header absorbs the boundary. The bare head would have needed a branch here; the short turn has none.',
            ],
            answer: 'The hands start at (engine, C1) and stop at (C3, C4); one re-direction, C3.next ← C5; the turn reads C1 C2 C3 C5 C6; with C1 failing, prev = the engine — the same spelling, no special case.',
          },
          {
            q: 'The orphan trace. A clerk counts the 8-coach express with the walk while head ≠ null: head ← head.next. Trace the head value through the coaches. State what it holds at the end. Say why the rake is unreachable although its steel stands. And state the one-line fix.',
            solution: [
              'Take the rake as it stands: the head names the engine, the engine’s coupling leads to C1, and the chain runs C1, C2, …, C8, with the van’s back coupling at null.',
              'So, the walk’s steps: head ← C1, head ← C2, head ← C3, and so on. Each iteration overwrites the only record of where the rake begins.',
              'Now, the last steps: head ← C8 leaves the van in hand, and one more read of C8’s null coupling writes head ← null — the loop condition fails, and the walk ends.',
              'Check the aftermath: the eight coaches are still coupled — C1 to C2, …, C7 to C8 — but the only pointer into the chain was the head, and it holds null. The rake is orphaned.',
              'Hence the fix: walk with a separate cursor — curr ← head, then curr ← curr.next. The head is read, never written, and the guard always returns to the engine.',
            ],
            answer: 'head walks C1, C2, …, C8, then null; the head pointer ends at null; the coupled chain is unreachable — orphaned; the fix: a separate curr cursor, with the head never written.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fresh reversal drill. A five-coach rake N1-N2-N3-N4-N5 must read N5-N4-N3-N2-N1 by dusk. Walk the full reversal, and give the census.',
            solution: [
              'Take the same three hands: prev ← null, curr ← N1, and the anchor next saved before every single turn.',
              'So, the hops: at N1 (prev = null) turn N1.next ← null; at N2 (prev = N1) turn N2.next ← N1; at N3 (prev = N2) turn N3.next ← N2.',
              'Now, the last two: at N4 (prev = N3) turn N4.next ← N3; at N5 (prev = N4) the save reads null, and the turn N5.next ← N4 ends the loop with curr = null.',
              'Check the head: one re-assignment — head ← prev = N5 — and the rake reads N5-N4-N3-N2-N1, with every coupling now pointing the other way.',
              'Hence the census: five coaches, five coupling re-directions, one head re-assignment, no coach re-spotted. It is the same law the four-coach maintenance rake walked: $n$ coaches, $n$ re-directions, one head write.',
            ],
            answer: 'Turns N1.next ← null, N2.next ← N1, N3.next ← N2, N4.next ← N3, N5.next ← N4; head ← N5; the rake reads N5-N4-N3-N2-N1 — five re-directions, one head write, zero coaches moved.',
          },
          {
            q: 'The doubly census on the express. (a) Count the couplings of the 8-coach doubly linked rake, and name the two nulls. (b) Price the backward walk from the van to C1. (c) The guard holds C4 itself: give the two re-directions that delete it, and the class.',
            solution: [
              'Take the doubly plan: two couplings per coach — a front coupling to the predecessor, and a back coupling to the successor.',
              'So, (a): eight coaches with two couplings each carry 16 links — 14 live, with each adjacent pair coupled in both directions, plus two nulls: C1’s front coupling on the engine’s side, and the van C8’s back coupling.',
              'Now, (b): the backward walk rides the front couplings: C8 → C7 → C6 → … → C1, one hop per coupling — seven hops from the van to the first coach.',
              'Check (c): holding C4 itself, its front coupling hands you C3, and its back coupling hands you C5 — so two re-directions splice it out: C3’s back coupling ← C5, and C5’s front coupling ← C3. The neighbours are re-coupled to each other, and C4 walks away.',
              'Hence the class: no walk comes before the splice — the deletion of a known coach is $O(1)$, against the singly unhooking’s walk to find prev, and the slab’s 67-record ripple.',
            ],
            answer: '(a) 16 links = 14 live + 2 nulls (C1’s front, the van’s back); (b) 7 hops; (c) C3 → C5 and C5 → C3 — two re-directions, the neighbours re-coupled, $O(1)$.',
            figures: [
              {
                caption: 'The doubly linked plate: five coaches of the express, each carrying a front and a back coupling — the forward couplings drawn above each gap, the backward below, the two nulls at the bookends — and the backward walk drawn beneath; on the full 8-coach rake it runs C8 → C1 in 7 hops.',
                svg: ds32DoublyPlateSvg(),
              },
            ],
          },
          {
            q: 'The loop service. The valley’s circular rake couples the van’s back to the engine, closing the ring. (a) State what became of the van’s null, and what a full census walk must do to terminate. (b) Walk the census: where it starts, what it touches, where it ends. (c) A known coach is deleted on the ring — how many re-directions, and what discipline keeps the walk honest?',
            solution: [
              'Take the ring as coupled: the van’s back coupling — null on the ordinary rake — is now a live link home to the engine. No null remains anywhere on the service.',
              'So, (a): a walk can no longer stop at null. The termination discipline changes to stop-at-the-head: remember the engine, and end when the cursor returns to it.',
              'Now, (b): the census starts at the engine’s first coupling — curr ← engine.next, C1 — touches every coach once around the ring, and stops the moment curr = engine again: eight coaches, every live coupling read, and never a null met.',
              'Check (c): deleting a known coach on the ring still costs its two re-directions — the neighbours re-coupled to each other — and the ring simply closes over the gap.',
              'Hence the discipline: mark the engine before stepping aboard. A walk that checks nothing runs forever, exactly as the orphan walk lost everything. The ring’s trap is the endless walk; the line’s trap is the orphaned head.',
            ],
            answer: '(a) The van’s null became the live closing link; walks stop at the engine, never at null. (b) Starts at engine.next, touches all 8 coaches once, ends at the engine. (c) Two re-directions, neighbours re-coupled — and stop-at-the-head keeps the census finite.',
            figures: [
              {
                caption: 'The loop service: the eight coaches and the engine closed into a ring — the van’s coupling (emerald) returning to the engine. The census walk starts at the engine’s first coupling, and stops when it is back at the engine — never at null.',
                svg: ds32CircularPlateSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson32: Lesson = {
  id: 'ds-pointer-craft',
  number: '3.2',
  title: 'The Pointer Craft: Headers, Traversals, Reversal',
  concepts: [
          'The header node: the engine owns the first coupling, head inserts uniform',
          'The two-pointer discipline: prev and curr, never lose the head',
          'THE REVERSAL: four couplings turned around, one head re-assignment',
          'The doubly linked craft: two couplings per coach, the backward walk',
          'The circular variant: the loop service couples the van back to the engine',
  ],
  objectives: [
          'Insert after the engine with one uniform spelling, and never re-couple the head pointer',
          'Walk the maintenance rake reversal from M1-M2-M3-M4 to M4-M3-M2-M1, hop by hop',
          'Delete a coach with the prev.next = curr.next re-direction on the two-pointer walk',
          'Walk the doubly linked rake backward: seven hops from C8 home to C1',
          'Name the circular variant, with its stop-at-head termination discipline',
  ],
  prerequisites: ['ds-the-linked-idea'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks32a,
    ...blocks32b,
    ...blocks32c,
  ],
}
