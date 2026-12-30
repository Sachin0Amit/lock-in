import type { Block, Lesson } from '../../src/data/library/types'
export const blocks32a: Block[] = [
  {
    kind: 'heading',
    text: 'One Workload, Every Algorithm: The Plan of This Seat',
  },
  {
    kind: 'para',
    text: 'Picture one swing and a line of kids. Someone must choose who swings next. A computer plays this game all day long — with programs instead of kids. Chapter 2 drew the process state diagram and, in passing, named the **ready queue** — the waiting line — and the scheduler pair. This chapter owns them. The diagram\u2019s ready → running edge — the one we now call **dispatch** — is exactly the edge this lesson disciplines. The queue in front of that edge is where every algorithm in this census does its work. Seat 3.1 built the judge\u2019s panel: CPU utilization and throughput to maximize; turnaround, waiting and response time to minimize. And one quiet honesty: a scheduler moves only the ready-queue waiting time — never the execution, never the I/O. With the panel seated, the contestants can enter: first-come, first-served; shortest job first; priority scheduling; round robin. Can you guess which rule will treat the short jobs best?',
  },
  {
    kind: 'para',
    text: 'The method of this seat is deliberately narrow, and the narrowness is the whole point. We take ONE workload of our own construction — three processes, one CPU burst each, every number pinned to the millisecond. Then we price that single workload on every algorithm in the census. No algorithm gets to bring its favorite roster. A vendor\u2019s demo workload is chosen to flatter the vendor\u2019s discipline. A census needs a neutral stage. Our shared instrument is the Gantt chart — a bar chart of the schedule, one bar per running interval. Think of a chart that shows exactly who held the swing, and for how long. Every algorithm\u2019s answer to the same question is drawn in the same ink, on the same axis, with the same arithmetic applied to the result.',
  },
  {
    kind: 'para',
    text: 'What will we find? No winner — and we refuse to hide that. One discipline posts the best average waiting time, but it requires information nobody has. Another answers every job almost instantly, but stretches the long job\u2019s finish. A third is beautifully simple, and quietly terrible to short jobs. The close of the lesson assembles a census table — one workload, three honest prices — and hands the verdict to the panel of 3.1. Along the way we walk each schedule bar by bar, like reading a story one picture at a time. Why walk so slowly? Because on the GATE CSE S8 and UGC NET U5 exam lines the walk itself is the question: a roster is given, and the candidate must produce the chart, the waits, and the averages in minutes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The method: price, don\u2019t admire',
    text: 'One workload — A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0 in the order A, B, C — runs under every algorithm in this lesson. The ledger of waits, turnarounds and response times is the price list. When you meet a scheduling claim, ask three things: which workload, which criterion, which quantum? A number without all three is marketing, not engineering. In five-year-old words: one toy, one line of kids, one price list — and a price only counts if you say which toy, which score and which timer made it.',
  },
  {
    kind: 'para',
    text: 'Here is the flagship workload, the only roster this lesson needs. Process A carries a 20 ms CPU burst — the shape of a batch job or a CPU-bound stretch, the few-long-bursts end of 3.1\u2019s exponential burst census. Processes B and C carry 4 ms and 6 ms — interactive-sized bursts, the many-short-bursts end of the same histogram. All three arrive at time 0, in the order A, B, C. Each has a single CPU burst, with no I/O inside our window. That keeps every claim checkable by hand — you could do the sums on your fingers. One CPU, one core, one instant at a time: the classical single-core stage on which this whole algorithm family performs.',
  },
  {
    kind: 'table',
    caption: 'The flagship workload — one roster, every algorithm',
    head: ['Process', 'Burst (ms)', 'Arrival (ms)', 'Shape of the job'],
    rows: [
      ['A', '20', '0', 'one long CPU-bound burst'],
      ['B', '4', '0', 'a short interactive burst'],
      ['C', '6', '0', 'a short interactive burst'],
    ],
  },
  {
    kind: 'para',
    text: 'The instrument is the **Gantt chart**: a horizontal bar per running segment, laid on a shared time axis, with the start and finish of every interval marked. It looks like a piano roll for the CPU — which note played, and when. It is the most examined artifact of this chapter, because every ledger quantity can be read straight off it. Three quantities matter. **Waiting time** is the sum of a process\u2019s gaps in the ready queue — the stretches when it is runnable but not running: the minutes spent standing in line. **Turnaround time** is submission to completion. With one burst and no I/O in our window, that is exactly waiting plus burst. **Response time** is arrival to the FIRST slice — the beginning of service, not the end. Three quantities, three identities, three self-checks. Use them on every walk you ever take.',
  },
  {
    kind: 'list',
    items: [
      '**Waiting time** — the ready-queue gaps, the minutes spent standing in line: the only quantity the scheduler can move (the lever honesty of 3.1).',
      '**Turnaround time** — completion − arrival: waiting + burst, plus the I/O periods when the window has them.',
      '**Response time** — arrival to the first slice: how soon the system first answers you, not how soon it finishes.',
    ],
  },
  {
    kind: 'equation',
    latex: 'T_i = W_i + B_i',
    note: 'Turnaround = waiting + burst in our single-burst window; when the window contains I/O periods, add those too.',
  },
  {
    kind: 'formula',
    name: 'The waiting ledger',
    latex: 'W_i = C_i - a_i - B_i',
    note: 'Completion $C_i$, arrival $a_i$, burst $B_i$: in a single-burst window, waiting = turnaround − burst. Every walk must satisfy this identity before you trust it.',
  },
  {
    kind: 'formula',
    name: 'The average price',
    latex: '\\bar{W} = \\frac{1}{n} \\sum_i W_i',
    note: 'The census reports averages. Give the exact fraction first — $44/3$, $14/3$, $29/3$ — and the decimal after, because exam options are usually built from the fraction.',
  },
  {
    kind: 'para',
    text: 'Before a single algorithm runs, fix the two invariants that make the census fair. First, every discipline will execute exactly the same 30 ms of work. Utilization and throughput are untouched by the choice of algorithm. Only the ORDER of the bars changes. Second, every process\u2019s burst is a fixed quantity — like one cookie that must not grow or shrink. Whichever way the scheduler slices A\u2019s 20 ms, the bars for A must sum back to 20. The figure below is the whole lesson in one picture: the same roster walked by FCFS, by SJF, and by round robin with a 5 ms quantum, with each process\u2019s waiting strips shaded beneath the bars. We have not earned those bars yet. The next sections mint them one by one.',
  },
  {
    kind: 'figure',
    caption:
      'The Gantt ladder: the flagship workload (A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0) walked by FCFS, by SJF, and by round robin with a 5 ms quantum. Shaded strips beneath each walk mark each process\u2019s waiting time — the only quantity the scheduler moves. The average wait prints under each panel: 44/3 ≈ 14.67 ms, 14/3 ≈ 4.67 ms, 29/3 ≈ 9.67 ms. Same jobs — three different prices.',
    svg: os32GanttLadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder bottom line first. The same 30 ms of work. The same three jobs. Three different average waits. FCFS leaves an average of $44/3 \\approx 14.67$ ms of ready-queue time per job. SJF cuts it to $14/3 \\approx 4.67$ ms. Round robin lands between at $29/3 \\approx 9.67$ ms — having bought something the wait column cannot show: a first slice for every job inside the first round. Nothing about the hardware changed between the three rows. So what moved? Only the order. Order alone moved the average wait by a factor of more than three. That is the scheduler\u2019s whole leverage, compressed into one picture.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register: walk, waits, averages',
    text: 'On the GATE CSE S8 and UGC NET U5 lines, this seat\u2019s material is the numerical register: given a roster, draw the Gantt chart, read each wait, divide by n. Two self-check identities catch nearly every arithmetic slip under exam pressure: a process\u2019s bars must sum to its burst, and wait + burst = turnaround. Exact fraction first ($44/3$), decimal after (14.67 ms) — the options are usually built from the fraction.',
  },
  {
    kind: 'heading',
    text: 'First-Come, First-Served: Simple, with a Convoy Problem',
  },
  {
    kind: 'para',
    text: 'First-come, first-served is the queue itself, promoted to scheduling policy. The process that requests the CPU first is allocated the CPU first. Like a line of kids at a water tap: whoever got there first drinks first. The ready queue is a plain FIFO — a PCB links onto the tail at arrival, and the head runs when the CPU frees. The code is as simple to write as it is to audit. FCFS is non-preemptive by construction: once the CPU is allocated, the process keeps it until it releases the CPU, either by terminating or by blocking on I/O. Those are precisely the two no-choice decision points of 3.1\u2019s preempt census. No timer, no mid-burst interrupts, no priorities. On a single core running one long batch stream, that is perfectly defensible.',
  },
  {
    kind: 'para',
    text: 'The mechanics deserve a paragraph of respect, because their cheapness is the algorithm\u2019s real selling point. Enqueue is a pointer store at the tail. Dequeue is a pointer read at the head. Constant time — no search, no tree, no timer hardware. The ready queue of chapter 2, holding PCB records and implemented as the plain FIFO the classical treatment describes, IS the entire data-structure story of FCFS. There is nothing more to buy. When 3.3\u2019s feedback queues arrive with their parameter grids, remember what this simplicity bought: a scheduler you can audit in one sitting.',
  },
  {
    kind: 'algorithm',
    title: 'The Gantt walk — a non-preemptive discipline',
    lines: [
      { code: 'ready ← arrivals joined in arrival order; clock ← 0' },
      {
        code: 'while ready is not empty:',
        note: 'FCFS, SJF and priority differ only in the pick line below',
      },
      {
        code: '    p ← pick(ready)   # FCFS: head · SJF: least burst · priority: most points',
      },
      { code: '    start[p] ← clock' },
      {
        code: '    clock ← clock + burst[p]',
        note: 'non-preemptive: nothing interrupts the bar',
      },
      { code: '    completion[p] ← clock' },
      {
        code: 'wait[p] ← start[p] − arrival[p] · turnaround[p] ← completion[p] − arrival[p]',
      },
    ],
    note: 'One loop serves three disciplines; only the pick changes. The ledger identities fall out of the last two lines.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The FCFS Gantt chart, walked bar by bar',
    steps: [
      'Take the ready queue in arrival order: A (20 ms), then B (4 ms), then C (6 ms); the clock starts at 0.',
      'So A dispatches at 0 and, non-preemptively, owns the CPU until 20 — nobody may stop it: the first bar is A 0-20.',
      'Now B dispatches at 20 and finishes at 24. B waited 20 ms for a 4 ms burst — five times its own size; the bar is B 20-24.',
      'Then C dispatches at 24 and finishes at 30. C waited 24 ms for a 6 ms burst — four times its own size; the bar is C 24-30.',
      'Check the identities: the bars 20 + 4 + 6 sum to 30 ms of work, and each wait plus its burst equals its turnaround — 20, 24, 30.',
      'Hence the averages: waiting $(0 + 20 + 24)/3 = 44/3 \\approx 14.67$ ms, turnaround $(20 + 24 + 30)/3 = 74/3 \\approx 24.67$ ms.',
    ],
    answer:
      'FCFS: waits 0, 20, 24 — average 44/3 ≈ 14.67 ms; turnarounds 20, 24, 30 — average 74/3 ≈ 24.67 ms.',
  },
  {
    kind: 'para',
    text: 'Sit with the numbers a moment, because the wound is self-inflicted. B is a 4 ms job that waits 20 ms — five times its own length. C waits 24 ms for a 6 ms burst. And the average wait of $44/3 \\approx 14.67$ ms is not a property of the jobs at all. It is a property of their ORDER. The proof costs nothing: run the very same three jobs in the order B, C, A, and count again.',
  },
  {
    kind: 'figure',
    caption:
      'The convoy witness: the same workload in arrival order A, B, C (average wait 44/3 ≈ 14.67 ms) against the reordered B, C, A (average wait 14/3 ≈ 4.67 ms). One reorder, no faster hardware — the average wait falls by a factor of 22/7 ≈ 3.1, and the average turnaround falls from 74/3 ≈ 24.67 ms to 44/3 ≈ 14.67 ms. Same kids, same swing — only the line changed.',
    svg: os32ConvoyPanelSvg(),
  },
  {
    kind: 'para',
    text: 'The reordered walk runs B 0-4, C 4-10, A 10-30. The waits become 0, 4 and 10 — average $14/3 \\approx 4.67$ ms, a cut by a factor of $22/7 \\approx 3.1$. And the average turnaround falls from $74/3 \\approx 24.67$ ms to $44/3 \\approx 14.67$ ms. Notice the pleasing crossing: the reordered average turnaround equals the original average wait — the same fraction doing two different jobs. Nothing about the processes changed — not the bursts, not the arrivals, not the machine. Only the queue order. When order alone can triple an average, you are looking at a scheduling effect, not a hardware one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The convoy effect',
    text: 'All the short processes wait for the one big process to get off the CPU. In a dynamic system — one CPU-bound process and many I/O-bound processes — the convoy also starves the devices. While the shorts queue up, the I/O units sit idle. When the big job finally blocks, the shorts dash through, and then the CPU sits idle. Both utilizations sag together. The banked name for it is the convoy effect, and FCFS wears it by design. In five-year-old words: one big kid hogs the swing all afternoon; the little kids stand in line; the sandbox sits empty; and when the big kid finally leaves, the little kids zip on and off so fast the swing sits empty too.',
  },
  {
    kind: 'para',
    text: 'There is a second cost, aimed at interactive users. FCFS is non-preemptive, so a process must get a share of the CPU at regular intervals for the system to feel alive. Park a 20 ms monster in front of the keystroke handler, and you get a 20 ms frozen screen — an eternity at typing speed. The classical verdict follows: FCFS is particularly troublesome for interactive systems. Its one structural mercy is economy. FCFS pays the dispatch latency — the mode-switch toll of chapter 1\u2019s kernel/user transitions, collected by the dispatcher at every hand-off — as rarely as any discipline can, because it almost never hands off mid-stream. Fewer hand-offs, fewer tolls.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Gantt chart',
        def: 'A bar chart of one schedule: one bar per running interval, laid on a shared time axis with start and finish times marked. It is the shared instrument of this lesson — every algorithm in the census is drawn with the same ink.',
      },
      {
        term: 'waiting time',
        def: 'The sum of the periods a process spends in the ready queue — the only part of a process\u2019s life the scheduler can move. Read it off the Gantt chart as the gaps between a process\u2019s bars: the minutes spent standing in line.',
      },
      {
        term: 'turnaround time',
        def: 'From submission to completion: waiting plus executing plus I/O time. In our single-burst window it is exactly waiting + burst.',
      },
      {
        term: 'response time',
        def: 'Arrival to the FIRST response — the first slice, not the last. Interactive systems prize low variance here above a lower average (3.1\u2019s banked honesty).',
      },
      {
        term: 'FCFS — first-come, first-served',
        def: 'The FIFO queue as policy: the head of the ready queue runs, and nobody may interrupt it. Simple, convoy-prone, troublesome for interactive systems.',
      },
      {
        term: 'convoy effect',
        def: 'All the short processes wait for the one big process to get off the CPU. Reordering the same jobs can cut the average wait several-fold — our witness: from 14.67 ms to 4.67 ms.',
      },
      {
        term: 'SJF — shortest job first',
        def: 'The CPU goes to the smallest next CPU burst; ties break FCFS. Provably optimal for average waiting time when all arrive together — at the price of needing burst lengths the future does not hand out.',
      },
      {
        term: 'SRTF — shortest remaining time first',
        def: 'Preemptive SJF: every arrival is a decision point, and the process with the least remaining time wins — even if it has just arrived.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Shortest Job First: Optimal, If You Can See the Future',
  },
  {
    kind: 'para',
    text: 'The wound of the last section points at its own cure: the short jobs should go first. **Shortest-job-first** scheduling says exactly that. When the CPU is available, it is assigned to the process with the smallest next CPU burst, with FCFS breaking ties. The honest full name would be shortest-next-CPU-burst, because it is the next burst that matters, not the job\u2019s total. The field says SJF anyway — and so will we. On the flagship the order is B (4 ms), C (6 ms), A (20 ms). That is precisely the reordered walk we just ran as the convoy witness! SJF inherits that ledger: waits 0, 4, 10, average $14/3 \\approx 4.67$ ms; turnarounds 4, 10, 30, average $44/3 \\approx 14.67$ ms.',
  },
  {
    kind: 'derivation',
    title: 'Why shortest-first minimizes average waiting time',
    statement:
      'When every process arrives together, no ordering of the same roster can beat shortest-first on average waiting time.',
    steps: [
      {
        label: 'Find an inversion',
        formula: 'B_L > B_S',
        explanation:
          'In any order that is not shortest-first, some longer job L runs somewhere ahead of some shorter job S. That upside-down pair is an inversion.',
      },
      {
        label: 'Price the pair as it stands',
        formula: 'W_pair = B_L',
        explanation:
          'S waits for all of L\u2019s burst, while L waits for nothing. The pair\u2019s combined waiting time is the long burst.',
      },
      {
        label: 'Price it swapped',
        formula: "W_pair' = B_S",
        explanation:
          'Put S first. Now L waits for all of S\u2019s burst instead — the pair\u2019s waiting time collapses to the short burst.',
      },
      {
        label: 'The swap\u2019s value',
        formula: '\\Delta = B_S - B_L < 0',
        explanation:
          'The change is the short burst minus the long one — strictly negative for an inverted pair. Every such swap strictly lowers the TOTAL waiting time, and the average with it.',
      },
      {
        label: 'Book it on the flagship',
        formula: '20 - 4 = 16',
        explanation:
          'A (20 ms) ahead of B (4 ms) costs the pair 20 ms of wait. Reordered, A waits 4 ms. The swap refunds 16 ms — exactly A\u2019s burst minus B\u2019s.',
      },
      {
        label: 'Repeat to exhaustion',
        formula: 'inversions = 0',
        explanation:
          'An optimal order can contain no inverted pair, and the only inversion-free order is shortest-first — so it is the unique optimum.',
      },
    ],
    result:
      'Shortest-first is provably optimal for average waiting time when all processes arrive together. On the flagship it posts $14/3 \\approx 4.67$ ms against FCFS\u2019s $44/3 \\approx 14.67$ ms — the same jobs, a threefold cut, earned by ordering alone.',
  },
  {
    kind: 'para',
    text: 'Now the bill. SJF needs every job\u2019s next burst length at scheduling time — and the future does not hand out its itineraries. The classic escape is prediction: guess the next burst from the previous ones. An exponential average does the guessing, weighting recent history more heavily than old history, so the guess chases the job\u2019s habits instead of consulting an oracle. But prediction is statistics: good on average over a long stream, never a guarantee on the next burst. SJF is therefore a regime with two doors. One door is the clairvoyant ideal, which provably minimizes average wait. The other is the practical approximation, which predicts and hopes. The census table at the close prices the ideal; real systems ship the approximation.',
  },
  {
    kind: 'para',
    text: 'There is a second axis besides the pick rule: what to do when a newcomer arrives mid-burst. Non-preemptive SJF lets the running process finish. A new process is chosen only at the no-choice decision points. Preemptive SJF — **shortest-remaining-time-first**, SRTF — is bolder. It compares the newcomer\u2019s full burst against the runner\u2019s REMAINING time, and switches the moment the newcomer wins. Our own preemption witness prices the difference exactly.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The SRTF switch walked',
    steps: [
      'Take the stage: A (20 ms) arrives at 0 and starts immediately; B (4 ms) arrives at t = 3 while A is mid-burst with 17 ms left.',
      'So under non-preemptive SJF nothing moves at t = 3: A runs 0-20, then B runs 20-24 — B waits 17 ms, more than four times its own burst, and the pair averages $(0 + 17)/2 = 8.5$ ms of wait.',
      'Now under SRTF the arrival is a decision point: B needs 4 ms, A has 17 ms remaining, and 4 < 17 — so B preempts at t = 3.',
      'So B runs 3-7 and finishes at 7; A resumes at 7 with 17 ms left and finishes at 24.',
      'Check the ledger: A\u2019s bars 0-3 and 7-24 sum to 20 ms; A\u2019s wait is the 3-7 gap = 4 ms, B\u2019s is 0; turnarounds A 24, B 4.',
      'Hence the switch cut the average wait from 8.5 ms to $(4 + 0)/2 = 2$ ms, the average turnaround from 20.5 ms to 14 ms — and B\u2019s first response from t = 20 to the instant of its arrival.',
    ],
    answer:
      'SRTF: B preempts at t = 3 and runs 3-7; A resumes 7-24 — A waits 4 ms, B waits 0, average wait 2 ms (down from 8.5 ms non-preemptive).',
  },
  {
    kind: 'para',
    text: 'Price both sides of the switch. B — the interactive-sized job — is served the instant it appears. That is the whole point of preemption in an interactive system. A pays: its completion slides from 20 to 24, and its life is now two fragments of a formerly whole burst. Preemption is a tool with a running cost, not a free lunch. And it casts a shadow forward. Snatching the CPU away mid-burst is exactly what makes shared data dangerous, because two processes interleaving reads and writes can see each other\u2019s half-finished work. That danger is **race conditions**, and it is why synchronization (chapter 4) and deadlocks (chapter 5) follow this chapter so closely. The Java-side craft of taming it — locks, synchronized blocks, executors — belongs to the Java Programming line of this shelf, by name and not by repetition here.',
  },
]

// ==================== seat 32 — part-os32-b.ts ====================

function os32SrtfWalkSvg(): string {
  const X = (t: number) => 170 + 20 * t
  let s =
    '<svg viewBox="0 0 880 270" role="img" aria-label="The preemption witness: A of 20 ms arrives at 0 and starts; B of 4 ms arrives at t equals 3 when A has 17 ms remaining. The remaining-time rule hands the CPU to B at t equals 3: B runs 3 to 7, A resumes 7 to 24. A waits 4 ms, B waits 0, and the pair average wait falls from 8.5 ms to 2 ms.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">The preemption witness — the t = 3 switch</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#059669">A = 20 ms arrives at 0 and starts · B = 4 ms arrives at t = 3</text>'
  s += `<text x="230" y="60" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">t = 3 · B arrives needing 4 ms</text>`
  s += `<line x1="230" y1="64" x2="230" y2="140" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>`
  s +=
    '<text x="162" y="92" text-anchor="end" font-size="12" font-weight="bold" fill="#334155">A</text>'
  s += `<rect x="${X(0)}" y="72" width="${X(3) - X(0)}" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<rect x="${X(3)}" y="72" width="${X(7) - X(3)}" height="30" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/>`
  s += `<text x="${X(5)}" y="92" text-anchor="middle" font-size="10" font-weight="bold" fill="#7c3aed" stroke="#ffffff" stroke-width="3" paint-order="stroke">A waits 4 ms</text>`
  s += `<rect x="${X(7)}" y="72" width="${X(24) - X(7)}" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<text x="${X(1.5)}" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">A</text>`
  s += `<text x="${X(15.5)}" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">A</text>`
  s +=
    '<text x="656" y="92" font-size="11" fill="#334155">A done at t = 24</text>'
  s +=
    '<text x="162" y="128" text-anchor="end" font-size="12" font-weight="bold" fill="#334155">B</text>'
  s +=
    '<line x1="172" y1="126" x2="224" y2="126" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>'
  s +=
    '<text x="197" y="120" text-anchor="middle" font-size="10" fill="#334155">arrives at 3</text>'
  s += `<rect x="${X(3)}" y="108" width="${X(7) - X(3)}" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<text x="${X(5)}" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">B</text>`
  s +=
    '<text x="318" y="128" font-size="11" fill="#334155">B done at t = 7</text>'
  s +=
    '<rect x="170" y="156" width="430" height="56" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'
  s +=
    '<text x="184" y="178" font-size="12" font-weight="bold" fill="#1e293b">the SRTF rule — run the least REMAINING time</text>'
  s +=
    '<text x="184" y="200" font-size="12" fill="#7c3aed">A has 17 ms left · B needs 4 ms → 4 &lt; 17 → B preempts</text>'
  s +=
    '<rect x="620" y="156" width="250" height="56" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>'
  s +=
    '<text x="634" y="178" font-size="12" fill="#1e293b">A waits 4 ms · B waits 0 ms</text>'
  s +=
    '<text x="634" y="200" font-size="12" font-weight="bold" fill="#7c3aed">average wait 8.5 → 2 ms</text>'
  s +=
    '<text x="170" y="238" font-size="12" fill="#1e293b">non-preemptive SJF would run A to its end: B would wait 17 ms — the switch at t = 3 is the whole difference</text>'
  s +=
    '<text x="170" y="258" font-size="12" fill="#059669">read it as priority: B\u2019s remaining time outranks A\u2019s at t = 3 — the next section generalizes this switch</text>'
  s += '</g></svg>'
  return s
}

function os32AgingTableSvg(): string {
  const X = (t: number) => 170 + 20 * t
  let s =
    '<svg viewBox="0 0 880 356" role="img" aria-label="The priority trio P1, P2, P3 with bursts 8, 5 and 9 ms runs in priority order P1 0 to 8, P2 8 to 13, P3 13 to 22, with waits 0, 8 and 13 ms and average 7 ms. Below, the starvation scenario: an endless 4-point high-priority stream against a ready P3, and the aging table — one earned point per 10 ms waited lifts P3 to 5 points at 50 ms of waiting, past the stream, so starvation ends.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">Starvation and the aging cure — the climb is relentless</text>'
  s +=
    '<text x="10" y="52" font-size="12" font-weight="bold" fill="#334155">the trio in priority order</text>'
  const segs: [number, number, string][] = [[0, 8, 'P1'], [8, 13, 'P2'], [13, 22, 'P3']]
  for (const seg of segs) {
    s += `<rect x="${X(seg[0])}" y="58" width="${(seg[1] - seg[0]) * 20}" height="28" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="77" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const ticks: [number, number][] = [[0, 170], [8, 330], [13, 430], [22, 610]]
  for (const tk of ticks) {
    s += `<line x1="${tk[1]}" y1="86" x2="${tk[1]}" y2="92" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${tk[1]}" y="104" text-anchor="middle" font-size="11" fill="#64748b">${tk[0]}</text>`
  }
  s +=
    '<text x="626" y="70" font-size="11" fill="#059669">bursts 8, 5, 9 ms</text>'
  s +=
    '<text x="626" y="86" font-size="11" fill="#059669">importance, not length, orders them</text>'
  s +=
    '<text x="170" y="122" font-size="11" fill="#1e293b">waits: P1 0 ms · P2 8 ms · P3 13 ms — average 7 ms</text>'
  s +=
    '<line x1="10" y1="136" x2="870" y2="136" stroke="#94a3b8" stroke-width="1"/>'
  s +=
    '<text x="10" y="160" font-size="12" font-weight="bold" fill="#dc2626">the starvation risk</text>'
  for (let i = 0; i < 6; i++) {
    const bx = 170 + i * 56
    s += `<rect x="${bx}" y="168" width="48" height="20" fill="#e2e8f0" stroke="#dc2626" stroke-width="1"/>`
    s += `<text x="${bx + 24}" y="182" text-anchor="middle" font-size="11" fill="#1e293b">HP</text>`
  }
  s +=
    '<text x="512" y="182" font-size="11" fill="#dc2626">… the stream never ends</text>'
  s +=
    '<rect x="170" y="196" width="110" height="22" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>'
  s +=
    '<text x="225" y="211" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">P3 (low)</text>'
  s +=
    '<text x="292" y="211" font-size="11" fill="#dc2626">ready at 0 — never picked while the stream lasts</text>'
  s +=
    '<text x="10" y="240" font-size="12" font-weight="bold" fill="#334155">the cure — aging</text>'
  s +=
    '<text x="170" y="240" font-size="12" fill="#1e293b">+1 priority point per 10 ms waited (the stream\u2019s class sits at 4 points in this instance)</text>'
  const colX = [280, 361, 442, 523, 604, 685]
  const colW = 81
  s +=
    '<rect x="170" y="252" width="596" height="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
  s +=
    '<rect x="170" y="274" width="596" height="26" fill="none" stroke="#94a3b8" stroke-width="1"/>'
  s += '<line x1="170" y1="274" x2="766" y2="274" stroke="#94a3b8" stroke-width="1"/>'
  for (const cx of colX) {
    s += `<line x1="${cx}" y1="252" x2="${cx}" y2="300" stroke="#94a3b8" stroke-width="1"/>`
  }
  s +=
    '<text x="225" y="267" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">waited</text>'
  const waited = ['0 ms', '10 ms', '20 ms', '30 ms', '40 ms', '50 ms']
  waited.forEach((w, i) => {
    s += `<text x="${colX[i] + colW / 2}" y="267" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">${w}</text>`
  })
  s +=
    '<text x="225" y="292" text-anchor="middle" font-size="11" fill="#1e293b">earned points</text>'
  const pts = ['0', '+1', '+2', '+3', '+4', '+5']
  pts.forEach((p, i) => {
    const last = i === 5
    if (last) {
      s += `<rect x="${colX[i]}" y="274" width="${colW}" height="26" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
    }
    s += `<text x="${colX[i] + colW / 2}" y="292" text-anchor="middle" font-size="12.5" font-weight="${last ? 'bold' : 'normal'}" fill="${last ? '#7c3aed' : '#1e293b'}">${p}</text>`
  })
  s +=
    '<text x="170" y="322" font-size="12" font-weight="bold" fill="#7c3aed">at 50 ms waited: 5 &gt; 4 — P3 outranks every newcomer and finally runs</text>'
  s +=
    '<text x="170" y="344" font-size="12.5" fill="#1e293b">starvation is a policy bug — under a climb this linear, it has a deadline</text>'
  s += '</g></svg>'
  return s
}

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'Priority Scheduling: Importance, Starvation, and Aging',
  },
  {
    kind: 'para',
    text: 'SJF has been hiding a bigger idea. Call the inverse of the next burst a **priority** — small burst, high priority — and SJF becomes a special case of priority scheduling. The rule: associate a number with each process, and the CPU goes to the highest; ties break FCFS. The general form lets the number mean anything. Some priorities are internal, computed from measurable quantities — memory needs, burst ratios, time limits. Others are external, imported from outside the operating system: importance, funding level, department, politics. And mind the convention trap: some systems print high priority as a small number, others as a large one. The two kinds of manual must never be mixed. Our aging rule needs a direction, so we fix one loudly: in this lesson priorities are POINTS, and more points runs first.',
  },
  {
    kind: 'para',
    text: 'The priority flagship is a fresh trio, because importance is a different key than length. P1 is high priority with an 8 ms burst. P2 is mid, with 5 ms. P3 is low, with 9 ms. All three arrive at 0. Priority order runs P1 0-8, P2 8-13, P3 13-22. The ledger: waits 0, 8, 13 — average 7 ms; turnarounds 8, 13, 22 — average $43/3 \\approx 14.33$ ms. Notice what the key did, and what it did not do. Had the trio been scheduled by length, the SJF order would be P2 (5 ms), P1 (8 ms), P3 (9 ms) with waits 0, 5, 13 — average 6 ms. Honoring importance over length cost exactly 1 ms of average wait on this roster. Sometimes importance is worth 1 ms. The scheduler\u2019s job is to make that a decision rather than an accident.',
  },
  {
    kind: 'para',
    text: 'Priority scheduling inherits the preemption axis too. A preemptive priority scheduler compares every arrival\u2019s priority with the runner\u2019s and displaces on sight. A non-preemptive one parks the newcomer at the HEAD of the ready queue and waits for the current burst to end. Run the trio\u2019s case to feel the difference: suppose P2 is mid-burst when a fresh high-priority job arrives. The preemptive scheduler hands the CPU over at once. The non-preemptive one makes the newcomer wait out P2\u2019s remainder — though still ahead of P3. You have already met the archetype. The SRTF switch of Illustration 2 is a priority decision in disguise: at t = 3, B\u2019s remaining time outranked A\u2019s, and the CPU changed hands mid-burst. The figure below redraws that witness as the general shape of every preemption: an arrival line, a comparison, a switch, and two ledgers.',
  },
  {
    kind: 'figure',
    caption:
      'The preemption witness read as a priority decision. A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3, when A has 17 ms remaining. The remaining-time rule — 4 < 17 — hands B the CPU at t = 3: B runs 3-7, A resumes 7-24. The pair\u2019s average wait falls from 8.5 ms (non-preemptive SJF) to 2 ms (SRTF), and B\u2019s first response becomes immediate.',
    svg: os32SrtfWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Now the honesty the numbers so far have dodged. At every decision, a priority scheduler asks only who is MOST important — never who has been waiting longest. So a low-priority process can be left waiting forever. As long as somebody outranks it at every decision instant, it never runs. The banked name is **indefinite blocking**. The plainer word is **starvation**. It is not slowness. It is forever. A steady stream of higher-priority arrivals is all it takes — and real systems have steady streams.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Six years in the ready queue',
    text: 'The field\u2019s favorite starvation story is a rumor, and it is always told as a rumor. When the IBM 7094 at MIT was shut down in 1973, the story goes, the operators found a low-priority process that had been submitted in 1967 and had never yet run. Six years runnable, never chosen. Did the log line ever exist? Nobody can say. Either way, the rumor survives because every systems person has met the mechanism it describes.',
  },
  {
    kind: 'para',
    text: 'The classic cure is **aging**: gradually raise the effective priority of processes that wait, so that importance loses, slowly and by rule, to patience. Our rule adds one priority point per 10 ms of waiting. The climb is linear, and the linearity is the entire argument. The stream\u2019s class sits still. The waiter\u2019s points only rise. So the crossing is a matter of arithmetic, not luck. Under aging, starvation has a deadline.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Aging',
    text: 'Gradually increasing the effective priority of processes that wait in the system for a long time — the classical cure for indefinite blocking. Our pinned rule: one priority point per 10 ms waited; the longer a process waits, the higher its effective priority climbs, until the stream can no longer outrank it. In five-year-old words: every 10 minutes you wait in line, you earn one star — and one day your stars beat the big kids, and it is finally your turn.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The aging table walked',
    steps: [
      'Take P3 arriving at 0 into a busy system, and suppose the high-priority stream\u2019s class sits at 4 points — a designed instance to make the climb concrete.',
      'So at arrival P3 holds 0 points and loses every comparison: 0 < 4.',
      'Now let the clock do the work: at 10 ms of waiting P3 holds 1 point; at 20 ms, 2; at 30 ms, 3; at 40 ms, 4 — a tie with the stream, and a tie is not a win.',
      'Check at 50 ms: P3 holds 5 points, and 5 > 4 — P3 outranks every member of the stream, no tie-break needed.',
      'Hence the stream must yield: the scheduler\u2019s next decision picks P3, and starvation ends. The walk is pure arithmetic — one point per 10 ms — and the crossing point is a subtraction problem, not a policy debate.',
    ],
    answer:
      'The aging walk: 0, 1, 2, 3, 4, 5 points at 0, 10, 20, 30, 40, 50 ms of waiting — at 50 ms, P3\u2019s 5 points outrank the 4-point stream and it finally runs.',
  },
  {
    kind: 'figure',
    caption:
      'The priority trio and the aging cure. Top: the priority order P1 0-8, P2 8-13, P3 13-22 — waits 0, 8, 13 ms, average 7 ms. Bottom: the starvation scenario (an endless 4-point high-priority stream against a ready P3) and the aging table — one earned point per 10 ms waited lifts P3 past the stream\u2019s class at 50 ms of waiting, and starvation ends.',
    svg: os32AgingTableSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The aging step',
    lines: [
      {
        code: 'every 10 ms, for each waiting process p: points[p] ← points[p] + 1',
        note: 'the pinned rule: +1 point per 10 ms waited',
      },
      {
        code: 'on each scheduling decision: run the ready process with the most points',
        note: 'our loud convention: more points runs first',
      },
      {
        code: 'ties break FCFS — the longest-waiting process wins',
        note: 'the banked tie rule for equal priorities',
      },
    ],
    note: 'The stream can hold its class forever; a waiter cannot hold its points still. That asymmetry is why starvation gets a deadline.',
  },
  {
    kind: 'para',
    text: 'Two design notes before moving on. First, aging is a policy PARAMETER, not a law of nature. The climb rate — ours is one point per 10 ms — trades how quickly the system forgives a low class against how strictly it honors importance. 3.3\u2019s multilevel feedback queues make the same trade with queue hops instead of points. Second, aging composes with any pick rule. It is not a fourth algorithm. It is a patch bolted onto priority scheduling\u2019s starvation bug — which is why the census table at the close lists it as a cure, not a competitor.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'priority scheduling',
        def: 'The CPU goes to the highest-priority process; ties break FCFS. SJF is the special case where priority is the inverse of the next burst. Priorities may be internal (measured) or external (importance, funding, politics).',
      },
      {
        term: 'indefinite blocking — starvation',
        def: 'A ready process that never runs because a stream of higher-priority arrivals keeps outranking it at every decision instant. Not slowness — forever.',
      },
      {
        term: 'aging',
        def: 'The classic cure: gradually raising the effective priority of processes that wait. Ours adds one priority point per 10 ms of waiting — so starvation has a deadline.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Round Robin: The Time-Sliced Workhorse',
  },
  {
    kind: 'para',
    text: 'Round robin is FCFS with a clock and a conscience. First pick a small unit of time — the **time quantum**, or time slice, q. Picture a little sand timer that always runs out at the same moment. The ready queue becomes a circular queue, like kids sitting in a circle. The scheduler grants the head process up to q ms. Then one of two things happens. The burst is shorter than q: the process releases the CPU voluntarily when it finishes. Or the timer fires at q: the process is preempted, it rejoins the tail, and the next head runs. New arrivals join the tail as well. The design target is **time sharing**: nobody monopolizes, everybody rotates. If n processes are runnable, each gets $1/n$ of the CPU in chunks of at most q, and no process waits longer than $(n-1) \\times q$ for its next slice.',
  },
  {
    kind: 'algorithm',
    title: 'The round-robin walk',
    lines: [
      { code: 'ready ← circular queue, seeded in arrival order; clock ← 0' },
      { code: 'while any process has time left:' },
      { code: '    p ← head of ready' },
      {
        code: '    slice ← min(q, remaining[p])',
        note: 'a short burst quits early and voluntarily',
      },
      {
        code: '    run p for slice ms; clock ← clock + slice; remaining[p] ← remaining[p] − slice',
      },
      {
        code: '    if remaining[p] > 0: append p to tail of ready',
        note: 'the timer fired: preempt and rotate',
      },
      { code: '    else: completion[p] ← clock' },
      {
        code: 'wait[p] ← turnaround[p] − burst[p]',
        note: 'the ledger identity: bars must sum back to the burst',
      },
    ],
    note: 'Two exits from a slice: the voluntary release (cheap) and the timer eviction (a context switch). The quantum dial decides how often the expensive exit fires.',
  },
  {
    kind: 'para',
    text: 'Walk the flagship with q = 5 ms. A runs 0-5 and is preempted with 15 ms left, rejoining the queue behind B and C. B runs 5-9 — its 4 ms burst fits inside the quantum, so it finishes and never returns. C runs 9-14, preempted with 1 ms left. A runs 14-19, preempted with 10 ms left. C comes back for its last millisecond, 19-20, and finishes. Then A is alone: 20-25, 25-30, done. Seven bars, where FCFS needed three. And a completely different story in the ledger.',
  },
  {
    kind: 'para',
    text: 'The completions: B at 9, C at 20, A at 30. The waits: A sits out 5-14 and 19-20 for 10 ms; B waits 0-5 for 5 ms; C waits 0-9 and 14-19 for 14 ms — average $(10 + 5 + 14)/3 = 29/3 \\approx 9.67$ ms. The turnarounds: 30, 9, 20 — average $59/3 \\approx 19.67$ ms. Check both identities before trusting any of it. A\u2019s slices 5 + 5 + 5 + 5 sum to its 20 ms burst; C\u2019s 5 + 1 to its 6; B\u2019s 4 stands alone. And each wait plus burst reproduces its turnaround: 10 + 20 = 30, 5 + 4 = 9, 14 + 6 = 20. The response column is where round robin earns its keep: first slices at 0, 5 and 9 ms — every job answered inside one round. FCFS made B wait 20 ms and C wait 24 ms just to be first scheduled. The rotation bound $(n-1)q = 10$ ms is honored with room to spare, and it tightens to 5 ms once B finishes and only two competitors remain.',
  },
  {
    kind: 'formula',
    name: 'The rotation bound',
    latex: "\\text{gap between slices} \\le (n-1) \\times q",
    note: 'With n = 3 runnable processes and q = 5 ms: at most 10 ms between a process\u2019s slices. The bound tightens as the queue drains.',
  },
  {
    kind: 'para',
    text: 'Say plainly what round robin did to each job. B and C — the short, interactive-shaped jobs — finish EARLIER than under FCFS: B at 9 against 24, C at 20 against 30. A — the long job — finishes LATER: 30 against 20. The average wait lands between FCFS\u2019s 14.67 ms and SJF\u2019s 4.67 ms, and the response column collapses. That is the pinned verdict on this algorithm: round robin shortens the response to every task but stretches the long one\u2019s completion. An interactive user feels the first half of that sentence. A batch user feels the second. Neither is wrong — they are the same coin, spent by different people.',
  },
  {
    kind: 'para',
    text: 'Round robin is also the discipline that pays the dispatcher most often. Every forced rotation is a **context switch** — the mode-transition toll of chapter 1\u2019s kernel/user crossings, collected by the dispatcher. This walk hands the CPU over six times, where FCFS handed it over twice. That expense is not a detail. It is one horn of the trade that decides the quantum.',
  },
  {
    kind: 'para',
    text: 'Everything above depends on the dial. Make q very large, and round robin degenerates into FCFS. On our flagship, any q of 20 ms or more never fires the timer mid-burst, and the walk is literally A 0-20, B 20-24, C 24-30 — FCFS in a costume, convoy and all. Make q very small, and the overhead swamp takes over. The CPU saws every job into slivers and pays a switch between each pair of slivers, until the walk is mostly switching with brief bursts of work in between. The banked rule of thumb for the dial: 80 percent of CPU bursts should be shorter than the quantum. Test it on our toy census of {4, 6, 20} ms with q = 5. Only B\u2019s 4 ms fits inside a slice — one burst in three, 33 percent, nowhere near 80. Is the rule broken? No — the failure is the census\u2019s, not the rule\u2019s. Three jobs are a teaching toy, while the rule is stated for real burst histograms — the exponential census of 3.1, where short bursts dominate and a well-placed q lets most bursts finish inside a single slice with no forced switch at all.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The quantum trade is a repeat mark',
    text: 'Two-mark concept, both lines: a very large quantum degenerates round robin into FCFS; a very small one lets switch overhead dominate; the rule of thumb is that 80 percent of CPU bursts should be shorter than the quantum. On the GATE CSE S8 and UGC NET U5 registers that exact triplet reappears year after year — and the numerical drill beside it is the RR walk, so rehearse the seven bars of this section until they fall out of your hand.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'time quantum — time slice',
        def: 'The slice of CPU time, q, that a round-robin scheduler grants at once. If the burst runs longer, the timer interrupts at q, and the preempted process rejoins the tail.',
      },
      {
        term: 'round robin',
        def: 'FCFS plus clock preemption on a circular ready queue: each runnable process gets 1/n of the CPU in chunks of at most q and never waits more than (n − 1) × q for its next slice.',
      },
    ],
  },
]

// ==================== seat 32 — part-os32-c.ts ====================

function os32QuantumTradeSvg(): string {
  const X = (t: number) => 170 + (400 / 30) * t
  let s =
    '<svg viewBox="0 0 880 312" role="img" aria-label="The quantum trade. A far-too-small quantum saws the workload into slivers separated by switch overhead. The honest middle, q equals 5 ms, is the seven-bar round-robin walk with first responses 0, 5 and 9 ms. A far-too-large quantum, q equals 60 ms, never interrupts a burst and reproduces the FCFS schedule exactly. The rule of thumb: 80 percent of CPU bursts should be shorter than the quantum.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">The quantum trade — two ways a time slice fails</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#059669">the flagship workload under round robin: A = 20 ms · B = 4 ms · C = 6 ms</text>'
  s +=
    '<text x="10" y="74" font-size="12" font-weight="bold" fill="#dc2626">q far too small</text>'
  for (let i = 0; i < 16; i++) {
    const bx = 170 + i * 24
    s += `<rect x="${bx}" y="80" width="18" height="24" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>`
    if (i < 15) {
      s += `<rect x="${bx + 18}" y="80" width="6" height="24" fill="#7c3aed"/>`
    }
    if (i < 6) {
      const nm = ['A', 'B', 'C', 'A', 'B', 'C'][i]
      s += `<text x="${bx + 9}" y="97" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">${nm}</text>`
    }
  }
  s += '<text x="558" y="97" font-size="14" fill="#dc2626">…</text>'
  s +=
    '<line x1="170" y1="104" x2="170" y2="110" stroke="#d97706" stroke-width="1"/>'
  s +=
    '<text x="170" y="122" text-anchor="middle" font-size="10" fill="#64748b">0</text>'
  s +=
    '<text x="184" y="122" font-size="10" fill="#dc2626">schematic — the switch cost is drawn visible</text>'
  s +=
    '<text x="580" y="88" font-size="11" fill="#dc2626">each sliver is a slice; the orange</text>'
  s +=
    '<text x="580" y="102" font-size="11" fill="#dc2626">gaps are the switch overhead —</text>'
  s +=
    '<text x="580" y="116" font-size="11" fill="#dc2626">the CPU spends its life switching</text>'
  s +=
    '<text x="10" y="142" font-size="12" font-weight="bold" fill="#334155">q in the honest middle (q = 5 ms)</text>'
  const mid: [number, number, string][] = [
    [0, 5, 'A'], [5, 9, 'B'], [9, 14, 'C'], [14, 19, 'A'],
    [19, 20, 'C'], [20, 25, 'A'], [25, 30, 'A'],
  ]
  for (const seg of mid) {
    s += `<rect x="${X(seg[0])}" y="148" width="${X(seg[1]) - X(seg[0])}" height="24" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="165" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const midTicks = [0, 5, 9, 14, 20, 25, 30]
  for (const t of midTicks) {
    s += `<line x1="${X(t)}" y1="172" x2="${X(t)}" y2="178" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${X(t)}" y="190" text-anchor="middle" font-size="10" fill="#64748b">${t}</text>`
  }
  s +=
    '<text x="580" y="156" font-size="11" fill="#1e293b">the RR-5 walk of section 6 —</text>'
  s +=
    '<text x="580" y="170" font-size="11" fill="#1e293b">every job answered inside one</text>'
  s +=
    '<text x="580" y="184" font-size="11" fill="#1e293b">round: first responses 0, 5, 9 ms</text>'
  s +=
    '<text x="10" y="210" font-size="12" font-weight="bold" fill="#dc2626">q far too large (q = 60 ms)</text>'
  const big: [number, number, string][] = [[0, 20, 'A'], [20, 24, 'B'], [24, 30, 'C']]
  for (const seg of big) {
    s += `<rect x="${X(seg[0])}" y="216" width="${X(seg[1]) - X(seg[0])}" height="24" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="233" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const bigTicks = [0, 20, 24, 30]
  for (const t of bigTicks) {
    s += `<line x1="${X(t)}" y1="240" x2="${X(t)}" y2="246" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${X(t)}" y="258" text-anchor="middle" font-size="10" fill="#64748b">${t}</text>`
  }
  s +=
    '<text x="580" y="224" font-size="11" fill="#dc2626">the timer never fires mid-burst —</text>'
  s +=
    '<text x="580" y="238" font-size="11" fill="#dc2626">the walk IS the FCFS schedule:</text>'
  s +=
    '<text x="580" y="252" font-size="11" fill="#dc2626">the convoy returns</text>'
  s +=
    '<rect x="170" y="272" width="600" height="32" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'
  s +=
    '<text x="470" y="293" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">the rule of thumb: 80 percent of CPU bursts should be shorter than the quantum</text>'
  s += '</g></svg>'
  return s
}

export const blocks32c: Block[] = [
  {
    kind: 'heading',
    text: 'The Census Table: One Workload, Three Honest Prices',
  },
  {
    kind: 'para',
    text: 'Fold the three walks side by side. The workload never changed — 30 ms of work, three processes, one core — so the rows differ only in discipline and dial. FCFS, the arrival-order FIFO: average wait $44/3 \\approx 14.67$ ms, average turnaround $74/3 \\approx 24.67$ ms, first responses at 0, 20 and 24 ms. SJF, the shortest-burst order: average wait $14/3 \\approx 4.67$ ms — optimal, just as the exchange argument proved — average turnaround $44/3 \\approx 14.67$ ms, first responses 10, 0 and 4 ms for A, B and C. Round robin at q = 5 ms: average wait $29/3 \\approx 9.67$ ms, average turnaround $59/3 \\approx 19.67$ ms, first responses 0, 5 and 9 ms. One workload, three honest prices. And the utilization and throughput columns, which no row can move, are identical everywhere. The scheduler\u2019s whole game is the wait, the turnaround and the response.',
  },
  {
    kind: 'table',
    caption:
      'The algorithm census — one workload (A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0), three honest prices',
    head: [
      'Discipline',
      'Avg wait (ms)',
      'Avg turnaround (ms)',
      'First response A · B · C (ms)',
      'The honest price',
    ],
    rows: [
      [
        'FCFS',
        '44/3 ≈ 14.67',
        '74/3 ≈ 24.67',
        '0 · 20 · 24',
        'simplest; zero forced switches; convoys the short jobs',
      ],
      [
        'SJF',
        '14/3 ≈ 4.67',
        '44/3 ≈ 14.67',
        '10 · 0 · 4',
        'provably optimal wait; needs the future\u2019s burst lengths',
      ],
      [
        'RR (q = 5 ms)',
        '29/3 ≈ 9.67',
        '59/3 ≈ 19.67',
        '0 · 5 · 9',
        'answers everyone inside one round; stretches the long job to 30 ms',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'No row wins. SJF takes the waiting column by a factor of three over FCFS — but only by consulting burst lengths no real system owns. Its practical form is a prediction: good on average, silent on guarantees. Round robin takes the response column — every job first scheduled inside 10 ms — but pays for it with the long job\u2019s completion (30 ms against 20) and six dispatch hand-offs against FCFS\u2019s two. FCFS takes the simplicity column and the switch-economy column. In exchange it ships the convoy: a 4 ms job waiting 20 ms is a bargain only if you never have to type at the machine. The panel of 3.1 was built for exactly this moment. Which criterion matters is a question about the SYSTEM — interactive or batch, user-facing or throughput-facing. The census is how the question gets asked with numbers instead of adjectives.',
  },
  {
    kind: 'para',
    text: 'A subtler reading hides in the response column, and 3.1 banked it for us: interactive systems prefer low VARIANCE in response time over a lower average. Round robin\u2019s cadence is regular — first slices at 0, 5, 9, spread over 9 ms. FCFS\u2019s responses run from 0 to 24 ms. Which would you rather type on: the occasionally-fast-but-unpredictable system, or the reliably-prompt one? A user who knows the machine will answer within one round types happily through the day. The census\u2019s third column is where that promise is priced.',
  },
  {
    kind: 'para',
    text: 'Two honesty notes complete the table. First, the RR row carries a dial: it is one point on a quantum curve. A q of 20 ms or more collapses this row into the FCFS row on this roster; a tiny q collapses it into the switch storm. A census entry without its quantum setting is a price without a currency. Second, the priority trio kept its own ledger, because its key is different. P1, P2, P3 with bursts 8, 5, 9 run in importance order with waits 0, 8, 13 (average 7 ms) — a roster where honoring importance cost 1 ms of average wait against the length order, and where the starvation bug needed the aging patch. Priority is not a fourth price of the same workload. It is a different question, priced on its own roster.',
  },
  {
    kind: 'para',
    text: 'Real schedulers refuse to choose just one row — they mix them, and that mixing is the next seat\u2019s subject. Multilevel queues partition the ready queue and give each partition its own algorithm. Multilevel feedback queues let processes move between partitions — promoted for waiting, demoted for running — until the design space is a grid of parameters. And Linux\u2019s Completely Fair Scheduler walked a different road entirely: fairness by runtime accounting instead of feedback by aging. That is 3.3\u2019s territory. One thread follows this lesson wherever preemption goes: a mid-burst switch is exactly what makes shared state dangerous. So chapter 4\u2019s synchronization and chapter 5\u2019s deadlocks are this chapter\u2019s shadow — and the Java Programming seat on this shelf owns the builder\u2019s side of that craft. For the exam register, close as we opened: the Gantt arithmetic IS the register — a roster, a walk, the waits, the averages, the fractions before the decimals.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One workload, three honest prices',
    text: 'The census method is the chapter\u2019s epistemology in miniature. Never ask which scheduling algorithm is best. Ask best for WHICH criterion, on WHICH workload, at WHICH dial setting — and demand the Gantt walk that produced every number. An unsourced average is a rumor with a decimal point. In five-year-old words: never just say \u201cthe red team is fastest\u201d — say which race, which track, and show the picture of who ran when.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Under FCFS on the flagship workload (A = 20 ms, B = 4 ms, C = 6 ms, arriving at 0 in the order A, B, C), what is the average waiting time?',
        options: [
          '$44/3 \\approx 14.67$ ms',
          '$74/3 \\approx 24.67$ ms',
          '$14/3 \\approx 4.67$ ms',
          '$29/3 \\approx 9.67$ ms',
          '7 ms',
        ],
        answer: 0,
        explain:
          'FCFS serves the arrival order A, B, C, so the bars are A 0-20, B 20-24, C 24-30 and the waits are 0, 20, 24 — average $44/3 \\approx 14.67$ ms. The $74/3 \\approx 24.67$ ms figure is the same walk\u2019s average TURNAROUND — the classic ledger mix-up. The $14/3 \\approx 4.67$ ms is the reordered B, C, A walk — the convoy cut. The $29/3 \\approx 9.67$ ms is round robin with q = 5 on this same roster. And 7 ms is the priority trio P1, P2, P3 — a different roster with a different key.',
      },
      {
        q: 'Reordering the same workload B, C, A cuts the FCFS average wait from $44/3 \\approx 14.67$ ms to $14/3 \\approx 4.67$ ms. What is the deepest cause of the convoy effect under FCFS?',
        options: [
          'The ready queue is a priority queue, so short jobs always sort to the back.',
          'FCFS is non-preemptive: once the big process holds the CPU it keeps the CPU until it releases it, and every short job queues behind.',
          'The dispatcher\u2019s mode switch runs slowly for long bursts, delaying everyone behind.',
          'Short jobs are assigned lower priorities by convention under FCFS.',
          'The timer interrupt fires too rarely to break up long bursts.',
        ],
        answer: 1,
        explain:
          'The convoy is a non-preemption effect: once FCFS allocates the CPU, the process keeps it until it terminates or blocks, so the 20 ms job parks itself in front of everyone. A priority queue is a different algorithm\u2019s data structure — FCFS is a plain FIFO. Dispatcher latency is paid at every hand-off, but it does not create the pile-up. FCFS assigns no priorities at all. And there is no timer in FCFS, because clock preemption belongs to round robin.',
      },
      {
        q: 'A (20 ms) arrives at 0 and is running when B (4 ms) arrives at t = 3. Under SRTF, what happens at t = 3?',
        options: [
          'Nothing — a running process is never interrupted mid-burst.',
          'B waits until A\u2019s time quantum expires, and then runs.',
          'A and B split the CPU into equal halves from t = 3 onward.',
          'B preempts A because a newly arrived process always outranks a running one.',
          'B preempts A: B needs 4 ms while A has 17 ms remaining, and 4 < 17.',
        ],
        answer: 4,
        explain:
          'SRTF is preemptive SJF: every arrival is a decision point, and the least remaining time wins. At t = 3, A has 20 − 3 = 17 ms left and B needs 4 ms; since 4 < 17, B preempts and runs 3-7 while A resumes 7-24. \u201cNever interrupted\u201d describes non-preemptive SJF, under which B would wait 17 ms. \u201cThe quantum\u201d belongs to round robin, which SRTF does not have. Equal halves are RR\u2019s rotation, not SRTF\u2019s rule. And arrival alone grants nothing — the remaining-time comparison does the granting.',
      },
      {
        q: 'Under our aging rule (+1 priority point per 10 ms waited), what eventually happens to a low-priority process facing an endless high-priority stream?',
        options: [
          'Its burst is shortened until it fits inside one time quantum.',
          'It is promoted to a different queue and can never be demoted again.',
          'Its effective priority climbs by one point per 10 ms waited until it outranks the stream and finally runs.',
          'The dispatcher must give it the CPU unconditionally at the next switch, whatever the points say.',
          'Its predicted burst length is lowered, so SJF picks it sooner.',
        ],
        answer: 2,
        explain:
          'Aging raises the effective priority of a process as it waits — ours adds one point per 10 ms. The stream\u2019s class holds still while the waiter\u2019s points only climb, so the crossing is arithmetic: in our worked instance, 5 points at 50 ms of waiting beat the stream\u2019s 4. Bursts are never shortened — the burst is the job\u2019s own work. Queue-hopping is the multilevel-feedback flavor of the same cure, which is 3.3\u2019s subject. No dispatcher rule overrides the points. And burst prediction is SJF\u2019s clairvoyance problem, unrelated to waiting.',
      },
      {
        q: 'What does the quantum rule of thumb actually say?',
        options: [
          'Eighty percent of each quantum should be spent executing, at most twenty percent switching.',
          'The quantum should be eighty percent of the longest burst in the census.',
          'Context switches should stay under eighty percent of all CPU time.',
          'Eighty percent of CPU bursts should be shorter than the time quantum.',
          'Eighty percent of the workload should be I/O-bound for round robin to work.',
        ],
        answer: 3,
        explain:
          'The rule sets the quantum against the burst census: 80 percent of CPU bursts should be shorter than q, so that most bursts finish inside one slice and the timer rarely fires mid-burst. The other four readings are inventions. The rule says nothing about the fraction of a quantum spent executing, about the longest burst, about switch time as a percentage of CPU time, or about the I/O-bound fraction of the workload.',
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
            q: 'Walk the flagship workload (A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0) under FCFS in the reordered arrival sequence B, C, A. Give every bar, every wait, every turnaround, and both averages.',
            solution: [
              'Take the roster in the new arrival order: B (4 ms), then C (6 ms), then A (20 ms) — FCFS serves the head of the FIFO queue, so the bars are B 0-4, C 4-10, A 10-30.',
              'So the waits are the starts minus the arrivals: B waits 0 ms, C waits 4 ms, A waits 10 ms.',
              'Now check the ledger identities: the bars sum to 30 ms of work (4 + 6 + 20), and each wait plus its burst equals its turnaround — 4, 10, 30.',
              'Hence the averages: average wait $14/3 \\approx 4.67$ ms and average turnaround $44/3 \\approx 14.67$ ms — the reorder alone cut the wait average by a factor of $22/7 \\approx 3.1$.',
            ],
            answer:
              'Average wait 14/3 ≈ 4.67 ms · average turnaround 44/3 ≈ 14.67 ms.',
          },
          {
            q: 'Run the flagship under SJF, then break the optimality open: move A ahead of B inside the SJF schedule and price exactly what the swap costs the pair.',
            solution: [
              'Take the bursts: B 4 ms < C 6 ms < A 20 ms, so SJF runs B 0-4, C 4-10, A 10-30 — waits 0, 4, 10, average $14/3 \\approx 4.67$ ms.',
              'So now disturb it: move A (20 ms) ahead of B (4 ms). In the SJF order B waited 0; in the disturbed order B waits 20 ms while A waits 0.',
              'Now price the pair: the two orders cost the pair 0 + 20 = 20 ms versus 4 + 0 = 4 ms — the swap costs 16 ms of extra pair-wait, exactly A\u2019s burst minus B\u2019s.',
              'Check the general law: moving a short job S ahead of a long job L changes the pair\u2019s total wait by $S - L < 0$ — every such swap strictly helps.',
              'Hence shortest-first is the unique order with no helpful swap left: it is optimal for average waiting time, and on this roster the optimum is $14/3 \\approx 4.67$ ms against FCFS\u2019s $44/3 \\approx 14.67$ ms.',
            ],
            answer:
              'The swap costs the pair 16 ms (20 − 4); shortest-first is optimal at 14/3 ≈ 4.67 ms.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The preemption witness: A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3. Walk non-preemptive SJF, then SRTF, and price both — waits, turnarounds, averages, and B\u2019s two first-response times.',
            solution: [
              'Take the non-preemptive walk first: A is already running and a non-preemptive scheduler never interrupts, so A runs 0-20 and then B runs 20-24.',
              'So B waits from its arrival at 3 until 20: a 17 ms wait against a 4 ms burst, and the pair averages $(0 + 17)/2 = 8.5$ ms of wait with turnarounds 20 and 21 (average 20.5 ms).',
              'Now the SRTF walk: at t = 3 the rule compares REMAINING times — A has 17 ms left, B needs 4 ms, and 4 < 17, so B preempts.',
              'So B runs 3-7 (done at 7) and A resumes 7-24 (done at 24): A waits the 3-7 gap = 4 ms, B waits 0.',
              'Check the identities: A\u2019s bars 0-3 and 7-24 sum to 3 + 17 = 20 ms; turnarounds A 24, B 4; and 4 + 20 = 24, 0 + 4 = 4.',
              'Hence preemption cut the average wait from 8.5 ms to $(4 + 0)/2 = 2$ ms, the average turnaround from 20.5 ms to 14 ms, and B\u2019s first response from t = 20 to the instant t = 3.',
            ],
            answer:
              'Non-preemptive: B waits 17 ms, average wait 8.5 ms · SRTF: B preempts at t = 3, A waits 4 ms, B waits 0, average wait 2 ms.',
            figures: [
              {
                caption: 'The SRTF switch walked: A’s timeline interrupted at t = 3 when B’s remaining 4 ms beats A’s remaining 17 — B runs 3-7, A resumes 7-24, the average wait cut from 8.5 ms to 2 ms.',
                svg: os32SrtfWalkSvg(),
              },
            ],
          },
          {
            q: 'Walk the flagship under round robin with q = 5 ms: give all seven bars, all three completions, both averages, every first response, and verify both ledger identities.',
            solution: [
              'Take the circular queue seeded A, B, C and the clock at 0: A runs 0-5 (15 ms left) and rejoins the tail behind B and C.',
              'So the walk continues: B 5-9 (4 < 5, done at 9), C 9-14 (preempted with 1 ms left), A 14-19 (preempted with 10 ms left), C 19-20 (done), then A alone: 20-25, 25-30 (done).',
              'Now read the completions: B at 9, C at 20, A at 30 — the short jobs finish EARLIER than under FCFS (24 and 30), the long one LATER (30 against 20).',
              'Check the identities bar by bar: A\u2019s slices 5 + 5 + 5 + 5 = 20 ms, C\u2019s 5 + 1 = 6 ms, B\u2019s 4 ms; waits A 10, B 5, C 14, and wait + burst = turnaround: 30, 9, 20.',
              'Hence the averages: wait $(10 + 5 + 14)/3 = 29/3 \\approx 9.67$ ms, turnaround $(30 + 9 + 20)/3 = 59/3 \\approx 19.67$ ms — with first responses 0, 5 and 9 ms, every job answered within one round.',
            ],
            answer:
              'Seven bars; completions B 9, C 20, A 30; average wait 29/3 ≈ 9.67 ms; average turnaround 59/3 ≈ 19.67 ms; responses 0, 5, 9 ms.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A fresh trio, designed for this exercise: X = 12 ms, Y = 5 ms, Z = 7 ms, all arriving at 0 in the order X, Y, Z. Price it under FCFS and under round robin with q = 4 ms. What does an interactive user feel, and what does the batch job pay?',
            solution: [
              'Take the FCFS walk first: X 0-12, Y 12-17, Z 17-24 — waits 0, 12, 17 (average $29/3 \\approx 9.67$ ms), turnarounds 12, 17, 24 (average $53/3 \\approx 17.67$ ms), first responses 0, 12, 17 ms.',
              'So seed the circular queue X, Y, Z with q = 4: X 0-4 (8 left), Y 4-8 (1 left), Z 8-12 (3 left), X 12-16 (4 left), Y 16-17 (done), Z 17-20 (done), X 20-24 (done).',
              'Now read the completions: Y at 17, Z at 20, X at 24 — and check the bars: X ran 4 + 4 + 4 = 12 ms, Y 4 + 1 = 5 ms, Z 4 + 3 = 7 ms.',
              'Check the ledger: waits X 12, Y 12, Z 13 — each wait plus burst gives the turnarounds 24, 17, 20; the averages are $37/3 \\approx 12.33$ ms of wait and $61/3 \\approx 20.33$ ms of turnaround.',
              'Hence the trade: first responses fell from 0, 12, 17 to 0, 4, 8 — the interactive feel arrives inside the first round — while the batch job X stretches from 12 ms to 24 ms end-to-end. Round robin buys responsiveness with the long job\u2019s completion time.',
            ],
            answer:
              'FCFS: average wait 29/3 ≈ 9.67 ms, responses 0, 12, 17 ms · RR-4: average wait 37/3 ≈ 12.33 ms, responses 0, 4, 8 ms, X stretched to 24 ms.',
          },
          {
            q: 'The quantum dial: your entire burst census is the flagship\u2019s {4 ms, 6 ms, 20 ms}, and the candidates are q = 2, q = 5, q = 60. Apply the quantum trade and the 80-percent rule: what does each candidate collapse into, and which one is the honest middle?',
            solution: [
              'Take q = 60 first: 60 exceeds every burst, so the timer never fires mid-burst — the walk is literally A 0-20, B 20-24, C 24-30, which IS the FCFS schedule. A very large quantum degenerates round robin into FCFS, and the convoy returns.',
              'So take q = 2 at the other end: the timer must carve A into ten 2 ms slices, C into three, B into two — fifteen timer-driven slices with a switch between each pair, and the switch overhead begins to dominate the walk.',
              'Now q = 5 in the middle: A needs four slices, C two, B one — seven slices, and every job is answered inside the first round, with first responses 0, 5, 9 ms.',
              'Check the 80-percent rule on this census: bursts shorter than the quantum — q = 2 catches none of the three, q = 5 catches only B (one in three), q = 60 catches all three. A three-burst teaching census cannot literally satisfy an 80-percent target, because the rule is stated for REAL burst histograms — the exponential census of 3.1, where short bursts dominate.',
              'Hence q = 5 is the only candidate in the honest middle: q = 60 is FCFS in a costume, q = 2 is a switch storm — and on a real histogram you would set q just past the burst length that 80 percent of the census falls under.',
            ],
            answer:
              'q = 60 collapses to the FCFS walk; q = 2 drowns in fifteen timer-driven slices; q = 5 is the honest middle (responses 0, 5, 9 ms).',
            figures: [
              {
                caption:
                  'The quantum trade: a far-too-small quantum saws the flagship into slivers separated by switch overhead; a far-too-large quantum (q = 60 ms) never interrupts a burst and reproduces the FCFS schedule exactly — the convoy returns; the honest middle (q = 5 ms) is the seven-bar walk of section 6, with every job answered inside one round. The dial-setting guide: 80 percent of CPU bursts should be shorter than the quantum.',
                svg: os32QuantumTradeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 33 — part-os33-a.ts ====================

function os33FeedbackLadderSvg(): string {
  const queue = (y: number, name: string, algo: string): string =>
    `<rect x="90" y="${y}" width="380" height="74" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>` +
    `<text x="104" y="${y + 32}" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${name}</text>` +
    `<text x="104" y="${y + 52}" font-size="12.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${algo}</text>`
  const cellS = (y: number): string =>
    `<rect x="260" y="${y + 23}" width="40" height="28" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>` +
    `<text x="280" y="${y + 42}" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">S</text>`
  const cellAnon = (y: number): string =>
    `<rect x="316" y="${y + 23}" width="40" height="28" rx="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>` +
    `<circle cx="328" cy="${y + 37}" r="2" fill="#94a3b8"/><circle cx="336" cy="${y + 37}" r="2" fill="#94a3b8"/><circle cx="344" cy="${y + 37}" r="2" fill="#94a3b8"/>`
  const cellL = (y: number): string =>
    `<rect x="372" y="${y + 23}" width="40" height="28" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>` +
    `<text x="392" y="${y + 42}" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">L</text>`
  return `<svg viewBox="0 0 780 372" role="img" aria-label="Multilevel feedback ladder with three queues: Q0 round-robin with a 5 ms quantum, Q1 round-robin with a 10 ms quantum, Q2 FCFS. The long 20 ms job L sinks down the right-hand demotion channel as it exhausts quanta; the starved 4 ms interactive job S ages up the left-hand promotion channel, one rung per 30 ms of waiting. New jobs enter Q0, and the highest non-empty queue dispatches to the CPU." font-family="ui-sans-serif, system-ui, sans-serif">
  ${queue(42, 'Q0', 'RR · quantum 5 ms')}
  ${queue(158, 'Q1', 'RR · quantum 10 ms')}
  ${queue(274, 'Q2', 'FCFS · drains last')}
  ${cellS(42)}${cellAnon(42)}${cellL(42)}
  ${cellS(158)}${cellAnon(158)}${cellL(158)}
  ${cellS(274)}${cellAnon(274)}${cellL(274)}
  <line x1="240" y1="12" x2="240" y2="30" stroke="#64748b" stroke-width="2"/>
  <polygon points="240,40 234,28 246,28" fill="#64748b"/>
  <text x="252" y="22" font-size="12" fill="#64748b">new jobs enter Q0</text>
  <line x1="280" y1="156" x2="280" y2="132" stroke="#334155" stroke-width="2"/>
  <polygon points="280,120 274,132 286,132" fill="#334155"/>
  <line x1="392" y1="120" x2="392" y2="146" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="392,158 386,146 398,146" fill="#7c3aed"/>
  <text x="110" y="141" font-size="12" fill="#334155">ages 30 ms more — up to Q0</text>
  <text x="404" y="141" font-size="12" fill="#7c3aed">quantum 5 expired — demote</text>
  <line x1="280" y1="272" x2="280" y2="248" stroke="#334155" stroke-width="2"/>
  <polygon points="280,236 274,248 286,248" fill="#334155"/>
  <line x1="392" y1="236" x2="392" y2="260" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="392,270 386,258 398,258" fill="#7c3aed"/>
  <text x="110" y="257" font-size="12" fill="#334155">ages 30 ms — up to Q1</text>
  <text x="404" y="257" font-size="12" fill="#7c3aed">quantum 10 expired — demote</text>
  <line x1="470" y1="190" x2="580" y2="190" stroke="#d97706" stroke-width="2"/>
  <polygon points="590,190 578,184 578,196" fill="#d97706"/>
  <text x="526" y="180" text-anchor="middle" font-size="12" fill="#d97706">dispatch</text>
  <rect x="592" y="156" width="174" height="70" rx="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="679" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">CPU</text>
  <text x="679" y="202" text-anchor="middle" font-size="12" fill="#64748b">the highest non-empty</text>
  <text x="679" y="218" text-anchor="middle" font-size="12" fill="#64748b">queue dispatches</text>
</svg>`
}

function os33CfsTreeSvg(): string {
  const black = (x: number, y: number, v: string, name: string): string =>
    `<circle cx="${x}" cy="${y}" r="26" fill="#1e293b" stroke="#1e293b" stroke-width="1.5"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">${v}</text>` +
    `<text x="${x}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#64748b">${name}</text>`
  const red = (x: number, y: number, v: string, name: string): string =>
    `<circle cx="${x}" cy="${y}" r="26" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${v}</text>` +
    `<text x="${x}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#64748b">${name}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="1.5"/>`
  return `<svg viewBox="0 0 760 400" role="img" aria-label="Red-black tree of six runnable tasks keyed by vruntime 4, 6, 10, 15, 20 and 30 in accounted milliseconds. The leftmost task, vruntime 4, is ringed in orange as the next to run. A legend marks black nodes, red nodes and the pick. Beneath the tree, a min_vruntime axis advances monotonically to the right and never retreats." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="20" text-anchor="middle" font-size="12.5" fill="#059669">ordered by vruntime — in-order: 4 · 6 · 10 · 15 · 20 · 30</text>
  <circle cx="572" cy="30" r="6" fill="#1e293b"/>
  <text x="584" y="34" font-size="12" fill="#059669">black node</text>
  <circle cx="572" cy="48" r="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
  <text x="584" y="52" font-size="12" fill="#059669">red node</text>
  <circle cx="572" cy="66" r="6" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <text x="584" y="70" font-size="12" fill="#059669">leftmost = the pick</text>
  ${edge(390, 64, 225, 152)}
  ${edge(390, 64, 555, 152)}
  ${edge(225, 152, 140, 240)}
  ${edge(225, 152, 310, 240)}
  ${edge(555, 152, 640, 240)}
  ${black(390, 64, '15', 'T4')}
  ${red(225, 152, '6', 'T2')}
  ${black(555, 152, '20', 'T5')}
  ${black(140, 240, '4', 'T1')}
  ${black(310, 240, '10', 'T3')}
  ${red(640, 240, '30', 'T6')}
  <circle cx="140" cy="240" r="32" fill="none" stroke="#7c3aed" stroke-width="2.5"/>
  <line x1="170" y1="260" x2="235" y2="293" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="246,298 232,292 236,306" fill="#7c3aed"/>
  <rect x="250" y="300" width="310" height="36" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="405" y="323" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">the pick — smallest vruntime runs next</text>
  <text x="60" y="354" font-size="12" fill="#d97706">min_vruntime — the monotone floor: it tracks the system’s progress and never retreats</text>
  <line x1="60" y1="368" x2="692" y2="368" stroke="#d97706" stroke-width="2"/>
  <polygon points="700,368 688,362 688,374" fill="#d97706"/>
  <circle cx="140" cy="368" r="4" fill="#7c3aed"/>
  <text x="152" y="386" font-size="12" fill="#334155">the floor sits with the leftmost task</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 3.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson32: Lesson = {
  id: 'os-algorithm-census-gantt',
  number: '3.2',
  title: 'The Algorithm Census with Gantt Arithmetic',
  concepts: ['the flagship workload: A 20, B 4, C 6 ms, priced on every algorithm', 'FCFS 44/3 with the convoy witness 14/3', 'SJF optimality and its clairvoyance caveat', 'the SRTF remaining-time rule and the preemption witness', 'the priority trio with starvation and the aging cure', 'RR-5 29/3 with the quantum trade and the 80-percent rule', 'the census table: one workload, three honest prices'],
  objectives: ['draw a Gantt chart — the who-ran-when picture — for any algorithm in the census', 'compute waits, turnarounds and averages from the walk', 'show the convoy effect with one clever reordering', 'decide when SRTF switches and when it does not', 'apply the aging rule to a starving priority', 'choose a quantum against the trade honestly'],
  prerequisites: ['os-the-criteria-defined-honestly', 'os-the-process-concept', 'os-the-manager-layer-and-its-illusions'],
  sources: ['cs-os-osc10e-ch5', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks32a, ...blocks32b, ...blocks32c],
}

