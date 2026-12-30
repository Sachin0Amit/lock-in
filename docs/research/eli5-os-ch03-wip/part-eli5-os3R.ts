import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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
