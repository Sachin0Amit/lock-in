import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The craft the coupling demands' },

  {
    kind: 'para',
    text: 'Lesson 3.1 left the Amba Valley Railway with a new structure and a signed trade agreement. The coupled rake — eight coaches, C1 through C8, each carrying its berths and one coupling to the next — buys its insertions at two re-directions and pays for them with the walk: reaching coach C5 means reading four couplings from the engine, where the contiguous slab of chapter 2 reached berth 37 in a single stride. That agreement is signed, and this lesson will not re-negotiate it. What the agreement did not cover is the craft of operating on the rake — the discipline of hands and couplings that lets a yard guard edit a moving structure without wrecking it. This lesson is that craft, and it begins with an uncomfortable admission: the coupling is a jealous mechanism.',
  },

  {
    kind: 'para',
    text: 'The array forgave a certain carelessness. A record misplaced in a slab was never lost, because the berth arithmetic found it again: any berth was one computed address away, and the slab’s geometry survived a clerk’s bad day. A linked rake forgives nothing. Each coach is reachable by exactly one road — the chain of couplings leading forward from the engine — and no arithmetic replaces that road. Drop the chain and the coach is gone from the system’s point of view, though its steel still stands in the siding with every berth intact. The whole craft of pointer work follows from this one fact, and it is worth saying as a law: the coupling is the only road back.',
  },

  {
    kind: 'para',
    text: 'Fix the vocabulary precisely before the first edit. A pointer is a variable whose content is not data but the location of a node — a hand laid on one specific coach, able to pull the whole coach along. On our railway every coupling is a pointer: the engine’s head coupling points at C1, C3’s coupling points at C4, and the guard van’s back coupling points at null — the special location that means “nothing further, the rake ends here”. A traversal is the verb that uses them: a walk along the couplings, one node at a time, from a starting pointer toward a target or the end. And the tool that keeps a traversal honest is the cursor: a pointer variable whose only job is to hold the walk’s current position, deliberately distinct from the head pointer, so that the walk may move without the rake moving.',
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
    text: 'The slab keeps a map — every berth’s address is computed from its number, so a lost note costs one multiplication. The rake keeps a rope — the only way to a coach is to hold some coupling that leads to it, directly or through neighbours. Every rule in this lesson, from the header node to the two-pointer walk, is a protection for that rope, and every classic bug of pointer work — the orphaned rake, the lost tail, the self-pointing coach — is a violation of the two laws above wearing a different costume.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'pointer', def: 'A variable whose content is the location of a node rather than data — on the railway, a hand on a coach; every coupling is a pointer.' },
      { term: 'head pointer', def: 'The pointer that names the rake’s first node — the engine’s record of where the chain begins; lose it and every coach becomes unreachable.' },
      { term: 'traversal', def: 'A walk along the couplings from a starting pointer, one node per step — the linked list’s fundamental verb, and the subject of this lesson’s discipline.' },
      { term: 'cursor', def: 'A pointer variable that carries a walk’s current position, deliberately separate from the head pointer — the walk moves, the head stays.' },
      { term: 'orphaned rake', def: 'A chain of nodes still coupled and still in memory, with no live pointer leading to it — the fate every rule in this lesson exists to prevent.' },
    ],
  },

  { kind: 'heading', text: 'The engine as header — uniformity at the front' },

  {
    kind: 'para',
    text: 'Begin with the boundary that causes the most trouble: the front of the rake. Suppose the clerk must couple a fresh coach X directly behind the engine, ahead of C1, and suppose — for one unhappy moment — that the rake has no header: the head pointer stands alone before C1, pointing at it. The front insert must then re-couple the head itself: head ← X, and X’s coupling ← C1. An interior insert never writes the head — lesson 3.1’s witness coupled X between C3 and C4 with two re-directions, C3 → X and X → C4, and left the head untouched. Two spellings for one verb. Worse, every routine that edits the front must branch first — “is the coach behind me nothing, or a node?” — and a branch that some code path forgets is a bug waiting for the morning it matters.',
  },

  {
    kind: 'para',
    text: 'The railway’s own furniture dissolves the special case. The engine already stands before C1; this chapter simply promotes it: let the engine be a node — the header node — that holds no berths and carries one real coupling, engine.next, which points at C1. A header node (a sentinel in the classical literature, a dummy node in the trade) is a node whose data means nothing and whose whole job is to stand permanently at the boundary: never deleted, never re-coupled from outside, always the coach behind the first coach. Now the front of the rake is a coupling like any other. Couple X at the front and the code is insert-after-the-engine: X’s coupling ← engine.next, which held C1, and then engine.next ← X. Two re-directions — the same two re-directions, in the same order, as inserting after C3. One verb, one spelling, and the branch has nowhere left to live.',
  },

  {
    kind: 'para',
    text: 'The uniformity reaches all the way down to the empty rake, which is where boundary bugs love to hide. Lesson 3.1’s empty-rake law: the engine with no coaches is the head pointing at null — the empty list is one pointer, not nothing. With the header in place, even that case runs the ordinary spelling: engine.next holds null, so X’s coupling ← null and engine.next ← X are the same two writes, and the rake reads X — one coach, coupled to the engine ahead and to null behind. Front, middle, empty: three situations, one spelling. That is the header’s whole gift — it converts the question “am I at the boundary?” into the always-answerable “who is behind me?”, and behind every coach, worst case, stands the engine.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the header — two front insertions, one spelling',
    steps: [
      'Take the express as the yard opens: the engine in place as header, engine.next holding C1, and the fresh coach X waiting in the siding, coupled to nothing.',
      'So, run the uniform insert: X.next ← engine.next — the newcomer anchors the old first coach before anything turns — and then engine.next ← X. Two re-directions; the head pointer, which names the engine, is never written.',
      'Now, read the rake: X C1 C2 … C8 — X at the front, every original coach exactly where it stood, nothing re-spotted, nothing searched.',
      'Now, take a second fresh coach Y and run the same spelling: Y.next ← engine.next, which now holds X, and then engine.next ← Y. The rake reads Y X C1 … C8.',
      'Hence the census: two insertions, four re-directions, zero branches consulted — and had the rake been empty, the identical two writes would have coupled X alone, because engine.next holding null is just another value to anchor.',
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
    text: 'Swap the two lines — node.next ← newCoach first — and the damage is instant and silent. The old value of node.next is overwritten before anyone saved it: the whole tail of the rake is still coupled to itself, but no pointer from the engine reaches it any more, and the second line, newCoach.next ← node.next, now copies the newcomer’s own position into itself. No error is raised; the ledger simply lies. This is the anchor law in miniature, and it is why every correct re-coupling in this lesson is written in the same order: the new coupling holds the old target before the old coupling turns.',
  },

  {
    kind: 'table',
    caption: 'The header ledger — three situations at the front, one spelling',
    head: ['Situation', 'engine.next before', 'The two writes', 'The rake reads after'],
    rows: [
      ['Fresh X behind the engine', 'C1', 'X.next ← C1 · engine.next ← X', 'X C1 C2 … C8'],
      ['Fresh Y behind the engine', 'X', 'Y.next ← X · engine.next ← Y', 'Y X C1 … C8'],
      ['First coach into an empty rake', 'null', 'X.next ← null · engine.next ← X', 'X'],
    ],
  },

  { kind: 'heading', text: 'The traversal discipline — two hands on the rake' },

  {
    kind: 'para',
    text: 'Now the walk itself, and a job that needs it. A coach must come out of the middle of a rake — a brake test failed, a berth board must be swapped — and the yard guard cannot “just pull it”. A singly linked coach knows exactly one neighbour: the coach its own coupling points at. It does not know who points at it. To unhook C4 you must write the coupling of C3 — the coach behind — and to write C3’s coupling you must first reach C3, which means walking from the engine. Lesson 3.1’s access honesty now carries a working purpose: the walk is not a cost to grumble at, it is how the predecessor is found at all.',
  },

  {
    kind: 'para',
    text: 'The discipline that does this safely uses two pointers, never one, and the pins name it the two-pointer discipline. prev is the hand on the coach behind; curr is the hand on the coach at hand. The pair advances one coach at a time: curr steps onto the next coach, and prev follows onto the coach curr just left. Because the engine stands permanently at the front, prev starts at the engine — never at null — so even the first coach of the rake has a “coach behind it”. That is the header’s gift to the walk as much as to the insert: the pair starts at (engine, C1), and the boundary case is gone before the first step is taken.',
  },

  {
    kind: 'para',
    text: 'Why two hands rather than one? Because the edit is written in prev’s coupling while curr is being examined. A one-handed walk arrives at the doomed coach holding only curr — and the predecessor is already behind it, one coupling back, with no hand on it. The walker must either start over and walk again, or guess. Two hands make the walk single-pass: prev is already standing where the write will happen, curr is already what the write will bypass, and the re-direction is one line. This is the shape of every careful list edit in this book — walk to the pair, write one coupling — and the deletion re-direction walked below is spelled with exactly these two hands.',
  },

  {
    kind: 'para',
    text: 'The discipline’s other half protects the walk’s start, and the pins name it the sentinel discipline: never lose the head. The guard always returns to the engine — the engine is the fixed home the rake is reached through, and no walk may write it. The classic bug is a count-walk that uses the head pointer itself as its cursor: each step overwrites the only record of where the rake begins. The walk ends with the head pointer holding null — the engine still stands in the yard, the coaches are still coupled, but no pointer reaches either — and the rake is orphaned. The fix is the vocabulary of this section: the head is read into a cursor, and the cursor — prev and curr — does the moving.',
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
    text: 'The orphan does not crash anything — that is what makes it the classic bug. The coaches stand in the siding, coupled exactly as before; a program that happened to keep another pointer into the middle of the rake would still find its coach. What is lost is the entrance: the head was the only pointer into the chain, and it now holds null. In languages with manual memory management, the orphaned nodes are also unfreed — memory booked forever for a rake nobody can reach. The sentinel discipline is the standing rule: the head is read, never written; every walk moves a cursor, and the guard always returns to the engine.',
  },

  {
    kind: 'para',
    text: 'With both hands and the head law in place, the deletion re-direction is one line of craft. The short six-coach turn of the express — C1 through C6, with C7 and C8 laid up in the siding — rolls into the yard, and C4 has failed its brake test. The hands start at (engine, C1) and advance by couplings — (C1, C2), (C2, C3) — until curr rests on the doomed coach: prev = C3, curr = C4. The unhooking is a single write, the deletion re-direction: prev.next ← curr.next. C3’s coupling, which pointed at C4, now points at C5; C4 walks away to the siding, coupled to nothing that reaches it; and the turn reads C1 C2 C3 C5 C6. One link written, no coach moved — against the chapter 2 delete at berth 5, which pulled 67 records one berth toward the head.',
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
    caption: 'The unhooking on the short turn — before and after, one link written',
    head: ['State', 'The turn reads', 'The coupling that changed'],
    rows: [
      ['Before the brake test fails', 'engine · C1 C2 C3 C4 C5 C6', 'C3.next → C4, and C4.next → C5'],
      ['Hands in position', 'prev = C3 · curr = C4', 'the walk read engine.next, C1.next, C2.next, C3.next'],
      ['After prev.next ← curr.next', 'engine · C1 C2 C3 C5 C6', 'C3.next → C5 — one write, and C4 is uncoupled'],
    ],
  },

  {
    kind: 'para',
    text: 'The two hands have now done the yard’s quiet daily work — find a predecessor, write one coupling. Their masterpiece is louder. In the maintenance siding at dusk stands the four-coach rake M1-M2-M3-M4, and the far depot’s inspection line will only take it from the far end first — the rake must present M4 where it now presents M1. The yard could drag four coaches around the siding. The craft does something quieter and stranger: it leaves every coach exactly where it stands, and turns every coupling around.',
  },

  { kind: 'heading', text: 'The reversal — turning every coupling around' },

  {
    kind: 'para',
    text: 'A reversal re-orients a linked list in place: same coaches, same sidings, every coupling turned to point where it was pointed from, so that the rake reads backwards without a single coach moving. The maintenance siding keeps no spare engine — its head pointer names M1 directly — so this is the one walk of the lesson where prev genuinely starts at null. Watch how the craft absorbs that boundary: not with a branch before the loop, but as the loop’s own first turn. And the walk needs a third hand beyond prev and curr — the anchor next, saved before any coupling turns — because the moment M1’s coupling is re-directed, the forward road to M2 is gone, and the walk must already be holding M2 somewhere. Three hands, then: prev behind, curr at hand, next ahead — the anchor law of this lesson’s opening, now drawn with three fingers. The figure below walks all four hops; the next section names every hand at every hop.',
  },

  {
    kind: 'figure',
    caption: 'The reversal walk: the maintenance rake M1-M2-M3-M4 at the four visit moments — prev and curr named at every hop (at M1, prev is null), each visit turning one coupling around (emerald arcs), until one head re-assignment leaves the rake reading M4-M3-M2-M1. Four coaches, four coupling re-directions, one head re-assignment — no coach moved in the siding.',
    svg: ds32ReversalWalkSvg(),
  },
]
