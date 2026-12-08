import type { Block } from '../../../src/data/library/types'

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
      const c = cpu ? '#16a34a' : '#ea580c'
      const dash = cpu ? '' : ' stroke-dasharray="5 3"'
      return `<rect x="${x0}" y="${barY}" width="${x1 - x0}" height="${barH}" rx="3" fill="${c}" fill-opacity="${cpu ? 0.16 : 0.12}" stroke="${c}" stroke-width="1.5"${dash}/>`
    })
    .join('')
  const histHeights = [98, 62, 40, 26, 16, 10]
  const histBars = histHeights
    .map(
      (h, i) =>
        `<rect x="${592 + i * 26}" y="${214 - h}" width="20" height="${h}" fill="#16a34a" fill-opacity="0.18" stroke="#16a34a" stroke-width="1.2"/>`
    )
    .join('')
  return `<svg viewBox="0 0 780 264" role="img" aria-label="The CPU-I/O burst cycle: a process timeline alternating CPU bursts and I/O waits, ending in an exit request, with an inset histogram showing that CPU-burst durations follow an exponential curve in which short bursts dominate." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="bc-arwA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker>
    <marker id="bc-arwG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a"/></marker>
  </defs>
  <text x="390" y="24" text-anchor="middle" font-size="13" fill="#166534">one process, from arrival to exit — the burst cycle</text>
  ${bars}
  <circle cx="58" cy="95" r="4" fill="#d97706"/>
  <text x="99" y="70" text-anchor="middle" font-size="12" fill="#166534">CPU burst</text>
  <text x="179" y="70" text-anchor="middle" font-size="12" fill="#ea580c">I/O burst</text>
  <path d="M 218 58 L 218 52 L 382 52 L 382 58" fill="none" stroke="#d97706" stroke-width="1.5"/>
  <text x="300" y="46" text-anchor="middle" font-size="12" fill="#0d9488">the cycle repeats</text>
  <text x="421" y="70" text-anchor="middle" font-size="12" fill="#166534">final CPU burst</text>
  <line x1="466" y1="95" x2="512" y2="95" stroke="#d97706" stroke-width="1.8" marker-end="url(#bc-arwA)"/>
  <text x="497" y="118" text-anchor="middle" font-size="12" fill="#d97706">exit request</text>
  <text x="99" y="128" text-anchor="middle" font-size="12" fill="#0f766e">on the core</text>
  <text x="179" y="128" text-anchor="middle" font-size="12" fill="#0d9488">device wait</text>
  <line x1="50" y1="150" x2="528" y2="150" stroke="#d97706" stroke-width="1.5" marker-end="url(#bc-arwA)"/>
  <text x="540" y="154" font-size="12" fill="#65a30d">time</text>
  <text x="58" y="172" text-anchor="middle" font-size="12" fill="#d97706">arrival</text>
  <text x="60" y="196" font-size="12.5" fill="#166534">execution is a CYCLE: CPU burst → I/O burst → CPU burst → …</text>
  <text x="60" y="218" font-size="12.5" fill="#0f766e">the final CPU burst ends in a request to terminate</text>
  <text x="60" y="240" font-size="12.5" fill="#0d9488">I/O-bound: many very short bursts · CPU-bound: a few long ones</text>
  <rect x="556" y="40" width="210" height="216" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="661" y="62" text-anchor="middle" font-size="12.5" fill="#166534">CPU-burst durations</text>
  <line x1="582" y1="140" x2="744" y2="140" stroke="#5eead4" stroke-width="1" stroke-opacity="0.6"/>
  <line x1="582" y1="172" x2="744" y2="172" stroke="#5eead4" stroke-width="1" stroke-opacity="0.6"/>
  ${histBars}
  <line x1="582" y1="214" x2="744" y2="214" stroke="#16a34a" stroke-width="1.5" marker-end="url(#bc-arwG)"/>
  <line x1="582" y1="214" x2="582" y2="96" stroke="#16a34a" stroke-width="1.5" marker-end="url(#bc-arwG)"/>
  <path d="M 592 112 C 612 116, 622 142, 646 166 C 664 184, 700 200, 738 207" fill="none" stroke="#ea580c" stroke-width="2"/>
  <text x="572" y="155" transform="rotate(-90 572 155)" text-anchor="middle" font-size="12" fill="#0d9488">frequency</text>
  <text x="663" y="232" text-anchor="middle" font-size="12" fill="#0d9488">burst duration</text>
  <text x="661" y="249" text-anchor="middle" font-size="12" fill="#ea580c">short bursts dominate</text>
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
      return `<rect x="${c.x}" y="44" width="144" height="190" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="${cx}" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">${c.name}</text>
  <path d="M ${cx - 44} 150 A 44 44 0 0 1 ${cx + 44} 150" fill="none" stroke="#16a34a" stroke-width="2"/>
  <line x1="${cx - 44}" y1="150" x2="${cx + 44}" y2="150" stroke="#16a34a" stroke-width="1" stroke-opacity="0.5"/>
  ${ticks}
  <line x1="${cx}" y1="150" x2="${tipX}" y2="127" stroke="#ea580c" stroke-width="2" stroke-linecap="round"/>
  <circle cx="${cx}" cy="150" r="3.5" fill="#ea580c"/>
  <text x="${cx}" y="172" text-anchor="middle" font-size="12" fill="#0f766e">${c.sub1}</text>
  <text x="${cx}" y="188" text-anchor="middle" font-size="12" fill="#0f766e">${c.sub2}</text>
  <rect x="${c.x + 14}" y="198" width="116" height="26" rx="13" fill="#ffedd5" stroke="${c.max ? '#ea580c' : '#0f766e'}" stroke-width="1.5"/>
  <text x="${cx}" y="215" text-anchor="middle" font-size="12" font-weight="bold" fill="${c.max ? '#ea580c' : '#0f766e'}">${c.max ? '▲ maximize' : '▼ minimize'}</text>`
    })
    .join('')
  return `<svg viewBox="0 0 800 316" role="img" aria-label="The criteria panel: five gauge cards for CPU utilization, throughput, turnaround time, waiting time and response time, each with its honest sub-definition and its optimization direction, plus a footnote band carrying the variance honesty for interactive systems." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="400" y="26" text-anchor="middle" font-size="13" fill="#166534">the panel of judges — five criteria, two directions</text>
  ${body}
  <rect x="16" y="252" width="768" height="56" rx="10" fill="#ffedd5" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="400" y="274" text-anchor="middle" font-size="12.5" fill="#166534">The variance honesty: for interactive systems, a low <tspan fill="#dc2626">VARIANCE</tspan> in response time</text>
  <text x="400" y="294" text-anchor="middle" font-size="12.5" fill="#166534">beats a lower average — predictable beats occasionally-fast.</text>
</svg>`
}

export const blocks31a: Block[] = [
  {
    kind: 'para',
    text: "Chapter 2 ended with a crowd and a door. The crowd was the ready queue — process control blocks parked in memory, each one a whole process folded up and waiting: its memory map, its register image, its open files, its hopes. The door was the ready→running edge in the process state diagram, the one crossing that turns a parked process into the process. This chapter owns that door. On a single CPU core, only one process can run at a time; every other runnable process must wait until the core is free and can be rescheduled. So the operating system, acting as manager of the most contested resource in the machine, has to keep answering the manager's hardest question: who runs next?",
  },
  {
    kind: 'para',
    text: "The question is not optional, and it is not philosophical; it is economic. The objective of multiprogramming is to have some process running at all times, to maximize CPU utilization. Left alone, a process executes until it must wait — typically for the completion of some I/O request — and in a simple computer system the CPU then just sits idle. All that waiting time is wasted; no useful work gets done. Multiprogramming turns the waste into work: several processes are kept in memory at one time, and whenever one process has to wait, the operating system takes the CPU away from that process and gives the CPU to another. The pattern continues for the life of the system — every time one process has to wait, another can take over use of the core. On a multicore system, the same idea of keeping the CPU busy is extended to all the processing cores on the machine.",
  },
  {
    kind: 'para',
    text: "It would be lovely if 'who runs next?' were one question. It is not. Ask it for throughput — completed work per second — and one answer comes back. Ask it for the interactive user tapping a key and waiting for the screen to answer, and a different answer comes back. Ask it for the overnight batch job that simply wants to finish, and a third comes back. The criteria by which we judge a scheduling decision pull in different directions, and until those criteria are named — honestly, with their costs attached — no algorithm can be chosen, defended, or even meaningfully compared. This lesson does the naming. Lessons 3.2 and 3.3 will do the pricing.",
  },
  {
    kind: 'para',
    text: "One terminology honesty before we go further. On modern operating systems it is kernel-level threads — not processes — that are in fact being scheduled by the operating system; the terms process scheduling and thread scheduling are nevertheless used interchangeably, and we follow the convention of saying process when discussing the general ideas. Likewise, a process executes on a core of the CPU, and when we say a process is chosen to run on the CPU, we mean on one of its cores. The worked material of this chapter assumes a single processing core — the cleanest laboratory in which the criteria can be watched without multiprocessor noise.",
  },
  {
    kind: 'para',
    text: "First, though, look at what is actually being scheduled. A process does not 'run' in one solid block from arrival to exit. Process execution consists of a cycle of CPU execution and I/O wait: it begins with a CPU burst, which is followed by an I/O burst, then another CPU burst, then another I/O burst, and so on — until, eventually, the final CPU burst ends with a system request to terminate execution. The figure below draws the cycle for one process, and it insets the honest census of burst lengths: a histogram whose shape will quietly organize everything this chapter does.",
  },
  {
    kind: 'figure',
    caption:
      "The CPU-I/O burst cycle. One process alternates CPU bursts (solid green) with I/O bursts (dashed orange), beginning and ending with CPU work; the inset histogram gives the measured census of CPU-burst durations — an exponential-looking curve in which short bursts dominate and long ones are rare.",
    svg: os31BurstCycleSvg(),
  },
  {
    kind: 'para',
    text: "Read the figure horizontally and you see a life: arrive, compute, wait on a device, compute again, leave. Read it statistically — the inset — and you see the population: bursts are not alike, and short ones overwhelmingly outnumber long ones. The next sections name the judges first (the criteria, and the direction each pushes), and only then return to read that histogram honestly, because the scheduler's whole strategy hangs on its shape.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this chapter sits at the center of the course',
    text: "Almost every computer resource is scheduled before use: memory is handed out in pages, disks are served from queues, networks share their wires by protocol. The CPU is simply the most contested of these resources, and its scheduling sits at the center of operating-system design — every other subsystem's performance is filtered through whoever was holding the core when it mattered.",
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
        def: "An interval during which a process executes instructions on the CPU before it must stop and wait.",
      },
      {
        term: 'I/O burst',
        def: "An interval during which a process waits for the completion of an I/O operation — off the core, in the waiting state.",
      },
      {
        term: 'ready queue',
        def: "The line of runnable processes (their PCBs) waiting for the CPU. It is not necessarily first-in, first-out: it may be implemented as a FIFO queue, a priority queue, a tree, or simply an unordered linked list.",
      },
      {
        term: 'PCB',
        def: "Process control block — the kernel's record of a process (state, registers, memory map), and the actual thing that gets lined up in the ready queue.",
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The Five Criteria, Defined Honestly',
  },
  {
    kind: 'para',
    text: "Suppose you must choose between two scheduling algorithms. On what grounds? Different CPU-scheduling algorithms have different properties, and the choice of a particular algorithm may favor one class of processes over another — the batch farm and the interactive desktop are not judged by the same yardstick. Worse, the yardstick itself is contested: many criteria have been suggested for comparing scheduling algorithms, and which characteristics are used for the comparison can make a substantial difference in which algorithm is judged best. So the criteria come first, and each is defined here honestly — with the direction it pushes and the cost it quietly hides.",
  },
  {
    kind: 'para',
    text: "CPU utilization. We want to keep the CPU as busy as possible. Conceptually, utilization can range from 0 to 100 percent; in a real system, it should range from about 40 percent — a lightly loaded system — to about 90 percent, a heavily loaded one. Utilization is the number multiprogramming exists to raise: an idle core is pure waste, and the whole apparatus of ready queues, schedulers and dispatchers is a machine for converting one process's waits into another process's work. The standard window on utilization is the top command on Linux, macOS, and UNIX systems, which reports the fraction of each core's time spent doing useful work.",
  },
  {
    kind: 'para',
    text: "Throughput. If the CPU is busy executing processes, then work is being done — but how much? One measure of work is the number of processes that are completed per time unit, called throughput. On a system of long processes, that rate may be one process over several seconds; on a system of short transactions, it may be tens of processes per second. Notice the honesty hiding in that pair: throughput says nothing about how fair or how responsive those completions were. A scheduler can often buy throughput by favoring long CPU-bound runs — fewer switches, less overhead — which is exactly the wrong move for an interactive system.",
  },
  {
    kind: 'para',
    text: "Turnaround time. From the point of view of a particular process, the important criterion is how long it takes to execute that process. The interval from the time of submission of a process to the time of completion is the turnaround time — and it decomposes exactly: turnaround is the sum of the periods spent waiting in the ready queue, executing on the CPU, and doing I/O. Hold that decomposition; it is the lever of the whole chapter, and Illustration 1 below works it number by number.",
  },
  {
    kind: 'formula',
    name: 'Turnaround identity',
    latex: 'T_{\\text{turnaround}} = T_{\\text{waiting}} + T_{\\text{executing}} + T_{\\text{I/O}}',
    note: "Submission to completion, decomposed: waiting in the ready queue, executing on the CPU, and doing I/O — and only the first term answers to the scheduler.",
  },
  {
    kind: 'para',
    text: "Waiting time. Here is the honest center of the census. The CPU-scheduling algorithm does not affect the amount of time a process spends executing, nor the time it spends doing I/O; it affects only the amount of time that a process spends waiting in the ready queue. Waiting time is the sum of those ready-queue periods. Whatever else an algorithm promises, this is the only dial it actually turns — which is why, when lesson 3.2 prices the algorithms on our own workloads, the measure of comparison will be the average waiting time.",
  },
  {
    kind: 'para',
    text: "Response time. In an interactive system, turnaround is not even the right dream. Often a process can produce some output fairly early and can continue computing new results while previous results are being shown to the user. So we measure the time from the submission of a request until the first response is produced. That measure — response time — is the time it takes to start responding, not the time it takes to output the response. The distinction is the classic exam trap, and it deserves its underline: first response, not last.",
  },
  {
    kind: 'equation',
    latex: 'T_{\\text{response}} = t_{\\text{first response}} - t_{\\text{submission}}',
    note: "The clock stops at the FIRST response — the time to start responding, not the time it takes to output the response.",
  },
  {
    kind: 'figure',
    caption:
      "The criteria panel: five judges, two directions. CPU utilization and throughput are gauges pushed up (orange chips); turnaround, waiting and response are pushed down (teal chips). The footnote band carries the variance honesty — for interactive systems, low variance in response time beats a lower average.",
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
    title: 'Illustration 1. A turnaround decomposed into its parts',
    steps: [
      "Take a process submitted at $t = 0$ that waits $3$ ms in the ready queue, runs $4$ ms, waits $5$ ms on a device, waits $7$ ms in the ready queue again, then runs a final $6$ ms and exits.",
      "So, its executing time is $4 + 6 = 10$ ms of CPU work — untouchable by any scheduling policy.",
      "Now, its I/O time is $5$ ms of device wait — equally untouchable; the algorithm cannot make a disk spin faster.",
      "Check the waiting: $3 + 7 = 10$ ms, all of it in the ready queue — the only part of the life that any scheduling algorithm can move.",
      "Hence the turnaround is $10 + 10 + 5 = 25$ ms, of which $15$ ms (executing plus I/O) is the algorithm-proof floor: a perfect scheduler could squeeze the waiting to zero and still need $15$ ms.",
    ],
    answer:
      "Turnaround $= 10 + 10 + 5 = 25$ ms — waiting $10$, executing $10$, I/O $5$; the floor no scheduler can beat is $15$ ms, and the other $10$ ms is negotiable.",
  },
  {
    kind: 'para',
    text: "Five judges, then — and notice how readily they quarrel. Raising utilization by batching long CPU-bound bursts is poison for response time; minimizing response time with aggressive switching spends the core's cycles on switch overhead and dents throughput. The panel is real, and every algorithm in lesson 3.2 will be priced against all five gauges at once, not against one.",
  },
  {
    kind: 'heading',
    text: 'Which Direction Do We Push?',
  },
  {
    kind: 'para',
    text: "Having named the judges, we can state the direction plainly. It is desirable to maximize CPU utilization and throughput, and to minimize turnaround time, waiting time, and response time. In most cases, we optimize the average measure — but the honesty is that 'average' is a choice, not a law. Under some circumstances, we prefer to optimize the minimum or maximum value rather than the average: to guarantee that all users get good service, for example, we may want to minimize the maximum response time — to make the system's worst moment tolerable rather than its average moment pleasant.",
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
    text: "And one more honesty, the deepest in the census. Investigators have suggested that for interactive systems — a PC desktop or laptop — it is more important to minimize the variance in response time than to minimize the average response time. A system with reasonable and predictable response time may be considered more desirable than a system that is faster on the average but is highly variable. Predictable beats occasionally-fast: the user's brain builds a model of a machine that answers in about the same time every time, and a machine that is usually instant but sometimes silent feels broken. The chapter's honest admission is that little work has been done on CPU-scheduling algorithms that minimize variance — it is a live gap in the field, and the feedback designs of lesson 3.3 will brush against it without curing it.",
  },
  {
    kind: 'derivation',
    title: 'Two systems, one average',
    statement:
      "Two candidate systems are each measured over three requests. System A delivers response times of 10, 10 and 10 ms; system B delivers 6, 10 and 14 ms. Show that the averages agree, the tempers do not — and say which one an interactive user prefers.",
    steps: [
      {
        label: 'Average',
        formula: '\\bar{T}_A = \\bar{T}_B = 10\\ \\text{ms}',
        explanation: 'Both means come to ten milliseconds — by the average alone, the two systems are indistinguishable.',
      },
      {
        label: 'Spread',
        formula: '(10-6)^{2} + 0^{2} + (14-10)^{2} = 16 + 0 + 16 = 32',
        explanation: 'System B deviates from its own average by four milliseconds at each end; the squares keep opposite signs from cancelling.',
      },
      {
        label: 'Variance',
        formula: '\\frac{32}{3} \\approx 10.67',
        explanation: 'Divided over the three samples, system B carries a variance of about ten and two-thirds squared milliseconds, against system A’s zero.',
      },
      {
        label: 'Verdict',
        formula: '0 < 10.67',
        explanation: 'Same average, different temper: A is predictable, B is occasionally fast and occasionally slow.',
      },
    ],
    result:
      "The averages tie at $10$ ms and the variances do not — $0$ for A against $\\frac{32}{3} \\approx 10.67$ for B — so the interactive user prefers A: predictable beats occasionally-fast.",
  },
  {
    kind: 'para',
    text: "One more law falls out of the census, and it governs everything that follows. Because the algorithm moves only waiting time, the whole coming census of algorithms — first-come-first-served, shortest-job-first, round-robin, priority — is really a census of ways to move waiting around. And because we need a single number to compare them by, we will follow the book's own honest simplification: an accurate illustration of scheduling should involve many processes, each a sequence of several hundred CPU bursts and I/O bursts; for simplicity, the worked examples of lesson 3.2 consider only one CPU burst per process, measured in milliseconds, and the measure of comparison is the average waiting time. When you meet a Gantt chart in the next lesson, you are watching that simplification work — a whole life compressed to one burst so the arithmetic fits on a page.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: "The scheduler's lever",
    text: "A CPU-scheduling algorithm cannot change the time a process spends executing or doing I/O. It moves only the ready-queue waiting time. Every promise any scheduling algorithm has ever made is, strictly, a promise about waiting.",
  },
  {
    kind: 'para',
    text: "So the panel is seated: five criteria, two directions, one variance footnote, one lever. What remains before any algorithm can be judged is the raw material — what the workload actually looks like between arrival and exit — and that is the burst cycle's census, which we take up next.",
  },
]
