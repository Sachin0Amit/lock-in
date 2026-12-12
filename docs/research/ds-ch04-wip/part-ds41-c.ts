import type { Block } from '../../../src/data/library/types'

/* Seat 4.1 — “The Stack: LIFO, PUSH and POP”. Part C: the LAST third — the
   application census II (the guard’s clipboard as the call stack, A08; the
   ticket gate’s bracket matching, A09), the close (the GATE S4 lens, A10;
   the door to 4.2’s FIFO family), the quiz (pinned key [2, 4, 0, 3, 2]) and
   the exercises (7 questions across L1/L2/L3) — plus the two SOLUTION
   builders: ds41TopIndexLadderSvg() (the push/pop arithmetic on one axis)
   and ds41ClipboardSvg() (the call-stack push/pop with the cancellation’s
   reverse unwind). */

/* ------------------------------------------------------------------ */
/* THE TOP-INDEX LADDER (solution figure) — top after each operation   */
/* of the after-state drill: four pushes climb 1, 2, 3, 4; the peek   */
/* holds flat at 4; two pops step down to 3 and 2; a fresh push        */
/* climbs back to 3. The capacity-6 ceiling is the refused overflow    */
/* line, the top = 0 floor the refused underflow line.                 */
/* ------------------------------------------------------------------ */
function ds41TopIndexLadderSvg(): string {
  const W = 820
  const H = 360
  const x0 = 104
  const dx = 84
  const yOf = (t: number) => 292 - t * 36
  const ops: Array<{ label: string; top: number; color: string }> = [
    { label: 'start', top: 0, color: '#64748b' },
    { label: 'push t1', top: 1, color: '#2563eb' },
    { label: 'push t2', top: 2, color: '#2563eb' },
    { label: 'push t3', top: 3, color: '#2563eb' },
    { label: 'push t4', top: 4, color: '#2563eb' },
    { label: 'peek', top: 4, color: '#7c3aed' },
    { label: 'pop', top: 3, color: '#d97706' },
    { label: 'pop', top: 2, color: '#d97706' },
    { label: 'push t5', top: 3, color: '#2563eb' },
  ]

  let grid = ''
  for (let t = 0; t <= 6; t++) {
    const y = yOf(t)
    if (t === 0 || t === 6) continue
    grid += '<line x1="88" y1="' + y + '" x2="792" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>'
    grid += '<text x="80" y="' + (y + 4) + '" text-anchor="end" font-size="12" fill="#64748b">' + t + '</text>'
  }

  let segs = ''
  for (let i = 0; i < ops.length - 1; i++) {
    segs +=
      '<line x1="' + (x0 + i * dx) + '" y1="' + yOf(ops[i].top) + '" x2="' + (x0 + (i + 1) * dx) +
      '" y2="' + yOf(ops[i + 1].top) + '" stroke="' + ops[i + 1].color + '" stroke-width="2.5"/>'
  }

  let dots = ''
  for (let i = 0; i < ops.length; i++) {
    dots +=
      '<circle cx="' + (x0 + i * dx) + '" cy="' + yOf(ops[i].top) + '" r="4.5" fill="' + ops[i].color + '"/>'
  }

  let labels = ''
  for (let i = 0; i < ops.length; i++) {
    labels +=
      '<text x="' + (x0 + i * dx) + '" y="336" text-anchor="middle" font-size="12" fill="#334155">' + ops[i].label + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The top-index ladder: the value of top after each operation of the after-state drill. Four pushes climb the index 1, 2, 3, 4; the peek holds flat at 4; two pops step down to 3 and 2; a fresh push of t5 climbs back to 3. The capacity-6 line at the top is the refused overflow boundary, and the top = 0 line at the bottom is the refused underflow boundary." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The top-index ladder — one index, every move</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The after-state drill: four pushes, a peek, two pops, one fresh push — top after each operation.</text>' +
    '<line x1="88" y1="76" x2="792" y2="76" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="6 4"/>' +
    '<text x="96" y="68" font-size="12" fill="#dc2626">capacity 6 — a push at top = 6 is refused · the overflow line</text>' +
    '<text x="796" y="68" text-anchor="end" font-size="12" fill="#64748b">the climb: push · the flat: peek · the steps down: pop</text>' +
    grid +
    '<line x1="88" y1="292" x2="792" y2="292" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<text x="80" y="296" text-anchor="end" font-size="12" fill="#64748b">0</text>' +
    '<text x="80" y="80" text-anchor="end" font-size="12" fill="#dc2626">6</text>' +
    '<text x="96" y="312" font-size="12" fill="#dc2626">top = 0 — a pop at top = 0 is refused · the underflow line</text>' +
    segs +
    dots +
    labels +
    '<text x="432" y="140" text-anchor="end" font-size="12" font-weight="700" fill="#334155">top = 4</text>' +
    '<text x="482" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">peek — no move</text>' +
    '<text x="684" y="236" text-anchor="end" font-size="12" font-weight="700" fill="#334155">top = 2</text>' +
    '<text x="768" y="172" text-anchor="end" font-size="12" font-weight="700" fill="#334155">top = 3</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE CLIPBOARD PLATE (solution figure) — the guard’s board drawn as  */
/* the call stack: three check slips (c1 the halt, c2 the junction,    */
/* c3 the terminus) clipped one above another, only the top writable  */
/* at the clip; the outbound pushes numbered 1–3 on the left; the      */
/* cancelled return closed at the depot, numbered 4–6, top-first in   */
/* reverse on the right; the mapping strip at the foot.               */
/* ------------------------------------------------------------------ */
function ds41ClipboardSvg(): string {
  const badge = (cx: number, cy: number, n: number, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + n + '</text>'

  const leftRows: Array<{ n: number; label: string }> = [
    { n: 3, label: 'the terminus — catering' },
    { n: 2, label: 'the junction — tickets' },
    { n: 1, label: 'the halt — platform lamps' },
  ]
  const rightRows: Array<{ n: number; label: string }> = [
    { n: 4, label: '4 · closes c3 first' },
    { n: 5, label: '5 · then c2' },
    { n: 6, label: '6 · c1 last' },
  ]
  const slipYs = [112, 164, 216]

  let left = ''
  for (let i = 0; i < 3; i++) {
    const y = slipYs[i] + 20
    left += '<text x="216" y="' + y + '" text-anchor="end" font-size="12" fill="#1e293b">' + leftRows[i].label + '</text>'
    left += badge(232, y - 4, leftRows[i].n, '#2563eb')
    left += '<line x1="243" y1="' + (y - 4) + '" x2="306" y2="' + (y - 4) + '" stroke="#2563eb" stroke-width="2"/>'
    left += '<polygon points="' + (314 + i * 0) + ',' + (y - 4) + ' 302,' + (y - 8) + ' 302,' + y + '" fill="#2563eb"/>'
  }

  let right = ''
  for (let i = 0; i < 3; i++) {
    const y = slipYs[i] + 20
    right += '<line x1="524" y1="' + (y - 4) + '" x2="569" y2="' + (y - 4) + '" stroke="#d97706" stroke-width="2"/>'
    right += '<polygon points="577,' + (y - 4) + ' 565,' + (y - 8) + ' 565,' + y + '" fill="#d97706"/>'
    right += badge(588, y - 4, rightRows[i].n, '#d97706')
    right += '<text x="600" y="' + y + '" font-size="12" fill="#1e293b">' + rightRows[i].label + '</text>'
  }

  const slips: Array<{ y: number; fill: string; text: string }> = [
    { y: 112, fill: '#d97706', text: 'check c3 — the terminus' },
    { y: 164, fill: '#2563eb', text: 'check c2 — the junction' },
    { y: 216, fill: '#2563eb', text: 'check c1 — the halt' },
  ]
  let board = ''
  for (const s of slips) {
    board +=
      '<rect x="316" y="' + s.y + '" width="208" height="40" rx="6" fill="' + s.fill + '"/>' +
      '<text x="420" y="' + (s.y + 24) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + s.text + '</text>'
  }

  return (
    '<svg viewBox="0 0 840 400" role="img" aria-label="The guard’s clipboard as a call stack: a board with a clip at the top holding three check slips — c1 at the halt pushed first at the bottom, c2 at the junction, c3 at the terminus on top, only the top slip writable at the clip; the outbound pushes numbered 1 to 3 on the left; the cancelled return closed at the depot, numbered 4 to 6, top-first in reverse on the right; the mapping strip at the foot names each slip a frame, the clip the stack top, and the cancelled return the exception that unwinds the frames innermost-first." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The guard’s clipboard — a call stack on a board</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Three checks pushed on the up-valley run; the cancelled return closes them at the depot — top first, in reverse.</text>' +
    '<text x="420" y="66" text-anchor="middle" font-size="12" fill="#334155">the clip — the top: only the top slip is writable</text>' +
    '<rect x="384" y="76" width="72" height="20" rx="5" fill="#334155"/>' +
    '<text x="420" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">the clip</text>' +
    '<rect x="300" y="92" width="240" height="250" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>' +
    board +
    '<text x="420" y="290" text-anchor="middle" font-size="12" fill="#94a3b8">the board below — the closed end</text>' +
    '<text x="420" y="316" text-anchor="middle" font-size="12" fill="#64748b">three slips clipped — the stack’s length</text>' +
    '<text x="16" y="90" font-size="12.5" font-weight="700" fill="#1e293b">THE OUTBOUND — three pushes</text>' +
    left +
    '<text x="596" y="90" font-size="12.5" font-weight="700" fill="#1e293b">THE DEPOT — the cancelled return</text>' +
    right +
    '<rect x="16" y="352" width="808" height="40" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="372" font-size="12.5" fill="#1e293b">each slip is one frame · the clip is the stack top · a call pushes a frame, a return pops one</text>' +
    '<text x="32" y="388" font-size="12" fill="#334155">the cancelled return is the exception: the frames unwind top-first, in reverse — the LIFO discipline the machine shares</text>' +
    '</svg>'
  )
}

export const blocks41c: Block[] = [
  { kind: 'heading', text: 'The application census II — the clipboard and the gate' },

  {
    kind: 'para',
    text: 'The second job of the discipline is the subtlest, and the guard of the 8:05 has been doing it all book long without our naming it. Ride the up-valley service with the guard and watch the clipboard. At each station the day’s work adds one set of checks — the platform lamp count at the halt, the ticket reconciliation at the junction, the catering stock at the terminus — and each set is clipped on as a single slip, on top of whatever is already there. That is a push, three times over: by the time the guard steps off at the terminus, the clipboard reads c1, then c2, then c3 from the board out, top = 3, and only the top slip — the terminus catering count — is writable, because the clip holds the rest of the column down.',
  },

  {
    kind: 'para',
    text: 'The return service pops. It passes the stations in reverse — the terminus first — and at each one the guard lifts the top slip, completes it, files it, and the next slip becomes the top: the checks close c3 first, then c2, then c1, the exact reverse of the boarding order, and no other order is even reachable, because the clip below the top cannot be written until the top is lifted. Now the cancellation witness. One evening the mid-journey return leg is cancelled — the guard rides the last stretch home by road — and the checks must be closed at the depot in one sitting. The only lawful order there is still top-first: c3, then c2, then c1. The discipline does not care why the unwind starts; it only knows one end. Interrupt the journey anywhere, and the clipboard hands its work back in exactly the reverse of the order it took it on.',
  },

  {
    kind: 'para',
    text: 'Say the mapping plainly, because it is not an analogy — it is an identity, and it is the most important paragraph in this lesson. In every program you have ever run, each function call is a push: the machine clips one frame onto a stack — the record of where to return and what the call was working on. Each return is a pop: the frame is lifted, the work filed, and the caller’s frame becomes the top again. The clip is the stack pointer. Nesting forces this shape and no other: a called function must finish before its caller resumes, so the most recent call begun is always the first call that can complete — the innermost frame is always the next one that may lawfully leave. Recursion is nothing but this discipline repeated, one frame per level of the recursion. And an exception is the cancelled return leg: when something goes wrong mid-journey, the machine unwinds the frames innermost-first, top-first, in reverse — however the plan intended to end. Six moves in the guard’s evening: three pushes on the outbound, three pops at the depot, the pushed order served back mirrored.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'call stack', def: 'The stack a program runs on: each function call pushes a frame, each return pops one, and the innermost call is always the first that can complete — the guard’s clipboard is this, on a board.' },
      { term: 'frame', def: 'The record one running call keeps — where to return, what it was working on. On the clipboard: one slip, writable only while it is the top.' },
      { term: 'unwind', def: 'Popping a stack of frames because the plan is over — a return unwinds one frame; an exception, like the cancelled return leg, unwinds them all top-first in reverse.' },
      { term: 'bracket matching', def: 'The ticket gate’s discipline: every opener pushed, every closer must match the popped opener, and the ticket is accepted only if the gate ends empty.' },
    ],
  },

  {
    kind: 'para',
    text: 'The third job wears a uniform, and it is the one this chapter returns to in lesson 4.3. The fare tickets carry tokens in two families — openers, ( [ { , and closers, ) ] } — and a ticket is well formed only if every opener is closed by the right closer in the right place: ( [ { } ] ) is well formed; ( [ ) ] is not, and neither is ( ( ). The gate’s rule is pure stack. Every opener is pushed as it is read. Every closer must be matched against the popped opener — lift the top of the gate’s stack, and the opener that comes up must be the one the closer pairs with. Why a stack, and not a counter? Because the most recent unclosed opener must be the next one closed: when ) arrives, the opener it must satisfy is the most recent ( still open — the one nearest the top. Nesting is a stack shape in symbols, exactly as it was in calls.',
  },

  {
    kind: 'algorithm',
    title: 'The ticket gate — bracket matching on one stack',
    lines: [
      { code: 'THE GATE — read the ticket left to right:', note: 'one pass, one token at a time' },
      { code: '  for each symbol s in the ticket' },
      { code: '    if s is an opener ( [ { :', note: 'the opener family' },
      { code: '      PUSH(gate, s)', note: 'openers pile up, unclosed' },
      { code: '    else:  // s is a closer ) ] }' },
      { code: '      if ISEMPTY(gate) then refuse — a closer at an empty gate', note: 'the underflow, wearing brackets' },
      { code: '      o ← POP(gate)', note: 'the most recent unclosed opener' },
      { code: '      if o does not pair with s then refuse — the mismatch', note: ') pairs with ( , ] with [ , } with { ' },
      { code: '  if not ISEMPTY(gate) then refuse — the leftover opener', note: 'an opener with no closer to meet it' },
      { code: '  accept', note: 'lawful only from an empty gate' },
    ],
    note: 'Three refusals guard one acceptance: the mismatch, the leftover opener, and the closer at an empty gate — the same underflow the dispenser refuses, in brackets.',
  },

  {
    kind: 'table',
    caption: 'The well-formed ticket ( [ { } ] ) walked through the gate — the gate stack after each token, the act at each step, and the verdict. The closer never enters the stack: it interrogates it.',
    head: ['Token', 'The gate after (bottom → top)', 'The act', 'Verdict so far'],
    rows: [
      ['(', '(', 'push the opener', 'open'],
      ['[', '( · [', 'push the opener', 'open'],
      ['{', '( · [ · {', 'push the opener', 'open'],
      ['}', '( · [', 'pop { — pairs with }', 'matched'],
      [']', '(', 'pop [ — pairs with ]', 'matched'],
      [')', '(empty)', 'pop ( — pairs with )', 'matched'],
      ['end', '(empty)', 'the gate must end empty', 'ACCEPT'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the trace once for the acceptance and once for the refusals. The acceptance needs two things at once: every closer matched the opener it popped, and the gate ended empty — the ) at the end found the ( because [ and { had already been popped by their own closers; the deepest opener closes last, which is LIFO again. The refusals are three. The mismatch: a closer arrives and the popped opener is the wrong one — in ( [ ) ] the ) pops [ , and [ does not pair with ) — refused on the spot, with ( still buried and unreachable. The leftover opener: the ticket runs out with the gate still holding an opener — in ( ( ) the second ( is popped and matched, but the first ( is left standing at the end — refused at the last step. And the third face is the underflow again: a closer at an empty gate pops top = 0 — the spring base, in brackets. No counter of openers against closers can catch the mismatch, because counting sees ( [ ) ] as three openers and three closers and calls it balanced; position is the whole law, and position is what the stack stores.',
  },

  {
    kind: 'para',
    text: 'Hold onto this gate, because it does not stay a gate. Lesson 4.3 runs whole fare expressions through exactly this discipline — the same open-and-close structure wearing arithmetic’s clothes, with operators waiting on a stack for their operands, and the parentheses that decide whether (40 + 12) × 2 charges 104 or 64 resolved by this same popped-opener matching. The stack’s third job is the doorway to the chapter’s last lesson; its second is the doorway to every program; its first turned a rake around. One rule, three doors — that is the census of this lesson, and it is time to close it.',
  },

  { kind: 'heading', text: 'The close — the discipline, the lens, the door' },

  {
    kind: 'para',
    text: 'Set the whole lesson on one plate. The stack is the List with its reach amputated: one open end, four verbs, and a whole state of one integer on the array door. The amputation is the purchase — no verb ever makes room, so no verb ever shifts, so every verb is $O(1)$ on both doors the book owns. The same refusal that amputated the verbs powers the applications: pop hands back the mirror of push, which reverses any sequence in n pushes and n pops; the top is the only place work can be, which makes nested work a stack; and the most recent opener is the only one a closer may meet, which makes matching a stack. Chapter 1 walked the dispenser as a contract and promised this chapter would price the doors; the doors are priced, and they turn out to be the same door twice — the power was never in the layout, it was in the rule.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the after-state family',
    text: 'Push/pop traces and the after-state of a push-pop sequence are a standing GATE CSE family, and the examination’s favourite shapes are all in this lesson. The after-state: given a sequence of pushes and pops, what does the stack hold when the dust settles — answered by one table row per operation, never by staring at the whole sequence at once. The served order: read the pop column in order, and it must be the mirror of the pushes. The traps: the peek that changes nothing (top and length both hold), the overflow at top = capacity (top stays put), and the underflow at top = 0 (the pop serves nothing at all). Trace one row at a time, and the family is free marks; skip a row in your head, and the traps are waiting.',
  },

  {
    kind: 'table',
    caption: 'An after-state drill in the examination’s own shape — one row per operation, the stack after each, and the served column read in order. The served order q, r, p is the answer the sequence hands back.',
    head: ['Step', 'Operation', 'The stack after (bottom → top)', 'top', 'Served'],
    rows: [
      ['0', '— the start', '(empty)', '0', '—'],
      ['1', 'push(p)', 'p', '1', '—'],
      ['2', 'push(q)', 'p · q', '2', '—'],
      ['3', 'pop()', 'p', '1', 'q'],
      ['4', 'push(r)', 'p · r', '2', '—'],
      ['5', 'pop()', 'p', '1', 'r'],
      ['6', 'pop()', '(empty)', '0', 'p'],
    ],
  },

  {
    kind: 'para',
    text: 'Watch how the drill answers itself when you refuse to rush. Row by row: two climbs, a step down, a climb, two steps down — and the top column ends at 0, which is itself an answer, for the next operation’s lawfulness is already decided: a pop now would underflow, a push is lawful while top is below capacity. The served column, read in order, is q, then r, then p — the last push served first at every pop, and the oldest element waiting until everything above it had gone. That patience of the bottom element is LIFO seen from the other end, and it is the sentence to write when the examination asks what the family really tests.',
  },

  {
    kind: 'para',
    text: 'And so to the door this lesson signs. Everything here obeyed one law: one open end, in and out the same door. Lesson 4.2 asks the next question in the discipline chapter’s sequence: what changes when both ends live? The answer is the tea-stall line — the queue, first in, first served, where the structure’s job is not recency but fairness, and the entry door and the exit door are different doors. Two ends bring two indices instead of one, and on the array door those indices will wrap a ring of slots with arithmetic of their own — the wrap step (rear + 1) mod 8 that moves the entry from the last slot back to the first. The stack was the array and the chain disciplined into recency; the queue is the same material disciplined into order; and once both stand, the chapter’s last lesson sets them working together on the fare expressions. The second structure is at the tea stall, and the line is already moving.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The dispenser is loaded in four pushes — t1, then t2, then t3, then t4 — and then two pops are served. The attendant now pushes one fresh thali, t5. What does the dispenser hold, bottom to top, and what does the next pop serve?',
        options: [
          't1, t2, t3, t4, t5 from bottom to top — the fresh push lands above thali-4, and the next pop serves t5',
          't1, t2, t5 from bottom to top, but the next pop serves t1 — the bottom plate, because the column flips as it empties',
          't1, t2, t5 from bottom to top; the next pop serves t5 — the fresh thali landed in cell 3, and top = 3',
          't3, t4, t5 from bottom to top; the next pop serves t5 — the two pops removed the oldest plates instead of the newest',
          't1, t2, t3 from bottom to top; the push of t5 was refused, because the dispenser was at capacity',
        ],
        answer: 2,
        explain:
          'Trace it one row at a time: after four pushes top = 4; the two pops serve t4 and then t3, moving top to 2, so the column holds t1 and t2 in cells 1 and 2. A push always lands in the first free cell above the top — cell 3 — so t5 joins as the new top and top = 3: the column reads t1 t2 t5, and the next pop serves t5 — option 2. Option 0 forgets the pops: t3 and t4 have already been served and no push can land above a plate that is gone. Option 1 invents a flip: the column never flips, and the bottom plate is never reachable until everything above it has been popped. Option 3 has the pops remove from the bottom — the exact inversion of LIFO; pop always serves the top. Option 4 misplaces the overflow: the refusal fires at top = capacity, and top = 2 on a six-cell dispenser leaves four free cells — t5 is accepted without question.',
      },
      {
        q: 'The dispenser holds four thalis — t1 t2 t3 t4, top = 4, length 4. The attendant peeks, and then pops once. What happened, exactly?',
        options: [
          'peek() removed thali-4 and handed it back; the pop that followed served thali-3',
          'peek() read thali-1 — the bottom plate is the safest to read — and the pop served thali-4',
          'peek() read thali-4 and moved top to 5, because a peek must reserve room; the pop then served thali-4',
          'peek() read thali-4 and left the length at 4, but the pop that followed served thali-3, because the peek had consumed thali-4’s turn',
          'peek() read thali-4 and removed nothing — top stayed 4 and the length stayed 4 — and the pop then served thali-4, leaving length 3',
        ],
        answer: 4,
        explain:
          'The peek law: peek() reads cells[top] and moves nothing — top stays 4, the length stays 4, and the proof that nothing was taken is that the very next pop still serves thali-4, moving top to 3 and the length to 3 — option 4. Option 0 makes peek a pop wearing another name; if peek removed anything it would be a delete verb, and the contract keeps them separate precisely so “who is next?” costs nothing. Option 1 breaks the one-open-end law: the bottom plate is unreachable in both directions — no verb reads it and no verb serves it while anything rides above. Option 2 invents a reservation: peek consults exactly one cell and writes none; nothing moves, so nothing needs reserving. Option 3 half-remembers the law and then breaks it — the peek consumes no turn, and the pop after a peek serves the same thali the peek reported, every time.',
      },
      {
        q: 'Two attempts on the six-cell dispenser: a seventh thali is pushed while top = 6, and a pop is attempted while top = 0. What are the honest outcomes?',
        options: [
          'The seventh push is refused — overflow, the fixed capacity inherited from the array, and top stays 6; the empty pop is refused — underflow, the spring base — and top stays 0 with no cell read',
          'The seventh push silently overwrites cell 6 — the oldest thali leaves to make room, and top stays 6; the empty pop returns the spring base as if it were a thali',
          'The seventh push grows the dispenser to seven cells — the block stretches by one; the empty pop returns null, a written end',
          'The seventh push is refused, but the empty pop is accepted: it reads cell 0, the slot below cell 1, which happens to be where the spring base is stored',
          'The seventh push is held in a waiting line and enters when a cell frees; the empty pop waits for the next push and then serves it',
        ],
        answer: 0,
        explain:
          'The two guards are the boundary of the whole design: a push fires the overflow when top = capacity, because its only lawful target, cell 7, does not exist — top stays 6; a pop fires the underflow when top = 0, because there is no top to serve, and the guard refuses before any cell is read — option 0. Option 1 describes the silent overwrite — the corruption the guard exists to prevent — and then hands back the spring base as a value, when the base is a refusal, not a thali. Option 2 contradicts the build: the block was poured at six cells at construction, and stretching is not a stack verb — growth belongs to the linked door, which pays a node per element. Option 3 names cell 0, which does not exist: the pop must not read below cell 1, and the bytes below the block belong to somebody else. Option 5 is queue thinking on both counts — the stack refuses rather than waits, and nothing in its contract holds a line.',
      },
      {
        q: 'The maintenance rake M1 M2 M3 M4 must be reversed through the dead-end siding. Count the stack operations, and name the order the siding hands the coaches back.',
        options: [
          '4 moves — one push per coach, and the siding releases them in the arrival order M1 M2 M3 M4',
          '8 moves — 4 pushes and 4 pops — but the release order is M1 M2 M3 M4: the siding is a queue, first coach in is first coach out',
          '6 moves — 4 pushes and only 2 pops, with M2 and M1 left stored in the siding against the buffer',
          '8 moves — 4 pushes (M1 first, M4 last) and 4 pops — and the siding hands back M4, then M3, then M2, then M1',
          '16 moves — each coach is pushed and popped twice, once to enter and once to be turned',
        ],
        answer: 3,
        explain:
          'Every coach crosses the one open end exactly twice — once in, once out: 4 pushes + 4 pops = 8 moves, and because the last coach in stands at the door, the pops hand back M4, then M3, then M2, then M1 — option 3. Option 0 forgets that storage and release are separate moves, and that a coach cannot leave a dead end without a pop; four pushes alone leave the whole rake stored against the buffer. Option 1 counts correctly and then breaks the geometry: a dead end is one open end, so the first coach in is the last coach out — the release order is the arrival order mirrored, never preserved. Option 2 stops the trace early: after two pops M2 and M1 are indeed still stored, but the job is a reversal, and the trace runs until the siding is empty — 8 moves, not 6. Option 4 double-charges every coach: entering and leaving are the only two crossings a reversal needs, and no coach turns inside a stack.',
      },
      {
        q: 'The ticket gate reads the six tokens ( [ { } ] ). Which trace is honest?',
        options: [
          'Every token is pushed — openers and closers alike — and the gate accepts whenever the total count of tokens is even',
          'The openers ( [ { are pushed in that order; each closer is matched against the bottom opener of the stack — } must close ( — so the ticket is refused',
          'The openers ( [ { are pushed in that order; } pops { and matches, ] pops [ and matches, ) pops ( and matches; the gate ends empty and accepts',
          'The openers are pushed; ) arrives while ( is still buried, so the gate refuses — a closer may only match the first opener of the ticket',
          'The closers are pushed and the openers matched against them; the gate accepts because every closer had an opener somewhere in the ticket',
        ],
        answer: 2,
        explain:
          'The gate’s law: every opener is pushed; every closer must match the popped opener — the most recent unclosed opener — and the ticket is lawful only if the gate ends empty. Here } pops { and matches, ] pops [ and matches, ) pops ( and matches, and the gate ends empty: ACCEPT — option 2. Option 0 pushes the closers too, which no version of the algorithm does — a closer interrogates the stack, it never joins it — and evenness proves nothing: ( [ ) ] has six tokens and is malformed. Option 1 matches against the bottom opener, but the law is the top: } arrives with { on top and matches it; the buried ( is closed by its own closer, ) , later. Option 4 invents a first-opener rule — the exact inversion: the most recent opener is the next to close, which is why the deepest ( closes last and legally. Option 5 inverts the roles and then relaxes the law to “somewhere” — matching is strict and positional, or ( [ ) ] would pass.',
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
            q: 'The after-state drill. The dispenser is loaded with four pushes — t1, then t2, then t3, then t4 — then peeked once, then two pops are served, then one fresh thali t5 is pushed. Give the dispenser’s contents (bottom to top), the top index and the length after each stage, and say what a further pop would serve.',
            solution: [
              'Take the four pushes first: t1 lands in cell 1, t2 in cell 2, t3 in cell 3, t4 in cell 4 — the column reads t1 t2 t3 t4 bottom to top, top = 4, length 4.',
              'So, the peek: peek() reads thali-4 and removes nothing — top stays 4, the length stays 4, and not one cell changes.',
              'Now, the two pops: the first serves thali-4 and moves top to 3; the second serves thali-3 and moves top to 2 — the column reads t1 t2, length 2.',
              'Check the fresh push: push(t5) opens cell 3, the first free cell above the top, writes t5 there, and top moves to 3 — the column reads t1 t2 t5, length 3.',
              'Hence a further pop would serve thali-5, the last-in thali — and the ladder of top across the eight operations reads 1, 2, 3, 4, 4, 3, 2, 3.',
            ],
            answer:
              'After the drill the dispenser holds t1 t2 t5 bottom to top, top = 3, length 3 — a further pop serves t5; the pops so far served t4, then t3.',
            figures: [
              {
                caption:
                  'The top-index ladder for this solution: the index climbs 1, 2, 3, 4 on the pushes, holds flat at 4 across the peek, steps down to 3 and 2 on the pops, and climbs back to 3 on the fresh push — with the capacity-6 overflow ceiling and the top = 0 underflow floor drawn as the two refused lines.',
                svg: ds41TopIndexLadderSvg(),
              },
            ],
          },
          {
            q: 'The peek law, twice. The dispenser holds t1 t2 t3 t4 with top = 4. The attendant peeks, pops once, peeks again, and pops twice more. What does each peek report, what does each pop serve, and what is the length after each operation?',
            solution: [
              'Take the first peek: it reports thali-4, the cell top names, and removes nothing — top = 4, length 4, exactly as before.',
              'So, the first pop: it serves thali-4 and moves top to 3, length 3 — the pop after a peek still serves the peeked thali, which is the proof the peek took nothing.',
              'Now, the second peek: it reports thali-3, the new top, and again removes nothing — top = 3, length 3.',
              'Check the last two pops: the first serves thali-3 (top 2, length 2); the second serves thali-2 (top 1, length 1) — the column now holds t1 alone.',
              'Hence the pattern: a peek reads whatever cell top names and changes no number; a pop serves that same cell next — the two verbs differ by one decrement and nothing else.',
            ],
            answer:
              'The peeks report thali-4, then thali-3; the pops serve t4, then t3, then t2 — the lengths run 4, 4, 3, 3, 2, 1, and the column ends holding t1 alone.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The boundary walk. The empty six-cell dispenser is loaded with six pushes, a seventh thali is attempted, one pop is served, and the same seventh thali is pushed again. Give top and the verdict after each stage, and state the exact guard tests for the overflow and the underflow.',
            solution: [
              'Take the six pushes: top climbs 1, 2, 3, 4, 5, 6 — six cells, six thalis, and the dispenser is exactly full: top = 6 = capacity.',
              'So, the seventh push: its only lawful target is cell top + 1 = 7, which does not exist — the guard fires, the push is refused as overflow, and top stays 6.',
              'Now, the pop: it is lawful, because top = 6 is not 0 — thali-6 is served and top moves to 5, cell 6 holding t6’s record as dead storage until overwritten.',
              'Check the re-push: the target is now cell top + 1 = 6, which exists and is free — the push is accepted and top returns to 6; the refusal was per attempt, not forever.',
              'Hence the guards in exact form: overflow when top = capacity before a push — the write would land outside the cells; underflow when top = 0 before a pop or a peek — there is no top to read.',
            ],
            answer:
              'top after the four stages: 6, then 6 (the seventh refused — overflow), then 5 (the pop accepted), then 6 (the re-push accepted); the guards are top = capacity before a push and top = 0 before a pop or peek.',
          },
          {
            q: 'The census, priced against the ripple. Chapter 2 charged 67 shifts to insert at berth 5 of the full 72-berth coach ($72 - 5 = 67$). Explain in one sentence why no stack verb can ever shift a record; price push and pop on both doors — the array door and the linked door — naming the writes each spends; and say when the depot prefers the linked door.',
            solution: [
              'Take the ripple’s cause: an insert at berth 5 had to make room among the records behind it, so 67 records re-seated — but at a stack’s one open end the new record lands beyond the last, and room never needs making: that one sentence is the whole immunity.',
              'So, the array door: push spends one index move (top ← top + 1) and one cell write; pop spends one read and one index move (top ← top − 1) — both $O(1)$, zero shifts ever.',
              'Now, the linked door: push spends two pointer writes — node.next ← head, then head ← node; pop spends one re-aim, head ← head.next, plus its read — the same $O(1)$ census at the head.',
              'Check the shared reason: every verb touches only the top, one index or one pointer, so no verb’s cost can grow with the number stored — the census follows from the rule, not from either layout.',
              'Hence the preference: the linked door when the column grows without a declared peak — it pays a node per element but refuses no push until the free store runs dry; the array door when the peak is known and every verb’s speed matters.',
            ],
            answer:
              'No stack verb shifts because an open end never makes room; push and pop are $O(1)$ on both doors — index move plus write against two pointer writes, one re-aim — and the linked door wins when growth is unbounded.',
          },
          {
            q: 'Three tickets at the gate. T1 reads ( [ { } ] ); T2 reads ( [ ) ]; T3 reads ( ( ). Trace each ticket — the gate stack after each token — and give each verdict, naming the refusal where one fires.',
            solution: [
              'Take T1, ( [ { } ] ): the openers are pushed in the order (, then [, then { — the gate reads ( · [ · { bottom to top; then } pops { and matches, ] pops [ and matches, ) pops ( and matches — the gate ends empty: ACCEPT.',
              'So, T2, ( [ ) ]: ( and [ are pushed — the gate reads ( · [ — and then ) arrives; it pops [ , but ) pairs with ( , not [ , so the mismatch refusal fires: REFUSED, with ( still buried and unreachable.',
              'Now, T3, ( ( ): both openers are pushed — the gate reads ( · ( — and ) pops the second ( and matches, leaving the first ( still stored.',
              'Check the end of T3: the ticket is exhausted but the gate is not empty — the leftover opener ( remains with no closer to meet it: REFUSED at the final step.',
              'Hence the ways a ticket dies: a closer that mismatches the popped opener (T2), an opener left over at the end (T3) — and the third face, a closer at an empty gate, is the underflow itself wearing brackets, the same top = 0 the dispenser refuses.',
            ],
            answer:
              'T1 accepted — the gate ends empty; T2 refused at ) — the popped [ does not pair with it; T3 refused at the end — one ( is left over on the gate.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The reversal, priced in moves. The rake M1 M2 M3 M4 must leave the depot as M4 M3 M2 M1. Count the siding’s moves exactly, generalize to n coaches, and compare with lesson 3.2’s in-place pointer reversal — what does each method spend, what does each refuse to spend, and what must each have to work at all?',
            solution: [
              'Take the pushes: each coach crosses the one open end in — M1 first, rolling to the buffer, then M2, M3, M4 last: 4 moves, the siding reading M1 M2 M3 M4 from the closed end out, M4 at the door.',
              'So, the pops: each coach crosses the same door out — M4 first, last in first out, then M3, M2, M1: 4 more moves, 8 in all on 4 coaches.',
              'Now, the general law: n coaches cost n pushes + n pops = 2n moves — 8 on four coaches, 200 on a hundred — because each item crosses the one open end exactly twice, once each way.',
              'Check against lesson 3.2: the pointer reversal spent 4 coupling re-directions plus one head write — 5 writes, zero extra track — but real craft: the two-pointer walk and the careful head handling.',
              'Hence the trade: the siding spends 8 moves and zero craft, and needs a dead end long enough for all four coaches to stand stored at once; the pointer reversal needs no siding at all but charges the craft. The stack buys simplicity by paying moves — the discipline delegates the order work to the structure’s rule.',
            ],
            answer:
              '8 moves — 4 pushes + 4 pops — and 2n in general; the pointer reversal paid 4 re-directions + 1 head write with no siding: the siding spends moves and storage, the craft spends care, and both release M4 M3 M2 M1.',
          },
          {
            q: 'The clipboard, unwound. The guard pushes three checks on the outbound — c1 at the halt, c2 at the junction, c3 at the terminus — and the mid-journey return leg is cancelled, so the checks close at the depot that evening. Give the clipboard’s state after each push, the depot’s closing order, and the count of moves; then name the machine structure the clipboard shares, and say why nesting forces that structure and no other.',
            solution: [
              'Take the pushes in boarding order: c1 is clipped — the column reads c1, top = 1; then c2 — c1 c2, top = 2; then c3 — c1 c2 c3, top = 3 — and only the top slip is writable at the clip.',
              'So, the cancellation: with the mid-journey return leg cancelled, the station-by-station closing is broken, and the whole clipboard closes at the depot in one sitting.',
              'Now, the closing order: the only lawful order is top-first — c3 closes, then c2, then c1 — the exact reverse of the boarding order, three pops in a row.',
              'Check the count: 3 pushes + 3 pops = 6 moves, and the clipboard ends empty — the served order c3 c2 c1 is the pushed order c1 c2 c3 mirrored, LIFO witnessed on paper.',
              'Hence the machine structure: the call stack — each slip is one frame, the clip is the stack pointer, a call pushes a frame and a return pops one; and nesting forces it because a called function must finish before its caller resumes, so the most recent call is always the first that can complete — the cancelled return is the exception, unwinding innermost-first, top-first, exactly like the depot evening.',
            ],
            answer:
              'The states run c1, then c1 c2, then c1 c2 c3 (top = 3); the depot closes c3, then c2, then c1 — 6 moves in all; the structure is the machine’s call stack, forced on it by nesting itself.',
            figures: [
              {
                caption:
                  'The clipboard plate for this solution: three checks pushed on the outbound — c1 at the halt, c2 at the junction, c3 at the terminus — the clip holding the top, and the cancelled return closed at the depot top-first, moves 4, 5 and 6 unwinding c3, then c2, then c1 in reverse.',
                svg: ds41ClipboardSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
