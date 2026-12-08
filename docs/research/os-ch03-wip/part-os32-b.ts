import type { Block } from '../../../src/data/library/types'

function os32SrtfWalkSvg(): string {
  const X = (t: number) => 170 + 20 * t
  let s =
    '<svg viewBox="0 0 880 270" role="img" aria-label="The preemption witness: A of 20 ms arrives at 0 and starts; B of 4 ms arrives at t equals 3 when A has 17 ms remaining. The remaining-time rule hands the CPU to B at t equals 3: B runs 3 to 7, A resumes 7 to 24. A waits 4 ms, B waits 0, and the pair average wait falls from 8.5 ms to 2 ms.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">The preemption witness — the t = 3 switch</text>'
  s +=
    '<text x="170" y="44" font-size="12" fill="#0d9488">A = 20 ms arrives at 0 and starts · B = 4 ms arrives at t = 3</text>'
  s += `<text x="230" y="60" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">t = 3 · B arrives needing 4 ms</text>`
  s += `<line x1="230" y1="64" x2="230" y2="140" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>`
  s +=
    '<text x="162" y="92" text-anchor="end" font-size="12" font-weight="bold" fill="#0f766e">A</text>'
  s += `<rect x="${X(0)}" y="72" width="${X(3) - X(0)}" height="30" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
  s += `<rect x="${X(3)}" y="72" width="${X(7) - X(3)}" height="30" fill="#ffedd5" stroke="#ea580c" stroke-width="1"/>`
  s += `<text x="${X(5)}" y="92" text-anchor="middle" font-size="10" font-weight="bold" fill="#ea580c" stroke="#ffffff" stroke-width="3" paint-order="stroke">A waits 4 ms</text>`
  s += `<rect x="${X(7)}" y="72" width="${X(24) - X(7)}" height="30" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
  s += `<text x="${X(1.5)}" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">A</text>`
  s += `<text x="${X(15.5)}" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">A</text>`
  s +=
    '<text x="656" y="92" font-size="11" fill="#0f766e">A done at t = 24</text>'
  s +=
    '<text x="162" y="128" text-anchor="end" font-size="12" font-weight="bold" fill="#0f766e">B</text>'
  s +=
    '<line x1="172" y1="126" x2="224" y2="126" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="3 3"/>'
  s +=
    '<text x="197" y="120" text-anchor="middle" font-size="10" fill="#0f766e">arrives at 3</text>'
  s += `<rect x="${X(3)}" y="108" width="${X(7) - X(3)}" height="30" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
  s += `<text x="${X(5)}" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">B</text>`
  s +=
    '<text x="318" y="128" font-size="11" fill="#0f766e">B done at t = 7</text>'
  s +=
    '<rect x="170" y="156" width="430" height="56" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>'
  s +=
    '<text x="184" y="178" font-size="12" font-weight="bold" fill="#166534">the SRTF rule — run the least REMAINING time</text>'
  s +=
    '<text x="184" y="200" font-size="12" fill="#ea580c">A has 17 ms left · B needs 4 ms → 4 &lt; 17 → B preempts</text>'
  s +=
    '<rect x="620" y="156" width="250" height="56" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>'
  s +=
    '<text x="634" y="178" font-size="12" fill="#166534">A waits 4 ms · B waits 0 ms</text>'
  s +=
    '<text x="634" y="200" font-size="12" font-weight="bold" fill="#ea580c">average wait 8.5 → 2 ms</text>'
  s +=
    '<text x="170" y="238" font-size="12" fill="#166534">non-preemptive SJF would run A to its end: B would wait 17 ms — the switch at t = 3 is the whole difference</text>'
  s +=
    '<text x="170" y="258" font-size="12" fill="#0d9488">read it as priority: B\u2019s remaining time outranks A\u2019s at t = 3 — the next section generalizes this switch</text>'
  s += '</g></svg>'
  return s
}

function os32AgingTableSvg(): string {
  const X = (t: number) => 170 + 20 * t
  let s =
    '<svg viewBox="0 0 880 356" role="img" aria-label="The priority trio P1, P2, P3 with bursts 8, 5 and 9 ms runs in priority order P1 0 to 8, P2 8 to 13, P3 13 to 22, with waits 0, 8 and 13 ms and average 7 ms. Below, the starvation scenario: an endless 4-point high-priority stream against a ready P3, and the aging table — one earned point per 10 ms waited lifts P3 to 5 points at 50 ms of waiting, past the stream, so starvation ends.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="440" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">Starvation and the aging cure — the climb is relentless</text>'
  s +=
    '<text x="10" y="52" font-size="12" font-weight="bold" fill="#0f766e">the trio in priority order</text>'
  const segs: [number, number, string][] = [[0, 8, 'P1'], [8, 13, 'P2'], [13, 22, 'P3']]
  for (const seg of segs) {
    s += `<rect x="${X(seg[0])}" y="58" width="${(seg[1] - seg[0]) * 20}" height="28" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${X((seg[0] + seg[1]) / 2)}" y="77" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534" stroke="#ffffff" stroke-width="3" paint-order="stroke">${seg[2]}</text>`
  }
  const ticks: [number, number][] = [[0, 170], [8, 330], [13, 430], [22, 610]]
  for (const tk of ticks) {
    s += `<line x1="${tk[1]}" y1="86" x2="${tk[1]}" y2="92" stroke="#d97706" stroke-width="1"/>`
    s += `<text x="${tk[1]}" y="104" text-anchor="middle" font-size="11" fill="#65a30d">${tk[0]}</text>`
  }
  s +=
    '<text x="626" y="70" font-size="11" fill="#0d9488">bursts 8, 5, 9 ms</text>'
  s +=
    '<text x="626" y="86" font-size="11" fill="#0d9488">importance, not length, orders them</text>'
  s +=
    '<text x="170" y="122" font-size="11" fill="#166534">waits: P1 0 ms · P2 8 ms · P3 13 ms — average 7 ms</text>'
  s +=
    '<line x1="10" y1="136" x2="870" y2="136" stroke="#fcd34d" stroke-width="1"/>'
  s +=
    '<text x="10" y="160" font-size="12" font-weight="bold" fill="#dc2626">the starvation risk</text>'
  for (let i = 0; i < 6; i++) {
    const bx = 170 + i * 56
    s += `<rect x="${bx}" y="168" width="48" height="20" fill="#fef3c7" stroke="#dc2626" stroke-width="1"/>`
    s += `<text x="${bx + 24}" y="182" text-anchor="middle" font-size="11" fill="#166534">HP</text>`
  }
  s +=
    '<text x="512" y="182" font-size="11" fill="#dc2626">… the stream never ends</text>'
  s +=
    '<rect x="170" y="196" width="110" height="22" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>'
  s +=
    '<text x="225" y="211" text-anchor="middle" font-size="12" font-weight="bold" fill="#166534">P3 (low)</text>'
  s +=
    '<text x="292" y="211" font-size="11" fill="#dc2626">ready at 0 — never picked while the stream lasts</text>'
  s +=
    '<text x="10" y="240" font-size="12" font-weight="bold" fill="#0f766e">the cure — aging</text>'
  s +=
    '<text x="170" y="240" font-size="12" fill="#166534">+1 priority point per 10 ms waited (the stream\u2019s class sits at 4 points in this instance)</text>'
  const colX = [280, 361, 442, 523, 604, 685]
  const colW = 81
  s +=
    '<rect x="170" y="252" width="596" height="22" fill="#fef3c7" stroke="#fcd34d" stroke-width="1"/>'
  s +=
    '<rect x="170" y="274" width="596" height="26" fill="none" stroke="#fcd34d" stroke-width="1"/>'
  s += '<line x1="170" y1="274" x2="766" y2="274" stroke="#fcd34d" stroke-width="1"/>'
  for (const cx of colX) {
    s += `<line x1="${cx}" y1="252" x2="${cx}" y2="300" stroke="#fcd34d" stroke-width="1"/>`
  }
  s +=
    '<text x="225" y="267" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">waited</text>'
  const waited = ['0 ms', '10 ms', '20 ms', '30 ms', '40 ms', '50 ms']
  waited.forEach((w, i) => {
    s += `<text x="${colX[i] + colW / 2}" y="267" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">${w}</text>`
  })
  s +=
    '<text x="225" y="292" text-anchor="middle" font-size="11" fill="#166534">earned points</text>'
  const pts = ['0', '+1', '+2', '+3', '+4', '+5']
  pts.forEach((p, i) => {
    const last = i === 5
    if (last) {
      s += `<rect x="${colX[i]}" y="274" width="${colW}" height="26" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>`
    }
    s += `<text x="${colX[i] + colW / 2}" y="292" text-anchor="middle" font-size="12.5" font-weight="${last ? 'bold' : 'normal'}" fill="${last ? '#ea580c' : '#166534'}">${p}</text>`
  })
  s +=
    '<text x="170" y="322" font-size="12" font-weight="bold" fill="#ea580c">at 50 ms waited: 5 &gt; 4 — P3 outranks every newcomer and finally runs</text>'
  s +=
    '<text x="170" y="344" font-size="12.5" fill="#166534">starvation is a policy bug — under a climb this linear, it has a deadline</text>'
  s += '</g></svg>'
  return s
}

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'Priority Scheduling: Importance, Starvation, and Aging',
  },
  {
    kind: 'para',
    text: 'SJF has been hiding a generalization. Call the inverse of the next burst a priority — small burst, high priority — and SJF becomes a special case of priority scheduling: associate a number with each process, and the CPU goes to the highest; ties break FCFS. The general form lets the number mean anything. Some priorities are internal, computed from measurable quantities — memory needs, burst ratios, time limits; others are external, imported from outside the operating system: importance, funding level, department, politics. And mind the convention trap: some systems print high priority as a small number, others as a large one, and the two kinds of manual must never be mixed. Our aging rule needs a direction, so we fix one loudly: in this lesson priorities are POINTS, and more points runs first.',
  },
  {
    kind: 'para',
    text: 'The priority flagship is a fresh trio, because importance is a different key than length. P1 is high priority with an 8 ms burst, P2 is mid with 5 ms, P3 is low with 9 ms; all three arrive at 0. Priority order runs P1 0-8, P2 8-13, P3 13-22. The ledger: waits 0, 8, 13 — average 7 ms; turnarounds 8, 13, 22 — average $43/3 \\approx 14.33$ ms. Notice what the key did and did not do. Had the trio been scheduled by length, the SJF order would be P2 (5 ms), P1 (8 ms), P3 (9 ms) with waits 0, 5, 13 — average 6 ms. Honoring importance over length cost exactly 1 ms of average wait on this roster. Sometimes importance is worth 1 ms; the scheduler\u2019s job is to make that a decision rather than an accident.',
  },
  {
    kind: 'para',
    text: 'Priority scheduling inherits the preemption axis too. A preemptive priority scheduler compares every arrival\u2019s priority with the runner\u2019s and displaces on sight; a non-preemptive one parks the newcomer at the HEAD of the ready queue and waits for the current burst to end. Run the trio\u2019s case to feel the difference: suppose P2 is mid-burst when a fresh high-priority job arrives — the preemptive scheduler hands the CPU over at once, while the non-preemptive one makes the newcomer wait out P2\u2019s remainder (though still ahead of P3). You have already met the archetype: the SRTF switch of Illustration 2 is a priority decision in disguise — at t = 3, B\u2019s remaining time outranked A\u2019s, and the CPU changed hands mid-burst. The figure below redraws that witness as the general shape of every preemption: an arrival line, a comparison, a switch, and two ledgers.',
  },
  {
    kind: 'figure',
    caption:
      'The preemption witness read as a priority decision. A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3, when A has 17 ms remaining. The remaining-time rule — 4 < 17 — hands B the CPU at t = 3: B runs 3-7, A resumes 7-24. The pair\u2019s average wait falls from 8.5 ms (non-preemptive SJF) to 2 ms (SRTF), and B\u2019s first response becomes immediate.',
    svg: os32SrtfWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Now the honesty the numbers so far have dodged. A priority scheduler asks, at every decision, only who is MOST important — never who has been waiting longest. So a low-priority process can be left waiting forever: as long as somebody outranks it at every decision instant, it never runs. The banked name is indefinite blocking, and the plainer word is starvation. It is not slowness; it is forever. A steady stream of higher-priority arrivals is all it takes, and real systems have steady streams.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Six years in the ready queue',
    text: 'The field\u2019s favorite starvation story is a rumor, and it is always told as a rumor: when the IBM 7094 at MIT was shut down in 1973, the story goes, the operators found a low-priority process that had been submitted in 1967 and had never yet run. Six years runnable, never chosen. Whether or not the log line ever existed, the rumor survives because every systems person has met the mechanism it describes.',
  },
  {
    kind: 'para',
    text: 'The classic cure is aging: gradually raise the effective priority of processes that wait, so that importance loses, slowly and by rule, to patience. Our rule adds one priority point per 10 ms of waiting. The climb is linear, and the linearity is the entire argument — the stream\u2019s class sits still while the waiter\u2019s points only rise, so the crossing is a matter of arithmetic, not luck. Under aging, starvation has a deadline.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Aging',
    text: 'Gradually increasing the effective priority of processes that wait in the system for a long time — the classical cure for indefinite blocking. Our pinned rule: one priority point per 10 ms waited; the longer a process waits, the higher its effective priority climbs, until the stream can no longer outrank it.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The aging table walked',
    steps: [
      'Take P3 arriving at 0 into a busy system, and suppose the high-priority stream\u2019s class sits at 4 points — a designed instance to make the climb concrete.',
      'So at arrival P3 holds 0 points and loses every comparison: 0 < 4.',
      'Now let the clock do the work: at 10 ms of waiting P3 holds 1 point; at 20 ms, 2; at 30 ms, 3; at 40 ms, 4 — a tie with the stream, and a tie is not a win.',
      'Check at 50 ms: P3 holds 5 points, and 5 > 4 — P3 outranks every member of the stream, no tie-break needed.',
      'Hence the stream must yield: the scheduler\u2019s next decision picks P3, and starvation ends. The walk is pure arithmetic — one point per 10 ms — and the crossing point is a subtraction problem, not a policy debate.',
    ],
    answer:
      'The aging walk: 0, 1, 2, 3, 4, 5 points at 0, 10, 20, 30, 40, 50 ms of waiting — at 50 ms, P3\u2019s 5 points outrank the 4-point stream and it finally runs.',
  },
  {
    kind: 'figure',
    caption:
      'The priority trio and the aging cure. Top: the priority order P1 0-8, P2 8-13, P3 13-22 — waits 0, 8, 13 ms, average 7 ms. Bottom: the starvation scenario (an endless 4-point high-priority stream against a ready P3) and the aging table — one earned point per 10 ms waited lifts P3 past the stream\u2019s class at 50 ms of waiting, and starvation ends.',
    svg: os32AgingTableSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The aging step',
    lines: [
      {
        code: 'every 10 ms, for each waiting process p: points[p] ← points[p] + 1',
        note: 'the pinned rule: +1 point per 10 ms waited',
      },
      {
        code: 'on each scheduling decision: run the ready process with the most points',
        note: 'our loud convention: more points runs first',
      },
      {
        code: 'ties break FCFS — the longest-waiting process wins',
        note: 'the banked tie rule for equal priorities',
      },
    ],
    note: 'The stream can hold its class forever; a waiter cannot hold its points still. That asymmetry is why starvation gets a deadline.',
  },
  {
    kind: 'para',
    text: 'Two design notes before moving on. First, aging is a policy PARAMETER, not a law of nature: the climb rate — ours, one point per 10 ms — trades how quickly the system forgives a low class against how strictly it honors importance; 3.3\u2019s multilevel feedback queues make the same trade with queue hops instead of points. Second, aging composes with any pick rule: it is not a fourth algorithm but a patch bolted onto priority scheduling\u2019s starvation bug — which is why the census table at the close lists it as a cure, not a competitor.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'priority scheduling',
        def: 'The CPU goes to the highest-priority process, ties FCFS; SJF is the special case where priority is the inverse of the next burst. Priorities may be internal (measured) or external (importance, funding, politics).',
      },
      {
        term: 'indefinite blocking — starvation',
        def: 'A ready process that never runs because a stream of higher-priority arrivals keeps outranking it at every decision instant. Not slowness — forever.',
      },
      {
        term: 'aging',
        def: 'The classic cure: gradually raising the effective priority of processes that wait — ours adds one priority point per 10 ms of waiting, so starvation has a deadline.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Round Robin: The Time-Sliced Workhorse',
  },
  {
    kind: 'para',
    text: 'Round robin is FCFS with a clock and a conscience. A small unit of time — the time quantum, or time slice, q — is defined; the ready queue becomes a circular queue; and the scheduler grants the head process up to q ms. One of two things happens: the burst is shorter than q, and the process releases the CPU voluntarily when it finishes; or the timer fires at q, the process is preempted, and it rejoins the tail while the next head runs. New arrivals join the tail as well. The design target is time sharing: nobody monopolizes, everybody rotates. If n processes are runnable, each gets $1/n$ of the CPU in chunks of at most q, and no process waits longer than $(n-1) \\times q$ for its next slice.',
  },
  {
    kind: 'algorithm',
    title: 'The round-robin walk',
    lines: [
      { code: 'ready ← circular queue, seeded in arrival order; clock ← 0' },
      { code: 'while any process has time left:' },
      { code: '    p ← head of ready' },
      {
        code: '    slice ← min(q, remaining[p])',
        note: 'a short burst quits early and voluntarily',
      },
      {
        code: '    run p for slice ms; clock ← clock + slice; remaining[p] ← remaining[p] − slice',
      },
      {
        code: '    if remaining[p] > 0: append p to tail of ready',
        note: 'the timer fired: preempt and rotate',
      },
      { code: '    else: completion[p] ← clock' },
      {
        code: 'wait[p] ← turnaround[p] − burst[p]',
        note: 'the ledger identity: bars must sum back to the burst',
      },
    ],
    note: 'Two exits from a slice: the voluntary release (cheap) and the timer eviction (a context switch). The quantum dial decides how often the expensive exit fires.',
  },
  {
    kind: 'para',
    text: 'Walk the flagship with q = 5 ms. A runs 0-5 and is preempted with 15 ms left, rejoining the queue behind B and C. B runs 5-9 — its 4 ms burst fits inside the quantum, so it finishes and never returns. C runs 9-14, preempted with 1 ms left. A runs 14-19, preempted with 10 ms left. C returns for its last millisecond, 19-20, and finishes. Then A is alone: 20-25, 25-30, done. Seven bars where FCFS needed three, and a completely different story in the ledger.',
  },
  {
    kind: 'para',
    text: 'The completions: B at 9, C at 20, A at 30. The waits: A sits out 5-14 and 19-20 for 10 ms; B waits 0-5 for 5 ms; C waits 0-9 and 14-19 for 14 ms — average $(10 + 5 + 14)/3 = 29/3 \\approx 9.67$ ms. The turnarounds: 30, 9, 20 — average $59/3 \\approx 19.67$ ms. Check both identities before trusting any of it: A\u2019s slices 5 + 5 + 5 + 5 sum to its 20 ms burst, C\u2019s 5 + 1 to its 6, B\u2019s 4 stands alone; and each wait plus burst reproduces its turnaround — 10 + 20 = 30, 5 + 4 = 9, 14 + 6 = 20. The response column is where round robin earns its keep: first slices at 0, 5 and 9 ms, every job answered inside one round. FCFS made B wait 20 ms and C wait 24 ms just to be first scheduled; the rotation bound $(n-1)q = 10$ ms is honored with room to spare, and it tightens to 5 ms once B finishes and only two competitors remain.',
  },
  {
    kind: 'formula',
    name: 'The rotation bound',
    latex: "\\text{gap between slices} \\le (n-1) \\times q",
    note: 'With n = 3 runnable processes and q = 5 ms: at most 10 ms between a process\u2019s slices; the bound tightens as the queue drains.',
  },
  {
    kind: 'para',
    text: 'Say plainly what round robin did to each job. B and C — the short, interactive-shaped jobs — finish EARLIER than under FCFS: B at 9 against 24, C at 20 against 30. A — the long job — finishes LATER: 30 against 20. The average wait lands between FCFS\u2019s 14.67 ms and SJF\u2019s 4.67 ms, and the response column collapses. That is the pinned verdict on this algorithm: round robin shortens the response to every task but stretches the long one\u2019s completion. An interactive user feels the first half of that sentence; a batch user feels the second. Neither is wrong — they are the same coin, spent by different people.',
  },
  {
    kind: 'para',
    text: 'Round robin is also the discipline that pays the dispatcher most often: every forced rotation is a context switch — the mode-transition toll of chapter 1\u2019s kernel/user crossings, collected by the dispatcher — and this walk hands the CPU over six times where FCFS handed it over twice. That expense is not a detail; it is one horn of the trade that decides the quantum.',
  },
  {
    kind: 'para',
    text: 'Everything above depends on the dial. Make q very large and round robin degenerates into FCFS: on our flagship, any q of 20 ms or more never fires the timer mid-burst, and the walk is literally A 0-20, B 20-24, C 24-30 — FCFS in a costume, convoy and all. Make q very small and the overhead swamp takes over: the CPU saws every job into slivers and pays a switch between each pair of slivers, until the walk is mostly switching with brief bursts of work in between. The banked rule of thumb for the dial: 80 percent of CPU bursts should be shorter than the quantum. Test it on our toy census of {4, 6, 20} ms with q = 5: only B\u2019s 4 ms fits inside a slice — one burst in three, 33 percent, nowhere near 80. The failure is the census\u2019s, not the rule\u2019s: three jobs are a teaching toy, while the rule is stated for real burst histograms — the exponential census of 3.1, where short bursts dominate and a well-placed q lets most bursts finish inside a single slice with no forced switch at all.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The quantum trade is a repeat mark',
    text: 'Two-mark concept, both lines: a very large quantum degenerates round robin into FCFS; a very small one lets switch overhead dominate; the rule of thumb is that 80 percent of CPU bursts should be shorter than the quantum. On the GATE CSE S8 and UGC NET U5 registers that exact triplet reappears year after year — and the numerical drill beside it is the RR walk, so rehearse the seven bars of this section until they fall out of your hand.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'time quantum — time slice',
        def: 'The slice of CPU time, q, that a round-robin scheduler grants at once; the timer interrupts at q if the burst runs longer, and the preempted process rejoins the tail.',
      },
      {
        term: 'round robin',
        def: 'FCFS plus clock preemption on a circular ready queue: each runnable process gets 1/n of the CPU in chunks of at most q and never waits more than (n − 1) × q for its next slice.',
      },
    ],
  },
]
