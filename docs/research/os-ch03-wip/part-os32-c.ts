import type { Block } from '../../../src/data/library/types'

function os32QuantumTradeSvg(): string {
  const X = (t: number) => 170 + (400 / 30) * t
  let s =
    '<svg viewBox="0 0 880 312" role="img" aria-label="The quantum trade. A far-too-small quantum saws the workload into slivers separated by switch overhead. The honest middle, q equals 5 ms, is the seven-bar round-robin walk with first responses 0, 5 and 9 ms. A far-too-large quantum, q equals 60 ms, never interrupts a burst and reproduces the FCFS schedule exactly. The rule of thumb: 80 percent of CPU bursts should be shorter than the quantum.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">The quantum trade — two ways a time slice fails</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#0d9488">the flagship workload under round robin: A = 20 ms · B = 4 ms · C = 6 ms</text>'
  s +=
    '<text x="10" y="74" font-size="12" font-weight="bold" fill="#dc2626">q far too small</text>'
  for (let i = 0; i < 16; i++) {
    const bx = 170 + i * 24
    s += `<rect x="${bx}" y="80" width="18" height="24" fill="#fef3c7" stroke="#16a34a" stroke-width="1"/>`
    if (i < 15) {
      s += `<rect x="${bx + 18}" y="80" width="6" height="24" fill="#ea580c"/>`
    }
    if (i < 6) {
      const nm = ['A', 'B', 'C', 'A', 'B', 'C'][i]
      s += `<text x="${bx + 9}" y="97" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">${nm}</text>`
    }
  }
  s += '<text x="558" y="97" font-size="14" fill="#dc2626">…</text>'
  s +=
    '<line x1="170" y1="104" x2="170" y2="110" stroke="#d97706" stroke-width="1"/>'
  s +=
    '<text x="170" y="122" text-anchor="middle" font-size="10" fill="#65a30d">0</text>'
  s +=
    '<text x="184" y="122" font-size="10" fill="#dc2626">schematic — the switch cost is drawn visible</text>'
  s +=
    '<text x="580" y="88" font-size="11" fill="#dc2626">each sliver is a slice; the orange</text>'
  s +=
    '<text x="580" y="102" font-size="11" fill="#dc2626">gaps are the switch overhead —</text>'
  s +=
    '<text x="580" y="116" font-size="11" fill="#dc2626">the CPU spends its life switching</text>'
  s +=
    '<text x="10" y="142" font-size="12" font-weight="bold" fill="#0f766e">q in the honest middle (q = 5 ms)</text>'
  const mid: [number, number, string][] = [
    [0, 5, 'A'], [5, 9, 'B'], [9, 14, 'C'], [14, 19, 'A'],
    [19, 20, 'C'], [20, 25, 'A'], [25, 30, 'A'],
  ]
  for (const seg of mid) {
    s += `<rect x="${X(seg[0])}" y="148" width="${X(seg[1]) - X(seg[0])}" height="24" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="165" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const midTicks = [0, 5, 9, 14, 20, 25, 30]
  for (const t of midTicks) {
    s += `<line x1="${X(t)}" y1="172" x2="${X(t)}" y2="178" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${X(t)}" y="190" text-anchor="middle" font-size="10" fill="#65a30d">${t}</text>`
  }
  s +=
    '<text x="580" y="156" font-size="11" fill="#166534">the RR-5 walk of section 6 —</text>'
  s +=
    '<text x="580" y="170" font-size="11" fill="#166534">every job answered inside one</text>'
  s +=
    '<text x="580" y="184" font-size="11" fill="#166534">round: first responses 0, 5, 9 ms</text>'
  s +=
    '<text x="10" y="210" font-size="12" font-weight="bold" fill="#dc2626">q far too large (q = 60 ms)</text>'
  const big: [number, number, string][] = [[0, 20, 'A'], [20, 24, 'B'], [24, 30, 'C']]
  for (const seg of big) {
    s += `<rect x="${X(seg[0])}" y="216" width="${X(seg[1]) - X(seg[0])}" height="24" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="233" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const bigTicks = [0, 20, 24, 30]
  for (const t of bigTicks) {
    s += `<line x1="${X(t)}" y1="240" x2="${X(t)}" y2="246" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${X(t)}" y="258" text-anchor="middle" font-size="10" fill="#65a30d">${t}</text>`
  }
  s +=
    '<text x="580" y="224" font-size="11" fill="#dc2626">the timer never fires mid-burst —</text>'
  s +=
    '<text x="580" y="238" font-size="11" fill="#dc2626">the walk IS the FCFS schedule:</text>'
  s +=
    '<text x="580" y="252" font-size="11" fill="#dc2626">the convoy returns</text>'
  s +=
    '<rect x="170" y="272" width="600" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>'
  s +=
    '<text x="470" y="293" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">the rule of thumb: 80 percent of CPU bursts should be shorter than the quantum</text>'
  s += '</g></svg>'
  return s
}

export const blocks32c: Block[] = [
  {
    kind: 'heading',
    text: 'The Census Table: One Workload, Three Honest Prices',
  },
  {
    kind: 'para',
    text: 'Fold the three walks side by side. The workload never changed — 30 ms of work, three processes, one core — so the rows differ only in discipline and dial. FCFS, the arrival-order FIFO: average wait $44/3 \\approx 14.67$ ms, average turnaround $74/3 \\approx 24.67$ ms, first responses at 0, 20 and 24 ms. SJF, the shortest-burst order: average wait $14/3 \\approx 4.67$ ms — optimal, as the exchange argument proved — average turnaround $44/3 \\approx 14.67$ ms, first responses 10, 0 and 4 ms for A, B and C. Round robin at q = 5 ms: average wait $29/3 \\approx 9.67$ ms, average turnaround $59/3 \\approx 19.67$ ms, first responses 0, 5 and 9 ms. One workload, three honest prices — and the utilization and throughput columns, which no row can move, are identical everywhere: the scheduler\u2019s whole game is the wait, the turnaround and the response.',
  },
  {
    kind: 'table',
    caption:
      'The algorithm census — one workload (A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0), three honest prices',
    head: [
      'Discipline',
      'Avg wait (ms)',
      'Avg turnaround (ms)',
      'First response A · B · C (ms)',
      'The honest price',
    ],
    rows: [
      [
        'FCFS',
        '44/3 ≈ 14.67',
        '74/3 ≈ 24.67',
        '0 · 20 · 24',
        'simplest; zero forced switches; convoys the short jobs',
      ],
      [
        'SJF',
        '14/3 ≈ 4.67',
        '44/3 ≈ 14.67',
        '10 · 0 · 4',
        'provably optimal wait; needs the future\u2019s burst lengths',
      ],
      [
        'RR (q = 5 ms)',
        '29/3 ≈ 9.67',
        '59/3 ≈ 19.67',
        '0 · 5 · 9',
        'answers everyone inside one round; stretches the long job to 30 ms',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'No row wins. SJF takes the waiting column by a factor of three over FCFS — but only by consulting burst lengths no real system owns; its practical form is a prediction, good on average, silent on guarantees. Round robin takes the response column — every job first scheduled inside 10 ms — but pays for it with the long job\u2019s completion (30 ms against 20) and six dispatch hand-offs against FCFS\u2019s two. FCFS takes the simplicity column and the switch-economy column, and in exchange ships the convoy: a 4 ms job waiting 20 ms is a bargain only if you never have to type at the machine. The panel of 3.1 was built for exactly this moment: which criterion matters is a question about the SYSTEM — interactive or batch, user-facing or throughput-facing — and the census is how the question gets asked with numbers instead of adjectives.',
  },
  {
    kind: 'para',
    text: 'A subtler reading hides in the response column, and 3.1 banked it for us: interactive systems prefer low VARIANCE in response time over a lower average. Round robin\u2019s cadence is regular — first slices at 0, 5, 9, spread over 9 ms — while FCFS\u2019s responses run from 0 to 24 ms. The occasionally-fast-but-unpredictable system loses to the reliably-prompt one at the keyboard: a user who knows the machine will answer within one round types happily through the day, and the census\u2019s third column is where that promise is priced.',
  },
  {
    kind: 'para',
    text: 'Two honesty notes complete the table. First, the RR row carries a dial: it is one point on a quantum curve — q of 20 ms or more collapses this row into the FCFS row on this roster, and a tiny q collapses it into the switch storm; a census entry without the quantum setting is a price without a currency. Second, the priority trio kept its own ledger because its key is different: P1, P2, P3 with bursts 8, 5, 9 run in importance order with waits 0, 8, 13 (average 7 ms) — a roster where honoring importance cost 1 ms of average wait against the length order, and where the starvation bug needed the aging patch. Priority is not a fourth price of the same workload; it is a different question, priced on its own roster.',
  },
  {
    kind: 'para',
    text: 'Real schedulers refuse to choose just one row — they mix them, and that mixing is the next seat\u2019s subject. Multilevel queues partition the ready queue and give each partition its own algorithm; multilevel feedback queues let processes move between partitions — promoted for waiting, demoted for running — until the design space is a grid of parameters; and Linux\u2019s Completely Fair Scheduler walked a different road entirely, fairness by runtime accounting instead of feedback by aging. That is 3.3\u2019s territory. One thread follows this lesson wherever preemption goes: a mid-burst switch is exactly what makes shared state dangerous, so chapter 4\u2019s synchronization and chapter 5\u2019s deadlocks are this chapter\u2019s shadow — and the Java Programming seat on this shelf owns the builder\u2019s side of that craft. For the exam register, close as we opened: the Gantt arithmetic IS the register — a roster, a walk, the waits, the averages, the fractions before the decimals.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One workload, three honest prices',
    text: 'The census method is the chapter\u2019s epistemology in miniature. Never ask which scheduling algorithm is best; ask best for WHICH criterion, on WHICH workload, at WHICH dial setting — and demand the Gantt walk that produced every number. An unsourced average is a rumor with a decimal point.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Under FCFS on the flagship workload (A = 20 ms, B = 4 ms, C = 6 ms, arriving at 0 in the order A, B, C), what is the average waiting time?',
        options: [
          '$44/3 \\approx 14.67$ ms',
          '$74/3 \\approx 24.67$ ms',
          '$14/3 \\approx 4.67$ ms',
          '$29/3 \\approx 9.67$ ms',
          '7 ms',
        ],
        answer: 0,
        explain:
          'FCFS serves the arrival order A, B, C, so the bars are A 0-20, B 20-24, C 24-30 and the waits are 0, 20, 24 — average $44/3 \\approx 14.67$ ms. The $74/3 \\approx 24.67$ ms figure is the same walk\u2019s average TURNAROUND, the classic ledger mix-up; $14/3 \\approx 4.67$ ms is the reordered B, C, A walk — the convoy cut; $29/3 \\approx 9.67$ ms is round robin with q = 5 on this same roster; and 7 ms is the priority trio P1, P2, P3 — a different roster with a different key.',
      },
      {
        q: 'Reordering the same workload B, C, A cuts the FCFS average wait from $44/3 \\approx 14.67$ ms to $14/3 \\approx 4.67$ ms. What is the deepest cause of the convoy effect under FCFS?',
        options: [
          'The ready queue is a priority queue, so short jobs always sort to the back.',
          'FCFS is non-preemptive: once the big process holds the CPU it keeps the CPU until it releases it, and every short job queues behind.',
          'The dispatcher\u2019s mode switch runs slowly for long bursts, delaying everyone behind.',
          'Short jobs are assigned lower priorities by convention under FCFS.',
          'The timer interrupt fires too rarely to break up long bursts.',
        ],
        answer: 1,
        explain:
          'The convoy is a non-preemption effect: once FCFS allocates the CPU, the process keeps it until it terminates or blocks, so the 20 ms job parks itself in front of everyone. A priority queue is a different algorithm\u2019s data structure — FCFS is a plain FIFO; dispatcher latency is paid at every hand-off but does not create the pile-up; FCFS assigns no priorities at all; and there is no timer in FCFS, because clock preemption belongs to round robin.',
      },
      {
        q: 'A (20 ms) arrives at 0 and is running when B (4 ms) arrives at t = 3. Under SRTF, what happens at t = 3?',
        options: [
          'Nothing — a running process is never interrupted mid-burst.',
          'B waits until A\u2019s time quantum expires, and then runs.',
          'A and B split the CPU into equal halves from t = 3 onward.',
          'B preempts A because a newly arrived process always outranks a running one.',
          'B preempts A: B needs 4 ms while A has 17 ms remaining, and 4 < 17.',
        ],
        answer: 4,
        explain:
          'SRTF is preemptive SJF: every arrival is a decision point, and the least remaining time wins. At t = 3, A has 20 − 3 = 17 ms left and B needs 4 ms; since 4 < 17, B preempts and runs 3-7 while A resumes 7-24. \u201cNever interrupted\u201d describes non-preemptive SJF, under which B would wait 17 ms; \u201cthe quantum\u201d belongs to round robin, which SRTF does not have; equal halves are RR\u2019s rotation, not SRTF\u2019s rule; and arrival alone grants nothing — the remaining-time comparison does the granting.',
      },
      {
        q: 'Under our aging rule (+1 priority point per 10 ms waited), what eventually happens to a low-priority process facing an endless high-priority stream?',
        options: [
          'Its burst is shortened until it fits inside one time quantum.',
          'It is promoted to a different queue and can never be demoted again.',
          'Its effective priority climbs by one point per 10 ms waited until it outranks the stream and finally runs.',
          'The dispatcher must give it the CPU unconditionally at the next switch, whatever the points say.',
          'Its predicted burst length is lowered, so SJF picks it sooner.',
        ],
        answer: 2,
        explain:
          'Aging raises the effective priority of a process as it waits — ours adds one point per 10 ms. The stream\u2019s class holds still while the waiter\u2019s points only climb, so the crossing is arithmetic: in our worked instance, 5 points at 50 ms of waiting beat the stream\u2019s 4. Bursts are never shortened — the burst is the job\u2019s own work; queue-hopping is the multilevel-feedback flavor of the same cure, which is 3.3\u2019s subject; no dispatcher rule overrides the points; and burst prediction is SJF\u2019s clairvoyance problem, unrelated to waiting.',
      },
      {
        q: 'What does the quantum rule of thumb actually say?',
        options: [
          'Eighty percent of each quantum should be spent executing, at most twenty percent switching.',
          'The quantum should be eighty percent of the longest burst in the census.',
          'Context switches should stay under eighty percent of all CPU time.',
          'Eighty percent of CPU bursts should be shorter than the time quantum.',
          'Eighty percent of the workload should be I/O-bound for round robin to work.',
        ],
        answer: 3,
        explain:
          'The rule sets the quantum against the burst census: 80 percent of CPU bursts should be shorter than q, so that most bursts finish inside one slice and the timer rarely fires mid-burst. The other four readings are inventions — the rule says nothing about the fraction of a quantum spent executing, about the longest burst, about switch time as a percentage of CPU time, or about the I/O-bound fraction of the workload.',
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
            q: 'Walk the flagship workload (A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0) under FCFS in the reordered arrival sequence B, C, A. Give every bar, every wait, every turnaround, and both averages.',
            solution: [
              'Take the roster in the new arrival order: B (4 ms), then C (6 ms), then A (20 ms) — FCFS serves the head of the FIFO queue, so the bars are B 0-4, C 4-10, A 10-30.',
              'So the waits are the starts minus the arrivals: B waits 0 ms, C waits 4 ms, A waits 10 ms.',
              'Now check the ledger identities: the bars sum to 30 ms of work (4 + 6 + 20), and each wait plus its burst equals its turnaround — 4, 10, 30.',
              'Hence the averages: average wait $14/3 \\approx 4.67$ ms and average turnaround $44/3 \\approx 14.67$ ms — the reorder alone cut the wait average by a factor of $22/7 \\approx 3.1$.',
            ],
            answer:
              'Average wait 14/3 ≈ 4.67 ms · average turnaround 44/3 ≈ 14.67 ms.',
          },
          {
            q: 'Run the flagship under SJF, then break the optimality open: move A ahead of B inside the SJF schedule and price exactly what the swap costs the pair.',
            solution: [
              'Take the bursts: B 4 ms < C 6 ms < A 20 ms, so SJF runs B 0-4, C 4-10, A 10-30 — waits 0, 4, 10, average $14/3 \\approx 4.67$ ms.',
              'So now disturb it: move A (20 ms) ahead of B (4 ms). In the SJF order B waited 0; in the disturbed order B waits 20 ms while A waits 0.',
              'Now price the pair: the two orders cost the pair 0 + 20 = 20 ms versus 4 + 0 = 4 ms — the swap costs 16 ms of extra pair-wait, exactly A\u2019s burst minus B\u2019s.',
              'Check the general law: moving a short job S ahead of a long job L changes the pair\u2019s total wait by $S - L < 0$ — every such swap strictly helps.',
              'Hence shortest-first is the unique order with no helpful swap left: it is optimal for average waiting time, and on this roster the optimum is $14/3 \\approx 4.67$ ms against FCFS\u2019s $44/3 \\approx 14.67$ ms.',
            ],
            answer:
              'The swap costs the pair 16 ms (20 − 4); shortest-first is optimal at 14/3 ≈ 4.67 ms.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The preemption witness: A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3. Walk non-preemptive SJF, then SRTF, and price both — waits, turnarounds, averages, and B\u2019s two first-response times.',
            solution: [
              'Take the non-preemptive walk first: A is already running and a non-preemptive scheduler never interrupts, so A runs 0-20 and then B runs 20-24.',
              'So B waits from its arrival at 3 until 20: a 17 ms wait against a 4 ms burst, and the pair averages $(0 + 17)/2 = 8.5$ ms of wait with turnarounds 20 and 21 (average 20.5 ms).',
              'Now the SRTF walk: at t = 3 the rule compares REMAINING times — A has 17 ms left, B needs 4 ms, and 4 < 17, so B preempts.',
              'So B runs 3-7 (done at 7) and A resumes 7-24 (done at 24): A waits the 3-7 gap = 4 ms, B waits 0.',
              'Check the identities: A\u2019s bars 0-3 and 7-24 sum to 3 + 17 = 20 ms; turnarounds A 24, B 4; and 4 + 20 = 24, 0 + 4 = 4.',
              'Hence preemption cut the average wait from 8.5 ms to $(4 + 0)/2 = 2$ ms, the average turnaround from 20.5 ms to 14 ms, and B\u2019s first response from t = 20 to the instant t = 3.',
            ],
            answer:
              'Non-preemptive: B waits 17 ms, average wait 8.5 ms · SRTF: B preempts at t = 3, A waits 4 ms, B waits 0, average wait 2 ms.',
            figures: [
              {
                caption: 'The SRTF switch walked: A’s timeline interrupted at t = 3 when B’s remaining 4 ms beats A’s remaining 17 — B runs 3-7, A resumes 7-24, the average wait cut from 8.5 ms to 2 ms.',
                svg: os32SrtfWalkSvg(),
              },
            ],
          },
          {
            q: 'Walk the flagship under round robin with q = 5 ms: give all seven bars, all three completions, both averages, every first response, and verify both ledger identities.',
            solution: [
              'Take the circular queue seeded A, B, C and the clock at 0: A runs 0-5 (15 ms left) and rejoins the tail behind B and C.',
              'So the walk continues: B 5-9 (4 < 5, done at 9), C 9-14 (preempted with 1 ms left), A 14-19 (preempted with 10 ms left), C 19-20 (done), then A alone: 20-25, 25-30 (done).',
              'Now read the completions: B at 9, C at 20, A at 30 — the short jobs finish EARLIER than under FCFS (24 and 30), the long one LATER (30 against 20).',
              'Check the identities bar by bar: A\u2019s slices 5 + 5 + 5 + 5 = 20 ms, C\u2019s 5 + 1 = 6 ms, B\u2019s 4 ms; waits A 10, B 5, C 14, and wait + burst = turnaround: 30, 9, 20.',
              'Hence the averages: wait $(10 + 5 + 14)/3 = 29/3 \\approx 9.67$ ms, turnaround $(30 + 9 + 20)/3 = 59/3 \\approx 19.67$ ms — with first responses 0, 5 and 9 ms, every job answered within one round.',
            ],
            answer:
              'Seven bars; completions B 9, C 20, A 30; average wait 29/3 ≈ 9.67 ms; average turnaround 59/3 ≈ 19.67 ms; responses 0, 5, 9 ms.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A fresh trio, designed for this exercise: X = 12 ms, Y = 5 ms, Z = 7 ms, all arriving at 0 in the order X, Y, Z. Price it under FCFS and under round robin with q = 4 ms. What does an interactive user feel, and what does the batch job pay?',
            solution: [
              'Take the FCFS walk first: X 0-12, Y 12-17, Z 17-24 — waits 0, 12, 17 (average $29/3 \\approx 9.67$ ms), turnarounds 12, 17, 24 (average $53/3 \\approx 17.67$ ms), first responses 0, 12, 17 ms.',
              'So seed the circular queue X, Y, Z with q = 4: X 0-4 (8 left), Y 4-8 (1 left), Z 8-12 (3 left), X 12-16 (4 left), Y 16-17 (done), Z 17-20 (done), X 20-24 (done).',
              'Now read the completions: Y at 17, Z at 20, X at 24 — and check the bars: X ran 4 + 4 + 4 = 12 ms, Y 4 + 1 = 5 ms, Z 4 + 3 = 7 ms.',
              'Check the ledger: waits X 12, Y 12, Z 13 — each wait plus burst gives the turnarounds 24, 17, 20; the averages are $37/3 \\approx 12.33$ ms of wait and $61/3 \\approx 20.33$ ms of turnaround.',
              'Hence the trade: first responses fell from 0, 12, 17 to 0, 4, 8 — the interactive feel arrives inside the first round — while the batch job X stretches from 12 ms to 24 ms end-to-end. Round robin buys responsiveness with the long job\u2019s completion time.',
            ],
            answer:
              'FCFS: average wait 29/3 ≈ 9.67 ms, responses 0, 12, 17 ms · RR-4: average wait 37/3 ≈ 12.33 ms, responses 0, 4, 8 ms, X stretched to 24 ms.',
          },
          {
            q: 'The quantum dial: your entire burst census is the flagship\u2019s {4 ms, 6 ms, 20 ms}, and the candidates are q = 2, q = 5, q = 60. Apply the quantum trade and the 80-percent rule: what does each candidate collapse into, and which one is the honest middle?',
            solution: [
              'Take q = 60 first: 60 exceeds every burst, so the timer never fires mid-burst — the walk is literally A 0-20, B 20-24, C 24-30, which IS the FCFS schedule. A very large quantum degenerates round robin into FCFS, and the convoy returns.',
              'So take q = 2 at the other end: the timer must carve A into ten 2 ms slices, C into three, B into two — fifteen timer-driven slices with a switch between each pair, and the switch overhead begins to dominate the walk.',
              'Now q = 5 in the middle: A needs four slices, C two, B one — seven slices, and every job is answered inside the first round, with first responses 0, 5, 9 ms.',
              'Check the 80-percent rule on this census: bursts shorter than the quantum — q = 2 catches none of the three, q = 5 catches only B (one in three), q = 60 catches all three. A three-burst teaching census cannot literally satisfy an 80-percent target, because the rule is stated for REAL burst histograms — the exponential census of 3.1, where short bursts dominate.',
              'Hence q = 5 is the only candidate in the honest middle: q = 60 is FCFS in a costume, q = 2 is a switch storm — and on a real histogram you would set q just past the burst length that 80 percent of the census falls under.',
            ],
            answer:
              'q = 60 collapses to the FCFS walk; q = 2 drowns in fifteen timer-driven slices; q = 5 is the honest middle (responses 0, 5, 9 ms).',
            figures: [
              {
                caption:
                  'The quantum trade: a far-too-small quantum saws the flagship into slivers separated by switch overhead; a far-too-large quantum (q = 60 ms) never interrupts a burst and reproduces the FCFS schedule exactly — the convoy returns; the honest middle (q = 5 ms) is the seven-bar walk of section 6, with every job answered inside one round. The dial-setting guide: 80 percent of CPU bursts should be shorter than the quantum.',
                svg: os32QuantumTradeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
