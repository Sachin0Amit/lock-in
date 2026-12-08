import type { Block } from '../../../src/data/library/types'

function os3RWeekPlanSvg(): string {
  const p: string[] = []
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  p.push(`<svg viewBox="0 0 960 474" role="img" aria-label="A one-week drill calendar with a legend of keepers and forgettables. Day 1, a keeper: the flagship workload A 20, B 4, C 6 priced cold, with average waits of 14.67, 4.67 and 9.67 milliseconds under FCFS, SJF and RR-5. Day 2, a keeper: the self-test workload D 12, E 2, F 6 priced on both roads. Day 3, a keeper: the SRTF cut from 8.5 to 2 milliseconds and the aging rule of one point per 10 milliseconds. Day 4, a forgettable: flash the dates, Linux 2.6.23, October 2007, EEVDF from kernel 6.6. Day 5, a forgettable: flash the weights, 1024 at nice 0, roughly 1.25 per step, 1277 against 1024 for the 55.5 to 44.5 split. Day 6, a keeper: the leftmost pick, vruntime, the red-black tree, O(log n). Day 7, a keeper: the full ten-rung ladder, cold and timed.">`)
  p.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  p.push(`<text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">The one-week drill calendar</text>`)
  p.push(`<text x="480" y="45" text-anchor="middle" font-size="12" fill="#0d9488">keepers rebuilt cold · forgettables flashed with the why on the back — seven days, then the exam register</text>`)
  p.push(`<rect x="260" y="60" width="14" height="14" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`)
  p.push(`<text x="280" y="72" font-size="12" fill="#166534">KEEPER — re-derive it cold</text>`)
  p.push(`<rect x="540" y="60" width="14" height="14" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>`)
  p.push(`<text x="560" y="72" font-size="12" fill="#166534">FORGETTABLE — flashcard it</text>`)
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
    const tint = day.keeper ? "#fef3c7" : "#ffedd5"
    const edge = day.keeper ? "#16a34a" : "#ea580c"
    if (i > 0) p.push(`<line x1="24" y1="${y - 4}" x2="936" y2="${y - 4}" stroke="#fcd34d" stroke-width="1"/>`)
    p.push(`<rect x="24" y="${y + 6}" width="64" height="30" rx="6" fill="${tint}" stroke="${edge}" stroke-width="1.5"/>`)
    p.push(`<text x="56" y="${y + 26}" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>${day.d}</text>`)
    p.push(`<text x="104" y="${y + 26}" font-size="12" fill="#166534">${day.text}</text>`)
    p.push(`<rect x="828" y="${y + 11}" width="108" height="20" rx="10" fill="${tint}" stroke="${edge}" stroke-width="1.5"/>`)
    p.push(`<text x="882" y="${y + 25}" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>${day.keeper ? "KEEPER" : "FORGETTABLE"}</text>`)
  })
  p.push(`<text x="480" y="440" text-anchor="middle" font-size="12" fill="#0f766e">keepers — the Gantt arithmetic · the aging cure · the leftmost pick: rebuilt on fresh numbers, never re-read</text>`)
  p.push(`<text x="480" y="460" text-anchor="middle" font-size="12" fill="#0d9488">forgettables — the CFS release numbers · the weight 1024: flashed at widening gaps, the why printed on the back</text>`)
  p.push(`</g>`)
  p.push(`</svg>`)
  return p.join("")
}

export const blocks3Rc: Block[] = [
  { kind: "heading", text: "The Self-Test Ladder — Ten Rungs, Three Altitudes" },
  { kind: "para", text: "A review that only re-reads is a review that lies. The page feels familiar, the familiarity feels like knowledge, and the exam room pays only for retrieval — which is why this closing third is built as a ladder: ten rungs on three altitudes, every rung demanding more of the unit than the one below it. The first altitude is recall, L1: the census raw, exactly as seat 3.1 banked it — the five judges, their directions, the honesties that travel with them. The second is combine, L2: one workload priced on two algorithms, the engine run cold on numbers you watched worked slowly in the middle third and must now produce under pressure. The third is synthesize, L3: a system described in words, an algorithm chosen, a defense mounted on the criteria panel. The ladder's shape is deliberate — the register sets all three altitudes, and so does the machine room." },
  { kind: "para", text: "The rules of engagement are strict, and they are the point. Take the ladder on paper, cold, before reading one word of the answers. Write every answer down — a number held in the head and a number produced on paper are different possessions, and the register wants the second kind. Grade yourself after, not during; and when you grade, apply the rule below without mercy. A self-test graded gently is a mirror fogged on purpose." },
  { kind: "callout", tone: "exam", title: "The honest grading rule", text: "One point per rung, ten on the table, half credit forbidden. Nine or ten: the unit is yours — bank it and walk to the register. Seven or eight: two rungs are loose, and every miss names its medicine — a fumbled criterion sends you to lesson 3.1, a mispriced strip to 3.2, a defense that would not survive 3.3's two roads to 3.3. Six or below is not a verdict; it is the ladder doing its diagnostic work — re-run the seat the misses point to, then take the ladder again tomorrow, cold. And the honesty itself is part of the drill: an answer you looked at before writing scores zero, because the invigilator will not let you look either." },
  { kind: "para", text: "Here is the ladder. Each rung is marked with its altitude; the answers follow, worked the way the register demands — strip first, gaps read off the strip, then the sums." },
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
  { kind: "para", text: "The first altitude, answered. The five judges are CPU utilization and throughput — maximize both; they are the machine owner's gauges — and turnaround time, waiting time and response time — minimize all three; they are the users' clocks. Utilization runs 0 to 100 percent, with a real system showing about 40 when lightly loaded and near 90 when heavily loaded; throughput counts processes completed per time unit. Turnaround is submission to completion; waiting counts only the ready-queue periods; response runs from submission of a request to the FIRST answer, not the last. The lever honesty: a turnaround is executing plus I/O plus waiting, and the algorithm owns exactly the waiting — the one period it can move. The variance honesty: an interactive system prefers a low variance in response time to a lower average, because the human at the keyboard is waiting for predictability. And the preempt census: every scheduler decides at a block (running to waiting) and at an exit; only a preemptive one also decides at an interrupt (running back to ready) and at an I/O completion (waiting back to ready). The panel below banks rung 1 for good." },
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
  { kind: "para", text: "Rung 5, first come, first served. The arrival order is the service order: D runs 0-12, E runs 12-14, F runs 14-20. D waits 0; E waits out all of D's 12 ms; F waits out D and E for 14 ms — an average of $26/3 \\approx 8.67$ ms, with turnarounds of 12, 14 and 20 ms, an average of $46/3 \\approx 15.33$ ms. The convoy shape is the flagship's shape with fresh numbers: one long job in front, two short ones hostage behind it." },
  { kind: "para", text: "Rung 6, the round robin with the 4 ms quantum — walk the engine exactly. The queue opens D, E, F. D takes 0-4 with 8 ms left; E, next in line, needs only 2 and finishes at 6; F takes 6-10 with 2 left; D returns 10-14 with 4 left; F finishes 14-16; D closes 16-20. Now read the waits off the gaps: D waits 4-10 and 14-16, so 8 ms; E waits 0-4, so 4 ms; F waits 0-6 and 10-14, so 10 ms — an average of $22/3 \\approx 7.33$ ms, with turnarounds of 20, 6 and 16 ms, an average of $42/3 = 14$ ms. E's first response improves from 12 ms to 4 ms; D is stretched from a 12 ms completion to 20; and the makespan never moves, because twenty milliseconds of work is twenty milliseconds of work under any policy. The middle third worked this same walk slowly, with a stacked figure to check against; the drill is to produce it cold." },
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
  { kind: "para", text: "Rung 7, the flagship's three prices on A 20, B 4, C 6, all arriving at 0 in the order A, B, C. FCFS pays $44/3 \\approx 14.67$ ms of average wait — simplicity bought, the convoy billed, the short jobs queueing behind the long one to the tune of waits 0, 20 and 24. SJF pays $14/3 \\approx 4.67$ ms — provably optimal by the exchange argument, and billed to clairvoyance, because the rule needs every burst length in advance and the future does not hand them out. RR with a 5 ms quantum pays $29/3 \\approx 9.67$ ms — every job answered inside one round, billed twice: each slice boundary is a dispatch, and the long job's completion stretches to 30 ms. One workload, three honest prices — and no champion, which is rung 9's entire point." },
  { kind: "para", text: "Rung 8, the synthesis defense. The telemetry server lives or dies on response time — a reading acknowledged late is a reading lost — and by the variance honesty the sensors need their answers predictably, not merely on average. The compression job lives on turnaround: it must finish before morning, and its bursts are long, so every quantum boundary it suffers is switch overhead with nothing to show for it. No single policy serves both — FCFS convicts the server of the convoy (the flagship's 14.67 versus 4.67, with names attached); plain SJF needs bursts the sensors do not advertise in advance; a bare round robin with a small quantum taxes the batch with slices it never needed. The honest answer is seat 3.3's: a multilevel feedback design — a small-quantum round-robin foreground for the sensors, a patient background queue for the compression job, demotion for whatever burns full quanta, promotion by the aging cure (+1 priority point per 10 ms waited) so no burst of arrivals can strand the batch, and time slicing between the queues rather than fixed absolute priority, because fixed absolute priority is starvation licensed. Defended on the panel: response — a sensor is answered inside one small round; turnaround — the batch owns the machine whenever the foreground idles; waiting — the batch's longer waits are the price, knowingly paid at night; utilization and throughput — the CPU never idles while work waits. And on the preemption line: the foreground needs the interrupt switch; the background tolerates a large quantum. That is a defense that survives cross-examination." },
  { kind: "para", text: "Rungs 9 and 10 close the ladder. The census refuses to crown a champion because the judges disagree, and every road's receipt shows it: FCFS buys simplicity and bills the convoy; SJF buys optimality and bills clairvoyance; RR buys responsiveness and bills overhead plus the stretched long job; the feedback ladder buys tunability and bills fragility — every dial is one more thing the night shift can mis-set; CFS buys exactness and bills accounting, every tick normalized and logged, every enqueue and dequeue a walk of the tree at O(log n). And seat 3.3's two roads both answer one disease — starvation, the liveness failure no average can see. The classic road cures it with parameterized aging, promotion and demotion tuned to the workload; Linux's road cures it with arithmetic — vruntime normalized by weight, the runnable set held in a red-black tree, the leftmost node running next, so the task the CPU neglects falls leftward until it IS the leftmost. The fraction rung 10 asks for: one nice step apart, the weights race 1277 against 1024, and the split is $1277/(1277+1024) \\approx 0.555$ — roughly 55.5 to 44.5 percent, a division anyone holding the two weights can re-derive. If you produced all ten of these cold, the register is yours to sit." },
  { kind: "heading", text: "The Week Ahead — A Spaced-Repetition Schedule" },
  { kind: "para", text: "Not everything this unit shipped deserves the same grade of memory, and the review's last practical gift is the sorting. The keepers are skills. The Gantt arithmetic — lay the strip, read the gaps, sum, divide. The aging cure — starvation answered by raising the patient, one priority point per 10 ms of waiting. The leftmost pick — the neglected task's vruntime falls behind until the tree hands it the CPU. Skills are re-derivable, so they are kept by re-derivation: cold walks on paper, fresh numbers each time. The forgettables are lookups. The CFS release numbers — merged in Linux 2.6.23, in October 2007, Ingo Molnár's work, replaced by EEVDF from kernel 6.6. The weight table's anchors — nice 0 carries the weight 1024, each nice step multiplies by roughly 1.25, so one step apart races 1277 against 1024. Lookups are binary — you either produce them or you do not — so they are kept by flashcard, with the why printed on the back." },
  { kind: "para", text: "The split is honest about consequences, too. A forgotten release number costs one blank; a forgotten walk costs every scheduling numerical set after it — the walks are the engine and the dates are the paint. Memory's own curve agrees: arbitrary pairs, a version and a month, fall out first, and procedures last. So the week is shaped around the difference. The keepers are drilled by fresh work at widening gaps — the self-test's D-E-F workload exists precisely because its 12, 2 and 6 are fresh numbers; re-running the flagship's 20, 4 and 6 would be recognition wearing retrieval's clothes. The forgettables are flashed on their own days, and every card's back carries its why: 2.6.23 stays pinned because it is the moment fairness by accounting took Linux's scheduling seat, and the weight 1024 stays because it is the denominator of the 55.5-to-44.5 race." },
  { kind: "figure", caption: "The one-week drill calendar. Five keeper days — the flagship's three prices, the self-test workload on both roads, the SRTF cut with the aging cure, the leftmost pick, and the full timed ladder — demand cold re-derivation; two forgettable days flash the CFS release numbers and the weight-table anchors, each card carrying its why.", svg: os3RWeekPlanSvg() },
  { kind: "para", text: "Run the week as the calendar lays it out. Days 1 to 3 are working days: paper, a cold clock, the numbers produced before they are checked — a strip written from memory and a strip written after peeking are different strips, and only the first one grows. Days 4 and 5 are flashcard days, and the discipline is the why on the back, never the bare fact. Day 6 re-takes this lesson's quiz, closed book, and any item missed joins Day 7's list. Day 7 is the register rehearsal: the full ten-rung ladder, cold, in one sitting, timed the way the exam times it. A rung missed on Day 7 sends you back to its seat, not forward to chapter 4 — the door does not open on a loose rung." },
  { kind: "callout", tone: "insight", title: "Keepers by re-derivation, forgettables by flashcard", text: "The schedule's one law, and the mistake it forbids. Re-reading a skill leaves you unable to produce it under pressure — so the keepers are rebuilt, never reviewed. Cramming a fact parks it for tonight only — so the forgettables are retrieved at widening gaps until the curve keeps them. If the week can hold just one drill, drill the walk: the Gantt arithmetic re-derives half the unit on its own — the criteria's directions, the convoy's size, the quantum's price — while the dates ride along in a shirt pocket." },
  { kind: "heading", text: "The Doorstep — Chapter 4 Takes the Baton" },
  { kind: "para", text: "Stand on the doorstep and look back at what the unit bought. The non-preemptive floor — a burst runs to its end — was lifted three separate times: by the interrupt switch, when SRTF's single exercised right cut the average wait from 8.5 to 2 ms; by the clock, whose quantum takes the CPU back on a schedule, responsiveness purchased at dispatch overhead; and by the ladders and trees of seat 3.3, where a promotion or a leftmost change is a taking-back mid-burst. What all three share is a CPU that can be taken back — and a CPU that can be taken back is a CPU on which two processes interleave. That is the doorstep's exact shape: chapter 4 walks onto this floor and immediately meets the race problem." },
  { kind: "para", text: "The race is easy to stage. Two processes share one buffer — the shared buffer of section 2.4, running unguarded since chapter 2 introduced it. Each increments the same counter: the first process reads the counter into a register, and in the gap between that read and the store-back, the scheduler — this unit's own machinery — hands the CPU to the second process, which reads the same stale value, adds one, and stores. The first process resumes and stores its own add over the top: one increment gone, silently, and nothing crashed. Multiply the shape across a production queue and the losses stop being silent. The shared buffer of 2.4, guarded at last — that guard is synchronization, and it is the whole of the next unit." },
  { kind: "callout", tone: "exam", title: "This unit's register", text: "The GATE CSE S8 and UGC NET U5 lines are live for this book, and scheduling numericals are this unit's register. The repeat marks are the Gantt arithmetic — a workload handed over, a strip walked, waits read off the gaps, averages summed and divided — plus the criteria definitions and the quantum trade, with the 80-percent rule standing at your side. When the paper hands you three bursts and asks for an average, it is asking for the engine, and the engine is a keeper — which is why the week above drills it five separate times. The theory blanks will quote the census; the viva may ask which road Linux walked and why, and the answer — 2.6.23, October 2007, EEVDF from kernel 6.6 — fits on one flashcard because it is one." },
  { kind: "para", text: "The unit closes where it opened, at the panel. Five judges, and the honesty that they disagree. Five roads priced on one flagship — 14.67, 4.67, 9.67 ms of average wait — and two modern roads that refuse the prioritized starvation underneath all of them. Three bloodlines running through everything: what we measure, whom we might starve, when we may switch. And one ledger with five entries, no champion in any of them, because the champion depends on the system, and the system arrives cold. The sentence to carry across the doorstep: the scheduler owns exactly one term — the ready queue's waiting — and every policy in this unit is a standing decision about who pays that term, and who is never made to pay it forever. Chapter 4 guards what this unit's preemption first put at risk. The baton passes warm." },
  { kind: "callout", tone: "insight", title: "The unit in one sentence", text: "Scheduling is the discipline of spending the only time you own — the waiting — on the judges you serve, while refusing to let anyone wait forever. Everything else in unit 3, the strips, the ladders, the trees, the weights, is that sentence wearing arithmetic." },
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
        explain: "The turnaround identity splits a process's time into executing, I/O and waiting periods, and the lever honesty names the algorithm's territory: it does not affect the time spent executing or doing I/O — it moves ONLY the ready-queue waiting time. 'Runs the instructions faster' hands the scheduler the hardware's job — no policy executes an instruction sooner; 'orders the devices' queues' hands it the device drivers' job; 'decides when work is admitted' is admission control, a different question; and 'all of it equally' is the honest-sounding lie — the panel's other judges move only insofar as the waiting inside them moves, which is exactly why the census prices algorithms in average wait.",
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
        explain: "FCFS serves the arrival order: D runs 0-12, E runs 12-14, F runs 14-20, so the waits are 0, 12 and 14 ms — a total of 26, an average of $26/3 \\approx 8.67$ ms. The distractors are this workload's OTHER numbers wearing the wrong label: $42/3 = 14$ ms is the RR-4 average turnaround (20, 6, 16); $46/3 \\approx 15.33$ ms is FCFS's own average turnaround (12, 14, 20); $22/3 \\approx 7.33$ ms is the RR-4 average wait (8, 4, 10); and $20/3 \\approx 6.67$ ms is the mirage of a miscounted round-robin walk — F waits 0-6 and 10-14, which is 10 ms, not 8 — and the wrong road anyway, since the rung asks for FCFS.",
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
