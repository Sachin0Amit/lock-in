import type { Block } from '../../../src/data/library/types'

/* Seat 4.2 — “The Queue Family: FIFO, the Deque, the Priority Queue”.
   Part C: the LAST third — the priority waitlist of pins B06/B07 (the VIP
   quota and the elderly board before the FIFO line regardless of arrival;
   the unsorted array’s O(n) scan against ch.6’s O(log n) heap doorstep),
   the application census of B08 (the printer spool, the OS ready queue,
   the BFS frontier of ch.8, the call stack’s LIFO), the GATE lens of B10,
   the close forward to 4.3 — then the quiz (key [3, 0, 2, 1, 3]) and the
   exercises, with the two SOLUTION builders: ds42IndexTraceSvg() (the
   dialect duel — one arrival, two verdicts, the enqueue arithmetic drawn
   step by step) and ds42ReadyQueueSvg() (the ready-queue panel). */

/* ------------------------------------------------------------------ */
/* THE DIALECT DUEL (solution figure) — the same arrival run through   */
/* both fullness tests at the pinned state front = 2, rear = 1,        */
/* count = 7: the sacrifice dialect’s test (rear + 1) mod 8 = (1 + 1)  */
/* mod 8 = 2 = front fires FULL and the rider is refused; the count    */
/* dialect passes at count = 7, boards Jatin at seat 1, advances rear  */
/* to (1 + 1) mod 8 = 2 and the count to 8 — landing on front = rear  */
/* = 2, the honest full that only the carried count can read.         */
/* ------------------------------------------------------------------ */
function ds42IndexTraceSvg(): string {
  const W = 960
  const H = 520
  const row = (
    x: number,
    top: number,
    h: number,
    n: number,
    line1: string,
    line2: string,
  ): string =>
    '<rect x="' + x + '" y="' + top + '" width="420" height="' + h + '" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<circle cx="' + (x + 20) + '" cy="' + (top + h / 2) + '" r="11" fill="#e2e8f0"/>' +
    '<text x="' + (x + 20) + '" y="' + (top + h / 2 + 4) +
    '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + (x + 40) + '" y="' + (top + 22) +
    '" font-size="12.5" font-weight="700" fill="#1e293b">' + line1 + '</text>' +
    '<text x="' + (x + 40) + '" y="' + (top + h - 14) +
    '" font-size="12" fill="#334155">' + line2 + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The dialect duel: one arrival, two verdicts, at the ring state front = 2, rear = 1, count = 7. Left panel, the one-slot sacrifice — the full test reads (rear plus 1) mod 8 = (1 plus 1) mod 8 = 2, which equals front, so the verdict is full and the rider Jatin is refused with seat 1 left empty: the sacrificed seat. Right panel, the count dialect — count = 7 is not full, so Jatin boards seat 1, rear advances to (1 plus 1) mod 8 = 2 and the count to 8, landing on front = rear = 2 with count = 8: the honest full, readable only because the count is carried." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">THE DIALECT DUEL — one arrival, two verdicts</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">the ring at front = 2, rear = 1, count = 7 — the rider Jatin steps up to board seat 1</text>' +
    '<rect x="16" y="72" width="452" height="380" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="32" y="98" font-size="13" font-weight="700" fill="#dc2626">THE ONE-SLOT SACRIFICE — capacity 7</text>' +
    row(32, 112, 60, 1, 'the arrival', 'Jatin steps up — enqueue(Jatin) is called') +
    row(32, 180, 60, 2, 'the full test', '(rear + 1) mod 8 = (1 + 1) mod 8 = 2 = front — it fires') +
    row(32, 248, 60, 3, 'the verdict', 'FULL — Jatin is refused; seat 1 stays empty') +
    row(32, 316, 60, 4, 'the state', 'front = 2 · rear = 1 · count = 7 — a seat spent on certainty') +
    '<text x="32" y="404" font-size="12" font-weight="700" fill="#dc2626">front = rear means empty, unambiguously — bought with a seat</text>' +
    '<rect x="492" y="72" width="452" height="380" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="508" y="98" font-size="13" font-weight="700" fill="#059669">THE COUNT DIALECT — capacity 8</text>' +
    row(508, 112, 52, 1, 'the arrival', 'Jatin steps up — enqueue(Jatin) is called') +
    row(508, 172, 52, 2, 'the full test', 'count = 7, and full means count = 8 — room remains') +
    row(508, 232, 52, 3, 'the write', 'bench[1] ← Jatin — the empty seat is taken') +
    row(508, 292, 52, 4, 'the advance', 'rear ← (1 + 1) mod 8 = 2 · count ← 8') +
    row(508, 352, 52, 5, 'the state', 'front = 2 · rear = 2 · count = 8 — the honest full') +
    '<text x="508" y="426" font-size="12" font-weight="700" fill="#059669">front = rear = 2 — only the count says full, not empty</text>' +
    '<rect x="16" y="468" width="928" height="36" rx="8" fill="#e2e8f0"/>' +
    '<text x="480" y="491" text-anchor="middle" font-size="12.5" fill="#1e293b">the same ring, the same arrival — one dialect spends a seat to stay unambiguous, the other spends a count to serve all 8</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE READY QUEUE (solution figure) — the OS application: jobs J1    */
/* through J4 wait in the ready queue, arrivals J5 · J6 · J7 enqueue   */
/* at the rear, the CPU dispatches the front; the service ledger       */
/* replays the arrival order end to end; the foot panels name the     */
/* printer spool, ch.8’s BFS frontier riding a queue, and the call    */
/* stack’s LIFO against the line’s FIFO.                               */
/* ------------------------------------------------------------------ */
function ds42ReadyQueueSvg(): string {
  const W = 960
  const H = 560
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, size = 10): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const half = size * 0.45
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="' + color + '" stroke-width="2"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' +
      (x2 - ux * size + px * half).toFixed(1) + ',' + (y2 - uy * size + py * half).toFixed(1) + ' ' +
      (x2 - ux * size - px * half).toFixed(1) + ',' + (y2 - uy * size - py * half).toFixed(1) +
      '" fill="' + color + '"/>'
    )
  }
  const jobBox = (x: number, name: string): string =>
    '<rect x="' + x + '" y="137" width="92" height="46" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="' + (x + 46) + '" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + name + '</text>'

  const census = (x: number, heading: string, lines: string[]): string => {
    let s =
      '<rect x="' + x + '" y="300" width="300" height="236" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
      '<text x="' + (x + 16) + '" y="324" font-size="12.5" font-weight="700" fill="#1e293b">' + heading + '</text>'
    for (let i = 0; i < lines.length; i++) {
      s +=
        '<text x="' + (x + 16) + '" y="' + (346 + i * 20) +
        '" font-size="12" fill="#334155">' + lines[i] + '</text>'
    }
    return s
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The ready queue: the operating system’s FIFO line. Jobs J5, J6 and J7 arrive and enqueue at the rear of a four-job ready queue — J1, J2, J3, J4 — while the CPU dispatches the front job; the front tag marks J1 as dispatched next and the rear tag marks J4 as the last arrived. The service ledger replays the arrival order J1 through J4 end to end, and the foot panels name the printer spool, chapter 8’s BFS frontier riding a queue, and the call stack’s LIFO against the line’s FIFO." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">THE READY QUEUE — the FIFO line inside the machine</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">jobs arrive in order, wait their turn, and the processor dispatches the front — arrival order preserved end to end</text>' +
    '<circle cx="110" cy="160" r="52" fill="#2563eb"/>' +
    '<text x="110" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">the CPU</text>' +
    '<text x="110" y="173" text-anchor="middle" font-size="12" fill="#ffffff">dispatches</text>' +
    arrow(246, 160, 178, 160, '#2563eb') +
    '<text x="222" y="204" text-anchor="middle" font-size="12" fill="#334155">dispatch — the front job</text>' +
    '<text x="296" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">front — dispatched next</text>' +
    '<text x="620" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">rear — joins here</text>' +
    jobBox(250, 'J1') +
    jobBox(358, 'J2') +
    jobBox(466, 'J3') +
    jobBox(574, 'J4') +
    arrow(706, 160, 672, 160, '#059669') +
    '<text x="710" y="146" font-size="12.5" font-weight="700" fill="#059669">THE ARRIVALS</text>' +
    '<text x="710" y="166" font-size="12" fill="#334155">J5 · J6 · J7 — the new jobs</text>' +
    '<text x="710" y="184" font-size="12" fill="#334155">enqueue at the rear, in order</text>' +
    '<rect x="16" y="224" width="928" height="60" rx="8" fill="#e2e8f0"/>' +
    '<text x="32" y="248" font-size="12.5" font-weight="700" fill="#1e293b">the service ledger: J1 → J2 → J3 → J4 — the machine serves the line in arrival order, end to end</text>' +
    '<text x="32" y="270" font-size="12" fill="#334155">no job jumps the line — the wait depends on position, never importance: the FIFO guarantee</text>' +
    census(16, 'THE PRINTER SPOOL', [
      'the print jobs queue in arrival',
      'order; the printer drains the',
      'front — first submitted is',
      'first printed, every time; no',
      'job ever has a reason to jump.',
    ]) +
    census(326, 'THE BFS FRONTIER — CH.8', [
      'the graph walk of chapter 8',
      'rides a queue: every newly',
      'discovered vertex joins at the',
      'rear; the walk serves the',
      'frontier front-first — the level',
      'order is the queue’s own order.',
    ]) +
    census(636, 'THE CALL STACK’S LIFO', [
      'lesson 4.1’s clipboard pops',
      'in reverse order while this',
      'line serves in arrival order —',
      'the two disciplines split the',
      'machine’s work between them:',
      'nesting against fairness.',
    ]) +
    '</svg>'
  )
}

export const blocks42c: Block[] = [
  { kind: 'heading', text: 'The priority queue — the waitlist that jumps the line' },

  {
    kind: 'para',
    text: 'The last member of the family breaks the line on purpose. The 17:40 to the junction is full; the booking clerk opens the waitlist; and the railway’s rules are not FIFO. The riders on the **VIP quota** board first — whenever they joined the list. The elderly board next, again regardless of arrival hour. Only inside the plain FIFO line does arrival order decide anything, and even there it is a tiebreak: it ranks riders of equal standing, nothing more. The structure is the **priority queue**, and its discipline inverts the queue’s one law: it is not the longest-waiting rider who is served, but the **highest-priority** one. Arrival order, sacred since the tea stall, is demoted from law to footnote — and the demotion is the entire point of the structure.',
  },

  {
    kind: 'para',
    text: 'Name the contract, because it is the family’s third and the examination’s favourite confusion. A priority queue inserts each rider together with a **priority** — a key carried with the item; in the valley, the tier, with 1 outranking 2 and 2 outranking 3. Its verbs are **insert-with-priority** and **serve-the-highest**: insert(rider, tier) adds a rider, and serve() removes and returns the rider currently at the top of the ladder, taking no argument — the structure, not the caller, chooses who leaves, exactly as dequeue did. A peek verb reads the highest without removing, the family’s front-query in a new dress. Note carefully what the contract does *not* promise: no positional access, no search by content — the priority queue commits to exactly one rider at a time, the best one, and deliberately says nothing about the order of the rest.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'priority queue', def: 'The container whose serve verb always retires the highest-priority rider — the waitlist where the VIP quota and the elderly board before the FIFO line, whenever they arrived.' },
      { term: 'priority (the tier)', def: 'The key each rider carries into the waitlist — tier 1 the VIP quota, tier 2 the elderly, tier 3 the plain line; the smaller the number, the earlier the boarding.' },
      { term: 'serve-the-highest', def: 'The priority queue’s deletion law: the verb takes no argument — the structure alone chooses who leaves, and it chooses the top of the ladder.' },
      { term: 'the heap (ch.6’s promise)', def: 'The tree-backed implementation that will serve the highest in $O(\\log n)$ — named here as a doorstep, delivered in chapter 6, never early.' },
    ],
  },

  {
    kind: 'para',
    text: 'Price the naive implementation honestly, because the naive one is exactly what a plain array hands you. Keep the waitlist unsorted, in arrival order: Anaya (tier 3), then Bhaskar (tier 3), then Chinmay (tier 2, elderly), then Divya (tier 1, the VIP quota). Every insert is one write at the end — $O(1)$, no order kept, which is precisely the problem. Serve-the-highest must *find* the highest, and an unsorted array stores no order at all: any unvisited rider might be the one wanted, so the scan must visit every remaining rider. The first serve visits 4 riders to find Divya; the second visits 3 to find Chinmay; the third visits 2 for Anaya; and Bhaskar, alone at the last, is served after a scan of 1. The pattern is the whole bill: one serve costs the full scan, $O(n)$, every time — and draining all $n$ riders costs $1 + 2 + \\cdots + n$ visits, quadratic across the drain. Note the service *order* the scans produced: Divya, Chinmay, Anaya, Bhaskar — the ladder, not the clock, exactly as the railway promised.',
  },

  {
    kind: 'table',
    caption: 'Draining the waitlist — the honest price of the unsorted array. Each serve must visit every remaining rider because no order is stored; arrival order survives only as the tiebreak inside tier 3. Total: 4 + 3 + 2 + 1 = 10 visits for 4 riders.',
    head: ['Serve', 'The scan', 'Rider served', 'Why'],
    rows: [
      ['1', '4 riders visited', 'Divya — tier 1, the VIP quota', 'the top of the ladder, found by the full scan'],
      ['2', '3 riders visited', 'Chinmay — tier 2, the elderly', 'the scan again, over the remainder'],
      ['3', '2 riders visited', 'Anaya — tier 3, the FIFO line', 'the tiebreak: Anaya arrived before Bhaskar'],
      ['4', '1 rider visited', 'Bhaskar — tier 3', 'the last rider, alone on the list'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'SERVE-THE-HIGHEST — the unsorted waitlist’s honest scan',
    lines: [
      { code: 'INSERT(rider, tier):', note: 'the arrival verb — cheap by design' },
      { code: '  waitlist[count] ← rider · count ← count + 1', note: 'one write at the end: O(1), and no order kept — that is the whole problem' },
      { code: 'SERVE():', note: 'the service verb — serve-the-highest' },
      { code: '  best ← waitlist[0]', note: 'assume the first rider tops the ladder' },
      { code: '  for i ← 1 to count - 1:', note: 'the scan: every remaining rider must be visited' },
      { code: '    if waitlist[i].tier < best.tier: best ← waitlist[i]', note: 'tier 1 outranks tier 2 — the scan hunts the smallest tier number' },
      { code: '  swap best with the last rider · count ← count - 1', note: 'the unsorted array’s trick: the removal itself stays O(1) — the scan was the whole bill' },
      { code: '  return best', note: 'the highest-priority rider leaves, whenever they arrived' },
    ],
    note: 'The scan visits every rider because no order is stored: one serve is $O(n)$, and $n$ serves drain the waitlist at $1 + 2 + \\cdots + n$ visits — quadratic. Chapter 6’s heap will store just enough order to serve in $O(\\log n)$ — a doorstep named here, never delivered early.',
  },

  {
    kind: 'para',
    text: 'The mirror trick is one paragraph old and worth naming now: keep the waitlist *sorted* by tier, and the two prices trade places. Serve becomes $O(1)$ — the front of the sorted list is by construction the highest — but every insert must find its place in the order, and chapter 2’s shifting ripple returns to collect its fee, an $O(n)$ insert. Unsorted: cheap arrival, dear service. Sorted: dear arrival, cheap service. The trade looks forced — and this is precisely the door chapter 6 walks through. The **heap** is a tree-backed layout that stores *just enough* order to retire the highest in $O(\\log n)$ while inserting in $O(\\log n)$ too: both verbs logarithmic, the trade escaped. This lesson stops honestly at the doorstep — the heap is named, promised, and not delivered early. Chapter 5’s trees build the geometry; chapter 6’s heaps cash the promise.',
  },

  {
    kind: 'formula',
    name: 'The honest price — the scan against the heap’s promise',
    latex: 'T_{\\text{serve}} = O(n) \\text{ (unsorted scan)} \\qquad T_{\\text{heap serve}} = O(\\log n) \\ \\text{(ch.6)}',
    note: 'Serving the highest from an unsorted array costs the full scan, $O(n)$, every serve — the price of storing no order. The heap’s promise is $O(\\log n)$ per serve with $O(\\log n)$ inserts: named here as the doorstep to chapter 6, delivered there and not one page early.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'A priority queue is not a queue',
    text: 'The family name misleads, and the examination profits from the confusion. A queue’s law is arrival: the longest waiter leaves first. A priority queue’s law is the key: the strongest rider leaves first, and the longest waiter may wait forever. The two structures agree in exactly one case — when every rider carries the same priority, the tiebreak becomes the whole law and the priority queue degenerates into the FIFO line. That is the sentence to carry into the hall: a priority queue with equal keys behaves as a queue, and only then. Every other time, ask first *whose key wins*, and only then *who arrived first*.',
  },

  {
    kind: 'para',
    text: 'With the ladder priced, the census can widen from the valley to the machine itself, because the family’s disciplines run it. The **printer spool** is the purest FIFO in the building: print jobs queue in submission order, the printer drains the front, and first submitted is first printed — no job jumps, because no job has a reason to. The operating system’s **ready queue** is the FIFO line with a scoreboard: the runnable processes wait for a processor core, the scheduler dispatches the front, and arrival order governs within each class — but the classes are priorities, which is why real schedulers are priority queues wearing a queue’s clothes: the interactive tier is served before the batch tier, whenever its processes arrived. The two structures of this lesson are not alternatives inside a scheduler; they are layers of it.',
  },

  {
    kind: 'list',
    items: [
      'The printer spool — the plain queue: first submitted, first printed; the wait bounded by position alone.',
      'The ready queue — the queue inside the scheduler: FIFO within each class, with the classes themselves a priority ladder above it.',
      'The BFS frontier — chapter 8’s graph walk rides a queue: the discovered-but-not-yet-visited vertices form a line, served front-first.',
      'The call stack — 4.1’s LIFO clipboard running against all of these: the machine’s other discipline, for nesting rather than fairness.',
    ],
  },

  {
    kind: 'para',
    text: 'And the third census point crosses a chapter boundary worth naming now. Chapter 8’s graph walk — **breadth-first search** — *rides a queue*: the walk keeps a frontier of discovered-but-not-yet-visited vertices, every newly discovered vertex enqueues at the rear, and the vertex served at the front is the next visited. The frontier’s FIFO is not an implementation detail; it is the algorithm’s character. Serving the frontier in arrival order is what makes BFS explore in levels — everything one edge away, then everything two edges away, tier by tier like the waitlist’s ladder drawn over a graph. Chapter 8 will lean on exactly the mechanics this lesson built: the wrap, the two indices, the $O(1)$ verbs. When you meet the frontier again, it will be wearing this lesson’s bench.',
  },

  {
    kind: 'para',
    text: 'Set the two disciplines side by side one last time, because the machine runs both and chooses between them every millisecond. The call stack of lesson 4.1 — the guard’s clipboard — pops in reverse order: the most recent check closes first, and that is *correct*, because a return leg belongs to the journey it most recently extended. The print spool and the ready queue serve in arrival order, and that is *correct*, because a job’s wait should not depend on when it happened to be born relative to its neighbours. LIFO for nesting, FIFO for fairness: recursion and queueing are not competing answers but answers to different questions — *what is most recent?* against *what has waited longest?* The craft is matching the discipline to the question, and the machine asks both, constantly.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — circular-queue index traces',
    text: 'GATE CSE Section 4 examines this lesson’s furniture as a standing family: the circular-queue index trace. The question shows a ring with front and rear — and sometimes a count — runs a sequence of enqueues and dequeues past it, and asks for the after-state: the indices, the count, the seat of a named rider, or the verdict on a fullness test. The attack is always the same three moves. Apply the wrap law on every operation — rear ← (rear + 1) mod 8 on each enqueue, front ← (front + 1) mod 8 on each dequeue. Keep the count honest: down on dequeue, up on enqueue. And test fullness *in the named dialect* — the one-slot sacrifice’s (rear + 1) mod 8 = front against the count dialect’s count = 8. Trace every operation; never answer a wrap question by eyeballing the circle. And when two options disagree only on whether the ring is full, the question is really asking: which dialect?',
  },

  {
    kind: 'para',
    text: 'The queue family is now priced end to end. The line: FIFO, the two one-way ends, $O(1)$ verbs on the ring or on the linked tail. The gate: the deque, both ends live, still $O(1)$. The ladder: the priority queue, the clock demoted to tiebreak — an honest $O(n)$ scan today, and chapter 6’s $O(\\log n)$ promise standing at the door. One thread of chapter 4 remains, and it belongs to the other half of the family: the stack, at work. Lesson 4.3 takes the valley’s fares — the same three numbers arranged two ways, 104 against 64 — and shows the LIFO discipline doing arithmetic no queue can: converting and evaluating expressions in a single pass of one stack. The line boards in order; the stack computes in reverse; the chapter needs both, and now you own the line.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The ring’s rear index stands at seat 7 — the rider for seat 7 has just boarded. Where does the next enqueue land, and by what arithmetic?',
        options: [
          'In seat 8 — the array simply grows a ninth seat when the bench runs out.',
          'In seat 7 again — the rear holds still until a dequeue frees a seat ahead of it.',
          'In seat 1 — the rear skips directly past the front’s territory to the next genuinely free seat it can see.',
          'In seat 0 — the wrap law: rear = (7 + 1) mod 8 = 0; the seat after the last seat is the first seat.',
          'It is refused outright — a rear at seat 7 means the ring is full and can accept no rider.',
        ],
        answer: 3,
        explain:
          'The wrap law folds the seat numbers into a circle: after the rider boards seat 7, rear advances by $(7 + 1) \\bmod 8 = 0$, so the next enqueue lands in seat 0, the bench’s first seat — the very join the figure’s wrap arrow draws — option 3. Option 0 forgets the fixed capacity: the array was poured at eight seats and grows nothing; the ring’s whole trick is reusing the seats it already owns. Option 1 freezes the index: the rear advances on every enqueue regardless of fullness — it is the fullness test, not the arithmetic, that would refuse a rider. Option 2 invents a jump: the rear advances exactly one seat, and seat 0 — not seat 1 — is seat 7’s successor; whether that seat is free is the count’s business, never the wrap’s. Option 4 conflates a position with a verdict: rear at 7 says where the next rider would sit; only a dialect’s full test — the sacrifice’s $(\\text{rear} + 1) \\bmod 8 = \\text{front}$ or the count’s count = 8 — says whether the rider may board at all.',
      },
      {
        q: 'The ring sits at the pinned state: front = 2, rear = 1, count = 7 — seven riders, seat 1 empty. Which statement is true?',
        options: [
          'The sacrifice dialect declares the ring full — (1 + 1) mod 8 = 2 = front — while the count dialect declares it not full, count = 7 ≠ 8: one empty seat, two honest verdicts.',
          'Both dialects declare it full — seven riders is the most an eight-seat bench can ever seat.',
          'Both dialects declare it not full — a physically empty seat means room in every implementation.',
          'The count dialect declares it full because the rear has fallen behind the front — any wrapped-around ring counts as full.',
          'The sacrifice dialect declares it empty — front and rear disagreeing is that dialect’s very signature of emptiness.',
        ],
        answer: 0,
        explain:
          'The two fullness tests disagree at exactly this state, and both are internally honest: the sacrifice test fires — $(1 + 1) \\bmod 8 = 2 = \\text{front}$ — so that dialect refuses the next rider with seat 1 standing empty, its sacrificed seat; the count dialect reads count = 7 against full = 8 and seats the rider in seat 1 — option 0. Option 1 promotes one dialect’s price into a law of benches: only the sacrifice dialect caps the ring at 7; the count dialect serves all 8. Option 2 ignores the dialects entirely — fullness is a test an implementation runs, not a fact about seats, and the sacrifice test deliberately fires while a seat is empty. Option 3 invents a lapping rule: rear behind front is the ring’s ordinary wrapped posture — the seated run travels forward from front around to rear — not a fullness condition; the count dialect’s only full test is count = 8. Option 4 inverts the signature: the sacrifice dialect’s emptiness signature is front = rear, indices agreeing; disagreement is precisely what a seated ring looks like.',
      },
      {
        q: 'Why is a deque not “a stack glued to a queue”?',
        options: [
          'It is exactly that — the left half of the bench runs LIFO, the right half FIFO, and the middle seat is the glue.',
          'Because a deque seals one end at a time — the operator picks which end is live, and the other end is closed for the day.',
          'Because both ends are fully live at once — pushFront, pushBack, popFront and popBack are all first-class verbs, usable in any order on the same rider set.',
          'Because a deque serves by priority rather than by end — the highest-priority rider alights first, whichever end they boarded at.',
          'Because on a ring the two ends are secretly one seat — the wrap arithmetic makes front and rear the same index, so there are no ends to glue.',
        ],
        answer: 2,
        explain:
          'A deque’s contract gives every verb to every end: the same bench accepts a pushFront in one breath and a popBack in the next, no end ever anyone’s exclusive property — option 2. Option 0 is the glued picture this lesson dismantled: it fixes each end into one role, one end only boarding and the other only serving, while the true deque lets either end do either job in any order, all four verbs $O(1)$. Option 1 describes a workload, not a structure — using only one end is a choice a caller may make; the contract never seals anything. Option 3 imports the priority queue, the family’s third cousin: its serve consults a key, while the deque’s verbs consult only position. Option 4 mistakes the wrap for a fusion: the indices may hold equal values at empty and at the honest full, but front and rear remain two independent indices guarding two distinct ends throughout.',
      },
      {
        q: 'The valley waitlist is kept as an unsorted array of riders, each carrying a tier. What does one serve-the-highest cost, and what does chapter 6 promise instead?',
        options: [
          '$O(1)$ — the highest tier always sits at the front by convention; the heap of chapter 6 only saves memory.',
          '$O(n)$ — no order is stored, so every serve must scan the whole waitlist for the top tier; chapter 6’s heap promises $O(\\log n)$ serves.',
          '$O(\\log n)$ — the unsorted array halves like a binary search, since tiers are numbers; the heap is the same price with tidier code.',
          '$O(n^2)$ — each serve must re-sort the entire waitlist before choosing; the heap cuts this to $O(n \\log n)$ per serve.',
          '$O(1)$ — the waitlist keeps a spare pointer to the top rider, updated at each insert; the heap exists only to speed up deletion.',
        ],
        answer: 1,
        explain:
          'An unsorted array stores no order, and serve-the-highest needs the top of the ladder: any unvisited rider might be the one wanted, so the scan must visit every remaining rider — the full scan, $O(n)$, every serve. Chapter 6’s heap stores just enough order to retire the top in $O(\\log n)$ — option 1. Option 0 invents a convention: an *unsorted* array by definition guarantees nothing about where the top rider sits; and the heap’s contribution is speed, not memory. Option 2 borrows binary search’s price, but halving requires knowing the middle’s rank — sortedness — and the waitlist has none; no comparison can guide a jump into an unsorted layout. Option 3 prices a different strategy — re-sorting per serve — which is not what the naive serve does at all: the scan is one $O(n)$ pass, and the heap’s promise is $O(\\log n)$ per serve, not $O(n \\log n)$. Option 4 describes a cache of the maximum — real, but it survives exactly one serve: after the cached rider leaves, the next serve must rescan, and maintaining such a pointer on every insert is precisely the order-keeping the unsorted array refused.',
      },
      {
        q: 'The ring sits at the pinned state — front = 2, rear = 1, count = 7 — in the count dialect. One dequeue runs, then one enqueue(Jatin). What is the after-state?',
        options: [
          'front = 3, rear = 1, count = 6 — the dequeue lands but the enqueue is refused: seven riders already fill the dialect’s capacity.',
          'front = 2, rear = 2, count = 7 — the enqueue takes the seat just freed at seat 2, so rear joins front there.',
          'front = 1, rear = 2, count = 7 — the dequeue rewinds front to the previously served rider, and Jatin lands at seat 2.',
          'front = 3, rear = 2, count = 7 — the dequeue serves seat 2 and advances front to (2 + 1) mod 8 = 3; Jatin boards seat 1 and rear advances to (1 + 1) mod 8 = 2.',
          'front = 3, rear = 2, count = 6 — both verbs land, but the count stays put on an enqueue: only a dequeue changes it.',
        ],
        answer: 3,
        explain:
          'Trace the three moves. The dequeue serves the rider at front — seat 2, Chinmay — and advances front to $(2 + 1) \\bmod 8 = 3$. The enqueue then finds count = 6, well under 8, so Jatin boards at seat rear = 1 and rear advances to $(1 + 1) \\bmod 8 = 2$. The count goes 7 → 6 → 7: front = 3, rear = 2, count = 7 — option 3. Option 0 borrows the sacrifice dialect’s capacity: in the count dialect full means count = 8, and seven riders leave one legal seat — the enqueue is not refused. Option 1 sends the enqueue to the wrong seat: enqueues land at rear, seat 1, the empty one — never at the freshly freed seat 2, which rejoins the pool only when rear wraps around to it. Option 2 reverses the dequeue: front advances forward around the circle, $(2 + 1) \\bmod 8 = 3$, never backward — indices rewind only in a deque’s pushFront and popBack. Option 4 gets both indices right and then breaks the census law: the count is maintained on every verb — down on dequeue, up on enqueue — so it ends at 7, not 6.',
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
            q: 'The walk, censused. At the tea stall: enqueue(Anaya), enqueue(Bhaskar), enqueue(Chinmay), enqueue(Divya), then one dequeue. Name the rider served, the rider the front query now reads, and the length; then say who the next dequeue serves, and why the FIFO law guarantees it.',
            solution: [
              'Take the walk in arrival order: Anaya boards first, then Bhaskar behind her, then Chinmay, then Divya — four enqueues, and the line is the arrival order itself: Anaya → Bhaskar → Chinmay → Divya.',
              'So, the dequeue serves the front: Anaya arrived first, has waited longest, and leaves first — the FIFO law in a single move.',
              'Now, read the state: the front query returns Bhaskar without removing him, and the length query returns 3 — Bhaskar, Chinmay and Divya remain, in arrival order.',
              'Check the next service: the second dequeue serves Bhaskar — the front always names the longest-waiting rider, and nobody behind him can be served first.',
              'Hence the census: Anaya served; front reads Bhaskar; length 3; next served Bhaskar — and the line’s whole future is already fixed: Chinmay, then Divya, the arrival order played back to the end.',
            ],
            answer:
              'Anaya is served; the front reads Bhaskar; the length is 3 — and the next dequeue serves Bhaskar, then Chinmay, then Divya: arrival order is service order.',
          },
          {
            q: 'The wrap drill. The ring’s rear index stands at seat 7 — the rider for seat 7 has just boarded. Where does the next enqueue land, and what arithmetic sent it there? Then the same question for the front: front = 2 and a dequeue runs — where does front stand after?',
            solution: [
              'Take the ring’s one law: every index advance is one step forward, then the mod folds it back — rear ← (rear + 1) mod 8 and front ← (front + 1) mod 8, always.',
              'So, the next enqueue: rear = 7 gives (7 + 1) mod 8 = 0 — the rider lands in seat 0, the bench’s first seat: the seat after the last seat is the first seat.',
              'Now, the front’s mirror: front = 2 gives (2 + 1) mod 8 = 3 — after the dequeue, front stands at seat 3, and the rider there is the next served.',
              'Check the joint: nothing in the wrap depends on who sits where — the arithmetic moves indices, never riders, and it would send rear to seat 0 even if seat 0 were still occupied; the fullness dialects, not the wrap, decide whether a rider may board.',
              'Hence the two answers: the next enqueue lands at seat 0 by (7 + 1) mod 8 = 0; after a dequeue from front = 2, the front index stands at seat 3 by (2 + 1) mod 8 = 3.',
            ],
            answer:
              'The next enqueue lands at seat 0 — (7 + 1) mod 8 = 0; after the dequeue, front = (2 + 1) mod 8 = 3.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A fresh ring trace (exam-style). The ring sits at the pinned state — front = 2, rear = 1, count = 7, in the count dialect — with Chinmay at seat 2, Divya at 3, Elango at 4, Farida at 5, Gauri at 6, Harish at 7 and Isha at seat 0. Run: dequeue, dequeue, enqueue(Jatin), enqueue(Kiran). Give front, rear and count after each operation, the seat each named rider takes, and the sacrifice dialect’s verdict on the final state.',
            solution: [
              'Take the starting posture: front = 2, rear = 1, count = 7 — the seated run covers seats 2, 3, 4, 5, 6, 7 and 0, and seat 1 is the one free seat.',
              'So, the first dequeue serves Chinmay at seat 2: front ← (2 + 1) mod 8 = 3 and count falls to 6 — Divya is now the front, at seat 3.',
              'Now, the second dequeue serves Divya: front ← (3 + 1) mod 8 = 4, count 5 — the seated run is seats 4, 5, 6, 7, 0: Elango, Farida, Gauri, Harish, Isha.',
              'Check the enqueues: Jatin boards at rear = 1 — rear ← (1 + 1) mod 8 = 2, count 6 — and Kiran boards at seat 2 — rear ← (2 + 1) mod 8 = 3, count 7.',
              'Hence the final state: front = 4, rear = 3, count = 7, seat 3 free — Elango (4), Farida (5), Gauri (6), Harish (7), Isha (0), Jatin (1), Kiran (2) — and the sacrifice dialect declares it full once more: (3 + 1) mod 8 = 4 = front, the same posture with a different empty seat.',
            ],
            answer:
              'After the four operations: front = 4, rear = 3, count = 7, seat 3 free — Jatin at seat 1, Kiran at seat 2 — and the sacrifice test (3 + 1) mod 8 = 4 = front fires FULL again.',
          },
          {
            q: 'The dialect duel. The ring sits at the pinned state — front = 2, rear = 1, count = 7 — and the rider Jatin steps up to board. Give the one-slot-sacrifice dialect’s verdict with its full arithmetic, and the count dialect’s after-state with its own; then explain why the count dialect’s final posture would be unreadable without the count.',
            solution: [
              'Take the arrival once: Jatin waits to board, and the ring’s state is front = 2, rear = 1, count = 7 — seven riders seated, seat 1 empty.',
              'So, the sacrifice dialect runs its test: full when (rear + 1) mod 8 = front — here (1 + 1) mod 8 = 2, and front = 2 — the test fires, the verdict is FULL, and Jatin is refused with seat 1 standing empty: the sacrificed seat is the price of unambiguous emptiness.',
              'Now, the count dialect runs its own test: full only when count = 8, and count = 7 — room remains — so Jatin boards: bench[1] ← Jatin, rear ← (1 + 1) mod 8 = 2, count ← 8.',
              'Check the posture: front = 2, rear = 2, count = 8 — all eight seats served, the ring’s honest full — and front = rear, the very signature of the empty ring.',
              'Hence the unreadability: with the indices alone, front = rear = 2 could mean zero riders or eight; only the carried count says 8 — the count dialect reaches the sacrifice dialect’s forbidden state precisely because it paid a number to tell the two faces apart.',
            ],
            answer:
              'Sacrifice: FULL by (1 + 1) mod 8 = 2 = front — Jatin refused, seat 1 empty. Count: Jatin boards seat 1 — front = 2, rear = 2, count = 8, the honest full — a posture the indices alone cannot tell from empty.',
            figures: [
              {
                caption:
                  'The dialect duel for this solution: the same arrival run through both fullness tests step by step — the sacrifice test fires at (1 + 1) mod 8 = 2 = front and refuses the rider; the count test passes at count = 7, boards Jatin at seat 1, and lands on front = rear = 2 with count = 8, the posture only the count can read.',
                svg: ds42IndexTraceSvg(),
              },
            ],
          },
          {
            q: 'The waitlist priced. The waitlist holds, in arrival order: Anaya (tier 3), Bhaskar (tier 3), Chinmay (tier 2 — the elderly), Divya (tier 1 — the VIP quota). Serve the waitlist dry from the unsorted array. Give each serve’s scan length, the rider served, the visit total, and the general cost of one serve and of draining n riders.',
            solution: [
              'Take the unsorted array’s one guarantee: arrival order and nothing else — no tier order is stored anywhere, so every serve must hunt the top of the ladder by scanning.',
              'So, serve 1: the scan visits all 4 riders to find tier 1 — Divya is served first, whenever she arrived: the VIP quota boards before the FIFO line.',
              'Now, serve 2: 3 riders remain — the scan visits 3 and finds tier 2, Chinmay: the elderly board next, still ahead of the line.',
              'Check serves 3 and 4: 2 visits find Anaya — arrival order breaks the tier-3 tie, since she joined before Bhaskar — and the last rider, Bhaskar, sits alone: 1 visit.',
              'Hence the total: 4 + 3 + 2 + 1 = 10 visits to drain 4 riders — one serve costs the full scan, $O(n)$, and draining all $n$ riders costs $1 + 2 + \\cdots + n$ visits, quadratic across the drain; chapter 6’s heap will serve each rider in $O(\\log n)$ instead.',
            ],
            answer:
              'Scans 4, 3, 2, 1 — Divya, Chinmay, Anaya, Bhaskar — 10 visits in all; one serve costs $O(n)$, the whole drain is quadratic, and the heap’s promise is $O(\\log n)$ per serve.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The counter-witness and the census. Price the dequeue three ways at the full bench of eight riders: the naive linear array with front pinned at index 0, the ring, and the linked queue with its tail pointer. Name the counter-witness’s general law, and say what the wrap cured in the drifting layout.',
            solution: [
              'Take the naive linear dequeue: the rider at index 0 is served, and the block behind must close ranks — on the full bench of 8 riders, 7 riders are re-seated one seat forward, and in general $n - 1$ shift on every single dequeue: $O(n)$, the shifting-dequeue counter-witness, chapter 2’s ripple reborn inside a queue.',
              'So, the ring’s dequeue: the rider at front is served and only the index moves — front ← (front + 1) mod 8 — no rider re-seats, whether 3 riders or 8 sit on the bench: $O(1)$, the wrap’s whole gift.',
              'Now, the drifting layout’s death: refuse the shifting and let front advance, and the array’s head empties while rear climbs — at rear = 7, with seats behind it half-empty, the next enqueue has no legal seat in a plain array; the wrap (7 + 1) mod 8 = 0 cures exactly this, sending rear around to reuse the vacated seats.',
              'Check the linked queue: the tail pointer holds the rear without a walk — enqueue is two pointer writes, $O(1)$; dequeue is one re-direction at the head, $O(1)$ — the same census as the ring, paid for in a pointer field per rider instead of a fixed capacity.',
              'Hence the census: naive shifting — $O(n)$ per dequeue, 7 re-seatings at the full bench; ring — $O(1)$ per verb, one read or write plus one index advance; linked — $O(1)$ per verb, a tail pointer buying the enqueue’s freedom from the $O(n)$ walk.',
            ],
            answer:
              'Naive: 7 shifts, $O(n)$ — the counter-witness, $n - 1$ in general. Ring: one read plus one wrap advance, $O(1)$. Linked: one re-direction at the head and two writes at the tail, $O(1)$ — and the wrap is what cures the drift by reusing the vacated head.',
          },
          {
            q: 'The machine’s lines. Name the census points where this lesson’s structures run the machine — the printer spool, the operating system’s ready queue, and chapter 8’s graph walk — and for each say which discipline it is and why that discipline is the right one; close by naming the structure lesson 4.1 built that the machine runs against all of them, and the chapter that owns the improvement promised for the waitlist.',
            solution: [
              'Take the printer spool: pure FIFO — jobs queue in submission order and the printer drains the front; first submitted is first printed, no job jumps, because no job has a reason to.',
              'So, the ready queue: the runnable processes wait for a core and the scheduler dispatches the front — FIFO within each class, but the classes are priorities, so the real scheduler is a priority queue wearing a queue’s clothes: the interactive tier before the batch tier, whenever its processes arrived.',
              'Now, chapter 8’s walk: breadth-first search rides a queue — every newly discovered vertex enqueues at the rear, the front vertex is the next visited, and serving the frontier in arrival order is what explores the graph in levels: the level order is the queue’s own order made visible.',
              'Check the disciplines: the spool wants bounded worst-case waits — FIFO’s guarantee; the scheduler wants importance to outrank arrival — the priority ladder; the graph walk wants discovery order preserved — the plain queue again: one structure per question, none of them interchangeable.',
              'Hence the standing opposite: the call stack of lesson 4.1 — the guard’s clipboard — pops in reverse order, LIFO for nesting, against these lines’ FIFO for fairness; and the waitlist’s promised improvement, the $O(\\log n)$ heap, is chapter 6’s to deliver, with chapter 5’s trees building the geometry beneath it.',
            ],
            answer:
              'The spool — FIFO for fairness; the ready queue — a priority ladder layered over FIFO classes; chapter 8’s BFS frontier — a plain queue whose order is the level order; against all three stands 4.1’s LIFO call stack, and the heap belongs to chapter 6.',
            figures: [
              {
                caption:
                  'The ready-queue panel for this solution: jobs arrive in order and enqueue at the rear, the CPU dispatches the front, the service ledger replays the arrival order end to end — with the printer spool, chapter 8’s BFS frontier and the call stack’s LIFO census named at the foot.',
                svg: ds42ReadyQueueSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
