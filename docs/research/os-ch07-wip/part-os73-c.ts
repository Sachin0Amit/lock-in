import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builder — seat 7.3 part c (used in this file)                   */
/* ------------------------------------------------------------------ */

function os73LatencyChasmSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const decades = [
    ['1 ns', 40],
    ['10 ns', 67.3],
    ['100 ns', 94.5],
    ['1 µs', 121.8],
    ['10 µs', 149.1],
    ['100 µs', 176.4],
    ['1 ms', 203.6],
    ['10 ms', 230.9],
    ['100 ms', 258.2],
    ['1 s', 285.5],
    ['10 s', 312.7],
    ['100 s', 340],
  ]
  const ruler =
    `<line x1="120" y1="40" x2="120" y2="340" stroke="#0f766e" stroke-width="1.5"/>` +
    decades
      .map(
        (d) =>
          `<line x1="114" y1="${d[1]}" x2="126" y2="${d[1]}" stroke="#0f766e" stroke-width="1.2"/>` +
          `<text x="108" y="${Number(d[1]) + 3}" text-anchor="end" fill="#0f766e" font-size="9.5">${d[0]}</text>`
      )
      .join('')
  const tiers = [
    { y: 64.6, name: 'L2 cache — 8 ns', note: 'the CPU’s own pocket' },
    { y: 88.5, name: 'main memory — 60 ns', note: 'the page cache lives here' },
    { y: 236.0, name: 'HDD access — 15 ms', note: 'seek + rotation: 15,000,000 ns' },
    { y: 334.2, name: 'tape access — 60 s', note: 'the cold archive' },
  ]
  const tierArt = tiers
    .map(
      (t) =>
        `<line x1="120" y1="${t.y}" x2="148" y2="${t.y}" stroke="#16a34a" stroke-width="2"/>` +
        `<text x="156" y="${t.y - 1}" fill="#166534" font-size="12" font-weight="700">${t.name}</text>` +
        `<text x="156" y="${t.y + 13}" fill="#65a30d" font-size="10">${t.note}</text>`
    )
    .join('')
  const bracket = (y1: number, y2: number) =>
    `<line x1="470" y1="${y1}" x2="470" y2="${y2}" stroke="#ea580c" stroke-width="1.5"/>` +
    head(470, y1 - 2, 0, -1, '#ea580c') +
    head(470, y2 + 2, 0, 1, '#ea580c')
  return `<svg viewBox="0 0 680 384" role="img" aria-label="A logarithmic ladder of access latency: L2 cache at 8 nanoseconds, main memory at 60 nanoseconds, hard-disk access at 15 milliseconds, and tape at 60 seconds. The memory-to-disk step alone is a factor of 250,000 — at human scale, if one memory access took a second, one disk access would take about 2.9 days; disk to tape is another factor of 4,000." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the latency chasm — a logarithmic ladder of one machine’s speeds</text>
${ruler}
${tierArt}
${bracket(72, 84)}
<text x="480" y="81" fill="#ea580c" font-size="11" font-weight="700">×7.5</text>
${bracket(96, 228)}
<text x="480" y="150" fill="#ea580c" font-size="13" font-weight="700">×250,000</text>
<text x="480" y="166" fill="#65a30d" font-size="10">memory to disk</text>
<text x="480" y="182" fill="#65a30d" font-size="9.5">human scale: if memory took 1 s,</text>
<text x="480" y="196" fill="#65a30d" font-size="9.5">one disk access takes about 2.9 days</text>
${bracket(244, 326)}
<text x="480" y="278" fill="#ea580c" font-size="13" font-weight="700">×4,000</text>
<text x="480" y="294" fill="#65a30d" font-size="10">disk to tape</text>
<text x="340" y="370" text-anchor="middle" fill="#0d9488" font-size="11">the page cache exists because the chasm does — a cache hit never crosses it</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — last third: the performance ledger, the close, quiz, exercises */
/* ------------------------------------------------------------------ */

export const blocks73c: Block[] = [
  {
    kind: 'heading',
    text: 'The performance ledger: pricing the chasm',
  },
  {
    kind: 'para',
    text: 'Every trick in this lesson has been a response to one measurement, so here is the measurement. Take a representative ledger of one machine’s floors: the L2 cache answers in about 8 nanoseconds; main memory in about 60; a hard-disk access in about 15 milliseconds; a tape robot in about 60 seconds. On a linear ruler these are not four points on one line — they are four different worlds, so the honest picture is logarithmic, each rung a factor of ten. The step from memory to disk is a factor of 250,000, and it deserves a human scale: if one memory access took one second, one disk access would take 250,000 seconds — about 2.9 days. The step from disk to tape is another factor of 4,000, which at the same scale is decades. This is the latency chasm, and it is the reason the page cache exists: a cache hit answers from the 60-nanosecond floor and never crosses at all.',
  },
  {
    kind: 'para',
    text: 'The chasm also prices the ladder itself. A blocking write is not one action — it is a chain of costly events: the system call and its trap; the copy from the application’s buffer into the page cache; the context switch that moves the writer from the run queue onto the device’s wait queue; the driver’s work; the DMA transfer with its stolen cycles; the interrupt and its handler; the signal back up through the kernel; the move from the wait queue to the ready queue; the dispatch back onto a CPU. Each copy and each switch is processor time that moves no data; each interrupt is a state save, a handler and a state restore. A single 4-KB write is cheap; a thousand small writes per second make the overhead itself the workload. The efficiency principles write themselves, and they read like a summary of the whole subsystem:',
  },
  {
    kind: 'list',
    items: [
      'reduce the number of context switches and state changes per transfer;',
      'reduce the number of times data is copied between buffers on its way through;',
      'reduce the interrupt rate — larger transfers, smarter controllers, batching;',
      'increase concurrency — let DMA controllers and channels do the copying while the CPU computes;',
      'move stable functionality down into hardware, where it runs in parallel with the processor;',
      'balance the CPU, the memory, the buses and the devices — an overload anywhere idles everything else.',
    ],
  },
  {
    kind: 'para',
    text: 'Notice how this lesson’s structures implement those principles one by one. The page cache removes trips — a hit never crosses. Write-back batches trips — many dirty pages, one flight. Read-ahead loads trips — one crossing carries many future pages. The scheduler shortens trips — the arm sweeps once through a neighbourhood instead of once per request. DMA removes the CPU from trips — the block crosses without it. And the last honesty: caching has limits. Stream a movie file larger than the cache, and the I/O settles at raw drive speed no matter what the kernel does; the cache is a bet on reuse and locality, and a long cold stream is the bet losing. Even the small-transfer intuition inverts at scale: writes are more nearly asynchronous than reads, so small writes feel faster than small reads — but for large transfers an HDD reads faster than it writes, and the ledger turns upside down again.',
  },
  {
    kind: 'heading',
    text: 'The close: the window write-back opens',
  },
  {
    kind: 'para',
    text: 'Here is the write path in one breath: the call descends the ladder; the page cache intercepts it; the page turns dirty; write() returns on the kernel’s promise; the queue below orders the arm’s day; the flusher redeems the promise in batches; DMA carries the blocks; the interrupt closes the loop. Two honest numbers to keep. First, SSTF 112 < SCAN 131 < FCFS 324 on our six-request queue — order alone nearly cut the arm’s travel by two-thirds. Second, a factor of 250,000 between memory and disk — which is why every level of the machine conspires to avoid the crossing, and why the few unavoidable crossings are scheduled, batched and offloaded with such care.',
  },
  {
    kind: 'para',
    text: 'And one honest window remains open. Write-back’s speed is a loan against the platter, and a crash before the flush forfeits the loan mid-repayment: dirty pages die in memory, the file’s data and its metadata can disagree, and the disk is left telling a story nobody authorised. That window is not a flaw to be patched quietly — it is the defining problem of storage reliability, and the next lesson walks straight at it. Lesson 7.4 builds the journal: the write-ahead log, the commit record, the idempotent replay — the machinery that lets the kernel be lazy and honest at the same time.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A blocking write of one 4-KB block has reached the device driver, which programs the controller and returns. Which statement honestly describes how the block crosses and how the kernel learns the transfer is done?',
        options: [
          'The CPU executes a tight polling loop, feeding the controller one byte at a time through the data-out register until the whole block has moved.',
          'The DMA controller moves the block, and the kernel learns of completion by polling the busy bit once every millisecond.',
          'The CPU is interrupted once for every byte transferred, so 4,096 interrupts signal the block’s arrival.',
          'The DMA controller moves the whole block across the bus without the CPU — stealing bus cycles as it goes — and raises exactly one interrupt when the transfer completes.',
          'The application itself copies the block from its own buffer into the controller’s registers and then signals the kernel directly.',
        ],
        answer: 3,
        explain:
          'Option 3 is the DMA honesty: once the driver has written the command block (source, destination, count), the DMA controller runs the memory bus itself and moves the block without the CPU — cycle stealing slows the processor only slightly — and a single interrupt announces the end of the whole transfer. Option 0 describes programmed I/O, the byte-at-a-time courier duty DMA was invented to eliminate; it is the wasteful path, not the honest one. Option 1 keeps the polling burden the interrupt exists to remove — polling the busy bit every millisecond burns exactly the cycles the offload saved. Option 2 multiplies the overhead a thousand-fold: one interrupt per byte is the opposite of the design; the whole point is one wake-up call per block. Option 4 violates the ladder: I/O instructions are privileged, the controller’s registers are kernel-guarded, and an application can never program a controller — that is what the system-call layer exists to prevent.',
      },
      {
        q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. FCFS services them strictly in arrival order. What is the total head movement?',
        options: [
          '324 cylinders — the six legs are 28, 66, 69, 81, 56 and 24.',
          '174 cylinders — the wrap-inclusive count on this queue.',
          '131 cylinders — 50 up to the highest request, then 81 down.',
          '112 cylinders — the closest-first greed’s total.',
          '300 cylinders — the six legs summed with the final 24-cylinder leg dropped.',
        ],
        answer: 0,
        explain:
          'Option 0 walks the arrival order honestly: 40 to 12 is 28, 12 to 78 is 66, 78 to 9 is 69, 9 to 90 is 81, 90 to 34 is 56, and 34 to 58 is 24; the sum is 28 + 66 + 69 + 81 + 56 + 24 = 324. Option 1, 174, is a different policy’s number — it is C-SCAN’s travel when the empty return sweep is charged (50 up + 90 wrap + 34 up), so it answers a question that was not asked. Option 2 quotes SCAN’s elevator total (50 up to 90, then 81 down to 9), which serves in sweeps, not arrival order. Option 3 quotes SSTF’s greedy total (34, 12, 9, 58, 78, 90), which reorders at every step. Option 5 is the classic dropped-leg slip: 28 + 66 + 69 + 81 + 56 is 300, and forgetting the final 34-to-58 hop loses the last 24 cylinders.',
      },
      {
        q: 'An application calls write() on a file, and the call returns success immediately. Under a pure write-back policy, where is the data at that instant, and what has not yet happened?',
        options: [
          'It is safely on the platter — write-back means the disk confirms the write before the call returns.',
          'It is only in the controller’s track cache; main memory never sees it.',
          'It is still solely in the application’s buffer; the kernel copied nothing.',
          'It is nowhere — write-back discards the data and re-requests it from the application at flush time.',
          'It is in the page cache, marked dirty — the disk has not been touched, and a later flush (or a crash) decides what the platter sees.',
        ],
        answer: 4,
        explain:
          'Option 4 is the write path census: a write lands in the page cache first — the page is updated and marked dirty, changed-in-memory and owed to the disk — and write-back returns the instant that marking is done; the durable copy arrives only when the flusher later redeems the batch (or never, if a crash intervenes first). Option 0 describes write-through, the other pole of the trade — the very difference between the policies is whether the platter must confirm before the call returns. Option 1 places the data one floor too low: the controller’s cache sees the block only when the flush fires; at return time nothing has crossed the bus. Option 2 forgets the copy: the kernel did take the bytes into the page cache — the dirty page is that copy, which is precisely why the call may honestly report success. Option 3 invents a discard that never happens: nothing is thrown away, the dirty page holds the data until the flush — the risk is a crash inside the window, not a policy of losing writes by design.',
      },
      {
        q: 'On our queue (head at 40), the SCAN walk totals 131 cylinders: up through 58 and 78 to 90, then down through 34, 12, 9. The arm reversed at cylinder 90, the highest pending request. What does that reveal?',
        options: [
          'The walk is actually C-SCAN — 90 must be the disk’s outer edge, and the arm wrapped around to 0.',
          'On this queue SCAN coincides with LOOK: the turn happens at the last request (90), not the disk edge — so 131 is LOOK’s total too, and a pure edge-riding SCAN would pay more.',
          'SCAN services requests in one direction only; the downward pass proves the direction flipped, so this cannot be SCAN.',
          'SCAN starves the request at 90 — sitting at the turn point, it is served last of all.',
          'SCAN’s total counts the wrap-around return from 90 to 0 as uncharged travel.',
        ],
        answer: 1,
        explain:
          'Option 1 is the LOOK refinement: LOOK turns at the last request in the direction of travel instead of riding to the disk edge, and since nothing waits above 90, the two policies turn in the same place — both total 50 up plus 81 down, 131; had the edge lain beyond 90 (or a request waited at 95), pure SCAN would pay cylinders that LOOK refuses. Option 0 mislabels the walk: C-SCAN never reverses to service — it wraps and serves one way only — while this walk serves both up and down; nothing in the queue says 90 is the edge, only that it is the highest request. Option 2 forgets what the elevator is: SCAN is one direction, then the other — the flip is the algorithm, not evidence against it. Option 3 is doubly wrong: 90 is served at the top of the sweep, the third service, not last — and the starvation reputation belongs to SSTF’s greed, not to the sweep’s guarantee. Option 4 attaches C-SCAN’s convention to the wrong policy: SCAN charges both of its sweeps (that is exactly the 50 + 81 = 131); it is C-SCAN whose empty return goes uncharged.',
      },
      {
        q: 'Two honest admissions close the scheduling census. Which pair is the correct one?',
        options: [
          'SCAN is the policy that starves far requests; SSDs require SCAN because flash has no request queue.',
          'FCFS starves far requests by always serving middle cylinders first; SSDs use SSTF to avoid seeks.',
          'SSTF can starve far requests when a stream of near ones keeps arriving; on an SSD the whole discipline degenerates — there is no seek arm, and simple FCFS with merging is the common choice.',
          'C-SCAN starves far requests by construction; SSDs need C-SCAN’s one-way sweep to level wear.',
          'No scheduling policy starves requests on an HDD; SSDs cannot schedule I/O at all.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census, both halves. SSTF’s closest-first greed serves whatever is nearest, so a sustained stream of middle-band arrivals keeps beating a far request whose wait then has no bound — our own 90, arrived fourth and served sixth, is the small-scale witness. And on an SSD the seek arm does not exist: every logical block is equally far, the seek-minimising game has no board, and NVM devices commonly fall back to simple FCFS with adjacent-request merging (Linux’s NOOP is the named example). Option 0 inverts the design: SCAN is the anti-starvation elevator — its sweep guarantees the arm passes your way — and SSDs require nothing of the sort. Option 1 picks the one policy with no starvation at all: FCFS serves strictly in order; its fault is a thrashing arm (324 cylinders on our queue), not hunger. Option 3 blames the policy built precisely for the uniform wait — C-SCAN’s one-way service with the wrap exists to equalise the queue — and its SSD claim confuses queue order with wear levelling, which is the flash controller’s internal business, not the scheduler’s. Option 4 is wrong in both clauses: SSTF starves on HDDs, and SSDs certainly schedule — just degenerately, which is a different honesty.',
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
            q: 'Name, in order, the six levels a write passes through from the application’s call to the platter, and state where the DMA bypass and the completion interrupt sit relative to that ladder.',
            solution: [
              'Take the census from the top: the application issues the write; the system-call layer checks the parameters and traps into kernel mode.',
              'So, next comes the page cache — the intercept, where reads hit and writes land as dirty pages.',
              'Now, below it, the block and device drivers hold the per-device queue and speak each controller’s dialect.',
              'Now, the device controller — the registers the driver programs — and finally the device itself: the platter and the arm.',
              'Check the two side-paths: the DMA bypass runs between memory and the controller, crossing the ladder without the CPU; the completion interrupt climbs from the controller, through the interrupt vector, to the handler that wakes the waiter.',
              'Hence the ladder: application → system call → page cache → block and device drivers → controller → device, with DMA underneath and the interrupt coming back up.',
            ],
            answer:
              'application → system call → page cache → block / device drivers → controller → device; DMA bypasses the CPU between memory and controller, and one interrupt climbs back on completion.',
          },
          {
            q: 'An editor saves a 4-KB block to a file. Narrate the block’s journey under write-through and under write-back, and name the window that write-back opens.',
            solution: [
              'Take the write under write-through: the call descends, the page cache passes the data through, and the platter confirms before write() returns — every write pays the chasm in full.',
              'So, under write-back the same write stops at the cache: the page is marked dirty and the call returns at once, in microseconds.',
              'Now, the flusher later gathers the dirty page with its neighbours, sorts them so the arm sweeps once, and DMA carries them down — the controller moves each block without the CPU, then interrupts once.',
              'Check the risk honestly: between the return and the flush, the only copy of the new bytes lives in memory — that gap is the crash window.',
              'Hence the trade: write-through buys durability at chasm prices; write-back buys speed with a window — and Lesson 7.4’s journal is what closes the window without giving the speed back.',
            ],
            answer:
              'Write-through: cache passed through, platter confirms before return. Write-back: dirty page, immediate return, lazy batched flush later — the gap between return and flush is the crash window.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A second disk queue, walked cold: the head rests at cylinder 26 when requests arrive in the order 88, 4, 52, 30, 70, 14. Compute the FCFS total, then walk SSTF greedily and compute its total.',
            solution: [
              'Take the fresh queue: head at 26; requests in arrival order 88, 4, 52, 30, 70, 14.',
              'So, FCFS walks the arrival order: 26 to 88 is 62, 88 to 4 is 84, 4 to 52 is 48, 52 to 30 is 22, 30 to 70 is 40, and 70 to 14 is 56.',
              'Now, sum the legs: 62 + 84 + 48 + 22 + 40 + 56 = 312 cylinders — the fair, thrashy total.',
              'Now, SSTF re-decides after every service: from 26 the nearest is 30 (4 away); from 30 it is 14 (16); from 14, 4 (10); from 4, 52 (48); from 52, 70 (18); from 70, 88 (18).',
              'Check the sum: 4 + 16 + 10 + 48 + 18 + 18 = 114 cylinders, with service order 30, 14, 4, 52, 70, 88.',
              'Hence the spread on the fresh queue: SSTF 114 < FCFS 312 — greed cut the travel by nearly two-thirds, exactly the pattern the pinned queue printed (112 against 324).',
            ],
            answer: 'FCFS walks 312 cylinders; SSTF walks 114 cylinders (order 30, 14, 4, 52, 70, 88).',
          },
          {
            q: 'Show that the pinned SCAN total of 131 is also LOOK’s total on our queue, and explain exactly what a pure edge-riding SCAN would add that LOOK refuses to pay.',
            solution: [
              'Take the pinned walk: up from 40 through 58 and 78 to 90 — 50 cylinders — then down through 34, 12, 9 — 81 more; total 131.',
              'So, ask where the turn happened: at 90, the highest pending request, because nothing waits above it.',
              'Now, LOOK’s rule: turn at the last request in the direction of travel, never ride onward to the disk edge — so on this queue LOOK turns exactly where SCAN did.',
              'Check the totals agree: 50 up + 81 down = 131 for both walks, one service order (58, 78, 90, 34, 12, 9).',
              'Hence the refinement’s value shows only when the edge lies farther out: pure SCAN would ride past 90 to the outer edge — buying cylinders no request asked to reach — while LOOK never pays for a requestless stretch; the pinned 131 is simultaneously SCAN’s and LOOK’s number because this queue happens to end at the turn.',
            ],
            answer:
              'Both SCAN and LOOK turn at 90 here, so both total 50 + 81 = 131; LOOK’s saving is the ride from 90 to the edge, which this queue never charges.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'On the pinned queue, SSTF serves request 90 sixth and last although it arrived fourth. Track 90’s distance through each greedy pick, and explain the starvation honesty — including what changes on an SSD.',
            solution: [
              'Take the pinned SSTF order: 34, 12, 9, 58, 78, 90 — and 90’s arrival position: fourth of six, in the arrival order 12, 78, 9, 90, 34, 58.',
              'So, track the distance: 90 lies 50 away at the start; 56 after serving 34; 78 after 12; 81 after 9; 32 after 58; 12 after 78; then served.',
              'Now, the honest reading: for five consecutive decisions there was always something nearer than 90 — the greed never once chose it while the middle fed the queue, and its distance grew to 81 before the queue drained.',
              'Check the mechanism, not just this queue: any sustained stream of middle-band arrivals beats the far request the same way, and its wait then has no bound — SSTF can starve far requests.',
              'Hence the cure the census names: SCAN and C-SCAN exist because their sweeps guarantee the arm comes by; and on an SSD the whole geometry vanishes — no seek arm, every block equally far — so the scheduler degenerates to something near FCFS with merging, and the starvation question dissolves with the mechanics that posed it.',
            ],
            answer:
              "90’s distance runs 50 → 56 → 78 → 81 → 32 → 12 → served: greed starves far requests under a sustained middle stream; on an SSD no seek arm means no starvation geometry and a degenerate, FCFS-like scheduler.",
          },
          {
            q: 'Price the chasm with the representative ledger: L2 cache 8 ns, main memory 60 ns, HDD access 15 ms, tape 60 s. Compute the memory-to-disk and disk-to-tape ratios, give the human-scale reading, and explain why the page cache exists at all.',
            solution: [
              'Take the ledger: cache 8 ns, memory 60 ns, disk 15 ms, tape 60 s.',
              'So, put the disk in nanoseconds: 15 ms = 15,000,000 ns.',
              'Now, the memory-to-disk ratio: 15,000,000 / 60 = 250,000 — the disk is a quarter-million times slower than memory (and the cache-to-memory step is already a factor of 7.5).',
              'Now, the human scale: if one memory access took one second, one disk access would take 250,000 seconds — about 2.9 days.',
              'Check the next rung: 60 s / 15 ms = 4,000 — tape is another four thousand times slower than the disk.',
              'Hence the design conclusions this lesson has been drawing all along: the page cache answers from the 60-nanosecond floor what it can, so a hit never crosses the chasm; write-back and read-ahead cross as rarely and as fully loaded as possible; and the queue scheduler makes each unavoidable crossing serve the most requests per arm-sweep.',
            ],
            answer:
              'Memory to disk is a factor of 250,000 (human scale: 1 s → about 2.9 days); disk to tape another 4,000; the page cache exists so that most requests never pay the crossing.',
            figures: [
              {
                caption:
                  'The latency chasm on a logarithmic ruler: cache 8 ns, memory 60 ns, disk 15 ms, tape 60 s — the memory-to-disk step is ×250,000, disk-to-tape ×4,000.',
                svg: os73LatencyChasmSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
