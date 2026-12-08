import type { Block } from '../../../src/data/library/types'

function os3RSelfTestGanttSvg(): string {
  const px = (t: number): number => 70 + 38 * t
  const p: string[] = []
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  p.push(`<svg viewBox="0 0 940 396" role="img" aria-label="Two stacked Gantt strips pricing the workload D 12, E 2, F 6 milliseconds in the order D E F. FCFS: D runs 0 to 12, E 12 to 14, F 14 to 20, with waits 0, 12 and 14. RR-4: D 0 to 4, E 4 to 6, F 6 to 10, D 10 to 14, F 14 to 16, D 16 to 20, with waits 8, 4 and 10.">`)
  p.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  p.push(`<text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">The self-test's workload, priced twice</text>`)
  p.push(`<text x="470" y="46" text-anchor="middle" font-size="12" fill="#0d9488">D 12 ms, E 2 ms, F 6 ms — available at 0, in the order D, E, F — the same twenty milliseconds, shared two ways</text>`)
  // faint gridlines
  for (let t = 0; t <= 20; t += 2) {
    p.push(`<line x1="${px(t)}" y1="88" x2="${px(t)}" y2="278" stroke="#5eead4" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 5"/>`)
  }
  const bar = (from: number, to: number, y: number, color: string, label: string) => {
    p.push(`<rect x="${px(from)}" y="${y}" width="${38 * (to - from)}" height="44" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="1.5"/>`)
    p.push(`<text x="${(px(from) + px(to)) / 2}" y="${y + 26}" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>${label}</text>`)
  }
  // lane 1 — FCFS
  p.push(`<text x="70" y="78" font-size="12" fill="#166534"><tspan font-weight="700">FCFS</tspan> — waits 0, 12, 14 — average 26/3 ≈ 8.67 ms</text>`)
  bar(0, 12, 88, "#16a34a", "D · 12 ms")
  bar(12, 14, 88, "#ea580c", "E · 2 ms")
  bar(14, 20, 88, "#0d9488", "F · 6 ms")
  // lane 2 — RR-4
  p.push(`<text x="70" y="224" font-size="12" fill="#166534"><tspan font-weight="700">RR-4</tspan> — waits 8, 4, 10 — average 22/3 ≈ 7.33 ms</text>`)
  bar(0, 4, 234, "#16a34a", "D · 4 ms")
  bar(4, 6, 234, "#ea580c", "E · 2 ms")
  bar(6, 10, 234, "#0d9488", "F · 4 ms")
  bar(10, 14, 234, "#16a34a", "D · 4 ms")
  bar(14, 16, 234, "#0d9488", "F · 2 ms")
  bar(16, 20, 234, "#16a34a", "D · 4 ms")
  // time axes
  for (let t = 0; t <= 20; t += 2) {
    p.push(`<line x1="${px(t)}" y1="132" x2="${px(t)}" y2="140" stroke="#d97706" stroke-width="1.5"/>`)
    p.push(`<text x="${px(t)}" y="156" text-anchor="middle" font-size="12" fill="#d97706">${t}</text>`)
    p.push(`<line x1="${px(t)}" y1="278" x2="${px(t)}" y2="286" stroke="#d97706" stroke-width="1.5"/>`)
    p.push(`<text x="${px(t)}" y="302" text-anchor="middle" font-size="12" fill="#d97706">${t}</text>`)
  }
  // mid annotation
  p.push(`<text x="470" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c">E's first answer: 12 under FCFS → 4 under RR-4</text>`)
  // bottom notes
  p.push(`<text x="470" y="340" text-anchor="middle" font-size="12" fill="#0f766e">turnarounds — FCFS: 12, 14, 20 (average 46/3 ≈ 15.33 ms) · RR-4: 20, 6, 16 (average 42/3 = 14 ms)</text>`)
  p.push(`<text x="470" y="364" text-anchor="middle" font-size="12" fill="#0d9488">same makespan, 20 ms — but D's completion stretches 12 → 20 while E's falls 14 → 6</text>`)
  p.push(`</g>`)
  p.push(`</svg>`)
  return p.join("")
}

export const blocks3Rb: Block[] = [
  { kind: "heading", text: "The Three Bloodlines" },
  { kind: "para", text: "A census lists; a review must structure. Sort everything this unit shipped by the question it answers, and three bloodlines emerge — three lines that run through all three seats at once, so that every algorithm is a standing answer to all three questions together. Name the lines and the unit stops being a pile of facts and becomes one machine. The measurement line asks what we count, and in whose favour. The fairness line asks whom a policy might starve, and what cures the starvation. The preemption line asks when the CPU may be taken back, and what the taking costs. This section walks each line, prices a fresh workload as the measurement line's drill, and then sends one whole system through all three lines at once." },
  { kind: "para", text: "The measurement line is the criteria panel armed with arithmetic. Utilization and throughput are the machine owner's gauges; turnaround, waiting, and response are the users' clocks. The unit's method never changed from first walk to last: lay the Gantt strip out, read each process's waiting gaps off the strip, sum, divide. The census's three prices came from that walk, and the self-test at this lesson's end will demand it twice more on a workload you have not yet priced — once under first come, first served, and once under a round robin with a 4 ms quantum. The walk, not any particular answer, is the transferable skill, which is why the review now writes the engine down once, formally, before using it." },
  { kind: "equation", latex: "T_{\\text{turnaround}} = T_{\\text{executing}} + T_{\\text{I/O}} + T_{\\text{waiting}}", note: "The measurement line's one identity. The first two terms belong to the program and its devices — the lever honesty says the scheduler moves only the third — which is why the census quotes waiting times and predicts turnarounds from them: a policy improves a turnaround exactly as far as it improves the waiting inside it." },
  { kind: "para", text: "Here is the engine, in the unit's own shape. It is worth reading the two real decisions inside it: the queue discipline — arrivals join the tail, and a preempted job re-queues behind them — and the slice rule — a job never runs past its own last millisecond. Everything else is bookkeeping that the strip then makes visible." },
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
    note: "Walk it with quantum 4 on D 12, E 2, F 6 and both strips in the figure below fall out; the same engine priced every round-robin answer this unit shipped in lesson 3.2.",
  },
  { kind: "para", text: "Now the fresh workload. The self-test's second rung will price it under exam pressure at this lesson's end; we price it here slowly, with every gap shown, so that the self-test is a recall rather than a rescue. D needs 12 ms, E needs 2 ms, F needs 6 ms; all three are available at time 0, and the service order is D, E, F — the flagship's shape again, one long job standing in front of two short ones, wearing new numbers." },
  {
    kind: "example",
    title: "Illustration 1. Price the self-test's new workload on two roads",
    steps: [
      "Take the workload: D = 12 ms, E = 2 ms, F = 6 ms, all available at time 0 in the order D, E, F — the convoy shape with fresh numbers.",
      "So, walk FCFS straight down the arrival order: D runs 0-12, E runs 12-14, F runs 14-20. The waits are 0, 12, and 14 ms — a total of 26, an average of $26/3 \\approx 8.67$ ms — and the turnarounds are 12, 14, and 20 ms, an average of $46/3 \\approx 15.33$ ms.",
      "Now, walk RR-4 with the queue D, E, F: D takes its 4 ms quantum from 0 to 4 with 8 ms left; E, next in line, needs only 2 ms and finishes at 6; F runs 6-10 with 2 ms left; D returns 10-14 with 4 ms left; F finishes 14-16; D closes 16-20.",
      "Check the RR-4 waits off the strip: D waits 4-10 and 14-16, which is $6 + 2 = 8$ ms; E waits 0-4, which is 4 ms; F waits 0-6 and 10-14, which is $6 + 4 = 10$ ms — a total of 22, an average of $22/3 \\approx 7.33$ ms.",
      "Hence the turnarounds under RR-4: 20, 6, and 16 ms, an average of $42/3 = 14$ ms — and E's first response arrives at 4 ms instead of FCFS's 12.",
    ],
    answer: "FCFS prices the workload at $26/3 \\approx 8.67$ ms of average wait; RR-4 at $22/3 \\approx 7.33$ ms. The short jobs stop queueing behind D's whole 12 ms — E answers at 4 instead of 12 — and the bill lands on D, whose completion stretches from 12 to 20 ms. The makespan never moves: twenty milliseconds of work is twenty milliseconds of work.",
  },
  { kind: "figure", caption: "The self-test's workload priced twice, stacked: FCFS above (D 0-12, E 12-14, F 14-20 — waits 0, 12, 14 ms) and RR-4 below (D 0-4, E 4-6, F 6-10, D 10-14, F 14-16, D 16-20 — waits 8, 4, 10 ms). The same twenty milliseconds of work, shared two very different ways.", svg: os3RSelfTestGanttSvg() },
  { kind: "para", text: "Read the pair as the unit's whole argument in one picture. The makespan never moves — twenty milliseconds of work is twenty milliseconds of work under any policy — but the distribution of the waiting moves a great deal: E completes at 6 instead of 14, F at 16 instead of 20, and D, the long job, is stretched from 12 to 20. Round robin did not make the work cheaper; it re-issued the waiting from the short jobs to the long one, and the average wait fell from $26/3 \\approx 8.67$ to $22/3 \\approx 7.33$ ms along the way. That redistribution is the fairness question wearing the measurement line's clothes, and it is why the census refuses to crown a champion: the five judges disagree, and the disagreement is the subject." },
  { kind: "para", text: "The fairness line runs from the convoy to the red-black tree. Its first station is the convoy effect — short processes held hostage by one big process, a disease of ORDER, since reordering the same jobs cut the bill to one third with no mechanism changed. Its second station is starvation — a low-priority process held hostage indefinitely by a stream of higher arrivals, a disease of PRIORITY. And the unit shipped two cures, one per road. Aging cures starvation inside the priority and feedback worlds by raising the effective priority of the patient — one point per 10 ms waited under the unit's rule — until the queue must let it in. Linux's accounting cures it without any rule about waiting at all: if every task's vruntime is tracked and the leftmost node of the tree runs next, then the task the CPU has neglected carries the smallest vruntime, and the tree hands it the CPU — fairness by arithmetic instead of fairness by rule." },
  { kind: "callout", tone: "warn", title: "Starvation is a liveness failure, not a slowdown", text: "The panel's five judges all measure HOW MUCH or HOW SOON — not one of them can see a process that never runs at all. Utilization can sit near 90 percent, throughput can be excellent, and the average wait can look respectable while one low-priority job waits forever, because an average cannot feel an infinite term it never gets to measure. That is why the fairness line is a separate bloodline: it guards a property — everyone eventually runs — that no judge on the panel prices. Both roads of 3.3 exist because of this line." },
  { kind: "para", text: "The preemption line decides when the CPU may be taken back, and it has three altitudes. Its floor is non-preemption: decisions only when a process blocks or exits, a burst runs to its end — the world in which B waits 17 ms behind A's 20 because nothing may interrupt, and the world FCFS and plain SJF live in. Its middle altitude is the interrupt switch: the preemptive scheduler's right to move a running process to ready the moment something shorter remains — the SRTF cut from 8.5 to 2 ms of average wait was exactly this right, exercised once — and the waiting-to-ready completion switch belongs to the same altitude. Its ceiling is the quantum: preemption by clock, on a schedule, purchasable at the price of switch overhead — every slice boundary is a dispatch, and every dispatch pays chapter 1's mode-transition machinery as dispatch latency. The line casts a shadow forward, too: a CPU that can be taken back mid-burst is a CPU on which two processes interleave, which is why chapter 4's races are this unit's direct descendant." },
  { kind: "callout", tone: "definition", title: "A scheduling policy, defined three ways", text: "Every policy in this unit is a standing answer to three questions at once. What do we measure — which judges do we optimize, and which do we quietly sacrifice? Whom might we starve — and what mechanism makes starvation impossible? When may we switch — at blocks and exits only, or on interrupts and clocks too? FCFS answers: simple, starves no one by priority, switches only at blocks. SJF: optimal on the wait, starves no one, still switches only at blocks. RR: responsive, starves no one, switches on the clock. The ladder: tunable, starves no one by aging, switches on clocks and interrupts. CFS: exact by accounting, starves no one by arithmetic, switches whenever the tree's leftmost changes." },
  { kind: "para", text: "The three lines are not three topics; they are three questions asked of one machine, and the payoff of naming them is that the questions start answering each other. Illustration 2 walks a familiar system through all three." },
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
  { kind: "para", text: "Section 1 drew the trades ledger as a figure; this section walks it in prose, because a trade you can re-derive is a trade you can defend in an exam answer. Five roads, five purchases, five bills — and every receipt is a number the unit has already priced, which is the quiet luxury of a review: the receipts are all in hand." },
  { kind: "para", text: "FCFS buys simplicity and bills the convoy. The receipt: the same three jobs, reordered, cut the average wait from $44/3 \\approx 14.67$ ms to $14/3 \\approx 4.67$ ms — a factor of three, from order alone, with no mechanism changed. That receipt cuts both ways: it measures the size of FCFS's disease, and it proves the disease is luck rather than law. SJF buys optimality — provably the least average wait when all processes arrive together — and bills clairvoyance: the burst lengths the future does not hand out. Because optimality is the unit's one theorem, it is worth owning outright, proof and all; the derivation below is four steps, with the census's own two prices as its check." },
  {
    kind: "derivation",
    title: "The exchange argument — why shortest first is optimal",
    statement: "Fix any set of processes that all arrive together, with burst lengths $b_1, b_2, \\ldots, b_n$. Among all n! service orders, shortest-job-first minimizes the total — and therefore the average — waiting time.",
    steps: [
      { label: "Count each burst's followers", formula: "W = \\sum_{j=1}^{n} b_j \\cdot (n - j)", explanation: "Run the n processes in some order, with $b_j$ the burst at position j. Every later process waits through that whole burst, so position j's burst is waited through by exactly $n - j$ processes: the total waiting time W is each burst weighted by its follower count." },
      { label: "Find an inversion", formula: "\\Delta W = (c - b) < 0", explanation: "Suppose a longer burst $b$ sits immediately before a shorter one $c$ — an inversion. Swap only these two: the swap's effect on W is $(c - b)$, strictly negative, because the shorter burst takes the position with the larger follower count and the longer burst takes the one with the smaller." },
      { label: "Bubble to the sorted order", explanation: "Any order that is not shortest-first contains at least one inversion; each swap strictly decreases W; and a strictly decreasing walk over finitely many orders cannot cycle, so the bubbling must terminate at the order with no inversions left — shortest first." },
      { label: "Check against the census", explanation: "Order A, B, C on the flagship: $W = 20 \\cdot 2 + 4 \\cdot 1 + 6 \\cdot 0 = 44$, an average of $44/3 \\approx 14.67$ ms. Order B, C, A: $W = 4 \\cdot 2 + 6 \\cdot 1 + 20 \\cdot 0 = 14$, an average of $14/3 \\approx 4.67$ ms — exactly the census's FCFS and SJF prices, produced by the same formula." },
    ],
    result: "Shortest-first is the minimum of $W$, so SJF is provably optimal for average waiting time whenever all processes arrive together — the optimality the census priced at $14/3 \\approx 4.67$ ms, and the one the ledger bills to clairvoyance.",
  },
  { kind: "callout", tone: "theorem", title: "SJF's optimality, and its honest caveat", text: "When all processes arrive together, shortest-job-first minimizes the average waiting time — the exchange argument is the entire proof. The caveat is equally honest: the rule needs every burst length in advance, and no real system has them. Estimators can approximate the lengths from the past, and SRTF — the preemptive reading — patches the rule mid-flight, as the 8.5-to-2 ms cut witnessed. But the optimality itself is bought with information this world does not sell, which is why the ledger names the cost clairvoyance." },
  { kind: "para", text: "Round robin buys responsiveness and bills two things. The first bill is overhead: every slice boundary is a dispatch, every dispatch pays dispatch latency, and a quantum set too small makes that overhead dominate — the quantum trade's small end, with the 80 percent rule as its honest guardrail. The second bill is the stretch: the long job's completion is pushed back so the short jobs can surface. On the flagship, RR-5's average turnaround of $59/3 \\approx 19.67$ ms beats FCFS's $74/3 \\approx 24.67$ ms because the convoy had made FCFS's bill monstrous; on the D-E-F workload the average turnaround barely moves — $46/3 \\approx 15.33$ down to $42/3 = 14$ ms — while D alone is stretched from 12 to 20 ms. Responsiveness is a redistribution, not a discount, and the ledger says so twice." },
  { kind: "para", text: "The multilevel feedback ladder buys tunability and bills fragility. Everything about it is a parameter — the queue count, each queue's algorithm, the promotion ages, the demotion rule — and the unit's aging rule of one point per 10 ms is one point in that space, not a law of nature. Tunable means powerful: the departmental server of Illustration 2 can be fitted exactly — foreground quantum small, background queue patient, promotion age set to the batch's tolerance. Tunable also means fragile: set the promotion age too high and the batch starves anyway; set the demotion rule too eager and the interactive queue fills with hogs; and every dial is one more thing an operator can mis-set in the middle of the night. The ladder is a machine with dials, and dials are its gift and its liability in the same breath." },
  { kind: "para", text: "CFS buys exactness and bills accounting. Fairness stops being a matter of tuned ages and becomes arithmetic: track each task's vruntime — actual runtime normalized by weight — keep the runnable set in a red-black tree, and run the leftmost node, always. Starvation becomes impossible by construction, because the neglected task's vruntime falls behind until the task IS the leftmost; priority becomes a weight, and the nice race's split — 55.5 to 44.5 percent, from 1277 against 1024 — is not a dial anyone turned but a division anyone can re-derive. The bill: every tick must be normalized and logged, every enqueue and dequeue walks the tree at O(log n), and the whole apparatus leans on min_vruntime advancing monotonically. Exactness is purchased with bookkeeping. Linux judged the purchase worth it from 2.6.23's October 2007 until EEVDF took the seat in kernel 6.6 — a long run — and the census's verdict stands behind both roads: no starvation, interactive responsiveness, honest throughput, with the choice between them a bill rather than a belief." },
  { kind: "formula", name: "The two-task nice race", latex: "\\frac{1277}{1277 + 1024} \\approx 0.555", note: "The CPU share held by the nice-0 task when its competitor sits one step nicer: weight 1024 against 1277, each nice step multiplying the weight by roughly 1.25 — roughly a 55.5-to-44.5 percent split, re-derivable by anyone holding the two weights." },
  { kind: "para", text: "Five trades, one pattern: every road buys something the panel measures and bills something else the panel also measures. That is the deepest sentence in the unit — there is no free lunch precisely because the judges disagree — and it is why the rest of this lesson is a ladder of self-tests rather than a verdict: the verdict was always going to depend on the system, and the system, on the exam and in the machine room, is handed to you cold." },
]
