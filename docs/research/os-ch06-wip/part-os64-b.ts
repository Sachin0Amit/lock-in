import type { Block } from '../../../src/data/library/types'

// Seat 6.4 — part b: SVG builders used in this file (the thrashing loop, the
// working-set window) + the MIDDLE third of the lesson.
// Pinned ground: pins-os6.txt §D (the thrashing census — a process thrashes when it
// spends more time paging than executing; the causal chain; the working-set walk —
// Δ = 10 over the 20-reference trace, {1,2,3,4} at t = 9, {1,2,3,4,5} at t = 13,
// peak 5; D = Σ WSSᵢ, suspend on shortage). House palette (vivid warm only): #16a34a,
// #166534, #65a30d, #0d9488, #0f766e, #d97706, #ea580c, #dc2626, panels #fef3c7 /
// #ffedd5, separators #fcd34d, faint grids #5eead4; white only inside filled shapes.

function os64ThrashingSpiralSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dash = false): string => {
    const ang = Math.atan2(y2 - y1, x2 - x1)
    const hx = x2 - 7 * Math.cos(ang)
    const hy = y2 - 7 * Math.sin(ang)
    const p2x = hx - 4.2 * Math.sin(ang)
    const p2y = hy + 4.2 * Math.cos(ang)
    const p3x = hx + 4.2 * Math.sin(ang)
    const p3y = hy - 4.2 * Math.cos(ang)
    return (
      `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="1.8"` +
      (dash ? ' stroke-dasharray="6 4"' : '') +
      `/><polygon points="${x2},${y2} ${p2x},${p2y} ${p3x},${p3y}" fill="${color}"/>`
    )
  }
  const box = (x: number, y: number, t1: string, t2: string, hot: 'none' | 'storm' | 'fatal'): string => {
    const stroke = hot === 'none' ? '#16a34a' : hot === 'storm' ? '#ea580c' : '#dc2626'
    return (
      `<rect x="${x}" y="${y}" width="200" height="58" rx="9" fill="${hot === 'none' ? '#fef3c7' : '#ffedd5'}" stroke="${stroke}" stroke-width="${hot === 'none' ? 1.5 : 1.8}"/>` +
      `<text x="${x + 14}" y="${y + 24}" font-size="11.5" font-weight="700" fill="#166534" ${halo}>${t1}</text>` +
      `<text x="${x + 14}" y="${y + 43}" font-size="10.5" fill="#0f766e" ${halo}>${t2}</text>`
    )
  }
  return `<svg viewBox="0 0 780 396" role="img" aria-label="The thrashing feedback loop with seven links: the multiprogramming degree climbs too high; frames per process go thin; every process falls below its working set; every reference faults; the ready queue empties; CPU utilization collapses; and the scheduler, reading idle CPU as spare capacity, admits more processes, so the loop tightens and gets worse. A process thrashes when it spends more time paging than executing; the break is the working-set cure — suspend a process rather than starve everyone." ${font}>
<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">THE DEADLY FEEDBACK — THE CHAIN THAT FEEDS ITSELF</text>
<text x="390" y="45" text-anchor="middle" font-size="11" fill="#0f766e">seven links in a loop: each fault blocks its process for a disk service — and the response to the symptom deepens the cause</text>
${box(36, 64, '1 · THE DEGREE CLIMBS', 'too many processes resident', 'none')}
${arrow(238, 93, 286, 93, '#d97706')}
${box(290, 64, '2 · FRAMES GO THIN', 'shares shrink with the count', 'none')}
${arrow(492, 93, 540, 93, '#d97706')}
${box(544, 64, '3 · BELOW THE WORKING SET', 'each process short of its pages', 'none')}
${arrow(644, 122, 644, 172, '#d97706')}
${box(544, 176, '4 · EVERY REFERENCE FAULTS', 'each fault a full disk service', 'storm')}
${arrow(644, 234, 644, 284, '#d97706')}
${box(544, 288, '5 · THE READY QUEUE EMPTIES', 'all processes blocked on paging', 'none')}
${arrow(542, 317, 494, 317, '#d97706')}
${box(290, 288, '6 · UTILIZATION COLLAPSES', 'the CPU idles, the disk runs hot', 'none')}
${arrow(288, 317, 240, 317, '#d97706')}
${box(36, 288, '7 · ADMIT MORE PROCESSES', 'the degree rises again — worse', 'fatal')}
${arrow(136, 288, 136, 128, '#dc2626', true)}
<text x="146" y="196" font-size="10.5" font-weight="700" fill="#dc2626" ${halo}>worse —</text>
<text x="146" y="213" font-size="10.5" font-weight="700" fill="#dc2626" ${halo}>the loop tightens</text>
<rect x="252" y="150" width="256" height="112" rx="10" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/>
<text x="380" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">A PROCESS THRASHES</text>
<text x="380" y="194" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>when it spends more time</text>
<text x="380" y="211" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>paging than executing</text>
<text x="380" y="233" text-anchor="middle" font-size="10.5" fill="#d97706" ${halo}>each reference pays a full disk service</text>
<text x="380" y="251" text-anchor="middle" font-size="10.5" font-style="italic" fill="#0f766e" ${halo}>the machine runs busy doing nothing</text>
<text x="390" y="366" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">the break: the working-set cure — suspend a process, or refuse the admission, rather than starve everyone</text>
<text x="390" y="384" text-anchor="middle" font-size="10.5" font-style="italic" fill="#0f766e">the paging disk runs at full tilt while the CPU idles — the storm’s signature, visible from outside</text>
</svg>`
}

function os64WorkingSetWindowSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const refs = [1, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 5, 1, 2, 3, 4, 1, 2, 3]
  const sizes = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5]
  const firsts = [7, 13]
  const cw = 32
  const x0 = 76
  const cx = (t: number): number => x0 + (t - 1) * cw + cw / 2
  let s =
    '<svg viewBox="0 0 780 320" role="img" aria-label="The working-set walk with a window of ten references over the trace 1,2,1,3,1,2,4,1,2,3,1,2,5,1,2,3,4,1,2,3: the size strip grows to four pages at t=7 when page 4 enters, and to five pages at t=13 when page 5 enters; the window at t=9 reads the set {1,2,3,4} with four pages, and the window at t=13 reads {1,2,3,4,5} with five pages; the peak working set is five pages — the frame count the process needs or it thrashes." '
  s += font + '>'
  s += '<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE WORKING-SET WALK — Δ = 10 OVER TWENTY REFERENCES</text>'
  s += '<text x="390" y="42" text-anchor="middle" font-size="11" fill="#0f766e">the trace 1 2 1 3 1 2 4 1 2 3 1 2 5 1 2 3 4 1 2 3 — the window slides; the working set is the distinct pages it holds</text>'
  for (let t = 1; t <= 20; t++) {
    s += `<text x="${cx(t)}" y="58" text-anchor="middle" font-size="10" fill="#0d9488">t=${t}</text>`
    const hot = firsts.includes(t)
    s += `<rect x="${x0 + (t - 1) * cw}" y="62" width="${cw}" height="30" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#fcd34d'}" stroke-width="${hot ? 1.5 : 1}"/>`
    s += `<text x="${cx(t)}" y="82.5" text-anchor="middle" font-size="13" font-weight="700" fill="${hot ? '#ea580c' : '#166534'}" ${halo}>${refs[t - 1]}</text>`
  }
  s += '<text x="68" y="81" text-anchor="end" font-size="10.5" fill="#0f766e">reference</text>'
  s += '<text x="8" y="138" font-size="10" fill="#0f766e">working-set</text>'
  s += '<text x="8" y="152" font-size="10" fill="#0f766e">size</text>'
  for (let t = 1; t <= 20; t++) {
    const h = sizes[t - 1] * 9
    s += `<rect x="${x0 + (t - 1) * cw + 4}" y="${162 - h}" width="24" height="${h}" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488" stroke-width="1"/>`
  }
  s += '<line x1="76" y1="162" x2="716" y2="162" stroke="#fcd34d" stroke-width="1"/>'
  s += '<text x="292" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">4 pages from t = 7</text>'
  s += '<text x="524" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">5 pages from t = 13</text>'
  s += '<line x1="76" y1="186" x2="76" y2="180" stroke="#d97706" stroke-width="1.6"/>'
  s += '<line x1="364" y1="186" x2="364" y2="180" stroke="#d97706" stroke-width="1.6"/>'
  s += '<line x1="76" y1="186" x2="364" y2="186" stroke="#d97706" stroke-width="1.6"/>'
  s += '<text x="76" y="204" font-size="11" fill="#0f766e">the window at t = 9 — every reference so far: the set {1, 2, 3, 4} · 4 pages</text>'
  s += '<line x1="172" y1="228" x2="172" y2="222" stroke="#ea580c" stroke-width="1.6"/>'
  s += '<line x1="492" y1="228" x2="492" y2="222" stroke="#ea580c" stroke-width="1.6"/>'
  s += '<line x1="172" y1="228" x2="492" y2="228" stroke="#ea580c" stroke-width="1.6"/>'
  s += '<text x="172" y="246" font-size="11" fill="#0f766e">the window at t = 13 — the last ten (t = 4 … t = 13): the set {1, 2, 3, 4, 5} · 5 pages</text>'
  s += '<rect x="76" y="262" width="640" height="44" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>'
  s += '<text x="396" y="282" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">the PEAK working set is 5 — the process needs five frames or it thrashes</text>'
  s += '<text x="396" y="298" text-anchor="middle" font-size="10.5" fill="#0f766e">demand D = Σ WSSᵢ across processes must fit the frame supply — if it does not, suspend a process</text>'
  s += '</svg>'
  return s
}

export const blocks64b: Block[] = [
  { kind: 'heading', text: 'Thrashing: The Disease the Ladder Invites' },
  {
    kind: 'para',
    text: 'Run the ladder’s bottom rungs and watch the machine. The allocator divides by head-count or by declaration, the scheduler raises the resident count because idle CPU looks like waste, and the frames per process sink below what their neighborhoods actually use — each decision reasonable on its own. What follows is not slower progress; it is a collapse with a name. **Thrashing** is the census’s word for a process that spends more time paging than executing: the fault services — each a disk trip, pinned at roughly a millisecond in 6.3’s kindest reading against the 100 ns of an ordinary reference — begin to outweigh the nanoseconds of useful work between them.',
  },
  {
    kind: 'para',
    text: 'The mechanism deserves to be walked as a causal chain, because every link is an honest decision and the dishonesty lives only in the loop. It begins with the degree of multiprogramming too high for the pile — too many processes resident for the frames to serve. Frames per process thin out, and each process falls below its working set, the measurement this lesson builds below: the granted share cannot hold the pages its references cluster on. Then every reference faults — the resident set is too small to satisfy any of them — and each fault blocks its process for a disk service, so the ready queue empties: chapter 2’s wait state, occupied by everybody at once. With nothing left to run, CPU utilization collapses. And now the fatal link: the scheduler, watching the CPU idle, concludes there is spare capacity and admits MORE processes, dividing the same thin pile thinner still — the loop feeds itself, and every turn of it makes the disease worse.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The degree of multiprogramming climbs too high for the pile of shareable frames.',
      'Frames per process go thin — each share shrinks as the resident count grows.',
      'Every process falls below its working set: the granted frames cannot hold the pages its references cluster on.',
      'Every reference faults — the resident set is too small to satisfy any of them.',
      'The ready queue empties: every process is blocked, waiting on paging I/O.',
      'CPU utilization collapses — the processor idles while the paging disk runs hot.',
      'The scheduler, reading idle CPU as spare capacity, admits MORE processes — and the loop tightens: worse.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'The deadly feedback drawn as the census’s seven-link loop: the degree climbs, frames go thin, every process falls below its working set, every reference faults, the ready queue empties, utilization collapses — and the scheduler’s response, admitting more processes, feeds the cause; the red return arrow is the loop tightening, and the break is the working-set cure: suspend a process rather than starve everyone.',
    svg: os64ThrashingSpiralSvg(),
  },
  {
    kind: 'para',
    text: 'The census draws the whole story as one curve, and it is worth seeing whole. As the degree of multiprogramming climbs from one, CPU utilization rises — more residents means more chances somebody is ready to run — and it keeps rising to a peak. The peak is the honest boundary: there, the frames per process still cover their working sets, and the last process admitted is the last one that fits. Past the peak, the same move that always helped — admitting another resident — begins to hurt, because the newcomer’s frames come out of everybody’s share; utilization falls, slowly at first and then off a cliff as the feedback loop engages. On the far side of the cliff the machine’s busiest device is the paging disk, running flat out to accomplish nothing: the system spends its whole budget maintaining the illusion while the illusion’s tenant barely computes.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The trap in the utilization curve',
    text: 'Standing to the left of the peak, an operator sees idle CPU and recommends growth — and up to the peak, that advice is right. Standing to the right of it, the same observation and the same instinct make the machine worse: the idleness is not too few processes but too little memory per process. Nothing about a single observation tells you which side you are on; the diagnostic that does is the paging device, which runs hot exactly when growth is wrong. A scheduler that answers falling utilization with rising admission is pouring fuel on the shortage — the curve’s two sides demand opposite moves, and only the device counters tell them apart.',
  },
  {
    kind: 'derivation',
    title: 'What thrashing does to the effective access time',
    statement:
      'Take 6.3’s pinned composition — the memory access at 100 ns, the fault service granted one flat millisecond — and push the fault rate toward the storm. What does a single reference cost at the cliff?',
    steps: [
      {
        label: 'Recall the composition',
        formula: 'EAT = (1 - p) \\times 100 + p \\times 1{,}000{,}000 \\text{ ns}',
        explanation: 'The pinned average from 6.3: the unpaged fraction pays the memory access, and the faulted fraction pays the entire service.',
      },
      {
        label: 'Let the storm rage',
        formula: 'p \\to 1',
        explanation: 'Every process below its working set means every reference faults — the storm is exactly the limit this composition was built to price.',
      },
      {
        label: 'Read the limit',
        formula: 'EAT \\to 1{,}000{,}000 \\text{ ns} = 1 \\text{ ms}',
        explanation: 'The first term dies with $p$, so one reference costs one full fault service — a millisecond.',
      },
      {
        label: 'Price it in ordinary references',
        formula: '\\frac{1{,}000{,}000}{100} = 10{,}000',
        explanation: 'Each single reference costs ten thousand ordinary ones — against 6.3’s budget of one fault per hundred thousand that kept the slowdown under 10%.',
      },
    ],
    result:
      'At the cliff, each reference costs about a millisecond — ten thousand ordinary references — which is the arithmetic face of “more time paging than executing”: the census definition of thrashing, with the paging disk, not the CPU, as the machine’s busiest device.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Watch a fixed pile go over the cliff.',
    steps: [
      'Take three processes running our pinned trace: A and C at the trace’s peak, each needing $WSS = 5$ frames, and B at its $t = 9$ phase, needing $WSS = 4$.',
      'So, the honest demand is $D = 5 + 4 + 5 = 14$ frames; grant the pile exactly 14 and every working set fits — the machine sits at the top of its utilization curve.',
      'Now, the scheduler admits a fourth process, also at the peak: demand becomes $14 + 5 = 19$ against the same 14 frames.',
      'Check what the shortage does: every process now holds fewer than its working set — not just the newcomer — so every reference faults, the ready queue empties, and utilization collapses.',
      'Hence the census’s verdict on the move: admitting into a shortage does not add capacity, it subtracts coverage — the honest responses are to refuse the admission or suspend a resident, never to divide the shortage evenly.',
    ],
    answer:
      'D = 14 fits exactly; admission pushes D to 19 against 14 and the storm fires — the cure is subtraction of residents, not division of shortage.',
  },
  {
    kind: 'para',
    text: 'Notice what did not happen in that walk: no replacement policy was consulted, and none could have helped. The census of 6.3 grades policies at a fixed frame count — whom to evict when a fault arrives — but below the working set there is no good victim: evict any page and the next reference recalls it, which is why a starving process faults on the same pages no matter which policy holds the clock. The allocation census decides whether the storm stays local. Under global replacement the starving newcomer steals frames from A, B and C, pushing each below its set in turn — one process’s starvation becomes everyone’s; under local replacement it thrashes alone while the others keep their coverage. The lesson lands twice: allocation sets the size of each slice, and the victim’s origin decides who pays when a slice was cut too thin.',
  },
  { kind: 'heading', text: 'The Working Set: Demand, Measured' },
  {
    kind: 'para',
    text: '6.3 defined locality of reference — the clustering of a program’s references into neighborhoods — and promised that this lesson would measure it. The measurement is the **working set**. Fix a **working-set window** of Δ references; the working set of a process at time $t$ is the set of distinct pages among its last Δ references — all of them so far, if fewer than Δ have happened. The **working-set size**, written $WSS_i$ for process $i$, is the count of that set. Note the pairing with 6.3’s resident set — the pages a process actually holds: the resident set is the supply side, the working set the demand side, and health is the containment resident ⊇ working set, process by process, instant by instant.',
  },
  {
    kind: 'para',
    text: 'The window’s width is a judgment, and both errors have names. Make Δ too small and the window slides off the neighborhood’s tail: the measured set undercounts what the process needs, the allocator grants too little, and the process thrashes while an honest-looking number sits on the books. Make Δ too large and the window hoards history: pages that left the neighborhood long ago stay counted, the set overcounts need, and frames get parked on a past the process has moved on from. The pinned walk below keeps Δ = 10 — wide enough to hold the neighborhood, narrow enough to forget the departed — and lets you watch a set grow, page by page, as the neighborhood widens.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'How the window got its Δ',
    text: 'The working-set idea was born from measurement, not theory. When virtual memory was young, engineers instrumented real programs and kept finding the same habit: references cluster, and the cluster moves slowly. The window formalized the habit — count the distinct pages a program touches inside a fixed span of its own history, and that count predicts the frames it needs. The quiet triumph was administrative: it turned “this process needs more memory” from a complaint into a measurement — the first rung of the allocation ladder that could be audited. Every allocator that measures instead of declaring is descended from it.',
  },
  {
    kind: 'figure',
    caption:
      'The working-set walk with Δ = 10 over the twenty-reference trace: the size strip grows to four pages first at t = 7, when page 4 enters, and to five at t = 13, when page 5 enters; the bracketed windows read the pinned instants — at t = 9 the set is {1, 2, 3, 4} with 4 pages, at t = 13 it is {1, 2, 3, 4, 5} with 5 — and the peak working set is 5, the frame count the process needs or it thrashes.',
    svg: os64WorkingSetWindowSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk the window down the pinned trace.',
    steps: [
      'Take the twenty-reference trace 1, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 5, 1, 2, 3, 4, 1, 2, 3 with the window fixed at $\\Delta = 10$.',
      'So, at $t = 9$ the window holds every reference so far — 1, 2, 1, 3, 1, 2, 4, 1, 2 — and the distinct pages are $\\{1, 2, 3, 4\\}$: four pages.',
      'Now, slide to $t = 13$: the window holds the last ten references, $t = 4$ through $t = 13$ — 3, 1, 2, 4, 1, 2, 3, 1, 2, 5 — and page 5 has just entered, so the set grows to $\\{1, 2, 3, 4, 5\\}$: five pages.',
      'Check the growth pattern backward: the set first reached four pages at $t = 7$, when page 4 entered — everything seen so far was $\\{1, 2, 3, 4\\}$ — and past $t = 13$ nothing ever leaves, because pages 1 and 2 recur so faithfully that the window never drops them.',
      'Hence the peak: five pages — the frame count this process needs or it thrashes, and the whole case for the ladder’s top rung.',
    ],
    answer: 'at t = 9 the set is {1, 2, 3, 4} — 4 pages; at t = 13 it grows to {1, 2, 3, 4, 5} — 5 pages; the peak working set is 5.',
  },
  {
    kind: 'table',
    caption: 'The walk’s ledger — Δ = 10 over the twenty references',
    head: ['Instant', 'The window holds', 'The set', 'Size'],
    rows: [
      ['t = 7', 'everything so far: 1, 2, 1, 3, 1, 2, 4', '{1, 2, 3, 4}', '4 — first reached'],
      ['t = 9', 'everything so far: 1, 2, 1, 3, 1, 2, 4, 1, 2', '{1, 2, 3, 4}', '4 — pinned reading'],
      ['t = 13', 'the last ten (t = 4 … t = 13)', '{1, 2, 3, 4, 5}', '5 — page 5 enters'],
      ['t = 20', 'the last ten (t = 11 … t = 20)', '{1, 2, 3, 4, 5}', '5 — the peak holds'],
    ],
  },
  {
    kind: 'para',
    text: 'The ledger’s honest readings: the set first reaches four pages at $t = 7$ and five at $t = 13$, and in this trace it never shrinks — pages 1 and 2 recur so faithfully that the window never drops them, so the walk is a pure widening. A different phase would shed pages the same way it gained them: when a neighborhood retires, its pages stop recurring, the window slides past them, and the working set falls — a shrinking demand that the lower threshold of this lesson’s closing section is built to notice. The number to carry forward is the peak: five pages, the frame count below which this process thrashes.',
  },
  {
    kind: 'para',
    text: 'One process’s working set prices one process’s need; the machine’s arithmetic sums the ledger. Write the total **demand** $D = \\sum_i WSS_i$ — the union, across every resident process, of the pages its window says it actually uses, summed holder by holder (a page shared read-only, 6.3’s library case, is counted by each of its holders, which keeps the census honest rather than optimistic). The working-set test is then one line: if $D$ exceeds the number of shareable frames, the machine will thrash — not might, will — because the shortfall is spread by the very division that created it. And the census prescription is pinned: rather than starve everyone, **suspend** a process — swap it out whole to the backing store, release its frames to the remaining residents, and readmit it only when the arithmetic fits again.',
  },
  {
    kind: 'equation',
    latex: 'D = \\sum_i WSS_i \\quad\\text{against}\\quad m',
    note: 'The honest ledger: total demand — the sum of the working-set sizes — against the shareable frame count. If $D$ exceeds $m$, suspend a process rather than starve everyone; readmit a suspended process only when $D + WSS_j \\le m$ fits again.',
  },
  {
    kind: 'algorithm',
    title: 'The working-set policy, as a loop',
    lines: [
      { code: 'every interval: for each resident process i, estimate WSS_i', note: 'the estimate reads the last Δ references — real kernels approximate it with the hardware reference bit and a timer.' },
      { code: 'D ← Σ WSS_i over resident processes', note: 'the demand ledger, recomputed as the windows slide.' },
      { code: 'if D > m: suspend a chosen process (swap out; free its frames)', note: 'subtraction of residents, never division of shortage.' },
      { code: 'while D + WSS_j ≤ m for a suspended j: readmit j', note: 'readmission only when the arithmetic fits — chapter 5’s safe-state instinct.' },
      { code: 'else: hold the degree steady', note: 'the top of the utilization curve is the honest place to stand.' },
    ],
    note: 'The loop’s two moves — suspend on shortage, readmit on fit — are the demand test run continuously; the window estimate is the only approximation inside it.',
  },
  {
    kind: 'para',
    text: 'Suspension is honest but not free. The suspended process leaves for the backing store entire, and its pages return the way all pages return — one fault at a time — unless the kernel prepays the storm, a cousin this lesson meets in its last section. The census arithmetic stands anyway: while the process is out, its $WSS$ leaves the ledger, $D$ falls by that amount, and the remaining residents recover their coverage. Readmission is the same test in reverse — bring a process back only when $D + WSS_j$ fits inside the pile — which is why the demand test is a loop, not a one-time gate.',
  },
  {
    kind: 'formula',
    name: 'The working-set demand test',
    latex: 'D = \\sum_i WSS_i \\;\\le\\; m',
    note: 'Total demand at or under the shareable frames: no thrashing. Over: suspend a process — swap it out whole — and readmit only when the demand fits again.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 5’s question, in a paging dress',
    text: 'Chapter 5 priced dedicated resources a process holds whole until release, and its avoidance asked the shape of question this test asks: is the next allocation safe — can everybody’s remaining need still be met? 6.3 closed by naming the page frame the big preemptible resource — stealable mid-instruction, behind the illusion — and the demand test is where that preemption gets a budget: frames may be stolen, but never below a working set, and never promised beyond the pile. The Banker’s honesty and the demand test share one spine: measure before you promise.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on this seat',
    text: 'Two computations from this seat are repeat marks with numerical answers. The working-set arithmetic: given a small trace and a window Δ, list the references the window holds at a named instant, collect the distinct pages, and read the size — our walk’s four instants (t = 7, 9, 13, 20) are the shape every such question takes. The thrashing feedback: the ordered chain — degree too high, frames too thin, below the working set, every reference faults, queue empties, utilization collapses, admit more, worse — and the definition it turns on, more time paging than executing. Add the demand test $D = \\sum_i WSS_i$ against $m$ with the suspend prescription, and the PFF thresholds from the next section; that is the examinable core of thrashing.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'thrashing',
        def: 'the census’s collapse: a process spending more time paging than executing — the fault services outweigh the useful work between them.',
      },
      {
        term: 'working-set window (Δ)',
        def: 'the fixed span of past references — Δ of them — against which the working set is read; too small undercounts need, too large hoards history.',
      },
      {
        term: 'working set',
        def: 'the set of distinct pages among a process’s last Δ references — the pages its neighborhood actually uses; health means the resident set covers it.',
      },
      {
        term: 'working-set size (WSS)',
        def: 'the count of pages in a process’s working set at a given moment — a time-varying demand figure; the peak is the frame count the process needs.',
      },
      {
        term: 'demand (D)',
        def: 'the honest ledger: $D = \\sum_i WSS_i$, the union across resident processes of what their windows say they need — if $D$ exceeds the shareable frames, suspend a process rather than starve everyone.',
      },
    ],
  },
]
