import type { Block } from '../../../src/data/library/types'

// Seat 6.4 — part c: SVG builders used in this file's exercise solutions (the demand
// ledger, the PFF control loop) + the LAST third: the PFF alternative, the chapter's
// ledger, the quiz, the exercises.
// Pinned ground: pins-os6.txt §D (the demand ledger D = Σ WSSᵢ — suspend on shortage;
// the PFF control loop — above the upper threshold give frames, below the lower take
// them away). Quiz keys pinned [0, 2, 3, 4, 1]. House palette (vivid warm only): #16a34a,
// #166534, #65a30d, #0d9488, #0f766e, #d97706, #ea580c, #dc2626, panels #fef3c7 /
// #ffedd5, separators #fcd34d, faint grids #5eead4; white only inside filled shapes.

function os64DemandSupplySvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  let s =
    '<svg viewBox="0 0 780 360" role="img" aria-label="The demand ledger: a supply of 14 shareable frames tiled exactly by process A with working-set size 5, process B with 4 and process C with 5, so demand equals supply; an arriving process D with working-set size 5 would push demand to 19, which exceeds the supply of 14 — the census prescribes suspending a process rather than starving everyone, and only a WSS-5 suspension restores the exact fit of 14." '
  s += font + '>'
  s += '<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE DEMAND LEDGER — D = Σ WSSᵢ AGAINST THE FRAME SUPPLY</text>'
  s += '<text x="390" y="42" text-anchor="middle" font-size="11" fill="#0f766e">three processes on the pinned trace — two at its peak (WSS 5), one at its t = 9 phase (WSS 4)</text>'
  s += '<rect x="40" y="64" width="560" height="36" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  for (let k = 1; k <= 13; k++) {
    s += `<line x1="${40 + k * 40}" y1="64" x2="${40 + k * 40}" y2="100" stroke="#fcd34d" stroke-width="1"/>`
  }
  s += '<text x="320" y="86" text-anchor="middle" font-size="11" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">the shareable frames — supply = 14</text>'
  s += '<rect x="40" y="124" width="200" height="36" rx="4" fill="#16a34a"/>'
  s += '<text x="140" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">process A · WSS 5</text>'
  s += '<rect x="240" y="124" width="160" height="36" rx="4" fill="#0d9488"/>'
  s += '<text x="320" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">process B · WSS 4</text>'
  s += '<rect x="400" y="124" width="200" height="36" rx="4" fill="#ea580c"/>'
  s += '<text x="500" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">process C · WSS 5</text>'
  s += '<text x="320" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">demand D = 5 + 4 + 5 = 14 — the exact fit: every working set fits</text>'
  s += '<line x1="40" y1="192" x2="40" y2="186" stroke="#d97706" stroke-width="1.4"/>'
  s += '<line x1="600" y1="192" x2="600" y2="186" stroke="#d97706" stroke-width="1.4"/>'
  s += '<line x1="40" y1="192" x2="600" y2="192" stroke="#d97706" stroke-width="1.4"/>'
  s += '<rect x="40" y="214" width="200" height="36" rx="6" fill="none" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="6 4"/>'
  s += '<text x="140" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ' + halo + '>arrives · WSS 5</text>'
  s += '<rect x="260" y="214" width="200" height="36" rx="6" fill="#ffedd5" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="360" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">14 + 5 = 19 &gt; 14</text>'
  s += '<rect x="476" y="214" width="284" height="36" rx="6" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="618" y="228" text-anchor="middle" font-size="10.5" fill="#dc2626">admit anyway and every process</text>'
  s += '<text x="618" y="243" text-anchor="middle" font-size="10.5" fill="#dc2626">falls below its working set</text>'
  s += '<rect x="40" y="272" width="560" height="48" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s += '<text x="320" y="291" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">the census prescribes: SUSPEND a process rather than starve everyone</text>'
  s += '<text x="320" y="308" text-anchor="middle" font-size="10.5" fill="#0f766e">suspend a WSS-5 process — demand returns to 4 + 5 + 5 = 14, the exact fit again</text>'
  s += '<text x="390" y="344" text-anchor="middle" font-size="11" font-style="italic" fill="#0f766e">demand is honest only when measured — the working set, never the declaration</text>'
  s += '</svg>'
  return s
}

function os64PffLoopSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const ang = Math.atan2(y2 - y1, x2 - x1)
    const hx = x2 - 7 * Math.cos(ang)
    const hy = y2 - 7 * Math.sin(ang)
    const p2x = hx - 4.2 * Math.sin(ang)
    const p2y = hy + 4.2 * Math.cos(ang)
    const p3x = hx + 4.2 * Math.sin(ang)
    const p3y = hy - 4.2 * Math.cos(ang)
    return (
      `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="1.8"/>` +
      `<polygon points="${x2},${y2} ${p2x},${p2y} ${p3x},${p3y}" fill="${color}"/>`
    )
  }
  let s =
    '<svg viewBox="0 0 780 320" role="img" aria-label="The PFF control loop: a fault-rate gauge with a lower and an upper bound; a reading below the lower bound takes frames away, a reading inside the band holds the allocation, a reading above the upper bound gives frames from the free pool; below the gauge, the measure, decide, act loop closes with negative feedback, steering the rate back into the band." '
  s += font + '>'
  s += '<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE PFF CONTROL LOOP — A THERMOSTAT FOR PAGE FAULTS</text>'
  s += '<text x="390" y="42" text-anchor="middle" font-size="11" fill="#0f766e">the kernel counts each process’s fault rate and steers it back into the band</text>'
  s += '<rect x="70" y="76" width="180" height="40" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>'
  s += '<text x="160" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">BELOW THE LOWER BOUND</text>'
  s += '<text x="160" y="106" text-anchor="middle" font-size="10" fill="#0f766e">over-provisioned — frames idle</text>'
  s += '<rect x="250" y="76" width="220" height="40" fill="#16a34a" fill-opacity="0.12" stroke="#16a34a" stroke-width="1.5"/>'
  s += '<text x="360" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">THE BAND</text>'
  s += '<text x="360" y="106" text-anchor="middle" font-size="10" fill="#0f766e">healthy — hold the allocation</text>'
  s += '<rect x="470" y="76" width="180" height="40" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="560" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ABOVE THE UPPER BOUND</text>'
  s += '<text x="560" y="106" text-anchor="middle" font-size="10" fill="#0f766e">starving — faults cost disk reads</text>'
  s += '<line x1="250" y1="70" x2="250" y2="122" stroke="#166534" stroke-width="1.2" stroke-dasharray="4 3"/>'
  s += '<line x1="470" y1="70" x2="470" y2="122" stroke="#166534" stroke-width="1.2" stroke-dasharray="4 3"/>'
  s += '<text x="250" y="136" text-anchor="middle" font-size="10" fill="#0f766e">the lower bound</text>'
  s += '<text x="470" y="136" text-anchor="middle" font-size="10" fill="#0f766e">the upper bound</text>'
  s += '<text x="650" y="136" text-anchor="end" font-size="10" fill="#0d9488">the fault rate →</text>'
  s += '<polygon points="134,62 146,62 140,72" fill="#d97706"/>'
  s += '<polygon points="354,62 366,62 360,72" fill="#16a34a"/>'
  s += '<polygon points="554,62 566,62 560,72" fill="#dc2626"/>'
  s += arrow(140, 116, 140, 148, '#d97706')
  s += arrow(360, 116, 360, 148, '#16a34a')
  s += arrow(560, 116, 560, 148, '#dc2626')
  s += '<rect x="70" y="150" width="210" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>'
  s += '<text x="175" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">TAKE FRAMES — back to the pool</text>'
  s += '<rect x="310" y="150" width="160" height="36" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s += '<text x="390" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">HOLD — nothing to do</text>'
  s += '<rect x="500" y="150" width="240" height="36" rx="8" fill="#ffedd5" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="620" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">GIVE FRAMES — the set is too small</text>'
  s += '<rect x="70" y="210" width="200" height="52" rx="9" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s += '<text x="170" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">MEASURE</text>'
  s += '<text x="170" y="248" text-anchor="middle" font-size="10" fill="#0f766e">counts the faults per reference</text>'
  s += '<rect x="300" y="210" width="200" height="52" rx="9" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s += '<text x="400" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">DECIDE</text>'
  s += '<text x="400" y="248" text-anchor="middle" font-size="10" fill="#0f766e">give · hold · take</text>'
  s += '<rect x="530" y="210" width="200" height="52" rx="9" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s += '<text x="630" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">ACT</text>'
  s += '<text x="630" y="248" text-anchor="middle" font-size="10" fill="#0f766e">frames move to or from the process</text>'
  s += arrow(272, 236, 296, 236, '#16a34a')
  s += arrow(502, 236, 526, 236, '#16a34a')
  s += '<path d="M 630 262 L 630 282 L 170 282 L 170 268" fill="none" stroke="#16a34a" stroke-width="1.6"/>'
  s += '<polygon points="170,262 164,272 176,272" fill="#16a34a"/>'
  s += '<text x="400" y="298" text-anchor="middle" font-size="10.5" fill="#0f766e" ' + halo + '>the loop closes — the rate returns toward the band: negative feedback</text>'
  s += '</svg>'
  return s
}

export const blocks64c: Block[] = [
  { kind: 'heading', text: 'The PFF Alternative: A Thermostat for Faults' },
  {
    kind: 'para',
    text: 'The working-set model is a ruler: it measures need directly and allocates by the reading. The **page-fault frequency** strategy — PFF — is a different instrument: a thermostat. The kernel already counts every fault, so it knows each process’s fault rate without any window machinery, and PFF declares two thresholds on that rate: an upper bound and a lower bound. The rule is one line, wired in three cases. A process whose measured rate rises above the upper bound has too few frames — give it more; a process whose rate falls below the lower bound has more than it uses — take some away; inside the band, hold the allocation steady. The signal is the symptom itself, and the correction is wired against it.',
  },
  {
    kind: 'para',
    text: 'Why this works deserves the language of loops, because this lesson has now shown you both signs. The thrashing chain is positive feedback: the response to the symptom — idle CPU — amplifies the cause — thinner frames — and the loop tightens until somebody breaks it. PFF is negative feedback: the response to the symptom — a high fault rate — counteracts the cause — too little memory — and the loop settles, exactly the discipline of a thermostat reading temperature and nudging it back toward the band. The strategy’s honest advantage is directness: the working-set model must choose a window and trust locality to make the choice meaningful, while PFF measures the very quantity the whole chapter has been trying to control — the fault rate — and steers it. Its honest limit is the pool: giving frames requires frames to give, and in a machine-wide storm the thermostat has nothing to hand out — at which point the demand test takes over, and suspension, not give-and-take, is the move.',
  },
  {
    kind: 'para',
    text: 'The two instruments earn their keep in different weathers. PFF is cheap — the counter is already there, and the rule is one comparison — and it reacts fast when a phase shifts under a fixed allocation. The working set is foresighted — it prices the need before the storm, not after the first readings — and it alone supplies the admission arithmetic, because a thermostat cannot tell you how many processes fit; it can only tell you whether the one in front of it is running hot. Production systems therefore blend them: windows to price the demand at admission and suspension, thresholds to trim the allocation in flight. The census keeps its order — measure first, steer second.',
  },
  {
    kind: 'table',
    caption: 'The PFF readings and moves',
    head: ['The reading', 'The diagnosis', 'The move'],
    rows: [
      ['Above the upper bound', 'resident set too small — references are at risk', 'GIVE frames from the free pool'],
      ['Inside the band', 'the allocation matches the need', 'HOLD — nothing to do'],
      ['Below the lower bound', 'over-provisioned — frames sitting idle', 'TAKE frames back for the pool'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 4. Steer one process through three readings.',
    steps: [
      'Take a process whose fault rate has crept above the upper bound: the reading says its resident set is too small, so the controller grants frames from the free pool.',
      'So, the rate falls — more of the neighborhood is resident, more references hit — and the process re-enters the band, where the controller holds the allocation steady.',
      'Now, a phase ends and the neighborhood shrinks: the rate sinks below the lower bound, and the controller takes frames back for the pool.',
      'Check the shape of the story: every correction opposed the symptom that triggered it — the rate is steered, not obeyed.',
      'Hence the loop’s name — a thermostat for faults: the symptom is held inside the band while the need moves beneath it.',
    ],
    answer: 'above the upper bound → give frames; inside the band → hold; below the lower bound → take frames away — negative feedback steering the rate into the band.',
  },
  {
    kind: 'para',
    text: 'One cousin completes the family: **prepaging**. Pure demand paging pays for its laziness at startup — 6.3 watched a fresh process fault on its first fetch, then the next, and the next, while the opening neighborhood assembles itself one disk trip at a time. Prepaging spends I/O deliberately instead: when a process is admitted or resumed, bring in at once the pages its working set is expected to need, and the storm of small faults never happens. The honest risk is the mirror of the whole bet: pages prefetched and never used were pure waste, I/O spent on a future that did not arrive. The two instruments of this section and the arithmetic above them are the same trade taken at different times — measure now and pay exactly, or predict once and pay possibly.',
  },
  { kind: 'heading', text: 'The Chapter’s Ledger' },
  {
    kind: 'para',
    text: 'Hold the chapter in one hand and it reads as a single campaign against scarcity. Lesson 6.1 priced contiguous allocation and found its disease — fragmentation, the holes that fit nothing. Lesson 6.2 built the escape — paging, the translation walked through the MMU and cached in the TLB. Lesson 6.3 made the frames virtual — demand paging’s seven-step walk, copy-on-write’s priced-by-change fork, the replacement census with its Belady warning. And this lesson priced the frames themselves — the allocation ladder, the thrashing storm it invites, the working-set window that measures the demand, and the thermostat that steers the symptom. One sentence carries the whole chapter: memory management is the craft of keeping the illusion affordable — of making the sum of what processes see exceed the sum of what the machine holds, without ever letting the bill come due.',
  },
  {
    kind: 'para',
    text: 'The chapter also ends a longer arc. Every page this chapter evicted went somewhere and came back from somewhere: the backing store, whose regions — swap space and files alike — are laid out, journaled and scheduled by chapter 7, “File Systems and I/O.” The paging disk that ran hot through every thrashing scene is the same device chapter 7 will teach you to queue fairly; the swap-out that suspension prescribed is a write into a file system’s care. Virtual memory, in the end, is a partnership between two managers — the one that pages and the one that stores — and the partnership’s health is measured in the fault rate this lesson spent itself on.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Measurement beats intention',
    text: 'Every fix in this chapter replaced an intention with a measurement. The fit policies of 6.1 measured holes; the TLB of 6.2 measured translations; the replacement census of 6.3 measured the past as a proxy for the future; the working set measured need; PFF measured the symptom and steered it. The failures ran the other way — fragmentation grew from unmeasured holes, and thrashing grew from dividing by head-count or declaration while the reference stream went unread. When a memory system misbehaves, the diagnostic question is always the ladder’s question: what does the allocator actually know?',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'page-fault frequency (PFF)',
        def: 'the control strategy that bounds a process’s fault rate between a lower and an upper threshold: above the upper, give frames; below the lower, take them away; inside the band, hold.',
      },
      {
        term: 'negative feedback',
        def: 'a correction wired against the symptom that triggers it — the thermostat discipline; positive feedback amplifies the cause instead, and it is the thrashing loop’s signature.',
      },
      {
        term: 'prepaging',
        def: 'bringing in at once the pages a starting or resumed process is expected to need — spending I/O deliberately to avoid the startup storm of one fault at a time.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A process is said to be thrashing when…',
        options: [
          'it spends more time paging than executing',
          'its page-fault rate falls to zero — every reference hits',
          'it holds more frames than its working set needs',
          'its address space is larger than physical memory',
          'it deadlocks waiting for a frame another process owns',
        ],
        answer: 0,
        explain:
          'The census definition is a ratio: the fault service costs milliseconds (6.3 pinned one flat millisecond against the 100 ns access — ten thousand ordinary references), so the balance tips long before anything looks dramatic, and the census calls a process thrashing exactly when it spends more time paging than executing. Option 1 describes perfect health — zero faults is the goal the whole chapter works toward. Option 2 describes over-provisioning, the PFF controller’s lower zone, which wastes frames but never collapses the machine. Option 3 is virtual memory’s ordinary condition — 6.3’s opening bet — harmless exactly as long as locality keeps the resident set sufficient. Option 4 misfiles the failure: frames are not held under wait conditions, and deadlock is chapter 5’s cycle of holds-and-wants, while thrashing is a feedback loop in which nobody holds anything — everybody is queueing for the disk.',
      },
      {
        q: 'With a working-set window of Δ = 10, take the trace 1, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 5, 1, 2, 3, 4, 1, 2, 3. What is the working set at t = 13?',
        options: [
          '{1, 2, 3} — 3 pages',
          '{1, 2, 3, 4} — 4 pages',
          '{1, 2, 3, 4, 5} — 5 pages',
          '{2, 3, 4, 5} — 4 pages',
          '{1, 2, 3, 4, 5, 6} — 6 pages',
        ],
        answer: 2,
        explain:
          'The window at t = 13 holds the last ten references, t = 4 through t = 13: the pages 3, 1, 2, 4, 1, 2, 3, 1, 2, 5 — and the distinct pages among them are {1, 2, 3, 4, 5}, five in all, because page 5 first enters the window exactly at t = 13, the pinned growth instant. Option 1 is the t = 9 set — the window’s earlier reading, taken before page 5 exists in the trace at all. Option 0 counts only the newest arrivals and drops pages 1 and 2, which recur in every window this trace offers. Option 3 evicts page 1 arbitrarily — nothing in the window’s arithmetic expels a page that keeps recurring. Option 4 invents a sixth page: the whole trace touches exactly five distinct pages, so no window can hold six.',
      },
      {
        q: 'CPU utilization collapses during a thrashing episode. What does the scheduler watching that utilization most naturally do next — and what does the move do to the system?',
        options: [
          'It suspends a process — the working-set cure — and utilization recovers',
          'It switches from global to local replacement, and the storm stops at once',
          'It flushes the TLB to free translations, and paging cheapens',
          'It reads the idle CPU as spare capacity and admits more processes — and the frames thin further, deepening the collapse',
          'It terminates the faulting process for excessive faulting',
        ],
        answer: 3,
        explain:
          'This is the census’s deadly feedback: an idle CPU looks like waste the scheduler can fix by raising the degree of multiprogramming, but the idleness is caused by too little memory per process — admitting more residents divides the same pile thinner, drops every process below its working set, and the storm deepens. Option 0 describes the cure, not the default: suspension is the working-set prescription this lesson teaches, and the trap — on real systems and on exams alike — is precisely that the scheduler’s instinct runs the other way. Option 1 names a real containment — local replacement quarantines a thrashing process, and under it the process thrashes alone — but containment adds no frames, so utilization does not recover by itself. Option 2 confuses translations with frames: a TLB flush frees no memory at all. Option 4 is 6.3’s illegal-address answer misapplied — a legitimate faulting process must never be terminated, because paging’s transparency is the whole design contract.',
      },
      {
        q: 'The measured demand D — the sum of every resident process’s working-set size — exceeds the number of shareable frames m. What does the working-set census prescribe?',
        options: [
          'Admit nothing is wrong: the replacement policy will absorb the difference',
          'Widen the window Δ until the measured demand shrinks to fit',
          'Switch to FIFO, the cheapest policy, and let the queue sort it out',
          'Divide the frames equally, m/n each, and let processes queue for the disk',
          'Suspend a process — swap it out whole — and bring demand back under supply',
        ],
        answer: 4,
        explain:
          'Pinned census: when total demand exceeds supply, suspend a process rather than starve everyone — swap it out whole to the backing store, release its frames to the remaining residents, and readmit it only when the arithmetic fits again. Option 0 asks a replacement policy to do an allocation job: 6.3’s census already showed that no policy can save a process below its working set, because every policy faults on the same starving pages. Option 1 gets the direction backwards — widening Δ makes each measured working set larger, so D grows; shrinking Δ undercounts real need and hides the shortage without curing it. Option 2 imports 6.3’s snapshot honesty — FIFO won one particular string — and forgets that the fault storm is not a victim-choice problem. Option 3 is the ladder’s bottom rung: equal shares ignore need, which is exactly what produced the shortage. The prescription is subtraction of residents, not rearrangement of victims.',
      },
      {
        q: 'In the page-fault frequency (PFF) scheme, a process’s measured fault rate rises above the upper threshold. What is the controller’s move?',
        options: [
          'Take frames away from the process — it has more than it needs',
          'Give the process more frames — the rate says its resident set is too small',
          'Suspend the process until its rate falls on its own',
          'Enlarge the working-set window Δ so the measurement rises too',
          'Pin all of the process’s pages and disable paging for it',
        ],
        answer: 1,
        explain:
          'PFF’s pinned loop: above the upper threshold, give frames; below the lower, take them away; inside the band, hold — a thermostat steering the fault rate back into the acceptable zone. A reading above the upper bound means the process is faulting too much, which in this dialect can only mean its resident set is too small for its need, so the controller grants frames and the rate falls. Option 0 runs the loop backwards — taking frames from a hot process raises its rate further. Option 2 misplaces the demand test: suspension belongs to the working-set census when the whole pool is short, while PFF’s ordinary move within a healthy pool is give-and-take. Option 3 confuses the two strategies — Δ belongs to the working-set ruler, not the PFF meter, and changing the measuring instrument never changed a fact. Option 4 abolishes the scheme under discussion — virtual memory exists precisely so that not everything must be resident.',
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
            q: 'State the census definition of thrashing, then walk the causal chain from an over-admission decision around to its own consequence — all seven links in order.',
            solution: [
              'Take the definition first: a process thrashes when it spends more time paging than executing — the fault services, each a millisecond-scale disk trip, outweigh the nanosecond-scale execution between them.',
              'So, link 1: the degree of multiprogramming climbs too high for the pile of shareable frames — the long-term scheduler admits more residents than the frames can serve.',
              'Now, links 2 and 3: frames per process thin out, and each process falls below its working set — its granted share cannot hold the pages its neighborhood actually uses.',
              'Check the consequence at the reference level, link 4: every reference faults, because the resident set was too small to satisfy any of them.',
              'So, links 5 and 6: the ready queue empties — every process sits blocked on paging I/O at once, chapter 2’s wait state occupied by everybody — and CPU utilization collapses, the disk hot while the processor idles.',
              'Hence link 7, the deadly one: the scheduler reads the idle CPU as spare capacity and admits MORE processes, dividing the frames thinner still — the loop feeds itself, and every turn of it makes the disease worse.',
            ],
            answer:
              'thrashing = more time paging than executing; the chain: degree too high → frames too thin → every process below its working set → every reference faults → ready queue empties → utilization collapses → the scheduler admits more → worse.',
          },
          {
            q: 'The allocation ladder has three rungs. For each rung, state what it divides by, what it ignores, and why the top rung is called the honest one.',
            solution: [
              'Take the bottom rung, equal allocation: it divides by head-count — $m/n$ frames to each of the $n$ processes — and it ignores need entirely; its virtue is simplicity, not fitness.',
              'So, the middle rung, proportional allocation: it divides by declared size, $a_i = m \\cdot s_i / \\sum s_i$, weighting the division by each address space’s declaration — and it still ignores locality, since a declaration measures capacity, never use.',
              'Now, the top rung, the working-set model: it divides by measured demand — each process’s $WSS_i$, the distinct pages its own references actually touch inside a window of $\\Delta$ — and it ignores nothing the window can see.',
              'Check why the third rung is honest: it is the only census whose input is the reference stream itself — head-counts can be equal while needs differ, declarations can be grand while use is idle, but the window reports what is actually being used.',
              'Hence the ladder’s name: it climbs from counting heads to weighing declarations to measuring use, and only the measurement can keep a process out of the fault storm.',
            ],
            answer:
              'equal: by head-count, ignores need · proportional: by declared size, ignores locality · the working set: by measured demand ($WSS_i$, window $\\Delta$) — the honest ladder.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Compute, cold, over the pinned trace 1, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 5, 1, 2, 3, 4, 1, 2, 3 with window Δ = 10: (a) the working set at t = 20; (b) the two instants at which the set first grows to four pages and to five pages; (c) the peak working-set size.',
            solution: [
              'Take the window at t = 20: it holds the last ten references, t = 11 through t = 20 — the pages 1, 2, 5, 1, 2, 3, 4, 1, 2, 3.',
              'So, collect the distinct pages: {1, 2, 3, 4, 5} — five pages; 1 and 2 recur constantly, and 3, 4 and 5 all appear inside this window.',
              'Now, the first growth instant: page 4 first appears at t = 7, and the set of everything seen so far — 1, 2, 1, 3, 1, 2, 4 — is {1, 2, 3, 4}: four pages from t = 7 onward.',
              'Check the second growth instant: page 5 first appears at t = 13, and the window t = 4 through t = 13 reads {1, 2, 3, 4, 5} — five pages from t = 13 onward.',
              'So, sweep the rest: past t = 13 the window never drops a page — 1 and 2 recur too faithfully — and no sixth page exists anywhere in the trace.',
              'Hence the peak: five pages. The process needs five frames or it thrashes — the number every rung above the ladder’s bottom should have delivered.',
            ],
            answer:
              '(a) {1, 2, 3, 4, 5} — 5 pages; (b) four pages first at t = 7, five pages first at t = 13; (c) the peak working set is 5.',
          },
          {
            q: 'A PFF controller reads a process three times: first above the upper bound, then inside the band, then below the lower bound. Give the controller’s move at each reading, and explain why PFF is called a thermostat while the thrashing chain is called a loop that feeds itself.',
            solution: [
              'Take the first reading — above the upper bound: the rate is too high, so the resident set is too small; the controller GIVES frames from the free pool, and the rate falls back toward the band.',
              'So, the second reading — inside the band: nothing to fix; the controller HOLDS the allocation steady.',
              'Now, the third reading — below the lower bound: the process is over-provisioned, pages sitting idle; the controller TAKES frames back for the pool, and the rate rises toward the band.',
              'Check the loop’s sign: each correction opposes the symptom that triggered it — a high rate is answered by adding memory, a low rate by removing it — which is negative feedback, exactly a thermostat’s discipline.',
              'Hence the contrast: the thrashing chain answers its symptom with its cause — idle CPU answered by admitting more processes, which thins the frames further — positive feedback, a loop that feeds itself and tightens with every turn.',
            ],
            answer:
              'above the upper bound → give frames; inside the band → hold; below the lower bound → take away — negative feedback steering the rate into the band, against the thrashing loop’s positive feedback.',
            figures: [
              {
                caption:
                  'The PFF control loop: the fault-rate gauge with its lower and upper bounds; a reading below the lower bound takes frames back for the pool, a reading inside the band holds, a reading above the upper bound gives frames — and the measure → decide → act loop closes with negative feedback, steering the rate back into the band.',
                svg: os64PffLoopSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Processes A, B and C each run the pinned trace. A and C sit at the trace’s peak (WSS 5 each); B is at its t = 9 phase (WSS 4). The shareable pool holds exactly 14 frames. (a) Compute the demand D. (b) A fourth process arrives, needing WSS 5 — what does admitting it do to D, and what does the census prescribe? (c) Which single suspension restores the exact fit: B’s, or a peak process’s?',
            solution: [
              'Take the demand: $D = 5 + 4 + 5 = 14$ frames — exactly the supply, so every working set fits and nobody thrashes; this machine stands at the top of its utilization curve.',
              'So, admit the fourth process: $D = 14 + 5 = 19$ against the same 14 frames — demand exceeds supply, every process falls below its working set, and the fault-storm chain fires from link 3 onward.',
              'Now, the census prescription: never admit into a shortage — suspend rather than starve; either defer the newcomer or make room by swapping a resident out whole.',
              'Check the arithmetic of each single suspension: suspend B (WSS 4) and keep A, C and the newcomer — $5 + 5 + 5 = 15 > 14$, still over the cliff; suspend a peak process (WSS 5) and keep B, one peak and the newcomer — $4 + 5 + 5 = 14$, the exact fit restored.',
              'Hence the instructive verdict: the small process’s frames are not enough to seat the newcomer — only a peak-sized suspension (or refusing admission) restores the fit, because demand is an arithmetic fact, not a negotiation.',
            ],
            answer:
              '(a) D = 14 = supply — the exact fit; (b) admission pushes D to 19 > 14 — do not admit into a shortage: suspend or defer rather than starve; (c) suspending a WSS-5 process restores 4 + 5 + 5 = 14 — suspending B leaves 15, still short.',
            figures: [
              {
                caption:
                  'The demand ledger: the 14-frame supply tiled exactly by A (WSS 5), B (WSS 4) and C (WSS 5); the arriving process (WSS 5) would push demand to 19 against 14 — the census suspends a process rather than starve everyone, and only a WSS-5 suspension restores the exact fit.',
                svg: os64DemandSupplySvg(),
              },
            ],
          },
          {
            q: 'Using 6.3’s pinned composition — memory access 100 ns, one flat millisecond of fault service — compute the effective access time of a process whose fault rate approaches one fault per reference, and state how many ordinary references each single reference then costs. Connect the arithmetic to the census definition of thrashing.',
            solution: [
              'Take 6.3’s pinned composition: $EAT = (1 - p) \\times 100 + p \\times 1{,}000{,}000$ ns.',
              'So, let the storm drive the rate toward one fault per reference, $p \\to 1$: the first term dies, and $EAT \\to 1{,}000{,}000$ ns — a full millisecond per reference.',
              'Now, price that against the unpaged cost: $1{,}000{,}000 / 100 = 10{,}000$ — every reference costs ten thousand ordinary ones.',
              'Check the budget scale from 6.3: keeping the slowdown under 10% demanded fewer than one fault per 100,000 references, and the storm sits five orders of magnitude past that budget.',
              'Hence the census definition becomes arithmetic: a process paying a millisecond per reference is spending more time paging than executing — thrashing by definition, with the paging disk, not the CPU, as the busiest device in the machine.',
            ],
            answer:
              'EAT → 1,000,000 ns = 1 ms per reference ≈ 10,000 ordinary accesses — the arithmetic face of “more time paging than executing.”',
          },
        ],
      },
    ],
  },
]
