import type { Block } from '../../../src/data/library/types'

// ==================== seat 10.2, part c — the census as method; the doorstep; quiz + exercises ====================
// Figure builders: THE EAT PANEL (hit path against miss path, the weighted verdict) and
// THE FORK TREE (four doublings to 16 processes, 15 children + the 1 original) — both used in
// the exercises below — and THE STUCK-STATE PANEL (Available (0,1), no first candidate).

function os102EatPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const box = (x: number, y: number, w: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="32" rx="6" fill="#ffedd5" stroke="${stroke}" stroke-width="1.4"/>
  <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="10.5" fill="#166534" ${halo} ${F}>${label}</text>`
  const link = (x1: number, x2: number, y: number) =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="#ea580c" stroke-width="1.8"/>
  <path d="M ${x2} ${y} L ${x2 - 10} ${y - 5} L ${x2 - 10} ${y + 5} Z" fill="#ea580c"/>`
  return `<svg viewBox="0 0 760 386" role="img" aria-label="The EAT panel. The hit path, probability 0.8: TLB lookup 20 ns plus one memory access 100 ns, equaling 120 ns. The miss path, probability 0.2: TLB lookup 20 ns, then the page-table fetch from memory 100 ns, then the data fetch 100 ns, equaling 220 ns. The verdict: EAT = 0.8 times 120 plus 0.2 times 220 = 96 plus 44 = 140 ns — 40 ns above the raw 100-ns access." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE EAT COUSIN — TWO PATHS, ONE WEIGHTED PRICE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>TLB lookup 20 ns · memory access 100 ns · hit rate 80%</text>

  <rect x="24" y="58" width="712" height="104" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="40" y="80" font-size="11" font-weight="700" fill="#166534" ${F}>THE HIT PATH — probability 0.8</text>
  ${box(40, 92, 150, 'TLB lookup · 20 ns', '#16a34a')}
  ${link(192, 222, 108)}
  ${box(224, 92, 170, 'memory access · 100 ns', '#16a34a')}
  <text x="412" y="112" font-size="12" font-weight="700" fill="#ea580c" ${F}>= 120 ns</text>
  <text x="40" y="150" font-size="9.5" fill="#0f766e" ${F}>one TLB consult + one memory fetch for the data — the translation was cached</text>

  <rect x="24" y="174" width="712" height="122" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  <text x="40" y="196" font-size="11" font-weight="700" fill="#166534" ${F}>THE MISS PATH — probability 0.2</text>
  ${box(40, 208, 150, 'TLB lookup · 20 ns', '#d97706')}
  ${link(192, 222, 224)}
  ${box(224, 208, 190, 'page-table fetch · 100 ns', '#d97706')}
  ${link(416, 446, 224)}
  ${box(450, 208, 170, 'the data fetch · 100 ns', '#d97706')}
  <text x="636" y="228" font-size="12" font-weight="700" fill="#ea580c" ${F}>= 220 ns</text>
  <text x="40" y="270" font-size="9.5" fill="#0f766e" ${F}>the TLB misses, so the page-table entry is fetched from memory BEFORE the data — two memory trips</text>

  <rect x="24" y="310" width="712" height="68" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.8"/>
  <text x="380" y="338" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c" ${halo} ${F}>EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns</text>
  <text x="380" y="360" text-anchor="middle" font-size="10" fill="#166534" ${F}>the weighted price of translation at an 80% hit rate — 40 ns above the raw 100-ns access</text>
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
  const nodes: string[] = [`<circle cx="${xs[0][0]}" cy="${levelY[0]}" r="8" fill="#16a34a"/>`]
  for (let d = 1; d <= 3; d++)
    for (const x of xs[d])
      nodes.push(`<circle cx="${x}" cy="${levelY[d]}" r="5" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>`)
  for (const x of xs[4])
    nodes.push(`<circle cx="${x}" cy="${levelY[4]}" r="5" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>`)
  const labels = ['start — 1 process', 'after fork 1 — 2', 'after fork 2 — 4', 'after fork 3 — 8', 'after fork 4 — 16']
  const levelLabels = labels
    .map((t, d) => `<text x="24" y="${levelY[d] + 3.5}" font-size="9.5" fill="#0f766e" font-weight="600" ${F}>${t}</text>`)
    .join('\n  ')
  return `<svg viewBox="0 0 760 412" role="img" aria-label="The fork tree: one original process at the root; the count doubles per fork — after fork 1 there are 2 processes, after fork 2 there are 4, after fork 3 there are 8, after fork 4 there are 16 — so four forks leave 16 processes: 15 children plus the 1 original, every survivor having executed each remaining call." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE FORK TREE — FOUR FORKS, SIXTEEN PROCESSES</text>
  <text x="450" y="46" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534" ${F}>the original</text>
  ${levelLabels}
  ${edges.join('\n  ')}
  ${nodes.join('\n  ')}
  <rect x="24" y="348" width="712" height="56" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="372" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${F}>THE COUNT — 4 forks → 2⁴ = 16 processes: 15 children + the 1 original</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#166534" ${F}>every surviving process executes each remaining fork — chapter 2’s PCB census, repriced cold</text>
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
      (r, i) => `<rect x="24" y="${60 + i * 60}" width="712" height="52" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="36" y="${70 + i * 60}" width="46" height="32" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="59" y="${91 + i * 60}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${F}>${r.p}</text>
  <text x="100" y="${91 + i * 60}" font-size="10" fill="#166534" ${F}>${r.why}</text>
  <text x="724" y="${91 + i * 60}" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626" ${F}>CANNOT finish</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The stuck state: with the same Needs P1 (7,4), P2 (1,2), P3 (1,1) but Available (0,1), every process fails the fit test — P1 fails both coordinates, P2 fails both, P3 fits R2 but fails R1 — so there is no first candidate and the safety walk halts before it starts; the verdict is unsafe, not yet deadlock." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE STUCK STATE — AVAILABLE (0, 1), NO FIRST CANDIDATE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>the same table — Need P1 (7,4) · P2 (1,2) · P3 (1,1) — but the free pool is (0, 1), not (3, 3)</text>
  ${cards}
  <rect x="24" y="248" width="712" height="84" rx="10" fill="#fef3c7" stroke="#dc2626" stroke-width="1.8"/>
  <text x="380" y="276" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>NO FIRST CANDIDATE — the safety walk halts before it starts</text>
  <text x="380" y="298" text-anchor="middle" font-size="10" fill="#166534" ${F}>the fit test is a CONJUNCTION: a process needs BOTH coordinates to fit, and none of the three clears R1</text>
  <text x="380" y="320" text-anchor="middle" font-size="10" fill="#166534" ${F}>unsafe is not yet deadlock — it means the state could deadlock; avoidance refuses the grant that lands here</text>
</svg>`
}

export const blocks102c: Block[] = [
  { kind: 'heading', text: 'The Census as Method' },
  {
    kind: 'para',
    text: 'Four cousins, four verdicts — now the method behind choosing them. Of everything ten chapters built, why do exactly these four crafts carry the examination’s numerical weight? Because they compress. Each takes a chapter’s machinery and reduces it to a procedure that fits in ninety seconds and lands on one checkable number: the trace prices a scheduler, the walk prices the deadlock machinery, the weighted paths price the memory hierarchy, the tree prices the process model. Checkability is the point — a mark scheme can verify 9.5 or 140 ns, so the GATE CSE S8 paper returns to these four shapes year after year under fresh paint.',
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
    text: 'The ninety-second recipes, one per craft — short enough to hold under exam pressure, complete enough to finish inside the clock:',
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
    text: 'Each craft also owns a family of distractors, and the census collects them in one place. Learn the traps as shapes rather than as specific wrong numbers, because the examination repaints them every year — the shapes are what repeat.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The distractor census, one line per craft',
    text: 'GANTT — the wait/turnaround swap (13.5 against 23, 9.5 against 19); the total against the average (16 saved wait-seconds, 4.0 per job); the response-time ghost. BANKER — testing Max where Need belongs: against Maxes, P3’s (4,4) fails the opening pool (3,3) and even the post-P2 (5,3), so a perfectly safe cousin gets mis-declared unsafe; and the unsafe-equals-deadlocked confusion. EAT — the two raw paths (120, 220), the unweighted mean (170), the half-finished weighting (96). FORK — 16 against 15, and the one-child-per-fork miscount (5) that forgets every survivor forks on.',
  },
  {
    kind: 'para',
    text: 'The census is not examination preparation; it is the book’s proof of purchase. Chapter 3 taught the criteria panel as theory; here the panel computed 13.5 against 9.5. Chapter 5 taught the four conditions as dangers; here the walk turned them into a ledger that either ends at (8,7) or refuses to start. Chapter 6 taught translation as machinery; here the machinery priced itself at 140 ns. Chapter 2 taught fork as a system call; here the call became a tree with sixteen leaves. That is what understanding an engine has meant all along — not that you can visit it, but that you can RUN it, cold, on numbers you have never seen, in ninety seconds.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census is the payoff',
    text: 'Lesson 10.1 walked the one-page ladder and named each chapter’s flagship mechanism beside its station; this lesson is the same walk priced — each mechanism asked to compute on demand. A reader who can draw the trace, walk the table, weight the paths and count the tree holds the whole machine room in reflex. That was the point of ten chapters, and it is the honest difference between having read an operating-systems book and having learned one.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The craft census closes the machine room’s accounts. Ten chapters built the manager; 10.1 mapped it boot to guard; this lesson priced its engines; what remains is the door. Lesson 10.3 steps through it, onto the doorsteps the shelf has been promising: Distributed Systems, where the manager’s problems — naming, communication, the migration trio, the design issues — meet the network; and Cloud Computing, where the manager itself is rented at scale. The IaaS/PaaS/SaaS theory belongs to the Cloud Computing book by the shelf’s own division of labor — declared here, not duplicated. Before that door opens, this chapter wants the machine room left tidy: every engine able to run cold, every number able to prove itself.',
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
        explain: 'Under SJF the order is X, Z, W, Y: X waits 0, Z waits 4, W waits 4 + 8 = 12, Y waits 4 + 8 + 10 = 22 — a total of 38 wait-seconds over 4 jobs, an average of 9.5, so the first option is right. Option 1 quotes FCFS, where the waits [0, 10, 14, 30] average 13.5; it answers a different policy. Option 2 quotes this schedule’s average TURNAROUND — wait plus burst, [4, 12, 22, 38], averaging 19 — the classic wait/turnaround swap. Option 3 is the FCFS average turnaround, doubly wrong in policy and column. Option 4 averages the two schedules’ averages — (13.5 + 9.5) ÷ 2 = 14.5 — a number no engine computes; the schedule in force is the schedule you average.',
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
        explain: 'The Needs are P1 (7,4), P2 (1,2), P3 (1,1). Walking P2 first: (1,2) fits (3,3), so Work becomes (3,3) + (2,0) = (5,3); then P3: (1,1) fits, Work becomes (5,3) + (3,3) = (8,6); then P1: (7,4) fits (8,6), and Work ends at (8,7) — the system total — so P2 → P3 → P1 is a witness and option 3 is right. Option 0 fails at its first step: P1’s Need (7,4) exceeds (3,3) on R1, so no walk can open with P1. Option 1 opens legally with P3 — Work becomes (6,6) — but P1’s (7,4) still fails there (7 > 6), so the order dies at its second step. Option 2 fails after the legal P2 opening: Work (5,3) against P1’s (7,4) fails on R1 (7 > 5). Option 4 inverts the verdict — the state is safe precisely because a completing order exists; it is the (0,1) cousin that has no sequence at all.',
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
        explain: 'The hit path is 20 + 100 = 120 ns (one TLB consult, one memory trip) and the miss path is 20 + 100 + 100 = 220 ns (the consult misses, the page-table entry costs a memory trip, then the data costs another). Weighted: 0.8 × 120 = 96 and 0.2 × 220 = 44, so EAT = 96 + 44 = 140 ns — option 2. Option 0 prices only the hit path — the 80% majority — and ignores the 20% that pays 220; an average must carry both populations. Option 1 prices only the miss path, the mirror error. Option 3 stops at the hit term and forgets to add the miss term 44 — a half-finished weighting. Option 4 averages the two paths WITHOUT their probabilities — (120 + 220) ÷ 2 = 170 — which would be correct only at a 50% hit rate, not 80%.',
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
        explain: 'Every survivor forks on, so the count doubles per call: 1 → 2 → 4 → 8 → 16. After four forks, $2^{4} = 16$ processes exist, of which exactly 1 is the original — so 15 are children, which is option 1. Option 0 assumes only the original forks, one child per call — the classic miscount; after the first fork there are always two processes executing the second call. Option 2 stops one doubling short — that is three forks, $2^{3} = 8$. Option 3 over-doubles — 32 would need five doublings, and there are only four calls. Option 4 gets the total right but the census wrong: the original is nobody’s child, so the children number $16 - 1 = 15$, never 16.',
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
        explain: 'Test every Need against (0,1): P1’s (7,4) fails both coordinates (7 > 0 and 4 > 1); P2’s (1,2) fails both (1 > 0 and 2 > 1); P3’s (1,1) fits R2 (1 ≤ 1) but fails R1 (1 > 0) — and the fit test is a conjunction, so one failed coordinate kills the whole test. No process qualifies, the walk halts before it starts — the stuck state — and option 4 is right. Option 0 checks only the R2 coordinate of P3’s Need; R1 has zero units free and P3 needs one. Option 1 makes the same single-coordinate error for P2, whose Need fails R1 as well. Option 2 invents a largest-holder-first rule — no such rule exists; the walk tests Need against Available and nothing else. Option 3 confuses this state with the safe cousin, where reordering to P3 → P2 → P1 genuinely completes; here no FIRST candidate exists, so no order exists at all.',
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
