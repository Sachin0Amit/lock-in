import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The census, the lens, and the door ahead' },

  {
    kind: 'para',
    text: 'Close the lesson with the count that owns it all. The traversal census: walking the whole 8-coach rake touches every coupling once — the seven live couplings, read one after another, and the van’s null that ends the walk. That is $O(n)$ work, and the class is no accident: it is the access honesty of lesson 3.1 grown to full size. Reaching C5 was four coupling hops — a traversal stopped early; searching for a coach is a traversal with a verdict at every stop; the reversal is a traversal that writes as it walks. One verb, one price: on a linked structure, any job that must see an arbitrary portion of the rake pays linearly, and the craft of this lesson — two hands, anchored turns, a header — is what lets that linear walk be done safely rather than not at all.',
  },

  {
    kind: 'para',
    text: 'The search census of the pins deserves its last hearing, because it decides what a linked structure can never do. Searching for a coach means walking to it — and the binary search of chapter 1 cannot ride here: jumping to the middle of a linked rake is impossible, because there is no middle to jump to — the couplings name no arithmetic, so no probe can skip a coach. The linked search is honest linear work, every time, and the structure’s answer to “search faster” is to change structures, not to strain this one. That honesty is the border of this chapter: the slab and the rake split the workload between them, and chapter 4 will build its stacks and queues on both sides of that border.',
  },

  {
    kind: 'para',
    text: 'Stand the two columns side by side one last time, now with the craft complete. The array: access $O(1)$ — one computed read for any berth — and insert $O(n)$, the 67-shift ripple on a full coach. The coupled rake: access $O(n)$ — the walk — and insert at a known node $O(1)$, two re-directions; deletion at a known node $O(1)$ on the doubly rake, two re-directions and no walk at all. Neither column wins; they price different work. When the day’s job is reach-into-the-middle-and-read, the slab is the honest tool; when it is couple and uncouple at points already in hand, the rake is. Chapter 1’s promised cost table has been telling the truth all along, and the lesson of this chapter is simply: know which job the day is doing before choosing the structure.',
  },

  {
    kind: 'para',
    text: 'One cost the table does not show, because it lives below the structure: locality. The slab’s records sit side by side — walking it, the machine strides contiguous memory, and modern hardware rewards the stride. The coupled rake’s coaches sit wherever the yard work put them: each coupling is a jump to a fresh address, and nothing about a link promises that the next coach stands near the last. This is the honest price under the price — named lightly here, owned fully by the machine-level view on the systems shelf — and it is why a linked structure that merely imitates an array’s job list pays for nothing. The coupling earns its keep where the day’s verbs are inserts, deletions and walks, and the language-level list libraries of the C Programming and Java books are built on exactly that earning.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — the after-state is the question',
    text: 'The GATE CSE Section 4 families for this material are the reversal trace and the pointer-rewiring MCQ: given a sequence of coupling assignments, what does the rake read afterwards? The discipline is the one this lesson drilled — track prev and curr on paper, hop by hop, and distrust any answer reached by staring at the code. The standing traps are all in this lesson: the swapped-order insert that orphans the tail (the anchor law), the head-as-cursor walk that ends at null, the reversal option that forgets the head re-assignment or M1’s turn to null, and the doubly deletion that re-directs one side only. In every family the options are after-states — draw the couplings, not the code, and the wrong options eliminate themselves.',
  },

  {
    kind: 'para',
    text: 'The craft is complete. The header made the front uniform; the two hands made the walk safe; the reversal turned the whole rake in place — four coaches, four re-directions, one head write; the second coupling made deletion constant; and the ring made null optional. What the railway now owns is a structure that edits cheaply anywhere a hand already rests, and the obvious next question is what the world does with such a structure. The applications seat (3.3) answers with the classic pair: fare polynomials stored as coupled coefficient lists, and the off-season booking grid stored sparse — both sparse in the index, both selling the trade this chapter priced; the off-season grid holds only 26 bookings in its 576 cells. And the doorstep beyond is chapter 4, where the plate dispenser and the tea-stall line return as the stack and the queue — implemented now on both structures, slab and couplings, so that the two columns of the cost table can be compared on real work.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'traversal census', def: 'Walking the whole rake — every coupling touched once: the list’s $O(n)$ honesty, the class that access, search and reversal all share.' },
      { term: 'reversal', def: 'Re-orienting a linked list in place — every coupling turned ($n$ writes) and the head re-assigned once; no node moves.' },
      { term: 'in place', def: 'Without new memory and without moving the records — only the couplings are re-directed; the census of an in-place operation is couplings written, plus one head write if the structure has a head.' },
      { term: 'after-state', def: 'The configuration of couplings after a re-wiring sequence — the thing examination questions and production bug reports both ask about.' },
    ],
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The yard clerk must couple a fresh coach X at the very front of the rake — directly behind the engine, ahead of C1. With the engine as a header node, how is the insertion priced, and what does the code branch on?',
        options: [
          'Two re-directions — engine → X and X → C1 — and the head pointer itself must be re-coupled to X',
          'One re-direction — X → C1 — because the engine’s coupling is already correct',
          'Two re-directions — engine → X and X → C1 — but a check for the empty rake adds a special case',
          'Four re-directions — the coupling turns at both the engine and at C1, twice each',
          'Two re-directions — engine → X and X → C1 — with no branch at all: the front insert is spelled exactly like any interior insert',
        ],
        answer: 4,
        explain:
          'The header’s whole gift is uniformity: the engine is a real node standing permanently before C1, so the front insert is insert-after-the-engine — X.next ← engine.next, then engine.next ← X — the same two writes, in the same order, as inserting X after C3. Option 0 re-couples the head pointer, which is precisely what the header makes unnecessary: the head names the engine and never changes. Option 1 undercounts — a front insert always writes two couplings, the newcomer’s and the anchor node’s. Option 2 invents a branch that does not exist: the empty rake runs the identical two writes with engine.next holding null, which is why the empty-rake law — the head pointing at null, one pointer, not nothing — costs no special case. Option 3 doubles the count with no mechanism behind it — no insert anywhere re-directs a coupling twice.',
      },
      {
        q: 'A careless count-walk runs on the 8-coach express: while head ≠ null: head ← head.next. What does the head pointer hold when the walk ends, and what has become of the rake?',
        options: [
          'C8, the last coach visited — the count simply stands there',
          'null — the eight coaches are still coupled to one another, but no pointer reaches them: the rake is orphaned',
          'C1 again — the couplings wrap around and the walk comes home',
          'the number 8 — the loop leaves a count behind',
          'Nothing changes — reading a pointer’s target never alters the pointer',
        ],
        answer: 1,
        explain:
          'The walk uses the head pointer itself as the cursor, and each step overwrites it: after arriving at C8 the loop runs once more, that final step reads the van’s null coupling, the loop condition fails, and the head pointer ends holding null. The coaches are still coupled to one another in the siding, but the head was the only road in — the rake is orphaned, the classic bug this lesson names. Option 0 stops the trace one step early: the step that departs from C8 writes the van’s null into the head, so the walk never ends holding C8. Option 2 describes the circular loop service, where a coupling does return home — this rake is the ordinary singly one, and the van’s coupling is null. Option 3 confuses a pointer with a counter: nothing in the loop counts anything. Option 4 names the fix, not the bug: a correct walk copies the head into a separate cursor and never writes head.',
      },
      {
        q: 'The maintenance rake M1-M2-M3-M4 is reversed in place, coupling by coupling. Give the census: re-directions, head re-assignments, coaches re-spotted in the siding.',
        options: [
          'Four coupling re-directions, one head re-assignment (head ← M4), zero coaches moved',
          'Three coupling re-directions — only the interior couplings turn — and one head re-assignment',
          'Four coupling re-directions, one head re-assignment, and the four coaches re-spotted in reverse order',
          'Eight coupling re-directions — each coupling is turned and then turned back',
          'Three coupling re-directions and no head re-assignment — M1 keeps the head',
        ],
        answer: 0,
        explain:
          'The loop body runs once per coach and turns exactly one coupling per run: M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3 — four re-directions — then one head write lands the head on M4, and the rake reads M4-M3-M2-M1. Option 1 forgets the first turn: M1’s coupling to null is a genuine re-direction — it terminates the new tail, and without it a walk off the reversed rake would never find its end. Option 2 imports the array’s habit — reversal by moving records; on a coupled rake the coaches never move, only the couplings turn. Option 3 doubles the count: the walk turns each coupling exactly once, never back. Option 4 keeps the head at M1, which leaves the entrance coupled to what is now the tail — the walk’s final act is precisely the one head re-assignment to M4.',
      },
      {
        q: 'On the 8-coach doubly linked rake, the guard already holds coach C4 itself — a direct hand on the node — and must delete it. What does the deletion cost?',
        options: [
          '$O(n)$ — the guard must still walk from C1 until a hand rests on C3',
          '$O(n)$ — the deletion re-directs a coupling for every coach behind C4',
          '$O(1)$ — one link re-directed, C3 → C5, and C5’s front coupling needs no change',
          '$O(1)$ — two links re-directed: C3’s back coupling to C5 and C5’s front coupling to C3, the neighbours re-coupled to each other',
          '$O(1)$ — zero links: a doubly linked coach can simply uncouple itself',
        ],
        answer: 3,
        explain:
          'C4’s own two couplings hand over both neighbours at once — the front coupling gives C3, the back coupling gives C5 — so the splice is two writes: C3’s back coupling re-directed to C5, and C5’s front coupling re-directed to C3; the neighbours are re-coupled to each other and C4 walks away, all constant work. Option 0 is the singly price — the two-pointer walk to find the predecessor is exactly what the second coupling buys away. Option 1 invents a ripple — nothing behind C4 moves; that habit belongs to the contiguous slab, where a delete at berth 5 shifted 67 records. Option 2 re-directs one side only and leaves C5’s front coupling pointing at the departed coach — the rake tears on the next backward walk. Option 4 forgets the neighbours — a coach that simply leaves would leave two dangling couplings behind, and the two re-directions are the deletion.',
      },
      {
        q: 'The valley’s loop service couples the van’s coupling back to the engine, closing the rake into a ring. How does a walk of the whole ring terminate?',
        options: [
          'At null, as before — the van still ends the rake somewhere',
          'By counting: eight coaches, so the walk stops after exactly eight recorded steps',
          'It cannot — a circular list admits no terminating walk, which is why rings are never used',
          'By position: the walk never meets null, so it must remember its start — it stops when the current coach is the engine again',
          'At the van — the ring’s last coach, which ends the service',
        ],
        answer: 3,
        explain:
          'On a ring there is no null to meet, so the walk marks where it began — the engine — and stops when the cursor returns to it: start at engine.next, end when curr = engine, having touched every coach once. Option 0 searches for a null that no longer exists — the van’s coupling is now the live closing link home. Option 1 substitutes a count for a discipline: hop-counting is brittle, because a walk that starts mid-ring, or a service that adds a coach, silently overruns — while stop-at-the-head is structural. Option 2 overstates the trap: the endless walk is real (a walk that checks nothing runs forever), but it is the mirror of the orphan bug, not a verdict on rings. Option 4 re-names a null in coach form — the van no longer ends anything; its coupling is the road home.',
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
            q: 'The header ledger on the express. The rake stands engine-coupled to C1 through C8. Couple a fresh coach X at the very front, then a fresh coach Y again at the very front. State the re-directions for each insertion in order, what the rake reads after each, and what the empty rake would have run instead.',
            solution: [
              'Take the uniform spelling: an insert after any node runs newCoach.next ← node.next first, then node.next ← newCoach — anchor before turn.',
              'So, for X: X.next ← engine.next, which holds C1, and then engine.next ← X — two re-directions, and the rake reads X C1 C2 … C8, every original coach unmoved.',
              'Now, for Y: Y.next ← engine.next, which now holds X, and then engine.next ← Y — the same two writes, and the rake reads Y X C1 … C8.',
              'Check the head: no step ever wrote the head pointer — it named the engine before X arrived and names the engine still; only engine.next turned, twice.',
              'Hence the empty rake runs the identical code — engine.next holds null, so X.next ← null and engine.next ← X — three situations, one spelling, and the branch the bare head needed never existed.',
            ],
            answer: 'X: X.next ← C1, engine.next ← X (reads X C1 … C8); Y: Y.next ← X, engine.next ← Y (reads Y X C1 … C8); the empty rake runs the same two writes — no branch anywhere.',
          },
          {
            q: 'The reversal ledger on the maintenance rake. Walk the reversal of M1-M2-M3-M4 hop by hop: at each hop name prev and curr, the coupling turned, and the reversed prefix; finish with the census.',
            solution: [
              'Take the walk as pinned: prev starts at null, curr at M1, and a third hand — the anchor next — saves the coach ahead before anything turns.',
              'So, hop 1 at M1: save next ← M2, turn M1.next ← null — M1 becomes the new tail — then advance: prev ← M1, curr ← M2; the reversed prefix is M1.',
              'Now, hop 2 at M2 with prev = M1: save M3, turn M2.next ← M1, advance to prev = M2, curr = M3 — the prefix reads M2-M1. Hop 3 at M3 with prev = M2: turn M3.next ← M2 — prefix M3-M2-M1 — leaving prev = M3, curr = M4.',
              'Check hop 4 at M4 with prev = M3: the save reads null, the turn M4.next ← M3 completes the prefix M4-M3-M2-M1, and curr becomes null — the loop ends.',
              'Hence the census: four coaches, four coupling re-directions, one head re-assignment (head ← prev = M4), and no coach re-spotted in the siding — the rake reads M4-M3-M2-M1.',
            ],
            answer: 'Hops at M1 (prev null), M2 (prev M1), M3 (prev M2), M4 (prev M3); turns M1.next ← null, M2.next ← M1, M3.next ← M2, M4.next ← M3; head ← M4; census: 4 coaches, 4 re-directions, 1 head write, 0 coaches moved.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The unhooking on the six-coach short turn. The short turn rolls C1 through C6, and C4 fails its brake test. Walk the two-pointer discipline: where the hands start, each advance, where they stop, the single re-direction, and the after-state — then say what changes if C1 itself is the coach that fails.',
            solution: [
              'Take the discipline: prev and curr start as the pair (engine, C1) — the header guarantees a node, the engine, behind every position, so prev is never null at the start.',
              'So, the pair advances by couplings: (engine, C1) → (C1, C2) → (C2, C3) → (C3, C4) — the hands stop the moment curr is the doomed coach.',
              'Now, the re-direction: prev.next ← curr.next writes C3’s coupling to C5 — one link — and C4, coupled to nothing that reaches it, walks away; the turn reads C1 C2 C3 C5 C6.',
              'Check the contrast: the same removal on the contiguous slab — a delete at berth 5 — pulled 67 records one berth toward the head; here one coupling turns and no coach moves.',
              'Hence the C1 case: if the first coach fails, prev simply stands at the engine, and prev.next ← curr.next re-directs the engine’s own coupling to C2 — the header absorbs the boundary; the bare head would have needed a branch, and the short turn has none.',
            ],
            answer: 'The hands start at (engine, C1) and stop at (C3, C4); one re-direction, C3.next ← C5; the turn reads C1 C2 C3 C5 C6; with C1 failing, prev = the engine — the same spelling, no special case.',
          },
          {
            q: 'The orphan trace. A clerk counts the 8-coach express with the walk while head ≠ null: head ← head.next. Trace the head value through the coaches, state what it holds at the end, why the rake is unreachable although its steel stands, and state the one-line fix.',
            solution: [
              'Take the rake as it stands: the head names the engine, the engine’s coupling leads to C1, and the chain runs C1, C2, …, C8, with the van’s back coupling null.',
              'So, the walk’s steps: head ← C1, head ← C2, head ← C3, and so on — each iteration overwrites the only record of where the rake begins.',
              'Now, the last steps: head ← C8 leaves the van in hand, and one more read of C8’s null coupling writes head ← null — the loop condition fails and the walk ends.',
              'Check the aftermath: the eight coaches are still coupled — C1 to C2, …, C7 to C8 — but the only pointer into the chain was the head, and it holds null: the rake is orphaned.',
              'Hence the fix: walk with a separate cursor — curr ← head, then curr ← curr.next — so the head is read, never written, and the guard always returns to the engine.',
            ],
            answer: 'head walks C1, C2, …, C8, then null; the head pointer ends at null; the coupled chain is unreachable — orphaned; the fix: a separate curr cursor, with the head never written.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fresh reversal drill. A five-coach rake N1-N2-N3-N4-N5 must read N5-N4-N3-N2-N1 by dusk. Walk the full reversal and give the census.',
            solution: [
              'Take the same three hands: prev ← null, curr ← N1, and the anchor next saved before every turn.',
              'So, the hops: at N1 (prev = null) turn N1.next ← null; at N2 (prev = N1) turn N2.next ← N1; at N3 (prev = N2) turn N3.next ← N2.',
              'Now, the last two: at N4 (prev = N3) turn N4.next ← N3; at N5 (prev = N4) the save reads null and the turn N5.next ← N4 ends the loop with curr = null.',
              'Check the head: one re-assignment — head ← prev = N5 — and the rake reads N5-N4-N3-N2-N1, every coupling now pointing the other way.',
              'Hence the census: five coaches, five coupling re-directions, one head re-assignment, no coach re-spotted — the same law the four-coach maintenance rake walked: $n$ coaches, $n$ re-directions, one head write.',
            ],
            answer: 'Turns N1.next ← null, N2.next ← N1, N3.next ← N2, N4.next ← N3, N5.next ← N4; head ← N5; the rake reads N5-N4-N3-N2-N1 — five re-directions, one head write, zero coaches moved.',
          },
          {
            q: 'The doubly census on the express. (a) Count the couplings of the 8-coach doubly linked rake and name the two nulls. (b) Price the backward walk from the van to C1. (c) The guard holds C4 itself: give the two re-directions that delete it, and the class.',
            solution: [
              'Take the doubly plan: two couplings per coach — a front coupling to the predecessor and a back coupling to the successor.',
              'So, (a): eight coaches with two couplings each carry 16 links — 14 live, each adjacent pair coupled in both directions, plus two nulls: C1’s front coupling on the engine’s side, and the van C8’s back coupling.',
              'Now, (b): the backward walk rides the front couplings: C8 → C7 → C6 → … → C1, one hop per coupling — seven hops from the van to the first coach.',
              'Check (c): holding C4 itself, its front coupling hands you C3 and its back coupling C5 — so two re-directions splice it out: C3’s back coupling ← C5, and C5’s front coupling ← C3; the neighbours are re-coupled to each other and C4 walks away.',
              'Hence the class: no walk precedes the splice — the deletion of a known coach is $O(1)$, against the singly unhooking’s walk to find prev and the slab’s 67-record ripple.',
            ],
            answer: '(a) 16 links = 14 live + 2 nulls (C1’s front, the van’s back); (b) 7 hops; (c) C3 → C5 and C5 → C3 — two re-directions, the neighbours re-coupled, $O(1)$.',
            figures: [
              {
                caption: 'The doubly linked plate: five coaches of the express, each with a front and a back coupling — the forward couplings above each gap, the backward below, the two nulls at the bookends — and the backward walk drawn beneath; on the full 8-coach rake it runs C8 → C1 in 7 hops.',
                svg: ds32DoublyPlateSvg(),
              },
            ],
          },
          {
            q: 'The loop service. The valley’s circular rake couples the van’s back to the engine, closing the ring. (a) State what became of the van’s null and what a full census walk must do to terminate. (b) Walk the census: where it starts, what it touches, where it ends. (c) A known coach is deleted on the ring — how many re-directions, and what discipline keeps the walk honest?',
            solution: [
              'Take the ring as coupled: the van’s back coupling — null on the ordinary rake — is now a live link home to the engine; no null remains anywhere on the service.',
              'So, (a): a walk can no longer stop at null — the termination discipline changes to stop-at-the-head: remember the engine, and end when the cursor returns to it.',
              'Now, (b): the census starts at the engine’s first coupling — curr ← engine.next, C1 — touches every coach once around the ring, and stops the moment curr = engine again: eight coaches, every live coupling read, never a null met.',
              'Check (c): deleting a known coach on the ring still costs its two re-directions — the neighbours re-coupled to each other — and the ring simply closes over the gap.',
              'Hence the discipline: mark the engine before stepping aboard — a walk that checks nothing runs forever, exactly as the orphan walk lost everything; the ring’s trap is the endless walk, the line’s trap is the orphaned head.',
            ],
            answer: '(a) The van’s null became the live closing link; walks stop at the engine, never at null. (b) Starts at engine.next, touches all 8 coaches once, ends at the engine. (c) Two re-directions, neighbours re-coupled — and stop-at-the-head keeps the census finite.',
            figures: [
              {
                caption: 'The loop service: the eight coaches and the engine closed into a ring — the van’s coupling (emerald) returning to the engine; the census walk starts at the engine’s first coupling and stops when back at the engine, never at null.',
                svg: ds32CircularPlateSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
