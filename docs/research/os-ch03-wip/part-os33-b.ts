import type { Block } from '../../../src/data/library/types'

function os33VruntimeWalkSvg(): string {
  return `<svg viewBox="0 0 720 400" role="img" aria-label="The vruntime walk: T2 starts at vruntime 6 ms, runs first, and climbs for 14 ms of accounted time while T1 waits flat at vruntime 20 ms. The lines meet at t equal to 14 ms at vruntime 20, then the two tasks alternate in 5 ms slices and climb together. A dashed vertical marks the catch-up point; a gap arrow marks the initial 14 ms difference." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="70" y="28" font-size="12.5" font-weight="700" fill="#0d9488">vruntime (accounted ms)</text>
  <line x1="330" y1="42" x2="360" y2="42" stroke="#0f766e" stroke-width="3"/>
  <text x="368" y="46" font-size="12" fill="#0f766e">T2 — runs while behind</text>
  <line x1="525" y1="42" x2="555" y2="42" stroke="#d97706" stroke-width="3"/>
  <text x="563" y="46" font-size="12" fill="#d97706">T1 — flat while waiting</text>
  <line x1="426" y1="81" x2="426" y2="350" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="6 5"/>
  <line x1="60" y1="350" x2="700" y2="350" stroke="#0d9488" stroke-width="2"/>
  <polygon points="706,350 694,344 694,356" fill="#0d9488"/>
  <line x1="60" y1="350" x2="60" y2="66" stroke="#0d9488" stroke-width="2"/>
  <polygon points="60,60 54,72 66,72" fill="#0d9488"/>
  <text x="70" y="368" text-anchor="middle" font-size="12" fill="#0d9488">0</text>
  <text x="197" y="368" text-anchor="middle" font-size="12" fill="#0d9488">5</text>
  <text x="324" y="368" text-anchor="middle" font-size="12" fill="#0d9488">10</text>
  <text x="451" y="368" text-anchor="middle" font-size="12" fill="#0d9488">15</text>
  <text x="578" y="368" text-anchor="middle" font-size="12" fill="#0d9488">20</text>
  <text x="52" y="289" text-anchor="end" font-size="12" fill="#0d9488">6</text>
  <text x="52" y="139" text-anchor="end" font-size="12" fill="#0d9488">20</text>
  <text x="52" y="85" text-anchor="end" font-size="12" fill="#0d9488">25</text>
  <text x="640" y="382" text-anchor="middle" font-size="12" fill="#0d9488">time (ms)</text>
  <line x1="120" y1="264" x2="120" y2="141" stroke="#d97706" stroke-width="1.5"/>
  <polygon points="120,135 114,147 126,147" fill="#d97706"/>
  <polygon points="120,264 114,252 126,252" fill="#d97706"/>
  <text x="135" y="180" font-size="12" fill="#d97706">the gap: 14 ms of accounted time</text>
  <polyline points="70,285 426,135 553,135 680,81" fill="none" stroke="#0f766e" stroke-width="2.5"/>
  <polyline points="70,135 426,135 553,81 680,81" fill="none" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="70" cy="285" r="4.5" fill="#ea580c"/>
  <circle cx="426" cy="135" r="4.5" fill="#ea580c"/>
  <circle cx="553" cy="135" r="4.5" fill="#ea580c"/>
  <text x="432" y="165" font-size="12" fill="#65a30d">caught up at t = 14 ms</text>
  <text x="432" y="185" font-size="12" fill="#65a30d">then they alternate — 5 ms slices each</text>
</svg>`
}

function os33NiceRaceSvg(): string {
  return `<svg viewBox="0 0 720 330" role="img" aria-label="The nice-weight race in one 10 ms window: the weight-1277 task at nice minus 1 takes about 5.55 ms and the weight-1024 task at nice 0 takes about 4.45 ms — the 55.5 to 44.5 split. The share arithmetic 1277 over 2301 is shown, with the note that the heavier task's vruntime clock ticks at 1024 over 1277, about 0.80 times the wall rate." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="80" y="34" width="260" height="56" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.6"/>
  <text x="96" y="58" font-size="13" font-weight="700" fill="#166534">T_hi — one step nicer (nice −1)</text>
  <text x="96" y="78" font-size="12.5" fill="#ea580c">weight 1277</text>
  <rect x="380" y="34" width="260" height="56" rx="10" fill="#fef3c7" stroke="#0f766e" stroke-width="1.6"/>
  <text x="396" y="58" font-size="13" font-weight="700" fill="#166534">T_0 — the default (nice 0)</text>
  <text x="396" y="78" font-size="12.5" fill="#0f766e">weight 1024</text>
  <text x="246" y="138" text-anchor="middle" font-size="12.5" fill="#ea580c">≈ 55.5 percent of the CPU</text>
  <text x="546" y="138" text-anchor="middle" font-size="12.5" fill="#0f766e">≈ 44.5 percent</text>
  <rect x="80" y="150" width="333" height="46" fill="#ea580c"/>
  <rect x="413" y="150" width="267" height="46" fill="#0f766e"/>
  <text x="246" y="179" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">≈ 5.55 ms</text>
  <text x="546" y="179" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">≈ 4.45 ms</text>
  <line x1="80" y1="198" x2="80" y2="206" stroke="#0d9488" stroke-width="1.5"/>
  <line x1="380" y1="198" x2="380" y2="206" stroke="#0d9488" stroke-width="1.5"/>
  <line x1="680" y1="198" x2="680" y2="206" stroke="#0d9488" stroke-width="1.5"/>
  <text x="80" y="222" text-anchor="middle" font-size="12" fill="#0d9488">0</text>
  <text x="380" y="222" text-anchor="middle" font-size="12" fill="#0d9488">5</text>
  <text x="680" y="222" text-anchor="middle" font-size="12" fill="#0d9488">10 ms</text>
  <text x="80" y="258" font-size="13" fill="#166534">the split: 1277 / 2301 ≈ 0.555 and 1024 / 2301 ≈ 0.445 of every window</text>
  <text x="80" y="284" font-size="12" fill="#0f766e">why: T_hi’s vruntime clock runs at 1024 / 1277 ≈ 0.80× the wall rate — it lingers left,</text>
  <text x="80" y="302" font-size="12" fill="#0f766e">so the leftmost rule keeps picking it, and the shares settle at 55.5 / 44.5</text>
</svg>`
}

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The Honest Verdict on Feedback',
  },
  {
    kind: 'para',
    text: 'First, the credit side of the ledger. Multilevel feedback approximates SJF without clairvoyance — and the approximation is structural, not lucky. A short burst finishes inside its first quantum or its second, before any demotion can carry it out of the high queues; a long burst cannot hide, because every expired quantum is a signed confession. The scheduler pays for exactly one quantum of ignorance per job — the probe — and after that it knows the job as well as SJF has known it from the start. On the shape of our running workload, that is the difference between paying SJF’s optimal $14/3 \\approx 4.67$ ms average wait and paying FCFS’s convoy-taxed $44/3 \\approx 14.67$ ms: the ladder walks from the second number toward the first, one observation at a time.',
  },
  {
    kind: 'para',
    text: 'Now the debit side: the parameters. Five decisions define the design — queue count, per-queue algorithms, promotion rule, demotion rule, entry queue — and each is a knob that can be set wrong. A quantum too small drowns the machine in switch overhead, exactly as 3.2’s quantum trade warned; a quantum too large degrades RR into FCFS rung by rung. A promotion age too small promotes the very hogs that demotion just identified, and the ladder churns as jobs ride up and down; an age too large starves the jobs aging was invented to save. Nothing inside the design tells you the right settings. The workload does — and the workload changes with the hour, the user, and the season.',
  },
  {
    kind: 'para',
    text: 'Worse, the rule is blind to intent, and anything blind can be gamed. Demotion fires when a quantum expires; so a process that yields the CPU just before expiry — that pauses itself, or ducks into a brief wait, and returns — never reads as long, however much CPU it consumes across a whole afternoon. Nothing in the two motions looks at *why* the quantum expired, only that it did or did not. A determined CPU hog can wear interactive clothes indefinitely, and the ladder will keep seating it in the front row. These are not flaws of any particular implementation; they are the design’s own honest texture, and they are a large part of why the industry eventually forked.',
  },
  {
    kind: 'para',
    text: 'The fork. One road stays classical: keep the ladder, tune the parameters per machine, accept the fragility — and many general-purpose systems kept some feedback shape, because mixed workloads really do reward burst-based classification. The other road rebuilds the scheduler on a different foundation entirely: stop classifying jobs at all, and instead account the CPU so exactly that fairness needs no classification. That is the road Linux took in 2007, and it is the road the rest of this lesson walks.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Feedback is SJF learned by observation',
    text: 'SJF needs the burst length; the feedback ladder buys it at the cost of one probe quantum per job. The first quantum is the question, the demotion is the answer, and the aging rule is the mercy. What the design cannot buy is freedom from tuning: observation classifies, but only parameters decide how fast — and how forgivingly.',
  },
  {
    kind: 'heading',
    text: 'The Linux Road: the Completely Fair Scheduler',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A dated landmark',
    text: 'The Completely Fair Scheduler — CFS — was merged into the Linux kernel at version 2.6.23 in October 2007, the work of Ingo Molnár. It served as the kernel’s fair-class scheduler across many releases and was itself replaced by EEVDF, which became the fair scheduler from kernel 6.6. We price CFS here because it is the design the census documents in full — and because its central idea, accounting runtime so exactly that fairness needs no classification, is the idea this section owns.',
  },
  {
    kind: 'para',
    text: 'CFS begins with a thought experiment it takes completely seriously: the **ideal multi-tasking CPU**. Imagine hardware that could run every runnable task simultaneously, each at an equal fraction of full speed — with $n$ tasks runnable, each runs at $1/n$ speed, all at once. On such a machine there would be nothing to schedule: no queue, no priority, no lottery, no starvation. Every task would make progress in every instant, and the CPU would be divided into perfectly equal shares by physics itself. With the six-task illustration ahead of us, that is six tasks each running at $1/6$ speed. No real core can do this — a core runs one task at a time at full speed — so CFS asks the operational question this whole design turns on: what bookkeeping, performed on real hardware, reproduces the ideal’s equal shares?',
  },
  {
    kind: 'para',
    text: 'The answer is a per-task number called the **virtual runtime**, or **vruntime**: each task’s actual runtime, normalized by its weight. The normalization is the whole trick. In CFS’s weight table — priced in the next section — the default nice-0 task carries weight 1024, and the accounting rule divides the nice-0 weight by the task’s own weight. A default task therefore accrues vruntime one-for-one with the time it runs. A heavier, higher-priority task accrues vruntime more *slowly*: a task of weight 1277 accrues at $1024/1277 \\approx 0.80$ of the wall rate, so the same millisecond of running costs it less bookkeeping. A lighter task accrues faster. vruntime is thus a common currency into which every task’s running is converted, at an exchange rate set by how important the task is.',
  },
  {
    kind: 'formula',
    name: 'The vruntime accounting rule',
    latex: '\\Delta\\,\\text{vruntime} \\;=\\; \\Delta\\,\\text{runtime} \\times \\frac{1024}{\\text{weight}}',
    note: 'The nice-0 reference weight is 1024. Heavier weights accrue vruntime more slowly — weight 1277 accrues at $1024/1277 \\approx 0.80$ of the wall rate — so importance slows the clock; it never skips the queue.',
  },
  {
    kind: 'para',
    text: 'The runnable tasks live in a **red-black tree** — a self-balancing binary search tree — ordered by vruntime: a time-ordered index of exactly who has run least. The scheduling rule is almost embarrassingly small: the **leftmost node — the task with the smallest vruntime — runs next**. When a task’s turn ends, its vruntime has grown, so it reinserts somewhere to the right; when a task awakens, it enters near the floor. Insertions and deletions cost $O(\\log n)$ — the same practical itch that pushed section 2’s single priority list toward per-priority queues, answered here by a balanced tree rather than a ladder of queues. And beneath the tree runs a second, subtler number: **min_vruntime**, a monotonic value that tracks the system’s progress — it advances as the tree’s left edge advances, and it never retreats.',
  },
  {
    kind: 'para',
    text: 'The figure freezes one instant of that tree with our own six runnable tasks, carrying vruntimes 4, 6, 10, 15, 20, and 30 in the same millisecond units this chapter has used throughout. Find the leftmost node and you have found the schedule: the task at vruntime 4 runs next, because it has run least. The red and black node colors are not decoration — they are the tree’s own balancing discipline, which is what keeps the worst-case insert and delete at $O(\\log n)$ — and the monotone floor beneath the tree marks how far the system’s attention has already traveled.',
  },
  {
    kind: 'figure',
    caption: 'The CFS pick, frozen at one instant. Six runnable tasks sit in the red-black tree keyed by vruntime — 4, 6, 10, 15, 20, 30 in our millisecond units. The leftmost node, vruntime 4, is ringed as the pick: smallest vruntime runs next. The black and red node colors carry the tree’s balancing discipline — insertions and deletions rebalance in $O(\\log n)$. Beneath, the min_vruntime axis: a monotone floor that tracks the system’s progress and never retreats.',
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
      'Hence the scheduler never ranks tasks by importance and never guesses their bursts; it just keeps running whoever has run least — fairness as bookkeeping.',
    ],
  },
  {
    kind: 'para',
    text: 'Notice what this accounting cannot do: it cannot forget anyone. A waiting task’s vruntime is frozen while its rivals’ advance, so the waiter sinks steadily leftward until it *is* the leftmost — and the leftmost runs. Starvation, which the classic road must repel with an aging parameter, is structurally impossible here: the pick rule itself is the rescue. The price of that guarantee is exactness rather than clairvoyance — CFS does not approximate SJF; it ignores burst lengths entirely. A 20 ms hog and a 4 ms editor at equal weights receive equal shares, and responsiveness comes from the rotation’s bounded round, not from classification. Hold that trade in mind for the close.',
  },
  {
    kind: 'heading',
    text: 'Nice, Weights, and the Policy Census',
  },
  {
    kind: 'para',
    text: 'Where do the weights come from? From the Unix knob every user has met: **nice values**, running from −20 — the highest priority — to +19 — the lowest — with 0 the default. The name is a courtesy idiom: a nicer task volunteers CPU to others, a less nice one presses its advantage. Negative niceness is therefore incivility in the scheduling sense — a task at nice −1 outranks a task at nice 0. The dial is user-settable politeness; the kernel translates each step of it into a weight, and the weight — never the nice number itself — is what the accounting reads.',
  },
  {
    kind: 'para',
    text: 'The translation is the census’s arithmetic. The weight table gives nice 0 the weight **1024**, and each step of nice multiplies the weight by roughly **1.25** — every click is a 25 percent raise or cut. One step nicer than the default therefore carries weight **1277** — the table’s own value, against the extrapolated $1024 \\times 1.25 = 1280$: the factor is an approximation, the table is what the kernel actually uses. The default task and the one-step-nicer task are the pair we now price.',
  },
  {
    kind: 'derivation',
    title: 'Pricing one step of nice',
    statement: 'Two always-runnable tasks compete: one at nice −1 (weight 1277) and one at nice 0 (weight 1024). What fraction of the CPU does each receive, in the long run?',
    steps: [
      { label: 'Weights', formula: '1277 and 1024', explanation: 'The nicer task carries weight 1277 — one step of roughly ×1.25 above the default 1024.' },
      { label: 'Share of the nicer task', formula: '1277 / (1277 + 1024)', explanation: 'Each task’s share is its weight over the total weight — proportional shares, not priority ranks.' },
      { label: 'Total weight', formula: '1277 + 1024 = 2301', explanation: 'The pair’s combined weight is 2301 — the denominator of every share in the race.' },
      { label: 'The split', formula: '1277 / 2301 ≈ 0.555', explanation: 'The nicer task holds roughly 55.5 percent of the CPU; the default task holds $1024/2301 \\approx 0.445$, about 44.5 percent.' },
    ],
    result: 'One step of nice buys ≈ 55.5 percent of a two-task race, leaving ≈ 44.5 percent for the default task — an 11-point swing from a single click of the dial.',
  },
  {
    kind: 'para',
    text: 'Be precise about the mechanism, because it is the second road’s signature: the weight never promotes or preempts anything. It bends the clock. The heavier task’s vruntime accrues at $1024/1277 \\approx 0.80$ of the wall rate, so in the tree it drifts left relative to its rival, is picked more often, and accumulates more real CPU — but the lighter task’s vruntime keeps advancing too, and every advance returns it to the left edge in its turn. The shares settle, exactly and permanently, at the weights’ ratio: 55.5 to 44.5 in the one-step race. Priority in the classic sense — the right to preempt — never enters the design at all. There is only arithmetic.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The nice race priced in one window.',
    steps: [
      'Take the two-task race of the derivation: T_hi at nice −1 with weight 1277, against T_0 at nice 0 with weight 1024, both always runnable.',
      'So, price a 10 ms window: T_hi takes $10 \\times 0.555 \\approx 5.55$ ms of it and T_0 takes $10 \\times 0.445 \\approx 4.45$ ms.',
      'Check: $5.55 + 4.45 = 10$ — the window closes exactly, and nothing is lost to the bookkeeping.',
      'Hence one click of nice is a proportional dial, not a switch: no threshold, no preemption cliff — an 11-point swing of CPU share per step, in both directions.',
    ],
  },
  {
    kind: 'para',
    text: 'The weights price the fair class — but Linux’s **policy census** stacks more than one class, and the stack is the multilevel census of this lesson’s opening, reborn. The default policy is **SCHED_OTHER**, alias **SCHED_NORMAL**: the CFS class itself, every ordinary task in the vruntime tree. **SCHED_BATCH** marks throughput-oriented background work — batch jobs that want CPU, not responsiveness. **SCHED_IDLE** sits at the extreme floor: tasks that should run only when nothing else wants the CPU at all. Above the fair class stands the real-time pair. **SCHED_FIFO** gives a real-time task a static priority in the 1-to-99 band and runs it first-come: a FIFO task keeps the CPU until it yields, blocks, or is preempted by a higher real-time priority — no timeslice whatsoever. **SCHED_RR** is round-robin among same-priority real-time tasks: the classic RR of 3.2, alive and well inside the real-time band. And the band sits above the fair class in exactly the fixed-priority style the multilevel queue census priced — with the same starvation caution that census taught.',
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
    text: 'Stand back and the shape is familiar: a ladder of classes — real-time on top, the fair class beneath it, the idle floor below that — arbitrated among by fixed absolute priority, exactly as the multilevel queue census described. What changed is the inside of the biggest rung: the fair class does not run a queue at all, but a tree keyed by accounted time. The classic road and the Linux road, it turns out, are not rivals at every level of the design — Linux kept the classic answer for the *classes* question and replaced only the answer to the *fairness* question. That layered honesty is worth remembering when the close sets the two roads side by side.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'vruntime', def: 'The virtual runtime: a task’s actual runtime normalized by its weight — the common currency in which CFS compares who has run least.' },
      { term: 'red-black tree', def: 'A self-balancing binary search tree; CFS keeps the runnable tasks in one ordered by vruntime, so the leftmost node is always the least-served task.' },
      { term: 'min_vruntime', def: 'A monotonic value tracking the system’s progress; it advances with the tree’s left edge and never retreats.' },
      { term: 'nice value', def: 'The Unix politeness dial: −20 (highest priority) to +19 (lowest), default 0; each step scales the task’s weight by roughly 1.25.' },
      { term: 'weight', def: 'The kernel’s numeric importance of a task — 1024 at nice 0; CPU shares are proportional to it.' },
      { term: 'SCHED_FIFO / SCHED_RR', def: 'The real-time pair: FIFO runs first-come within static priorities 1-99 with no timeslice; RR round-robins among same-priority real-time tasks.' },
    ],
  },
]
