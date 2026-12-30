import type { Block, Lesson } from '../../src/data/library/types'
export const blocks31a: Block[] = [
  {
    kind: 'para',
    text: "Chapter 2 ended with a crowd and a door. Picture a playground with one swing. Only one child can swing at a time. Everyone else stands in line, and each child holds a little card about themselves. The line is the **ready queue** — the line of processes waiting for their turn. Each card is a **process control block**: a whole process folded up and waiting, with its memory map, its register image, its open files, its hopes. The door is the ready→running edge in the process state diagram — the one crossing that turns a parked process into the process. This chapter owns that door. On a single CPU core, only one process can run at a time. Every other runnable process must wait until the core is free and can be rescheduled. So the **operating system**, manager of the most contested resource in the machine, must keep answering the manager's hardest question: who runs next?",
  },
  {
    kind: 'para',
    text: "Why does this question matter so much? Wasted time — and wasted time is money. The objective of **multiprogramming** is to have some process running at all times, to maximize **CPU utilization** — the fraction of time the CPU spends busy. A process executes until it must wait — typically for the completion of some I/O request — and in a simple computer system the CPU then just sits idle. All that waiting time is wasted; no useful work gets done. Multiprogramming turns the waste into work. Several processes are kept in memory at one time. Whenever one process has to wait, the operating system takes the CPU away from that process and gives the CPU to another. The pattern continues for the life of the system: every time one process has to wait, another can take over use of the core. On a multicore system, the same idea of keeping the CPU busy is extended to all the processing cores on the machine.",
  },
  {
    kind: 'para',
    text: "It would be lovely if 'who runs next?' were one question. It is not. Ask it for throughput — completed work per second — and one answer comes back. Ask it for the interactive user tapping a key and waiting for the screen to answer, and a different answer comes back. Ask it for the overnight batch job that simply wants to finish, and a third comes back. The criteria — the rules we judge by — pull in different directions. Until those criteria are named, honestly and with their costs attached, no algorithm can be chosen, defended, or even meaningfully compared. This lesson does the naming. Lessons 3.2 and 3.3 will do the pricing.",
  },
  {
    kind: 'para',
    text: "One terminology honesty before we go further. On modern operating systems it is kernel-level **threads** — not processes — that are in fact being scheduled by the operating system. A thread is a small worker living inside a process. The terms process scheduling and thread scheduling are nevertheless used interchangeably, and we follow the convention of saying process when discussing the general ideas. Likewise, a process executes on a core of the CPU; when we say a process is chosen to run on the CPU, we mean on one of its cores. The worked material of this chapter assumes a single processing core. That is the cleanest laboratory in which the criteria can be watched, without multiprocessor noise.",
  },
  {
    kind: 'para',
    text: "First, though, look at what is actually being scheduled. A process does not 'run' in one solid block from arrival to exit. Picture a child's playground day: swing a while, stop for a drink, swing again, stop again, over and over. Process execution consists of a cycle of CPU execution and I/O wait. It begins with a **CPU burst** — a stretch of running on the CPU. That is followed by an **I/O burst** — a stretch of waiting for input or output to finish. Then another CPU burst, then another I/O burst, and so on — until, eventually, the final CPU burst ends with a system request to terminate execution. The figure below draws the cycle for one process. It also insets the honest census of burst lengths: a histogram whose shape will quietly organize everything this chapter does.",
  },
  {
    kind: 'figure',
    caption:
      "The CPU-I/O burst cycle. One process alternates CPU bursts (solid green) with I/O bursts (dashed orange), beginning and ending with CPU work. The inset histogram gives the measured census of CPU-burst durations — an exponential-looking curve in which short bursts dominate and long ones are rare.",
    svg: os31BurstCycleSvg(),
  },
  {
    kind: 'para',
    text: "Read the figure horizontally and you see a life: arrive, compute, wait on a device, compute again, leave. Read it statistically — the inset — and you see the population. Bursts are not alike, and short ones overwhelmingly outnumber long ones: most turns are quick, and a few kids hog the swing for ages. The next sections name the judges first — the criteria, and the direction each pushes — and only then return to read that histogram honestly. The scheduler's whole strategy hangs on its shape.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this chapter sits at the center of the course',
    text: "Almost every computer resource is scheduled before use: memory is handed out in pages, disks are served from queues, networks share their wires by protocol. The CPU is simply the most contested of these resources. So its scheduling sits at the center of operating-system design. Every other subsystem's performance is filtered through whoever was holding the core when it mattered.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'CPU scheduling',
        def: "The operating-system function that selects, whenever the CPU can change hands, which process from the ready queue is allocated the core next — and disciplines the taking and giving of it.",
      },
      {
        term: 'CPU burst',
        def: "An interval during which a process executes instructions on the CPU before it must stop and wait — one stretch of swinging.",
      },
      {
        term: 'I/O burst',
        def: "An interval during which a process waits for the completion of an I/O operation — off the core, in the waiting state. The drink break.",
      },
      {
        term: 'ready queue',
        def: "The line of runnable processes — their PCBs — waiting for the CPU. It is not necessarily first-in, first-out: it may be implemented as a FIFO queue, a priority queue, a tree, or simply an unordered linked list.",
      },
      {
        term: 'PCB',
        def: "Process control block — the kernel's record of a process: its state, its registers, its memory map. The PCB is the actual thing that gets lined up in the ready queue — the card in the line.",
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The Five Judges, Named Honestly',
  },
  {
    kind: 'para',
    text: "Suppose you must choose between two scheduling algorithms. How do you choose? Try a little game. Two shops sell cookies, and you may keep only one scorecard. Which scorecard you pick changes which shop wins. Scheduling is the same. Different CPU-scheduling algorithms have different properties, and the choice of a particular algorithm may favor one class of processes over another — the batch farm and the interactive desktop are not judged by the same yardstick. Worse, the yardstick itself is contested. Many criteria have been suggested for comparing scheduling algorithms, and which characteristics are used for the comparison can make a substantial difference in which algorithm is judged best. So the criteria come first. Each is named here honestly — with the direction it pushes and the cost it quietly hides.",
  },
  {
    kind: 'para',
    text: "**CPU utilization.** Judge one: we want to keep the CPU as busy as possible. Think of the swing: a busy swing does its job; an empty swing is waste. Conceptually, utilization can range from 0 to 100 percent. In a real system, it should range from about 40 percent — a lightly loaded system — to about 90 percent, a heavily loaded one. Utilization is the number multiprogramming exists to raise. An idle core is pure waste. The whole apparatus of ready queues, schedulers and dispatchers is a machine for converting one process's waits into another process's work. How do you peek at it? The standard window on utilization is the top command on Linux, macOS, and UNIX systems, which reports the fraction of each core's time spent doing useful work.",
  },
  {
    kind: 'para',
    text: "**Throughput.** Judge two: if the CPU is busy executing processes, then work is being done — but how much? Count the finished cookies. One measure of work is the number of processes that are completed per time unit, called **throughput**. On a system of long processes, that rate may be one process over several seconds. On a system of short transactions, it may be tens of processes per second. Now notice the honesty hiding in that pair. Throughput says nothing about how fair or how responsive those completions were. A scheduler can often buy throughput by favoring long CPU-bound runs — fewer switches, less overhead. That is exactly the wrong move for an interactive system.",
  },
  {
    kind: 'para',
    text: "**Turnaround time.** Judge three: from the point of view of a particular process, the important criterion is how long it takes to execute that process. Ask a child: how long from joining the line to all done? The interval from the time of submission of a process to the time of completion is the **turnaround time** — and it decomposes exactly. Turnaround is the sum of the periods spent waiting in the ready queue, executing on the CPU, and doing I/O. Hold that decomposition. It is the lever of the whole chapter, and Illustration 1 below works it number by number.",
  },
  {
    kind: 'formula',
    name: 'Turnaround identity',
    latex: 'T_{\\text{turnaround}} = T_{\\text{waiting}} + T_{\\text{executing}} + T_{\\text{I/O}}',
    note: "From submission to completion, in three pieces: waiting in the ready queue, executing on the CPU, and doing I/O — and only the first piece answers to the scheduler.",
  },
  {
    kind: 'para',
    text: "**Waiting time.** Judge four — and here is the honest center of the census. The CPU-scheduling algorithm does not affect the amount of time a process spends executing. It does not affect the time it spends doing I/O either. It affects only the amount of time that a process spends waiting in the ready queue. Waiting time is the sum of those ready-queue periods. It is like a teacher who can only choose who goes next, and how long each child waits in line. Whatever else an algorithm promises, this is the only dial it actually turns. That is why, when lesson 3.2 prices the algorithms on our own workloads, the measure of comparison will be the average waiting time.",
  },
  {
    kind: 'para',
    text: "**Response time.** Judge five: in an interactive system, turnaround is not even the right dream. Why? You tap a key and want to see something start happening — not the whole job finished. Often a process can produce some output fairly early and can continue computing new results while previous results are being shown to the user. So we measure the time from the submission of a request until the first response is produced. That measure — **response time** — is the time it takes to start responding, not the time it takes to output the response. The distinction is the classic exam trap, and it deserves its underline: first response, not last.",
  },
  {
    kind: 'equation',
    latex: 'T_{\\text{response}} = t_{\\text{first response}} - t_{\\text{submission}}',
    note: "The clock stops at the FIRST response — when responding starts, not when the whole output is done.",
  },
  {
    kind: 'figure',
    caption:
      "The criteria panel: five judges, two directions. CPU utilization and throughput are gauges pushed up (orange chips); turnaround, waiting and response are pushed down (teal chips). The footnote band carries the variance honesty — for interactive systems, low variance in response time beats a lower average: a steady answer beats a sometimes-faster one.",
    svg: os31CriteriaPanelSvg(),
  },
  {
    kind: 'table',
    caption: 'The criteria census, one line per judge.',
    head: ['Criterion', 'Measures', 'The honest definition', 'Direction'],
    rows: [
      [
        'CPU utilization',
        'core busyness',
        '0 to 100 percent in concept; about 40 (lightly loaded) to 90 (heavily loaded) percent in a real system',
        'maximize',
      ],
      [
        'throughput',
        'completed work',
        'processes completed per time unit — one per several seconds for long processes, tens per second for short transactions',
        'maximize',
      ],
      [
        'turnaround time',
        "one process's whole life",
        'submission → completion: the sum of the waiting, executing and I/O periods',
        'minimize',
      ],
      [
        'waiting time',
        'the movable part',
        'the sum of the periods spent in the ready queue — the only part the algorithm moves',
        'minimize',
      ],
      [
        'response time',
        'interactivity',
        'submission of a request until the FIRST response — start responding, not finish outputting',
        'minimize',
      ],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. One turnaround, taken apart into its pieces',
    steps: [
      "Take a process submitted at $t = 0$. It waits $3$ ms in the ready queue, runs $4$ ms, waits $5$ ms on a device, waits $7$ ms in the ready queue again, then runs a final $6$ ms and exits.",
      "So, its executing time is $4 + 6 = 10$ ms of CPU work — no scheduling policy can touch it.",
      "Now, its I/O time is $5$ ms of device wait — just as untouchable. The algorithm cannot make a disk spin faster.",
      "Check the waiting: $3 + 7 = 10$ ms, all of it in the ready queue — the only part of this life that any scheduling algorithm can move.",
      "Hence the turnaround is $10 + 10 + 5 = 25$ ms. Of that, $15$ ms (executing plus I/O) is the algorithm-proof floor: even a perfect scheduler could squeeze the waiting to zero and still need $15$ ms.",
    ],
    answer:
      "Turnaround $= 10 + 10 + 5 = 25$ ms — waiting $10$, executing $10$, I/O $5$. The floor no scheduler can beat is $15$ ms; the other $10$ ms is negotiable.",
  },
  {
    kind: 'para',
    text: "Five judges, then — and notice how readily they quarrel. Try to raise utilization by batching long CPU-bound bursts, and response time gets poisoned. Try to minimize response time with lots of switching, and the core's cycles are spent on switch overhead — throughput gets dented. The panel is real. Every algorithm in lesson 3.2 will be priced against all five gauges at once, not against one.",
  },
  {
    kind: 'heading',
    text: 'Which Way Do We Push Each Judge?',
  },
  {
    kind: 'para',
    text: "The judges are named, so the directions can be said plainly. It is desirable to maximize CPU utilization and throughput, and to minimize turnaround time, waiting time, and response time. Two go up; three go down. In most cases, we optimize the average measure. But here is the honesty: 'average' is a choice, not a law. Under some circumstances, we prefer to optimize the minimum or maximum value rather than the average. To guarantee that all users get good service, for example, we may want to minimize the maximum response time — to make the system's worst moment tolerable, not just its average moment pleasant.",
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'MAXIMIZE — CPU utilization: keep the core busy.',
      'MAXIMIZE — throughput: processes completed per time unit.',
      'MINIMIZE — turnaround time: submission to completion.',
      'MINIMIZE — waiting time: the only part the scheduler moves.',
      'MINIMIZE — response time: submission to the first response.',
    ],
  },
  {
    kind: 'para',
    text: "And one more honesty — the deepest one in the census. Investigators have suggested that for interactive systems — a PC desktop or laptop — it is more important to minimize the variance in response time than to minimize the average response time. In playground words: a swing that comes free in about the same time every time beats one that is often quick but sometimes makes you wait forever. A system with reasonable and predictable response time may be considered more desirable than a system that is faster on the average but is highly variable. Predictable beats occasionally-fast. Your brain builds a model of a machine that answers in about the same time every time. And a machine that is usually instant but sometimes silent feels broken. One honest admission: little work has been done on CPU-scheduling algorithms that minimize variance. It is a live gap in the field. The feedback designs of lesson 3.3 will brush against it without curing it.",
  },
  {
    kind: 'derivation',
    title: 'Two systems, one average',
    statement:
      "Two candidate systems are each measured over three requests. System A delivers response times of 10, 10 and 10 ms; system B delivers 6, 10 and 14 ms. Show that the averages agree and the tempers do not — then say which one an interactive user prefers.",
    steps: [
      {
        label: 'Average',
        formula: '\\bar{T}_A = \\bar{T}_B = 10\\ \\text{ms}',
        explanation: 'Both means come to ten milliseconds. By the average alone, you cannot tell the two systems apart.',
      },
      {
        label: 'Spread',
        formula: '(10-6)^{2} + 0^{2} + (14-10)^{2} = 16 + 0 + 16 = 32',
        explanation: 'System B misses its own average by four milliseconds at each end. Squaring the misses keeps the plus and the minus from cancelling.',
      },
      {
        label: 'Variance',
        formula: '\\frac{32}{3} \\approx 10.67',
        explanation: 'Shared over the three samples, system B carries a variance of about ten and two-thirds squared milliseconds. System A carries zero.',
      },
      {
        label: 'Verdict',
        formula: '0 < 10.67',
        explanation: 'Same average, different temper: A is predictable, B is occasionally fast and occasionally slow.',
      },
    ],
    result:
      "The averages tie at $10$ ms and the variances do not — $0$ for A against $\\frac{32}{3} \\approx 10.67$ for B — so the interactive user prefers A. Predictable beats occasionally-fast.",
  },
  {
    kind: 'para',
    text: "One more law falls out of the census, and it governs everything that follows. Because the algorithm moves only waiting time, the whole coming census of algorithms — first-come-first-served, shortest-job-first, round-robin, priority — is really a census of ways to move waiting around. And we need one single number to compare them by. So we follow the book's own honest simplification. An accurate illustration of scheduling should involve many processes, each a sequence of several hundred CPU bursts and I/O bursts. For simplicity, the worked examples of lesson 3.2 consider only one CPU burst per process, measured in milliseconds, and the measure of comparison is the average waiting time. When you meet a Gantt chart in the next lesson, you are watching that simplification work. A whole life is squeezed down to one burst, so the arithmetic fits on a page.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: "The scheduler's lever",
    text: "A CPU-scheduling algorithm cannot change the time a process spends executing or doing I/O. It moves only the ready-queue waiting time. Every promise any scheduling algorithm has ever made is, strictly, a promise about waiting. In five-year-old words: the teacher cannot make the swing game longer, and she cannot shorten the drink break. All she can choose is who stands in line, and for how long.",
  },
  {
    kind: 'para',
    text: "So the panel is seated: five criteria, two directions, one variance footnote, one lever. What is still missing before any algorithm can be judged? The raw material — what the workload actually looks like between arrival and exit. That is the burst cycle's census, and we take it up next.",
  },
]

// ==================== seat 31 — part-os31-b.ts ====================

function os31TurnaroundSvg(): string {
  const X = (t: number) => 90 + t * 22.4
  const segs: Array<[number, number, string, string, string]> = [
    [0, 3, '#d97706', '0.22', 'wait 3'],
    [3, 7, '#2563eb', '0.16', 'CPU 4'],
    [7, 12, '#059669', '0.15', 'I/O 5'],
    [12, 19, '#d97706', '0.22', 'wait 7'],
    [19, 25, '#2563eb', '0.16', 'CPU 6'],
  ]
  const bars = segs
    .map(([t0, t1, c, op, label]) => {
      const cx = ((X(t0) + X(t1)) / 2).toFixed(1)
      return `<rect x="${X(t0).toFixed(1)}" y="104" width="${((t1 - t0) * 22.4).toFixed(1)}" height="40" rx="3" fill="${c}" fill-opacity="${op}" stroke="${c}" stroke-width="1.5"/>
  <text x="${cx}" y="96" text-anchor="middle" font-size="12" fill="${c === '#d97706' ? '#d97706' : c === '#2563eb' ? '#1e293b' : '#334155'}">${label}</text>`
    })
    .join('')
  const ticks = [0, 3, 7, 12, 19, 25]
    .map(
      (t) =>
        `<line x1="${X(t).toFixed(1)}" y1="150" x2="${X(t).toFixed(1)}" y2="156" stroke="#d97706" stroke-width="1.2"/>
  <text x="${X(t).toFixed(1)}" y="170" text-anchor="middle" font-size="12" fill="#64748b">${t}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 800 252" role="img" aria-label="One process's turnaround ledger: a 25 millisecond timeline coloured amber for ready-queue waiting, green for CPU execution and teal for I/O, with the three sums and the 25 millisecond total shown below." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="ta-arwA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker>
  </defs>
  <text x="400" y="24" text-anchor="middle" font-size="13" fill="#1e293b">one process's ledger — turnaround decomposed</text>
  <rect x="60" y="38" width="14" height="12" fill="#d97706" fill-opacity="0.22" stroke="#d97706" stroke-width="1.2"/>
  <text x="80" y="48" font-size="12" fill="#1e293b">waiting in ready queue (movable)</text>
  <rect x="300" y="38" width="14" height="12" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.2"/>
  <text x="320" y="48" font-size="12" fill="#1e293b">executing on CPU</text>
  <rect x="452" y="38" width="14" height="12" fill="#059669" fill-opacity="0.15" stroke="#059669" stroke-width="1.2"/>
  <text x="472" y="48" font-size="12" fill="#1e293b">doing I/O</text>
  ${bars}
  <circle cx="86" cy="124" r="4" fill="#d97706"/>
  <text x="78" y="128" text-anchor="end" font-size="12" fill="#1e293b">submit</text>
  <text x="664" y="120" font-size="12" fill="#1e293b">done at 25</text>
  ${ticks}
  <line x1="80" y1="150" x2="700" y2="150" stroke="#d97706" stroke-width="1.5" marker-end="url(#ta-arwA)"/>
  <text x="706" y="146" font-size="12" fill="#64748b">time (ms)</text>
  <rect x="90" y="186" width="170" height="26" rx="13" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text x="175" y="203" text-anchor="middle" font-size="12" fill="#1e293b">waiting = 3 + 7 = 10</text>
  <rect x="276" y="186" width="182" height="26" rx="13" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="367" y="203" text-anchor="middle" font-size="12" fill="#1e293b">executing = 4 + 6 = 10</text>
  <rect x="474" y="186" width="90" height="26" rx="13" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="519" y="203" text-anchor="middle" font-size="12" fill="#1e293b">I/O = 5</text>
  <rect x="580" y="186" width="190" height="26" rx="13" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="675" y="203" text-anchor="middle" font-size="12" font-weight="bold" fill="#7c3aed">turnaround = 25 ms</text>
  <text x="90" y="236" font-size="12.5" fill="#dc2626">the scheduler moves ONLY the two amber periods — 10 ms of a 25 ms life</text>
</svg>`
}

function os31PreemptCensusSvg(): string {
  return `<svg viewBox="0 0 800 352" role="img" aria-label="The preempt census drawn on the process state model: ready, running, waiting and exit nodes, with the dispatch edge and four numbered circumstances — running to waiting and exit force a decision, while running to ready by interrupt and waiting to ready by completion offer a genuine choice acted on only by preemptive schedulers." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="pc-arwG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/></marker>
    <marker id="pc-arwO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker>
    <marker id="pc-arwT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/></marker>
  </defs>
  <text x="400" y="26" text-anchor="middle" font-size="13" fill="#1e293b">when may the scheduler act? — the four circumstances</text>
  <circle cx="170" cy="130" r="34" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="170" y="135" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">ready</text>
  <circle cx="450" cy="130" r="34" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="450" y="135" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">running</text>
  <circle cx="300" cy="290" r="34" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="300" y="295" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">waiting</text>
  <rect x="624" y="104" width="92" height="52" rx="12" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
  <text x="670" y="135" text-anchor="middle" font-size="13" font-weight="bold" fill="#7c3aed">exit</text>
  <line x1="206" y1="130" x2="412" y2="130" stroke="#2563eb" stroke-width="2" marker-end="url(#pc-arwG)"/>
  <text x="309" y="122" text-anchor="middle" font-size="12" fill="#2563eb">dispatch</text>
  <text x="309" y="146" text-anchor="middle" font-size="12" fill="#059669">the edge ch.2 drew</text>
  <path d="M 416 112 C 380 74, 220 74, 184 112" fill="none" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#pc-arwO)"/>
  <text x="300" y="66" text-anchor="middle" font-size="12" fill="#7c3aed">② interrupt — timer</text>
  <line x1="430" y1="160" x2="326" y2="262" stroke="#059669" stroke-width="1.8" marker-end="url(#pc-arwT)"/>
  <text x="430" y="196" font-size="12" fill="#334155">① I/O request</text>
  <line x1="274" y1="262" x2="196" y2="164" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#pc-arwO)"/>
  <text x="160" y="222" text-anchor="middle" font-size="12" fill="#7c3aed">③ I/O completes</text>
  <line x1="486" y1="130" x2="618" y2="130" stroke="#2563eb" stroke-width="2" marker-end="url(#pc-arwG)"/>
  <text x="552" y="122" text-anchor="middle" font-size="12" fill="#2563eb">④ terminate</text>
  <rect x="60" y="310" width="330" height="30" rx="15" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="225" y="330" text-anchor="middle" font-size="12" fill="#1e293b">① running→waiting · ④ exit — decision FORCED</text>
  <rect x="410" y="310" width="360" height="30" rx="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="590" y="330" text-anchor="middle" font-size="12" fill="#1e293b">② interrupt · ③ I/O done — choice, only if PREEMPTIVE</text>
</svg>`
}

export const blocks31b: Block[] = [
  {
    kind: 'heading',
    text: 'The Shape of the Work — the CPU-I/O Burst Cycle',
  },
  {
    kind: 'para',
    text: "Go back to the timeline figure from the opening, now that the judges are seated. Process execution is a cycle of CPU execution and I/O wait. It begins with a CPU burst, is followed by an I/O burst, then another CPU burst, then another I/O burst, and so on — until the final CPU burst ends with the request to terminate. Nothing new so far. But the opening picture only teased a question: how are those bursts handed out? The distribution, it turns out, is the single most useful empirical fact in the chapter.",
  },
  {
    kind: 'para',
    text: "The durations of CPU bursts have been measured extensively. They vary greatly, from process to process and from computer to computer. But they tend to follow a frequency curve like the inset in the opening figure — a curve generally characterized as exponential or hyperexponential, with a large number of short CPU bursts and a small number of long ones. That shape is not just a pretty picture. It is the empirical license for the entire strategy of favoring short work. If bursts were spread evenly across their range, or if long bursts dominated, the short-process-first reasoning that powers half the algorithms in this chapter would buy almost nothing.",
  },
  {
    kind: 'para',
    text: "The census has two recurring characters. An **I/O-bound** program typically has many short CPU bursts — it touches the core lightly and often, in the gaps between device waits. It is the child who hops off every few seconds for a drink. A **CPU-bound** program might have a few long CPU bursts — it takes the core and holds it. It is the child who climbs on and will not come down until the game is done. This distribution can be important when implementing a CPU-scheduling algorithm. A policy tuned for a world of short bursts — the interactive desktop — must coexist, on the same kernel, with a policy sensible for long ones — the batch farm. The scheduler serves both populations at once, whether it likes it or not.",
  },
  {
    kind: 'para',
    text: "Why does 'short bursts dominate' translate into strategy? Because of overlap. Watch two children: one swings, one drinks at the fountain — when the swinger hops off, someone else can swing while the first drinks. Every time a process finishes a CPU burst and leaves for a device, the core is free for someone else while the device grinds away on the first process's behalf. The more often short bursts finish and hand the core over, the more often devices and CPU are busy simultaneously. Utilization climbs on both sides of the machine. So a scheduler that favors short bursts is betting on the common case the histogram guarantees. The bet pays in throughput, in utilization, and — because short interactive work stops queueing behind long work — in response time too.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Reading the burst histogram honestly',
    steps: [
      "Take the histogram's two facts as given. Burst durations have been measured extensively. The frequency curve is exponential-shaped — a large number of short CPU bursts, a small number of long ones.",
      "So, when the scheduler picks which burst to favor, the odds are on short. In a population dominated by short bursts, finishing short work first serves the common case, not the rare one.",
      "Now, the payoff: finishing short bursts early sends processes to their device waits sooner. More devices overlap with the core. More processes complete per unit of wall-clock time. Utilization rises on both sides.",
      "Check the danger: a policy that always favors short bursts can starve the rare long burst. The CPU-bound job needing seconds of core time may wait indefinitely while short arrivals keep cutting in line.",
      "Hence the chapter's standing tension: favor short bursts for overlap and response, without starving the long ones. Lesson 3.2's round-robin will price that tension, and lesson 3.3's multilevel feedback queues will engineer around it.",
    ],
    answer:
      "The histogram licenses favoring short bursts — the common case. It also warns: that license starves the long ones unless the design steps in.",
  },
  {
    kind: 'para',
    text: "Now zoom out from one burst to one whole life. Take the whole timeline of a single process and classify every period it spends: amber for waiting in the ready queue, green for executing on the CPU, teal for doing I/O. The classified strip is the process's ledger — its little accounting book. And the ledger's total is exactly the turnaround time of the criteria census: the identity, drawn. The figure below is the ledger of Illustration 1's very process. Two amber waiting periods of 3 and 7 ms. Two green executing periods of 4 and 6 ms. One teal I/O period of 5 ms. A 25 ms life — and only the amber is negotiable.",
  },
  {
    kind: 'figure',
    caption:
      "One process's ledger, drawn. Waiting periods (amber, 3 + 7 ms), executing periods (green, 4 + 6 ms) and one I/O period (teal, 5 ms) sum to the 25 ms turnaround — and only the amber periods answer to the scheduler.",
    svg: os31TurnaroundSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Favor short — feed long',
    text: "Every early-finishing short burst is one more chance for a waiting process to take the core while some device grinds away on someone else's behalf. That is how a bias toward short bursts buys device overlap. The cost of the bias? The long bursts left standing in line. So feed the long ones too. That is why favor-short-feed-long becomes the design mantra of the multilevel feedback queues in lesson 3.3.",
  },
  {
    kind: 'para',
    text: "This histogram is also why lesson 3.2's census has the shape it has. Shortest-job-first is the histogram's favorite son — provably optimal for average waiting time, and just as provably dependent on burst lengths the future does not hand out. Round-robin's quantum is a bet on where the bulk of the curve lies. Too small a quantum, and the switches eat the work. Too large, and the system forgets it was interactive. Priority scheduling imports the histogram's logic by hand, and the multilevel feedback queues of lesson 3.3 turn it into machinery. When you meet each algorithm, ask one question: which fact of this figure is it exploiting?",
  },
  {
    kind: 'heading',
    text: 'When Is the Scheduler Allowed to Act? — the Preempt Census',
  },
  {
    kind: 'para',
    text: "The criteria say what to want. Nothing yet says when the scheduler is even allowed to act. The answer comes straight off the process state diagram of chapter 2. Every circumstance in which the CPU can change hands is an edge of that diagram. And the ready→running edge we have been calling the dispatch is the crossing this chapter disciplines. CPU-scheduling decisions may take place under four circumstances, and the census is worth memorizing verbatim:",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'When a process switches from the running state to the waiting state — for example, as the result of an I/O request or an invocation of wait() for the termination of a child process.',
      'When a process switches from the running state to the ready state — for example, when an interrupt occurs (the timer, most often).',
      'When a process switches from the waiting state to the ready state — for example, at the completion of I/O.',
      'When a process terminates.',
    ],
  },
  {
    kind: 'para',
    text: "Now comes the fork in the census. For circumstances 1 and 4 there is no choice in terms of scheduling. The CPU is being released outright — by a block or by an exit. So a new process, if one exists in the ready queue, must be selected; the only question is which. For circumstances 2 and 3, there is a choice. The scheduler may let the current process keep running, or it may switch to another. That difference — forced selection versus genuine option — is the whole of the preempt distinction. On the swing: a child who walks away forces a new pick; a child who stays leaves the teacher a choice.",
  },
  {
    kind: 'para',
    text: "When scheduling takes place only under circumstances 1 and 4, the scheme is **nonpreemptive** — the book also says **cooperative**. Once the CPU has been allocated to a process, the process keeps the CPU until it releases it, either by terminating or by switching to the waiting state. Every burst runs to its end. Nobody tugs the child off the swing; the child hops off when ready. Otherwise the scheme is **preemptive**: the scheduler may also act on 2 and 3. It may yank the core away from a running process at an interrupt, or reassess the queue the moment a waiter becomes ready. The teacher may ring the bell mid-turn. The industry's verdict on which to ship is close to total: virtually all modern operating systems — Windows, macOS, Linux, and UNIX — use preemptive scheduling algorithms.",
  },
  {
    kind: 'table',
    caption: 'The preempt census: which circumstances force a decision, and which merely offer one.',
    head: ['Circumstance', 'Example trigger', 'Is there a choice?', 'The scheduler may act'],
    rows: [
      [
        '1 · running → waiting',
        'an I/O request; wait() for a child',
        'no — the CPU is being released',
        'always — even a nonpreemptive policy must select here',
      ],
      [
        '2 · running → ready',
        'an interrupt (the timer)',
        'yes — keep running or switch',
        'only if the policy is preemptive',
      ],
      [
        '3 · waiting → ready',
        'an I/O completion',
        'yes — keep running or switch',
        'only if the policy is preemptive',
      ],
      [
        '4 · exit',
        'the process terminates',
        'no — the CPU is being released',
        'always — even a nonpreemptive policy must select here',
      ],
    ],
  },
  {
    kind: 'figure',
    caption:
      "The preempt census on the state model of 2.1: the dispatch edge (ready → running) and the four circumstances in which the CPU can change hands. Circumstances 1 (running → waiting) and 4 (exit) force a decision; circumstances 2 (interrupt) and 3 (I/O completion) offer a genuine choice — and only a preemptive scheduler acts on it.",
    svg: os31PreemptCensusSvg(),
  },
  {
    kind: 'para',
    text: "The heartbeat of a preemptive system is the **timer interrupt**. Think of a school bell that rings every few minutes. Hardware ticks at a fixed rhythm. Each tick raises an interrupt. The interrupt moves the running process from running back to ready — circumstance 2 — and hands the scheduler a decision point it did nothing to request. Without the timer, preemption would have to wait for the process itself to block or exit. That is precisely the cooperative world. With it, the kernel owns the tempo: no process can hold the core longer than one tick past its slice without the operating system getting a vote.",
  },
  {
    kind: 'para',
    text: "Preemption is not free, and the census is honest about the price list. The gain is responsiveness: a long CPU-bound burst cannot hold the core hostage while interactive processes pile up behind it. The costs are two. First, overhead. Every involuntary switch pays the dispatcher's bill — context switch, mode switch, jump — before a single useful instruction of the next process runs. The section below names that bill precisely. Second, and more dangerous: shared data. Consider two processes that share data. While one process is updating the data, it is preempted so that the second process can run. The second process then tries to read the data, which are in an inconsistent state — half old, half new. That is a **race condition** — and it is chapter 4's problem, synchronization, named here and not solved here.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The price of the yank',
    text: "A process is halfway through updating a shared structure when the timer interrupt fires. The scheduler yanks the core away and hands it to a second process. The second process reads the half-updated structure and acts on nonsense. Nothing the second process did was wrong. The preemption was the mistake. Chapter 4 exists to make such moments impossible — this chapter only names them.",
  },
  {
    kind: 'para',
    text: "Preemption reaches even into the kernel's own kitchen. During the processing of a system call, the kernel may be busy with an activity on behalf of a process — changing important kernel data, I/O queues for instance. What happens if the process is preempted in the middle of those changes, and the kernel or a device driver then needs to read or modify the same structure? Chaos ensues. Hence two kernel designs. A **nonpreemptive kernel** will not context-switch while kernel structures are mid-change. It waits for a system call to complete or for a process to block. That keeps the kernel simple — but it is a poor execution model for real-time computing, where tasks must complete within a given time frame. A **preemptive kernel** may switch anywhere, and therefore requires mechanisms such as **mutex locks** to guard shared kernel data — chapter 4's tools, again. Most modern operating systems are now fully preemptive when running in kernel mode. And because interrupts can occur at any time and cannot always be ignored — input would be lost, output overwritten — the few sections of code that must not be interrupted disable interrupts at entry and re-enable them at exit. Such sections are short and rare.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Repeat marks — the preempt census',
    text: "On the GATE CSE (S8) and UGC NET (U5) exam lines, the census of four circumstances is a repeat mark. The classic framing: under which circumstances is there a choice? The answer: circumstances 2 and 3 — and only a preemptive policy exploits that choice. Watch the bait: an option claiming a nonpreemptive scheduler reacts to a timer interrupt.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'preemptive scheduling',
        def: "A policy under which the scheduler may act not only at running→waiting and exit, but also when a process is switched from running to ready (an interrupt) or from waiting to ready (a completion).",
      },
      {
        term: 'nonpreemptive (cooperative) scheduling',
        def: "Scheduling only when a process releases the CPU by blocking or terminating. Once allocated, a process keeps the CPU until it gives it up, and every burst runs to its end.",
      },
      {
        term: 'timer interrupt',
        def: "The periodic hardware interrupt that ends a time slice and moves the running process to ready — circumstance 2, and the heartbeat of preemption.",
      },
      {
        term: 'race condition',
        def: "Concurrent access to shared data whose outcome depends on timing — the price of preempting a process mid-update. Chapter 4 owns the cure; this lesson only names it.",
      },
    ],
  },
  {
    kind: 'para',
    text: "So the scheduler's freedom now has a census of its own: two moments that always force a decision, two more that only a preemptive policy exploits, and a price list attached to every exploitation. One character remains. Who actually carries the core across the dispatch edge? The dispatcher — and it charges a latency for the service.",
  },
]

// ==================== seat 31 — part-os31-c.ts ====================

function os31DispatcherWalkSvg(): string {
  return `<svg viewBox="0 0 800 296" role="img" aria-label="The dispatcher's walk: P0 executes in user mode, its state is saved into PCB0, the dispatch-latency band covers the context switch, mode switch and jump, then P1's state is restored from PCB1 and P1 executes — the band is pure overhead." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="dw-arwA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker>
  </defs>
  <text x="400" y="26" text-anchor="middle" font-size="13" fill="#1e293b">the dispatcher's walk — giving the core to the chosen process</text>
  <rect x="70" y="64" width="210" height="32" rx="4" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.5"/>
  <text x="175" y="56" text-anchor="middle" font-size="12" fill="#1e293b">P0 executing — user mode</text>
  <rect x="520" y="64" width="210" height="32" rx="4" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.5"/>
  <text x="625" y="56" text-anchor="middle" font-size="12" fill="#1e293b">P1 executing — user mode</text>
  <line x1="290" y1="40" x2="290" y2="240" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <line x1="510" y1="40" x2="510" y2="240" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="400" y="50" text-anchor="middle" font-size="12" fill="#059669">kernel mode</text>
  <text x="400" y="80" text-anchor="middle" font-size="12" fill="#1e293b">save state into PCB0</text>
  <rect x="330" y="88" width="140" height="28" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text x="400" y="106" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">PCB0</text>
  <rect x="320" y="128" width="160" height="48" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="400" y="148" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#7c3aed">dispatch latency</text>
  <text x="400" y="166" text-anchor="middle" font-size="12" fill="#7c3aed">pure overhead</text>
  <text x="400" y="194" text-anchor="middle" font-size="12" fill="#1e293b">restore state from PCB1</text>
  <rect x="330" y="202" width="140" height="28" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
  <text x="400" y="220" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">PCB1</text>
  <line x1="284" y1="80" x2="324" y2="80" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <line x1="400" y1="116" x2="400" y2="126" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <line x1="400" y1="176" x2="400" y2="188" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <path d="M 472 216 C 500 196, 508 140, 516 102" fill="none" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <text x="400" y="258" text-anchor="middle" font-size="12" fill="#1e293b">the dispatcher's duties: ① switch context ② switch to user mode ③ jump to the saved spot</text>
  <text x="400" y="278" text-anchor="middle" font-size="12" fill="#059669">1.2's mode transitions are paid here — during the band, no user instruction runs</text>
</svg>`
}

export const blocks31c: Block[] = [
  {
    kind: 'heading',
    text: 'The Dispatcher — Handing Over the Core',
  },
  {
    kind: 'para',
    text: "Through all of this, a quiet division of labor has been hiding in the words. The scheduler decides. Someone else delivers. The **dispatcher** is the module that gives control of the CPU to the process chosen by the CPU scheduler. If the scheduler is the teacher squinting at the line, the dispatcher is the helper who walks the child to the swing. And the helper's trip, unlike the teacher's decision, is not free.",
  },
  {
    kind: 'para',
    text: "The helper's job list has exactly three duties, and you have met every one of them earlier in this book. Read them slowly — the next paragraph prices them:",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Switching context from one process to another — saving the current process\u2019s state into its PCB and restoring the chosen process\u2019s state from its PCB (the mechanics of 2.1\u2019s context switch).',
      'Switching to user mode — the mode transition 1.2 tallied; the kernel must leave supervisor mode before the user program may run.',
      'Jumping to the proper location in the user program — resuming at the saved spot, not restarting from the beginning.',
    ],
  },
  {
    kind: 'para',
    text: "The dispatcher should be as fast as possible, because it is invoked during every context switch — no exceptions, no batching. The time it takes for the dispatcher to stop one process and start another running is the **dispatch latency**, and the figure below draws its anatomy. P0 is executing. It is stopped, and its state is saved into PCB0. While the switch machinery grinds, no useful user instruction executes. Then P1's state is restored from PCB1, the mode is switched, the jump is made — and P1 runs. The amber band in the middle is pure overhead, paid on every handover the policy demands. A preemptive policy pays it more often. That is the overhead half of preemption's bill from the census above.",
  },
  {
    kind: 'figure',
    caption:
      "The dispatcher's walk. P0 executes until the switch; its state is saved into PCB0, and after the dispatch-latency band — context switch, switch to user mode, jump — P1's state is restored from PCB1 and P1 executes. The band is pure overhead: no user instruction runs during it.",
    svg: os31DispatcherWalkSvg(),
  },
  {
    kind: 'algorithm',
    title: 'dispatch(next) — the courier\u2019s four moves',
    lines: [
      { code: 'dispatch(next):', note: 'the scheduler has already chosen; the dispatcher delivers' },
      { code: '    save the running process\u2019s state into its PCB', note: 'context switch, first half' },
      { code: '    restore next\u2019s state from its PCB', note: 'context switch, second half' },
      { code: '    switch the CPU to user mode', note: 'the mode transition 1.2 priced' },
      { code: '    jump to the saved location in next\u2019s program', note: 'resume — do not restart' },
    ],
    note: 'Every line of this walk is dispatch latency; nothing in it executes a user instruction.',
  },
  {
    kind: 'para',
    text: "How often does this walk happen? Often enough that the operating system ships instruments for counting it. On Linux, the system-wide number of context switches can be read with the vmstat command, sampled over one-second intervals. The kernel also exposes per-process counts through the /proc file system, in each process's status entry. And the distinction those counters draw is the preempt census again, wearing different clothes. A **voluntary context switch** occurs when a process has given up control of the CPU because it requires a resource that is currently unavailable — blocking for I/O, circumstance 1. A **nonvoluntary context switch** occurs when the CPU has been taken away from a process — its time slice has expired, or a higher-priority process has arrived, circumstance 2. On a healthy interactive machine both kinds flow constantly. On a struggling one, a climbing nonvoluntary count is the pulse of a scheduler yanking the core around.",
  },
  {
    kind: 'para',
    text: "Two honest closes on the courier. First, dispatch latency is a tax with no product: no user instruction runs during it. So the dispatcher is engineered lean, and the quantum trade you will meet in lesson 3.2 — slice too small and the switch overhead dominates the work, slice too large and the system forgets it was interactive — is really a bet about this latency's size. Second, everything in this lesson is kernel territory, but the same five criteria govern every user-level scheduling decision too: thread-pool sizing, task ordering, fairness in a server. The Java-side craft of that concurrency belongs to Java Programming. We name the boundary and let that course build on this one.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'dispatcher',
        def: "The module that gives control of the CPU to the process chosen by the CPU scheduler: context switch, switch to user mode, jump into the user program.",
      },
      {
        term: 'dispatch latency',
        def: 'The time it takes for the dispatcher to stop one process and start another running — the whole save-restore-mode-jump walk, during which no user instruction executes.',
      },
      {
        term: 'voluntary context switch',
        def: "A switch the process asked for: it gave up the CPU because a resource it needs is unavailable — blocking for I/O. Circumstance 1 of the preempt census.",
      },
      {
        term: 'nonvoluntary context switch',
        def: "A switch imposed on the process: the CPU was taken away — a time slice expired, or a higher-priority process arrived. Circumstance 2 of the preempt census.",
      },
    ],
  },
  {
    kind: 'heading',
    text: 'A Panel of Judges — the Honest Close',
  },
  {
    kind: 'para',
    text: "Stand back and the lesson's shape is a courtroom. The five criteria are a panel of judges, not a single referee. CPU utilization and throughput are pushed up. Turnaround, waiting and response are pushed down. And the judges disagree with one another more often than they agree. An algorithm that wins on average waiting time can lose on response variance. A policy that maximizes utilization by batching long CPU-bound work can quietly wreck the interactive user's afternoon. No algorithm wins every gauge at once. That is the honest reason the next lesson is a census of algorithms rather than a coronation of one.",
  },
  {
    kind: 'para',
    text: "Take stock of what is now owned, precisely. The five criteria with their honest definitions and directions, from utilization's 40-to-90 percent real band to response time's first-response subtlety. The variance honesty: predictable beats occasionally-fast, and algorithms that minimize variance are barely researched. The lever honesty: only ready-queue waiting moves, so every scheduling promise is a promise about waiting. The workload's shape: an exponential-looking burst histogram dominated by short bursts — many and tiny for I/O-bound programs, few and long for CPU-bound ones. The preempt census: circumstances 1 and 4 always force a decision; 2 and 3 only offer one; a preemptive policy exploits the offer at the price of switch overhead and shared-data races. And the dispatcher, whose save-restore-mode-jump walk charges dispatch latency on every handover.",
  },
  {
    kind: 'para',
    text: "Lesson 3.2 walks the algorithm census and prices each defendant on this panel — first-come-first-served and its convoy problem, shortest-job-first and its clairvoyance problem, round-robin and its quantum problem, priority scheduling and its starvation problem — all on our own workloads. Lesson 3.3 goes further: the multilevel feedback queues that turn the burst histogram into machinery, and the different road Linux actually took — fairness by accounting in the Completely Fair Scheduler. Chapter 4 will return to collect the races we named; chapter 5's deadlocks wait just beyond it. For now the panel is seated, the ground rules are read aloud, and the first defendant is at the door.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this seat serves the exam lines',
    text: "The GATE CSE (S8) and UGC NET (U5) lines are live for this chapter. From this lesson, the repeat marks are the criteria definitions — especially response time's first-response subtlety and waiting time's ready-queue-only honesty — and the preempt census. Lesson 3.2's Gantt arithmetic and the quantum trade are the next lesson's repeat marks.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement about waiting time is the honest one?',
        options: [
          'The interval from the submission of a process to its completion.',
          'The sum of the periods a process spends waiting in the ready queue — the only component the scheduling algorithm can move.',
          'The time from the submission of a request until the first response is produced.',
          'The sum of the periods spent executing on the CPU and doing I/O.',
          'The number of processes completed per time unit.',
        ],
        answer: 1,
        explain:
          "Waiting time is the sum of the ready-queue periods. A scheduling algorithm cannot change the time a process spends executing, nor the time it spends doing I/O — so waiting is the only dial it turns. Option 0 defines turnaround time. Option 2 defines response time. Option 3 names exactly the algorithm-proof part of turnaround (executing plus I/O) — the part no scheduler can move. Option 4 defines throughput. One more trap worth flagging: device waits belong to the I/O term, not to waiting time. Waiting time counts the ready queue only.",
      },
      {
        q: 'Response time, defined honestly, is —',
        options: [
          'the interval from submission of a process to its completion.',
          'the total time a process spends waiting for its I/O devices.',
          'the time it takes to output the entire response to the user.',
          'the number of processes completed per time unit.',
          'the time from the submission of a request until the first response is produced — the time to start responding, not the time to finish outputting it.',
        ],
        answer: 4,
        explain:
          "Response time is measured to the FIRST response. A process can often produce some output fairly early and keep computing while the earlier results are displayed, so the honest clock stops when responding starts. Option 0 is turnaround time — the whole-life measure. Option 1 is only the I/O component of turnaround. Option 2 is the classic trap: response time is the time it takes to start responding, not the time it takes to output the response. Option 3 is throughput — a system-wide rate, not a per-request latency.",
      },
      {
        q: 'Conceptually, CPU utilization ranges from 0 to 100 percent. What is the banked honest range in a real system?',
        options: [
          '0 to 10 percent — most machines are mostly idle anyway.',
          '10 to 30 percent, because interrupts consume the rest.',
          '50 to 100 percent — a core must never rest below half.',
          'About 40 percent in a lightly loaded system to about 90 percent in a heavily loaded one.',
          'Exactly 100 percent — anything less is a configuration bug.',
        ],
        answer: 3,
        explain:
          "The measured honesty is a band of about 40 to 90 percent. A lightly loaded real system drifts down toward the 40 percent floor. A heavily loaded one approaches 90 percent. The last sliver goes to unavoidable waits and switch overhead. The 0-to-100 percent range is the conceptual envelope, not the observed band. Options 0, 1 and 2 invent bands the census does not contain. Option 4 is fantasy — no real system sustains 100 percent, because processes must sometimes wait for I/O no matter how clever the policy is.",
      },
      {
        q: 'Under which pair of circumstances does the scheduler genuinely have a CHOICE — so that it acts only if the policy is preemptive?',
        options: [
          'When a process switches from running to ready (an interrupt), and when a process switches from waiting to ready (an I/O completion).',
          'When a process switches from running to waiting, and when a process terminates.',
          'Only when a process terminates.',
          'Whenever the ready queue happens to be nonempty.',
          'At every instruction boundary, since the core is always free to reassess.',
        ],
        answer: 0,
        explain:
          "Circumstances 2 and 3 — running to ready by an interrupt, and waiting to ready by an I/O completion — leave the current process perfectly runnable. The scheduler may either keep it or switch. That choice is exercised only by a preemptive policy. Option 1 names circumstances 1 and 4, in which the CPU is being released outright and a selection is FORCED — even a nonpreemptive scheduler must pick there. Option 2 is one forced case alone. Options 3 and 4 invent freedoms the census does not grant. A nonempty ready queue is not a scheduling opportunity. Instruction boundaries are not decision points — only the four state-switch circumstances are.",
      },
      {
        q: 'What is the dispatcher, honestly?',
        options: [
          'The algorithm that decides which process in the ready queue runs next.',
          'The data structure that implements the ready queue itself.',
          'The module that gives control of the CPU to the process chosen by the scheduler — context switch, switch to user mode, jump into the user program.',
          'The interrupt handler that ends a time slice and forces a requeue.',
          'The device driver that completes outstanding I/O requests.',
        ],
        answer: 2,
        explain:
          "The dispatcher is the courier, not the chooser. It switches context from one process to another, switches the CPU to user mode, and jumps to the proper location in the user program — and the time this whole walk takes is the dispatch latency. Option 0 describes the CPU scheduler, the decision-maker the dispatcher serves. Option 1 confuses the courier with the queue it reads from — and the ready queue need not even be a queue, since it may be a priority queue or a tree. Options 3 and 4 are real kernel actors, but neither of them hands the core to the chosen process.",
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
            q: 'State the five criteria of the CPU-scheduling census, each with its honest definition and its optimization direction. Which two are pushed up, and which three are pushed down?',
            solution: [
              "Take the census in order. CPU utilization: keep the CPU as busy as possible — conceptually 0 to 100 percent, in a real system about 40 to 90 percent. Push it UP.",
              "So, throughput: the number of processes completed per time unit — one process over several seconds for long processes, tens per second for short transactions. Push it UP.",
              "Now, turnaround time: the interval from submission of a process to its completion, the sum of the waiting, executing and I/O periods. Push it DOWN.",
              "Check waiting time: the sum of the periods spent in the ready queue — the only component the algorithm moves. Push it DOWN.",
              "Hence response time: the time from the submission of a request until the first response is produced — the time to start responding, not to output it. Push it DOWN.",
            ],
            answer: 'Up: utilization and throughput. Down: turnaround, waiting, response.',
          },
          {
            q: 'The preempt census lists four circumstances in which a scheduling decision may take place. Classify each: does it force a decision, or merely offer a choice? On which class does a nonpreemptive policy act?',
            solution: [
              "Take the four in census order: 1 — a process switches from running to waiting (an I/O request, or a wait() for a child's termination); 2 — running to ready (an interrupt, most often the timer); 3 — waiting to ready (an I/O completion); 4 — the process terminates.",
              "So, circumstances 1 and 4 release the CPU outright. If the ready queue is nonempty, a new process must be selected — the decision is forced, and every policy acts on it.",
              "Now, circumstances 2 and 3 leave the current process runnable. The scheduler may keep it or switch — a genuine choice, not an obligation.",
              "Check the fork: a nonpreemptive (cooperative) policy schedules only under 1 and 4, running each burst to its end. A preemptive policy also exploits 2 and 3.",
              "Hence the industry's verdict: virtually all modern operating systems — Windows, macOS, Linux, UNIX — are preemptive.",
            ],
            answer: 'Forced: 1 and 4. Choice: 2 and 3. Nonpreemptive policies act only on the forced pair.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A process is submitted at time 0. It waits 9 ms in the ready queue, executes 4 ms, waits 4 ms for a device, waits 5 ms in the ready queue again, executes a final 2 ms, and terminates. Decompose its turnaround time, and give the algorithm-proof floor.',
            solution: [
              "Take the ledger in order: ready-queue waiting of $9$ ms, executing of $4$ ms, device I/O of $4$ ms, ready-queue waiting of $5$ ms, executing of $2$ ms.",
              "So, the waiting time is $9 + 5 = 14$ ms — all of it in the ready queue, the only part any scheduling algorithm can move.",
              "Now, the executing time is $4 + 2 = 6$ ms and the I/O time is $4$ ms — both algorithm-proof, by the lever honesty.",
              "Check with the turnaround identity: $T_{\\text{turnaround}} = 14 + 6 + 4 = 24$ ms.",
              "Hence the floor: not even a perfect scheduler could finish this process before its executing-plus-I/O total, $6 + 4 = 10$ ms — the other $14$ ms is negotiable.",
            ],
            answer: 'Waiting 14 ms, executing 6 ms, I/O 4 ms; turnaround 24 ms; the algorithm-proof floor is 10 ms.',
          },
          {
            q: "Order the dispatcher's three duties, state what dispatch latency measures, and explain why 1.2's mode-transition cost is part of the bill.",
            solution: [
              "Take the walk in order. The scheduler has already chosen. The dispatcher first switches context — saving the running process's state into its PCB and restoring the chosen process's state from its PCB.",
              "So, second, it switches the CPU to user mode — the supervisor-to-user transition whose mechanics and price chapter 1.2 tallied.",
              "Now, third, it jumps to the proper location in the user program — resuming at the saved spot rather than restarting from the beginning.",
              "Check the definition: dispatch latency is the time it takes for the dispatcher to stop one process and start another running — the whole walk, during which no user instruction executes.",
              "Hence the mode transition is unavoidable bill, not garnish. The kernel cannot hand the core to user code without leaving kernel mode. So 1.2's transition cost is paid on every single dispatch.",
            ],
            answer:
              'Duties: context switch, switch to user mode, jump to the saved location. Dispatch latency = the time to stop one process and start another; the mode switch is inside that window on every dispatch.',
            figures: [
              {
                caption:
                  "The dispatcher's walk for this exercise: P0 executing, state saved into PCB0, the dispatch-latency band (context switch, mode switch, jump), then P1 restored from PCB1 and executing — the band is pure overhead.",
                svg: os31DispatcherWalkSvg(),
              },
            ],
          },
          {
            q: 'A core is observed busy for 6 seconds out of a 10-second window. Compute the utilization, locate it against the banked real-system band, and name the standard command-line window on utilization.',
            solution: [
              "Take the definition: utilization is the fraction of time the core spends doing useful work — here $6$ seconds of useful work in a $10$-second window.",
              "So, the utilization is $6/10 = 60$ percent.",
              "Now, locate it: the banked band for a real system runs from about 40 percent (lightly loaded) to about 90 percent (heavily loaded). So 60 percent sits inside the band — lightly-to-moderately loaded territory.",
              "Check the instrument: the standard window on utilization is the top command on Linux, macOS, and UNIX systems.",
              "Hence the reading: this core is neither starving nor saturated. Just remember — utilization alone says nothing about whether the interactive users were happy, which is exactly the panel's point.",
            ],
            answer: '60 percent; inside the 40-to-90 percent real band; the top command.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Two interactive systems are measured over three requests each. System A delivers response times of 10, 10 and 10 ms; system B delivers 3, 10 and 17 ms. Both averages are 10 ms. Which system do interactive users prefer, and why? Compute the variance of B.',
            solution: [
              "Take the averages first: $\\bar{T}_A = (10 + 10 + 10)/3 = 10$ ms and $\\bar{T}_B = (3 + 10 + 17)/3 = 10$ ms — indistinguishable by the mean.",
              "So, examine the spread: B deviates by $-7$, $0$ and $+7$ ms from its own average, while A never deviates at all.",
              "Now, the variance of B: $((-7)^{2} + 0^{2} + 7^{2})/3 = (49 + 0 + 49)/3 = 98/3$, about $32.67$ squared milliseconds — against A's $0$.",
              "Check the census: for interactive systems, it is more important to minimize the variance in response time than the average. A system with reasonable and predictable response time is more desirable than one that is faster on the average but highly variable.",
              "Hence the verdict: users prefer A — predictable beats occasionally-fast, even at identical averages.",
            ],
            answer: 'System A: same 10 ms average, but variance 0 against B\u2019s $98/3 \\approx 32.67$.',
          },
          {
            q: 'A colleague proposes a fully nonpreemptive kernel for a real-time controller. Using the preempt census, the kernel-design honesty and the dispatcher\u2019s walk, argue precisely why the proposal is poor for real-time computing — and name the cost the preemptive alternative must pay.',
            solution: [
              "Take the census: in a nonpreemptive kernel, scheduling happens only when a process switches from running to waiting or terminates. The kernel waits for a system call to complete or for a process to block before any context switch.",
              "So, a real-time task that becomes ready (circumstance 3, an I/O completion) cannot preempt whatever is running. It must wait for the current process to release the core voluntarily.",
              "Now, the real-time failure: real-time tasks must complete within a given time frame. A policy that runs every burst to its end offers no bound on that wait — the worst case is the longest system call in the system.",
              "Check the design honesty: the preemptive kernel is the alternative — it may switch at an interrupt (circumstance 2), so the ready task is dispatched within a bounded delay. But it must guard shared kernel data with mechanisms such as mutex locks, because preempting mid-update leaves structures inconsistent (chapter 4's races).",
              "Hence the trade: the preemptive kernel buys bounded responsiveness at the price of synchronization machinery and more frequent dispatch latency — the save-restore-mode-jump walk of the figure, paid on every yank.",
            ],
            answer:
              'A nonpreemptive kernel offers no response bound (it waits for voluntary release); a preemptive kernel buys the bound with mutex-protected kernel data and more frequent dispatch latency.',
            figures: [
              {
                caption:
                  "The dispatcher's walk for this exercise: every preemption — voluntary or not — pays the save-into-PCB, restore-from-PCB, mode-switch and jump bill before the next user instruction runs.",
                svg: os31DispatcherWalkSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 32 — part-os32-a.ts ====================

function os32GanttLadderSvg(): string {
  const X = (t: number) => 170 + 20 * t
  const names = ['A', 'B', 'C']
  const panels: {
    label: string
    barY: number
    segs: [number, number, string][]
    ticks: number[]
    waits: [number, number][][]
    totals: string[]
    avg: string
  }[] = [
    {
      label: 'FCFS · order A, B, C',
      barY: 80,
      segs: [[0, 20, 'A'], [20, 24, 'B'], [24, 30, 'C']],
      ticks: [0, 20, 24, 30],
      waits: [[], [[0, 20]], [[0, 24]]],
      totals: ['wait 0 ms', 'wait 20 ms', 'wait 24 ms'],
      avg: 'average wait 44/3 ≈ 14.67 ms',
    },
    {
      label: 'SJF · shortest burst first',
      barY: 222,
      segs: [[0, 4, 'B'], [4, 10, 'C'], [10, 30, 'A']],
      ticks: [0, 4, 10, 30],
      waits: [[[0, 10]], [], [[0, 4]]],
      totals: ['wait 10 ms', 'wait 0 ms', 'wait 4 ms'],
      avg: 'average wait 14/3 ≈ 4.67 ms',
    },
    {
      label: 'RR · quantum q = 5 ms',
      barY: 364,
      segs: [
        [0, 5, 'A'], [5, 9, 'B'], [9, 14, 'C'], [14, 19, 'A'],
        [19, 20, 'C'], [20, 25, 'A'], [25, 30, 'A'],
      ],
      ticks: [0, 5, 9, 14, 19, 20, 25, 30],
      waits: [[[5, 14], [19, 20]], [[0, 5]], [[0, 9], [14, 19]]],
      totals: ['wait 10 ms', 'wait 5 ms', 'wait 14 ms'],
      avg: 'average wait 29/3 ≈ 9.67 ms',
    },
  ]
  let s =
    '<svg viewBox="0 0 880 504" role="img" aria-label="Gantt ladder for the workload A 20 ms, B 4 ms, C 6 ms, all arriving at 0. FCFS bars A 0-20, B 20-24, C 24-30 with average wait 14.67 ms. SJF bars B 0-4, C 4-10, A 10-30 with average wait 4.67 ms. Round robin with quantum 5 ms bars A 0-5, B 5-9, C 9-14, A 14-19, C 19-20, A 20-25, A 25-30 with average wait 9.67 ms. Shaded strips mark each process waiting time.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">One workload, three walks — the Gantt ladder</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#059669">flagship workload: A = 20 ms · B = 4 ms · C = 6 ms · all arrive at 0 · one millisecond = 20 px</text>'
  for (const p of panels) {
    s += `<text x="10" y="${p.barY - 6}" font-size="12" font-weight="bold" fill="#334155">${p.label}</text>`
    for (const seg of p.segs) {
      const t0 = seg[0]
      const t1 = seg[1]
      const nm = seg[2]
      s += `<rect x="${X(t0)}" y="${p.barY}" width="${(t1 - t0) * 20}" height="26" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
      s += `<text x="${X((t0 + t1) / 2)}" y="${p.barY + 18}" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">${nm}</text>`
    }
    for (const t of p.ticks) {
      s += `<line x1="${X(t)}" y1="${p.barY + 26}" x2="${X(t)}" y2="${p.barY + 32}" stroke="#d97706" stroke-width="1"/>`
      s += `<text x="${X(t)}" y="${p.barY + 44}" text-anchor="middle" font-size="11" fill="#64748b">${t}</text>`
    }
    p.waits.forEach((iv: [number, number][], i: number) => {
      const sy = p.barY + 50 + i * 16
      s += `<text x="162" y="${sy + 10}" text-anchor="end" font-size="11" font-weight="bold" fill="#334155">${names[i]}</text>`
      for (const gap of iv) {
        s += `<rect x="${X(gap[0])}" y="${sy}" width="${(gap[1] - gap[0]) * 20}" height="13" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/>`
      }
      s += `<text x="778" y="${sy + 10}" font-size="11" font-weight="bold" fill="#7c3aed">${p.totals[i]}</text>`
    })
    s += `<text x="770" y="${p.barY + 102}" text-anchor="end" font-size="12" font-weight="bold" fill="#7c3aed">${p.avg}</text>`
  }
  s += '<line x1="10" y1="202" x2="870" y2="202" stroke="#94a3b8" stroke-width="1"/>'
  s += '<line x1="10" y1="344" x2="870" y2="344" stroke="#94a3b8" stroke-width="1"/>'
  s +=
    '<rect x="170" y="482" width="16" height="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s +=
    '<text x="192" y="491" font-size="11" fill="#1e293b">running bar — the Gantt chart</text>'
  s +=
    '<rect x="370" y="482" width="16" height="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/>'
  s +=
    '<text x="392" y="491" font-size="11" fill="#1e293b">waiting strip — the ready-queue gaps</text>'
  s += '</g></svg>'
  return s
}

function os32ConvoyPanelSvg(): string {
  const X = (t: number) => 170 + 20 * t
  let s =
    '<svg viewBox="0 0 880 392" role="img" aria-label="The convoy effect: the workload A 20 ms, B 4 ms, C 6 ms in arrival order A, B, C gives average wait 14.67 ms; reordered B, C, A gives average wait 4.67 ms — a cut by a factor of 22/7, about 3.1.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">The convoy effect — the same three jobs, two arrival orders</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#059669">flagship workload: A = 20 ms · B = 4 ms · C = 6 ms · all arrive at 0</text>'
  s +=
    '<text x="10" y="74" font-size="12" font-weight="bold" fill="#dc2626">order A, B, C — the big job first</text>'
  const top: [number, number, string][] = [[0, 20, 'A'], [20, 24, 'B'], [24, 30, 'C']]
  for (const seg of top) {
    s += `<rect x="${X(seg[0])}" y="80" width="${(seg[1] - seg[0]) * 20}" height="28" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="99" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const t1: [number, number][] = [[0, 170], [20, 570], [24, 650], [30, 770]]
  for (const tk of t1) {
    s += `<line x1="${tk[1]}" y1="108" x2="${tk[1]}" y2="114" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${tk[1]}" y="127" text-anchor="middle" font-size="11" fill="#64748b">${tk[0]}</text>`
  }
  s +=
    '<text x="170" y="146" font-size="11.5" fill="#dc2626">A waits 0 ms · B waits 20 ms · C waits 24 ms</text>'
  s +=
    '<rect x="170" y="158" width="270" height="30" rx="4" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>'
  s +=
    '<text x="305" y="178" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">average wait 44/3 ≈ 14.67 ms</text>'
  s += '<line x1="305" y1="192" x2="305" y2="214" stroke="#d97706" stroke-width="2"/>'
  s += '<polygon points="305,222 298,210 312,210" fill="#d97706"/>'
  s +=
    '<text x="322" y="210" font-size="11" fill="#d97706">same three jobs · one reorder</text>'
  s +=
    '<text x="10" y="248" font-size="12" font-weight="bold" fill="#334155">order B, C, A — the shorts go first</text>'
  const bot: [number, number, string][] = [[0, 4, 'B'], [4, 10, 'C'], [10, 30, 'A']]
  for (const seg of bot) {
    s += `<rect x="${X(seg[0])}" y="254" width="${(seg[1] - seg[0]) * 20}" height="28" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="273" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const t2: [number, number][] = [[0, 170], [4, 250], [10, 370], [30, 770]]
  for (const tk of t2) {
    s += `<line x1="${tk[1]}" y1="282" x2="${tk[1]}" y2="288" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${tk[1]}" y="301" text-anchor="middle" font-size="11" fill="#64748b">${tk[0]}</text>`
  }
  s +=
    '<text x="170" y="320" font-size="11.5" fill="#334155">B waits 0 ms · C waits 4 ms · A waits 10 ms</text>'
  s +=
    '<rect x="170" y="330" width="270" height="30" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s +=
    '<text x="305" y="350" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">average wait 14/3 ≈ 4.67 ms</text>'
  s +=
    '<text x="170" y="382" font-size="12.5" fill="#1e293b">the convoy effect: one reorder, no faster hardware — the average wait cut by 22/7 ≈ 3.1 times</text>'
  s += '</g></svg>'
  return s
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 3.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson31: Lesson = {
  id: 'os-the-criteria-defined-honestly',
  number: '3.1',
  title: 'The Criteria, Defined Honestly',
  concepts: ['the five criteria: utilization, throughput, turnaround, waiting, response', 'the optimization directions: maximize two, minimize three', 'the variance honesty: predictable beats occasionally-fast for interactive systems', 'the CPU-I/O burst cycle: short bursts dominate the histogram', 'the preempt census: when the scheduler may act', 'the dispatcher and its latency', 'the scheduler’s lever: only the ready-queue waiting time moves'],
  objectives: ['define each criterion honestly with its exact window', 'say which way each one is pushed — up or down', 'take a turnaround apart into its pieces', 'read the burst histogram and say what it means for scheduling', 'sort each scheduling moment into forced or by choice', 'price the dispatcher on its mode-switch work'],
  prerequisites: ['os-the-process-concept', 'os-system-calls-kernel-versus-user', 'os-unit-2-completion-review'],
  sources: ['cs-os-osc10e-ch5', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks31a, ...blocks31b, ...blocks31c],
}

