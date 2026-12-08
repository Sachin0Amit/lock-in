import type { Block } from '../../../src/data/library/types'

function os31DispatcherWalkSvg(): string {
  return `<svg viewBox="0 0 800 296" role="img" aria-label="The dispatcher's walk: P0 executes in user mode, its state is saved into PCB0, the dispatch-latency band covers the context switch, mode switch and jump, then P1's state is restored from PCB1 and P1 executes — the band is pure overhead." font-family="ui-sans-serif, system-ui, sans-serif">
  <defs>
    <marker id="dw-arwA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker>
  </defs>
  <text x="400" y="26" text-anchor="middle" font-size="13" fill="#166534">the dispatcher's walk — giving the core to the chosen process</text>
  <rect x="70" y="64" width="210" height="32" rx="4" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a" stroke-width="1.5"/>
  <text x="175" y="56" text-anchor="middle" font-size="12" fill="#166534">P0 executing — user mode</text>
  <rect x="520" y="64" width="210" height="32" rx="4" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a" stroke-width="1.5"/>
  <text x="625" y="56" text-anchor="middle" font-size="12" fill="#166534">P1 executing — user mode</text>
  <line x1="290" y1="40" x2="290" y2="240" stroke="#fcd34d" stroke-width="1.2" stroke-dasharray="5 4"/>
  <line x1="510" y1="40" x2="510" y2="240" stroke="#fcd34d" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="400" y="50" text-anchor="middle" font-size="12" fill="#0d9488">kernel mode</text>
  <text x="400" y="80" text-anchor="middle" font-size="12" fill="#166534">save state into PCB0</text>
  <rect x="330" y="88" width="140" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="400" y="106" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">PCB0</text>
  <rect x="320" y="128" width="160" height="48" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="400" y="148" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#ea580c">dispatch latency</text>
  <text x="400" y="166" text-anchor="middle" font-size="12" fill="#ea580c">pure overhead</text>
  <text x="400" y="194" text-anchor="middle" font-size="12" fill="#166534">restore state from PCB1</text>
  <rect x="330" y="202" width="140" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="400" y="220" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">PCB1</text>
  <line x1="284" y1="80" x2="324" y2="80" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <line x1="400" y1="116" x2="400" y2="126" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <line x1="400" y1="176" x2="400" y2="188" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <path d="M 472 216 C 500 196, 508 140, 516 102" fill="none" stroke="#d97706" stroke-width="1.8" marker-end="url(#dw-arwA)"/>
  <text x="400" y="258" text-anchor="middle" font-size="12" fill="#166534">the dispatcher's duties: ① switch context ② switch to user mode ③ jump to the saved spot</text>
  <text x="400" y="278" text-anchor="middle" font-size="12" fill="#0d9488">1.2's mode transitions are paid here — during the band, no user instruction runs</text>
</svg>`
}

export const blocks31c: Block[] = [
  {
    kind: 'heading',
    text: 'The Dispatcher — Giving the Core to the Chosen',
  },
  {
    kind: 'para',
    text: "Through all of this, a quiet division of labor has been hiding in the grammar. The scheduler decides; someone else delivers. The dispatcher is the module that gives control of the CPU to the process chosen by the CPU scheduler. If the scheduler is the manager squinting at the ready queue, the dispatcher is the courier who walks the core across the loading dock and physically hands it over — and the courier's trip, unlike the manager's decision, is not free.",
  },
  {
    kind: 'para',
    text: "The courier's job description has exactly three duties, and you have met every one of them earlier in this book. Read them slowly, because the next paragraph prices them:",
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
    text: "The dispatcher should be as fast as possible, because it is invoked during every context switch — no exceptions, no batching. The time it takes for the dispatcher to stop one process and start another running is the dispatch latency, and the figure below draws its anatomy: P0 is executing; it is stopped, its state saved into PCB0; and while the switch machinery grinds, no useful user instruction executes. Then P1's state is restored from PCB1, the mode is switched, the jump is made — and P1 runs. The amber band in the middle is pure overhead, paid on every handover the policy demands. A preemptive policy pays it more often; that is the overhead half of preemption's bill from the census above.",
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
    text: "How often does this walk happen? Often enough that the operating system ships instruments for it. On Linux, the system-wide number of context switches can be read with the vmstat command, sampled over one-second intervals; the kernel also exposes per-process counts through the /proc file system, in each process's status entry. The distinction those counters draw is the preempt census again, wearing different clothes: a voluntary context switch occurs when a process has given up control of the CPU because it requires a resource that is currently unavailable — blocking for I/O, circumstance 1; a nonvoluntary context switch occurs when the CPU has been taken away from a process — its time slice has expired, or a higher-priority process has arrived, circumstance 2. On a healthy interactive machine both kinds flow constantly; on a struggling one, a climbing nonvoluntary count is the pulse of a scheduler yanking the core around.",
  },
  {
    kind: 'para',
    text: "Two honest closes on the courier. First, dispatch latency is a tax with no product: no user instruction runs during it, so the dispatcher is engineered lean, and the quantum trade you will meet in lesson 3.2 — slice too small and the switch overhead dominates the work, slice too large and the system forgets it was interactive — is really a bet about this latency's size. Second, everything in this lesson is kernel territory, but the same five criteria govern every user-level scheduling decision too: thread-pool sizing, task ordering, fairness in a server. The Java-side craft of that concurrency belongs to Java Programming; we name the boundary and let that course build on this one.",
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
    text: "Stand back and the lesson's shape is a courtroom. The five criteria are a panel of judges, not a single referee: CPU utilization and throughput are pushed up; turnaround, waiting and response are pushed down; and the judges disagree with one another more often than they agree. An algorithm that wins on average waiting time can lose on response variance; a policy that maximizes utilization by batching long CPU-bound work can quietly wreck the interactive user's afternoon. There is no algorithm that wins every gauge at once — which is the honest reason the next lesson is a census of algorithms rather than a coronation of one.",
  },
  {
    kind: 'para',
    text: "Take stock of what is now owned, precisely. The five criteria with their honest definitions and directions, from utilization's 40-to-90 percent real band to response time's first-response subtlety. The variance honesty: predictable beats occasionally-fast, and algorithms that minimize variance are barely researched. The lever honesty: only ready-queue waiting moves, so every scheduling promise is a promise about waiting. The workload's shape: an exponential-looking burst histogram dominated by short bursts — many and tiny for I/O-bound programs, few and long for CPU-bound ones. The preempt census: circumstances 1 and 4 always force a decision, 2 and 3 only offer one, and a preemptive policy exploits the offer at the price of switch overhead and shared-data races. And the dispatcher, whose save-restore-mode-jump walk charges dispatch latency on every handover.",
  },
  {
    kind: 'para',
    text: "Lesson 3.2 walks the algorithm census and prices each defendant on this panel — first-come-first-served and its convoy problem, shortest-job-first and its clairvoyance problem, round-robin and its quantum problem, priority scheduling and its starvation problem — all on our own workloads. Lesson 3.3 goes further: the multilevel feedback queues that turn the burst histogram into machinery, and the different road Linux actually took — fairness by accounting in the Completely Fair Scheduler. Chapter 4 will return to collect the races we named; chapter 5's deadlocks wait just beyond it. For now the panel is seated, the ground rules are read aloud, and the first defendant is at the door.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this seat serves the exam lines',
    text: "The GATE CSE (S8) and UGC NET (U5) lines are live for this chapter, and from this lesson the repeat marks are the criteria definitions — especially response time's first-response subtlety and waiting time's ready-queue-only honesty — and the preempt census. Lesson 3.2's Gantt arithmetic and the quantum trade are the next lesson's repeat marks.",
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
          "Waiting time is the sum of the ready-queue periods — and because a scheduling algorithm affects neither the time a process spends executing nor the time it spends doing I/O, waiting is the only dial it turns. Option 0 defines turnaround time. Option 2 defines response time. Option 3 names exactly the algorithm-proof part of turnaround (executing plus I/O) — the part no scheduler can move. Option 4 defines throughput. One more trap worth flagging: device waits belong to the I/O term, not to waiting time — waiting time counts the ready queue only.",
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
          "Response time is measured to the FIRST response: a process can often produce some output fairly early and keep computing while earlier results are displayed, so the honest clock stops when responding starts. Option 0 is turnaround time, the whole-life measure. Option 1 is only the I/O component of turnaround. Option 2 is the classic trap — response time is the time it takes to start responding, not the time it takes to output the response. Option 3 is throughput, a system-wide rate rather than a per-request latency.",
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
          "The measured honesty is a band of about 40 to 90 percent: a lightly loaded real system drifts down toward the 40 percent floor, a heavily loaded one approaches 90 percent, and the last sliver goes to unavoidable waits and switch overhead. The 0-to-100 percent range is the conceptual envelope, not the observed band. Options 0, 1 and 2 invent bands the census does not contain, and option 4 is fantasy — no real system sustains 100 percent, because processes must sometimes wait for I/O no matter how clever the policy is.",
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
          "Circumstances 2 and 3 — running to ready by an interrupt, and waiting to ready by an I/O completion — leave the current process perfectly runnable, so the scheduler may either keep it or switch; that choice is exercised only by a preemptive policy. Option 1 names circumstances 1 and 4, in which the CPU is being released outright and a selection is FORCED — even a nonpreemptive scheduler must pick there. Option 2 is one forced case alone. Options 3 and 4 invent freedoms the census does not grant: a nonempty ready queue is not a scheduling opportunity, and instruction boundaries are not decision points — only the four state-switch circumstances are.",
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
          "The dispatcher is the courier, not the chooser: it switches context from one process to another, switches the CPU to user mode, and jumps to the proper location in the user program — and the time this whole walk takes is the dispatch latency. Option 0 describes the CPU scheduler, the decision-maker the dispatcher serves. Option 1 confuses the courier with the queue it reads from — and the ready queue need not even be a queue, since it may be a priority queue or a tree. Options 3 and 4 are real kernel actors, but neither of them hands the core to the chosen process.",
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
              "Take the census in order. CPU utilization: keep the CPU as busy as possible — conceptually 0 to 100 percent, in a real system about 40 to 90 percent; push it UP.",
              "So, throughput: the number of processes completed per time unit — one process over several seconds for long processes, tens per second for short transactions; push it UP.",
              "Now, turnaround time: the interval from submission of a process to its completion, the sum of the waiting, executing and I/O periods; push it DOWN.",
              "Check waiting time: the sum of the periods spent in the ready queue — the only component the algorithm moves; push it DOWN.",
              "Hence response time: the time from the submission of a request until the first response is produced — the time to start responding, not to output it; push it DOWN.",
            ],
            answer: 'Up: utilization and throughput. Down: turnaround, waiting, response.',
          },
          {
            q: 'The preempt census lists four circumstances in which a scheduling decision may take place. Classify each: does it force a decision, or merely offer a choice? On which class does a nonpreemptive policy act?',
            solution: [
              "Take the four in census order: 1 — a process switches from running to waiting (an I/O request, or a wait() for a child's termination); 2 — running to ready (an interrupt, most often the timer); 3 — waiting to ready (an I/O completion); 4 — the process terminates.",
              "So, circumstances 1 and 4 release the CPU outright: if the ready queue is nonempty, a new process must be selected — the decision is forced, and every policy acts on it.",
              "Now, circumstances 2 and 3 leave the current process runnable: the scheduler may keep it or switch — a genuine choice, not an obligation.",
              "Check the fork: a nonpreemptive (cooperative) policy schedules only under 1 and 4, running each burst to its end; a preemptive policy also exploits 2 and 3.",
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
              "Take the walk in order. The scheduler has already chosen; the dispatcher first switches context — saving the running process's state into its PCB and restoring the chosen process's state from its PCB.",
              "So, second, it switches the CPU to user mode — the supervisor-to-user transition whose mechanics and price chapter 1.2 tallied.",
              "Now, third, it jumps to the proper location in the user program — resuming at the saved spot rather than restarting from the beginning.",
              "Check the definition: dispatch latency is the time it takes for the dispatcher to stop one process and start another running — the whole walk, during which no user instruction executes.",
              "Hence the mode transition is unavoidable bill, not garnish: the kernel cannot hand the core to user code without leaving kernel mode, so 1.2's transition cost is paid on every single dispatch.",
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
              "Now, locate it: the banked band for a real system runs from about 40 percent (lightly loaded) to about 90 percent (heavily loaded), so 60 percent sits inside the band — lightly-to-moderately loaded territory.",
              "Check the instrument: the standard window on utilization is the top command on Linux, macOS, and UNIX systems.",
              "Hence the reading: this core is neither starving nor saturated — though utilization alone says nothing about whether the interactive users were happy, which is exactly the panel's point.",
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
              "Check the census: for interactive systems, it is more important to minimize the variance in response time than the average — a system with reasonable and predictable response time is more desirable than one that is faster on the average but highly variable.",
              "Hence the verdict: users prefer A — predictable beats occasionally-fast, even at identical averages.",
            ],
            answer: 'System A: same 10 ms average, but variance 0 against B\u2019s $98/3 \\approx 32.67$.',
          },
          {
            q: 'A colleague proposes a fully nonpreemptive kernel for a real-time controller. Using the preempt census, the kernel-design honesty and the dispatcher\u2019s walk, argue precisely why the proposal is poor for real-time computing — and name the cost the preemptive alternative must pay.',
            solution: [
              "Take the census: in a nonpreemptive kernel, scheduling happens only when a process switches from running to waiting or terminates — the kernel waits for a system call to complete or for a process to block before any context switch.",
              "So, a real-time task that becomes ready (circumstance 3, an I/O completion) cannot preempt whatever is running: it must wait for the current process to release the core voluntarily.",
              "Now, the real-time failure: real-time tasks must complete within a given time frame, and a policy that runs every burst to its end offers no bound on that wait — the worst case is the longest system call in the system.",
              "Check the design honesty: the preemptive kernel is the alternative — it may switch at an interrupt (circumstance 2), so the ready task is dispatched within a bounded delay — but it must guard shared kernel data with mechanisms such as mutex locks, because preempting mid-update leaves structures inconsistent (chapter 4's races).",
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
