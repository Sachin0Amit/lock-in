import type { Block } from '../../../src/data/library/types'

function os32GanttLadderSvg(): string {
  const X = (t: number) => 170 + 20 * t
  const names = ['A', 'B', 'C']
  const panels: {
    label: string
    barY: number
    segs: [number, number, string][]
    ticks: number[]
    waits: [number, number][][]
    totals: string[]
    avg: string
  }[] = [
    {
      label: 'FCFS · order A, B, C',
      barY: 80,
      segs: [[0, 20, 'A'], [20, 24, 'B'], [24, 30, 'C']],
      ticks: [0, 20, 24, 30],
      waits: [[], [[0, 20]], [[0, 24]]],
      totals: ['wait 0 ms', 'wait 20 ms', 'wait 24 ms'],
      avg: 'average wait 44/3 ≈ 14.67 ms',
    },
    {
      label: 'SJF · shortest burst first',
      barY: 222,
      segs: [[0, 4, 'B'], [4, 10, 'C'], [10, 30, 'A']],
      ticks: [0, 4, 10, 30],
      waits: [[[0, 10]], [], [[0, 4]]],
      totals: ['wait 10 ms', 'wait 0 ms', 'wait 4 ms'],
      avg: 'average wait 14/3 ≈ 4.67 ms',
    },
    {
      label: 'RR · quantum q = 5 ms',
      barY: 364,
      segs: [
        [0, 5, 'A'], [5, 9, 'B'], [9, 14, 'C'], [14, 19, 'A'],
        [19, 20, 'C'], [20, 25, 'A'], [25, 30, 'A'],
      ],
      ticks: [0, 5, 9, 14, 19, 20, 25, 30],
      waits: [[[5, 14], [19, 20]], [[0, 5]], [[0, 9], [14, 19]]],
      totals: ['wait 10 ms', 'wait 5 ms', 'wait 14 ms'],
      avg: 'average wait 29/3 ≈ 9.67 ms',
    },
  ]
  let s =
    '<svg viewBox="0 0 880 504" role="img" aria-label="Gantt ladder for the workload A 20 ms, B 4 ms, C 6 ms, all arriving at 0. FCFS bars A 0-20, B 20-24, C 24-30 with average wait 14.67 ms. SJF bars B 0-4, C 4-10, A 10-30 with average wait 4.67 ms. Round robin with quantum 5 ms bars A 0-5, B 5-9, C 9-14, A 14-19, C 19-20, A 20-25, A 25-30 with average wait 9.67 ms. Shaded strips mark each process waiting time.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">One workload, three walks — the Gantt ladder</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#0d9488">flagship workload: A = 20 ms · B = 4 ms · C = 6 ms · all arrive at 0 · one millisecond = 20 px</text>'
  for (const p of panels) {
    s += `<text x="10" y="${p.barY - 6}" font-size="12" font-weight="bold" fill="#0f766e">${p.label}</text>`
    for (const seg of p.segs) {
      const t0 = seg[0]
      const t1 = seg[1]
      const nm = seg[2]
      s += `<rect x="${X(t0)}" y="${p.barY}" width="${(t1 - t0) * 20}" height="26" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
      s += `<text x="${X((t0 + t1) / 2)}" y="${p.barY + 18}" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">${nm}</text>`
    }
    for (const t of p.ticks) {
      s += `<line x1="${X(t)}" y1="${p.barY + 26}" x2="${X(t)}" y2="${p.barY + 32}" stroke="#d97706" stroke-width="1"/>`
      s += `<text x="${X(t)}" y="${p.barY + 44}" text-anchor="middle" font-size="11" fill="#65a30d">${t}</text>`
    }
    p.waits.forEach((iv: [number, number][], i: number) => {
      const sy = p.barY + 50 + i * 16
      s += `<text x="162" y="${sy + 10}" text-anchor="end" font-size="11" font-weight="bold" fill="#0f766e">${names[i]}</text>`
      for (const gap of iv) {
        s += `<rect x="${X(gap[0])}" y="${sy}" width="${(gap[1] - gap[0]) * 20}" height="13" fill="#ffedd5" stroke="#ea580c" stroke-width="1"/>`
      }
      s += `<text x="778" y="${sy + 10}" font-size="11" font-weight="bold" fill="#ea580c">${p.totals[i]}</text>`
    })
    s += `<text x="770" y="${p.barY + 102}" text-anchor="end" font-size="12" font-weight="bold" fill="#ea580c">${p.avg}</text>`
  }
  s += '<line x1="10" y1="202" x2="870" y2="202" stroke="#fcd34d" stroke-width="1"/>'
  s += '<line x1="10" y1="344" x2="870" y2="344" stroke="#fcd34d" stroke-width="1"/>'
  s +=
    '<rect x="170" y="482" width="16" height="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s +=
    '<text x="192" y="491" font-size="11" fill="#166534">running bar — the Gantt chart</text>'
  s +=
    '<rect x="370" y="482" width="16" height="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1"/>'
  s +=
    '<text x="392" y="491" font-size="11" fill="#166534">waiting strip — the ready-queue gaps</text>'
  s += '</g></svg>'
  return s
}

function os32ConvoyPanelSvg(): string {
  const X = (t: number) => 170 + 20 * t
  let s =
    '<svg viewBox="0 0 880 392" role="img" aria-label="The convoy effect: the workload A 20 ms, B 4 ms, C 6 ms in arrival order A, B, C gives average wait 14.67 ms; reordered B, C, A gives average wait 4.67 ms — a cut by a factor of 22/7, about 3.1.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">The convoy effect — the same three jobs, two arrival orders</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#0d9488">flagship workload: A = 20 ms · B = 4 ms · C = 6 ms · all arrive at 0</text>'
  s +=
    '<text x="10" y="74" font-size="12" font-weight="bold" fill="#dc2626">order A, B, C — the big job first</text>'
  const top: [number, number, string][] = [[0, 20, 'A'], [20, 24, 'B'], [24, 30, 'C']]
  for (const seg of top) {
    s += `<rect x="${X(seg[0])}" y="80" width="${(seg[1] - seg[0]) * 20}" height="28" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="99" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const t1: [number, number][] = [[0, 170], [20, 570], [24, 650], [30, 770]]
  for (const tk of t1) {
    s += `<line x1="${tk[1]}" y1="108" x2="${tk[1]}" y2="114" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${tk[1]}" y="127" text-anchor="middle" font-size="11" fill="#65a30d">${tk[0]}</text>`
  }
  s +=
    '<text x="170" y="146" font-size="11.5" fill="#dc2626">A waits 0 ms · B waits 20 ms · C waits 24 ms</text>'
  s +=
    '<rect x="170" y="158" width="270" height="30" rx="4" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>'
  s +=
    '<text x="305" y="178" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">average wait 44/3 ≈ 14.67 ms</text>'
  s += '<line x1="305" y1="192" x2="305" y2="214" stroke="#d97706" stroke-width="2"/>'
  s += '<polygon points="305,222 298,210 312,210" fill="#d97706"/>'
  s +=
    '<text x="322" y="210" font-size="11" fill="#d97706">same three jobs · one reorder</text>'
  s +=
    '<text x="10" y="248" font-size="12" font-weight="bold" fill="#0f766e">order B, C, A — the shorts go first</text>'
  const bot: [number, number, string][] = [[0, 4, 'B'], [4, 10, 'C'], [10, 30, 'A']]
  for (const seg of bot) {
    s += `<rect x="${X(seg[0])}" y="254" width="${(seg[1] - seg[0]) * 20}" height="28" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="273" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const t2: [number, number][] = [[0, 170], [4, 250], [10, 370], [30, 770]]
  for (const tk of t2) {
    s += `<line x1="${tk[1]}" y1="282" x2="${tk[1]}" y2="288" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${tk[1]}" y="301" text-anchor="middle" font-size="11" fill="#65a30d">${tk[0]}</text>`
  }
  s +=
    '<text x="170" y="320" font-size="11.5" fill="#0f766e">B waits 0 ms · C waits 4 ms · A waits 10 ms</text>'
  s +=
    '<rect x="170" y="330" width="270" height="30" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s +=
    '<text x="305" y="350" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">average wait 14/3 ≈ 4.67 ms</text>'
  s +=
    '<text x="170" y="382" font-size="12.5" fill="#166534">the convoy effect: one reorder, no faster hardware — the average wait cut by 22/7 ≈ 3.1 times</text>'
  s += '</g></svg>'
  return s
}

export const blocks32a: Block[] = [
  {
    kind: 'heading',
    text: 'One Workload, Every Algorithm: The Method of This Seat',
  },
  {
    kind: 'para',
    text: 'Chapter 2 drew the process state diagram and, in passing, named the ready queue and the scheduler pair. This chapter owns them. The diagram\u2019s ready → running edge — the one we now call dispatch — is exactly the edge this lesson disciplines, and the queue in front of that edge is where every algorithm in this census does its work. Seat 3.1 built the judge\u2019s panel: CPU utilization and throughput to maximize; turnaround, waiting and response time to minimize; and the quiet honesty that a scheduler moves only the ready-queue waiting time — never the execution, never the I/O. With the panel seated, the contestants can enter: first-come, first-served; shortest job first; priority scheduling; round robin.',
  },
  {
    kind: 'para',
    text: 'The method of this seat is deliberately narrow, and the narrowness is the whole point. We take ONE workload of our own construction — three processes, one CPU burst each, every number pinned to the millisecond — and we price that single workload on every algorithm in the census. No algorithm gets to bring its favorite roster. A vendor\u2019s demo workload is chosen to flatter the vendor\u2019s discipline; a census needs a neutral stage. The Gantt chart — a bar chart of the schedule, one bar per running interval — is our shared instrument: every algorithm\u2019s answer to the same question is drawn in the same ink, on the same axis, with the same arithmetic applied to the result.',
  },
  {
    kind: 'para',
    text: 'What we will find, and refuse to hide, is that there is no winner. One discipline posts the best average waiting time but requires information nobody has; another answers every job almost instantly but stretches the long job\u2019s finish; a third is beautifully simple and quietly terrible to short jobs. The close of the lesson assembles a census table — one workload, three honest prices — and hands the verdict to the panel of 3.1. Along the way we walk each schedule bar by bar, because on the GATE CSE S8 and UGC NET U5 exam lines the walk itself is the question: a roster is given, and the candidate must produce the chart, the waits, and the averages in minutes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The method: price, don\u2019t admire',
    text: 'One workload — A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0 in the order A, B, C — runs under every algorithm in this lesson, and the ledger of waits, turnarounds and response times is the price list. When you meet a scheduling claim, ask which workload, which criterion and which quantum; a number without all three is marketing, not engineering.',
  },
  {
    kind: 'para',
    text: 'Here is the flagship workload, the only roster this lesson needs. Process A carries a 20 ms CPU burst — the shape of a batch job or a CPU-bound stretch, the few-long-bursts end of 3.1\u2019s exponential burst census. Processes B and C carry 4 ms and 6 ms — interactive-sized bursts, the many-short-bursts end of the same histogram. All three arrive at time 0, in the order A, B, C, and each has a single CPU burst with no I/O inside our window, which keeps every claim checkable by hand. One CPU, one core, one instant: the classical single-core stage on which this whole algorithm family performs.',
  },
  {
    kind: 'table',
    caption: 'The flagship workload — one roster, every algorithm',
    head: ['Process', 'Burst (ms)', 'Arrival (ms)', 'Shape of the job'],
    rows: [
      ['A', '20', '0', 'one long CPU-bound burst'],
      ['B', '4', '0', 'a short interactive burst'],
      ['C', '6', '0', 'a short interactive burst'],
    ],
  },
  {
    kind: 'para',
    text: 'The instrument is the Gantt chart: a horizontal bar per running segment, laid on a shared time axis, with the start and finish of every interval marked. It looks like a piano roll for the CPU, and it is the most examined artifact of this chapter, because every ledger quantity can be read straight off it. Waiting time is the sum of a process\u2019s gaps in the ready queue — the stretches when it is runnable but not running. Turnaround time is submission to completion; with one burst and no I/O in our window, that is exactly waiting plus burst. Response time is arrival to the FIRST slice — the beginning of service, not the end. Three quantities, three identities, three self-checks; use them on every walk you ever take.',
  },
  {
    kind: 'list',
    items: [
      '**Waiting time** — the ready-queue gaps: the only quantity the scheduler can move (the lever honesty of 3.1).',
      '**Turnaround time** — completion − arrival: waiting + burst, plus the I/O periods when the window has them.',
      '**Response time** — arrival to the first slice: how soon the system first answers, not how soon it finishes.',
    ],
  },
  {
    kind: 'equation',
    latex: 'T_i = W_i + B_i',
    note: 'Turnaround = waiting + burst in our single-burst window; add the I/O periods when the window contains them.',
  },
  {
    kind: 'formula',
    name: 'The waiting ledger',
    latex: 'W_i = C_i - a_i - B_i',
    note: 'Completion $C_i$, arrival $a_i$, burst $B_i$: for a single-burst window, waiting = turnaround − burst — the identity every walk must satisfy before you trust it.',
  },
  {
    kind: 'formula',
    name: 'The average price',
    latex: '\\bar{W} = \\frac{1}{n} \\sum_i W_i',
    note: 'The census reports averages; give the exact fraction first — $44/3$, $14/3$, $29/3$ — and the decimal after, because exam options are usually built from the fraction.',
  },
  {
    kind: 'para',
    text: 'Before a single algorithm runs, fix the two invariants that make the census fair. First, every discipline will execute exactly the same 30 ms of work — utilization and throughput are untouched by the choice of algorithm; only the ORDER of the bars changes. Second, every process\u2019s burst is a fixed quantity: whichever way the scheduler slices A\u2019s 20 ms, the bars for A must sum back to 20. The figure below is the whole lesson in one picture — the same roster walked by FCFS, by SJF, and by round robin with a 5 ms quantum — with each process\u2019s waiting strips shaded beneath the bars. We have not earned those bars yet; the next sections mint them one by one.',
  },
  {
    kind: 'figure',
    caption:
      'The Gantt ladder: the flagship workload (A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0) walked by FCFS, by SJF, and by round robin with a 5 ms quantum. Beneath each walk, shaded strips mark each process\u2019s waiting time — the only quantity the scheduler moves — and the average wait prints under each panel: 44/3 ≈ 14.67 ms, 14/3 ≈ 4.67 ms, 29/3 ≈ 9.67 ms.',
    svg: os32GanttLadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder bottom line first. The same 30 ms of work, the same three jobs — and three different average waits. FCFS leaves an average of $44/3 \\approx 14.67$ ms of ready-queue time per job; SJF cuts it to $14/3 \\approx 4.67$ ms; round robin lands between at $29/3 \\approx 9.67$ ms, having bought something the wait column cannot show — a first slice for every job inside the first round. Nothing about the hardware changed between the three rows. Order alone moved the average wait by a factor of more than three: the scheduler\u2019s whole leverage, compressed into one picture.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register: walk, waits, averages',
    text: 'On the GATE CSE S8 and UGC NET U5 lines, this seat\u2019s material is the numerical register: given a roster, draw the Gantt chart, read each wait, divide by n. The two self-check identities — a process\u2019s bars sum to its burst, and wait + burst = turnaround — catch nearly every arithmetic slip under exam pressure. Exact fraction first ($44/3$), decimal after (14.67 ms): the options are usually built from the fraction.',
  },
  {
    kind: 'heading',
    text: 'First-Come, First-Served: Simplicity with a Convoy Problem',
  },
  {
    kind: 'para',
    text: 'First-come, first-served is the queue itself promoted to scheduling policy: the process that requests the CPU first is allocated the CPU first. The ready queue is a plain FIFO — a PCB links onto the tail at arrival, the head runs when the CPU frees — and the code is as simple to write as it is to audit. FCFS is non-preemptive by construction: once the CPU is allocated, the process keeps it until it releases the CPU, either by terminating or by blocking on I/O — precisely the two no-choice decision points of 3.1\u2019s preempt census. No timer, no mid-burst interrupts, no priorities. On a single core running one long batch stream, that is perfectly defensible.',
  },
  {
    kind: 'para',
    text: 'The mechanics deserve a paragraph of respect, because their cheapness is the algorithm\u2019s real selling point. Enqueue is a pointer store at the tail; dequeue is a pointer read at the head — constant time, no search, no tree, no timer hardware. The ready queue of chapter 2, holding PCB records and implemented as the plain FIFO the classical treatment describes, IS the entire data-structure story of FCFS. When 3.3\u2019s feedback queues arrive with their parameter grids, remember what this simplicity bought: a scheduler you can audit in one sitting.',
  },
  {
    kind: 'algorithm',
    title: 'The Gantt walk — a non-preemptive discipline',
    lines: [
      { code: 'ready ← arrivals joined in arrival order; clock ← 0' },
      {
        code: 'while ready is not empty:',
        note: 'FCFS, SJF and priority differ only in the pick line below',
      },
      {
        code: '    p ← pick(ready)   # FCFS: head · SJF: least burst · priority: most points',
      },
      { code: '    start[p] ← clock' },
      {
        code: '    clock ← clock + burst[p]',
        note: 'non-preemptive: nothing interrupts the bar',
      },
      { code: '    completion[p] ← clock' },
      {
        code: 'wait[p] ← start[p] − arrival[p] · turnaround[p] ← completion[p] − arrival[p]',
      },
    ],
    note: 'One loop serves three disciplines; only the pick changes. The ledger identities fall out of the last two lines.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The FCFS Gantt walked bar by bar',
    steps: [
      'Take the ready queue in arrival order: A (20 ms), then B (4 ms), then C (6 ms); the clock starts at 0.',
      'So A dispatches at 0 and, non-preemptively, owns the CPU until 20: the first bar is A 0-20.',
      'Now B dispatches at 20 and finishes at 24: B waits 20 ms against a 4 ms burst; the bar is B 20-24.',
      'Then C dispatches at 24 and finishes at 30: C waits 24 ms against a 6 ms burst; the bar is C 24-30.',
      'Check the identities: the bars 20 + 4 + 6 sum to 30 ms of work, and each wait plus its burst equals its turnaround — 20, 24, 30.',
      'Hence the averages: waiting $(0 + 20 + 24)/3 = 44/3 \\approx 14.67$ ms, turnaround $(20 + 24 + 30)/3 = 74/3 \\approx 24.67$ ms.',
    ],
    answer:
      'FCFS: waits 0, 20, 24 — average 44/3 ≈ 14.67 ms; turnarounds 20, 24, 30 — average 74/3 ≈ 24.67 ms.',
  },
  {
    kind: 'para',
    text: 'Sit with the numbers a moment, because the wound is self-inflicted. B is a 4 ms job that waits 20 ms — five times its own length. C waits 24 ms for a 6 ms burst. And the average wait of $44/3 \\approx 14.67$ ms is not a property of the jobs at all; it is a property of their ORDER. The proof costs nothing: run the very same three jobs in the order B, C, A and recount.',
  },
  {
    kind: 'figure',
    caption:
      'The convoy witness: the same workload in arrival order A, B, C (average wait 44/3 ≈ 14.67 ms) against the reordered B, C, A (average wait 14/3 ≈ 4.67 ms). One reorder, no faster hardware — the average wait falls by a factor of 22/7 ≈ 3.1, and the average turnaround falls from 74/3 ≈ 24.67 ms to 44/3 ≈ 14.67 ms.',
    svg: os32ConvoyPanelSvg(),
  },
  {
    kind: 'para',
    text: 'The reordered walk runs B 0-4, C 4-10, A 10-30. The waits become 0, 4 and 10 — average $14/3 \\approx 4.67$ ms, a cut by a factor of $22/7 \\approx 3.1$ — and the average turnaround falls from $74/3 \\approx 24.67$ ms to $44/3 \\approx 14.67$ ms. Notice the pleasing crossing: the reordered average turnaround equals the original average wait, the same fraction doing two different jobs. Nothing about the processes changed — not the bursts, not the arrivals, not the machine — only the queue order. When order alone can triple an average, you are looking at a scheduling effect, not a hardware one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The convoy effect',
    text: 'All the short processes wait for the one big process to get off the CPU. In a dynamic system — one CPU-bound process and many I/O-bound processes — the convoy also starves the devices: while the shorts queue up, the I/O units sit idle; when the big job finally blocks, the shorts dash through and then the CPU sits idle. Both utilizations sag together. The banked name for it is the convoy effect, and FCFS wears it by design.',
  },
  {
    kind: 'para',
    text: 'There is a second cost, aimed at interactive users. FCFS is non-preemptive, so a process must get a share of the CPU at regular intervals for the system to feel alive — and a 20 ms monster parked in front of the keystroke handler is a 20 ms frozen screen, an eternity at typing speed. The classical verdict follows: FCFS is particularly troublesome for interactive systems. Its one structural mercy is economy: FCFS pays the dispatch latency — the mode-switch toll of chapter 1\u2019s kernel/user transitions, collected by the dispatcher at every hand-off — as rarely as any discipline can, because it almost never hands off mid-stream.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Gantt chart',
        def: 'A bar chart of one schedule: one bar per running interval, laid on a shared time axis with start and finish times marked — the shared instrument of this lesson; every algorithm in the census is drawn with the same ink.',
      },
      {
        term: 'waiting time',
        def: 'The sum of the periods a process spends in the ready queue — the only part of a process\u2019s life the scheduler can move. Read it off the Gantt chart as the gaps between a process\u2019s bars.',
      },
      {
        term: 'turnaround time',
        def: 'Submission to completion: waiting plus executing plus I/O time. In our single-burst window it is exactly waiting + burst.',
      },
      {
        term: 'response time',
        def: 'Arrival to the FIRST response — the first slice, not the last. Interactive systems prize a low variance here above a lower average (3.1\u2019s banked honesty).',
      },
      {
        term: 'FCFS — first-come, first-served',
        def: 'The FIFO queue as policy: the head of the ready queue runs; non-preemptive by construction. Simple, convoy-prone, troublesome for interactive systems.',
      },
      {
        term: 'convoy effect',
        def: 'All the short processes wait for the one big process to get off the CPU; reordering the same jobs can cut the average wait several-fold — our witness: from 14.67 ms to 4.67 ms.',
      },
      {
        term: 'SJF — shortest job first',
        def: 'The CPU goes to the smallest next CPU burst, ties FCFS. Provably optimal for average waiting time when all arrive together — at the price of needing burst lengths the future does not hand out.',
      },
      {
        term: 'SRTF — shortest remaining time first',
        def: 'Preemptive SJF: every arrival is a decision point, and the process with the least remaining time wins — even if it has just arrived.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Shortest Job First: Optimal, If You Can See the Future',
  },
  {
    kind: 'para',
    text: 'The wound of the last section points at its own cure: the short jobs should go first. Shortest-job-first scheduling says exactly that — when the CPU is available, it is assigned to the process with the smallest next CPU burst, with FCFS breaking ties. The honest full name would be shortest-next-CPU-burst, because it is the next burst that matters, not the job\u2019s total; the field says SJF anyway, and so will we. On the flagship the order is B (4 ms), C (6 ms), A (20 ms) — which is precisely the reordered walk we just ran as the convoy witness. SJF inherits that ledger: waits 0, 4, 10, average $14/3 \\approx 4.67$ ms; turnarounds 4, 10, 30, average $44/3 \\approx 14.67$ ms.',
  },
  {
    kind: 'derivation',
    title: 'Why shortest-first minimizes average waiting time',
    statement:
      'When every process arrives together, no ordering of the same roster can beat shortest-first on average waiting time.',
    steps: [
      {
        label: 'Find an inversion',
        formula: 'B_L > B_S',
        explanation:
          'In any order that is not shortest-first, some longer job L runs somewhere ahead of some shorter job S — an inverted pair.',
      },
      {
        label: 'Price the pair as it stands',
        formula: 'W_pair = B_L',
        explanation:
          'S waits for all of L\u2019s burst while L waits for nothing: the pair\u2019s combined waiting time is the long burst.',
      },
      {
        label: 'Price it swapped',
        formula: "W_pair' = B_S",
        explanation:
          'Put S first: now L waits for all of S\u2019s burst instead — the pair\u2019s waiting time collapses to the short burst.',
      },
      {
        label: 'The swap\u2019s value',
        formula: '\\Delta = B_S - B_L < 0',
        explanation:
          'The change is the short burst minus the long one — strictly negative for an inverted pair. Every such swap strictly lowers the TOTAL waiting time, and the average with it.',
      },
      {
        label: 'Book it on the flagship',
        formula: '20 - 4 = 16',
        explanation:
          'A (20 ms) ahead of B (4 ms) costs the pair 20 ms of wait; reordered, A waits 4 ms — the swap refunds 16 ms, exactly A\u2019s burst minus B\u2019s.',
      },
      {
        label: 'Repeat to exhaustion',
        formula: 'inversions = 0',
        explanation:
          'An optimal order can contain no inverted pair, and the only inversion-free order is shortest-first — so it is the unique optimum.',
      },
    ],
    result:
      'Shortest-first is provably optimal for average waiting time when all processes arrive together. On the flagship it posts $14/3 \\approx 4.67$ ms against FCFS\u2019s $44/3 \\approx 14.67$ ms — the same jobs, a threefold cut, earned by ordering alone.',
  },
  {
    kind: 'para',
    text: 'Now the bill. SJF needs every job\u2019s next burst length at scheduling time, and the future does not hand out its itineraries. The classic escape is prediction: guess the next burst from the previous ones, an exponential average that weights recent history more heavily than old history — the guess chases the job\u2019s habits instead of consulting an oracle. But prediction is statistics: good on average over a long stream, never a guarantee on the next burst. SJF is therefore a regime with two entries — the clairvoyant ideal that provably minimizes average wait, and the practical approximation that predicts and hopes. The census table at the close prices the ideal; real systems ship the approximation.',
  },
  {
    kind: 'para',
    text: 'There is a second axis besides the pick rule: what to do when a newcomer arrives mid-burst. Non-preemptive SJF lets the running process finish — a new process is chosen only at the no-choice decision points. Preemptive SJF — shortest-remaining-time-first, SRTF — compares the newcomer\u2019s full burst against the runner\u2019s REMAINING time and switches the moment the newcomer wins. Our own preemption witness prices the difference exactly.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The SRTF switch walked',
    steps: [
      'Take the stage: A (20 ms) arrives at 0 and starts immediately; B (4 ms) arrives at t = 3 while A is mid-burst with 17 ms left.',
      'So under non-preemptive SJF nothing moves at t = 3: A runs 0-20, then B runs 20-24 — B waits 17 ms, more than four times its own burst, and the pair averages $(0 + 17)/2 = 8.5$ ms of wait.',
      'Now under SRTF the arrival is a decision point: B needs 4 ms, A has 17 ms remaining, and 4 < 17 — so B preempts at t = 3.',
      'So B runs 3-7 and finishes at 7; A resumes at 7 with 17 ms left and finishes at 24.',
      'Check the ledger: A\u2019s bars 0-3 and 7-24 sum to 20 ms; A\u2019s wait is the 3-7 gap = 4 ms, B\u2019s is 0; turnarounds A 24, B 4.',
      'Hence the switch cut the average wait from 8.5 ms to $(4 + 0)/2 = 2$ ms, the average turnaround from 20.5 ms to 14 ms — and B\u2019s first response from t = 20 to the instant of its arrival.',
    ],
    answer:
      'SRTF: B preempts at t = 3 and runs 3-7; A resumes 7-24 — A waits 4 ms, B waits 0, average wait 2 ms (down from 8.5 ms non-preemptive).',
  },
  {
    kind: 'para',
    text: 'Price both sides of the switch. B — the interactive-sized job — is served the instant it appears, which is the whole point of preemption in an interactive system. A pays: its completion slides from 20 to 24, and its life is now two fragments of a formerly whole burst. Preemption is a tool with a running cost, not a free lunch — and it casts a shadow forward: snatching the CPU away mid-burst is exactly what makes shared data dangerous, because two processes interleaving reads and writes can see each other\u2019s half-finished work. That danger is race conditions, and it is why synchronization (chapter 4) and deadlocks (chapter 5) follow this chapter so closely; the Java-side craft of taming it — locks, synchronized blocks, executors — belongs to the Java Programming line of this shelf, by name and not by repetition here.',
  },
]
