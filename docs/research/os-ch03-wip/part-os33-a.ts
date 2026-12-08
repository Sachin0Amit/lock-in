import type { Block } from '../../../src/data/library/types'

function os33FeedbackLadderSvg(): string {
  const queue = (y: number, name: string, algo: string): string =>
    `<rect x="90" y="${y}" width="380" height="74" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>` +
    `<text x="104" y="${y + 32}" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${name}</text>` +
    `<text x="104" y="${y + 52}" font-size="12.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${algo}</text>`
  const cellS = (y: number): string =>
    `<rect x="260" y="${y + 23}" width="40" height="28" rx="6" fill="#ffedd5" stroke="#0f766e" stroke-width="1.6"/>` +
    `<text x="280" y="${y + 42}" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">S</text>`
  const cellAnon = (y: number): string =>
    `<rect x="316" y="${y + 23}" width="40" height="28" rx="6" fill="none" stroke="#16a34a" stroke-width="1.2"/>` +
    `<circle cx="328" cy="${y + 37}" r="2" fill="#5eead4"/><circle cx="336" cy="${y + 37}" r="2" fill="#5eead4"/><circle cx="344" cy="${y + 37}" r="2" fill="#5eead4"/>`
  const cellL = (y: number): string =>
    `<rect x="372" y="${y + 23}" width="40" height="28" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>` +
    `<text x="392" y="${y + 42}" text-anchor="middle" font-size="13" font-weight="700" fill="#ea580c">L</text>`
  return `<svg viewBox="0 0 780 372" role="img" aria-label="Multilevel feedback ladder with three queues: Q0 round-robin with a 5 ms quantum, Q1 round-robin with a 10 ms quantum, Q2 FCFS. The long 20 ms job L sinks down the right-hand demotion channel as it exhausts quanta; the starved 4 ms interactive job S ages up the left-hand promotion channel, one rung per 30 ms of waiting. New jobs enter Q0, and the highest non-empty queue dispatches to the CPU." font-family="ui-sans-serif, system-ui, sans-serif">
  ${queue(42, 'Q0', 'RR · quantum 5 ms')}
  ${queue(158, 'Q1', 'RR · quantum 10 ms')}
  ${queue(274, 'Q2', 'FCFS · drains last')}
  ${cellS(42)}${cellAnon(42)}${cellL(42)}
  ${cellS(158)}${cellAnon(158)}${cellL(158)}
  ${cellS(274)}${cellAnon(274)}${cellL(274)}
  <line x1="240" y1="12" x2="240" y2="30" stroke="#65a30d" stroke-width="2"/>
  <polygon points="240,40 234,28 246,28" fill="#65a30d"/>
  <text x="252" y="22" font-size="12" fill="#65a30d">new jobs enter Q0</text>
  <line x1="280" y1="156" x2="280" y2="132" stroke="#0f766e" stroke-width="2"/>
  <polygon points="280,120 274,132 286,132" fill="#0f766e"/>
  <line x1="392" y1="120" x2="392" y2="146" stroke="#ea580c" stroke-width="2"/>
  <polygon points="392,158 386,146 398,146" fill="#ea580c"/>
  <text x="110" y="141" font-size="12" fill="#0f766e">ages 30 ms more — up to Q0</text>
  <text x="404" y="141" font-size="12" fill="#ea580c">quantum 5 expired — demote</text>
  <line x1="280" y1="272" x2="280" y2="248" stroke="#0f766e" stroke-width="2"/>
  <polygon points="280,236 274,248 286,248" fill="#0f766e"/>
  <line x1="392" y1="236" x2="392" y2="260" stroke="#ea580c" stroke-width="2"/>
  <polygon points="392,270 386,258 398,258" fill="#ea580c"/>
  <text x="110" y="257" font-size="12" fill="#0f766e">ages 30 ms — up to Q1</text>
  <text x="404" y="257" font-size="12" fill="#ea580c">quantum 10 expired — demote</text>
  <line x1="470" y1="190" x2="580" y2="190" stroke="#d97706" stroke-width="2"/>
  <polygon points="590,190 578,184 578,196" fill="#d97706"/>
  <text x="526" y="180" text-anchor="middle" font-size="12" fill="#d97706">dispatch</text>
  <rect x="592" y="156" width="174" height="70" rx="14" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
  <text x="679" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">CPU</text>
  <text x="679" y="202" text-anchor="middle" font-size="12" fill="#65a30d">the highest non-empty</text>
  <text x="679" y="218" text-anchor="middle" font-size="12" fill="#65a30d">queue dispatches</text>
</svg>`
}

function os33CfsTreeSvg(): string {
  const black = (x: number, y: number, v: string, name: string): string =>
    `<circle cx="${x}" cy="${y}" r="26" fill="#166534" stroke="#166534" stroke-width="1.5"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">${v}</text>` +
    `<text x="${x}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#65a30d">${name}</text>`
  const red = (x: number, y: number, v: string, name: string): string =>
    `<circle cx="${x}" cy="${y}" r="26" fill="#fef3c7" stroke="#dc2626" stroke-width="2"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">${v}</text>` +
    `<text x="${x}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#65a30d">${name}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#16a34a" stroke-width="1.5"/>`
  return `<svg viewBox="0 0 760 400" role="img" aria-label="Red-black tree of six runnable tasks keyed by vruntime 4, 6, 10, 15, 20 and 30 in accounted milliseconds. The leftmost task, vruntime 4, is ringed in orange as the next to run. A legend marks black nodes, red nodes and the pick. Beneath the tree, a min_vruntime axis advances monotonically to the right and never retreats." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="20" text-anchor="middle" font-size="12.5" fill="#0d9488">ordered by vruntime — in-order: 4 · 6 · 10 · 15 · 20 · 30</text>
  <circle cx="572" cy="30" r="6" fill="#166534"/>
  <text x="584" y="34" font-size="12" fill="#0d9488">black node</text>
  <circle cx="572" cy="48" r="6" fill="#fef3c7" stroke="#dc2626" stroke-width="1.8"/>
  <text x="584" y="52" font-size="12" fill="#0d9488">red node</text>
  <circle cx="572" cy="66" r="6" fill="none" stroke="#ea580c" stroke-width="2"/>
  <text x="584" y="70" font-size="12" fill="#0d9488">leftmost = the pick</text>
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
  <circle cx="140" cy="240" r="32" fill="none" stroke="#ea580c" stroke-width="2.5"/>
  <line x1="170" y1="260" x2="235" y2="293" stroke="#ea580c" stroke-width="2"/>
  <polygon points="246,298 232,292 236,306" fill="#ea580c"/>
  <rect x="250" y="300" width="310" height="36" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="405" y="323" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c">the pick — smallest vruntime runs next</text>
  <text x="60" y="354" font-size="12" fill="#d97706">min_vruntime — the monotone floor: it tracks the system’s progress and never retreats</text>
  <line x1="60" y1="368" x2="692" y2="368" stroke="#d97706" stroke-width="2"/>
  <polygon points="700,368 688,362 688,374" fill="#d97706"/>
  <circle cx="140" cy="368" r="4" fill="#ea580c"/>
  <text x="152" y="386" font-size="12" fill="#0f766e">the floor sits with the leftmost task</text>
</svg>`
}

export const blocks33a: Block[] = [
  {
    kind: 'heading',
    text: 'From One Workload to a Partitioned Ready Queue',
  },
  {
    kind: 'para',
    text: 'Section 3.2 closed with a census rather than a champion. On the one laboratory workload we have carried since the start of the chapter — jobs A, B, and C with CPU bursts of 20, 4, and 6 ms, all arriving together at $t = 0$ — the three algorithms printed three honest prices. FCFS averaged a wait of $44/3 \\approx 14.67$ ms and wore the convoy effect openly. SJF averaged $14/3 \\approx 4.67$ ms, provably optimal among non-preemptive orderings of that arrival set, and just as provably clairvoyant: it needed the burst lengths in advance, and the future does not hand them out. RR with a 5 ms quantum averaged $23/3 \\approx 7.67$ ms, answered every job within one round, and stretched the long job across the whole timeline. One workload, three prices, no winner — because a census run on a single, fully-arrived workload can only ever price a laboratory.',
  },
  {
    kind: 'para',
    text: 'A production machine is not a laboratory. Recall the burst census from 3.1: a process does not run to completion in one sitting but cycles between CPU bursts and I/O bursts, and the histogram of burst lengths is exponential — very short bursts dominate, long ones are rare. The I/O-bound program shows many very short bursts; the CPU-bound program shows a few long ones. Now put an editor session, a browser, a nightly compile, and a backup job on one machine: the first two live in the short-burst population and judge the system by response time — the delay from a request to the *first* response, not the last — while the last two live in the long-burst population and judge it by throughput. The ready queue holds both populations at once, and every dispatch across it is the ready → running edge of the state diagram we met in chapter 2, paid for with the dispatch latency that 1.2’s mode transitions made concrete.',
  },
  {
    kind: 'para',
    text: 'No single algorithm from 3.2 serves both masters, and it is worth saying exactly why. FCFS convicts every short job that queues behind a long one — that is the convoy effect, priced at a tripling of the average wait when our workload arrived in the wrong order. SJF would fix precisely that, but it must know the burst lengths in advance. RR answers everyone quickly but charges the long jobs a stretched completion. Priority scheduling favors the interactive population by construction — and starves the low-priority background unless aging (in our 3.2 rule, one priority point per 10 ms of waiting) pries the door open. Two industrial answers close this chapter, and they are the two this lesson owns: the **classic answer**, which keeps the queues but lets jobs move between them — multilevel feedback; and **Linux’s answer**, which throws the priority ladder away and rebuilds fairness on accounting — the Completely Fair Scheduler. Both are replies to the same five-criteria panel of 3.1, and the close of this lesson will score them against it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One workload was the laboratory; the mixed workload is the world',
    text: 'Every algorithm of 3.2 was priced on one small, fully-arrived workload. Real schedulers face mixed workloads — interactive and batch, short-burst and long-burst — on one machine, at the same time, in one ready queue. The two designs that close this chapter are both attempts to serve that mixed world honestly: one by learning each job’s character as it runs, the other by refusing to characterize jobs at all and simply dividing the CPU by weight.',
  },
  {
    kind: 'heading',
    text: 'The Multilevel Queue: a Census of Separate Queues',
  },
  {
    kind: 'para',
    text: 'Start from a practical itch inside priority scheduling itself. If every process sits in one ready list, the scheduler must scan that list for the highest-priority process at every decision — an $O(n)$ search whose cost grows with the population. The natural repair is to partition the ready queue: give each priority class its own queue, so *find the highest priority* collapses into *look at the head of the top non-empty queue*. But partitioning answers a deeper need as well. Interactive and batch jobs have different response-time requirements — the census of 3.1 was blunt about that — so why march both populations through one algorithm? Let the ready queue split by class, each class running the algorithm that fits it, and the **multilevel queue** is born.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Multilevel queue',
    text: 'A multilevel queue scheduler partitions the ready queue into separate queues — classically a foreground (interactive) queue and a background (batch) queue — and gives each queue its own scheduling algorithm: RR in the foreground, FCFS in the background. Scheduling then happens at two levels at once: the algorithm *within* each queue, and an explicit rule for scheduling *among* the queues.',
  },
  {
    kind: 'para',
    text: 'The foreground queue holds the interactive population — editors, terminals, browsers — whose bursts are short and whose users feel every delay. RR serves it well: a small quantum keeps the first response to any one job inside a single round of the queue, which is exactly what an interactive user perceives as snappiness. The background queue holds batch work — compiles, renders, backups — that rarely blocks for a human and is better served by FCFS: no quantum timers, no preemption bookkeeping, just take the head and run it. The design may also grant the foreground externally defined priority: whatever the internal algorithms decide, the foreground class outranks the background class. And nothing binds the design to two queues — a system can carve real-time, system, interactive, and batch classes, each a rung on the same ladder, each drained only when every higher rung is empty.',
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
    text: 'Partitioning creates one queue per class, but the machine still has exactly one CPU — so a new question appears, and it is the question this section actually owns: **scheduling among the queues**. The first classic answer is *fixed absolute priority*: a higher queue always preempts a lower one. Under that rule the background dispatches only when the foreground queue is empty; the moment an interactive job arrives while a batch job is running, the batch job loses the CPU. Fixed priority is simple to reason about and gives the interactive population everything it wants — and it re-creates 3.2’s starvation honesty with perfect fidelity: a foreground stream that never empties starves the background absolutely, not by misconfiguration but by the rule itself.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The starvation risk of fixed absolute priority',
    text: 'With absolute priority among the queues, a lower queue runs only when every higher queue is empty. An unbroken stream of interactive arrivals — exactly the population the burst census says dominates — can keep the foreground non-empty indefinitely. The background starves. The classic repairs are the second among-queues rule, time slicing, and the aging machinery of the feedback design in the next section.',
  },
  {
    kind: 'para',
    text: 'The second classic answer is **time slicing among the queues**. Each queue receives a fixed portion of the CPU’s time and schedules its own processes inside that portion: the classic division gives the foreground 80 percent of the CPU for RR among its processes and the background the remaining 20 percent for FCFS among its own. The number is a reservation, not a suggestion — the background’s 20 percent is guaranteed no matter how busy the foreground becomes, so the starvation sentence of fixed priority is commuted. Notice the echo from 3.2: the quantum rule of thumb asked that 80 percent of CPU bursts be shorter than the quantum. Two different 80s, one discipline — capacity must be reserved deliberately, or the urgent population will eat all of it.',
  },
  {
    kind: 'para',
    text: 'The multilevel queue census closes with its own honesty. Assignment is permanent: a process enters one queue and stays there for its entire runtime, because the classes are defined by what a process *is* — foreground or background by nature — not by how it behaves. Permanence buys low scheduling overhead: no migration machinery, no reclassification to maintain, one queue head to consult. It also buys inflexibility: a background job that turns interactive waits in the batch line anyway, and a foreground job that turns compute-heavy keeps its privileged seat for its whole life. The queue a process deserves may change as it runs; the queue it occupies cannot. That inflexibility is precisely the crack the next design widens into a feature.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'multilevel queue', def: 'The ready queue partitioned into separate queues — classically foreground (interactive) and background (batch) — each running its own scheduling algorithm, RR over FCFS in the classic pairing.' },
      { term: 'scheduling among the queues', def: 'The second-level rule that decides which queue’s choice gets the CPU when several queues are non-empty: fixed absolute priority, or time slicing between the queues.' },
      { term: 'time slicing (between queues)', def: 'Reserving a fixed portion of CPU time for each queue — classically 80 percent foreground, 20 percent background — so that no class can starve another.' },
      { term: 'fixed absolute priority (among queues)', def: 'The higher queue always preempts the lower; simple and responsive for the top class, a starvation sentence for the bottom class under a busy top.' },
    ],
  },
  {
    kind: 'heading',
    text: 'The Feedback Flagship: Jobs That Sink and Climb',
  },
  {
    kind: 'para',
    text: 'The **multilevel feedback queue** keeps the ladder and abolishes the permanence: processes move between queues. The design idea is to stop asking processes what they are and start watching what they do — to separate them by the characteristics of their CPU bursts, observed on the job. Two motions do the separating, and they are the two motions this whole section orbits. A process that waits too long in a low queue is **promoted** — moved up a rung; this aging bounds starvation from below. And a process that uses too much CPU — that surrenders the CPU only when the quantum pries it loose — is **demoted** — moved down a rung; this leaves the high queues to the I/O-bound and interactive population, whose bursts are short by the census’s own histogram.',
  },
  {
    kind: 'para',
    text: 'Concretely, we adopt the classic three-queue shape and price it with our own numbers — the same numbers 3.2 made familiar. Queue 0 runs RR with a 5 ms quantum: the quantum of our RR flagship, small enough to answer quickly. Queue 1 runs RR with a 10 ms quantum — twice the probe, one more chance to finish. Queue 2 runs FCFS and drains only when queues 0 and 1 are both empty. Every new job enters at queue 0, optimistic and unclassified. A job that exhausts a quantum with work remaining demotes one rung, to the tail of the next queue down. A job that waits in a low queue ages upward on our rule: 30 ms of waiting buys one rung — three ticks of 3.2’s one-point-per-10-ms aging rule. And here is the honesty the census demands: that age is a parameter we chose, not a law of nature. A smaller age rescues starved jobs sooner, at the price of more promotion traffic; a larger age does the reverse. The design space — queue count, per-queue algorithms, quanta, promotion age, entry queue — is the real subject, and we return to it below.',
  },
  {
    kind: 'figure',
    caption: 'The feedback ladder of this lesson. Q0 runs RR with a 5 ms quantum, Q1 RR with a 10 ms quantum, Q2 FCFS. The long job L — a 20 ms burst — sinks down the right-hand channel as it exhausts quantum after quantum; the starved interactive job S — a 4 ms burst — ages up the left-hand channel, one rung per 30 ms of waiting. New jobs enter Q0, and the highest non-empty queue dispatches to the CPU.',
    svg: os33FeedbackLadderSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. One job down the ladder, one job up.',
    steps: [
      'Take job A — the 20 ms CPU-bound burst of our running workload — entering an otherwise empty Q0 at $t = 0$.',
      'So, Q0’s RR serves it from 0 to 5; the quantum expires with 15 ms of burst remaining, and A demotes to the tail of Q1.',
      'Now, with Q0 empty, Q1 serves A from 5 to 15; the 10 ms quantum expires with 5 ms remaining, and A demotes again, into Q2.',
      'Check: both upper queues are empty, so Q2’s FCFS finally runs A from 15 to 20 — done at $t = 20$, having touched every rung of the ladder.',
      'Hence the scheduler never asked A how long it would run: it watched A burn two quanta and read the behavior as a long burst — SJF’s information, collected by observation instead of clairvoyance.',
      'Take the other motion: job S — an interactive 4 ms burst — sits in Q2, sunk there by an unusually heavy earlier stretch, while an unbroken stream of short arrivals keeps Q0 busy.',
      'So, S waits; at 30 ms of waiting, the aging rule fires and S is promoted to Q1 — which still cannot dispatch, because Q0 never empties.',
      'Now, at 60 ms of total waiting — 30 ms more — the rule fires again, and S reaches Q0, where the RR round hands it the CPU within one round and its 4 ms burst is gone.',
      'Check: with our age parameter, no job waits below the top rung longer than 60 ms — two rungs at 30 ms each — before it begins climbing.',
      'Hence aging converts unbounded starvation into a bounded, tunable delay: the ladder’s answer to the starvation warning earlier in this lesson.',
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
    text: 'Watch what the ladder just did, because it is the deepest idea in classical scheduling. Job A never announced *20 ms*; the scheduler inferred *long* from two expired quanta. Job S never announced *interactive*; the scheduler inferred *short* from its tiny bursts and rescued it when the stream buried it. Short jobs finish inside the first quantum or two, high on the ladder where they landed; long jobs sink to the FCFS floor and run on whatever cycles the upper queues leave behind. That is SJF’s shape — waiting time concentrated on the long jobs, where it hurts least — achieved without a single guess about the future. The first quantum is the question; the demotion is the answer.',
  },
  {
    kind: 'para',
    text: 'But the flagship has a census of its own to answer, and the census is the point the classic literature itself insists on: a multilevel feedback queue scheduler is *defined* by its parameters — the number of queues, the scheduling algorithm inside each, the method that decides when to upgrade a process, the method that decides when to demote it, and the method that decides which queue a new arrival enters. That is five design decisions before the machine schedules its first burst, and every one of them is a tuning knob. The same generality that lets the design match almost any workload lets it mis-match every workload: it is the most general CPU scheduler in the classical catalogue, and the hardest to configure honestly, because nothing inside the design tells you the right settings — only the workload does, and the workload changes. The next section prices that fragility; the section after it walks the road Linux took instead.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE / UGC NET lens',
    text: 'For the GATE CSE S8 and UGC NET U5 lines, the multilevel queue structure is a repeat mark. Expect the foreground-RR over background-FCFS pairing, and the two among-queues rules: fixed absolute priority — with its starvation — and time slicing — with its guaranteed portions, classically 80 percent foreground to 20 percent background. A favorite conceptual asks which queue a new process enters in a feedback design: the top one, always, before any behavior is known.',
  },
]
