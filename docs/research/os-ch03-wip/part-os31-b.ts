import type { Block } from '../../../src/data/library/types'

function os31TurnaroundSvg(): string {
  const X = (t: number) => 90 + t * 22.4
  const segs: Array<[number, number, string, string, string]> = [
    [0, 3, '#d97706', '0.22', 'wait 3'],
    [3, 7, '#16a34a', '0.16', 'CPU 4'],
    [7, 12, '#0d9488', '0.15', 'I/O 5'],
    [12, 19, '#d97706', '0.22', 'wait 7'],
    [19, 25, '#16a34a', '0.16', 'CPU 6'],
  ]
  const bars = segs
    .map(([t0, t1, c, op, label]) => {
      const cx = ((X(t0) + X(t1)) / 2).toFixed(1)
      return `<rect x="${X(t0).toFixed(1)}" y="104" width="${((t1 - t0) * 22.4).toFixed(1)}" height="40" rx="3" fill="${c}" fill-opacity="${op}" stroke="${c}" stroke-width="1.5"/>
  <text x="${cx}" y="96" text-anchor="middle" font-size="12" fill="${c === '#d97706' ? '#d97706' : c === '#16a34a' ? '#166534' : '#0f766e'}">${label}</text>`
    })
    .join('')
  const ticks = [0, 3, 7, 12, 19, 25]
    .map(
      (t) =>
        `<line x1="${X(t).toFixed(1)}" y1="150" x2="${X(t).toFixed(1)}" y2="156" stroke="#d97706" stroke-width="1.2"/>
  <text x="${X(t).toFixed(1)}" y="170" text-anchor="middle" font-size="12" fill="#65a30d">${t}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 800 252" role="img" aria-label="One process's turnaround ledger: a 25 millisecond timeline coloured amber for ready-queue waiting, green for CPU execution and teal for I/O, with the three sums and the 25 millisecond total shown below." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="ta-arwA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker>
  </defs>
  <text x="400" y="24" text-anchor="middle" font-size="13" fill="#166534">one process's ledger — turnaround decomposed</text>
  <rect x="60" y="38" width="14" height="12" fill="#d97706" fill-opacity="0.22" stroke="#d97706" stroke-width="1.2"/>
  <text x="80" y="48" font-size="12" fill="#166534">waiting in ready queue (movable)</text>
  <rect x="300" y="38" width="14" height="12" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a" stroke-width="1.2"/>
  <text x="320" y="48" font-size="12" fill="#166534">executing on CPU</text>
  <rect x="452" y="38" width="14" height="12" fill="#0d9488" fill-opacity="0.15" stroke="#0d9488" stroke-width="1.2"/>
  <text x="472" y="48" font-size="12" fill="#166534">doing I/O</text>
  ${bars}
  <circle cx="86" cy="124" r="4" fill="#d97706"/>
  <text x="78" y="128" text-anchor="end" font-size="12" fill="#166534">submit</text>
  <text x="664" y="120" font-size="12" fill="#166534">done at 25</text>
  ${ticks}
  <line x1="80" y1="150" x2="700" y2="150" stroke="#d97706" stroke-width="1.5" marker-end="url(#ta-arwA)"/>
  <text x="706" y="146" font-size="12" fill="#65a30d">time (ms)</text>
  <rect x="90" y="186" width="170" height="26" rx="13" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="175" y="203" text-anchor="middle" font-size="12" fill="#166534">waiting = 3 + 7 = 10</text>
  <rect x="276" y="186" width="182" height="26" rx="13" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="367" y="203" text-anchor="middle" font-size="12" fill="#166534">executing = 4 + 6 = 10</text>
  <rect x="474" y="186" width="90" height="26" rx="13" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="519" y="203" text-anchor="middle" font-size="12" fill="#166534">I/O = 5</text>
  <rect x="580" y="186" width="190" height="26" rx="13" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="675" y="203" text-anchor="middle" font-size="12" font-weight="bold" fill="#ea580c">turnaround = 25 ms</text>
  <text x="90" y="236" font-size="12.5" fill="#dc2626">the scheduler moves ONLY the two amber periods — 10 ms of a 25 ms life</text>
</svg>`
}

function os31PreemptCensusSvg(): string {
  return `<svg viewBox="0 0 800 352" role="img" aria-label="The preempt census drawn on the process state model: ready, running, waiting and exit nodes, with the dispatch edge and four numbered circumstances — running to waiting and exit force a decision, while running to ready by interrupt and waiting to ready by completion offer a genuine choice acted on only by preemptive schedulers." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="pc-arwG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a"/></marker>
    <marker id="pc-arwO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/></marker>
    <marker id="pc-arwT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#0d9488"/></marker>
  </defs>
  <text x="400" y="26" text-anchor="middle" font-size="13" fill="#166534">when may the scheduler act? — the four circumstances</text>
  <circle cx="170" cy="130" r="34" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
  <text x="170" y="135" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">ready</text>
  <circle cx="450" cy="130" r="34" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
  <text x="450" y="135" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">running</text>
  <circle cx="300" cy="290" r="34" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
  <text x="300" y="295" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">waiting</text>
  <rect x="624" y="104" width="92" height="52" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text x="670" y="135" text-anchor="middle" font-size="13" font-weight="bold" fill="#ea580c">exit</text>
  <line x1="206" y1="130" x2="412" y2="130" stroke="#16a34a" stroke-width="2" marker-end="url(#pc-arwG)"/>
  <text x="309" y="122" text-anchor="middle" font-size="12" fill="#16a34a">dispatch</text>
  <text x="309" y="146" text-anchor="middle" font-size="12" fill="#0d9488">the edge ch.2 drew</text>
  <path d="M 416 112 C 380 74, 220 74, 184 112" fill="none" stroke="#ea580c" stroke-width="1.8" marker-end="url(#pc-arwO)"/>
  <text x="300" y="66" text-anchor="middle" font-size="12" fill="#ea580c">② interrupt — timer</text>
  <line x1="430" y1="160" x2="326" y2="262" stroke="#0d9488" stroke-width="1.8" marker-end="url(#pc-arwT)"/>
  <text x="430" y="196" font-size="12" fill="#0f766e">① I/O request</text>
  <line x1="274" y1="262" x2="196" y2="164" stroke="#ea580c" stroke-width="1.8" marker-end="url(#pc-arwO)"/>
  <text x="160" y="222" text-anchor="middle" font-size="12" fill="#ea580c">③ I/O completes</text>
  <line x1="486" y1="130" x2="618" y2="130" stroke="#16a34a" stroke-width="2" marker-end="url(#pc-arwG)"/>
  <text x="552" y="122" text-anchor="middle" font-size="12" fill="#16a34a">④ terminate</text>
  <rect x="60" y="310" width="330" height="30" rx="15" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="225" y="330" text-anchor="middle" font-size="12" fill="#166534">① running→waiting · ④ exit — decision FORCED</text>
  <rect x="410" y="310" width="360" height="30" rx="15" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="590" y="330" text-anchor="middle" font-size="12" fill="#166534">② interrupt · ③ I/O done — choice, only if PREEMPTIVE</text>
</svg>`
}

export const blocks31b: Block[] = [
  {
    kind: 'heading',
    text: 'The Shape of the Workload — The CPU-I/O Burst Cycle',
  },
  {
    kind: 'para',
    text: "Return to the timeline figure from the opening, now with the judges seated. Process execution is a cycle of CPU execution and I/O wait: it begins with a CPU burst, is followed by an I/O burst, then another CPU burst, then another I/O burst, and so on — until the final CPU burst ends with the request to terminate. Nothing new so far; that was the opening picture. What the opening picture only teased is how those bursts are distributed — and the distribution, it turns out, is the single most useful empirical fact in the chapter.",
  },
  {
    kind: 'para',
    text: "The durations of CPU bursts have been measured extensively. They vary greatly, from process to process and from computer to computer, but they tend to follow a frequency curve like the inset in the opening figure — a curve generally characterized as exponential or hyperexponential, with a large number of short CPU bursts and a small number of long ones. That shape is not an aesthetic observation; it is the empirical license for the entire strategy of favoring short work. If bursts were spread evenly across their range, or if long bursts dominated, the short-process-first reasoning that powers half the algorithms in this chapter would buy almost nothing.",
  },
  {
    kind: 'para',
    text: "The census has two recurring characters. An I/O-bound program typically has many short CPU bursts — it touches the core lightly and often, in the gaps between device waits. A CPU-bound program might have a few long CPU bursts — it takes the core and holds it. This distribution can be important when implementing a CPU-scheduling algorithm: a policy tuned for a world of short bursts (the interactive desktop) must coexist, on the same kernel, with a policy sensible for long ones (the batch farm), and the scheduler serves both populations at once whether it likes it or not.",
  },
  {
    kind: 'para',
    text: "Why does 'short bursts dominate' translate into strategy? Overlap economics. Every time a process finishes a CPU burst and leaves for a device, the core is free for someone else while the device grinds away on the first process's behalf. The more often short bursts finish and hand the core over, the more often devices and CPU are busy simultaneously — and utilization climbs on both sides of the machine. A scheduler that favors short bursts is therefore betting on the common case the histogram guarantees, and the bet pays in throughput, in utilization, and (because short interactive work stops queueing behind long work) in response time too.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. The burst histogram, read honestly',
    steps: [
      "Take the histogram's two facts as given: burst durations have been measured extensively, and the frequency curve is exponential-shaped — a large number of short CPU bursts, a small number of long ones.",
      "So, when the scheduler picks which burst to favor, the odds are on short: in a population dominated by short bursts, a policy that finishes short work first is a policy that touches the common case, not the rare one.",
      "Now, the payoff: finishing short bursts early sends processes to their device waits sooner, so more devices overlap with the core, more processes complete per unit of wall-clock time, and utilization rises on both sides.",
      "Check the danger: a policy that always favors short bursts can starve the rare long burst — the CPU-bound job needing seconds of core time may wait indefinitely while short arrivals keep cutting in line.",
      "Hence the chapter's standing tension: favor short bursts for overlap and response, without starving the long ones — a tension lesson 3.2's round-robin will price, and lesson 3.3's multilevel feedback queues will engineer around.",
    ],
    answer:
      "The histogram licenses favoring short bursts — the common case — while warning that the license starves the long ones unless the design intervenes.",
  },
  {
    kind: 'para',
    text: "Now zoom out from one burst to one life. Take the whole timeline of a single process and classify every period it spends: amber for waiting in the ready queue, green for executing on the CPU, teal for doing I/O. The classified strip is the process's ledger, and the ledger's total is exactly the turnaround time of the criteria census — the identity, drawn. The figure below is the ledger of Illustration 1's very process: two amber waiting periods of 3 and 7 ms, two green executing periods of 4 and 6 ms, and one teal I/O period of 5 ms — a 25 ms life of which only the amber is negotiable.",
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
    text: "Every early-finishing short burst is another chance for a waiting process to take the core while some device grinds away on someone else's behalf; that is how a bias toward short bursts buys device overlap. The cost of the bias is the long bursts left standing in line — which is why favor-short-feed-long becomes the design mantra of the multilevel feedback queues in lesson 3.3.",
  },
  {
    kind: 'para',
    text: "This histogram is also why lesson 3.2's census has the shape it has. Shortest-job-first is the histogram's favorite son — provably optimal for average waiting time, and just as provably dependent on burst lengths the future does not hand out. Round-robin's quantum is a bet on where the bulk of the curve lies: too small and the switches eat the work, too large and the system forgets it was interactive. Priority scheduling imports the histogram's logic by hand, and the multilevel feedback queues of lesson 3.3 turn it into machinery. When you meet each algorithm, ask which fact of this figure it is exploiting.",
  },
  {
    kind: 'heading',
    text: 'When May the Scheduler Act? — The Preempt Census',
  },
  {
    kind: 'para',
    text: "The criteria say what to want; nothing yet says when the scheduler is even allowed to act. The answer comes straight off the process state diagram of chapter 2 — every circumstance in which the CPU can change hands is an edge of that diagram, and the ready→running edge we have been calling the dispatch is the crossing this chapter disciplines. CPU-scheduling decisions may take place under four circumstances, and the census is worth memorizing verbatim:",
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
    text: "Now the fork in the census. For circumstances 1 and 4 there is no choice in terms of scheduling: the CPU is being released outright — by a block or by an exit — so a new process (if one exists in the ready queue) must be selected, and the only question is which. For circumstances 2 and 3, there is a choice: the scheduler may let the current process keep running, or it may switch to another. That difference — forced selection versus genuine option — is the whole of the preempt distinction.",
  },
  {
    kind: 'para',
    text: "When scheduling takes place only under circumstances 1 and 4, the scheme is nonpreemptive — the book also says cooperative. Once the CPU has been allocated to a process, the process keeps the CPU until it releases it, either by terminating or by switching to the waiting state; every burst runs to its end. Otherwise the scheme is preemptive: the scheduler may also act on 2 and 3, yanking the core away from a running process at an interrupt, or reassessing the queue the moment a waiter becomes ready. The industry's verdict on which to ship is close to total: virtually all modern operating systems — Windows, macOS, Linux, and UNIX — use preemptive scheduling algorithms.",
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
      "The preempt census on the state model of 2.1: the dispatch edge (ready → running) and the four circumstances in which the CPU can change hands. Circumstances 1 (running → waiting) and 4 (exit) force a decision; circumstances 2 (interrupt) and 3 (I/O completion) offer a genuine choice — acted on only by a preemptive scheduler.",
    svg: os31PreemptCensusSvg(),
  },
  {
    kind: 'para',
    text: "The heartbeat of a preemptive system is the timer interrupt. Hardware ticks at a fixed rhythm; each tick raises an interrupt; the interrupt moves the running process from running back to ready — circumstance 2 — and hands the scheduler a decision point it did nothing to request. Without the timer, preemption would have to wait for the process itself to block or exit, which is precisely the cooperative world. With it, the kernel owns the tempo: no process can hold the core longer than one tick past its slice without the operating system getting a vote.",
  },
  {
    kind: 'para',
    text: "Preemption is not free, and the census is honest about the price list. The gain is responsiveness: a long CPU-bound burst cannot hold the core hostage while interactive processes pile up behind it. The costs are two. First, overhead: every involuntary switch pays the dispatcher's bill — context switch, mode switch, jump — before a single useful instruction of the next process runs, and the section below names that bill precisely. Second, and more dangerous: shared data. Consider two processes that share data. While one process is updating the data, it is preempted so that the second process can run; the second process then tries to read the data, which are in an inconsistent state. That is a race condition — and it is chapter 4's problem, synchronization, named here and not solved here.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The price of the yank',
    text: "A process is halfway through updating a shared structure when the timer interrupt fires. The scheduler yanks the core away and hands it to a second process, which reads the half-updated structure and acts on nonsense. Nothing the second process did was wrong; the preemption was. Chapter 4 exists to make such moments impossible — this chapter only names them.",
  },
  {
    kind: 'para',
    text: "Preemption reaches even into the kernel's own kitchen. During the processing of a system call, the kernel may be busy with an activity on behalf of a process — changing important kernel data, I/O queues for instance. What happens if the process is preempted in the middle of those changes, and the kernel or a device driver then needs to read or modify the same structure? Chaos ensues. Hence two kernel designs. A nonpreemptive kernel will not context-switch while kernel structures are mid-change: it waits for a system call to complete or for a process to block, which keeps the kernel simple — but it is a poor execution model for real-time computing, where tasks must complete within a given time frame. A preemptive kernel may switch anywhere, and therefore requires mechanisms such as mutex locks to guard shared kernel data — chapter 4's tools, again. Most modern operating systems are now fully preemptive when running in kernel mode; and because interrupts can occur at any time and cannot always be ignored — input would be lost, output overwritten — the few sections of code that must not be interrupted disable interrupts at entry and re-enable them at exit. Such sections are short and rare.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Repeat marks — the preempt census',
    text: "On the GATE CSE (S8) and UGC NET (U5) exam lines, the census of four circumstances is a repeat mark. The classic framing: under which circumstances is there a choice? Answer: circumstances 2 and 3 — and only a preemptive policy exploits that choice. An option claiming a nonpreemptive scheduler reacts to a timer interrupt is bait.",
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
        def: "Scheduling only when a process releases the CPU by blocking or terminating; once allocated, a process keeps the CPU until it gives it up, and every burst runs to its end.",
      },
      {
        term: 'timer interrupt',
        def: "The periodic hardware interrupt that ends a time slice and moves the running process to ready — circumstance 2, and the heartbeat of preemption.",
      },
      {
        term: 'race condition',
        def: "Concurrent access to shared data whose outcome depends on timing — the cost of preempting a process mid-update; owned by chapter 4, named here.",
      },
    ],
  },
  {
    kind: 'para',
    text: "So the scheduler's freedom now has a census of its own: two moments that always force a decision, two more that only a preemptive policy exploits, and a price list attached to every exploitation. What remains is the character who actually carries the core across the dispatch edge — the dispatcher — and the latency it charges for the service.",
  },
]
