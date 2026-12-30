import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

