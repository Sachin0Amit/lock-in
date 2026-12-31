import type { Block, Lesson } from '../../src/data/library/types'
export const blocks102a: Block[] = [
  { kind: 'heading', text: 'Four Kinds of Numbers' },
  {
    kind: 'para',
    text: 'Our book built big machines, one chapter at a time. Chapter 2 made processes out of fork and exec. Chapter 3 made the scheduler and its Gantt trace. Chapter 5 made the deadlock machinery and the Banker walk. Chapter 6 made translation and the TLB arithmetic. The rest of the book filed, guarded and polished the result. Lesson 10.1 climbed the whole ladder on a single page. This lesson does something different with all that machinery. It asks: can you RUN it — cold, on numbers you have never seen? That is exactly what the operating-systems section of the GATE CSE S8 paper asks. The paper does not want essays. It wants four kinds of numbers: Gantt traces, banker’s tables, fault arithmetic, fork counts. Four crafts, one census.',
  },
  {
    kind: 'para',
    text: 'Give the exercise its true name — a census of craft. A census counts what is already there, house by house. This one counts the book’s engines, craft by craft, on fresh numbers. Each craft receives a cousin: our own brand-new workload, a brand-new allocation table, a brand-new hit rate, a brand-new fork chain. Every value is chosen so the engine can be verified line by line — and every one of them is ours. Nothing on these pages is a memory test. You cannot reproduce the answers from chapter 3 or chapter 5, because the numbers are new. You can only derive them. That is precisely the skill the examination buys, and precisely what understanding an engine has meant all along.',
  },
  {
    kind: 'para',
    text: 'Two words of the method need pinning before the first engine turns over. **Repriced cold** means: book closed, ninety seconds per craft, no notes. The chapters taught each engine with its own worked example, and you learned those examples by heart — that was necessary, and it was never sufficient. The census re-runs every engine on numbers you have never priced, at examination speed, and the standard is unforgiving: the trace must be drawn, the walk must be named, the arithmetic must land exactly. A **cousin** is the fresh instance itself — same engine, new numbers — and this lesson fields four of them, one per craft. Each one is small enough to verify by hand and sharp enough to be missed under pressure.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the four numerical types ARE the paper’s OS section',
    text: 'The GATE CSE S8 operating-systems ground asks its marks overwhelmingly as computation, and the computation arrives in four shapes. There is the Gantt trace (served by chapter 3 — the criteria panel). There is the banker’s table (chapter 5 — the four conditions and the Banker walk). There is fault arithmetic (chapter 6 — the page-table walk and the TLB arithmetic). And there is the fork count (chapter 2 — fork, exec, wait and the PCB census). This lesson reprices all four on our own cousin numbers, cold, at gate-exam level. The UGC NET line walks the same ground one octave up — when it asks the same four shapes in prose, the arithmetic underneath is unchanged.',
  },
  {
    kind: 'para',
    text: 'The census runs in this order. Take the crafts one at a time. First the Gantt cousin — one workload, two orders, the verdict priced to the half-second. Then the Banker’s cousin — a three-process table, a safety walk with a named witness, and a stuck state where the walk halts before it starts. Then the two smallest engines, and the two most fumbled at speed: the EAT cousin (two paths, one weighted price, in nanoseconds) and the fork count (a tree that ends in sixteen processes). Last comes the method itself — how to price any cousin cold in ninety seconds, the classic distractors mapped like traps, and the doorstep that hands this book to its successors on the shelf.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'craft census', def: 'the careful re-pricing of the book’s chapter engines on fresh, never-seen numbers, at examination speed — the census counts the crafts, and the cousins supply the numbers to count with.' },
      { term: 'repriced cold', def: 'worked with the book closed and the clock running — no recognising, only working it out; the standard the GATE CSE S8 paper actually tests.' },
      { term: 'cousin', def: 'our own fresh instance of a classic engine — same machine, new numbers — so that answering it needs the method, not the memory.' },
      { term: 'Gantt trace', def: 'the time-line chart of a schedule — one bar per process along a time axis, like a train timetable; every waiting time and turnaround time is read off it.' },
      { term: 'waiting time', def: 'the time a process spends ready but not running: start time minus arrival time — the whole queueing bill, the time spent waiting its turn.' },
      { term: 'turnaround time', def: 'completion time minus arrival time — the whole life of the process from the system’s point of view, first minute to last.' },
      { term: 'burst time', def: 'the CPU time a process needs between arrival and completion — the work it carries; the number the ready queue is scheduled around.' },
    ],
  },
  { kind: 'heading', text: 'The Gantt Cousin: Two Traces, One Verdict' },
  {
    kind: 'para',
    text: 'Here is the first cousin, whole and small enough to hold in your head: four processes — W, X, Y and Z — arrive together at time 0, with burst times of 10, 4, 16 and 8 seconds. A burst time is the work a process needs: how long it wants the processor. That is the entire workload. Picture four kids waiting for one swing: the swing is the processor, and the order you let them on is the whole game. No I/O interleaves, no priorities are declared, nothing arrives mid-flight. The cousin is deliberately bare so that exactly one question remains — in what order should the ready queue be drained? Two orders price the answer completely. First-come-first-served — FCFS for short — runs the processes as they stand in the arrival list. Shortest-job-first — SJF for short — sorts the same four bursts by length before running any of them.',
  },
  {
    kind: 'para',
    text: 'Run FCFS first. The order is W, X, Y, Z. W starts immediately and owns the processor for its full 10 seconds. X, ready and waiting the whole time, runs next for 4. Then Y runs 16. Then Z runs the last 8. Every wait is read off the start of a process’s own block: W waits 0, X waits 10, Y waits 10 + 4 = 14, Z waits 10 + 4 + 16 = 30. The waiting times are [0, 10, 14, 30]. Add each process’s burst to its wait, and the turnaround times appear: [10, 14, 30, 38]. The last completion lands at time 38 — the sum of all four bursts, as it must be when the processor never idles.',
  },
  {
    kind: 'para',
    text: 'That FCFS trace carries a name from chapter 3: the **convoy effect**. The long job W leads the column, and the short jobs suffer behind it — X spends ten seconds queued to do four seconds of work, and Z waits thirty seconds to do eight. It is like cars trapped behind a slow truck on a single-lane road: everything behind the leader pays the leader’s pace. And the payment is regressive — the shortest jobs, which would finish almost instantly if let through, wait the longest fractions of their own little lives. Notice also what every-arrival-at-0 buys the arithmetic: with no arrivals mid-stream, each wait is simply the prefix sum of the bursts ahead of it, the processor never idles, and every wait-second on the page is a scheduling choice rather than an accident of arrival.',
  },
  {
    kind: 'para',
    text: 'Now run SJF on the same four bursts. Sorted by length, the order becomes X, Z, W, Y — the 4-second job first, then the 8, then the 10, then the 16. X starts immediately. Z waits 4. W waits 4 + 8 = 12. Y waits 4 + 8 + 10 = 22. Waiting times [0, 4, 12, 22], turnaround times [4, 12, 22, 38]. The last completion is still at 38 — reordering cannot change the total work. But the waiting column has shrunk from 54 seconds to 38, and the averages with it: 9.5 against 13.5 for waiting, 19 against 23 for turnaround.',
  },
  {
    kind: 'figure',
    caption: 'The Gantt cousin, both traces priced. Top: FCFS in arrival order W, X, Y, Z — waits [0, 10, 14, 30], turnarounds [10, 14, 30, 38], averages 13.5 and 23. Bottom: SJF in burst order X, Z, W, Y — waits [0, 4, 12, 22], turnarounds [4, 12, 22, 38], averages 9.5 and 19. The verdict band prices the reorder: SJF saves 16 wait-seconds, the average-wait gap 4.0 — chapter 3’s criteria panel repriced cold.',
    svg: os102GanttCousinSvg(),
  },
  {
    kind: 'table',
    caption: 'The Gantt cousin — one workload, two orders · burst times in seconds · the same Z-to-Y column read two ways.',
    head: ['job', 'burst', 'FCFS wait', 'FCFS turnaround', 'SJF wait', 'SJF turnaround'],
    rows: [
      ['W', '10', '0', '10', '12', '22'],
      ['X', '4', '10', '14', '0', '4'],
      ['Y', '16', '14', '30', '22', '38'],
      ['Z', '8', '30', '38', '4', '12'],
      ['average', '—', '13.5', '23', '9.5', '19'],
    ],
  },
  {
    kind: 'formula',
    name: 'Turnaround time',
    latex: 'T_{\\text{turnaround}} = T_{\\text{waiting}} + T_{\\text{burst}}',
    note: 'the whole life of a process, arrival to completion. With every arrival at 0, waiting and turnaround differ by exactly the burst — which is why SJF’s 16 saved wait-seconds come back as 16 saved turnaround-seconds (92 → 76), the average falling 23 → 19.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the Gantt cousin cold.',
    steps: [
      'Take the workload as given — W 10, X 4, Y 16, Z 8, every process arriving at 0 — and notice what is NOT given: no priorities, no I/O, no arrivals after 0. The only degree of freedom is the order, which is why one workload can price two policies.',
      'So, drain the queue in arrival order for FCFS — W owns 0 to 10, X runs 10 to 14, Y runs 14 to 30, Z runs 30 to 38 — and read each wait off the start of its own block: [0, 10, 14, 30].',
      'Now, sort by burst for SJF — X owns 0 to 4, Z runs 4 to 12, W runs 12 to 22, Y runs 22 to 38 — and read the waits again: [0, 4, 12, 22].',
      'Check the turnarounds, each wait plus its own burst: FCFS [10, 14, 30, 38] and SJF [4, 12, 22, 38] — and notice that Y finishes at 38 under both orders; the long job is long either way, and only the SHORT jobs’ lives change.',
      'Now, average both columns: FCFS wait 54 ÷ 4 = 13.5 and turnaround 92 ÷ 4 = 23; SJF wait 38 ÷ 4 = 9.5 and turnaround 76 ÷ 4 = 19.',
      'Hence the verdict in one line: SJF saves 54 − 38 = 16 wait-seconds — 4.0 seconds per job, the average-wait gap 13.5 − 9.5 — and the same four bursts, reordered, buy every second of it.',
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The exchange argument: SJF minimizes average waiting time',
    text: 'The law first, in grown-up words. Suppose a schedule runs a longer job A immediately before a shorter job B, both ready. Swap just those two: B’s wait falls by A’s burst, A’s wait rises by B’s burst, and nobody else moves — a net saving of A − B wait-seconds, strictly positive. Any order containing such an inversion can therefore be improved, and the order containing none — shortest first — is optimal. In five-year-old words: if a bigger kid is lined up ahead of a smaller kid, let the smaller kid go first — the bigger kid waits a little longer, the smaller kid goes home sooner, and the whole line finishes happier. Priced on this cousin’s own head: FCFS runs W (burst 10) ahead of X (burst 4); swapping just that pair saves exactly 10 − 4 = 6 wait-seconds. The census’s full sort to X, Z, W, Y is that swap compounded until no inversions remain, which is where the 16 saved wait-seconds live.',
  },
  {
    kind: 'para',
    text: 'Stand back and the trace becomes an instrument — chapter 3’s criteria panel is measured BY the Gantt trace. CPU utilization is the filled fraction of the axis; here the processor never idles, so utilization is total under both orders. Throughput is jobs per unit time; here 4 jobs in 38 seconds either way, because reordering does not change the total work. Turnaround and waiting are the columns just computed — 13.5 and 23 under FCFS, 9.5 and 19 under SJF. Response time, the interactive criterion, is not in play at all: no user waits on a keystroke in this cousin, and an option that quotes one is quoting a number this workload cannot produce. The trace is how the panel gets its numbers; the census is the panel repriced.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The Gantt distractor census',
    text: 'First, waiting against turnaround: turnaround = wait + burst, so 13.5 pairs with 23 and 9.5 with 19; options quoting 13.5 where 23 belongs are fishing for the swap. Second, totals against averages: SJF saves 16 wait-seconds in TOTAL and 4.0 PER JOB — an option offering 16 as the average has divided by nothing, and one offering 4.0 as the total has divided once too often. Third, response time is neither number: it is time to FIRST response, an interactive criterion, and this cousin has no interactive jobs — a response-time option is a ghost. Fourth, redraw before you average: one mis-read block start corrupts every wait downstream of it. That is why the census draws the trace first and reads every number off the drawing.',
  },
  {
    kind: 'para',
    text: 'One craft down, three to go. The Gantt cousin priced how fast work finishes. The next cousin prices something subtler — whether the system can promise that work finishes at all. Same cold standard, fresh numbers: chapter 5’s deadlock-avoidance engine, the Banker’s walk, on a table small enough to verify by hand and sharp enough to flip its verdict when a single number changes.',
  },
]

// ---------------------------------------------------------------------------
// 102 part part-os102-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.2, part b — the Banker’s cousin; the EAT cousin and the fork count ====================
// Figure builder: THE BANKER’S COUSIN — the Alloc/Max/Need table, the three-step safety walk
// (P2 → P3 → P1, Work ending at the system total (8,7)) and the unsafe cousin’s stuck state.

function os102BankerCousinSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    { p: 'P1', alloc: '(0, 1)', max: '(7, 5)', need: '(7, 4)' },
    { p: 'P2', alloc: '(2, 0)', max: '(3, 2)', need: '(1, 2)' },
    { p: 'P3', alloc: '(3, 3)', max: '(4, 4)', need: '(1, 1)' },
  ]
  const tableRows = rows
    .map((r, i) => {
      const y = 86 + i * 36
      return `<rect x="24" y="${y}" width="70" height="36" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="59" y="${y + 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${F}>${r.p}</text>
  <rect x="94" y="${y}" width="80" height="36" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="134" y="${y + 22}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>${r.alloc}</text>
  <rect x="174" y="${y}" width="80" height="36" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="214" y="${y + 22}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>${r.max}</text>
  <rect x="254" y="${y}" width="82" height="36" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="295" y="${y + 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed" ${F}>${r.need}</text>`
    })
    .join('\n  ')
  const card = (y: number, title: string, fit: string, release: string) => `<rect x="360" y="${y}" width="376" height="60" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="372" y="${y + 22}" font-size="10.5" font-weight="700" fill="#1e293b" ${F}>${title}</text>
  <text x="372" y="${y + 39}" font-size="10" fill="#1e293b" ${F}>${fit}</text>
  <text x="372" y="${y + 54}" font-size="10" font-weight="700" fill="#7c3aed" ${F}>${release}</text>`
  const arrow = (y: number) => `<line x1="548" y1="${y}" x2="548" y2="${y + 8}" stroke="#7c3aed" stroke-width="1.8"/>
  <path d="M 548 ${y + 14} L 543 ${y + 5} L 553 ${y + 5} Z" fill="#7c3aed"/>`
  return `<svg viewBox="0 0 760 454" role="img" aria-label="The Banker’s cousin. Left: the table — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Need P1 (7,4), P2 (1,2), P3 (1,1); Available (3,3); the system total (3,3) plus (5,4) equals (8,7). Right: the three-step safety walk — P2 first, Available becomes (5,3); P3 next, Available (8,6); P1 last, Available (8,7), the system total — SAFE. The bottom band prices the unsafe cousin: Available (0,1) leaves no first candidate — the stuck state." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE BANKER’S COUSIN — THE TABLE, THE WALK, THE STUCK STATE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>3 processes · 2 resource types, R1 and R2 · every pair printed (R1, R2)</text>

  <rect x="24" y="58" width="312" height="28" fill="#2563eb"/>
  <text x="59" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>process</text>
  <text x="134" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Alloc</text>
  <text x="214" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Max</text>
  <text x="295" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Need</text>
  ${tableRows}
  <rect x="24" y="194" width="312" height="36" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="180" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>Available (3, 3) — the free pool</text>

  <rect x="24" y="246" width="312" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="180" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${F}>NEED = MAX − ALLOC</text>
  <text x="180" y="292" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>P1 (7,5) − (0,1) = (7,4)</text>
  <text x="180" y="308" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>P2 (3,2) − (2,0) = (1,2) · P3 (4,4) − (3,3) = (1,1)</text>
  <text x="180" y="324" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed" ${F}>system total (3,3) + (5,4) = (8,7)</text>

  ${card(58, 'STEP 1 — P2 finishes first', 'Need (1, 2) fits Available (3, 3)', 'release Alloc (2, 0) → Available (5, 3)')}
  ${arrow(120)}
  ${card(136, 'STEP 2 — P3 next', 'Need (1, 1) fits Available (5, 3)', 'release Alloc (3, 3) → Available (8, 6)')}
  ${arrow(198)}
  ${card(214, 'STEP 3 — P1 last', 'Need (7, 4) fits Available (8, 6)', 'release Alloc (0, 1) → Available (8, 7) = the total')}
  <rect x="360" y="282" width="376" height="36" rx="8" fill="#2563eb"/>
  <text x="548" y="305" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${F}>SAFE — the walk P2 → P3 → P1 completes</text>

  <rect x="24" y="346" width="712" height="100" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="372" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE UNSAFE COUSIN — the same table, but Available (0, 1): NO first candidate</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>P1 (7,4): 7 &gt; 0 — no · P2 (1,2): 1 &gt; 0 and 2 &gt; 1 — no · P3 (1,1): 1 &gt; 0 — no (R2 fits, R1 does not)</text>
  <text x="380" y="416" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the stuck state — no process can run first; the avoidance verdict is to refuse the grant that lands here</text>
</svg>`
}

export const blocks102b: Block[] = [
  { kind: 'heading', text: 'The Banker’s Cousin: The Table and the Walk' },
  {
    kind: 'para',
    text: 'The second craft changes the question. A Gantt trace asks how fast. A banker’s table asks whether the state is SAFE — whether the system, looking only at its ledger of allocations and declared claims, can promise that every process finishes. This is chapter 5’s deadlock-avoidance machinery, the **Banker’s algorithm**, and the examination asks it in one of two moods: find a safe sequence, or prove that none exists. The cousin runs it cold — three processes, two resource types, one verdict that flips on a single changed number.',
  },
  {
    kind: 'para',
    text: 'Three processes — P1, P2, P3 — share two resource pools, R1 and R2, and every quantity is a pair (R1, R2). The Alloc row says what each process HOLDS right now: P1 (0,1), P2 (2,0), P3 (3,3). The Max row says what each process has DECLARED it might still need at the worst moment of its run: P1 (7,5), P2 (3,2), P3 (4,4). The free pool — Available — holds (3,3). Picture a shelf of spare parts: some are lent out, and (3,3) are still free to hand out. Close the ledger and it balances: the allocations sum to (5,4), and free plus held is the system total, (3,3) + (5,4) = (8,7). Every unit in the system is either granted or free. The table is the whole world the Banker needs.',
  },
  {
    kind: 'para',
    text: 'The Banker’s first move is one subtraction, and the examination nearly always opens there. **Need** = Max − Alloc, process by process, coordinate by coordinate: P1’s (7,5) − (0,1) = (7,4); P2’s (3,2) − (2,0) = (1,2); P3’s (4,4) − (3,3) = (1,1). The Need column is the soul of the table — it is what each process can still ASK FOR, and the safety walk tests Needs against the free pool, never Maxes. Test the wrong column and every verdict downstream is wrong: the Max row is a declaration, the Need row is the demand.',
  },
  {
    kind: 'derivation',
    title: 'The Need column — Max − Alloc, coordinate by coordinate',
    statement: 'For each process, the Banker subtracts what it holds from what it declared, one resource type at a time; the remainder is the claim the walk must clear against the free pool.',
    steps: [
      { label: 'P1', formula: '(7, 5) - (0, 1) = (7, 4)', explanation: 'P1 holds one R2 unit and nothing of R1. Its remaining claim is seven R1 units and four R2 units.' },
      { label: 'P2', formula: '(3, 2) - (2, 0) = (1, 2)', explanation: 'P2 holds two R1 units. It may still ask for one R1 and two R2.' },
      { label: 'P3', formula: '(4, 4) - (3, 3) = (1, 1)', explanation: 'P3 holds three of each. One more of each would complete it.' },
    ],
    result: 'Need: P1 (7,4) · P2 (1,2) · P3 (1,1) — the three claims the safety walk must clear against Available (3,3).',
  },
  {
    kind: 'table',
    caption: 'The Banker’s cousin — every pair (R1, R2) · Available (3,3) · the system total (8,7) = (3,3) + the alloc sum (5,4).',
    head: ['process', 'Alloc (R1, R2)', 'Max (R1, R2)', 'Need = Max − Alloc'],
    rows: [
      ['P1', '(0, 1)', '(7, 5)', '(7, 4)'],
      ['P2', '(2, 0)', '(3, 2)', '(1, 2)'],
      ['P3', '(3, 3)', '(4, 4)', '(1, 1)'],
      ['the ledger', 'alloc sum (5, 4)', 'claims, declared ahead', 'Available (3, 3) · total (8, 7)'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the question. A state is **safe** if some order exists in which every process can run to completion — even if every one of them hit its full declared Need at once. The walk hunts for that order. The trick is pretend-play: let a process finish in our imagination, and it hands back everything it holds. Work starts at Available (3,3). Who fits first? P1 needs (7,4), and 7 exceeds 3 — no. P2 needs (1,2): 1 ≤ 3 and 2 ≤ 3, yes. P3 needs (1,1): fits as well. The walk takes P2 (either candidate serves; the census walk takes P2 first), pretends it runs to completion, and pours its whole allocation back: Work = (3,3) + (2,0) = (5,3). Round two: P1 still fails, 7 exceeding 5; P3 fits, finishes, releases (3,3): Work = (8,6). Round three: P1’s (7,4) now fits — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes, releases (0,1), and Work ends at (8,7): the system total, every unit back in the pool. The state is SAFE, and the witness is the sequence P2 → P3 → P1.',
  },
  {
    kind: 'figure',
    caption: 'The Banker’s cousin. Left: the table — Alloc, Max and the Need column (Max − Alloc), with Available (3,3) and the system total (3,3) + (5,4) = (8,7). Right: the three-step safety walk — P2 first (Need (1,2) fits; Available becomes (5,3)), then P3 (Available (8,6)), then P1 (Available (8,7), the system total) — SAFE. The bottom band prices the unsafe cousin: Available (0,1) leaves no first candidate — the stuck state.',
    svg: os102BankerCousinSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The safety walk — the avoidance engine',
    lines: [
      { code: 'Work ← Available · Finish[i] ← false for every process i', note: 'pretend every process still has its whole Need ahead of it' },
      { code: 'find i with Finish[i] = false and Need[i] ≤ Work', note: 'the fit test is a conjunction — BOTH coordinates must clear' },
      { code: 'if no such i exists → halt: the state is UNSAFE', note: 'the stuck state — no first candidate, the walk dies before it starts' },
      { code: 'else pretend i completes: Work ← Work + Alloc[i] · Finish[i] ← true', note: 'a finished process releases everything it holds' },
      { code: 'repeat until every Finish[i] = true → the state is SAFE', note: 'the witness sequence is the order the completions happened in' },
    ],
    note: 'Priced on the cousin: Work runs (3,3) → (5,3) → (8,6) → (8,7), the system total — the witness is P2 → P3 → P1.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the Banker’s cousin.',
    steps: [
      'Take the table cold — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Available (3,3) — and compute the Need column before anything else: (7,4), (1,2), (1,1).',
      'So, set Work = (3,3) and test each Need: P1’s (7,4) fails on R1 (7 > 3); P2’s (1,2) fits both coordinates; P3’s (1,1) fits both — two candidates, and the walk takes P2 first.',
      'Now, let P2 finish and release its Alloc (2,0): Work = (3,3) + (2,0) = (5,3).',
      'Check the survivors: P1 still fails (7 > 5 on R1); P3’s (1,1) fits, so P3 finishes and releases (3,3): Work = (5,3) + (3,3) = (8,6).',
      'Now, the last test: P1’s Need (7,4) fits (8,6) — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes and releases (0,1): Work = (8,6) + (0,1) = (8,7).',
      'Hence the verdict: the walk P2 → P3 → P1 completes, Work ends at (8,7) — exactly the system total, Available (3,3) plus the alloc sum (5,4) — and the state is SAFE.',
    ],
  },
  {
    kind: 'para',
    text: 'One honesty note that earns marks. The safety question asks whether AT LEAST ONE completing order exists — not which one. This cousin admits two witnesses: the census walk P2 → P3 → P1, and also P3 → P2 → P1 — start with P3 instead and Work goes (3,3) + (3,3) = (6,6), after which P2 clears easily and P1 finishes exactly as before. What no witness can do is begin with P1: (7,4) against (3,3) fails the very first fit test. So: when the examination asks for a safe sequence, any valid sequence earns the verdict. When it asks whether the state is safe, the answer is the existence — and your witness is the proof.',
  },
  {
    kind: 'para',
    text: 'Now break exactly one number and watch the verdict flip. Keep the table — the same Alloc, the same Max, the same Need — and shrink the free pool to (0,1), the difference being the (3,2) a careless grant would have handed away. Walk it. P1 needs (7,4) against (0,1): 7 exceeds 0 — no. P2 needs (1,2): 1 exceeds 0 and 2 exceeds 1 — no. P3 needs (1,1): the R2 coordinate fits, 1 ≤ 1, but R1 fails, 1 > 0 — no. The fit test is a conjunction, and not one process clears R1. There is no first candidate, and the walk halts before it starts. That is the stuck state — no process can run. The verdict flips from SAFE to UNSAFE on a single changed number.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unsafe is not deadlock',
    text: 'Deadlock is the circle itself: processes blocked, each holding and waiting on the next in a ring — mutual exclusion, hold and wait, no preemption and circular wait all closed at once. Unsafe is the lost GUARANTEE: the table can no longer prove everyone finishes, so the circle has become possible. In five-year-old words: unsafe means the playground gate was left open — someone COULD run out; deadlock means someone already ran out and is stuck. The Banker is an avoidance engine — it refuses the grant that would land the system in the stuck state, which is why chapter 5 keeps detection (the circle has formed; unwind it or kill a victim) separate from avoidance (never let it form). Price the cousin’s lesson exactly: (0,1) is not a deadlock; it is the state the Banker refuses to enter.',
  },
  {
    kind: 'para',
    text: 'Banker’s tables arrive at the examination in three costumes. Costume one: compute the Need column — the free marks, one subtraction per process. Costume two: find a safe sequence, or prove none exists — the walk, this cousin’s P2 → P3 → P1 being the model witness. Costume three: answer the grant question — a process requests units; should the Banker say yes? The grant question is the walk in disguise — apply the grant tentatively (Alloc up, Available down, Need down by the same amount), re-walk the result, and grant only if the resulting state is still safe. The unsafe cousin is that costume’s warning shot: with the pool at (0,1) and these Needs, no walk exists at all, so the grant that empties the pool that far is the grant the Banker refuses.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Banker’s algorithm', def: 'the deadlock-avoidance engine: grant a request only if the resulting state is safe — only if some order lets every process run to completion. Look before you lend.' },
      { term: 'safe state', def: 'a state from which at least one completing order exists — a state the system can promise to get everyone out of; the safety sequence is the witness, and any valid witness proves the point.' },
      { term: 'safety sequence', def: 'an order in which every process, taking its full Need, still finishes and releases everything — P2 → P3 → P1 is this cousin’s pinned witness.' },
      { term: 'unsafe state', def: 'no completing order exists — the table cannot promise that every process finishes; a lost guarantee, not yet a deadlock.' },
      { term: 'Need', def: 'Max − Alloc, computed coordinate by coordinate — what the process can still ask for: its claim on the free pool.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: banker’s tables',
    text: 'The marks come as the Need subtraction (Max − Alloc, coordinate-wise), the safe sequence (walk the fit test; any valid witness earns the verdict), and the unsafe verdict (no first candidate — the stuck state). Served by chapter 5: the four conditions are the theory the walk stands on, and the walk is the avoidance engine that keeps those conditions from ever closing into a circle. The census pins this cousin’s numbers — Alloc, Max, Need, Available (3,3), the walk to (8,7), the (0,1) cousin with no first candidate — so that every one of those marks can be rehearsed on a table you can verify by hand.',
  },
  {
    kind: 'para',
    text: 'Two crafts down, two to go — and the third is the smallest engine in the book. Two memory numbers and a hit rate: the translation machinery of chapter 6, priced per reference. The examination calls the family fault arithmetic, because the same weighted-path engine prices page-fault service as well. Our instance is the effective-access-time cousin, and it is fumbled at speed more often than the Banker’s walk itself.',
  },
  { kind: 'heading', text: 'The EAT Cousin and the Fork Count' },
  {
    kind: 'para',
    text: 'Chapter 6 built the translation path: every memory reference a process issues must first be translated — virtual page number to physical frame — and that costs time. The **TLB** is the small, fast cache of recent translations, and it makes the lookup cheap when it hits. The craft prices that path. Given the TLB lookup time, the memory access time and a hit rate, compute the effective access time — the average cost of one translated reference. The cousin’s numbers: TLB lookup 20 ns, memory access 100 ns, hit rate 80 percent.',
  },
  {
    kind: 'para',
    text: 'Two paths price one reference. The hit path is the shortcut; the miss path is the long road. On a HIT — probability 0.8 — the translation is already in the TLB: consult the TLB (20 ns), then fetch the data from memory (100 ns); the hit path costs 20 + 100 = 120 ns. On a MISS — probability 0.2 — the TLB is consulted and misses (20 ns), the page-table entry must be fetched from memory (100 ns), and only then can the data itself be fetched (another 100 ns); the miss path costs 20 + 100 + 100 = 220 ns. The miss path is exactly the hit path plus one extra memory trip, and that extra trip is the whole price of missing.',
  },
  {
    kind: 'equation',
    latex: '\\text{EAT} = 0.8 \\times (20 + 100) + 0.2 \\times (20 + 100 + 100) = 0.8 \\times 120 + 0.2 \\times 220 = 96 + 44 = 140\\ \\text{ns}',
    note: 'The hit path is one TLB consult plus one memory trip (120 ns); the miss path adds the page-table fetch — a second memory trip (220 ns); the weights are the hit rate and its complement.',
  },
  {
    kind: 'formula',
    name: 'Effective access time (EAT)',
    latex: '\\text{EAT} = h \\times (t_{\\text{TLB}} + t_{\\text{mem}}) + (1 - h) \\times (t_{\\text{TLB}} + 2 \\times t_{\\text{mem}})',
    note: 'with h the hit rate — here 0.8, with 20 ns and 100 ns giving 96 + 44 = 140 ns. The same engine prices page-fault service: put the fault-service time in the miss term and weight by the fault rate.',
  },
  {
    kind: 'para',
    text: 'Weight and add: EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns. Read the price back. At an 80 percent hit rate, translation adds 40 ns to the raw 100-ns access — two-fifths of an untranslated reference, spent just finding out where to go. The distractors are the paths themselves: 120 is the hit path priced alone, 220 the miss path alone, 170 the unweighted mean of the two, 96 the weighted hit term left unfinished. Only the full weighting lands at 140, and the census pins it there.',
  },
  {
    kind: 'para',
    text: 'The fourth craft is chapter 2 at its most countable. It is a doubling game. A process calls fork(), and the kernel clones it — one process becomes two, a parent and a child, each then executing the code that follows the call. When EVERY surviving process executes each remaining fork, the count doubles per call: 1 → 2 → 4 → 8 → 16. Four forks therefore leave $2^{4} = 16$ processes alive. Now split them: 15 children and exactly 1 original. Every process in the final tree except the root was created by some fork along the way, which is why the children count is $2^{4} - 1$.',
  },
  {
    kind: 'para',
    text: 'The trap is the discipline the count silently assumes: no wait() that parks a parent, no exec() that replaces a child’s image, no early exit — every survivor forks on. Break any leg of that discipline and the doubling collapses. A parent that waits after its first fork sits out the remaining calls, and the tree becomes a chain. An execed child stops multiplying even though its process entry survives. The examination’s variants are exactly such broken legs, and the defense never changes: redraw the tree level by level and count the leaves — never recite $2^{n}$ at a question that has quietly stopped being a pure cascade.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Count the fork tree.',
    steps: [
      'Take the original process — one — and the discipline of the cascade: every process alive executes each remaining fork call; no waits, no execs, no early exits.',
      'So, grow the tree level by level: after fork 1 there are 2 processes; after fork 2, 4; after fork 3, 8; after fork 4, 16 — the count doubles per call because every survivor splits.',
      'Now, read the total as a power: $2^{4} = 16$ processes alive when the cascade ends.',
      'Check the children census: every process except the original was created by some fork along the way, so the children number $16 - 1 = 15$, each a child of the process that forked it.',
      'Hence the two numbers the examination wants — 16 processes, 15 children plus the 1 original — and the discipline that earns them: the tree, redrawn level by level, never a formula recited blind.',
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'effective access time (EAT)', def: 'the weighted average cost of one translated memory reference — the hit path and the miss path, each priced by how often it happens.' },
      { term: 'TLB hit ratio', def: 'the fraction of references whose translation is found in the TLB — the weight h that prices the two paths, 0.8 here.' },
      { term: 'fork count', def: 'the process census after a pure cascade of n fork calls, every survivor forking on: $2^{n}$ processes, of which $2^{n} - 1$ are children.' },
    ],
  },
  {
    kind: 'para',
    text: 'Four cousins fielded. What remains is the method itself — why the examination returns to exactly these four shapes, how each is priced cold in ninety seconds, and where every classic distractor hides. That is the census as method, and it opens the last third of this lesson.',
  },
]

// ---------------------------------------------------------------------------
// 102 part part-os102-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.2, part c — the census as method; the doorstep; quiz + exercises ====================
// Figure builders: THE EAT PANEL (hit path against miss path, the weighted verdict) and
// THE FORK TREE (four doublings to 16 processes, 15 children + the 1 original) — both used in
// the exercises below — and THE STUCK-STATE PANEL (Available (0,1), no first candidate).

function os102EatPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const box = (x: number, y: number, w: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="32" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.4"/>
  <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${halo} ${F}>${label}</text>`
  const link = (x1: number, x2: number, y: number) =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="#7c3aed" stroke-width="1.8"/>
  <path d="M ${x2} ${y} L ${x2 - 10} ${y - 5} L ${x2 - 10} ${y + 5} Z" fill="#7c3aed"/>`
  return `<svg viewBox="0 0 760 386" role="img" aria-label="The EAT panel. The hit path, probability 0.8: TLB lookup 20 ns plus one memory access 100 ns, equaling 120 ns. The miss path, probability 0.2: TLB lookup 20 ns, then the page-table fetch from memory 100 ns, then the data fetch 100 ns, equaling 220 ns. The verdict: EAT = 0.8 times 120 plus 0.2 times 220 = 96 plus 44 = 140 ns — 40 ns above the raw 100-ns access." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE EAT COUSIN — TWO PATHS, ONE WEIGHTED PRICE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>TLB lookup 20 ns · memory access 100 ns · hit rate 80%</text>

  <rect x="24" y="58" width="712" height="104" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="40" y="80" font-size="11" font-weight="700" fill="#1e293b" ${F}>THE HIT PATH — probability 0.8</text>
  ${box(40, 92, 150, 'TLB lookup · 20 ns', '#2563eb')}
  ${link(192, 222, 108)}
  ${box(224, 92, 170, 'memory access · 100 ns', '#2563eb')}
  <text x="412" y="112" font-size="12" font-weight="700" fill="#7c3aed" ${F}>= 120 ns</text>
  <text x="40" y="150" font-size="9.5" fill="#334155" ${F}>one TLB consult + one memory fetch for the data — the translation was cached</text>

  <rect x="24" y="174" width="712" height="122" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="40" y="196" font-size="11" font-weight="700" fill="#1e293b" ${F}>THE MISS PATH — probability 0.2</text>
  ${box(40, 208, 150, 'TLB lookup · 20 ns', '#d97706')}
  ${link(192, 222, 224)}
  ${box(224, 208, 190, 'page-table fetch · 100 ns', '#d97706')}
  ${link(416, 446, 224)}
  ${box(450, 208, 170, 'the data fetch · 100 ns', '#d97706')}
  <text x="636" y="228" font-size="12" font-weight="700" fill="#7c3aed" ${F}>= 220 ns</text>
  <text x="40" y="270" font-size="9.5" fill="#334155" ${F}>the TLB misses, so the page-table entry is fetched from memory BEFORE the data — two memory trips</text>

  <rect x="24" y="310" width="712" height="68" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="380" y="338" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns</text>
  <text x="380" y="360" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the weighted price of translation at an 80% hit rate — 40 ns above the raw 100-ns access</text>
</svg>`
}

function os102ForkTreeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const levelY = [64, 128, 192, 256, 320]
  const xs: number[][] = []
  for (let d = 0; d <= 4; d++) {
    const n = 1 << d
    const step = 600 / n
    const row: number[] = []
    for (let j = 0; j < n; j++) row.push(150 + (j + 0.5) * step)
    xs.push(row)
  }
  const edges: string[] = []
  for (let d = 0; d < 4; d++) {
    for (let j = 0; j < xs[d].length; j++) {
      for (const c of [2 * j, 2 * j + 1]) {
        edges.push(
          `<line x1="${xs[d][j]}" y1="${levelY[d] + 7}" x2="${xs[d + 1][c]}" y2="${levelY[d + 1] - 7}" stroke="#d97706" stroke-width="1"/>`
        )
      }
    }
  }
  const nodes: string[] = [`<circle cx="${xs[0][0]}" cy="${levelY[0]}" r="8" fill="#2563eb"/>`]
  for (let d = 1; d <= 3; d++)
    for (const x of xs[d])
      nodes.push(`<circle cx="${x}" cy="${levelY[d]}" r="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>`)
  for (const x of xs[4])
    nodes.push(`<circle cx="${x}" cy="${levelY[4]}" r="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>`)
  const labels = ['start — 1 process', 'after fork 1 — 2', 'after fork 2 — 4', 'after fork 3 — 8', 'after fork 4 — 16']
  const levelLabels = labels
    .map((t, d) => `<text x="24" y="${levelY[d] + 3.5}" font-size="9.5" fill="#334155" font-weight="600" ${F}>${t}</text>`)
    .join('\n  ')
  return `<svg viewBox="0 0 760 412" role="img" aria-label="The fork tree: one original process at the root; the count doubles per fork — after fork 1 there are 2 processes, after fork 2 there are 4, after fork 3 there are 8, after fork 4 there are 16 — so four forks leave 16 processes: 15 children plus the 1 original, every survivor having executed each remaining call." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE FORK TREE — FOUR FORKS, SIXTEEN PROCESSES</text>
  <text x="450" y="46" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b" ${F}>the original</text>
  ${levelLabels}
  ${edges.join('\n  ')}
  ${nodes.join('\n  ')}
  <rect x="24" y="348" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="372" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${F}>THE COUNT — 4 forks → 2⁴ = 16 processes: 15 children + the 1 original</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>every surviving process executes each remaining fork — chapter 2’s PCB census, repriced cold</text>
</svg>`
}

function os102StuckStateSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    { p: 'P1', why: 'Need (7, 4) against Available (0, 1) — R1: 7 &gt; 0 · R2: 4 &gt; 1' },
    { p: 'P2', why: 'Need (1, 2) against Available (0, 1) — R1: 1 &gt; 0 · R2: 2 &gt; 1' },
    { p: 'P3', why: 'Need (1, 1) against Available (0, 1) — R1: 1 &gt; 0 · R2: 1 ≤ 1 fits' },
  ]
  const cards = rows
    .map(
      (r, i) => `<rect x="24" y="${60 + i * 60}" width="712" height="52" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="36" y="${70 + i * 60}" width="46" height="32" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="59" y="${91 + i * 60}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${F}>${r.p}</text>
  <text x="100" y="${91 + i * 60}" font-size="10" fill="#1e293b" ${F}>${r.why}</text>
  <text x="724" y="${91 + i * 60}" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626" ${F}>CANNOT finish</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The stuck state: with the same Needs P1 (7,4), P2 (1,2), P3 (1,1) but Available (0,1), every process fails the fit test — P1 fails both coordinates, P2 fails both, P3 fits R2 but fails R1 — so there is no first candidate and the safety walk halts before it starts; the verdict is unsafe, not yet deadlock." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE STUCK STATE — AVAILABLE (0, 1), NO FIRST CANDIDATE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the same table — Need P1 (7,4) · P2 (1,2) · P3 (1,1) — but the free pool is (0, 1), not (3, 3)</text>
  ${cards}
  <rect x="24" y="248" width="712" height="84" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
  <text x="380" y="276" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>NO FIRST CANDIDATE — the safety walk halts before it starts</text>
  <text x="380" y="298" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the fit test is a CONJUNCTION: a process needs BOTH coordinates to fit, and none of the three clears R1</text>
  <text x="380" y="320" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>unsafe is not yet deadlock — it means the state could deadlock; avoidance refuses the grant that lands here</text>
</svg>`
}

export const blocks102c: Block[] = [
  { kind: 'heading', text: 'The Census as Method' },
  {
    kind: 'para',
    text: 'Four cousins, four verdicts — now the method behind choosing them. Of everything ten chapters built, why do exactly these four crafts carry the examination’s numerical weight? Because they compress. Each one takes a chapter’s machinery and squashes it into a procedure that fits in ninety seconds and lands on one checkable number. The trace prices a scheduler. The walk prices the deadlock machinery. The weighted paths price the memory hierarchy. The tree prices the process model. Checkability is the point — a mark scheme can verify 9.5 or 140 ns, so the GATE CSE S8 paper returns to these four shapes year after year under fresh paint.',
  },
  {
    kind: 'table',
    caption: 'The census map — four crafts, four chapter engines, four verdicts to price cold.',
    head: ['the craft', 'the chapter engine', 'the verdict to price'],
    rows: [
      ['Gantt traces', 'ch.3 — the criteria panel and the trace', 'SJF average wait 9.5 against FCFS 13.5 — the gap 4.0, the saving 16 wait-seconds'],
      ['banker’s tables', 'ch.5 — the four conditions and the Banker walk', 'the witness P2 → P3 → P1, Work ending (8,7) = (3,3) + (5,4) — SAFE'],
      ['fault arithmetic', 'ch.6 — the page-table walk and the TLB arithmetic', 'EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns'],
      ['fork counting', 'ch.2 — fork, exec, wait and the PCB census', '$2^{4} = 16$ processes — 15 children + the 1 original'],
    ],
  },
  {
    kind: 'para',
    text: 'Here are the ninety-second recipes, one per craft — short enough to hold in your head under exam pressure, complete enough to finish inside the clock:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Gantt, ninety seconds: fix the order (arrival, or sort by burst), draw the trace block by block, read each wait off the START of its own block, add the burst for the turnaround, average both columns — the verdict is the comparison.',
      'Banker, ninety seconds: subtract Need first — Max minus Alloc, coordinate by coordinate — then walk: Work starts at Available, take any process whose Need fits BOTH coordinates, pour its Alloc back, repeat; SAFE with a witness sequence, UNSAFE when no first candidate exists.',
      'Fault arithmetic, ninety seconds: price the hit path (TLB plus one memory trip), price the miss path (TLB plus two trips, the page-table fetch between them), weight by the hit rate and its complement, add the products.',
      'Fork count, ninety seconds: confirm the discipline — every survivor forks on, no waits, no execs — then double per call: $2^{n}$ processes, $2^{n} - 1$ children.',
    ],
  },
  {
    kind: 'para',
    text: 'Each craft also owns a family of distractors, and the census collects them in one place. Learn the traps as shapes, not as specific wrong numbers. The examination repaints them every year — the shapes are what repeat.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The distractor census, one line per craft',
    text: 'GANTT — the wait/turnaround swap (13.5 against 23, 9.5 against 19); the total against the average (16 saved wait-seconds, 4.0 per job); the response-time ghost. BANKER — testing Max where Need belongs: against Maxes, P3’s (4,4) fails the opening pool (3,3) and even the post-P2 (5,3), so a perfectly safe cousin gets mis-declared unsafe; and the unsafe-equals-deadlocked confusion. EAT — the two raw paths (120, 220), the unweighted mean (170), the half-finished weighting (96). FORK — 16 against 15, and the one-child-per-fork miscount (5) that forgets every survivor forks on.',
  },
  {
    kind: 'para',
    text: 'The census is not examination preparation; it is the book’s proof of purchase. Chapter 3 taught the criteria panel as theory; here the panel computed 13.5 against 9.5. Chapter 5 taught the four conditions as dangers; here the walk turned them into a ledger that either ends at (8,7) or refuses to start. Chapter 6 taught translation as machinery; here the machinery priced itself at 140 ns. Chapter 2 taught fork as a system call; here the call became a tree with sixteen leaves. That is what understanding an engine has meant all along. Not that you can visit it, but that you can RUN it — cold, on numbers you have never seen, in ninety seconds.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census is the payoff',
    text: 'Lesson 10.1 walked the one-page ladder and named each chapter’s flagship mechanism beside its station. This lesson is the same walk priced — each mechanism asked to compute on demand. A reader who can draw the trace, walk the table, weight the paths and count the tree holds the whole machine room in reflex. That was the point of ten chapters. And it is the honest difference between having read an operating-systems book and having learned one.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The craft census closes the machine room’s accounts. Ten chapters built the manager. 10.1 mapped it boot to guard. This lesson priced its engines. What remains is the door. Lesson 10.3 steps through it, onto the doorsteps the shelf has been promising: Distributed Systems, where the manager’s problems — naming, communication, the migration trio, the design issues — meet the network; and Cloud Computing, where the manager itself is rented at scale. The IaaS/PaaS/SaaS theory belongs to the Cloud Computing book by the shelf’s own division of labor — declared here, not duplicated. Before that door opens, this chapter wants the machine room left tidy: every engine able to run cold, every number able to prove itself.',
  },
  {
    kind: 'para',
    text: 'The GATE lens, one last time, in the sharpest form this lesson owns: the four numerical types ARE the GATE CSE S8 paper’s operating-systems section. Gantt traces — chapter 3’s criteria panel and trace. Banker’s tables — chapter 5’s four conditions and walk. Fault arithmetic — chapter 6’s translation walk and TLB arithmetic. Fork counts — chapter 2’s fork, exec, wait and PCB census. When the paper hands you numbers, it is handing you one of these four engines wearing a fresh coat of paint. Price it cold, in ninety seconds, the way four cousins have just been priced — and then step through the door into 10.3, where the machines finally talk to each other.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: carry the census into the hall',
    text: 'Four crafts, four pinned verdicts, four engines behind them: the trace (13.5 against 9.5, the gap 4.0), the walk (P2 → P3 → P1 ending (8,7) SAFE; the (0,1) cousin stuck with no first candidate), the weighting (140 ns), the tree (16 processes, 15 children). Every one of these numbers is reproducible from the table or workload in under a minute — which is the whole point of pricing cold: the pin is the check, and the check is the confidence.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The census workload — W burst 10, X burst 4, Y burst 16, Z burst 8, all arriving at 0 — is run under shortest-job-first. What is the average waiting time?',
        options: [
          '9.5 seconds — the SJF waits [0, 4, 12, 22] sum to 38, divided by 4 jobs',
          '13.5 seconds — the FCFS average wait, carried over by habit',
          '19 seconds — the SJF average turnaround time, not the average wait',
          '23 seconds — the FCFS average turnaround time',
          '14.5 seconds — the mean of the two schedules’ average waits',
        ],
        answer: 0,
        explain: 'Run SJF and the order is X, Z, W, Y: X waits 0, Z waits 4, W waits 4 + 8 = 12, Y waits 4 + 8 + 10 = 22. That is 38 wait-seconds over 4 jobs, an average of 9.5 — so the first option is right. Option 1 quotes FCFS, where the waits [0, 10, 14, 30] average 13.5; it answers a different policy. Option 2 quotes this schedule’s average TURNAROUND — wait plus burst, [4, 12, 22, 38], averaging 19 — the classic wait/turnaround swap. Option 3 is the FCFS average turnaround, doubly wrong in policy and column. Option 4 averages the two schedules’ averages — (13.5 + 9.5) ÷ 2 = 14.5 — a number no engine computes. The schedule in force is the schedule you average.',
      },
      {
        q: 'The Banker’s cousin — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Available (3,3). Which of the following is a valid safety sequence?',
        options: [
          'P1 → P2 → P3 — the table order, and table order is always safe',
          'P3 → P1 → P2 — the smallest Need goes first, then the largest',
          'P2 → P1 → P3 — once P2 releases, the pool covers P1',
          'P2 → P3 → P1 — Needs (1,2), (1,1), (7,4) clear in turn, and Work ends at (8,7), the system total',
          'No safety sequence exists — with Available (3,3) the state is unsafe',
        ],
        answer: 3,
        explain: 'The Needs are P1 (7,4), P2 (1,2), P3 (1,1). Walk P2 first: (1,2) fits (3,3), so Work becomes (3,3) + (2,0) = (5,3). Then P3: (1,1) fits, and Work becomes (5,3) + (3,3) = (8,6). Then P1: (7,4) fits (8,6), and Work ends at (8,7) — the system total. So P2 → P3 → P1 is a witness, and option 3 is right. Option 0 fails at its first step: P1’s Need (7,4) exceeds (3,3) on R1, so no walk can open with P1. Option 1 opens legally with P3 — Work becomes (6,6) — but P1’s (7,4) still fails there (7 > 6), so the order dies at its second step. Option 2 fails after its legal P2 opening: Work (5,3) against P1’s (7,4) fails on R1 (7 > 5). Option 4 flips the verdict — the state is safe precisely because a completing order exists; it is the (0,1) cousin that has no sequence at all.',
      },
      {
        q: 'A memory system prices translation: TLB lookup 20 ns, memory access 100 ns, TLB hit rate 80%. What is the effective access time?',
        options: [
          '120 ns — the hit path, which is what 80% of references cost',
          '220 ns — the miss path, priced to be safe',
          '140 ns — 0.8 × 120 + 0.2 × 220 = 96 + 44',
          '96 ns — 0.8 × 120, the weighted hit term',
          '170 ns — the unweighted mean of the two paths, (120 + 220) ÷ 2',
        ],
        answer: 2,
        explain: 'The hit path is 20 + 100 = 120 ns — one TLB consult, one memory trip. The miss path is 20 + 100 + 100 = 220 ns — the consult misses, the page-table entry costs a memory trip, then the data costs another. Weighted: 0.8 × 120 = 96 and 0.2 × 220 = 44, so EAT = 96 + 44 = 140 ns — option 2. Option 0 prices only the hit path — the 80% majority — and ignores the 20% that pays 220; an average must carry both crowds. Option 1 prices only the miss path, the mirror error. Option 3 stops at the hit term and forgets to add the miss term 44 — a half-finished weighting. Option 4 averages the two paths WITHOUT their probabilities — (120 + 220) ÷ 2 = 170 — which would be correct only at a 50% hit rate, not 80%.',
      },
      {
        q: 'One original process executes a pure cascade of four fork() calls — every process alive executes each remaining call, with no wait() and no exec(). How many processes exist at the end, and how many are children?',
        options: [
          '5 processes — one child per fork, plus the original',
          '16 processes — 15 children plus the 1 original',
          '8 processes — 7 children plus the original',
          '32 processes — the count doubles once per fork past the first',
          '16 processes — all 16 of them children of the original',
        ],
        answer: 1,
        explain: 'Every survivor forks on, so the count doubles per call: 1 → 2 → 4 → 8 → 16. After four forks, $2^{4} = 16$ processes exist, and exactly 1 of them is the original — so 15 are children, which is option 1. Option 0 assumes only the original forks, one child per call — the classic miscount; after the first fork there are always two processes running the second call. Option 2 stops one doubling short — that is three forks, $2^{3} = 8$. Option 3 over-doubles — 32 would need five doublings, and there are only four calls. Option 4 gets the total right but the census wrong: the original is nobody’s child, so the children number $16 - 1 = 15$, never 16.',
      },
      {
        q: 'The unsafe cousin holds the same table — Need P1 (7,4), P2 (1,2), P3 (1,1) — but Available is (0,1) instead of (3,3). What does the safety walk find?',
        options: [
          'P3 can finish first — its Need (1,1) fits (0,1) coordinate by coordinate',
          'P2 can finish first — its Need (1,2) fits, because one R2 unit is free',
          'P1 can finish first — the largest holder drains back and refills the pool',
          'The walk reorders to P3 → P2 → P1 and completes anyway — safety needs only SOME order',
          'No process can finish first — the state is stuck, and the verdict is unsafe',
        ],
        answer: 4,
        explain: 'Test every Need against (0,1). P1’s (7,4) fails both coordinates (7 > 0 and 4 > 1). P2’s (1,2) fails both (1 > 0 and 2 > 1). P3’s (1,1) fits R2 (1 ≤ 1) but fails R1 (1 > 0) — and the fit test is a conjunction, so one failed coordinate kills the whole test. No process qualifies. The walk halts before it starts — the stuck state — and option 4 is right. Option 0 checks only the R2 coordinate of P3’s Need; R1 has zero units free and P3 needs one. Option 1 makes the same single-coordinate mistake for P2, whose Need fails R1 as well. Option 2 invents a largest-holder-first rule — no such rule exists; the walk tests Need against Available and nothing else. Option 3 confuses this state with the safe cousin, where reordering to P3 → P2 → P1 genuinely completes; here no FIRST candidate exists, so no order exists at all.',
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
            q: 'Price the Gantt cousin cold: the workload W 10, X 4, Y 16, Z 8 arrives together at 0. Give both orders, all four waiting times and turnarounds in each, both averages, and the savings SJF buys.',
            solution: [
              'Take the workload and the two orders the census pins: FCFS drains the arrival order W, X, Y, Z; SJF sorts by burst into X, Z, W, Y.',
              'So, draw the FCFS trace — W owns 0 to 10, X runs 10 to 14, Y runs 14 to 30, Z runs 30 to 38 — and read each wait off the start of its own block: [0, 10, 14, 30].',
              'Now, draw the SJF trace — X owns 0 to 4, Z runs 4 to 12, W runs 12 to 22, Y runs 22 to 38 — and read the waits again: [0, 4, 12, 22].',
              'Check the turnarounds, each wait plus its own burst: FCFS [10, 14, 30, 38]; SJF [4, 12, 22, 38] — and notice Y finishes at 38 under both orders.',
              'Now, average both columns: FCFS 54 ÷ 4 = 13.5 wait and 92 ÷ 4 = 23 turnaround; SJF 38 ÷ 4 = 9.5 and 76 ÷ 4 = 19.',
              'Hence the savings: SJF saves 54 − 38 = 16 wait-seconds — the average-wait gap 13.5 − 9.5 = 4.0 seconds per job, with the turnaround average falling 23 → 19.',
            ],
            answer: 'FCFS — waits [0, 10, 14, 30], turnarounds [10, 14, 30, 38], averages 13.5 / 23 · SJF — waits [0, 4, 12, 22], turnarounds [4, 12, 22, 38], averages 9.5 / 19 · SJF saves 16 wait-seconds, the gap 4.0',
          },
          {
            q: 'A single original process runs a pure cascade of four fork() calls — every process alive executes each remaining call, with no wait() and no exec(). How many processes exist at the end, and how many of them are children? Draw the tree.',
            solution: [
              'Take the discipline first: every surviving process executes each remaining fork — no waits, no execs, no early exits — so the tree fills completely and the count doubles per call.',
              'So, grow the tree level by level: 1 process before any fork; 2 after fork 1; 4 after fork 2; 8 after fork 3; 16 after fork 4.',
              'Now, read the total as a power: $2^{4} = 16$ processes alive when the cascade ends.',
              'Check the children census: every process except the original was created by some fork along the way, so the children number $16 - 1 = 15$.',
              'Hence the two numbers the census pins — 16 processes, 15 children plus the 1 original — and the figure is the tree itself, drawn level by level.',
            ],
            answer: '$2^{4} = 16$ processes — 15 children + the 1 original',
            figures: [
              {
                caption: 'The fork tree: the original at the root, the count doubling per fork — 1, 2, 4, 8, 16 — so four forks leave 16 processes: 15 children plus the 1 original, every survivor having executed each remaining call.',
                svg: os102ForkTreeSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the Banker’s cousin cold: Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Available (3,3). Compute Need, find a safe sequence, and prove the walk ends at the system total.',
            solution: [
              'Take the Need column first — Max minus Alloc, coordinate by coordinate: P1 (7,5) − (0,1) = (7,4); P2 (3,2) − (2,0) = (1,2); P3 (4,4) − (3,3) = (1,1).',
              'So, set Work = Available = (3,3) and hunt the first candidate: P1 fails (7 > 3 on R1); P2 fits (1 ≤ 3 and 2 ≤ 3); P3 fits (1 ≤ 3 and 1 ≤ 3) — take P2 first.',
              'Now, let P2 finish and release its Alloc (2,0): Work = (3,3) + (2,0) = (5,3).',
              'Check the survivors: P1 still fails (7 > 5 on R1); P3’s (1,1) fits, so P3 finishes and releases (3,3): Work = (5,3) + (3,3) = (8,6).',
              'Now, the last test: P1’s Need (7,4) fits (8,6) — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes and releases (0,1): Work = (8,6) + (0,1) = (8,7).',
              'Hence the verdict: SAFE, witnessed by P2 → P3 → P1, with Work ending at (8,7) — exactly the system total, Available (3,3) plus the alloc sum (5,4).',
            ],
            answer: 'Need P1 (7,4) · P2 (1,2) · P3 (1,1) — the safe sequence P2 → P3 → P1, Work ending (8,7) = (3,3) + (5,4) — SAFE',
          },
          {
            q: 'The unsafe cousin: the SAME table, but Available is (0,1) instead of (3,3). Show why no first candidate exists, and state exactly what the verdict means.',
            solution: [
              'Take the same Need column — P1 (7,4), P2 (1,2), P3 (1,1) — and the shrunk pool (0,1): zero units of R1, one of R2.',
              'So, test P1: Need (7,4) against (0,1) — 7 > 0 on R1 and 4 > 1 on R2; both coordinates fail, no.',
              'Now, test P2: Need (1,2) — 1 > 0 on R1 and 2 > 1 on R2; both fail, no.',
              'Check P3: Need (1,1) — R2 fits (1 ≤ 1) but R1 fails (1 > 0); the fit test is a conjunction, and one failed coordinate kills it — no.',
              'Hence no first candidate: the walk halts before it starts — the stuck state — and the verdict is UNSAFE; not a deadlock yet, but the guarantee is gone, and the avoidance discipline refuses whatever grant would have landed the system here.',
            ],
            answer: 'no process’s Need fits (0,1) — P1 (7,4), P2 (1,2) and P3 (1,1) all fail on R1 — UNSAFE: the stuck state, no first candidate',
            figures: [
              {
                caption: 'The stuck state, priced row by row: against Available (0,1), P1’s Need (7,4) fails both coordinates, P2’s (1,2) fails both, and P3’s (1,1) fits R2 (1 ≤ 1) but fails R1 (1 > 0) — no first candidate, the walk halts before it starts.',
                svg: os102StuckStateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the EAT cousin cold: TLB lookup 20 ns, memory access 100 ns, hit rate 80%. Give both path prices, the weighting, and the verdict — then read the verdict back against the raw access.',
            solution: [
              'Take the hit path first: the translation is in the TLB — one lookup (20 ns) plus one memory fetch for the data (100 ns) = 120 ns.',
              'So, price the miss path: the lookup misses (20 ns), the page-table entry must be fetched from memory (100 ns), and only then the data (another 100 ns) = 220 ns — the hit path plus one extra memory trip.',
              'Now, weight by the rates: hit 0.8 × 120 = 96 ns; miss 0.2 × 220 = 44 ns.',
              'Check the sum: EAT = 96 + 44 = 140 ns.',
              'Hence the reading: at an 80% hit rate, translation costs 40 ns over the raw 100-ns access — the figure prices both paths and the weighting in one panel.',
            ],
            answer: 'EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns — 40 ns above the raw 100-ns access',
            figures: [
              {
                caption: 'The EAT panel: the hit path — TLB 20 ns plus one memory access 100 ns = 120 ns at probability 0.8 — against the miss path — TLB 20 ns, page-table fetch 100 ns, data fetch 100 ns = 220 ns at probability 0.2; the verdict band: EAT = 96 + 44 = 140 ns.',
                svg: os102EatPanelSvg(),
              },
            ],
          },
          {
            q: 'The examiner’s ninety seconds, four times over: state the four pinned verdicts cold — the Gantt cousin, the Banker’s cousin, the EAT cousin and the fork count — one line each, with the check that proves it.',
            solution: [
              'Take the Gantt cousin: order X, Z, W, Y for SJF — the waits [0, 4, 12, 22] sum to 38, so the average wait is 9.5 against FCFS’s 13.5; the check: the gap is 4.0 per job and the total saving 16 wait-seconds.',
              'So, the Banker’s cousin: Need (7,4), (1,2), (1,1) against Available (3,3) — the walk P2 → P3 → P1 with Work (5,3), then (8,6), then (8,7); the check: (8,7) equals the system total (3,3) + (5,4), so SAFE.',
              'Now, the EAT cousin: hit path 120 ns, miss path 220 ns, weighted 0.8 × 120 + 0.2 × 220; the check: 96 + 44 = 140 ns.',
              'Check the fork count: the cascade doubles 1 → 2 → 4 → 8 → 16; the check: $16 - 1 = 15$ children beside the 1 original.',
              'Hence the census in four lines — 9.5 against 13.5; P2 → P3 → P1 ending (8,7), SAFE; 140 ns; 16 processes, 15 children — each verdict carrying its own one-line proof, which is what pricing cold means.',
            ],
            answer: 'Gantt 9.5 vs 13.5 (gap 4.0, saving 16 wait-seconds) · Banker P2 → P3 → P1 → (8,7) SAFE · EAT 140 ns · fork 16 processes, 15 children',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 103 part part-os103-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.3, part a — the door out, the three advantages, the wire ====================
// Figure builder: THE DOORSTEP MAP — one machine’s manager against the networked many: the definition
// census (LOCAL against REMOTE), the node-configuration census (client-server · peer-to-peer · hybrid),
// and the doorsteps band. Used in this part.

function os103DoorstepMapSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400', anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const wtext = (x: number, y: number, t: string, size: number, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="#ffffff" ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  return `<svg viewBox="0 0 760 624" role="img" aria-label="The doorstep map: on the left THIS NODE — one machine holding the kernel this book built plus its own CPU, memory, files and devices, all LOCAL; across a communication network (no shared memory, no shared clock) sit sites B, C and D, each running its own kernel, memory and clock — the rest and their resources are REMOTE. The middle row gives the node-configuration census: client-server (one node holds the resource, the client asks to use it), peer-to-peer (equal peers, each both serving and requesting), and hybrid (both patterns in one system). The lower bands state the definition census — loosely coupled nodes interconnected by a communication network — and the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them at scale, and the case studies continue on the Drive." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE DOORSTEP MAP — ONE MANAGER, MANY MACHINES</text>

  <!-- left: the one node, everything LOCAL -->
  <rect x="24" y="52" width="252" height="204" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(150, 74, 'THIS NODE', 11, '#1e293b', '700')}
  ${dtext(150, 90, 'the manager of one machine', 9.5, '#334155')}
  <rect x="54" y="100" width="192" height="42" rx="6" fill="#2563eb"/>
  ${wtext(150, 117, 'the kernel', 10.5, '700')}
  ${wtext(150, 132, 'the manager this book built', 9.5)}
  <rect x="54" y="152" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(98, 173, 'its CPU', 9.5, '#1e293b')}
  <rect x="150" y="152" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 173, 'its memory', 9.5, '#1e293b')}
  <rect x="54" y="194" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(98, 215, 'its files', 9.5, '#1e293b')}
  <rect x="150" y="194" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 215, 'its devices', 9.5, '#1e293b')}
  ${dtext(150, 246, 'its own resources = LOCAL', 10.5, '#7c3aed', '700')}

  <!-- middle: the communication network -->
  <line x1="276" y1="154" x2="316" y2="154" stroke="#d97706" stroke-width="1.6"/>
  ${head(282, 154, -1, 0, '#d97706')}
  ${head(310, 154, 1, 0, '#d97706')}
  <line x1="444" y1="154" x2="484" y2="154" stroke="#d97706" stroke-width="1.6"/>
  ${head(450, 154, -1, 0, '#d97706')}
  ${head(478, 154, 1, 0, '#d97706')}
  <rect x="316" y="126" width="128" height="56" rx="28" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 148, 'the communication', 10, '#1e293b')}
  ${dtext(380, 164, 'network', 10, '#1e293b')}
  ${dtext(380, 196, 'no shared memory,', 9.5, '#334155')}
  ${dtext(380, 210, 'no shared clock', 9.5, '#334155')}
  ${dtext(380, 224, 'messages do all the work', 9.5, '#334155')}

  <!-- right: the many, everything REMOTE -->
  <rect x="484" y="52" width="252" height="204" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(610, 74, 'THE MANY', 11, '#1e293b', '700')}
  ${dtext(610, 90, 'sites B, C, D — the networked rest', 9.5, '#334155')}
  <rect x="500" y="100" width="72" height="72" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(536, 116, 'site B', 10, '#1e293b', '700')}
  <rect x="510" y="124" width="52" height="16" fill="#2563eb"/>
  ${wtext(536, 136, 'kernel', 9.5)}
  ${dtext(536, 156, 'resources', 9.5, '#334155')}
  <rect x="578" y="100" width="72" height="72" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(614, 116, 'site C', 10, '#1e293b', '700')}
  <rect x="588" y="124" width="52" height="16" fill="#2563eb"/>
  ${wtext(614, 136, 'kernel', 9.5)}
  ${dtext(614, 156, 'resources', 9.5, '#334155')}
  <rect x="656" y="100" width="72" height="72" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(692, 116, 'site D', 10, '#1e293b', '700')}
  <rect x="666" y="124" width="52" height="16" fill="#2563eb"/>
  ${wtext(692, 136, 'kernel', 9.5)}
  ${dtext(692, 156, 'resources', 9.5, '#334155')}
  ${dtext(610, 196, 'each runs its own kernel, its own', 9.5, '#334155')}
  ${dtext(610, 210, 'memory, its own clock', 9.5, '#334155')}
  ${dtext(610, 246, 'the rest + their resources = REMOTE', 10.5, '#7c3aed', '700')}

  <!-- the node-configuration census -->
  ${dtext(380, 276, 'THE NODE-CONFIGURATION CENSUS', 11, '#334155', '700')}

  <rect x="24" y="288" width="228" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(138, 310, 'CLIENT–SERVER', 11, '#1e293b', '700')}
  <rect x="104" y="322" width="68" height="26" rx="5" fill="#2563eb"/>
  ${wtext(138, 339, 'server', 10)}
  <rect x="48" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(82, 399, 'client', 10, '#1e293b')}
  <rect x="160" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 399, 'client', 10, '#1e293b')}
  <line x1="82" y1="382" x2="118" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(118, 350, 36, -32, '#7c3aed')}
  <line x1="194" y1="382" x2="158" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(158, 350, -36, -32, '#7c3aed')}
  ${dtext(138, 424, 'one node holds the resource;', 9.5, '#1e293b')}
  ${dtext(138, 438, 'the client asks to use it', 9.5, '#1e293b')}

  <rect x="268" y="288" width="228" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(382, 310, 'PEER-TO-PEER', 11, '#1e293b', '700')}
  <rect x="348" y="322" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(382, 339, 'peer', 10, '#1e293b')}
  <rect x="282" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(316, 399, 'peer', 10, '#1e293b')}
  <rect x="414" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(448, 399, 'peer', 10, '#1e293b')}
  <line x1="354" y1="348" x2="322" y2="378" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(322, 378, -32, 30, '#7c3aed')}
  ${head(354, 348, 32, -30, '#7c3aed')}
  <line x1="410" y1="348" x2="442" y2="378" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(442, 378, 32, 30, '#7c3aed')}
  ${head(410, 348, -32, -30, '#7c3aed')}
  <line x1="352" y1="395" x2="412" y2="395" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(352, 395, -1, 0, '#7c3aed')}
  ${head(412, 395, 1, 0, '#7c3aed')}
  ${dtext(382, 424, 'no server, no client — equal peers,', 9.5, '#1e293b')}
  ${dtext(382, 438, 'each serves and each requests', 9.5, '#1e293b')}

  <rect x="512" y="288" width="228" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(626, 310, 'HYBRID', 11, '#1e293b', '700')}
  <rect x="592" y="322" width="68" height="26" rx="5" fill="#2563eb"/>
  ${wtext(626, 339, 'server', 10)}
  <rect x="536" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(570, 399, 'peer', 10, '#1e293b')}
  <rect x="648" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(682, 399, 'peer', 10, '#1e293b')}
  <line x1="570" y1="382" x2="606" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(606, 350, 36, -32, '#7c3aed')}
  <line x1="682" y1="382" x2="646" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(646, 350, -36, -32, '#7c3aed')}
  ${head(682, 382, 36, 32, '#7c3aed')}
  <line x1="606" y1="395" x2="646" y2="395" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(606, 395, -1, 0, '#7c3aed')}
  ${head(646, 395, 1, 0, '#7c3aed')}
  ${dtext(626, 424, 'both patterns in one system —', 9.5, '#1e293b')}
  ${dtext(626, 438, 'the census’s third configuration', 9.5, '#1e293b')}

  <!-- the definition census -->
  <rect x="24" y="476" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 500, 'THE DEFINITION CENSUS — LOOSELY COUPLED nodes on a communication network', 11, '#7c3aed', '700')}
  ${dtext(380, 520, 'from any node’s view: the rest are REMOTE · its own are LOCAL · nothing shared but the wire', 10, '#1e293b')}

  <!-- the doorsteps -->
  <rect x="24" y="544" width="712" height="60" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  ${dtext(380, 568, 'THE DOORSTEPS — Distributed Systems networks the managers · Cloud Computing rents them at scale', 10.5, '#334155', '700')}
  ${dtext(380, 588, 'the case studies continue on the Drive — the manager you built is one node of a larger machine', 10, '#1e293b')}
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 10.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson102: Lesson = {
  id: 'os-craft-census',
  number: '10.2',
  title: 'The Craft Census',
  concepts: [
        'the four GATE numerical types: Gantt traces, banker’s tables, fault arithmetic, fork counts',
    'the Gantt cousin: W/X/Y/Z at 13.5 vs 9.5 average wait',
    'the Banker cousin: the P2 -> P3 -> P1 safe walk and the stuck state',
    'the EAT cousin: 140 ns at the 80-percent hit',
    'the fork cousin: 4 forks, 16 processes, 15 children',
  ],
  objectives: [
        'price the four craft types cold, book closed',
    'walk a fresh Gantt pair both ways and average it',
    'walk a fresh Banker safety walk to its system total',
    'compute an EAT from its two paths and weights',
    'count a process tree from its forks, children and all',
  ],
  prerequisites: [
        'os-manager-on-one-page',
    'os-algorithm-census-gantt',
  ],
  sources: [
        'cs-os-osc10e-ch5-6',
    'cs-os-osc10e-ch16-18',
  ],
  blocks: [...blocks102a, ...blocks102b, ...blocks102c],
}

