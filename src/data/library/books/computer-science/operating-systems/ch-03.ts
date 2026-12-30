import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 3 "CPU Scheduling"
 * (whole-chapter 4-of-4: CS RUN 35, 2026-12-08 — opened at lesson 1 and
 * closed in one run by the swarm: twelve part files; the pins engine
 * re-run ALL GREEN after the swarm caught the RR flagship's circular-
 * walk arithmetic — the corrected census: FCFS 14.67 / SJF 4.67 /
 * RR-5 9.67 ms average wait on our own A-B-C workload). The pins:
 * the five-criteria census with the optimization directions and the
 * variance honesty, the CPU-I/O burst cycle, the preempt census, the
 * dispatcher census, the Gantt flagships (FCFS 44/3 with the convoy
 * witness 14/3; SJF optimality; the SRTF preemption witness 8.5 -> 2 ms;
 * the priority trio with the aging rule +1 per 10 ms; RR-5 29/3 with
 * the quantum trade and the 80-percent rule), the multilevel queue and
 * feedback census, and the CFS census (2.6.23 / October 2007 / Ingo
 * Molnár; EEVDF from 6.6; vruntime, the red-black tree, the leftmost
 * pick, O(log n), min_vruntime; the nice census -20..+19, weight 1024,
 * ~1.25x per step, the 55.5/44.5 race; the policy census).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch5 (Silberschatz OSC 10e ch.5,
 * the banked extract osc-ch5-ref.txt — the criteria, the algorithm
 * census, the multilevel arcs; OUR OWN workloads replace the book's
 * P-number examples throughout) and cs-os-cfs-census (the kernel.org
 * CFS design document + Wikipedia's CFS article + Ubuntu's policy
 * table; logged in SOURCE_LOG.md). STUDY-NEVER-REPRODUCE absolute:
 * every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os3.py and closed per-lesson by the Z
 * census (verify-cs-os-ch03.ts).
 */
// ==================== seat 31 — part-os31-a.ts ====================

function os31BurstCycleSvg(): string {
  const barY = 78
  const barH = 34
  const segs: Array<[number, number, string]> = [
    [58, 140, 'cpu'],
    [140, 218, 'io'],
    [218, 296, 'cpu'],
    [296, 382, 'io'],
    [382, 460, 'cpu'],
  ]
  const bars = segs
    .map(([x0, x1, k]) => {
      const cpu = k === 'cpu'
      const c = cpu ? '#2563eb' : '#7c3aed'
      const dash = cpu ? '' : ' stroke-dasharray="5 3"'
      return `<rect x="${x0}" y="${barY}" width="${x1 - x0}" height="${barH}" rx="3" fill="${c}" fill-opacity="${cpu ? 0.16 : 0.12}" stroke="${c}" stroke-width="1.5"${dash}/>`
    })
    .join('')
  const histHeights = [98, 62, 40, 26, 16, 10]
  const histBars = histHeights
    .map(
      (h, i) =>
        `<rect x="${592 + i * 26}" y="${214 - h}" width="20" height="${h}" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.2"/>`
    )
    .join('')
  return `<svg viewBox="0 0 780 264" role="img" aria-label="The CPU-I/O burst cycle: a process timeline alternating CPU bursts and I/O waits, ending in an exit request, with an inset histogram showing that CPU-burst durations follow an exponential curve in which short bursts dominate." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="bc-arwA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker>
    <marker id="bc-arwG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/></marker>
  </defs>
  <text x="390" y="24" text-anchor="middle" font-size="13" fill="#1e293b">one process, from arrival to exit — the burst cycle</text>
  ${bars}
  <circle cx="58" cy="95" r="4" fill="#d97706"/>
  <text x="99" y="70" text-anchor="middle" font-size="12" fill="#1e293b">CPU burst</text>
  <text x="179" y="70" text-anchor="middle" font-size="12" fill="#7c3aed">I/O burst</text>
  <path d="M 218 58 L 218 52 L 382 52 L 382 58" fill="none" stroke="#d97706" stroke-width="1.5"/>
  <text x="300" y="46" text-anchor="middle" font-size="12" fill="#059669">the cycle repeats</text>
  <text x="421" y="70" text-anchor="middle" font-size="12" fill="#1e293b">final CPU burst</text>
  <line x1="466" y1="95" x2="512" y2="95" stroke="#d97706" stroke-width="1.8" marker-end="url(#bc-arwA)"/>
  <text x="497" y="118" text-anchor="middle" font-size="12" fill="#d97706">exit request</text>
  <text x="99" y="128" text-anchor="middle" font-size="12" fill="#334155">on the core</text>
  <text x="179" y="128" text-anchor="middle" font-size="12" fill="#059669">device wait</text>
  <line x1="50" y1="150" x2="528" y2="150" stroke="#d97706" stroke-width="1.5" marker-end="url(#bc-arwA)"/>
  <text x="540" y="154" font-size="12" fill="#64748b">time</text>
  <text x="58" y="172" text-anchor="middle" font-size="12" fill="#d97706">arrival</text>
  <text x="60" y="196" font-size="12.5" fill="#1e293b">execution is a CYCLE: CPU burst → I/O burst → CPU burst → …</text>
  <text x="60" y="218" font-size="12.5" fill="#334155">the final CPU burst ends in a request to terminate</text>
  <text x="60" y="240" font-size="12.5" fill="#059669">I/O-bound: many very short bursts · CPU-bound: a few long ones</text>
  <rect x="556" y="40" width="210" height="216" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="661" y="62" text-anchor="middle" font-size="12.5" fill="#1e293b">CPU-burst durations</text>
  <line x1="582" y1="140" x2="744" y2="140" stroke="#94a3b8" stroke-width="1" stroke-opacity="0.6"/>
  <line x1="582" y1="172" x2="744" y2="172" stroke="#94a3b8" stroke-width="1" stroke-opacity="0.6"/>
  ${histBars}
  <line x1="582" y1="214" x2="744" y2="214" stroke="#2563eb" stroke-width="1.5" marker-end="url(#bc-arwG)"/>
  <line x1="582" y1="214" x2="582" y2="96" stroke="#2563eb" stroke-width="1.5" marker-end="url(#bc-arwG)"/>
  <path d="M 592 112 C 612 116, 622 142, 646 166 C 664 184, 700 200, 738 207" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <text x="572" y="155" transform="rotate(-90 572 155)" text-anchor="middle" font-size="12" fill="#059669">frequency</text>
  <text x="663" y="232" text-anchor="middle" font-size="12" fill="#059669">burst duration</text>
  <text x="661" y="249" text-anchor="middle" font-size="12" fill="#7c3aed">short bursts dominate</text>
</svg>`
}

function os31CriteriaPanelSvg(): string {
  const cards = [
    { x: 16, name: 'CPU utilization', sub1: 'keep the core busy', sub2: '40-90 percent real', max: true },
    { x: 172, name: 'throughput', sub1: 'processes completed', sub2: 'per time unit', max: true },
    { x: 328, name: 'turnaround time', sub1: 'submit → complete', sub2: 'wait + execute + I/O', max: false },
    { x: 484, name: 'waiting time', sub1: 'ready-queue periods', sub2: 'the only movable part', max: false },
    { x: 640, name: 'response time', sub1: 'to the FIRST response', sub2: 'start, not the finish', max: false },
  ]
  const body = cards
    .map((c) => {
      const cx = c.x + 72
      const ticks = [180, 135, 90, 45, 0]
        .map((a) => {
          const r = (a * Math.PI) / 180
          return `<line x1="${(cx + 44 * Math.cos(r)).toFixed(1)}" y1="${(150 - 44 * Math.sin(r)).toFixed(1)}" x2="${(cx + 38 * Math.cos(r)).toFixed(1)}" y2="${(150 - 38 * Math.sin(r)).toFixed(1)}" stroke="#d97706" stroke-width="1.2"/>`
        })
        .join('')
      const tipX = (cx + (c.max ? 32.8 : -32.8)).toFixed(1)
      return `<rect x="${c.x}" y="44" width="144" height="190" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="${cx}" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">${c.name}</text>
  <path d="M ${cx - 44} 150 A 44 44 0 0 1 ${cx + 44} 150" fill="none" stroke="#2563eb" stroke-width="2"/>
  <line x1="${cx - 44}" y1="150" x2="${cx + 44}" y2="150" stroke="#2563eb" stroke-width="1" stroke-opacity="0.5"/>
  ${ticks}
  <line x1="${cx}" y1="150" x2="${tipX}" y2="127" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/>
  <circle cx="${cx}" cy="150" r="3.5" fill="#7c3aed"/>
  <text x="${cx}" y="172" text-anchor="middle" font-size="12" fill="#334155">${c.sub1}</text>
  <text x="${cx}" y="188" text-anchor="middle" font-size="12" fill="#334155">${c.sub2}</text>
  <rect x="${c.x + 14}" y="198" width="116" height="26" rx="13" fill="#e2e8f0" stroke="${c.max ? '#7c3aed' : '#334155'}" stroke-width="1.5"/>
  <text x="${cx}" y="215" text-anchor="middle" font-size="12" font-weight="bold" fill="${c.max ? '#7c3aed' : '#334155'}">${c.max ? '▲ maximize' : '▼ minimize'}</text>`
    })
    .join('')
  return `<svg viewBox="0 0 800 316" role="img" aria-label="The criteria panel: five gauge cards for CPU utilization, throughput, turnaround time, waiting time and response time, each with its honest sub-definition and its optimization direction, plus a footnote band carrying the variance honesty for interactive systems." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="400" y="26" text-anchor="middle" font-size="13" fill="#1e293b">the panel of judges — five criteria, two directions</text>
  ${body}
  <rect x="16" y="252" width="768" height="56" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="400" y="274" text-anchor="middle" font-size="12.5" fill="#1e293b">The variance honesty: for interactive systems, a low <tspan fill="#dc2626">VARIANCE</tspan> in response time</text>
  <text x="400" y="294" text-anchor="middle" font-size="12.5" fill="#1e293b">beats a lower average — predictable beats occasionally-fast.</text>
</svg>`
}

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

export const blocks33a: Block[] = [
  {
    kind: 'heading',
    text: 'From One Workload to Many Ready Queues',
  },
  {
    kind: 'para',
    text: 'Section 3.2 closed with a census rather than a champion. Picture one small shop counter with one patient clerk. The clerk had one make-believe workload all chapter long: jobs A, B, and C with CPU bursts of 20, 4, and 6 ms, all arriving together at $t = 0$. On that one laboratory workload, the three algorithms printed three honest prices. FCFS averaged a wait of $44/3 \\approx 14.67$ ms, and it wore the convoy effect openly — the short jobs stuck waiting behind a long one. SJF averaged $14/3 \\approx 4.67$ ms. That is provably optimal among the non-preemptive orderings of that arrival set. It is just as provably clairvoyant: SJF needed the burst lengths in advance, and the future does not hand them out. RR with a 5 ms quantum averaged $23/3 \\approx 7.67$ ms. It answered every job within one round, like giving each child one short turn on the swing. And it stretched the long job across the whole timeline. One workload, three prices, no winner — because a census run on a single, fully-arrived workload can only ever price a laboratory.',
  },
  {
    kind: 'para',
    text: 'A production machine is not a laboratory. It is a busy playground at recess. Recall the burst census from 3.1: a process does not run to completion in one sitting. It cycles between CPU bursts and I/O bursts, and the histogram of burst lengths is exponential — very short bursts dominate, and long ones are rare, like a game where most turns are quick and a few last all afternoon. The I/O-bound program shows many very short bursts; the CPU-bound program shows a few long ones. Now put an editor session, a browser, a nightly compile, and a backup job on one machine. The first two live in the short-burst population. They judge the system by response time — the delay from a request to the *first* response, not the last. The last two live in the long-burst population and judge it by throughput. The ready queue holds both populations at once. Every dispatch across it is the ready → running edge of the state diagram we met in chapter 2, paid for with the dispatch latency that 1.2’s mode transitions made concrete.',
  },
  {
    kind: 'para',
    text: 'No single algorithm from 3.2 serves both masters, and it is worth saying exactly why. FCFS convicts every short job that queues behind a long one — that is the convoy effect, priced at a tripling of the average wait when our workload arrived in the wrong order. SJF would fix precisely that, but it must know the burst lengths in advance. RR answers everyone quickly but charges the long jobs a stretched completion. Priority scheduling favors the interactive population by construction — and starves the low-priority background unless aging pries the door open. In our 3.2 rule, aging means one priority point per 10 ms of waiting. Two industrial answers close this chapter, and they are the two this lesson owns. The **classic answer** keeps the queues but lets jobs move between them — multilevel feedback. And **Linux’s answer** throws the priority ladder away and rebuilds fairness on accounting — the Completely Fair Scheduler. Both are replies to the same five-criteria panel of 3.1, and the close of this lesson will score them against it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One workload was the practice game; the mixed workload is the real game',
    text: 'Every algorithm of 3.2 was priced on one small, fully-arrived workload — a practice game with three players. Real schedulers face mixed workloads — interactive and batch, short-burst and long-burst — on one machine, at the same time, in one ready queue. That is the real game, with everyone on the field at once. The two designs that close this chapter are both attempts to serve that mixed world honestly: one by learning each job’s character as it runs, the other by refusing to characterize jobs at all and simply dividing the CPU by weight.',
  },
  {
    kind: 'heading',
    text: 'The Multilevel Queue: Many Queues, Side by Side',
  },
  {
    kind: 'para',
    text: 'Start from a practical itch inside priority scheduling itself. If every process sits in one ready list, the scheduler must scan that whole list at every decision to find the highest-priority process. That is an $O(n)$ search, and its cost grows with the population — like hunting for the tallest child by measuring every child in the schoolyard. The natural repair is to sort the children into labeled boxes first: partition the ready queue, and give each priority class its own queue. Then *find the highest priority* collapses into *look at the head of the top non-empty queue* — one glance instead of a long hunt. But partitioning answers a deeper need as well. Interactive and batch jobs have different response-time requirements — the census of 3.1 was blunt about that. So why march both populations through one algorithm? Let the ready queue split by class, each class running the algorithm that fits it, and the **multilevel queue** is born.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Multilevel queue',
    text: 'A multilevel queue scheduler partitions the ready queue into separate queues — classically a foreground (interactive) queue and a background (batch) queue — and gives each queue its own scheduling algorithm: RR in the foreground, FCFS in the background. Scheduling then happens at two levels at once: the algorithm *within* each queue, and an explicit rule for scheduling *among* the queues. In five-year-old words: split one long line of waiting children into two shorter lines — a quick-turns line and a long-projects line — give each line its own way of taking turns, and keep one rule for which line the teacher calls next.',
  },
  {
    kind: 'para',
    text: 'The foreground queue holds the interactive population — editors, terminals, browsers. Their bursts are short, and their users feel every delay. RR serves it well: a small quantum keeps the first response to any one job inside a single round of the queue. That is exactly what an interactive user perceives as snappiness. The background queue holds batch work — compiles, renders, backups — that rarely blocks for a human, and FCFS serves it better: no quantum timers, no preemption bookkeeping, just take the head and run it, like serving the longest-waiting pot on the stove first. The design may also grant the foreground externally defined priority: whatever the internal algorithms decide, the foreground class outranks the background class. And nothing binds the design to two queues — a system can carve real-time, system, interactive, and batch classes. Each is a rung on the same ladder, and each is drained only when every higher rung is empty.',
  },
  {
    kind: 'table',
    caption: 'The multilevel queue census: one machine, two populations, two algorithms.',
    head: ['Queue', 'Population', 'Algorithm', 'The criterion it serves'],
    rows: [
      ['Foreground (interactive)', 'editors, terminals, browsers — short bursts', 'RR with a small quantum', 'response time — and its variance'],
      ['Background (batch)', 'compiles, renders, backups — long bursts', 'FCFS', 'throughput, at low overhead'],
    ],
  },
  {
    kind: 'para',
    text: 'Partitioning creates one queue per class, but the machine still has exactly one CPU — so a new question appears, and it is the question this section actually owns: **scheduling among the queues**. Two lines both want the single swing. Who goes first? The first classic answer is *fixed absolute priority*: a higher queue always preempts a lower one. Under that rule the background dispatches only when the foreground queue is empty. The moment an interactive job arrives while a batch job is running, the batch job loses the CPU. Fixed priority is simple to reason about, and it gives the interactive population everything it wants. And it re-creates 3.2’s starvation honesty with perfect fidelity: a foreground stream that never empties starves the background absolutely — not by misconfiguration, but by the rule itself.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The starvation risk of fixed absolute priority',
    text: 'With absolute priority among the queues, a lower queue runs only when every higher queue is empty. An unbroken stream of interactive arrivals — exactly the population the burst census says dominates — can keep the foreground non-empty indefinitely. It is like a gate that opens only when the big kids stop coming: if they never stop, the small kids never get through. The background starves. The classic repairs are the second among-queues rule, time slicing, and the aging machinery of the feedback design in the next section.',
  },
  {
    kind: 'para',
    text: 'The second classic answer is **time slicing among the queues**. Think of one cake cut into two fixed pieces before the party starts. Each queue receives a fixed portion of the CPU’s time and schedules its own processes inside that portion: the classic division gives the foreground 80 percent of the CPU for RR among its processes, and the background the remaining 20 percent for FCFS among its own. The number is a reservation, not a suggestion. The background’s 20 percent is guaranteed no matter how busy the foreground becomes, so the starvation sentence of fixed priority is commuted. Notice the echo from 3.2: the quantum rule of thumb asked that 80 percent of CPU bursts be shorter than the quantum. Two different 80s, one discipline — capacity must be reserved deliberately, or the urgent population will eat all of it.',
  },
  {
    kind: 'para',
    text: 'The multilevel queue census closes with its own honesty. Assignment is permanent: a process enters one queue and stays there for its entire runtime, because the classes are defined by what a process *is* — foreground or background by nature — not by how it behaves. It is like a classroom seat picked on day one and kept all year, no matter how the child changes. Permanence buys low scheduling overhead: no migration machinery, no reclassification to maintain, one queue head to consult. It also buys inflexibility: a background job that turns interactive waits in the batch line anyway, and a foreground job that turns compute-heavy keeps its privileged seat for its whole life. The queue a process deserves may change as it runs; the queue it occupies cannot. That inflexibility is precisely the crack the next design widens into a feature.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'multilevel queue', def: 'The ready queue sorted into separate queues — classically foreground (interactive) and background (batch) — each running its own scheduling algorithm: RR over FCFS in the classic pairing.' },
      { term: 'scheduling among the queues', def: 'The second-level rule that decides which queue’s choice gets the CPU when several queues are non-empty: fixed absolute priority, or time slicing between the queues — one referee above the lines.' },
      { term: 'time slicing (between queues)', def: 'Reserving a fixed slice of CPU time for each queue — classically 80 percent foreground, 20 percent background — so that no class can starve another.' },
      { term: 'fixed absolute priority (among queues)', def: 'The higher queue always preempts the lower: simple and responsive for the top class, a starvation sentence for the bottom class under a busy top.' },
    ],
  },
  {
    kind: 'heading',
    text: 'The Feedback Flagship: Jobs That Sink and Climb',
  },
  {
    kind: 'para',
    text: 'The **multilevel feedback queue** keeps the ladder and abolishes the permanence: processes move between queues. It is like a teacher who stops asking which group a child belongs to and simply watches how the child plays, moving the child to fit. The design idea is to separate processes by the characteristics of their CPU bursts, observed on the job. Two motions do the separating, and they are the two motions this whole section orbits. A process that waits too long in a low queue is **promoted** — moved up a rung; this aging bounds starvation from below. And a process that uses too much CPU — that surrenders the CPU only when the quantum pries it loose — is **demoted** — moved down a rung; this leaves the high queues to the I/O-bound and interactive population, whose bursts are short by the census’s own histogram.',
  },
  {
    kind: 'para',
    text: 'Concretely, we adopt the classic three-queue shape and price it with our own numbers — the same numbers 3.2 made familiar. Queue 0 runs RR with a 5 ms quantum: the quantum of our RR flagship, small enough to answer quickly. Queue 1 runs RR with a 10 ms quantum — twice the probe, one more chance to finish. Queue 2 runs FCFS and drains only when queues 0 and 1 are both empty. Every new job enters at queue 0, optimistic and unclassified — the way a new child starts in the first game until we see how they play. A job that exhausts a quantum with work remaining demotes one rung, to the tail of the next queue down. A job that waits in a low queue ages upward on our rule: 30 ms of waiting buys one rung — three ticks of 3.2’s one-point-per-10-ms aging rule. And here is the honesty the census demands: that age is a parameter we chose, not a law of nature. A smaller age rescues starved jobs sooner, at the price of more promotion traffic; a larger age does the reverse. The design space — queue count, per-queue algorithms, quanta, promotion age, entry queue — is the real subject, and we return to it below.',
  },
  {
    kind: 'figure',
    caption: 'The feedback ladder of this lesson — a slide with two paths. Q0 runs RR with a 5 ms quantum, Q1 RR with a 10 ms quantum, Q2 FCFS. The long job L — a 20 ms burst — sinks down the right-hand channel as it exhausts quantum after quantum. The starved interactive job S — a 4 ms burst — ages up the left-hand channel, one rung per 30 ms of waiting. New jobs enter Q0, and the highest non-empty queue dispatches to the CPU.',
    svg: os33FeedbackLadderSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. One job down the ladder, one job up.',
    steps: [
      'Take job A — the 20 ms CPU-bound burst of our running workload. It enters an otherwise empty Q0 at $t = 0$.',
      'So, Q0’s RR serves it from 0 to 5. The quantum expires with 15 ms of burst remaining, and A demotes to the tail of Q1.',
      'Now, with Q0 empty, Q1 serves A from 5 to 15. The 10 ms quantum expires with 5 ms remaining, and A demotes again, into Q2.',
      'Check: both upper queues are empty, so Q2’s FCFS finally runs A from 15 to 20 — done at $t = 20$, after touching every rung of the ladder.',
      'Hence the scheduler never asked A how long it would run. It watched A burn two quanta and read the behavior as a long burst — SJF’s information, collected by watching instead of clairvoyance.',
      'Take the other motion: job S — an interactive 4 ms burst — sits in Q2, sunk there by an unusually heavy earlier stretch. An unbroken stream of short arrivals keeps Q0 busy.',
      'So, S waits. At 30 ms of waiting, the aging rule fires and S is promoted to Q1 — which still cannot dispatch, because Q0 never empties.',
      'Now, at 60 ms of total waiting — 30 ms more — the rule fires again, and S reaches Q0. There the RR round hands it the CPU within one round, and its 4 ms burst is gone.',
      'Check: with our age parameter, no job waits below the top rung longer than 60 ms — two rungs at 30 ms each — before it begins to climb.',
      'Hence aging converts unbounded starvation into a bounded, tunable delay — the ladder’s answer to the starvation warning earlier in this lesson.',
    ],
  },
  {
    kind: 'algorithm',
    title: 'The feedback rules — dispatch, demote, promote',
    lines: [
      { code: 'on every dispatch decision:', note: 'a quantum expired, a task blocked, or a task exited' },
      { code: '  pick the head of the highest non-empty queue — Q0, else Q1, else Q2' },
      { code: '  run it under that queue’s algorithm: Q0 RR (5 ms), Q1 RR (10 ms), Q2 FCFS' },
      { code: 'on quantum expiry with the burst unfinished:' },
      { code: '  demote one rung — Q0 → Q1 → Q2 — to the tail of the lower queue', note: 'the demotion motion: a full quantum reads as a long burst' },
      { code: 'on a yield before expiry — the task blocks for I/O or exits:' },
      { code: '  keep the rung — short bursts stay high; I/O-bound work keeps its seat' },
      { code: 'every 30 ms a task has waited below the top rung:' },
      { code: '  promote one rung — aging, parameterized, not fixed', note: 'our parameter: three ticks of 3.2’s one-point-per-10-ms rule' },
    ],
  },
  {
    kind: 'para',
    text: 'Watch what the ladder just did, because it is the deepest idea in classical scheduling. Job A never announced *20 ms*. The scheduler inferred *long* from two expired quanta. Job S never announced *interactive*. The scheduler inferred *short* from its tiny bursts, and rescued it when the stream buried it. Short jobs finish inside the first quantum or two, high on the ladder where they landed. Long jobs sink to the FCFS floor and run on whatever cycles the upper queues leave behind. That is SJF’s shape — waiting time concentrated on the long jobs, where it hurts least — achieved without a single guess about the future. The first quantum is the question. The demotion is the answer.',
  },
  {
    kind: 'para',
    text: 'But the flagship has a census of its own to answer, and the census is the point the classic literature itself insists on: a multilevel feedback queue scheduler is *defined* by its parameters. The number of queues. The scheduling algorithm inside each. The method that decides when to upgrade a process. The method that decides when to demote it. The method that decides which queue a new arrival enters. That is five design decisions before the machine schedules its first burst, and every one of them is a tuning knob. The same generality that lets the design match almost any workload lets it mis-match every workload. It is the most general CPU scheduler in the classical catalogue, and the hardest to configure honestly — because nothing inside the design tells you the right settings. Only the workload does, and the workload changes. The next section prices that fragility. The section after it walks the road Linux took instead.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE / UGC NET lens',
    text: 'For the GATE CSE S8 and UGC NET U5 lines, the multilevel queue structure is a repeat mark. Expect the foreground-RR over background-FCFS pairing, and the two among-queues rules: fixed absolute priority — with its starvation — and time slicing — with its guaranteed portions, classically 80 percent foreground to 20 percent background. A favorite conceptual asks which queue a new process enters in a feedback design. The answer: the top one, always, before any behavior is known.',
  },
]

// ==================== seat 33 — part-os33-b.ts ====================

function os33VruntimeWalkSvg(): string {
  return `<svg viewBox="0 0 720 400" role="img" aria-label="The vruntime walk: T2 starts at vruntime 6 ms, runs first, and climbs for 14 ms of accounted time while T1 waits flat at vruntime 20 ms. The lines meet at t equal to 14 ms at vruntime 20, then the two tasks alternate in 5 ms slices and climb together. A dashed vertical marks the catch-up point; a gap arrow marks the initial 14 ms difference." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="70" y="28" font-size="12.5" font-weight="700" fill="#059669">vruntime (accounted ms)</text>
  <line x1="330" y1="42" x2="360" y2="42" stroke="#334155" stroke-width="3"/>
  <text x="368" y="46" font-size="12" fill="#334155">T2 — runs while behind</text>
  <line x1="525" y1="42" x2="555" y2="42" stroke="#d97706" stroke-width="3"/>
  <text x="563" y="46" font-size="12" fill="#d97706">T1 — flat while waiting</text>
  <line x1="426" y1="81" x2="426" y2="350" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 5"/>
  <line x1="60" y1="350" x2="700" y2="350" stroke="#059669" stroke-width="2"/>
  <polygon points="706,350 694,344 694,356" fill="#059669"/>
  <line x1="60" y1="350" x2="60" y2="66" stroke="#059669" stroke-width="2"/>
  <polygon points="60,60 54,72 66,72" fill="#059669"/>
  <text x="70" y="368" text-anchor="middle" font-size="12" fill="#059669">0</text>
  <text x="197" y="368" text-anchor="middle" font-size="12" fill="#059669">5</text>
  <text x="324" y="368" text-anchor="middle" font-size="12" fill="#059669">10</text>
  <text x="451" y="368" text-anchor="middle" font-size="12" fill="#059669">15</text>
  <text x="578" y="368" text-anchor="middle" font-size="12" fill="#059669">20</text>
  <text x="52" y="289" text-anchor="end" font-size="12" fill="#059669">6</text>
  <text x="52" y="139" text-anchor="end" font-size="12" fill="#059669">20</text>
  <text x="52" y="85" text-anchor="end" font-size="12" fill="#059669">25</text>
  <text x="640" y="382" text-anchor="middle" font-size="12" fill="#059669">time (ms)</text>
  <line x1="120" y1="264" x2="120" y2="141" stroke="#d97706" stroke-width="1.5"/>
  <polygon points="120,135 114,147 126,147" fill="#d97706"/>
  <polygon points="120,264 114,252 126,252" fill="#d97706"/>
  <text x="135" y="180" font-size="12" fill="#d97706">the gap: 14 ms of accounted time</text>
  <polyline points="70,285 426,135 553,135 680,81" fill="none" stroke="#334155" stroke-width="2.5"/>
  <polyline points="70,135 426,135 553,81 680,81" fill="none" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="70" cy="285" r="4.5" fill="#7c3aed"/>
  <circle cx="426" cy="135" r="4.5" fill="#7c3aed"/>
  <circle cx="553" cy="135" r="4.5" fill="#7c3aed"/>
  <text x="432" y="165" font-size="12" fill="#64748b">caught up at t = 14 ms</text>
  <text x="432" y="185" font-size="12" fill="#64748b">then they alternate — 5 ms slices each</text>
</svg>`
}

function os33NiceRaceSvg(): string {
  return `<svg viewBox="0 0 720 330" role="img" aria-label="The nice-weight race in one 10 ms window: the weight-1277 task at nice minus 1 takes about 5.55 ms and the weight-1024 task at nice 0 takes about 4.45 ms — the 55.5 to 44.5 split. The share arithmetic 1277 over 2301 is shown, with the note that the heavier task's vruntime clock ticks at 1024 over 1277, about 0.80 times the wall rate." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="80" y="34" width="260" height="56" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="96" y="58" font-size="13" font-weight="700" fill="#1e293b">T_hi — one step nicer (nice −1)</text>
  <text x="96" y="78" font-size="12.5" fill="#7c3aed">weight 1277</text>
  <rect x="380" y="34" width="260" height="56" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
  <text x="396" y="58" font-size="13" font-weight="700" fill="#1e293b">T_0 — the default (nice 0)</text>
  <text x="396" y="78" font-size="12.5" fill="#334155">weight 1024</text>
  <text x="246" y="138" text-anchor="middle" font-size="12.5" fill="#7c3aed">≈ 55.5 percent of the CPU</text>
  <text x="546" y="138" text-anchor="middle" font-size="12.5" fill="#334155">≈ 44.5 percent</text>
  <rect x="80" y="150" width="333" height="46" fill="#7c3aed"/>
  <rect x="413" y="150" width="267" height="46" fill="#334155"/>
  <text x="246" y="179" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">≈ 5.55 ms</text>
  <text x="546" y="179" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">≈ 4.45 ms</text>
  <line x1="80" y1="198" x2="80" y2="206" stroke="#059669" stroke-width="1.5"/>
  <line x1="380" y1="198" x2="380" y2="206" stroke="#059669" stroke-width="1.5"/>
  <line x1="680" y1="198" x2="680" y2="206" stroke="#059669" stroke-width="1.5"/>
  <text x="80" y="222" text-anchor="middle" font-size="12" fill="#059669">0</text>
  <text x="380" y="222" text-anchor="middle" font-size="12" fill="#059669">5</text>
  <text x="680" y="222" text-anchor="middle" font-size="12" fill="#059669">10 ms</text>
  <text x="80" y="258" font-size="13" fill="#1e293b">the split: 1277 / 2301 ≈ 0.555 and 1024 / 2301 ≈ 0.445 of every window</text>
  <text x="80" y="284" font-size="12" fill="#334155">why: T_hi’s vruntime clock runs at 1024 / 1277 ≈ 0.80× the wall rate — it lingers left,</text>
  <text x="80" y="302" font-size="12" fill="#334155">so the leftmost rule keeps picking it, and the shares settle at 55.5 / 44.5</text>
</svg>`
}

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The Honest Verdict on Feedback',
  },
  {
    kind: 'para',
    text: 'First, the credit side of the ledger. Multilevel feedback approximates SJF without clairvoyance — and the approximation is structural, not lucky. A short burst finishes inside its first quantum or its second, before any demotion can carry it out of the high queues. A long burst cannot hide, because every expired quantum is a signed confession. The scheduler pays for exactly one quantum of ignorance per job — the probe — and after that it knows the job as well as SJF has known it from the start. It is like asking one small question to learn a friend’s whole game. On the shape of our running workload, that is the difference between paying SJF’s optimal $14/3 \\approx 4.67$ ms average wait and paying FCFS’s convoy-taxed $44/3 \\approx 14.67$ ms. The ladder walks from the second number toward the first, one observation at a time.',
  },
  {
    kind: 'para',
    text: 'Now the debit side: the parameters. Five decisions define the design — queue count, per-queue algorithms, promotion rule, demotion rule, entry queue — and each is a knob that can be set wrong. A quantum too small drowns the machine in switch overhead, exactly as 3.2’s quantum trade warned. A quantum too large degrades RR into FCFS rung by rung. A promotion age too small promotes the very hogs that demotion just identified, and the ladder churns as jobs ride up and down. An age too large starves the jobs aging was invented to save. Nothing inside the design tells you the right settings. The workload does — and the workload changes with the hour, the user, and the season.',
  },
  {
    kind: 'para',
    text: 'Worse, the rule is blind to intent, and anything blind can be gamed. Demotion fires when a quantum expires. So a process that yields the CPU just before expiry — that pauses itself, or ducks into a brief wait, and returns — never reads as long, however much CPU it consumes across a whole afternoon. It is like a child who puts one toy down just before the timer rings, then picks it straight back up, and so never looks greedy. Nothing in the two motions looks at *why* the quantum expired — only that it did or did not. A determined CPU hog can wear interactive clothes indefinitely, and the ladder will keep seating it in the front row. These are not flaws of any particular implementation. They are the design’s own honest texture, and they are a large part of why the industry eventually forked.',
  },
  {
    kind: 'para',
    text: 'The fork. One road stays classical: keep the ladder, tune the parameters per machine, accept the fragility. Many general-purpose systems kept some feedback shape, because mixed workloads really do reward burst-based classification. The other road rebuilds the scheduler on a different foundation entirely: stop classifying jobs at all, and instead account the CPU so exactly that fairness needs no classification. Think of sharing one swing by counting seconds perfectly, instead of judging who deserves it. That is the road Linux took in 2007, and it is the road the rest of this lesson walks.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Feedback is SJF learned by observation',
    text: 'SJF needs the burst length; the feedback ladder buys it at the cost of one probe quantum per job. The first quantum is the question, the demotion is the answer, and the aging rule is the mercy. What the design cannot buy is freedom from tuning: watching classifies the jobs, but only the chosen parameters decide how fast — and how forgivingly.',
  },
  {
    kind: 'heading',
    text: 'The Linux Road: the Completely Fair Scheduler',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A dated landmark',
    text: 'The Completely Fair Scheduler — CFS — was merged into the Linux kernel at version 2.6.23 in October 2007, the work of Ingo Molnár. It served as the kernel’s fair-class scheduler across many releases, and it was itself replaced by EEVDF, which became the fair scheduler from kernel 6.6. We price CFS here because it is the design the census documents in full. And its central idea — accounting runtime so exactly that fairness needs no classification — is the idea this section owns.',
  },
  {
    kind: 'para',
    text: 'CFS begins with a thought experiment it takes completely seriously: the **ideal multi-tasking CPU**. Imagine a magic swing-set that could hold every child at once, each swinging a little slower, but all swinging together. Imagine hardware that could run every runnable task simultaneously, each at an equal fraction of full speed — with $n$ tasks runnable, each runs at $1/n$ speed, all at once. On such a machine there would be nothing to schedule: no queue, no priority, no lottery, no starvation. Every task would make progress in every instant, and the CPU would be divided into perfectly equal shares by physics itself. With the six-task illustration ahead of us, that is six tasks each running at $1/6$ speed. No real core can do this — a core runs one task at a time at full speed. So CFS asks the operational question this whole design turns on: what bookkeeping, performed on real hardware, reproduces the ideal’s equal shares?',
  },
  {
    kind: 'para',
    text: 'The answer is a per-task number called the **virtual runtime**, or **vruntime**: each task’s actual runtime, normalized by its weight. The normalization is the whole trick. Think of a little watch that can tick faster or slower depending on who wears it. In CFS’s weight table — priced in the next section — the default nice-0 task carries weight 1024, and the accounting rule divides the nice-0 weight by the task’s own weight. A default task therefore accrues vruntime one-for-one with the time it runs. A heavier, higher-priority task accrues vruntime more *slowly*: a task of weight 1277 accrues at $1024/1277 \\approx 0.80$ of the wall rate, so the same millisecond of running costs it less bookkeeping. A lighter task accrues faster. vruntime is thus a common currency into which every task’s running is converted, at an exchange rate set by how important the task is.',
  },
  {
    kind: 'formula',
    name: 'The vruntime accounting rule',
    latex: '\\Delta\\,\\text{vruntime} \\;=\\; \\Delta\\,\\text{runtime} \\times \\frac{1024}{\\text{weight}}',
    note: 'The nice-0 reference weight is 1024. Heavier weights accrue vruntime more slowly — weight 1277 accrues at $1024/1277 \\approx 0.80$ of the wall rate — so importance slows the clock; it never skips the queue.',
  },
  {
    kind: 'para',
    text: 'The runnable tasks live in a **red-black tree** — a self-balancing binary search tree — ordered by vruntime. Picture a row of picture cards sorted by who has played least: the card at the very left end is the child who has had the fewest turns. The tree is a time-ordered index of exactly who has run least. The scheduling rule is almost embarrassingly small: the **leftmost node — the task with the smallest vruntime — runs next**. When a task’s turn ends, its vruntime has grown, so it reinserts somewhere to the right. When a task awakens, it enters near the floor. Insertions and deletions cost $O(\\log n)$ — the same practical itch that pushed section 2’s single priority list toward per-priority queues, answered here by a balanced tree rather than a ladder of queues. And beneath the tree runs a second, subtler number: **min_vruntime**, a monotonic value that tracks the system’s progress. It advances as the tree’s left edge advances, and it never retreats.',
  },
  {
    kind: 'para',
    text: 'The figure freezes one instant of that tree with our own six runnable tasks, carrying vruntimes 4, 6, 10, 15, 20, and 30 in the same millisecond units this chapter has used throughout. Find the leftmost node and you have found the schedule: the task at vruntime 4 runs next, because it has run least. The red and black node colors are not decoration. They are the tree’s own balancing discipline, which is what keeps the worst-case insert and delete at $O(\\log n)$. And the monotone floor beneath the tree marks how far the system’s attention has already traveled.',
  },
  {
    kind: 'figure',
    caption: 'The CFS pick, frozen at one instant. Six runnable tasks sit in the red-black tree keyed by vruntime — 4, 6, 10, 15, 20, 30 in our millisecond units. The leftmost node, vruntime 4, is ringed as the pick: smallest vruntime runs next. The black and red node colors carry the tree’s balancing discipline — insertions and deletions rebalance in $O(\\log n)$. Beneath is the min_vruntime axis: a monotone floor that tracks the system’s progress and never retreats.',
    svg: os33CfsTreeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the leftmost rule once.',
    steps: [
      'Take the tree of the figure: six tasks with vruntimes 4, 6, 10, 15, 20, and 30, and the pick rule — leftmost runs next.',
      'So, the task at vruntime 4 gets the CPU. Suppose it runs for 20 ms at nice 0, weight 1024: its vruntime accrues one-for-one, from 4 to 24 — a long turn, chosen for exposition; real turns shrink as the runnable set grows.',
      'Now, on reinsertion the tree reads 6, 10, 15, 20, 24, 30 — and the new leftmost is the task at 6, which runs next.',
      'Check: the ideal-CPU picture with six runnable tasks would give each $1/6$ of the CPU; the leftmost rule, turned round after round, hands out exactly those shares — the rotation is the ideal, simulated.',
      'Hence the scheduler never ranks tasks by importance and never guesses their bursts. It just keeps running whoever has run least — fairness as bookkeeping.',
    ],
  },
  {
    kind: 'para',
    text: 'Notice what this accounting cannot do: it cannot forget anyone. A waiting task’s vruntime is frozen while its rivals’ advance. So the waiter sinks steadily leftward until it *is* the leftmost — and the leftmost runs. Starvation, which the classic road must repel with an aging parameter, is structurally impossible here: the pick rule itself is the rescue. The price of that guarantee is exactness rather than clairvoyance. CFS does not approximate SJF; it ignores burst lengths entirely. A 20 ms hog and a 4 ms editor at equal weights receive equal shares. Responsiveness comes from the rotation’s bounded round, not from classification. Hold that trade in mind for the close.',
  },
  {
    kind: 'heading',
    text: 'Nice, Weights, and the Policy Census',
  },
  {
    kind: 'para',
    text: 'Where do the weights come from? From the Unix knob every user has met: **nice values**, running from −20 — the highest priority — to +19 — the lowest — with 0 the default. The name is a courtesy idiom: a nicer task volunteers CPU to others, and a less nice one presses its advantage. Negative niceness is therefore incivility in the scheduling sense — a task at nice −1 outranks a task at nice 0. It is like letting a friend step ahead of you on purpose: not very “nice,” but it works. The dial is user-settable politeness. The kernel translates each step of it into a weight, and the weight — never the nice number itself — is what the accounting reads.',
  },
  {
    kind: 'para',
    text: 'The translation is the census’s arithmetic. The weight table gives nice 0 the weight **1024**, and each step of nice multiplies the weight by roughly **1.25** — every click is a 25 percent raise or cut, like one extra cookie in each batch. One step nicer than the default therefore carries weight **1277** — the table’s own value, against the extrapolated $1024 \\times 1.25 = 1280$: the factor is an approximation, and the table is what the kernel actually uses. The default task and the one-step-nicer task are the pair we now price.',
  },
  {
    kind: 'derivation',
    title: 'Pricing one step of nice',
    statement: 'Two always-runnable tasks compete: one at nice −1 (weight 1277) and one at nice 0 (weight 1024). What fraction of the CPU does each receive, in the long run?',
    steps: [
      { label: 'Weights', formula: '1277 and 1024', explanation: 'The nicer task carries weight 1277 — one step of roughly ×1.25 above the default 1024. Weights, not ranks, do the talking here.' },
      { label: 'Share of the nicer task', formula: '1277 / (1277 + 1024)', explanation: 'Each task’s share is its weight over the total weight — like splitting cookies in proportion to how big each friend’s contribution is, not by rank.' },
      { label: 'Total weight', formula: '1277 + 1024 = 2301', explanation: 'The pair’s combined weight is 2301 — the denominator of every share in the race.' },
      { label: 'The split', formula: '1277 / 2301 ≈ 0.555', explanation: 'The nicer task holds roughly 55.5 percent of the CPU; the default task holds $1024/2301 \\approx 0.445$, about 44.5 percent — the two shares fill the whole CPU.' },
    ],
    result: 'One step of nice buys ≈ 55.5 percent of a two-task race, leaving ≈ 44.5 percent for the default task — an 11-point swing from a single click of the dial.',
  },
  {
    kind: 'para',
    text: 'Be precise about the mechanism, because it is the second road’s signature: the weight never promotes or preempts anything. It bends the clock. The heavier task’s vruntime accrues at $1024/1277 \\approx 0.80$ of the wall rate. So in the tree it drifts left relative to its rival, is picked more often, and accumulates more real CPU. But the lighter task’s vruntime keeps advancing too, and every advance returns it to the left edge in its turn. The shares settle, exactly and permanently, at the weights’ ratio: 55.5 to 44.5 in the one-step race. Priority in the classic sense — the right to preempt — never enters the design at all. There is only arithmetic.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The nice race priced in one window.',
    steps: [
      'Take the two-task race of the derivation: T_hi at nice −1 with weight 1277, against T_0 at nice 0 with weight 1024, both always runnable.',
      'So, price a 10 ms window: T_hi takes $10 \\times 0.555 \\approx 5.55$ ms of it, and T_0 takes $10 \\times 0.445 \\approx 4.45$ ms.',
      'Check: $5.55 + 4.45 = 10$ — the window closes exactly, and nothing is lost to the bookkeeping.',
      'Hence one click of nice is a proportional dial, not a switch: no threshold, no preemption cliff — an 11-point swing of CPU share per step, in both directions.',
    ],
  },
  {
    kind: 'para',
    text: 'The weights price the fair class — but Linux’s **policy census** stacks more than one class, and the stack is the multilevel census of this lesson’s opening, reborn. The default policy is **SCHED_OTHER**, alias **SCHED_NORMAL**: the CFS class itself, every ordinary task in the vruntime tree. **SCHED_BATCH** marks throughput-oriented background work — batch jobs that want CPU, not responsiveness. **SCHED_IDLE** sits at the extreme floor: tasks that should run only when nothing else wants the CPU at all — the last kid picked, who only plays when nobody else wants the field. Above the fair class stands the real-time pair. **SCHED_FIFO** gives a real-time task a static priority in the 1-to-99 band and runs it first-come: a FIFO task keeps the CPU until it yields, blocks, or is preempted by a higher real-time priority — no timeslice whatsoever. **SCHED_RR** is round-robin among same-priority real-time tasks: the classic RR of 3.2, alive and well inside the real-time band. And the band sits above the fair class in exactly the fixed-priority style the multilevel queue census priced — with the same starvation caution that census taught.',
  },
  {
    kind: 'table',
    caption: 'The policy census: Linux’s scheduling classes.',
    head: ['Policy', 'Class', 'Behavior'],
    rows: [
      ['SCHED_OTHER / SCHED_NORMAL', 'fair — CFS', 'the default: the vruntime tree, weights from nice'],
      ['SCHED_BATCH', 'fair — CFS', 'throughput-oriented background work'],
      ['SCHED_IDLE', 'the extreme floor', 'runs only when nothing else wants the CPU'],
      ['SCHED_FIFO', 'real-time', 'static priorities 1-99; first-come, no timeslice — runs until it yields or a higher real-time priority preempts'],
      ['SCHED_RR', 'real-time', 'round-robin among same-priority real-time tasks'],
    ],
  },
  {
    kind: 'para',
    text: 'Stand back and the shape is familiar: a ladder of classes — real-time on top, the fair class beneath it, the idle floor below that — arbitrated among by fixed absolute priority, exactly as the multilevel queue census described. What changed is the inside of the biggest rung. The fair class does not run a queue at all, but a tree keyed by accounted time. The classic road and the Linux road, it turns out, are not rivals at every level of the design. Linux kept the classic answer for the *classes* question and replaced only the answer to the *fairness* question. That layered honesty is worth remembering when the close sets the two roads side by side.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'vruntime', def: 'The virtual runtime: a task’s actual runtime normalized by its weight — a common currency, and the one in which CFS compares who has run least.' },
      { term: 'red-black tree', def: 'A self-balancing binary search tree; CFS keeps the runnable tasks in one ordered by vruntime, so the leftmost node is always the least-served task.' },
      { term: 'min_vruntime', def: 'A monotonic value tracking the system’s progress; it advances with the tree’s left edge and never retreats.' },
      { term: 'nice value', def: 'The Unix politeness dial: −20 (highest priority) to +19 (lowest), with 0 the default; each step scales the task’s weight by roughly 1.25.' },
      { term: 'weight', def: 'The kernel’s numeric importance of a task — 1024 at nice 0; CPU shares are proportional to it.' },
      { term: 'SCHED_FIFO / SCHED_RR', def: 'The real-time pair: FIFO runs first-come within static priorities 1-99 with no timeslice; RR round-robins among same-priority real-time tasks.' },
    ],
  },
]

// ==================== seat 33 — part-os33-c.ts ====================

function os33QueuePanelSvg(): string {
  const band = (x: number, y: number, name: string, sub: string, cells: string): string =>
    `<rect x="${x}" y="${y}" width="300" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>` +
    `<text x="${x + 12}" y="${y + 22}" font-size="12.5" font-weight="700" fill="#1e293b">${name}</text>` +
    `<text x="${x + 12}" y="${y + 40}" font-size="12" fill="#64748b">${sub}</text>` +
    cells
  const cell = (x: number, y: number): string =>
    `<rect x="${x}" y="${y}" width="38" height="26" rx="5" fill="none" stroke="#2563eb" stroke-width="1.2"/>` +
    `<circle cx="${x + 12}" cy="${y + 13}" r="2" fill="#94a3b8"/><circle cx="${x + 19}" cy="${y + 13}" r="2" fill="#94a3b8"/><circle cx="${x + 26}" cy="${y + 13}" r="2" fill="#94a3b8"/>`
  return `<svg viewBox="0 0 760 360" role="img" aria-label="Two ways to schedule among the queues. Left panel, fixed absolute priority: the foreground RR queue always preempts and feeds the CPU; the background FCFS queue dispatches only when the foreground is empty, so under a busy foreground it starves. Right panel, time slicing: every window reserves 80 percent for the foreground and 20 percent for the background, so the background keeps a guaranteed slice." font-family="ui-sans-serif, system-ui, sans-serif">
  <line x1="380" y1="22" x2="380" y2="344" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="200" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">A — fixed absolute priority</text>
  <text x="560" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">B — time slicing between the queues</text>
  ${band(50, 58, 'foreground — RR', 'interactive work', cell(250, 70) + cell(296, 70))}
  ${band(50, 262, 'background — FCFS', 'batch renders', cell(250, 274) + `<rect x="296" y="274" width="38" height="26" rx="5" fill="none" stroke="#dc2626" stroke-width="1.8"/><text x="315" y="292" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">!</text>`)}
  <rect x="165" y="152" width="120" height="50" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="225" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">CPU</text>
  <line x1="200" y1="108" x2="200" y2="142" stroke="#d97706" stroke-width="2"/>
  <polygon points="200,150 194,138 206,138" fill="#d97706"/>
  <line x1="225" y1="262" x2="225" y2="212" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/>
  <polygon points="225,206 219,218 231,218" fill="#dc2626"/>
  <text x="233" y="240" font-size="12" fill="#dc2626">only if FG empty</text>
  <text x="62" y="330" font-size="12" fill="#dc2626">an unbroken foreground starves the background</text>
  ${band(410, 58, 'foreground — RR', 'interactive work', cell(610, 70) + cell(656, 70))}
  ${band(410, 262, 'background — FCFS', 'batch renders', cell(610, 274) + cell(656, 274))}
  <rect x="410" y="152" width="200" height="46" fill="#7c3aed"/>
  <rect x="610" y="152" width="100" height="46" fill="#334155"/>
  <text x="510" y="180" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">80 percent</text>
  <text x="660" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">20 percent</text>
  <line x1="510" y1="108" x2="510" y2="146" stroke="#d97706" stroke-width="2"/>
  <polygon points="510,152 504,140 516,140" fill="#d97706"/>
  <line x1="660" y1="262" x2="660" y2="208" stroke="#d97706" stroke-width="2"/>
  <polygon points="660,202 654,214 666,214" fill="#d97706"/>
  <text x="560" y="220" text-anchor="middle" font-size="12" fill="#059669">every window splits 80 / 20</text>
  <text x="410" y="336" font-size="12" fill="#334155">the guarantee: the background keeps its 20 percent — no starvation</text>
</svg>`
}

export const blocks33c: Block[] = [
  {
    kind: 'heading',
    text: 'Two Roads, One Panel of Criteria',
  },
  {
    kind: 'para',
    text: 'Set the two roads side by side and the chapter’s question — which scheduler should a mixed-workload machine run? — receives its full answer. The **classic road** is feedback by aging: observe bursts, demote the long, promote the starved, and accept that every behavior is one parameter setting away, for better and for worse. The **Linux road** is fairness by accounting: convert everyone’s running into vruntime, keep the runnable set in a red-black tree keyed by it, and always run the least-served task — exact proportional shares by construction, with the weights carrying all the tuning there is. Neither road is a special case of the other. They disagree about what the scheduler is *for* — classifying behavior, or refusing to classify at all.',
  },
  {
    kind: 'table',
    caption: 'The two roads of this lesson, priced side by side.',
    head: ['Dimension', 'The classic road: multilevel feedback', 'The Linux road: CFS accounting'],
    rows: [
      ['Guiding idea', 'approximate SJF by observing bursts', 'simulate the ideal multi-tasking CPU by accounting'],
      ['Starvation safety', 'aging — a parameter (ours: one rung per 30 ms of waiting)', 'structural — a frozen vruntime sinks to the left edge'],
      ['Tuning burden', 'queue count, per-queue algorithms, quanta, ages, entry rule', 'the nice weights alone'],
      ['Core structure', 'a ladder of queues', 'a red-black tree ordered by vruntime'],
      ['The pick', 'head of the highest non-empty queue', 'the leftmost node — smallest vruntime'],
      ['Cost of the machinery', 'trivial per pick — a queue head', 'insert/delete at $O(\\log n)$'],
      ['What it optimizes', 'waiting time, in SJF’s shape', 'exact proportional shares'],
    ],
  },
  {
    kind: 'para',
    text: 'Score both against 3.1’s panel and neither sweeps it. **Utilization and throughput**: both keep the CPU busy whenever work waits — the ladder drains its highest non-empty queue, CFS its leftmost node; neither idles on principle. **Turnaround**: the ladder chases SJF’s optimum, concentrating waiting time on the long jobs where it hurts least. CFS is deliberately blind to burst length, so a long job’s turnaround carries no SJF-shaped discount. **Waiting**: the same split — the ladder rewards the short, CFS the under-served, whatever their length. **Response**: the ladder keeps interactive jobs high, where their first turn comes inside one round of Q0. CFS bounds every task’s next turn by one rotation of the runnable set. And **variance** — the criterion 3.1’s census flagged as what interactive users actually feel — both roads buy low variance: the ladder by classification, CFS by rotation. The panel scores them even, with different strengths. The choice between them is a choice about which failure you fear more: mis-tuned parameters, or burst-blind fairness.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Both roads answer the same panel',
    text: 'The classic road forgives its ignorance of the future by learning each job’s character while it runs. The Linux road refuses to need foresight — or even hindsight: it guarantees proportional shares by construction, and the weights alone say how the shares divide. No starvation, interactive responsiveness, honest throughput — the three promises 3.2’s single-queue algorithms could only make one at a time.',
  },
  {
    kind: 'para',
    text: 'This closes the chapter’s own arc. Section 3.1 fixed the judging panel — the five criteria, and the lever honesty that the scheduler moves only ready-queue waiting time, never execution or I/O. Section 3.2 priced the single-queue algorithms on one workload and found each honest and each partial. This section gave the two industrial answers to the mixed workload — the classic ladder and Linux’s accounting, with Linux keeping a classic ladder *between* its classes even as it replaced the ladder *inside* its fair class. And the machinery this chapter bought does not stay politely inside scheduling. The preemption that makes RR, feedback, and CFS responsive is exactly what makes chapter 4’s races possible: a task preempted mid-update leaves shared data half-written, and synchronization is the discipline that repairs it. Chapter 5’s deadlocks wait just beyond. The Java-side craft of taming threads in code belongs to Java Programming, which picks up the programming end of this story.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE / UGC NET lens, one last time',
    text: 'Two repeat marks close the lesson. The multilevel queue structure: foreground-RR over background-FCFS, arbitration by fixed absolute priority (starvation) or time slicing (the 80/20-style guaranteed portions). And the CFS pick-leftmost rule: the leftmost node of the vruntime-ordered red-black tree runs next, with insert and delete at $O(\\log n)$. The nice census’s arithmetic — 1024, 1277, 2301, and the 55.5/44.5 split — is a favorite numerical in both exams’ scheduling questions.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A multilevel queue scheduler partitions the ready queue into a foreground queue served by RR and a background queue served by FCFS. What must the designer still add before the system can run?',
        options: [
          'A larger time quantum for the FCFS queue, since FCFS is preemptive and needs one',
          'A rule for scheduling among the queues — for instance fixed absolute priority, or time slicing such as 80 percent to the foreground and 20 percent to the background',
          'A red-black tree that orders both queues by vruntime',
          'An aging rule that promotes background jobs into the foreground queue every 10 ms',
          'Nothing more — the two per-queue algorithms fully determine the schedule',
        ],
        answer: 1,
        explain: 'Partitioning creates two independent schedulers and one shared CPU, so an arbiter between the queues is mandatory: fixed absolute priority (with its starvation risk) or time slicing (with guaranteed portions, classically 80/20) — that is index 1. Index 0 fails because FCFS is non-preemptive and needs no quantum at all. Index 2 confuses the design with Linux CFS, whose vruntime-keyed tree replaces queues rather than arbitrating between them. Index 3 confuses the plain multilevel queue with the feedback extension — and 10 ms is 3.2’s aging tick, not a rule of this structure. Index 4 is the trap: the among-queues decision is a real, separate design question, which is exactly what this item tests.',
      },
      {
        q: 'In a multilevel feedback queue scheduler, a process that uses too much CPU — surrendering the processor only when its quantum expires — is',
        options: [
          'promoted to a higher-priority queue so it can finish sooner',
          'kept in its queue but moved to the head of the line',
          'terminated as a confirmed CPU hog',
          'demoted to a lower-priority queue, freeing the upper queues for interactive work',
          'run from its first arrival without any quantum at all',
        ],
        answer: 3,
        explain: 'Demotion on quantum expiry is the census’s second motion: a full quantum is read as evidence of a long burst, so the process sinks one rung and the high queues stay with the short-burst, interactive population — index 3. Index 0 reverses the rule: promotion is reserved for processes that wait too long in low queues. Index 1 fails because nothing in the rule rewards exhausting a quantum — a reward would defeat the classification. Index 2 fails because the design never kills; it demotes, and the process still completes at the bottom rung. Index 4 describes FCFS-without-quantum, which at best is the fate of a job only after two demotions to the bottom queue, never the response to a first long burst.',
      },
      {
        q: 'Linux CFS keeps the runnable tasks in a red-black tree ordered by vruntime. Which task does the scheduler pick to run next?',
        options: [
          'the task with the largest weight',
          'the task with the highest nice value',
          'the leftmost node — the task with the smallest vruntime',
          'the rightmost node — the task with the largest vruntime',
          'the task that has waited the longest number of turns',
        ],
        answer: 2,
        explain: 'The pick rule is the leftmost node: the smallest vruntime is the least-served task, and it runs next, with insertions and deletions costing $O(\\log n)$ — index 2. Index 0 fails because weight never picks directly: it shapes the *rate* at which vruntime accrues, bending the clock rather than ranking the queue. Index 1 is the classic trap — the highest nice value is +19, the *lowest* priority, and even a low nice number acts only through weight. Index 3 is exactly reversed: the largest vruntime is the most-served task, the last one fairness owes. Index 4 describes aging by waiting turns — feedback logic, not accounting logic; CFS never counts turns.',
      },
      {
        q: 'Two always-runnable tasks compete: one at nice 0 (weight 1024) and one a single step nicer (weight 1277). Roughly how does CFS split the CPU between them?',
        options: [
          '≈ 55.5 percent to the nicer task and ≈ 44.5 percent to the other',
          '50 / 50 — it is the Completely Fair Scheduler, after all',
          '≈ 44.5 percent to the nicer task and ≈ 55.5 percent to the other',
          '100 / 0 — the heavier weight preempts the lighter one entirely',
          '≈ 75 / 25, since each nice step multiplies the weight by about 1.25',
        ],
        answer: 0,
        explain: 'Shares follow weights: the nicer task holds $1277/(1277+1024) = 1277/2301 \\approx 0.555$, about 55.5 percent, and the default task holds $1024/2301 \\approx 0.445$, about 44.5 percent — index 0. Index 1 mistakes the name: fair means proportional to weight, so unequal weights give unequal shares. Index 2 is the reversal — the heavier task gets more, not less. Index 3 invents preemption: weight bends the clock, it never monopolizes, which is why the lighter task still receives its 44.5 percent. Index 4 misapplies the factor: a 1.25 ratio of weights divides by the *sum*, $1.25/2.25 \\approx 0.555$, not by one; 3:1 would require a far larger weight ratio than one nice step.',
      },
      {
        q: 'Which Linux scheduling policy gives real-time tasks static priorities in the 1-99 band and schedules same-priority real-time tasks round-robin?',
        options: [
          'SCHED_FIFO',
          'SCHED_OTHER',
          'SCHED_BATCH',
          'SCHED_IDLE',
          'SCHED_RR',
        ],
        answer: 4,
        explain: 'SCHED_RR is round-robin among same-priority real-time tasks within the static 1-99 band — index 4. SCHED_FIFO shares the band and the first-come behavior, but a FIFO task runs until it yields, blocks, or is preempted by a *higher* real-time priority: no timeslice among equals, which is exactly what the question adds. SCHED_OTHER (alias SCHED_NORMAL) is the CFS fair class for ordinary tasks — vruntime, not static RT priorities. SCHED_BATCH is the fair class’s throughput-oriented background policy. SCHED_IDLE is the extreme floor, for tasks that should run only when nothing else wants the CPU.',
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
            q: 'A workstation runs an interactive foreground on an RR queue with a 5 ms quantum and a batch background on an FCFS queue. The designer first chooses fixed absolute priority for the foreground. (a) Explain precisely why the background can starve. (b) Name the standard alternative arbitration and give the classic reservation it makes. (c) State the one-line guarantee that alternative buys.',
            solution: [
              'Take fixed absolute priority: the background dispatches only when the foreground queue is completely empty.',
              'So, an unbroken stream of interactive arrivals — exactly the short-burst population the census says dominates — keeps the foreground non-empty indefinitely, and the background never runs.',
              'Now, the standard alternative is time slicing among the queues: reserve a fixed portion of every window for each queue — classically 80 percent foreground, 20 percent background.',
              'Check: RR schedules inside the foreground’s share and FCFS inside the background’s, so both algorithms survive unchanged.',
              'Hence the guarantee: the background keeps 20 percent of the CPU no matter how busy the foreground becomes — starvation is impossible by construction, not by luck.',
            ],
            answer: 'Fixed priority starves the background under any non-empty foreground; time slicing with an 80/20 reservation guarantees the background its slice.',
            figures: [
              {
                caption: 'Two ways to schedule among the queues. Left: fixed absolute priority — the foreground RR queue always preempts and feeds the CPU; the background FCFS queue dispatches only when the foreground is empty, so under a busy foreground it starves. Right: time slicing — every window reserves 80 percent for the foreground and 20 percent for the background, so the background keeps a guaranteed slice.',
                svg: os33QueuePanelSvg(),
              },
            ],
          },
          {
            q: 'Our feedback ladder runs Q0 as RR with a 5 ms quantum, Q1 as RR with a 10 ms quantum, and Q2 as FCFS. Job A — a 20 ms CPU burst — arrives at $t = 0$ into an otherwise empty system. Walk A to completion: which queue serves which stretch, and when does A finish?',
            solution: [
              'Take A’s entry at Q0, the rung every new job enters.',
              'So, Q0’s RR serves A from 0 to 5; the quantum expires with 15 ms of burst remaining, and A demotes to the tail of Q1.',
              'Now, with Q0 empty, Q1’s RR serves A from 5 to 15; the 10 ms quantum expires with 5 ms remaining, and A demotes into Q2.',
              'Check: Q0 and Q1 are both empty, so Q2’s FCFS runs A from 15 to 20 — done at $t = 20$, having touched all three rungs.',
              'Hence the ladder classified A as long from behavior alone: two expired quanta, no burst estimate ever requested — SJF’s information, learned by observation.',
            ],
            answer: 'Q0 serves 0 to 5, Q1 serves 5 to 15, Q2 serves 15 to 20; A finishes at t = 20 ms.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Job S — an interactive 4 ms burst — sits in Q2 of our ladder, sunk there by an unusually heavy earlier stretch, while an unbroken stream of short arrivals keeps Q0 busy. Our aging rule promotes a low-queue job one rung after 30 ms of waiting. (a) When does S first reach Q1? (b) When does S first reach Q0? (c) What happens to both answers if the age parameter is 10 ms instead — and what does that illustrate about the design?',
            solution: [
              'Take S starving in Q2 at $t = 0$, with Q0 permanently busy.',
              'So, after 30 ms of waiting, the aging rule fires and S is promoted to Q1 — which still cannot dispatch, because Q1 runs only when Q0 is empty.',
              'Now, S keeps waiting in Q1; at 60 ms of total waiting — 30 ms more — the rule fires again, and S reaches Q0.',
              'Check: inside Q0’s RR round, S’s 4 ms burst finishes within one round of the queue, so the wait below the top rung was bounded at 60 ms — two rungs at 30 ms each.',
              'Hence, with an age of 10 ms the same climb takes only 20 ms total — $2 \\times 10$ — but every low queue then promotes its waiters far more often: the bound tightens linearly while the promotion traffic grows.',
              'This is the design space in one number: aging is parameterized, not fixed, and the parameter is a trade, not a truth.',
            ],
            answer: 'S reaches Q1 at 30 ms and Q0 at 60 ms; with a 10 ms age, at 10 ms and 20 ms — the starvation bound is linear in the age parameter.',
            figures: [
              {
                caption: 'The feedback ladder the audit walks: S promoting up Q2 → Q1 → Q0 as its wait ages past each promotion threshold, while the long CPU-bound job sits demoted at the bottom.',
                svg: os33FeedbackLadderSvg(),
              },
            ],
          },
          {
            q: 'Two always-runnable tasks, both at nice 0 (weight 1024 each), are compared by CFS. T1 has accumulated vruntime 20 ms; T2 has vruntime 6 ms. (a) Which runs first, and why? (b) How much accounted time must T2 receive before the two vruntimes draw level? (c) Describe the steady state that follows. (d) What changes if T2 is one step nicer, at weight 1277?',
            solution: [
              'Take the pick rule: the leftmost node of the vruntime tree runs next, so T2 — the smaller vruntime, 6 against 20 — runs first.',
              'So, with equal weights both tasks accrue vruntime one-for-one with runtime (normalization $1024/1024 = 1$), and T2 needs $20 - 6 = 14$ ms of running to draw level.',
              'Now, from that meeting point CFS alternates the pair — in 5 ms slices in our figure — and the two vruntimes climb together, never more than one slice apart: the figure’s two lines converge at 20 and then rise in lockstep.',
              'Check: this rotation is exactly the ideal two-task CPU — each at $1/2$ speed — rebuilt on hardware that runs one task at a time.',
              'Hence, at weight 1277, T2’s vruntime clock ticks at $1024/1277 \\approx 0.80$ of T1’s rate, so it needs more wall time to level and holds the larger share — the race settles at roughly 55.5 to 44.5 in T2’s favor.',
            ],
            answer: 'T2 runs first; it needs 14 ms of accounted time to draw level; they then alternate in slices and climb together; at weight 1277 the shares settle at ≈ 55.5 / 44.5 in T2’s favor.',
            figures: [
              {
                caption: 'The vruntime walk: T2 (vruntime 6 ms) runs first and climbs for 14 ms of accounted time while T1 (vruntime 20 ms) waits flat; the lines meet at vruntime 20 at $t = 14$ ms, then the tasks alternate in 5 ms slices and climb together.',
                svg: os33VruntimeWalkSvg(),
              },
            ],
          },
          {
            q: 'Price one step of nice. T_hi runs at nice −1 (weight 1277); T_0 runs at nice 0 (weight 1024); both are always runnable. (a) Derive the long-run CPU split. (b) How much CPU does each receive in a 10 ms window? (c) Why does the heavier task not simply monopolize the CPU?',
            solution: [
              'Take the weights: 1277 for T_hi and 1024 for T_0.',
              'So, T_hi’s share is its weight over the pair’s total: $1277/(1277+1024) = 1277/2301 \\approx 0.555$, about 55.5 percent.',
              'Now, T_0 holds the complement: $1024/2301 \\approx 0.445$, about 44.5 percent — an 11-point gap from one click of the dial.',
              'Check a 10 ms window: T_hi receives $10 \\times 0.555 \\approx 5.55$ ms and T_0 receives $10 \\times 0.445 \\approx 4.45$ ms, and $5.55 + 4.45 = 10$ — the window closes exactly.',
              'Hence no monopoly: weight bends the clock, it never preempts — T_hi’s vruntime accrues at $1024/1277 \\approx 0.80$ of the wall rate, so it lingers left and is picked more often, but T_0’s advancing vruntime keeps returning it to the left edge.',
              'Nice is a proportional dial, not a rank.',
            ],
            answer: 'The split is ≈ 55.5 / 44.5; in a 10 ms window, ≈ 5.55 ms and ≈ 4.45 ms; no monopoly because weight only slows the vruntime clock — it never preempts.',
            figures: [
              {
                caption: 'The nice-weight race in one 10 ms window: the weight-1277 task (nice −1) takes ≈ 5.55 ms and the weight-1024 task (nice 0) takes ≈ 4.45 ms — the 55.5 / 44.5 split that a single step of nice buys, with the slower vruntime clock (1024/1277 ≈ 0.80×) that produces it.',
                svg: os33NiceRaceSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Your machine must host a mixed workload: an interactive foreground of many 4 ms bursts (editors, terminals) and a background render whose bursts run 20 ms each, endlessly. You may deploy either road: (i) our three-queue feedback ladder — Q0 RR with a 5 ms quantum, Q1 RR with a 10 ms quantum, Q2 FCFS, aging one rung per 30 ms — or (ii) CFS accounting with every task in one fair class at nice 0, weight 1024. Price both roads on starvation safety, interactive response, and tuning burden. Which road would you sign off, and what single workload fact could flip your choice?',
            solution: [
              'Take the ladder first. The 20 ms render bursts exhaust Q0’s 5 ms quantum and Q1’s 10 ms quantum and sink to Q2’s FCFS — the batch work self-classifies.',
              'So, the interactive 4 ms bursts finish inside Q0’s first quantum; they wait only for their RR round in Q0, and response stays snappy.',
              'Check starvation: the aging rule bounds any Q2 wait at 60 ms to reach the top — $2 \\times 30$ — but that bound is a parameter choice, and the ladder needed five decisions to get here (queue count, per-queue algorithms, quanta, age, entry rule).',
              'Now, CFS: every task, hog or editor, sits in one tree at weight 1024, so the 20 ms bursts take the same share as the 4 ms editors — no SJF shape, only rotation; a waiter is bounded by one rotation of the runnable set, and starvation is structurally impossible because a frozen vruntime sinks to the left edge.',
              'Check tuning: one knob — nice — left untouched at 0; nothing to mis-set.',
              'Hence the sign-off turns on which failure you fear: if the interactive latency budget is tight and the burst populations are truly bimodal, the ladder’s SJF-shaped waiting wins the response column and I sign the ladder; if predictability under an unknown, shifting load matters more, CFS signs itself.',
              'The flip fact: if the two populations are not bimodal — if burst lengths mix freely — the ladder’s classification buys little and its parameters only add risk, so the fairness-by-accounting road wins outright.',
            ],
            answer: 'Ladder: SJF-shaped response, starvation bounded only by the 60 ms aging parameter, five tuning decisions. CFS: burst-blind exact fairness, structural no-starvation, one untouched knob. Sign off on the ladder only if the workload is truly bimodal and latency-critical; otherwise CFS.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 3R — part-os3R-a.ts ====================

function os3RUnitMapSvg(): string {
  const p: string[] = []
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  p.push(`<svg viewBox="0 0 960 600" role="img" aria-label="The unit map: chapter 2's ready queue feeds the criteria panel of seat 3.1, the panel prices the algorithm census of seat 3.2, the mixed-workload problem drives the two roads of seat 3.3, and the bought preemption opens chapter 4's race problem. Each arrow label names the bridge it carries.">`)
  p.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  p.push(`<text x="480" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit map — three seats, six bridges</text>`)
  p.push(`<text x="480" y="50" text-anchor="middle" font-size="12" fill="#059669">one honest chain: from chapter 2's ready queue to chapter 4's race problem</text>`)
  // chapter 2 node
  p.push(`<rect x="24" y="250" width="150" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<text x="99" y="276" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">CH. 2</text>`)
  p.push(`<text x="99" y="294" text-anchor="middle" font-size="12" fill="#1e293b">the ready queue</text>`)
  p.push(`<text x="99" y="312" text-anchor="middle" font-size="12" fill="#d97706">the dispatch edge</text>`)
  p.push(`<text x="100" y="364" text-anchor="middle" font-size="12" fill="#059669">1.2's mode transitions</text>`)
  p.push(`<text x="100" y="382" text-anchor="middle" font-size="12" fill="#059669">pay the dispatch latency</text>`)
  // island 3.1
  p.push(`<rect x="250" y="70" width="250" height="200" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<text x="375" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">SEAT 3.1</text>`)
  p.push(`<text x="375" y="113" text-anchor="middle" font-size="12" fill="#334155">the criteria panel</text>`)
  p.push(`<line x1="262" y1="123" x2="488" y2="123" stroke="#94a3b8" stroke-width="1"/>`)
  const rows31: { body: string, tail: string }[] = [
    { body: "utilization · ", tail: "MAX" },
    { body: "throughput · ", tail: "MAX" },
    { body: "turnaround · ", tail: "MIN" },
    { body: "waiting · ", tail: "MIN" },
    { body: "response · ", tail: "MIN" },
  ]
  rows31.forEach((r, i) => {
    p.push(`<text x="375" y="${145 + i * 24}" text-anchor="middle" font-size="12" fill="#1e293b">${r.body}<tspan fill="#7c3aed" font-weight="700">${r.tail}</tspan></text>`)
  })
  p.push(`<text x="375" y="259" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">the lever: waiting time only</text>`)
  // island 3.2
  p.push(`<rect x="580" y="70" width="250" height="200" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<text x="705" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">SEAT 3.2</text>`)
  p.push(`<text x="705" y="113" text-anchor="middle" font-size="12" fill="#334155">the algorithm census · avg wait</text>`)
  p.push(`<line x1="592" y1="123" x2="818" y2="123" stroke="#94a3b8" stroke-width="1"/>`)
  const rows32: { name: string, value: string }[] = [
    { name: "FCFS — ", value: "14.67" },
    { name: "SJF — ", value: "4.67" },
    { name: "RR-5 — ", value: "9.67" },
  ]
  rows32.forEach((r, i) => {
    p.push(`<text x="705" y="${145 + i * 24}" text-anchor="middle" font-size="12" fill="#1e293b">${r.name}<tspan fill="#7c3aed" font-weight="700">${r.value}</tspan> ms</text>`)
  })
  p.push(`<text x="705" y="217" text-anchor="middle" font-size="12" fill="#334155">the convoy · the SRTF cut</text>`)
  p.push(`<text x="705" y="236" text-anchor="middle" font-size="12" fill="#334155">aging: +1 per 10 ms</text>`)
  p.push(`<text x="705" y="255" text-anchor="middle" font-size="12" fill="#334155">the quantum trade: 80 percent</text>`)
  // island 3.3
  p.push(`<rect x="380" y="400" width="270" height="170" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<text x="515" y="426" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">SEAT 3.3</text>`)
  p.push(`<text x="515" y="443" text-anchor="middle" font-size="12" fill="#334155">the two roads</text>`)
  p.push(`<line x1="392" y1="453" x2="638" y2="453" stroke="#94a3b8" stroke-width="1"/>`)
  p.push(`<text x="515" y="475" text-anchor="middle" font-size="12" fill="#1e293b">the feedback ladder — aging</text>`)
  p.push(`<text x="515" y="495" text-anchor="middle" font-size="12" fill="#1e293b">CFS — vruntime, the leftmost pick</text>`)
  p.push(`<text x="515" y="525" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">two cures for starvation</text>`)
  // chapter 4 node
  p.push(`<rect x="790" y="402" width="150" height="96" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<text x="865" y="428" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">CH. 4</text>`)
  p.push(`<text x="865" y="448" text-anchor="middle" font-size="12" fill="#1e293b">the race problem</text>`)
  p.push(`<text x="865" y="466" text-anchor="middle" font-size="12" fill="#1e293b">the buffer, guarded</text>`)
  // edge 1: ch2 -> 3.1
  p.push(`<line x1="174" y1="285" x2="242" y2="186" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="248,177 245.8,187.6 238.9,182.8" fill="#7c3aed"/>`)
  p.push(`<text x="192" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>the dispatch edge</text>`)
  // edge 2: 3.1 -> 3.2
  p.push(`<line x1="500" y1="170" x2="568" y2="170" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="578,170 568,165.8 568,174.2" fill="#7c3aed"/>`)
  p.push(`<text x="539" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>pricing</text>`)
  p.push(`<text x="539" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>the panel</text>`)
  // edge 3: 3.2 -> 3.3
  p.push(`<line x1="700" y1="270" x2="605" y2="383" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="598,391 601.3,380.7 607.7,386.1" fill="#7c3aed"/>`)
  p.push(`<text x="565" y="322" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>the mixed-workload</text>`)
  p.push(`<text x="565" y="342" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>problem</text>`)
  // edge 4: 3.3 -> ch4
  p.push(`<line x1="650" y1="478" x2="776" y2="469" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="786,468 776.3,472.9 775.7,464.5" fill="#7c3aed"/>`)
  p.push(`<text x="720" y="440" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>the bought preemption</text>`)
  p.push(`<text x="718" y="505" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>meets the races</text>`)
  p.push(`</g>`)
  p.push(`</svg>`)
  return p.join("")
}

function os3RTradesLedgerSvg(): string {
  const rows: { name: string, sub: string, buys: string[], costs: string[] }[] = [
    {
      name: "FCFS", sub: "first come, first served",
      buys: ["a queue anyone can implement —", "no estimates, no timers,", "no tuning knobs to mis-set"],
      costs: ["the convoy: the short jobs wait", "for the big one to leave the CPU", "(<tspan fill=\"#7c3aed\">14.67</tspan> → <tspan fill=\"#7c3aed\">4.67</tspan> ms reordered)"],
    },
    {
      name: "SJF", sub: "shortest job first",
      buys: ["provably the least average wait", "when all arrive together", "(<tspan fill=\"#7c3aed\">4.67</tspan> ms on the flagship)"],
      costs: ["clairvoyance: it must know every", "burst length in advance — and the", "future does not hand those out"],
    },
    {
      name: "RR", sub: "round robin, quantum q",
      buys: ["a first response for every task,", "early, on a clock", "(RR-5: <tspan fill=\"#7c3aed\">9.67</tspan> ms average wait)"],
      costs: ["switch overhead on every slice,", "and the long job stretched", "to the back of the strip"],
    },
    {
      name: "FEEDBACK", sub: "the multilevel ladder",
      buys: ["queues that learn — promote the", "patient, demote the greedy,", "aging tuned per system"],
      costs: ["a dial for everything: queue count,", "per-queue rules, promotion ages —", "tunable means fragile"],
    },
    {
      name: "CFS", sub: "Linux's fair scheduler",
      buys: ["exact fairness by accounting —", "vruntime and the leftmost pick,", "starvation impossible by arithmetic"],
      costs: ["bookkeeping on every tick, and", "tree walks at O(log n) for each", "insert and delete"],
    },
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 940 470" role="img" aria-label="The trades ledger: five rows — FCFS, SJF, round robin, multilevel feedback, and CFS — each showing in green what the road buys and in red what it costs.">`)
  p.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  p.push(`<text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The trades ledger — five roads, five purchases, five bills</text>`)
  p.push(`<text x="470" y="46" text-anchor="middle" font-size="12" fill="#059669">what each scheduling road buys on the left, and the bill it runs up on the right</text>`)
  p.push(`<rect x="55" y="56" width="830" height="34" fill="#e2e8f0"/>`)
  rows.forEach((_, i) => {
    const y0 = 90 + i * 64
    if (i % 2 === 0) {
      p.push(`<rect x="55" y="${y0}" width="830" height="64" fill="#e2e8f0"/>`)
    } else {
      p.push(`<rect x="55" y="${y0}" width="830" height="64" fill="#e2e8f0"/>`)
    }
  })
  for (let i = 1; i < 5; i++) {
    p.push(`<line x1="55" y1="${90 + i * 64}" x2="885" y2="${90 + i * 64}" stroke="#94a3b8" stroke-width="1"/>`)
  }
  p.push(`<line x1="215" y1="56" x2="215" y2="410" stroke="#94a3b8" stroke-width="1"/>`)
  p.push(`<line x1="545" y1="56" x2="545" y2="410" stroke="#94a3b8" stroke-width="1"/>`)
  p.push(`<line x1="55" y1="90" x2="885" y2="90" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<rect x="55" y="56" width="830" height="354" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<text x="135" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE ROAD</text>`)
  p.push(`<text x="380" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">WHAT IT BUYS</text>`)
  p.push(`<text x="715" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">WHAT IT COSTS</text>`)
  rows.forEach((r, i) => {
    const y0 = 90 + i * 64
    p.push(`<text x="135" y="${y0 + 26}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${r.name}</text>`)
    p.push(`<text x="135" y="${y0 + 46}" text-anchor="middle" font-size="12" fill="#334155">${r.sub}</text>`)
    r.buys.forEach((b, k) => {
      p.push(`<text x="227" y="${y0 + 22 + k * 16}" font-size="12" fill="#334155">${b}</text>`)
    })
    r.costs.forEach((c, k) => {
      p.push(`<text x="557" y="${y0 + 22 + k * 16}" font-size="12" fill="#dc2626">${c}</text>`)
    })
  })
  p.push(`<text x="470" y="442" text-anchor="middle" font-size="12" fill="#059669">no road wins on all five judges — the panel, not the podium, decides</text>`)
  p.push(`</g>`)
  p.push(`</svg>`)
  return p.join("")
}

export const blocks3Ra: Block[] = [
  { kind: "heading", text: "The Unit Census — Three Seats, Three Flagships" },
  { kind: "para", text: "A review is not a replay. This unit was three lessons, and you have walked all three — the criteria panel of 3.1, the algorithm census of 3.2, the two roads of 3.3. Each lesson ended with numbers the engine had verified before you ever saw them: one workload priced three ways, one preemption cut in half by a single rule, one race between nice neighbours split to a tenth of a percent. Can you feel the shape of that? You were handed facts already checked. This closing lesson re-asks the unit's questions in a different order. It re-prices its argument on a fresh workload. And it re-connects every edge the unit quietly crossed. Chapter 2 named the ready queue and the scheduler pair in one passing breath. This chapter owned them. The review's first job is to make that ownership permanent." },
  { kind: "para", text: "Start where the unit started, with the judges. Picture five teachers watching one race. Each teacher looks for a different thing. Seat 3.1 built exactly that: a panel of five criteria. Every algorithm that followed was priced against that panel. No algorithm wins on all five — which is why the criteria are a panel and not a podium. The table below restates the census in one place. Read the middle column as the question each judge asks. Read the right column as the direction the honest answer must move." },
  {
    kind: "table",
    caption: "The criteria census of 3.1: five judges — two to push up, three to push down.",
    head: ["Criterion", "The question it asks", "Direction"],
    rows: [
      ["CPU utilization", "What fraction of the time is the CPU truly busy? About 40 percent on a lightly loaded system, 90 percent on a heavily loaded one.", "Maximize"],
      ["Throughput", "How many processes complete per unit of time?", "Maximize"],
      ["Turnaround time", "How long from hand-in to completion? The waiting, executing, and I/O periods, added up.", "Minimize"],
      ["Waiting time", "How long does the process stand in the ready queue, counting every piece of the wait?", "Minimize"],
      ["Response time", "How long from asking a request until the FIRST answer comes back — not the last?", "Minimize"],
    ],
  },
  { kind: "callout", tone: "insight", title: "The lever honesty", text: "The formal sentence: the CPU-scheduling algorithm does not affect the time a process spends executing or doing I/O. It moves exactly one thing: the ready-queue waiting time. Turnaround improves only insofar as waiting improves, because the executing and I/O periods belong to the program and its devices, not to the queue. In five-year-old words: think of a birthday cake already baked. The scheduler cannot bake it faster. It only decides how long your slice waits in the queue before its turn at the table. Waiting is the one thing it owns. So when a claim promises a scheduler that makes jobs run faster, ask which of the five judges is actually being moved — the honest answer is always the same one." },
  { kind: "callout", tone: "exam", title: "The variance honesty — a repeat mark", text: "Interactive systems prefer low VARIANCE in response time over a lower average: a user feels the outlier, never the millisecond shaved off some mean. In five-year-old words: would you rather wait exactly five minutes for your snack every single time, or sometimes two minutes and sometimes twenty? The same average can hide wild surprises. Predictable beats flashy. The GATE CSE S8 and UGC NET U5 papers ask the criteria definitions straight — utilization's 40-to-90 percent band, response's first-not-last span — and both love the trap of quoting a turnaround where a wait was asked. The quiz at this lesson's end rehearses exactly that trap, baited with the unit's own true numbers." },
  { kind: "para", text: "Beneath the panel sits the fact that makes scheduling a problem at all. Process execution is a cycle of CPU bursts and I/O bursts, one after another, until the process exits. A burst is a run of work between two rests. The histogram of CPU burst lengths is exponential: short bursts dominate, and long ones are rare. That single shape splits the world into the two profiles every real workload mixes. The I/O-bound program has many very short CPU bursts. The CPU-bound program has a few long ones. Every quantum decision in 3.2 lived inside this histogram. The rule of thumb — 80 percent of CPU bursts should be shorter than the quantum — is a statement about where the exponential's mass sits. And the quantum trade's two failure modes are the histogram's two tails. A quantum can grow so large that round robin decays into FCFS. Or shrink so small that the switch overhead dominates the very work being switched." },
  { kind: "para", text: "Two definitions from 3.1 carry the whole preemption story, and the review needs them standing up. A scheduling decision may occur at four kinds of moments. Two are always available: when a process switches from running to waiting — it requests I/O or a wait — and when a process exits. Two more exist only if the scheduler is PREEMPTIVE: when a running process is interrupted into the ready state, and when a waiting process is made ready by a completion. A non-preemptive scheduler therefore runs a burst to its end and decides only at the always-on moments. The entity that executes any decision is the dispatcher — the module that gives control of the CPU to the process the scheduler chose. Its work is threefold: the switch, the mode switch, and the jump to the user program. The time that work takes is dispatch latency, and it is the unit's constant tax. Every switch an algorithm buys, the dispatcher is paid. Picture a relay race: the dispatcher is the hand that passes the baton, and the handover itself takes time." },
  { kind: "para", text: "Seat 3.2 opened with a workload built for this chapter and priced it honestly, three times over. Three processes — A needing 20 ms, B needing 4 ms, C needing 6 ms — are all available at time 0 in the order A, B, C. First come, first served runs A from 0 to 20, B from 20 to 24, C from 24 to 30. The waits are 0, 20, and 24 ms, for an average of $44/3 \\approx 14.67$ ms. The turnarounds are 20, 24, and 30 ms, for an average of $74/3 \\approx 24.67$ ms. Nothing about the mechanism was clever — and that is the point. FCFS is the policy with nothing to configure, nothing to estimate, nothing to tune. Its price list is short for exactly that reason. It is the queue at the water tap: first in line drinks first." },
  { kind: "para", text: "Then the unit turned the same three jobs around, and the disease appeared. Reordered B, C, A, the very same bursts price at waits of 0, 4, and 10 ms — an average of $14/3 \\approx 4.67$ ms, exactly one third of the first order's bill. The average turnaround falls from $74/3 \\approx 24.67$ to $44/3 \\approx 14.67$ ms. That is the convoy effect: all the short processes wait for the one big process to get off the CPU. Picture one big truck parked at the front of a narrow lane. Every bicycle behind it waits for the truck to move. Shortest job first, told the burst lengths, walks B 0-4, C 4-10, A 10-30 and posts the same $14/3 \\approx 4.67$ ms average wait — provably the best any order can do when everything arrives together. But it is impossible to run honestly, because the future does not hand out its burst lengths." },
  { kind: "para", text: "Round robin with a 5 ms quantum bought the third price. The long burst is sliced. Every task reaches the CPU early. The waits come to 10, 5, and 14 ms — an average of $29/3 \\approx 9.67$ ms — with turnarounds of 30, 9, and 20 ms, an average of $59/3 \\approx 19.67$ ms. The purchase is responsiveness: no task waits behind a stranger's whole burst, and the response to every task shortens. The bill is paid in switches — every slice boundary is a dispatch, and every dispatch pays dispatch latency. The long job pays too, in patience: its completion is stretched toward the end of the strip. The census table compresses the whole argument into three rows." },
  {
    kind: "table",
    caption: "The algorithm census: one workload, three honest prices.",
    head: ["Algorithm", "Average wait", "Average turnaround", "The honest verdict"],
    rows: [
      ["FCFS", "$44/3 \\approx 14.67$ ms", "$74/3 \\approx 24.67$ ms", "convoy-honest — the short jobs queue behind A's whole 20 ms"],
      ["SJF", "$14/3 \\approx 4.67$ ms", "$44/3 \\approx 14.67$ ms", "provably optimal for average wait — but it needs the burst lengths the future does not hand out"],
      ["RR-5", "$29/3 \\approx 9.67$ ms", "$59/3 \\approx 19.67$ ms", "responsive to every task — but the switch overhead and the stretched long job are the price"],
    ],
  },
  { kind: "para", text: "The preemption witness priced the cost of NOT switching. A (20 ms) arrives at 0 and starts. B (4 ms) arrives at t = 3. Non-preemptive SJF finishes A first, and B waits 17 ms — the pair averages 8.5 ms of waiting. SRTF — preemptive SJF — compares what is LEFT rather than what was asked. At t = 3, A has 17 ms remaining and B has 4. So the switch fires at once: B runs 3-7, A resumes 7-24, and the waits become 4 ms and 0. One decision cuts the average from 8.5 ms to 2 ms. That is the whole argument for the interrupt switch, compressed into a single line." },
  { kind: "para", text: "Priority brought the unit's first disease-and-cure pair. Three jobs — P1, high priority, needing 8 ms; P2, mid, needing 5 ms; P3, low, needing 9 ms — run in priority order and wait 0, 8, and 13 ms, an average of 7 ms. The disease: an endless stream of high-priority arrivals starves P3 indefinitely. Plain priority scheduling has no floor. The cure: aging, the rule that raises the effective priority of a job as it waits. The unit's rule adds one priority point per 10 ms waited. So the cure is a small honest table — 10 ms of waiting buys +1, 20 ms buys +2, 30 ms buys +3 — until the queue must let the patient in. Seat 3.3 will generalize this from a fixed rule into a design space." },
  { kind: "para", text: "Seat 3.3 asked the census question: why should the ready queue be ONE queue? The multilevel answer partitions it. A foreground queue serves the interactive work. A background queue serves the batch. Each partition keeps its own algorithm, plus a rule for scheduling among the partitions: fixed absolute priority, which starves the bottom, or time slicing between the queues, which does not. The multilevel FEEDBACK flagship adds motion to the partitioning. A process that waits too long in a low queue is PROMOTED. A process that yields the CPU is DEMOTED. The queue count, the per-queue algorithms, and the promotion and demotion ages are all parameters — aging parameterized rather than fixed. That is the design's power and, as this lesson's fourth section will price, its fragility. And Linux walked a different road entirely: fairness by accounting — vruntime, the red-black tree, the leftmost pick — instead of fairness by feedback." },
  { kind: "callout", tone: "historical", title: "CFS — the design and the dates", text: "The Completely Fair Scheduler, merged in Linux 2.6.23 (October 2007, Ingo Molnár), models an ideal multi-tasking CPU that would run every runnable task in parallel at a speed of one over the number of runnable tasks. Real hardware cannot do that, so CFS accounts instead. Virtual runtime — vruntime — tracks actual runtime normalized by weight. The runnable tasks live in a time-ordered red-black tree. The LEFTMOST node, the smallest vruntime, runs next. Insert and delete are O(log n). And min_vruntime advances monotonically as the system's progress marker. From kernel 6.6 the seat belongs to EEVDF. Nice values run −20 (highest priority) to +19 (lowest), default 0. The weight table gives nice 0 the weight 1024, and each step multiplies the weight by roughly 1.25. So a two-task race one nice step apart splits the CPU roughly 55.5 percent to 44.5 percent, from 1277 against 1024." },
  { kind: "para", text: "Laid side by side, the three seats make one shape: a panel of judges, a census of prices, and two roads built for the case no single price covers. Every road on the census is a standing trade — something bought, something billed. This review will walk the five trades twice. Once here, compressed into a figure. Then again in the fourth section, in prose, with the unit's own numbers as the receipts. The ledger below is the whole unit on one panel." },
  { kind: "figure", caption: "The trades ledger: what each of the five roads buys (left column, green) and what it bills (right column, red) — FCFS's simplicity against its convoy, SJF's optimality against its clairvoyance, RR's responsiveness against its switches and stretches, the feedback ladder's tunability against its fragility, CFS's exactness against its accounting cost.", svg: os3RTradesLedgerSvg() },
  { kind: "heading", text: "The Concept Map — One Honest Edge Chain" },
  { kind: "para", text: "The unit's second reading is a chain. Chapter 2's state diagram drew a ready queue and a running box and joined them with an edge. Chapter 2.1 named that edge — ready to running — and moved on. This chapter WAS that edge, disciplined. The dispatch, the act of moving a chosen process from ready to running, is what every algorithm in the unit exists to steer. And the criteria panel is the scoreboard for how well each one steers. The map below draws the unit as islands and bridges. Walk it left to right. Notice that every arrow's label names the cargo its bridge carries." },
  {
    kind: "list",
    marker: "decimal",
    items: [
      "Chapter 2's ready queue → the criteria panel. The bridge carries the dispatch edge. The state diagram's ready-to-running transition is the act this chapter disciplines. Chapter 1's mode transitions are the machinery that pays its latency — every dispatch is a switch, a mode switch, and a jump.",
      "The criteria panel → the algorithm census. The bridge carries pricing. Every algorithm posts a standing price against the five judges — FCFS at $44/3 \\approx 14.67$, SJF at $14/3 \\approx 4.67$, RR-5 at $29/3 \\approx 9.67$ ms of average wait on the same workload. The panel, not any single judge, decides which price is worth paying.",
      "The priced census → the mixed-workload problem. The bridge carries the failure. One queue holding editors and compilers at once defeats every single price. The short bursts beg for one policy. The long bursts beg for another. And the average of the two pleas pleases no judge.",
      "The mixed-workload problem → the two roads. The bridge carries the cure's fork. The multilevel feedback ladder answers with motion and aging. Linux answers with accounting — vruntime and the leftmost pick. Both roads promise the same three goods: no starvation, interactive responsiveness, honest throughput.",
      "The two roads → chapter 4's doorstep. The bridge carries the bought preemption. A CPU that can be taken back mid-burst is a CPU on which two processes interleave. And interleaving on one shared buffer is the race problem, waiting at chapter 4's door for its guard.",
    ],
  },
  { kind: "figure", caption: "The unit map: chapter 2's ready queue (the dispatch edge) feeds seat 3.1's criteria panel; the panel prices seat 3.2's census; the mixed-workload problem drives seat 3.3's two roads; the preemption they purchase opens chapter 4's race problem. Amber labels name each bridge's cargo, and the teal annotation under chapter 2's node marks where the dispatch latency is paid.", svg: os3RUnitMapSvg() },
  { kind: "para", text: "Two of the map's bridges leave the chapter, and both deserve a slow walk. The first is the mode-transition bridge. Dispatch latency is paid in the mode transitions of chapter 1's world — the dispatcher performs the switch, drops into the right mode, and jumps. So every quantum an algorithm shrinks multiplies the number of times that bill arrives. The quantum trade is, at bottom, a decision about how often to pay it. The second is the doorstep bridge. The SRTF witness cut a pair's average wait from 8.5 to 2 ms by taking the CPU back mid-burst. And the moment taking the CPU back is allowed is the moment two processes can interleave on shared state. The shared buffer of section 2.4, met and left unguarded, gets its guard in chapter 4. The guards themselves then create the deadlock that chapter 5 will have to break." },
  {
    kind: "terms",
    items: [
      { term: "dispatcher", def: "the module that gives control of the CPU to the process chosen by the scheduler. Its work is the switch, the mode switch, and the jump to the user program. Its cost is dispatch latency — the handover itself takes time." },
      { term: "dispatch latency", def: "the time the dispatcher takes to hand the CPU over. It is paid in the mode transitions chapter 1 built, and billed again at every slice boundary a preemptive policy creates." },
      { term: "convoy effect", def: "all the short processes wait for the one big process to get off the CPU — FCFS's signature disease, like bicycles stuck behind one truck in a narrow lane. On the unit's workload the reorder alone cut the average wait from $44/3 \\approx 14.67$ ms to one third of that." },
      { term: "quantum", def: "the fixed slice round robin grants before the CPU moves to the queue's tail. Small buys response and pays switches. Large decays into FCFS. The rule of thumb keeps 80 percent of CPU bursts shorter than the quantum." },
      { term: "aging", def: "the starvation cure in the priority and feedback worlds: raise the effective priority of waiting jobs — the unit's rule adds one point per 10 ms waited — until the queue lets the patient in. Waiting longer earns a bigger turn. In the feedback ladder the ages are parameters, not laws." },
      { term: "vruntime", def: "virtual runtime: a task's actual runtime normalized by its weight — the score that says who has been waited on least. The runnable tasks live in a time-ordered red-black tree, and the leftmost node — the smallest vruntime — runs next." },
      { term: "min_vruntime", def: "a monotonic value tracking the system's progress through virtual time — the fairness clock against which CFS keeps its order honest." },
      { term: "nice value", def: "the Linux priority knob: −20 (highest) to +19 (lowest), default 0. The weight table gives nice 0 the weight 1024, and each step multiplies the weight by roughly 1.25 — the unit's two-task race splits the CPU roughly 55.5 percent to 44.5 percent." },
    ],
  },
  { kind: "para", text: "The map and the ledger are the unit's two posters. One says what connects to what. The other says what costs what. The next section folds the same content along a third line — the one that runs through all three seats at once. After that, the lesson turns the unit over to you: a self-test ladder, a spaced drill, and the doorstep to chapter 4." },
]

// ==================== seat 3R — part-os3R-b.ts ====================

function os3RSelfTestGanttSvg(): string {
  const px = (t: number): number => 70 + 38 * t
  const p: string[] = []
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  p.push(`<svg viewBox="0 0 940 396" role="img" aria-label="Two stacked Gantt strips pricing the workload D 12, E 2, F 6 milliseconds in the order D E F. FCFS: D runs 0 to 12, E 12 to 14, F 14 to 20, with waits 0, 12 and 14. RR-4: D 0 to 4, E 4 to 6, F 6 to 10, D 10 to 14, F 14 to 16, D 16 to 20, with waits 8, 4 and 10.">`)
  p.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  p.push(`<text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The self-test's workload, priced twice</text>`)
  p.push(`<text x="470" y="46" text-anchor="middle" font-size="12" fill="#059669">D 12 ms, E 2 ms, F 6 ms — available at 0, in the order D, E, F — the same twenty milliseconds, shared two ways</text>`)
  // faint gridlines
  for (let t = 0; t <= 20; t += 2) {
    p.push(`<line x1="${px(t)}" y1="88" x2="${px(t)}" y2="278" stroke="#94a3b8" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 5"/>`)
  }
  const bar = (from: number, to: number, y: number, color: string, label: string) => {
    p.push(`<rect x="${px(from)}" y="${y}" width="${38 * (to - from)}" height="44" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="1.5"/>`)
    p.push(`<text x="${(px(from) + px(to)) / 2}" y="${y + 26}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${label}</text>`)
  }
  // lane 1 — FCFS
  p.push(`<text x="70" y="78" font-size="12" fill="#1e293b"><tspan font-weight="700">FCFS</tspan> — waits 0, 12, 14 — average 26/3 ≈ 8.67 ms</text>`)
  bar(0, 12, 88, "#2563eb", "D · 12 ms")
  bar(12, 14, 88, "#7c3aed", "E · 2 ms")
  bar(14, 20, 88, "#059669", "F · 6 ms")
  // lane 2 — RR-4
  p.push(`<text x="70" y="224" font-size="12" fill="#1e293b"><tspan font-weight="700">RR-4</tspan> — waits 8, 4, 10 — average 22/3 ≈ 7.33 ms</text>`)
  bar(0, 4, 234, "#2563eb", "D · 4 ms")
  bar(4, 6, 234, "#7c3aed", "E · 2 ms")
  bar(6, 10, 234, "#059669", "F · 4 ms")
  bar(10, 14, 234, "#2563eb", "D · 4 ms")
  bar(14, 16, 234, "#059669", "F · 2 ms")
  bar(16, 20, 234, "#2563eb", "D · 4 ms")
  // time axes
  for (let t = 0; t <= 20; t += 2) {
    p.push(`<line x1="${px(t)}" y1="132" x2="${px(t)}" y2="140" stroke="#d97706" stroke-width="1.5"/>`)
    p.push(`<text x="${px(t)}" y="156" text-anchor="middle" font-size="12" fill="#d97706">${t}</text>`)
    p.push(`<line x1="${px(t)}" y1="278" x2="${px(t)}" y2="286" stroke="#d97706" stroke-width="1.5"/>`)
    p.push(`<text x="${px(t)}" y="302" text-anchor="middle" font-size="12" fill="#d97706">${t}</text>`)
  }
  // mid annotation
  p.push(`<text x="470" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">E's first answer: 12 under FCFS → 4 under RR-4</text>`)
  // bottom notes
  p.push(`<text x="470" y="340" text-anchor="middle" font-size="12" fill="#334155">turnarounds — FCFS: 12, 14, 20 (average 46/3 ≈ 15.33 ms) · RR-4: 20, 6, 16 (average 42/3 = 14 ms)</text>`)
  p.push(`<text x="470" y="364" text-anchor="middle" font-size="12" fill="#059669">same makespan, 20 ms — but D's completion stretches 12 → 20 while E's falls 14 → 6</text>`)
  p.push(`</g>`)
  p.push(`</svg>`)
  return p.join("")
}

export const blocks3Rb: Block[] = [
  { kind: "heading", text: "The Three Bloodlines" },
  { kind: "para", text: "A census lists; a review must structure. Sort everything this unit shipped by the question it answers, and three bloodlines emerge — three lines that run through all three seats at once. Every algorithm is a standing answer to all three questions together. Name the lines and the unit stops being a pile of facts and becomes one machine. The measurement line asks what we count, and in whose favour. The fairness line asks whom a policy might starve, and what cures the starvation. The preemption line asks when the CPU may be taken back, and what the taking costs. This section walks each line, prices a fresh workload as the measurement line's drill, and then sends one whole system through all three lines at once." },
  { kind: "para", text: "The measurement line is the criteria panel armed with arithmetic. Utilization and throughput are the machine owner's gauges. Turnaround, waiting, and response are the users' clocks. The unit's method never changed from first walk to last: lay the Gantt strip out, read each process's waiting gaps off the strip, sum, divide. The census's three prices came from that walk. And the self-test at this lesson's end will demand it twice more on a workload you have not yet priced — once under first come, first served, and once under a round robin with a 4 ms quantum. The walk, not any particular answer, is the transferable skill. That is why the review now writes the engine down once, formally, before using it." },
  { kind: "equation", latex: "T_{\\text{turnaround}} = T_{\\text{executing}} + T_{\\text{I/O}} + T_{\\text{waiting}}", note: "The measurement line's one identity. The first two terms belong to the program and its devices — the lever honesty says the scheduler moves only the third. So the census quotes waiting times and predicts turnarounds from them: a policy improves a turnaround exactly as far as it improves the waiting inside it." },
  { kind: "para", text: "Here is the engine, in the unit's own shape. It is worth reading the two real decisions inside it. The queue discipline: arrivals join the tail, and a preempted job re-queues behind them. The slice rule: a job never runs past its own last millisecond. Everything else is bookkeeping that the strip then makes visible." },
  {
    kind: "algorithm",
    title: "The round-robin Gantt walk — the engine behind every price",
    lines: [
      { code: "ready ← every process with arrival time 0, in arrival order", note: "the initial queue; later arrivals join the tail as the clock passes them" },
      { code: "clock ← 0", note: "the Gantt strip starts empty" },
      { code: "while ready is not empty:", note: "one iteration = one slice painted on the strip" },
      { code: "    job ← dequeue(ready)", note: "the head of the queue — first come, first served within each round" },
      { code: "    slice ← min(quantum, job.remaining)", note: "the quantum rule: a job never runs past its own last millisecond" },
      { code: "    run job for slice;  clock ← clock + slice", note: "paint the strip segment from start to clock" },
      { code: "    enqueue at the tail every arrival in (start, clock]", note: "newcomers line up before the preempted job returns" },
      { code: "    if job.remaining = 0:  record completion at clock", note: "turnaround = completion − arrival" },
      { code: "    else:  enqueue(ready, job)", note: "the preempted job goes to the TAIL — that rule is the whole of round robin" },
      { code: "waiting(job) ← the sum of the gaps between its slices", note: "the only term the scheduler owns" },
    ],
    note: "Walk it with quantum 4 on D 12, E 2, F 6, and both strips in the figure below fall out. The same engine priced every round-robin answer this unit shipped in lesson 3.2.",
  },
  { kind: "para", text: "Now the fresh workload. The self-test's second rung will price it under exam pressure at this lesson's end. We price it here slowly, with every gap shown, so that the self-test is a recall rather than a rescue. D needs 12 ms, E needs 2 ms, F needs 6 ms; all three are available at time 0, and the service order is D, E, F. The flagship's shape again — one long job standing in front of two short ones, wearing new numbers." },
  {
    kind: "example",
    title: "Illustration 1. Price the self-test's new workload on two roads",
    steps: [
      "Take the workload: D = 12 ms, E = 2 ms, F = 6 ms, all available at time 0 in the order D, E, F — the convoy shape with fresh numbers: one tall glass ahead of two small ones at the water tap.",
      "So, walk FCFS straight down the arrival order: D runs 0-12, E runs 12-14, F runs 14-20. The waits are 0, 12, and 14 ms — a total of 26, an average of $26/3 \\approx 8.67$ ms — and the turnarounds are 12, 14, and 20 ms, an average of $46/3 \\approx 15.33$ ms.",
      "Now, walk RR-4 with the queue D, E, F: D takes its 4 ms quantum from 0 to 4 with 8 ms left; E, next in line, needs only 2 ms and finishes at 6; F runs 6-10 with 2 ms left; D returns 10-14 with 4 ms left; F finishes 14-16; D closes 16-20.",
      "Check the RR-4 waits off the strip: D waits 4-10 and 14-16, which is $6 + 2 = 8$ ms; E waits 0-4, which is 4 ms; F waits 0-6 and 10-14, which is $6 + 4 = 10$ ms — a total of 22, an average of $22/3 \\approx 7.33$ ms.",
      "Hence the turnarounds under RR-4: 20, 6, and 16 ms, an average of $42/3 = 14$ ms — and E's first response arrives at 4 ms instead of FCFS's 12.",
    ],
    answer: "FCFS prices the workload at $26/3 \\approx 8.67$ ms of average wait; RR-4 at $22/3 \\approx 7.33$ ms. The short jobs stop queueing behind D's whole 12 ms — E answers at 4 instead of 12 — and the bill lands on D, whose completion stretches from 12 to 20 ms. The makespan never moves: twenty milliseconds of work is twenty milliseconds of work. That is a redistribution, not a discount.",
  },
  { kind: "figure", caption: "The self-test's workload priced twice, stacked: FCFS above (D 0-12, E 12-14, F 14-20 — waits 0, 12, 14 ms) and RR-4 below (D 0-4, E 4-6, F 6-10, D 10-14, F 14-16, D 16-20 — waits 8, 4, 10 ms). The same twenty milliseconds of work, shared two very different ways.", svg: os3RSelfTestGanttSvg() },
  { kind: "para", text: "Read the pair as the unit's whole argument in one picture. The makespan never moves — twenty milliseconds of work is twenty milliseconds of work under any policy. But the distribution of the waiting moves a great deal. E completes at 6 instead of 14. F completes at 16 instead of 20. And D, the long job, is stretched from 12 to 20. Round robin did not make the work cheaper. It re-issued the waiting from the short jobs to the long one, and the average wait fell from $26/3 \\approx 8.67$ to $22/3 \\approx 7.33$ ms along the way. That redistribution is the fairness question wearing the measurement line's clothes. And it is why the census refuses to crown a champion: the five judges disagree, and the disagreement is the subject." },
  { kind: "para", text: "The fairness line runs from the convoy to the red-black tree. Its first station is the convoy effect — short processes held hostage by one big process. It is a disease of ORDER: reordering the same jobs cut the bill to one third with no mechanism changed. Its second station is starvation — a low-priority process held hostage indefinitely by a stream of higher arrivals. It is a disease of PRIORITY. And the unit shipped two cures, one per road. Aging cures starvation inside the priority and feedback worlds. It raises the effective priority of the patient — one point per 10 ms waited under the unit's rule — until the queue must let it in. Linux's accounting cures it without any rule about waiting at all. If every task's vruntime is tracked and the leftmost node of the tree runs next, then the task the CPU has neglected carries the smallest vruntime, and the tree hands it the CPU. Fairness by arithmetic instead of fairness by rule." },
  { kind: "callout", tone: "warn", title: "Starvation is a liveness failure, not a slowdown", text: "The panel's five judges all measure HOW MUCH or HOW SOON. Not one of them can see a process that never runs at all. Utilization can sit near 90 percent, throughput can be excellent, and the average wait can look respectable while one low-priority job waits forever. An average cannot feel an infinite term it never gets to measure. That is why the fairness line is a separate bloodline: it guards a property — everyone eventually runs — that no judge on the panel prices. In five-year-old words: four friends take turns on the swing, and the playground looks busy and fair from far away. Walk up close. Someone is still standing at the fence, and nobody's turn ever comes. Both roads of 3.3 exist because of this line." },
  { kind: "para", text: "The preemption line decides when the CPU may be taken back, and it has three altitudes. Its floor is non-preemption: decisions only when a process blocks or exits, a burst runs to its end. That is the world in which B waits 17 ms behind A's 20 because nothing may interrupt — the world FCFS and plain SJF live in. Its middle altitude is the interrupt switch: the preemptive scheduler's right to move a running process to ready the moment something shorter remains. The SRTF cut from 8.5 to 2 ms of average wait was exactly this right, exercised once. The waiting-to-ready completion switch belongs to the same altitude. Its ceiling is the quantum: preemption by clock, on a schedule, purchasable at the price of switch overhead. Every slice boundary is a dispatch, and every dispatch pays chapter 1's mode-transition machinery as dispatch latency. The line casts a shadow forward, too. A CPU that can be taken back mid-burst is a CPU on which two processes interleave. That is why chapter 4's races are this unit's direct descendant." },
  { kind: "callout", tone: "definition", title: "A scheduling policy, defined three ways", text: "Every policy in this unit is a standing answer to three questions at once. What do we measure — which judges do we optimize, and which do we quietly sacrifice? Whom might we starve — and what mechanism makes starvation impossible? When may we switch — at blocks and exits only, or on interrupts and clocks too? FCFS answers: simple, starves no one by priority, switches only at blocks. SJF: optimal on the wait, starves no one, still switches only at blocks. RR: responsive, starves no one, switches on the clock. The ladder: tunable, starves no one by aging, switches on clocks and interrupts. CFS: exact by accounting, starves no one by arithmetic, switches whenever the tree's leftmost changes. In five-year-old words: before you pick a turn-taking rule for the slide, ask three things. What are we counting? Who could be stuck waiting forever? And can a turn be handed over early? A good rule answers all three out loud." },
  { kind: "para", text: "The three lines are not three topics. They are three questions asked of one machine. And the payoff of naming them is that the questions start answering each other. Illustration 2 walks a familiar system through all three." },
  {
    kind: "example",
    title: "Illustration 2. Walk one system through the three bloodlines",
    steps: [
      "Take the system: a departmental server that runs nightly backups and daytime editors — the backups are CPU-bound, a few long bursts; the editors are I/O-bound, many very short bursts; both live on one ready queue.",
      "So, ask the measurement line first: the backups' owners feel turnaround — the window closes at dawn — while the editors' users feel response, and by the variance honesty they feel its jitter more than its mean. Utilization and throughput merely demand that the CPU never idle while work waits.",
      "Now, ask the fairness line: under plain FCFS the editors convoy behind whichever backup is running — the 14.67-versus-4.67 lesson with names attached — and under fixed absolute priority between two static queues, the backups would starve all day behind the editors.",
      "Check the preemption line: the editors need the interrupt switch — a keystroke's first response cannot wait out a backup's long burst — while the backups tolerate a large quantum, since their bursts are long and their switches are pure overhead.",
      "Hence the shape of the answer: at least two queues with different policies — a small-quantum round robin in front for the editors, a first-come or shortest-first queue behind for the backups — motion between them (demote what burns full quanta, promote what waits too long, by the aging cure), and time slicing between the queues rather than fixed absolute priority. That is the multilevel feedback answer, and it is exactly the design seat 3.3 shipped.",
    ],
    answer: "The three bloodlines cross-examine any proposal: measure it (which judges?), starve it (whom could it strand?), switch it (what may it interrupt?). The departmental server fails the cross-examination under any single-policy answer and passes under a feedback design — which is the unit's argument for seat 3.3, in miniature.",
  },
  { kind: "heading", text: "The Honest Trades, Repriced" },
  { kind: "para", text: "Section 1 drew the trades ledger as a figure; this section walks it in prose. Why? Because a trade you can re-derive is a trade you can defend in an exam answer. Five roads, five purchases, five bills. And every receipt is a number the unit has already priced. That is the quiet luxury of a review: the receipts are all in hand." },
  { kind: "para", text: "FCFS buys simplicity and bills the convoy. The receipt: the same three jobs, reordered, cut the average wait from $44/3 \\approx 14.67$ ms to $14/3 \\approx 4.67$ ms — a factor of three, from order alone, with no mechanism changed. That receipt cuts both ways. It measures the size of FCFS's disease. And it proves the disease is luck rather than law. SJF buys optimality — provably the least average wait when all processes arrive together — and bills clairvoyance: the burst lengths the future does not hand out. Because optimality is the unit's one theorem, it is worth owning outright, proof and all. The derivation below is four steps, with the census's own two prices as its check." },
  {
    kind: "derivation",
    title: "The exchange argument — why shortest first is optimal",
    statement: "Fix any set of processes that all arrive together, with burst lengths $b_1, b_2, \\ldots, b_n$. Among all n! service orders, shortest-job-first minimizes the total — and therefore the average — waiting time.",
    steps: [
      { label: "Count each burst's followers", formula: "W = \\sum_{j=1}^{n} b_j \\cdot (n - j)", explanation: "Run the n processes in some order, with $b_j$ the burst at position j. Every later process waits through that whole burst. So position j's burst is waited through by exactly $n - j$ processes. The total waiting time W is each burst weighted by its follower count." },
      { label: "Find an inversion", formula: "\\Delta W = (c - b) < 0", explanation: "Suppose a longer burst $b$ sits immediately before a shorter one $c$ — an inversion. Swap only these two. The swap's effect on W is $(c - b)$, strictly negative. Why? The shorter burst takes the position with the larger follower count, and the longer burst takes the one with the smaller." },
      { label: "Bubble to the sorted order", explanation: "Any order that is not shortest-first contains at least one inversion. Each swap strictly decreases W. And a strictly decreasing walk over finitely many orders cannot cycle. So the bubbling must terminate at the order with no inversions left — shortest first." },
      { label: "Check against the census", explanation: "Order A, B, C on the flagship: $W = 20 \\cdot 2 + 4 \\cdot 1 + 6 \\cdot 0 = 44$, an average of $44/3 \\approx 14.67$ ms. Order B, C, A: $W = 4 \\cdot 2 + 6 \\cdot 1 + 20 \\cdot 0 = 14$, an average of $14/3 \\approx 4.67$ ms. Exactly the census's FCFS and SJF prices, produced by the same formula." },
    ],
    result: "Shortest-first is the minimum of $W$, so SJF is provably optimal for average waiting time whenever all processes arrive together — the optimality the census priced at $14/3 \\approx 4.67$ ms, and the one the ledger bills to clairvoyance.",
  },
  { kind: "callout", tone: "theorem", title: "SJF's optimality, and its honest caveat", text: "When all processes arrive together, shortest-job-first minimizes the average waiting time — the exchange argument is the entire proof. In five-year-old words: it is like promising to always let the smallest child go first, but only if someone whispers each child's height to you before the line forms. Nobody can whisper the future. The caveat is equally honest: the rule needs every burst length in advance, and no real system has them. Estimators can approximate the lengths from the past. And SRTF — the preemptive reading — patches the rule mid-flight, as the 8.5-to-2 ms cut witnessed. But the optimality itself is bought with information this world does not sell. That is why the ledger names the cost clairvoyance." },
  { kind: "para", text: "Round robin buys responsiveness and bills two things. The first bill is overhead. Every slice boundary is a dispatch, every dispatch pays dispatch latency, and a quantum set too small makes that overhead dominate — the quantum trade's small end, with the 80 percent rule as its honest guardrail. The second bill is the stretch: the long job's completion is pushed back so the short jobs can surface. On the flagship, RR-5's average turnaround of $59/3 \\approx 19.67$ ms beats FCFS's $74/3 \\approx 24.67$ ms, because the convoy had made FCFS's bill monstrous. On the D-E-F workload the average turnaround barely moves — $46/3 \\approx 15.33$ down to $42/3 = 14$ ms — while D alone is stretched from 12 to 20 ms. Responsiveness is a redistribution, not a discount, and the ledger says so twice." },
  { kind: "para", text: "The multilevel feedback ladder buys tunability and bills fragility. Everything about it is a parameter — the queue count, each queue's algorithm, the promotion ages, the demotion rule. The unit's aging rule of one point per 10 ms is one point in that space, not a law of nature. Tunable means powerful. The departmental server of Illustration 2 can be fitted exactly: foreground quantum small, background queue patient, promotion age set to the batch's tolerance. Tunable also means fragile. Set the promotion age too high and the batch starves anyway. Set the demotion rule too eager and the interactive queue fills with hogs. And every dial is one more thing an operator can mis-set in the middle of the night. The ladder is a machine with dials, and dials are its gift and its liability in the same breath." },
  { kind: "para", text: "CFS buys exactness and bills accounting. Fairness stops being a matter of tuned ages and becomes arithmetic. Track each task's vruntime — actual runtime normalized by weight. Keep the runnable set in a red-black tree. Run the leftmost node, always. Starvation becomes impossible by construction, because the neglected task's vruntime falls behind until the task IS the leftmost. Priority becomes a weight, and the nice race's split — 55.5 to 44.5 percent, from 1277 against 1024 — is not a dial anyone turned but a division anyone can re-derive. The bill: every tick must be normalized and logged, every enqueue and dequeue walks the tree at O(log n), and the whole apparatus leans on min_vruntime advancing monotonically. Exactness is purchased with bookkeeping. Linux judged the purchase worth it from 2.6.23's October 2007 until EEVDF took the seat in kernel 6.6 — a long run. And the census's verdict stands behind both roads: no starvation, interactive responsiveness, honest throughput, with the choice between them a bill rather than a belief." },
  { kind: "formula", name: "The two-task nice race", latex: "\\frac{1277}{1277 + 1024} \\approx 0.555", note: "The CPU share held by the nice-0 task when its competitor sits one step nicer: weight 1024 against 1277, each nice step multiplying the weight by roughly 1.25 — roughly a 55.5-to-44.5 percent split, re-derivable by anyone holding the two weights." },
  { kind: "para", text: "Five trades, one pattern: every road buys something the panel measures and bills something else the panel also measures. That is the deepest sentence in the unit. There is no free lunch precisely because the judges disagree. And it is why the rest of this lesson is a ladder of self-tests rather than a verdict. The verdict was always going to depend on the system. And the system, on the exam and in the machine room, is handed to you cold." },
]

// ==================== seat 3R — part-os3R-c.ts ====================

function os3RWeekPlanSvg(): string {
  const p: string[] = []
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  p.push(`<svg viewBox="0 0 960 474" role="img" aria-label="A one-week drill calendar with a legend of keepers and forgettables. Day 1, a keeper: the flagship workload A 20, B 4, C 6 priced cold, with average waits of 14.67, 4.67 and 9.67 milliseconds under FCFS, SJF and RR-5. Day 2, a keeper: the self-test workload D 12, E 2, F 6 priced on both roads. Day 3, a keeper: the SRTF cut from 8.5 to 2 milliseconds and the aging rule of one point per 10 milliseconds. Day 4, a forgettable: flash the dates, Linux 2.6.23, October 2007, EEVDF from kernel 6.6. Day 5, a forgettable: flash the weights, 1024 at nice 0, roughly 1.25 per step, 1277 against 1024 for the 55.5 to 44.5 split. Day 6, a keeper: the leftmost pick, vruntime, the red-black tree, O(log n). Day 7, a keeper: the full ten-rung ladder, cold and timed.">`)
  p.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  p.push(`<text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The one-week drill calendar</text>`)
  p.push(`<text x="480" y="45" text-anchor="middle" font-size="12" fill="#059669">keepers rebuilt cold · forgettables flashed with the why on the back — seven days, then the exam register</text>`)
  p.push(`<rect x="260" y="60" width="14" height="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  p.push(`<text x="280" y="72" font-size="12" fill="#1e293b">KEEPER — re-derive it cold</text>`)
  p.push(`<rect x="540" y="60" width="14" height="14" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  p.push(`<text x="560" y="72" font-size="12" fill="#1e293b">FORGETTABLE — flashcard it</text>`)
  const days: { d: string; text: string; keeper: boolean }[] = [
    { d: "Day 1", text: "The flagship cold: A 20 · B 4 · C 6 — average waits 44/3 ≈ 14.67 · 14/3 ≈ 4.67 · 29/3 ≈ 9.67 ms", keeper: true },
    { d: "Day 2", text: "The self-test workload cold: D 12 · E 2 · F 6 — both roads, waits and turnarounds off the strip", keeper: true },
    { d: "Day 3", text: "The preemption pair: the SRTF cut 8.5 → 2 ms · the aging cure +1 point per 10 ms waited", keeper: true },
    { d: "Day 4", text: "Flash the dates: merged in 2.6.23 · October 2007 · EEVDF takes the seat from kernel 6.6", keeper: false },
    { d: "Day 5", text: "Flash the weights: nice 0 → 1024 · ×1.25 per step · 1277 vs 1024 → 55.5 / 44.5", keeper: false },
    { d: "Day 6", text: "The leftmost pick: restate vruntime · the red-black tree · O(log n) — neglect cannot last", keeper: true },
    { d: "Day 7", text: "The full ladder, cold and timed — ten rungs, then the exam-register check", keeper: true },
  ]
  days.forEach((day, i) => {
    const y = 96 + i * 46
    const tint = day.keeper ? "#e2e8f0" : "#e2e8f0"
    const edge = day.keeper ? "#2563eb" : "#7c3aed"
    if (i > 0) p.push(`<line x1="24" y1="${y - 4}" x2="936" y2="${y - 4}" stroke="#94a3b8" stroke-width="1"/>`)
    p.push(`<rect x="24" y="${y + 6}" width="64" height="30" rx="6" fill="${tint}" stroke="${edge}" stroke-width="1.5"/>`)
    p.push(`<text x="56" y="${y + 26}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${day.d}</text>`)
    p.push(`<text x="104" y="${y + 26}" font-size="12" fill="#1e293b">${day.text}</text>`)
    p.push(`<rect x="828" y="${y + 11}" width="108" height="20" rx="10" fill="${tint}" stroke="${edge}" stroke-width="1.5"/>`)
    p.push(`<text x="882" y="${y + 25}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${day.keeper ? "KEEPER" : "FORGETTABLE"}</text>`)
  })
  p.push(`<text x="480" y="440" text-anchor="middle" font-size="12" fill="#334155">keepers — the Gantt arithmetic · the aging cure · the leftmost pick: rebuilt on fresh numbers, never re-read</text>`)
  p.push(`<text x="480" y="460" text-anchor="middle" font-size="12" fill="#059669">forgettables — the CFS release numbers · the weight 1024: flashed at widening gaps, the why printed on the back</text>`)
  p.push(`</g>`)
  p.push(`</svg>`)
  return p.join("")
}

export const blocks3Rc: Block[] = [
  { kind: "heading", text: "The Self-Test Ladder — Ten Rungs, Three Altitudes" },
  { kind: "para", text: "A review that only re-reads is a review that lies. The page feels familiar. The familiarity feels like knowledge. And the exam room pays only for retrieval. That is why this closing third is built as a ladder: ten rungs on three altitudes, every rung demanding more of the unit than the one below it. The first altitude is recall, L1: the census raw, exactly as seat 3.1 banked it — the five judges, their directions, the honesties that travel with them. The second is combine, L2: one workload priced on two algorithms, the engine run cold on numbers you watched worked slowly in the middle third and must now produce under pressure. The third is synthesize, L3: a system described in words, an algorithm chosen, a defense mounted on the criteria panel. The ladder's shape is deliberate — the register sets all three altitudes, and so does the machine room." },
  { kind: "para", text: "The rules of engagement are strict, and they are the point. Take the ladder on paper, cold, before reading one word of the answers. Write every answer down. A number held in the head and a number produced on paper are different possessions, and the register wants the second kind. Grade yourself after, not during. And when you grade, apply the rule below without mercy. A self-test graded gently is a mirror fogged on purpose." },
  { kind: "callout", tone: "exam", title: "The honest grading rule", text: "One point per rung, ten on the table, half credit forbidden. Nine or ten: the unit is yours — bank it and walk to the register. Seven or eight: two rungs are loose, and every miss names its medicine. A fumbled criterion sends you to lesson 3.1. A mispriced strip sends you to 3.2. A defense that would not survive 3.3's two roads sends you to 3.3. Six or below is not a verdict; it is the ladder doing its diagnostic work. Re-run the seat the misses point to, then take the ladder again tomorrow, cold. And the honesty itself is part of the drill: an answer you looked at before writing scores zero, because the invigilator will not let you look either." },
  { kind: "para", text: "Here is the ladder. Each rung is marked with its altitude. The answers follow, worked the way the register demands — strip first, gaps read off the strip, then the sums." },
  {
    kind: "list",
    marker: "decimal",
    items: [
      "L1 — Name the five criteria of the census and give each one's optimization direction.",
      "L1 — State the lever honesty: of the three periods that sum to a turnaround, which one can a scheduling algorithm actually move?",
      "L1 — What does an interactive system prefer over a lower average response time, according to the census's honesty?",
      "L1 — Every scheduler makes its decisions at two kinds of moment. Name them, then name the two more that belong only to a preemptive scheduler.",
      "L2 — Price the workload D 12 ms, E 2 ms, F 6 ms (all available at 0, in the order D, E, F) under FCFS: the strip, the three waits, the average wait, the three turnarounds.",
      "L2 — Price the same workload under a round robin with a 4 ms quantum: the full walk, the three waits, the average wait, the turnarounds — and state whose first response improves, from what to what.",
      "L2 — Quote the flagship's three prices on A 20, B 4, C 6 — FCFS, SJF, RR-5 — and attach to each its one-line bill.",
      "L3 — A telemetry server must acknowledge each sensor reading within a few milliseconds; a compression job takes long CPU bursts at night; one CPU serves both. Choose an algorithm and defend it on the panel.",
      "L3 — Why does the census refuse to crown one champion? Answer with at least three rows of the trades ledger.",
      "L3 — Seat 3.3 shipped two roads for one disease. Name the disease, each road's cure, and the fraction Linux's road computes when two tasks race one nice step apart.",
    ],
  },
  { kind: "para", text: "The first altitude, answered. The five judges are CPU utilization and throughput — maximize both; they are the machine owner's gauges — and turnaround time, waiting time and response time — minimize all three; they are the users' clocks. Utilization runs 0 to 100 percent, with a real system showing about 40 when lightly loaded and near 90 when heavily loaded. Throughput counts processes completed per time unit. Turnaround is submission to completion. Waiting counts only the ready-queue periods. And response runs from submission of a request to the FIRST answer, not the last. The lever honesty: a turnaround is executing plus I/O plus waiting, and the algorithm owns exactly the waiting — the one period it can move. The variance honesty: an interactive system prefers a low variance in response time to a lower average, because the human at the keyboard is waiting for predictability. And the preempt census: every scheduler decides at a block (running to waiting) and at an exit. Only a preemptive one also decides at an interrupt (running back to ready) and at an I/O completion (waiting back to ready). The panel below banks rung 1 for good." },
  {
    kind: "table",
    caption: "Rung 1 banked — the five judges, what each measures, and the direction the census points it.",
    head: ["Judge", "What it measures", "Direction"],
    rows: [
      ["CPU utilization", "the busy fraction of the CPU — about 40 percent lightly loaded, near 90 heavily loaded in a real system", "maximize"],
      ["Throughput", "processes completed per time unit", "maximize"],
      ["Turnaround time", "submission to completion — waiting plus executing plus I/O", "minimize"],
      ["Waiting time", "the periods spent in the ready queue — the one period the scheduler directly moves", "minimize"],
      ["Response time", "submission of a request until the FIRST response, not the last", "minimize"],
    ],
  },
  { kind: "para", text: "Rung 5, first come, first served. The arrival order is the service order: D runs 0-12, E runs 12-14, F runs 14-20. D waits 0. E waits out all of D's 12 ms. F waits out D and E for 14 ms. That is an average of $26/3 \\approx 8.67$ ms, with turnarounds of 12, 14 and 20 ms, an average of $46/3 \\approx 15.33$ ms. The convoy shape is the flagship's shape with fresh numbers: one long job in front, two short ones hostage behind it." },
  { kind: "para", text: "Rung 6, the round robin with the 4 ms quantum — walk the engine exactly. The queue opens D, E, F. D takes 0-4 with 8 ms left. E, next in line, needs only 2 and finishes at 6. F takes 6-10 with 2 left. D returns 10-14 with 4 left. F finishes 14-16. D closes 16-20. Now read the waits off the gaps. D waits 4-10 and 14-16, so 8 ms. E waits 0-4, so 4 ms. F waits 0-6 and 10-14, so 10 ms — an average of $22/3 \\approx 7.33$ ms, with turnarounds of 20, 6 and 16 ms, an average of $42/3 = 14$ ms. E's first response improves from 12 ms to 4 ms. D is stretched from a 12 ms completion to 20. And the makespan never moves, because twenty milliseconds of work is twenty milliseconds of work under any policy. The middle third worked this same walk slowly, with a stacked figure to check against. The drill is to produce it cold." },
  {
    kind: "table",
    caption: "Rungs 5 and 6 — one workload, two roads, every number read off the strips.",
    head: ["", "D", "E", "F", "average"],
    rows: [
      ["FCFS wait (ms)", "0", "12", "14", "$26/3 \\approx 8.67$"],
      ["FCFS turnaround (ms)", "12", "14", "20", "$46/3 \\approx 15.33$"],
      ["RR-4 wait (ms)", "8", "4", "10", "$22/3 \\approx 7.33$"],
      ["RR-4 turnaround (ms)", "20", "6", "16", "$42/3 = 14$"],
    ],
  },
  { kind: "para", text: "Rung 7, the flagship's three prices on A 20, B 4, C 6, all arriving at 0 in the order A, B, C. FCFS pays $44/3 \\approx 14.67$ ms of average wait — simplicity bought, the convoy billed, the short jobs queueing behind the long one to the tune of waits 0, 20 and 24. SJF pays $14/3 \\approx 4.67$ ms — provably optimal by the exchange argument, and billed to clairvoyance, because the rule needs every burst length in advance and the future does not hand them out. RR with a 5 ms quantum pays $29/3 \\approx 9.67$ ms — every job answered inside one round, billed twice. Each slice boundary is a dispatch. And the long job's completion stretches to 30 ms. One workload, three honest prices — and no champion. That is rung 9's entire point." },
  { kind: "para", text: "Rung 8, the synthesis defense. The telemetry server lives or dies on response time — a reading acknowledged late is a reading lost. And by the variance honesty the sensors need their answers predictably, not merely on average. The compression job lives on turnaround: it must finish before morning, and its bursts are long, so every quantum boundary it suffers is switch overhead with nothing to show for it. No single policy serves both. FCFS convicts the server of the convoy — the flagship's 14.67 versus 4.67, with names attached. Plain SJF needs bursts the sensors do not advertise in advance. And a bare round robin with a small quantum taxes the batch with slices it never needed. The honest answer is seat 3.3's: a multilevel feedback design. A small-quantum round-robin foreground for the sensors. A patient background queue for the compression job. Demotion for whatever burns full quanta. Promotion by the aging cure (+1 priority point per 10 ms waited), so no burst of arrivals can strand the batch. And time slicing between the queues rather than fixed absolute priority, because fixed absolute priority is starvation licensed. Defended on the panel: response — a sensor is answered inside one small round. Turnaround — the batch owns the machine whenever the foreground idles. Waiting — the batch's longer waits are the price, knowingly paid at night. Utilization and throughput — the CPU never idles while work waits. And on the preemption line: the foreground needs the interrupt switch; the background tolerates a large quantum. That is a defense that survives cross-examination." },
  { kind: "para", text: "Rungs 9 and 10 close the ladder. The census refuses to crown a champion because the judges disagree, and every road's receipt shows it. FCFS buys simplicity and bills the convoy. SJF buys optimality and bills clairvoyance. RR buys responsiveness and bills overhead plus the stretched long job. The feedback ladder buys tunability and bills fragility — every dial is one more thing the night shift can mis-set. CFS buys exactness and bills accounting — every tick normalized and logged, every enqueue and dequeue a walk of the tree at O(log n). And seat 3.3's two roads both answer one disease — starvation, the liveness failure no average can see. The classic road cures it with parameterized aging, promotion and demotion tuned to the workload. Linux's road cures it with arithmetic: vruntime normalized by weight, the runnable set held in a red-black tree, the leftmost node running next, so the task the CPU neglects falls leftward until it IS the leftmost. The fraction rung 10 asks for: one nice step apart, the weights race 1277 against 1024, and the split is $1277/(1277+1024) \\approx 0.555$ — roughly 55.5 to 44.5 percent, a division anyone holding the two weights can re-derive. If you produced all ten of these cold, the register is yours to sit." },
  { kind: "heading", text: "The Week Ahead — A Spaced-Repetition Schedule" },
  { kind: "para", text: "Not everything this unit shipped deserves the same grade of memory, and the review's last practical gift is the sorting. The keepers are skills. The Gantt arithmetic — lay the strip, read the gaps, sum, divide. The aging cure — starvation answered by raising the patient, one priority point per 10 ms of waiting. The leftmost pick — the neglected task's vruntime falls behind until the tree hands it the CPU. Skills are re-derivable, so they are kept by re-derivation: cold walks on paper, fresh numbers each time. The forgettables are lookups. The CFS release numbers — merged in Linux 2.6.23, in October 2007, Ingo Molnár's work, replaced by EEVDF from kernel 6.6. The weight table's anchors — nice 0 carries the weight 1024, each nice step multiplies by roughly 1.25, so one step apart races 1277 against 1024. Lookups are binary — you either produce them or you do not — so they are kept by flashcard, with the why printed on the back." },
  { kind: "para", text: "The split is honest about consequences, too. A forgotten release number costs one blank. A forgotten walk costs every scheduling numerical set after it. The walks are the engine and the dates are the paint. Memory's own curve agrees: arbitrary pairs, a version and a month, fall out first, and procedures last. So the week is shaped around the difference. The keepers are drilled by fresh work at widening gaps. The self-test's D-E-F workload exists precisely because its 12, 2 and 6 are fresh numbers; re-running the flagship's 20, 4 and 6 would be recognition wearing retrieval's clothes. The forgettables are flashed on their own days, and every card's back carries its why. 2.6.23 stays pinned because it is the moment fairness by accounting took Linux's scheduling seat. And the weight 1024 stays because it is the denominator of the 55.5-to-44.5 race." },
  { kind: "figure", caption: "The one-week drill calendar. Five keeper days — the flagship's three prices, the self-test workload on both roads, the SRTF cut with the aging cure, the leftmost pick, and the full timed ladder — demand cold re-derivation; two forgettable days flash the CFS release numbers and the weight-table anchors, each card carrying its why.", svg: os3RWeekPlanSvg() },
  { kind: "para", text: "Run the week as the calendar lays it out. Days 1 to 3 are working days: paper, a cold clock, the numbers produced before they are checked. A strip written from memory and a strip written after peeking are different strips, and only the first one grows. Days 4 and 5 are flashcard days, and the discipline is the why on the back, never the bare fact. Day 6 re-takes this lesson's quiz, closed book, and any item missed joins Day 7's list. Day 7 is the register rehearsal: the full ten-rung ladder, cold, in one sitting, timed the way the exam times it. A rung missed on Day 7 sends you back to its seat, not forward to chapter 4. The door does not open on a loose rung." },
  { kind: "callout", tone: "insight", title: "Keepers by re-derivation, forgettables by flashcard", text: "The schedule's one law, and the mistake it forbids. Re-reading a skill leaves you unable to produce it under pressure — so the keepers are rebuilt, never reviewed. Cramming a fact parks it for tonight only — so the forgettables are retrieved at widening gaps until the curve keeps them. In five-year-old words: you do not learn to hop by watching someone hop. You hop. If the week can hold just one drill, drill the walk: the Gantt arithmetic re-derives half the unit on its own — the criteria's directions, the convoy's size, the quantum's price — while the dates ride along in a shirt pocket." },
  { kind: "heading", text: "The Doorstep — Chapter 4 Takes the Baton" },
  { kind: "para", text: "Stand on the doorstep and look back at what the unit bought. The non-preemptive floor — a burst runs to its end — was lifted three separate times. By the interrupt switch, when SRTF's single exercised right cut the average wait from 8.5 to 2 ms. By the clock, whose quantum takes the CPU back on a schedule, responsiveness purchased at dispatch overhead. And by the ladders and trees of seat 3.3, where a promotion or a leftmost change is a taking-back mid-burst. What all three share is a CPU that can be taken back. And a CPU that can be taken back is a CPU on which two processes interleave. That is the doorstep's exact shape: chapter 4 walks onto this floor and immediately meets the race problem." },
  { kind: "para", text: "The race is easy to stage. Two processes share one buffer — the shared buffer of section 2.4, running unguarded since chapter 2 introduced it. Each increments the same counter. The first process reads the counter into a register. In the gap between that read and the store-back, the scheduler — this unit's own machinery — hands the CPU to the second process. The second process reads the same stale value, adds one, and stores. The first process resumes and stores its own add over the top: one increment gone, silently, and nothing crashed. Multiply the shape across a production queue and the losses stop being silent. The shared buffer of 2.4, guarded at last — that guard is synchronization, and it is the whole of the next unit." },
  { kind: "callout", tone: "exam", title: "This unit's register", text: "The GATE CSE S8 and UGC NET U5 lines are live for this book, and scheduling numericals are this unit's register. The repeat marks are the Gantt arithmetic — a workload handed over, a strip walked, waits read off the gaps, averages summed and divided. Plus the criteria definitions and the quantum trade, with the 80-percent rule standing at your side. When the paper hands you three bursts and asks for an average, it is asking for the engine. And the engine is a keeper — which is why the week above drills it five separate times. The theory blanks will quote the census. The viva may ask which road Linux walked and why. And the answer — 2.6.23, October 2007, EEVDF from kernel 6.6 — fits on one flashcard because it is one." },
  { kind: "para", text: "The unit closes where it opened, at the panel. Five judges, and the honesty that they disagree. Five roads priced on one flagship — 14.67, 4.67, 9.67 ms of average wait — and two modern roads that refuse the prioritized starvation underneath all of them. Three bloodlines running through everything: what we measure, whom we might starve, when we may switch. And one ledger with five entries, no champion in any of them, because the champion depends on the system, and the system arrives cold. The sentence to carry across the doorstep: the scheduler owns exactly one term — the ready queue's waiting — and every policy in this unit is a standing decision about who pays that term, and who is never made to pay it forever. Chapter 4 guards what this unit's preemption first put at risk. The baton passes warm." },
  { kind: "callout", tone: "insight", title: "The unit in one sentence", text: "Scheduling is the discipline of spending the only time you own — the waiting — on the judges you serve, while refusing to let anyone wait forever. In five-year-old words: the waiting line is the one thing you get to rearrange. Rearrange it kindly, and nobody waits forever. Everything else in unit 3, the strips, the ladders, the trees, the weights, is that sentence wearing arithmetic." },
  {
    kind: "quiz",
    title: "Check yourself",
    items: [
      {
        q: "The lever honesty is the census's most quoted sentence. According to it, a CPU-scheduling algorithm changes which of the following?",
        options: [
          "Only the ready-queue waiting time — the one period the scheduler owns",
          "The executing time — a smarter policy runs the instructions faster",
          "The I/O time — the algorithm also orders the devices' service queues",
          "The submission time — the algorithm decides when work is admitted",
          "All of it equally — utilization, throughput and the three clocks move together",
        ],
        answer: 0,
        explain: "The turnaround identity splits a process's time into executing, I/O and waiting periods, and the lever honesty names the algorithm's territory: it does not affect the time spent executing or doing I/O — it moves ONLY the ready-queue waiting time. 'Runs the instructions faster' hands the scheduler the hardware's job — no policy executes an instruction sooner. 'Orders the devices' queues' hands it the device drivers' job. 'Decides when work is admitted' is admission control, a different question. And 'all of it equally' is the honest-sounding lie: the panel's other judges move only insofar as the waiting inside them moves, which is exactly why the census prices algorithms in average wait.",
      },
      {
        q: "The self-test workload: D needs 12 ms, E needs 2 ms, F needs 6 ms, all available at time 0 in the order D, E, F. Under FCFS, what is the average waiting time?",
        options: [
          "$42/3 = 14$ ms",
          "$46/3 \\approx 15.33$ ms",
          "$22/3 \\approx 7.33$ ms",
          "$20/3 \\approx 6.67$ ms",
          "$26/3 \\approx 8.67$ ms",
        ],
        answer: 4,
        explain: "FCFS serves the arrival order: D runs 0-12, E runs 12-14, F runs 14-20, so the waits are 0, 12 and 14 ms — a total of 26, an average of $26/3 \\approx 8.67$ ms. The distractors are this workload's OTHER numbers wearing the wrong label. $42/3 = 14$ ms is the RR-4 average turnaround (20, 6, 16). $46/3 \\approx 15.33$ ms is FCFS's own average turnaround (12, 14, 20). $22/3 \\approx 7.33$ ms is the RR-4 average wait (8, 4, 10). And $20/3 \\approx 6.67$ ms is the mirage of a miscounted round-robin walk — F waits 0-6 and 10-14, which is 10 ms, not 8 — and the wrong road anyway, since the rung asks for FCFS.",
      },
      {
        q: "On the chapter flagship — A needs 20 ms, B needs 4 ms, C needs 6 ms, all arriving at 0 in the order A, B, C — round robin runs with a 5 ms quantum. In what order do the three processes COMPLETE?",
        options: [
          "A, then B, then C",
          "B, then C, then A",
          "C, then B, then A",
          "B, then A, then C",
          "A, then C, then B",
        ],
        answer: 1,
        explain: "Walk the strip: A 0-5, B 5-9 — B finishes at 9; C 9-14, A 14-19, C 19-20 — C finishes at 20; A 20-25, A 25-30 — A finishes at 30. The completion order is B, C, A. Both A-first options ignore the stretch: A's slices run on to 30 ms while the short jobs surface early. 'C, then B, then A' would need C done before B, but C needs 6 ms against B's 4, and B finishes its single slice at 9. 'B, then A, then C' has A completing before C, but C is done at 20 while A runs to 30. Quantum questions are strip questions — always lay the walk before answering.",
      },
      {
        q: "Under this unit's aging rule, how many priority points has a job gained after waiting 30 ms in a low queue?",
        options: [
          "1 — the rule grants a single point no matter how long the wait",
          "2 — points arrive at half a point per 10 ms",
          "10 — one point per 3 ms of waiting",
          "3 — one point per 10 ms of waiting",
          "30 — every waited millisecond is a point",
        ],
        answer: 3,
        explain: "The unit's rule is +1 priority point per 10 ms waited, so 30 ms of waiting buys $30/10 = 3$ points — enough, in the priority flagship, to lift a stranded low-priority job past the stream that is starving it. A single flat point would let a 10-second wait and a 10-ms wait count alike — no cure at all. Half a point per 10 ms halves the medicine and misprices the wait's power. One point per 3 ms multiplies the rate and promotes too eagerly — the queue would churn and priority would stop meaning anything. And a point per millisecond is the same error at full size: aging must be slow enough that the priority order still exists to be rescued.",
      },
      {
        q: "Linux's Completely Fair Scheduler must pick the next task to run. Which one does it pick?",
        options: [
          "The task with the highest nice value — niceness is its own reward",
          "The most recently woken task — freshness wins the CPU",
          "The leftmost node of the red-black tree — the smallest vruntime",
          "The task with the largest weight — weight is queue position",
          "The head of one global FIFO queue — order is everything",
        ],
        answer: 2,
        explain: "CFS keeps the runnable tasks in a time-ordered red-black tree keyed by vruntime — actual runtime normalized by weight — and runs the LEFTMOST node, the smallest vruntime, next; insert and delete cost O(log n), and min_vruntime advances monotonically to track the system's progress. 'Highest nice value' is backwards twice: nice −20 is the HIGHEST priority and +19 the lowest, and nice modulates weight, not queue position. 'Most recently woken' is not the rule — the tree orders by vruntime, not by recency. 'Largest weight' confuses frequency with position — a large weight slows a task's vruntime growth so it runs MORE often, but it does not jump the pick. And 'one global FIFO queue' describes no CFS at all — the tree IS the queue, and the leftmost pick is what makes starvation impossible by construction.",
      },
    ],
  },
  {
    kind: "exercises",
    title: "Exercises",
    sets: [
      {
        level: "L1",
        questions: [
          {
            q: "Bank the census: list the five criteria, each one's optimization direction, and the variance honesty that interactive systems obey.",
            solution: [
              "Take the five judges in their census order: CPU utilization, throughput, turnaround time, waiting time, response time.",
              "So, attach the directions: utilization and throughput are MAXIMIZED — the machine owner's gauges; turnaround, waiting and response are MINIMIZED — the users' clocks.",
              "Now, the honest ranges: utilization runs 0 to 100 percent, with a real system showing about 40 lightly loaded and near 90 heavily loaded; throughput counts processes completed per time unit.",
              "Check the clocks' definitions: turnaround is submission to completion; waiting counts only the ready-queue periods; response runs from submission of a request to the FIRST response, not the last.",
              "Hence the variance honesty: an interactive system prefers a low variance in response time over a lower average — predictability is what a human waits on.",
            ],
            answer: "Maximize utilization and throughput; minimize turnaround, waiting and response; interactive systems buy low variance in response over a lower average.",
          },
          {
            q: "State the lever honesty and the turnaround identity it lives inside. Why does the census quote waiting times and predict turnarounds from them?",
            solution: [
              "Take the identity: a turnaround is the sum of three periods — executing, I/O, and waiting.",
              "So, apply the lever honesty: the algorithm does not affect the time a process spends executing or doing I/O — it moves ONLY the ready-queue waiting time.",
              "Now, the consequence: a policy improves a turnaround exactly as far as it improves the waiting inside it — which is why the census prices algorithms in average wait and reads turnarounds off the same strips.",
              "Hence the census's habit: quote the wait, the term the scheduler owns; derive the turnaround as wait plus the burst — the whole Gantt arithmetic hangs off this one honesty.",
            ],
            answer: "The scheduler owns only the waiting; since turnaround = executing + I/O + waiting, every turnaround improvement is a waiting improvement wearing the burst.",
          },
          {
            q: "The CPU-I/O burst cycle: give the histogram's shape, say how an I/O-bound program differs from a CPU-bound one, and name where the 80-percent rule plugs in.",
            solution: [
              "Take the cycle: process execution alternates CPU bursts and I/O bursts — never one long computation without device traffic.",
              "So, the histogram: the distribution of burst lengths is exponential — short CPU bursts dominate and long ones are rare.",
              "Now, the two characters: the I/O-bound program has many very short CPU bursts; the CPU-bound program has a few long ones.",
              "Check the rule: the quantum trade says 80 percent of CPU bursts should be shorter than the quantum — large enough that most jobs finish a slice without a switch, small enough that preemption stays real.",
              "Hence the mix explains the machine: no single quantum serves both characters, which is the multilevel answer's opening argument.",
            ],
            answer: "Exponential — short bursts dominate; I/O-bound means many very short bursts, CPU-bound a few long ones; the quantum should outstretch 80 percent of bursts.",
          },
          {
            q: "The preempt census and the dispatcher: name the two scheduling moments EVERY scheduler takes, the two more that only a preemptive one takes, and what the dispatcher itself does.",
            solution: [
              "Take the universal two: a decision whenever a process switches from running to waiting (an I/O request or a wait), and a decision at an exit.",
              "So, the preemptive-only two: when a running process is interrupted back to ready, and when a waiting process completes its I/O back to ready — a non-preemptive scheduler ignores both and lets a burst run to its end.",
              "Now, the dispatcher: the module that gives control of the CPU to the process the scheduler chose — the switch, the mode switch, the jump into the user program.",
              "Hence dispatch latency: the time that handoff takes — the price every preemptive moment pays, and the reason a too-small quantum lets switch overhead dominate.",
            ],
            answer: "Blocks and exits always; interrupt-to-ready and completion-to-ready only under preemption; the dispatcher hands over the CPU, and its latency is the tax.",
          },
        ],
      },
      {
        level: "L2",
        questions: [
          {
            q: "Price the flagship A 20 ms, B 4 ms, C 6 ms (all at 0, order A, B, C) on FCFS; then re-price the SAME three jobs reordered B, C, A. Give both strips, both wait lists, both average waits, and the effect's name.",
            solution: [
              "Take the order A, B, C: the FCFS strip runs A 0-20, B 20-24, C 24-30 — arrival order is service order.",
              "So, the waits: A waits 0, B waits 20, C waits 24 — a total of 44, an average of $44/3 \\approx 14.67$ ms; the turnarounds are 20, 24, 30, an average of $74/3 \\approx 24.67$ ms.",
              "Now, reorder to B, C, A: the strip runs B 0-4, C 4-10, A 10-30 — same jobs, same bursts, different queue.",
              "Check the new waits: 0, 4, 10 — a total of 14, an average of $14/3 \\approx 4.67$ ms, one third of the first order's 14.67; the turnarounds are 4, 10, 30, an average of $44/3 \\approx 14.67$ ms.",
              "Hence the name: the convoy effect — all the short processes wait for the one big process to get off the CPU; the disease is order, not mechanism, since nothing about the scheduler changed.",
            ],
            answer: "A, B, C: waits 0, 20, 24, average $44/3 \\approx 14.67$ ms; B, C, A: waits 0, 4, 10, average $14/3 \\approx 4.67$ ms — the convoy effect, a factor of three from order alone.",
          },
          {
            q: "Round robin, quantum 5 ms, the flagship A 20, B 4, C 6 (all at 0, order A, B, C). Walk the strip completely; give each completion time, each wait, the average wait, each turnaround, and the average turnaround.",
            solution: [
              "Take the circular rule: a job runs the lesser of quantum and remaining time; newcomers and preempted jobs join the tail.",
              "So, the walk: A 0-5 with 15 left; B 5-9 — B is done at 9; C 9-14 with 1 left; A 14-19 with 10 left; C 19-20 — C is done at 20; A 20-25 with 5 left; A 25-30 — A is done at 30.",
              "Now, the waits, read off the gaps: A waits 5-14 and 19-20, so 10 ms; B waits 0-5, so 5 ms; C waits 0-9 and 14-19, so 14 ms — a total of 29, an average of $29/3 \\approx 9.67$ ms.",
              "Check the turnarounds: the completions are A at 30, B at 9, C at 20, and all arrived at 0, so the turnarounds are 30, 9, 20 — an average of $59/3 \\approx 19.67$ ms.",
              "Hence the bill: every job got its first response inside one round, but the long job's completion stretched to 30 — and every slice boundary is a dispatch, the second bill the quantum trade prices.",
            ],
            answer: "Completions B = 9, C = 20, A = 30; waits A = 10, B = 5, C = 14, average $29/3 \\approx 9.67$ ms; turnarounds 30, 9, 20, average $59/3 \\approx 19.67$ ms.",
          },
          {
            q: "A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3. Compare non-preemptive SJF with SRTF: give B's wait under the first, both waits under the second, and the average-wait cut.",
            solution: [
              "Take the non-preemptive floor: the scheduler may not interrupt — A's burst runs 0-20, B waits from 3 to 20, which is 17 ms, then runs 20-24.",
              "So, the preemptive switch: SRTF preempts when what remains of the running job exceeds the newcomer's need — at t = 3, A has 17 left and B needs 4, so B runs 3-7 and A resumes 7-24.",
              "Now, the waits under SRTF: B waits 0; A waits 3-7, which is 4 ms.",
              "Check the averages: non-preemptive, $(0 + 17)/2 = 8.5$ ms; SRTF, $(4 + 0)/2 = 2$ ms — the cut from 8.5 to 2 ms, bought with ONE exercise of the interrupt switch.",
              "Hence the preemption line's middle altitude, named: the right to move a running process back to ready is worth 6.5 ms of average wait on this witness alone.",
            ],
            answer: "Non-preemptive: B waits 17 ms, average 8.5; SRTF: B waits 0, A waits 4, average 2 ms — the preemption cut is 8.5 to 2 ms.",
          },
          {
            q: "The priority trio: P1 high, P2 mid, P3 low, with bursts 8, 5, 9 ms. Give the strip, the waits, the average wait; then explain the starvation risk and price the aging cure's first 30 ms.",
            solution: [
              "Take the priority order P1, P2, P3, all present at 0: the strip runs P1 0-8, P2 8-13, P3 13-22.",
              "So, the waits: 0, 8, 13 — an average of 7 ms; the turnarounds are 8, 13, 22, an average of $43/3 \\approx 14.33$ ms.",
              "Now, the risk: priority is static here, so an endless stream of higher-priority arrivals keeps P3 waiting forever — starvation, a liveness failure no average can see, because P3's infinite wait never enters any mean.",
              "Check the cure's price: under the unit's aging rule, +1 priority point per 10 ms waited — after 10 ms P3 has gained 1 point, after 20 ms 2, after 30 ms 3 — until its effective priority passes the stream's and the queue must let it in.",
              "Hence the two-queue honesty: fixed absolute priority between queues is starvation licensed; aging — or time slicing between the queues — is what makes the design safe.",
            ],
            answer: "Waits 0, 8, 13, average 7 ms; starvation cured by aging: +1 point per 10 ms waited, so 30 ms of waiting buys 3 points.",
          },
        ],
      },
      {
        level: "L3",
        questions: [
          {
            q: "Two tasks race, one nice step apart. Derive the CPU split from the weight table's anchors, and state which task gets more.",
            solution: [
              "Take the anchors: nice 0 carries the weight 1024, and each nice step multiplies the weight by roughly 1.25 — so one step nicer than 0 carries about 1280; the census's exact figure is 1277.",
              "So, set the race: the less-nice task holds weight 1277, the step-nicer task holds 1024 — and nice runs from −20, the highest priority, to +19, the lowest, with 0 the default.",
              "Now, the shares: the less-nice task holds $1277/(1277+1024) \\approx 0.555$ — roughly 55.5 percent; the step-nicer task holds $1024/(1277+1024) \\approx 0.445$ — roughly 44.5 percent.",
              "Check the direction: nicer means lower priority, so the step-nicer task takes the SMALLER share — the split runs against the nice direction.",
              "Hence the character of the number: nobody dialed 55.5 — it is a division anyone holding the two weights can re-derive, which is the CFS road's whole signature, fairness by arithmetic.",
            ],
            answer: "1277 against 1024 — roughly 55.5 percent to the less-nice task, 44.5 to the step-nicer one; nice −20 is highest, +19 lowest.",
          },
          {
            q: "Seat 3.3's verdict: multilevel feedback queues and CFS both exist to solve one problem. Name the problem, describe each road's mechanism, and give the census's closing verdict on both.",
            solution: [
              "Take the problem: starvation under a mixed, prioritized workload — together with the demand for interactive responsiveness and honest throughput.",
              "So, the classic road: partition the ready queue (foreground interactive, background batch), give each queue its own algorithm, and add MOTION — a process that waits too long in a low queue is PROMOTED, one that yields the CPU is DEMOTED; the parameters — queue count, per-queue algorithm, promotion and demotion ages — are a design space, not a law.",
              "Now, Linux's road: fairness by accounting — vruntime tracks actual runtime normalized by weight, the runnable tasks live in a time-ordered red-black tree, the LEFTMOST node (smallest vruntime) runs next, insert and delete cost O(log n), and min_vruntime advances monotonically.",
              "Check the mechanism's honesty: the neglected task's vruntime falls behind until the task IS the leftmost — starvation impossible by construction, not by tuned ages.",
              "Hence the verdict: both roads deliver no starvation, interactive responsiveness and honest throughput; the choice between them is a bill — tuning fragility versus accounting cost — and Linux paid the accounting bill from 2.6.23, in October 2007, until EEVDF took the seat from kernel 6.6.",
            ],
            answer: "Starvation; feedback cures it by parameterized aging (promotion and demotion), CFS by accounting (vruntime, red-black tree, leftmost) — both end at no starvation, responsiveness, honest throughput.",
          },
          {
            q: "A campus lab: forty editors by day (I/O-bound, very short bursts, humans at the keyboards) and a nightly compiler batch (CPU-bound, long bursts, deadline at dawn). Choose a scheduling design and defend it on all five judges plus the fairness and preemption lines.",
            solution: [
              "Take the two populations: the editors' bursts are many and very short — the histogram's crowded left end; the batch's bursts are few and long — its rare right tail.",
              "So, measure first: the editors feel response, and by the variance honesty they feel its jitter more than its mean; the batch feels turnaround — the window closes at dawn.",
              "Now, choose: a multilevel feedback design — a small-quantum round robin in the foreground for the editors, a patient first-come or shortest-first background queue for the batch, demotion for jobs that burn full quanta, promotion by the aging cure (+1 point per 10 ms waited), and time slicing between the queues rather than fixed absolute priority.",
              "Check the panel: response — an editor's keystroke is answered inside one small round; turnaround — the batch owns the machine whenever the editors idle; waiting — the batch's longer waits are the price, knowingly paid at night; utilization and throughput — the CPU never idles while work waits, with the 80-percent rule sizing each queue's quantum to its own bursts.",
              "Hence the defense's close: no single policy passes — FCFS convicts you of convoy by day and a bare small quantum taxes the batch by night — and the system hands you both populations at once, which is exactly the question the feedback ladder answers.",
            ],
            answer: "A multilevel feedback ladder: small-quantum RR foreground, patient background, aging promotion, time-sliced between queues — defended on response, turnaround, waiting, utilization, throughput, and starves no one.",
          },
          {
            q: "Apply the three-question definition of a policy — what do we measure, whom might we starve, when may we switch — to round robin and to CFS.",
            solution: [
              "Take round robin: it measures response — every job gets its first response inside one round — and it bills overhead (every slice boundary is a dispatch) plus the stretch (the long job completes late).",
              "So, its starvation answer: none by priority — the circular queue is priority-blind; its switch answer: on the clock, every quantum — preemption by timer, purchased at switch overhead.",
              "Now, CFS: it measures fairness by accounting — vruntime normalized by weight, the red-black tree ordered by it — and it bills the bookkeeping: every tick normalized and logged, every enqueue and dequeue a tree walk at O(log n).",
              "Check its starvation answer: impossible by construction — the leftmost node, the smallest vruntime, runs next, and neglect pushes a task leftward until it IS leftmost; its switch answer: whenever the tree's leftmost changes.",
              "Hence the definition's worth: three questions, six honest answers — and two policies that agree on the second question still differ exactly where the first and third are concerned, which is what choosing between them means.",
            ],
            answer: "RR: response, starves no one, switches on the clock; CFS: fairness by accounting, starves no one by construction, switches when the leftmost changes.",
          },
        ],
      },
    ],
  },
]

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

// ---------------------------------------------------------------------------
// Lesson 3.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson33: Lesson = {
  id: 'os-multilevel-feedback-linux',
  number: '3.3',
  title: 'Multilevel Feedback and the Linux Reality',
  concepts: ['the multilevel queue census: partitioned queues and the among-queues question', 'the feedback flagship: promotion of the starved, demotion of the long', 'the honest verdict: approximating SJF without clairvoyance', 'the CFS idea: the ideal multi-tasking CPU and vruntime', 'the red-black tree and the leftmost pick', 'the nice census: weights 1024, the 1.25x steps, the 55.5/44.5 race', 'the policy census: SCHED_OTHER, FIFO, RR, BATCH, IDLE'],
  objectives: ['split a ready queue into queues and name each queue’s algorithm', 'walk a job down the feedback ladder and walk a starved job back up it', 'explain vruntime as runtime normalized by weight', 'read the CFS tree and point at the leftmost pick', 'price the nice race between two tasks', 'name the scheduling policies and the classes they live in'],
  prerequisites: ['os-algorithm-census-gantt', 'os-the-criteria-defined-honestly', 'os-threads-sharing'],
  sources: ['cs-os-osc10e-ch5', 'cs-os-cfs-census'],
  blocks: [...blocks33a, ...blocks33b, ...blocks33c],
}

// ---------------------------------------------------------------------------
// Lesson 3.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson3R: Lesson = {
  id: 'os-unit-3-completion-review',
  number: '3.R',
  title: 'Unit 3 Completion Review',
  concepts: ['the unit census: three seats, three engine-verified flagships', 'the concept map: the ready queue to the criteria panel to the priced algorithms to the two roads', 'the three bloodlines: measurement, fairness, preemption', 'the honest trades recap: simplicity, optimality, responsiveness, tunability, exactness', 'the self-test ladder with the new D-E-F workload priced twice', 'the spaced-repetition week plan', 'the doorstep: ch.4 meets the race problem'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'price a new workload on two algorithms cold', 'defend an algorithm choice on the criteria panel', 'schedule the week’s drills against the censuses'],
  prerequisites: ['os-the-criteria-defined-honestly', 'os-algorithm-census-gantt', 'os-multilevel-feedback-linux'],
  sources: ['cs-os-osc10e-ch5', 'cs-os-cfs-census'],
  blocks: [...blocks3Ra, ...blocks3Rb, ...blocks3Rc],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'cpu-scheduling',
  title: 'CPU Scheduling',
  summary:
    'The queue discipline, in little words: scheduling criteria (turnaround, waiting, response — defined honestly: who waits, how long, how soon a turn starts), the algorithm census (FCFS, SJF, priority, round-robin with their Gantt-trace arithmetic — one swing, a line of children, and a sand timer), the preemptive question (may the teacher take the swing back mid-ride?), multilevel queues and feedback (short lines that learn), and the real-time echo with Linux’s actual scheduler named.',
  status: 'complete',
  lessons: [
    lesson31,
  lesson32,
  lesson33,
  lesson3R,
  ],
  plannedLessons: [],
}
