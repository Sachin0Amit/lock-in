import type { Block } from '../../../src/data/library/types'

// ==================== seat 10.2, part a — the craft census opens; the Gantt cousin ====================
// Figure builder: THE GANTT COUSIN — the workload W 10 / X 4 / Y 16 / Z 8 (all arriving at 0),
// FCFS and SJF traces drawn side by side, every wait, turnaround and average priced on the page.

function os102GanttCousinSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const bursts: Record<string, number> = { W: 10, X: 4, Y: 16, Z: 8 }
  const X = (t: number) => 140 + t * 14
  const fcfs = [
    { name: 'W', from: 0, to: 10 },
    { name: 'X', from: 10, to: 14 },
    { name: 'Y', from: 14, to: 30 },
    { name: 'Z', from: 30, to: 38 },
  ]
  const sjf = [
    { name: 'X', from: 0, to: 4 },
    { name: 'Z', from: 4, to: 12 },
    { name: 'W', from: 12, to: 22 },
    { name: 'Y', from: 22, to: 38 },
  ]
  const trace = (y: number, segs: { name: string; from: number; to: number }[]) =>
    segs
      .map(
        (s, i) =>
          `<rect x="${X(s.from)}" y="${y}" width="${(s.to - s.from) * 14}" height="34" fill="${
            i % 2 === 0 ? '#fef3c7' : '#ffedd5'
          }" stroke="#16a34a" stroke-width="1.4"/>
  <text x="${(X(s.from) + X(s.to)) / 2}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#166534" ${halo} ${F}>${s.name} · ${bursts[s.name]}</text>`
      )
      .join('\n  ')
  const ticks = (y: number, ts: number[]) =>
    ts
      .map(
        (t) =>
          `<line x1="${X(t)}" y1="${y}" x2="${X(t)}" y2="${y + 5}" stroke="#d97706" stroke-width="1.4"/>
  <text x="${X(t)}" y="${y + 17}" text-anchor="middle" font-size="9.5" fill="#0f766e" ${F}>${t}</text>`
      )
      .join('\n  ')
  return `<svg viewBox="0 0 760 452" role="img" aria-label="The Gantt cousin: one workload — W burst 10, X burst 4, Y burst 16, Z burst 8, all arriving at 0 — priced under two orders. FCFS runs W, X, Y, Z: waits 0, 10, 14, 30, turnarounds 10, 14, 30, 38, average wait 13.5, average turnaround 23. SJF runs X, Z, W, Y: waits 0, 4, 12, 22, turnarounds 4, 12, 22, 38, average wait 9.5, average turnaround 19. The verdict band: SJF saves 16 wait-seconds, the average-wait gap 4.0." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE GANTT COUSIN — ONE WORKLOAD, TWO TRACES, THE VERDICT PRICED</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the workload — W 10 · X 4 · Y 16 · Z 8 · every burst in seconds, all four processes arriving at 0</text>

  <text x="24" y="74" font-size="11.5" font-weight="700" fill="#166534" ${F}>FCFS — first come, first served · order W, X, Y, Z</text>
  ${trace(84, fcfs)}
  ${ticks(118, [0, 10, 14, 30, 38])}
  <text x="406" y="160" text-anchor="middle" font-size="10" fill="#166534" ${F}>waits — W 0 · X 10 · Y 14 · Z 30 · total 54 · average 13.5</text>
  <text x="406" y="178" text-anchor="middle" font-size="10" fill="#166534" ${F}>turnarounds — W 10 · X 14 · Y 30 · Z 38 · total 92 · average 23</text>

  <text x="24" y="212" font-size="11.5" font-weight="700" fill="#166534" ${F}>SJF — shortest job first · order X, Z, W, Y</text>
  ${trace(222, sjf)}
  ${ticks(256, [0, 4, 12, 22, 38])}
  <text x="406" y="298" text-anchor="middle" font-size="10" fill="#166534" ${F}>waits — X 0 · Z 4 · W 12 · Y 22 · total 38 · average 9.5</text>
  <text x="406" y="316" text-anchor="middle" font-size="10" fill="#166534" ${F}>turnarounds — X 4 · Z 12 · W 22 · Y 38 · total 76 · average 19</text>

  <rect x="24" y="340" width="712" height="104" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="380" y="368" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>THE VERDICT — SJF SAVES 16 WAIT-SECONDS · THE AVG-WAIT GAP 4.0</text>
  <text x="380" y="392" text-anchor="middle" font-size="10" fill="#166534" ${F}>total wait 54 → 38 · average wait 13.5 → 9.5 · average turnaround 23 → 19 — the same four bursts, reordered</text>
  <text x="380" y="416" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>16 wait-seconds saved across 4 jobs = 4.0 per job — chapter 3’s criteria panel, repriced cold</text>
</svg>`
}

export const blocks102a: Block[] = [
  { kind: 'heading', text: 'Four Kinds of Numbers' },
  {
    kind: 'para',
    text: 'Ten chapters built engines. Chapter 2 built processes out of fork and exec; chapter 3 built the scheduler and its Gantt trace; chapter 5 built the deadlock machinery and the Banker walk; chapter 6 built translation and the TLB arithmetic; the rest of the book filed, guarded and polished the result. Lesson 10.1 climbed the whole ladder on a single page. This lesson does something different with all that machinery: it asks whether you can RUN it — cold, on numbers you have never seen — because that is exactly what the operating-systems section of the GATE CSE S8 paper asks. The paper does not want essays. It wants four kinds of numbers: Gantt traces, banker’s tables, fault arithmetic, fork counts. Four crafts, one census.',
  },
  {
    kind: 'para',
    text: 'Call the exercise what it is — a census of craft. A census counts what is already there, house by house; this one counts the book’s engines, craft by craft, on fresh numbers. Each craft receives a cousin: our own brand-new workload, a brand-new allocation table, a brand-new hit rate, a brand-new fork chain — every value chosen so the engine can be verified line by line, and every one of them ours. Nothing on these pages is a memory test. You cannot reproduce the answers from chapter 3 or chapter 5, because the numbers are new; you can only derive them, which is precisely the skill the examination buys and precisely what understanding an engine has meant all along.',
  },
  {
    kind: 'para',
    text: 'Two words of the method need pinning before the first engine turns over. Repriced cold means: book closed, ninety seconds per craft, no notes. The chapters taught each engine with its own worked example, and you learned those examples by heart — that was necessary, and it was never sufficient. The census re-runs every engine on numbers you have never priced, at examination speed, and the standard is unforgiving: the trace must be drawn, the walk must be named, the arithmetic must land exactly. A cousin is the fresh instance itself — same engine, new numbers — and this lesson fields four of them, one per craft, each small enough to verify by hand and sharp enough to be missed under pressure.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the four numerical types ARE the paper’s OS section',
    text: 'The GATE CSE S8 operating-systems ground asks its marks overwhelmingly as computation, and the computation arrives in four shapes: the Gantt trace (served by chapter 3 — the criteria panel); the banker’s table (chapter 5 — the four conditions and the Banker walk); fault arithmetic (chapter 6 — the page-table walk and the TLB arithmetic); and the fork count (chapter 2 — fork, exec, wait and the PCB census). This lesson reprices all four on our own cousin numbers, cold, at gate-exam level. The UGC NET line walks the same ground one octave up — when it asks the same four shapes in prose, the arithmetic underneath is unchanged.',
  },
  {
    kind: 'para',
    text: 'The census runs in this order. First the Gantt cousin — one workload, two orders, the verdict priced to the half-second. Then the Banker’s cousin — a three-process table, a safety walk with a named witness, and a stuck state where the walk halts before it starts. Then the two smallest engines, and the two most fumbled at speed: the EAT cousin (two paths, one weighted price, in nanoseconds) and the fork count (a tree that ends in sixteen processes). Last comes the method itself — how to price any cousin cold in ninety seconds, the classic distractors mapped like traps, and the doorstep that hands this book to its successors on the shelf.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'craft census', def: 'the disciplined re-pricing of the book’s chapter engines on fresh, never-seen numbers, at examination speed — the census counts the crafts, the cousins supply the numbers.' },
      { term: 'repriced cold', def: 'worked with the book closed and the clock running — no recognition, only derivation; the standard the GATE CSE S8 paper actually tests.' },
      { term: 'cousin', def: 'our own fresh instance of a classic engine — same mechanism, new numbers — so that answering it requires the method, not the memory.' },
      { term: 'Gantt trace', def: 'the time-line chart of a schedule — one bar per process along a time axis, from which every waiting time and turnaround time is read.' },
      { term: 'waiting time', def: 'the time a process spends ready but not running: start time minus arrival time, the whole queueing bill.' },
      { term: 'turnaround time', def: 'completion time minus arrival time — the whole life of the process from the system’s point of view.' },
      { term: 'burst time', def: 'the CPU time a process needs between arrival and completion; the number the ready queue is scheduled around.' },
    ],
  },
  { kind: 'heading', text: 'The Gantt Cousin: Two Traces, One Verdict' },
  {
    kind: 'para',
    text: 'Here is the first cousin, whole and small enough to hold: four processes — W, X, Y and Z — arrive together at time 0, with burst times of 10, 4, 16 and 8 seconds. That is the entire workload. No I/O interleaves, no priorities are declared, nothing arrives mid-flight; the cousin is deliberately bare so that exactly one question remains — in what order should the ready queue be drained? Two orders price the answer completely: first-come-first-served, which runs the processes as they stand in the arrival list, and shortest-job-first, which sorts the same four bursts by length before running any of them.',
  },
  {
    kind: 'para',
    text: 'Run FCFS first. The order is W, X, Y, Z. W starts immediately and owns the processor for its full 10 seconds; X, ready and waiting the whole time, runs next for 4; Y then runs 16; Z runs the last 8. Every wait is read off the start of a process’s own block: W waits 0, X waits 10, Y waits 10 + 4 = 14, Z waits 10 + 4 + 16 = 30. The waiting times are [0, 10, 14, 30]. Add each process’s burst to its wait and the turnaround times appear: [10, 14, 30, 38] — the last completion lands at time 38, which is the sum of all four bursts, as it must be when the processor never idles.',
  },
  {
    kind: 'para',
    text: 'That FCFS trace carries a name from chapter 3: the convoy effect. The long job W leads the column and the short jobs suffer behind it — X spends ten seconds queued to do four seconds of work, and Z waits thirty seconds to do eight. Like cars trapped behind a slow truck on a single-lane road, everything behind the leader pays the leader’s pace, and the payment is regressive: the shortest jobs, which would finish almost instantly if let through, wait the longest fractions of their own length. Notice also what every-arrival-at-0 buys the arithmetic: with no arrivals mid-stream, each wait is simply the prefix sum of the bursts ahead of it, the processor never idles, and every wait-second on the page is a scheduling choice rather than an accident of arrival.',
  },
  {
    kind: 'para',
    text: 'Now run SJF on the same four bursts. Sorted by length, the order becomes X, Z, W, Y — the 4-second job first, then the 8, then the 10, then the 16. X starts immediately; Z waits 4; W waits 4 + 8 = 12; Y waits 4 + 8 + 10 = 22. Waiting times [0, 4, 12, 22], turnaround times [4, 12, 22, 38]. The last completion is still at 38 — reordering cannot change the total work — but the waiting column has shrunk from 54 seconds to 38, and the averages with it: 9.5 against 13.5 for waiting, 19 against 23 for turnaround.',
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
    text: 'Suppose a schedule runs a longer job A immediately before a shorter job B, both ready. Swap just those two: B’s wait falls by A’s burst, A’s wait rises by B’s burst, and nobody else moves — a net saving of A − B wait-seconds, strictly positive. Any order containing such an inversion can therefore be improved, and the order containing none — shortest first — is optimal. Priced on this cousin’s own head: FCFS runs W (burst 10) ahead of X (burst 4); swapping just that pair saves exactly 10 − 4 = 6 wait-seconds. The census’s full sort to X, Z, W, Y is that swap compounded until no inversions remain, which is where the 16 saved wait-seconds live.',
  },
  {
    kind: 'para',
    text: 'Stand back and the trace becomes an instrument — chapter 3’s criteria panel is measured BY the Gantt trace. CPU utilization is the filled fraction of the axis; here the processor never idles, so utilization is total under both orders. Throughput is jobs per unit time; here 4 jobs in 38 seconds either way, because reordering does not change the total work. Turnaround and waiting are the columns just computed — 13.5 and 23 under FCFS, 9.5 and 19 under SJF. Response time, the interactive criterion, is not in play at all: no user waits on a keystroke in this cousin, and an option that quotes one is quoting a number this workload cannot produce. The trace is how the panel gets its numbers; the census is the panel repriced.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The Gantt distractor census',
    text: 'First, waiting against turnaround: turnaround = wait + burst, so 13.5 pairs with 23 and 9.5 with 19; options quoting 13.5 where 23 belongs are fishing for the swap. Second, totals against averages: SJF saves 16 wait-seconds in TOTAL and 4.0 PER JOB — an option offering 16 as the average has divided by nothing, and one offering 4.0 as the total has divided once too often. Third, response time is neither number: it is time to FIRST response, an interactive criterion, and this cousin has no interactive jobs — a response-time option is a ghost. Fourth, redraw before you average: one mis-read block start corrupts every wait downstream of it, which is why the census draws the trace first and reads every number off the drawing.',
  },
  {
    kind: 'para',
    text: 'One craft down, three to go. The Gantt cousin priced how fast work finishes; the next cousin prices something subtler — whether the system can promise that work finishes at all. Same cold standard, fresh numbers: chapter 5’s deadlock-avoidance engine, the Banker’s walk, on a table small enough to verify by hand and sharp enough to flip its verdict when a single number changes.',
  },
]
