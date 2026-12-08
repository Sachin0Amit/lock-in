import type { Block } from '../../../src/data/library/types'

function os33QueuePanelSvg(): string {
  const band = (x: number, y: number, name: string, sub: string, cells: string): string =>
    `<rect x="${x}" y="${y}" width="300" height="50" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>` +
    `<text x="${x + 12}" y="${y + 22}" font-size="12.5" font-weight="700" fill="#166534">${name}</text>` +
    `<text x="${x + 12}" y="${y + 40}" font-size="12" fill="#65a30d">${sub}</text>` +
    cells
  const cell = (x: number, y: number): string =>
    `<rect x="${x}" y="${y}" width="38" height="26" rx="5" fill="none" stroke="#16a34a" stroke-width="1.2"/>` +
    `<circle cx="${x + 12}" cy="${y + 13}" r="2" fill="#5eead4"/><circle cx="${x + 19}" cy="${y + 13}" r="2" fill="#5eead4"/><circle cx="${x + 26}" cy="${y + 13}" r="2" fill="#5eead4"/>`
  return `<svg viewBox="0 0 760 360" role="img" aria-label="Two ways to schedule among the queues. Left panel, fixed absolute priority: the foreground RR queue always preempts and feeds the CPU; the background FCFS queue dispatches only when the foreground is empty, so under a busy foreground it starves. Right panel, time slicing: every window reserves 80 percent for the foreground and 20 percent for the background, so the background keeps a guaranteed slice." font-family="ui-sans-serif, system-ui, sans-serif">
  <line x1="380" y1="22" x2="380" y2="344" stroke="#fcd34d" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="200" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">A — fixed absolute priority</text>
  <text x="560" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">B — time slicing between the queues</text>
  ${band(50, 58, 'foreground — RR', 'interactive work', cell(250, 70) + cell(296, 70))}
  ${band(50, 262, 'background — FCFS', 'batch renders', cell(250, 274) + `<rect x="296" y="274" width="38" height="26" rx="5" fill="none" stroke="#dc2626" stroke-width="1.8"/><text x="315" y="292" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">!</text>`)}
  <rect x="165" y="152" width="120" height="50" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
  <text x="225" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">CPU</text>
  <line x1="200" y1="108" x2="200" y2="142" stroke="#d97706" stroke-width="2"/>
  <polygon points="200,150 194,138 206,138" fill="#d97706"/>
  <line x1="225" y1="262" x2="225" y2="212" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/>
  <polygon points="225,206 219,218 231,218" fill="#dc2626"/>
  <text x="233" y="240" font-size="12" fill="#dc2626">only if FG empty</text>
  <text x="62" y="330" font-size="12" fill="#dc2626">an unbroken foreground starves the background</text>
  ${band(410, 58, 'foreground — RR', 'interactive work', cell(610, 70) + cell(656, 70))}
  ${band(410, 262, 'background — FCFS', 'batch renders', cell(610, 274) + cell(656, 274))}
  <rect x="410" y="152" width="200" height="46" fill="#ea580c"/>
  <rect x="610" y="152" width="100" height="46" fill="#0f766e"/>
  <text x="510" y="180" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">80 percent</text>
  <text x="660" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">20 percent</text>
  <line x1="510" y1="108" x2="510" y2="146" stroke="#d97706" stroke-width="2"/>
  <polygon points="510,152 504,140 516,140" fill="#d97706"/>
  <line x1="660" y1="262" x2="660" y2="208" stroke="#d97706" stroke-width="2"/>
  <polygon points="660,202 654,214 666,214" fill="#d97706"/>
  <text x="560" y="220" text-anchor="middle" font-size="12" fill="#0d9488">every window splits 80 / 20</text>
  <text x="410" y="336" font-size="12" fill="#0f766e">the guarantee: the background keeps its 20 percent — no starvation</text>
</svg>`
}

export const blocks33c: Block[] = [
  {
    kind: 'heading',
    text: 'Two Roads, One Panel of Criteria',
  },
  {
    kind: 'para',
    text: 'Set the two roads side by side and the chapter’s question — which scheduler should a mixed-workload machine run? — receives its full answer. The **classic road** is feedback by aging: observe bursts, demote the long, promote the starved, and accept that every behavior is one parameter setting away, for better and for worse. The **Linux road** is fairness by accounting: convert everyone’s running into vruntime, keep the runnable set in a red-black tree keyed by it, and always run the least-served task — exact proportional shares by construction, with the weights carrying all the tuning there is. Neither road is a special case of the other; they disagree about what the scheduler is *for* — classifying behavior, or refusing to classify at all.',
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
    text: 'Score both against 3.1’s panel and neither sweeps it. **Utilization and throughput**: both keep the CPU busy whenever work waits — the ladder drains its highest non-empty queue, CFS its leftmost node; neither idles on principle. **Turnaround**: the ladder chases SJF’s optimum, concentrating waiting time on the long jobs where it hurts least; CFS is deliberately blind to burst length, so a long job’s turnaround carries no SJF-shaped discount. **Waiting**: the same split — the ladder rewards the short, CFS the under-served, whatever their length. **Response**: the ladder keeps interactive jobs high, where their first turn comes inside one round of Q0; CFS bounds every task’s next turn by one rotation of the runnable set. And **variance** — the criterion 3.1’s census flagged as what interactive users actually feel — both roads buy low variance, the ladder by classification, CFS by rotation. The panel scores them even, with different strengths; the choice between them is a choice about which failure you fear more, mis-tuned parameters or burst-blind fairness.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Both roads answer the same panel',
    text: 'The classic road forgives its ignorance of the future by learning each job’s character as it runs. The Linux road refuses to need foresight — or even hindsight: it guarantees proportional shares by construction and lets the weights say how the shares divide. No starvation, interactive responsiveness, honest throughput — the three promises 3.2’s single-queue algorithms could only make one at a time.',
  },
  {
    kind: 'para',
    text: 'This closes the chapter’s own arc. Section 3.1 fixed the judging panel — the five criteria, and the lever honesty that the scheduler moves only ready-queue waiting time, never execution or I/O. Section 3.2 priced the single-queue algorithms on one workload and found each honest and each partial. This section gave the two industrial answers to the mixed workload — the classic ladder and Linux’s accounting, with Linux keeping a classic ladder *between* its classes even as it replaced the ladder *inside* its fair class. And the machinery this chapter bought does not stay politely inside scheduling: the preemption that makes RR, feedback, and CFS responsive is exactly what makes chapter 4’s races possible — a task preempted mid-update leaves shared data half-written, and synchronization is the discipline that repairs it. Chapter 5’s deadlocks wait just beyond. The Java-side craft of taming threads in code belongs to Java Programming, which picks up the programming end of this story.',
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
