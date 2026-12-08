import type { Block } from '../../../src/data/library/types'

function os3RUnitMapSvg(): string {
  const p: string[] = []
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  p.push(`<svg viewBox="0 0 960 600" role="img" aria-label="The unit map: chapter 2's ready queue feeds the criteria panel of seat 3.1, the panel prices the algorithm census of seat 3.2, the mixed-workload problem drives the two roads of seat 3.3, and the bought preemption opens chapter 4's race problem. Each arrow label names the bridge it carries.">`)
  p.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  p.push(`<text x="480" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">The unit map — three seats, six bridges</text>`)
  p.push(`<text x="480" y="50" text-anchor="middle" font-size="12" fill="#0d9488">one honest chain: from chapter 2's ready queue to chapter 4's race problem</text>`)
  // chapter 2 node
  p.push(`<rect x="24" y="250" width="150" height="88" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<text x="99" y="276" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">CH. 2</text>`)
  p.push(`<text x="99" y="294" text-anchor="middle" font-size="12" fill="#166534">the ready queue</text>`)
  p.push(`<text x="99" y="312" text-anchor="middle" font-size="12" fill="#d97706">the dispatch edge</text>`)
  p.push(`<text x="100" y="364" text-anchor="middle" font-size="12" fill="#0d9488">1.2's mode transitions</text>`)
  p.push(`<text x="100" y="382" text-anchor="middle" font-size="12" fill="#0d9488">pay the dispatch latency</text>`)
  // island 3.1
  p.push(`<rect x="250" y="70" width="250" height="200" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<text x="375" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">SEAT 3.1</text>`)
  p.push(`<text x="375" y="113" text-anchor="middle" font-size="12" fill="#0f766e">the criteria panel</text>`)
  p.push(`<line x1="262" y1="123" x2="488" y2="123" stroke="#fcd34d" stroke-width="1"/>`)
  const rows31: { body: string, tail: string }[] = [
    { body: "utilization · ", tail: "MAX" },
    { body: "throughput · ", tail: "MAX" },
    { body: "turnaround · ", tail: "MIN" },
    { body: "waiting · ", tail: "MIN" },
    { body: "response · ", tail: "MIN" },
  ]
  rows31.forEach((r, i) => {
    p.push(`<text x="375" y="${145 + i * 24}" text-anchor="middle" font-size="12" fill="#166534">${r.body}<tspan fill="#ea580c" font-weight="700">${r.tail}</tspan></text>`)
  })
  p.push(`<text x="375" y="259" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c">the lever: waiting time only</text>`)
  // island 3.2
  p.push(`<rect x="580" y="70" width="250" height="200" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<text x="705" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">SEAT 3.2</text>`)
  p.push(`<text x="705" y="113" text-anchor="middle" font-size="12" fill="#0f766e">the algorithm census · avg wait</text>`)
  p.push(`<line x1="592" y1="123" x2="818" y2="123" stroke="#fcd34d" stroke-width="1"/>`)
  const rows32: { name: string, value: string }[] = [
    { name: "FCFS — ", value: "14.67" },
    { name: "SJF — ", value: "4.67" },
    { name: "RR-5 — ", value: "9.67" },
  ]
  rows32.forEach((r, i) => {
    p.push(`<text x="705" y="${145 + i * 24}" text-anchor="middle" font-size="12" fill="#166534">${r.name}<tspan fill="#ea580c" font-weight="700">${r.value}</tspan> ms</text>`)
  })
  p.push(`<text x="705" y="217" text-anchor="middle" font-size="12" fill="#0f766e">the convoy · the SRTF cut</text>`)
  p.push(`<text x="705" y="236" text-anchor="middle" font-size="12" fill="#0f766e">aging: +1 per 10 ms</text>`)
  p.push(`<text x="705" y="255" text-anchor="middle" font-size="12" fill="#0f766e">the quantum trade: 80 percent</text>`)
  // island 3.3
  p.push(`<rect x="380" y="400" width="270" height="170" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<text x="515" y="426" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">SEAT 3.3</text>`)
  p.push(`<text x="515" y="443" text-anchor="middle" font-size="12" fill="#0f766e">the two roads</text>`)
  p.push(`<line x1="392" y1="453" x2="638" y2="453" stroke="#fcd34d" stroke-width="1"/>`)
  p.push(`<text x="515" y="475" text-anchor="middle" font-size="12" fill="#166534">the feedback ladder — aging</text>`)
  p.push(`<text x="515" y="495" text-anchor="middle" font-size="12" fill="#166534">CFS — vruntime, the leftmost pick</text>`)
  p.push(`<text x="515" y="525" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c">two cures for starvation</text>`)
  // chapter 4 node
  p.push(`<rect x="790" y="402" width="150" height="96" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<text x="865" y="428" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">CH. 4</text>`)
  p.push(`<text x="865" y="448" text-anchor="middle" font-size="12" fill="#166534">the race problem</text>`)
  p.push(`<text x="865" y="466" text-anchor="middle" font-size="12" fill="#166534">the buffer, guarded</text>`)
  // edge 1: ch2 -> 3.1
  p.push(`<line x1="174" y1="285" x2="242" y2="186" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="248,177 245.8,187.6 238.9,182.8" fill="#ea580c"/>`)
  p.push(`<text x="192" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>the dispatch edge</text>`)
  // edge 2: 3.1 -> 3.2
  p.push(`<line x1="500" y1="170" x2="568" y2="170" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="578,170 568,165.8 568,174.2" fill="#ea580c"/>`)
  p.push(`<text x="539" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>pricing</text>`)
  p.push(`<text x="539" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>the panel</text>`)
  // edge 3: 3.2 -> 3.3
  p.push(`<line x1="700" y1="270" x2="605" y2="383" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="598,391 601.3,380.7 607.7,386.1" fill="#ea580c"/>`)
  p.push(`<text x="565" y="322" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>the mixed-workload</text>`)
  p.push(`<text x="565" y="342" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706" ${halo}>problem</text>`)
  // edge 4: 3.3 -> ch4
  p.push(`<line x1="650" y1="478" x2="776" y2="469" stroke="#d97706" stroke-width="1.5"/>`)
  p.push(`<polygon points="786,468 776.3,472.9 775.7,464.5" fill="#ea580c"/>`)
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
      costs: ["the convoy: the short jobs wait", "for the big one to leave the CPU", "(<tspan fill=\"#ea580c\">14.67</tspan> → <tspan fill=\"#ea580c\">4.67</tspan> ms reordered)"],
    },
    {
      name: "SJF", sub: "shortest job first",
      buys: ["provably the least average wait", "when all arrive together", "(<tspan fill=\"#ea580c\">4.67</tspan> ms on the flagship)"],
      costs: ["clairvoyance: it must know every", "burst length in advance — and the", "future does not hand those out"],
    },
    {
      name: "RR", sub: "round robin, quantum q",
      buys: ["a first response for every task,", "early, on a clock", "(RR-5: <tspan fill=\"#ea580c\">9.67</tspan> ms average wait)"],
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
  p.push(`<text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">The trades ledger — five roads, five purchases, five bills</text>`)
  p.push(`<text x="470" y="46" text-anchor="middle" font-size="12" fill="#0d9488">what each scheduling road buys on the left, and the bill it runs up on the right</text>`)
  p.push(`<rect x="55" y="56" width="830" height="34" fill="#fef3c7"/>`)
  rows.forEach((_, i) => {
    const y0 = 90 + i * 64
    if (i % 2 === 0) {
      p.push(`<rect x="55" y="${y0}" width="830" height="64" fill="#fef3c7"/>`)
    } else {
      p.push(`<rect x="55" y="${y0}" width="830" height="64" fill="#ffedd5"/>`)
    }
  })
  for (let i = 1; i < 5; i++) {
    p.push(`<line x1="55" y1="${90 + i * 64}" x2="885" y2="${90 + i * 64}" stroke="#fcd34d" stroke-width="1"/>`)
  }
  p.push(`<line x1="215" y1="56" x2="215" y2="410" stroke="#fcd34d" stroke-width="1"/>`)
  p.push(`<line x1="545" y1="56" x2="545" y2="410" stroke="#fcd34d" stroke-width="1"/>`)
  p.push(`<line x1="55" y1="90" x2="885" y2="90" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<rect x="55" y="56" width="830" height="354" fill="none" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<text x="135" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">THE ROAD</text>`)
  p.push(`<text x="380" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#16a34a">WHAT IT BUYS</text>`)
  p.push(`<text x="715" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">WHAT IT COSTS</text>`)
  rows.forEach((r, i) => {
    const y0 = 90 + i * 64
    p.push(`<text x="135" y="${y0 + 26}" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">${r.name}</text>`)
    p.push(`<text x="135" y="${y0 + 46}" text-anchor="middle" font-size="12" fill="#0f766e">${r.sub}</text>`)
    r.buys.forEach((b, k) => {
      p.push(`<text x="227" y="${y0 + 22 + k * 16}" font-size="12" fill="#0f766e">${b}</text>`)
    })
    r.costs.forEach((c, k) => {
      p.push(`<text x="557" y="${y0 + 22 + k * 16}" font-size="12" fill="#dc2626">${c}</text>`)
    })
  })
  p.push(`<text x="470" y="442" text-anchor="middle" font-size="12" fill="#0d9488">no road wins on all five judges — the panel, not the podium, decides</text>`)
  p.push(`</g>`)
  p.push(`</svg>`)
  return p.join("")
}

export const blocks3Ra: Block[] = [
  { kind: "heading", text: "The Unit Census — Three Seats, Three Flagships" },
  { kind: "para", text: "A review is not a replay. This unit walked you through three lessons — the criteria panel of 3.1, the algorithm census of 3.2, the two roads of 3.3 — and each lesson ended with numbers the engine had verified before you ever saw them: one workload priced three ways, one preemption cut in half by a single rule, one race between nice neighbours split to a tenth of a percent. This closing lesson re-asks the unit's questions in a different order, re-prices its argument on a fresh workload, and re-connects every edge the unit quietly crossed. Chapter 2 named the ready queue and the scheduler pair in one passing breath; this chapter owned them — and the review's first job is to make that ownership permanent." },
  { kind: "para", text: "Start where the unit started, with the judges. Seat 3.1 built a panel of five criteria, and every algorithm that followed was priced against that panel — no algorithm wins on all five, which is why the criteria are a panel and not a podium. The table below restates the census in one place: read the middle column as the question each judge asks, and the right column as the direction the honest answer must move." },
  {
    kind: "table",
    caption: "The criteria census of 3.1: five judges — two maximands, three minimands.",
    head: ["Criterion", "The question it asks", "Direction"],
    rows: [
      ["CPU utilization", "What fraction of the time is the CPU actually busy — 40 percent on a lightly loaded system, 90 percent on a heavily loaded one?", "Maximize"],
      ["Throughput", "How many processes complete per unit of time?", "Maximize"],
      ["Turnaround time", "How long from submission to completion — the sum of the waiting, executing, and I/O periods?", "Minimize"],
      ["Waiting time", "How long does the process sit in the ready queue, across all its pieces?", "Minimize"],
      ["Response time", "How long from submitting a request until the FIRST response — not the last?", "Minimize"],
    ],
  },
  { kind: "callout", tone: "insight", title: "The lever honesty", text: "The CPU-scheduling algorithm does not affect the time a process spends executing or doing I/O. It moves exactly one thing: the ready-queue waiting time. Turnaround improves only insofar as waiting improves, because the executing and I/O periods belong to the program and its devices, not to the queue. When a claim promises a scheduler that makes jobs run faster, ask which of the five judges is actually being moved — the honest answer is always the same one." },
  { kind: "callout", tone: "exam", title: "The variance honesty — a repeat mark", text: "Interactive systems prefer low VARIANCE in response time over a lower average: a user feels the outlier, never the millisecond shaved off some mean. The GATE CSE S8 and UGC NET U5 papers ask the criteria definitions straight — utilization's 40-to-90 percent band, response's first-not-last span — and both love the trap of quoting a turnaround where a wait was asked. The quiz at this lesson's end rehearses exactly that trap, baited with the unit's own true numbers." },
  { kind: "para", text: "Beneath the panel sits the fact that makes scheduling a problem at all. Process execution is a cycle of CPU bursts and I/O bursts, one after another, until the process exits — and the histogram of CPU burst lengths is exponential: short bursts dominate, long ones are rare. That single shape splits the world into the two profiles every real workload mixes: the I/O-bound program, with many very short CPU bursts, and the CPU-bound program, with a few long ones. Every quantum decision in 3.2 lived inside this histogram. The rule of thumb — 80 percent of CPU bursts should be shorter than the quantum — is a statement about where the exponential's mass sits, and the quantum trade's two failure modes are the histogram's two tails: a quantum grown so large that round robin decays into FCFS, or one so small that the switch overhead dominates the very work being switched." },
  { kind: "para", text: "Two definitions from 3.1 carry the whole preemption story, and the review needs them standing up. A scheduling decision may occur at four kinds of moments: when a process switches from running to waiting — it requests I/O or a wait — and when a process exits, both of which are always available; and, only if the scheduler is PREEMPTIVE, when a running process is interrupted into the ready state, and when a waiting process is made ready by a completion. A non-preemptive scheduler therefore runs a burst to its end and decides only at the always-on moments. The entity that executes any decision is the dispatcher — the module that gives control of the CPU to the process the scheduler chose — and its work is threefold: the switch, the mode switch, and the jump to the user program. The time that work takes is dispatch latency, and it is the unit's constant tax: every switch an algorithm buys, the dispatcher is paid." },
  { kind: "para", text: "Seat 3.2 opened with a workload built for this chapter and priced it honestly, three times over. Three processes — A needing 20 ms, B needing 4 ms, C needing 6 ms — are all available at time 0 in the order A, B, C. First come, first served runs A from 0 to 20, B from 20 to 24, C from 24 to 30: the waits are 0, 20, and 24 ms, for an average of $44/3 \\approx 14.67$ ms, and the turnarounds are 20, 24, and 30 ms, for an average of $74/3 \\approx 24.67$ ms. Nothing about the mechanism was clever — and that is the point: FCFS is the policy with nothing to configure, nothing to estimate, nothing to tune, and its price list is short for exactly that reason." },
  { kind: "para", text: "Then the unit turned the same three jobs around and the disease appeared. Reordered B, C, A, the very same bursts price at waits of 0, 4, and 10 ms — an average of $14/3 \\approx 4.67$ ms, exactly one third of the first order's bill — and the average turnaround falls from $74/3 \\approx 24.67$ to $44/3 \\approx 14.67$ ms. That is the convoy effect: all the short processes wait for the one big process to get off the CPU. Shortest job first, told the burst lengths, walks B 0-4, C 4-10, A 10-30 and posts the same $14/3 \\approx 4.67$ ms average wait — provably the best any order can do when everything arrives together, and impossible to run honestly, because the future does not hand out its burst lengths." },
  { kind: "para", text: "Round robin with a 5 ms quantum bought the third price. The long burst is sliced, every task reaches the CPU early, and the waits come to 10, 5, and 14 ms — an average of $29/3 \\approx 9.67$ ms — with turnarounds of 30, 9, and 20 ms, an average of $59/3 \\approx 19.67$ ms. The purchase is responsiveness: no task waits behind a stranger's whole burst, and the response to every task shortens. The bill is paid in switches — every slice boundary is a dispatch, and every dispatch pays dispatch latency — and in the long job's patience, whose completion is stretched toward the end of the strip. The census table compresses the whole argument into three rows." },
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
  { kind: "para", text: "The preemption witness priced the cost of NOT switching. A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3. Non-preemptive SJF finishes A first, and B waits 17 ms — the pair averages 8.5 ms of waiting. SRTF — preemptive SJF — compares what is LEFT rather than what was asked: at t = 3, A has 17 ms remaining and B has 4, so the switch fires at once, B runs 3-7, A resumes 7-24, and the waits become 4 ms and 0. One decision cuts the average from 8.5 ms to 2 ms, which is the whole argument for the interrupt switch compressed into a single line." },
  { kind: "para", text: "Priority brought the unit's first disease-and-cure pair. Three jobs — P1, high priority, needing 8 ms; P2, mid, needing 5 ms; P3, low, needing 9 ms — run in priority order and wait 0, 8, and 13 ms, an average of 7 ms. The disease: an endless stream of high-priority arrivals starves P3 indefinitely — plain priority scheduling has no floor. The cure: aging, the rule that raises the effective priority of a job as it waits. The unit's rule adds one priority point per 10 ms waited, so the cure is a small honest table — 10 ms of waiting buys +1, 20 ms buys +2, 30 ms buys +3 — until the queue must let the patient in. Seat 3.3 will generalize this from a fixed rule into a design space." },
  { kind: "para", text: "Seat 3.3 asked the census question: why should the ready queue be ONE queue? The multilevel answer partitions it — a foreground queue for interactive work, a background queue for batch — each partition with its own algorithm, plus a rule for scheduling among the partitions: fixed absolute priority, which starves the bottom, or time slicing between the queues, which does not. The multilevel FEEDBACK flagship adds motion to the partitioning: a process that waits too long in a low queue is PROMOTED, and a process that yields the CPU is DEMOTED. The queue count, the per-queue algorithms, and the promotion and demotion ages are all parameters — aging parameterized rather than fixed, which is the design's power and, as this lesson's fourth section will price, its fragility. And Linux walked a different road entirely: fairness by accounting — vruntime, the red-black tree, the leftmost pick — instead of fairness by feedback." },
  { kind: "callout", tone: "historical", title: "CFS — the design and the dates", text: "The Completely Fair Scheduler, merged in Linux 2.6.23 (October 2007, Ingo Molnár), models an ideal multi-tasking CPU that would run every runnable task in parallel at a speed of one over the number of runnable tasks; real hardware cannot, so CFS accounts instead. Virtual runtime — vruntime — tracks actual runtime normalized by weight; the runnable tasks live in a time-ordered red-black tree; the LEFTMOST node, the smallest vruntime, runs next; insert and delete are O(log n); and min_vruntime advances monotonically as the system's progress marker. From kernel 6.6 the seat belongs to EEVDF. Nice values run −20 (highest priority) to +19 (lowest), default 0; the weight table gives nice 0 the weight 1024, and each step multiplies the weight by roughly 1.25 — so a two-task race one nice step apart splits the CPU roughly 55.5 percent to 44.5 percent, from 1277 against 1024." },
  { kind: "para", text: "Laid side by side, the three seats make one shape: a panel of judges, a census of prices, and two roads built for the case no single price covers. Every road on the census is a standing trade — something bought, something billed — and this review will walk the five trades twice: once here, compressed into a figure, and once in the fourth section, in prose, with the unit's own numbers as the receipts. The ledger below is the whole unit on one panel." },
  { kind: "figure", caption: "The trades ledger: what each of the five roads buys (left column, green) and what it bills (right column, red) — FCFS's simplicity against its convoy, SJF's optimality against its clairvoyance, RR's responsiveness against its switches and stretches, the feedback ladder's tunability against its fragility, CFS's exactness against its accounting cost.", svg: os3RTradesLedgerSvg() },
  { kind: "heading", text: "The Concept Map — One Honest Edge Chain" },
  { kind: "para", text: "The unit's second reading is a chain. Chapter 2's state diagram drew a ready queue and a running box and joined them with an edge; 2.1 named that edge — ready to running — and moved on. This chapter WAS that edge, disciplined: the dispatch, the act of moving a chosen process from ready to running, is what every algorithm in the unit exists to steer, and the criteria panel is the scoreboard for how well each one steers. The map below draws the unit as islands and bridges; walk it left to right, and note that every arrow's label names the cargo its bridge carries." },
  {
    kind: "list",
    marker: "decimal",
    items: [
      "Chapter 2's ready queue → the criteria panel. The bridge carries the dispatch edge: the state diagram's ready-to-running transition is the act this chapter disciplines, and chapter 1's mode transitions are the machinery that pays its latency — every dispatch is a switch, a mode switch, and a jump.",
      "The criteria panel → the algorithm census. The bridge carries pricing: every algorithm posts a standing price against the five judges — FCFS at $44/3 \\approx 14.67$, SJF at $14/3 \\approx 4.67$, RR-5 at $29/3 \\approx 9.67$ ms of average wait on the same workload — and the panel, not any single judge, decides which price is worth paying.",
      "The priced census → the mixed-workload problem. The bridge carries the failure: one queue holding editors and compilers at once defeats every single price — the short bursts beg for one policy, the long bursts for another, and the average of the two pleas pleases no judge.",
      "The mixed-workload problem → the two roads. The bridge carries the cure's fork: the multilevel feedback ladder answers with motion and aging; Linux answers with accounting — vruntime and the leftmost pick. Both roads promise the same three goods: no starvation, interactive responsiveness, honest throughput.",
      "The two roads → chapter 4's doorstep. The bridge carries the bought preemption: a CPU that can be taken back mid-burst is a CPU on which two processes interleave — and interleaving on one shared buffer is the race problem, waiting at chapter 4's door for its guard.",
    ],
  },
  { kind: "figure", caption: "The unit map: chapter 2's ready queue (the dispatch edge) feeds seat 3.1's criteria panel; the panel prices seat 3.2's census; the mixed-workload problem drives seat 3.3's two roads; the preemption they purchase opens chapter 4's race problem. Amber labels name each bridge's cargo, and the teal annotation under chapter 2's node marks where the dispatch latency is paid.", svg: os3RUnitMapSvg() },
  { kind: "para", text: "Two of the map's bridges leave the chapter, and both deserve a slow walk. The first is the mode-transition bridge: dispatch latency is paid in the mode transitions of chapter 1's world — the dispatcher performs the switch, drops into the right mode, and jumps — so every quantum an algorithm shrinks multiplies the number of times that bill arrives; the quantum trade is, at bottom, a decision about how often to pay it. The second is the doorstep bridge: the SRTF witness cut a pair's average wait from 8.5 to 2 ms by taking the CPU back mid-burst — and the moment taking the CPU back is allowed is the moment two processes can interleave on shared state. The shared buffer of section 2.4, met and left unguarded, gets its guard in chapter 4; the guards themselves then create the deadlock that chapter 5 will have to break." },
  {
    kind: "terms",
    items: [
      { term: "dispatcher", def: "the module that gives control of the CPU to the process chosen by the scheduler; its work is the switch, the mode switch, and the jump to the user program, and its cost is dispatch latency." },
      { term: "dispatch latency", def: "the time the dispatcher takes to hand the CPU over — paid in the mode transitions chapter 1 built, and billed again at every slice boundary a preemptive policy creates." },
      { term: "convoy effect", def: "all the short processes wait for the one big process to get off the CPU — FCFS's signature disease. On the unit's workload the reorder alone cut the average wait from $44/3 \\approx 14.67$ ms to one third of that." },
      { term: "quantum", def: "the fixed slice round robin grants before the CPU moves to the queue's tail. Small buys response and pays switches; large decays into FCFS; the rule of thumb keeps 80 percent of CPU bursts shorter than the quantum." },
      { term: "aging", def: "the starvation cure in the priority and feedback worlds: raise the effective priority of waiting jobs — the unit's rule adds one point per 10 ms waited — until the queue lets the patient in. In the feedback ladder the ages are parameters, not laws." },
      { term: "vruntime", def: "virtual runtime: a task's actual runtime normalized by its weight. The runnable tasks live in a time-ordered red-black tree, and the leftmost node — the smallest vruntime — runs next." },
      { term: "min_vruntime", def: "a monotonic value tracking the system's progress through virtual time — the fairness clock against which CFS keeps its order honest." },
      { term: "nice value", def: "the Linux priority knob: −20 (highest) to +19 (lowest), default 0. The weight table gives nice 0 the weight 1024, and each step multiplies the weight by roughly 1.25 — the unit's two-task race splits the CPU roughly 55.5 percent to 44.5 percent." },
    ],
  },
  { kind: "para", text: "The map and the ledger are the unit's two posters: one says what connects to what, the other says what costs what. The next section folds the same content along a third line — the one that runs through all three seats at once — and after that the lesson turns the unit over to you: a self-test ladder, a spaced drill, and the doorstep to chapter 4." },
]
