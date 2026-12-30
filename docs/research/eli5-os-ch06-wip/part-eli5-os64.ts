import type { Block, Lesson } from '../../src/data/library/types'
export const blocks64a: Block[] = [
  { kind: 'heading', text: 'The Question Left Open: Who Gets How Many Frames?' },
  {
    kind: 'para',
    text: 'Lesson 6.3 ended with a question it never asked. Picture a classroom. Each child needs a desk to work at. In this lesson the desks are **frames** — a frame is one little box of memory a program may use. Here is what 6.3 did: it priced the trading tricks. FIFO took 12 faults, LRU took 15, and the clock took 15 on our string. Give LRU four frames and it does better — 12. But every one of those walks ran at a fixed number of frames. Where did that number come from? Somebody chose it. Nobody asked the deeper question: who should get how many frames? This lesson asks it. And it asks what happens when the honest answer is “not enough to go around.” The question sounds like boring paperwork. It is the most dangerous question in the chapter.',
  },
  {
    kind: 'para',
    text: 'Start with what the pile really is. The machine owns a fixed number of frames. The **operating system** — the boss program that runs everything — takes the first share for itself: its own code, its data, and the page tables. What is left over is the shareable pool. That is the pool 6.3’s free-frame list handed out from. Chapter 3 supplies the other half of the sums. It is the **degree of multiprogramming** — how many programs the long-term scheduler keeps resident at once. Think of it as a dial: how many children the teacher lets into the room. More children, and the same pile divides thinner. Fewer children, and frames sit begging to be used. Frame allocation is where the two levers meet. The scheduler decides how many hands reach for the pile. The allocator decides how the pile is divided among them.',
  },
  {
    kind: 'para',
    text: 'This question is newer than it looks. In 6.1’s world — contiguous allocation — the division was written on the wall of memory itself: one block per program, holes between the blocks. The disease of that world was **fragmentation** — memory wasted in the gaps. Then paging chopped memory into frames. And virtual memory made residency optional: a program may keep only part of itself in memory. So the division became a running decision. Not “where does this program’s block sit?” but “how many frames does it hold this instant, and who decided?” The allocator is 6.1’s placement question, translated from space to count. And the disease it can catch is fragmentation’s mirror. Not memory wasted between programs. Memory spread too thin across them.',
  },
  {
    kind: 'para',
    text: 'The allocator also inherits a promise 6.3 made lightly. The promise has a name: **over-commitment** — inviting more programs than memory could ever hold whole. Virtual memory’s opening bet was simple. The sum of the address spaces may exceed physical memory, because the sum of the needs rarely does. Most programs only need a little at a time. The bet is sound exactly as long as the resident sets cover the neighborhoods. The moment they stop covering them, the same bet becomes the start of a collapse. Frame allocation is where that promise is kept or broken. It is the arithmetic of “enough.”',
  },
  {
    kind: 'para',
    text: 'The census we are about to take has three rungs. The rungs differ in what the allocator knows. Equal allocation knows only how many processes there are. Proportional allocation adds one fact — how large each process declares itself — and divides by that. The working-set model goes further and measures what each process actually uses. Only that third fact can keep a process out of the sickness this lesson is named for. So the ladder climbs: count the heads, weigh the declarations, measure the use. The view from the top is the only honest one.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A census of knowledge',
    text: 'Every allocation scheme is a census of what the allocator knows about the processes it serves. Equal allocation counts heads. Proportional allocation weighs declarations. The working-set model reads the reference stream itself — the only witness that cannot lie about need. In five-year-old words: to share desks well, watch what each child actually plays with. Counting heads or weighing promises is only guessing. When you meet an allocator in the wild, do not ask whether it is fair; ask what it knows.',
  },
  { kind: 'heading', text: 'The Allocation Ladder: Three Ways to Share One Pile' },
  {
    kind: 'para',
    text: '**Equal allocation** is the simplest division imaginable: with $m$ shareable frames and $n$ resident processes, every process receives $m/n$ frames, and any remainder stays on the free-frame list for faults to consume. In five-year-old words: count the children, count the desks, give everybody the same number, and leave the spare desks by the door. The scheme costs nothing to compute, offends nobody, and fails quietly whenever needs differ. A text editor and a database engine receive identical shares of a pile one of them barely touches and the other starves for. Fairness of shares is not fitness of shares. The census verdict is that equal allocation ignores need entirely, dividing by head-count as though every process were every other process. Its honest use is as the floor of simplicity — the rung that works only when all processes happen to want roughly the same.',
  },
  {
    kind: 'para',
    text: '**Proportional allocation** adds one fact: size. Each process declares an address space of $s_i$ pages, and the frames follow the declarations — process $i$ receives $a_i = m \\cdot s_i / \\sum s_i$ frames, so a process that declares twice the space receives twice the share, and a priority refinement can tilt the same formula by importance instead. In five-year-old words: bigger bag, bigger share — twice the bag, twice the desks. But the fact it adds is the wrong one. A declaration is a promise about capacity, not a measurement of use. And 6.3’s opening bet — that most of most address spaces is idle — makes declared size a poor proxy for demand. A huge program touching five pages receives a huge share it will never touch. A small hot program receives a small share it cannot live without. The census verdict: proportional allocation still ignores locality — it weighs promises where the honest rung weighs pages.',
  },
  {
    kind: 'para',
    text: 'Before any division happens, the machine itself sets a floor beneath it. A single machine instruction may touch several pages at once. The fetched instruction can straddle a page boundary. An instruction with two memory operands can pull on two more pages. So there is a **minimum frame count** below which an instruction cannot complete, even when its process holds every frame it was granted. Allocate below the floor and watch the trap close. The process faults to fetch. It evicts what it just fetched to serve the fault. Then it faults on that piece again. A loop with no exit, because no replacement policy can supply frames that were never granted. 6.3’s restartability discussion — the instruction that must run identically a second time — is exactly why the floor is architecture-set rather than policy-set. Every scheme in the census therefore allocates at least the minimum to each process. The interesting division happens above that floor.',
  },
  {
    kind: 'figure',
    caption:
      'The allocation ladder: equal allocation divides the m shareable frames by head-count — m/n each — and ignores need; proportional allocation divides by declared size, $a_i = m \\cdot s_i / \\sum s_i$, and still ignores locality; the working-set model divides by measured demand — the pages the window says are actually in use. The honest rung, the only one that sees the process.',
    svg: os64AllocationLadderSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Ask all three rungs about the pinned trace.',
    steps: [
      'Take our pinned trace — twenty references touching five distinct pages — and ask each rung of the ladder: how many frames should this process receive?',
      'So, the equal rung answers before it hears the question: $m/n$, whatever the trace does, whatever the process is — head-count is its only input.',
      'Now, the proportional rung answers by declaration: the trace touches five pages, but the declared address space may be any size at all. A declaration measures capacity — and capacity says nothing about which pages the run actually touches.',
      'Check the working-set rung, the one that reads the reference stream itself: measured over a window of $\\Delta = 10$ references, this trace’s demand peaks at five pages — the number this lesson computes in full below.',
      'Hence the verdict: only the third rung’s answer meets the trace’s actual need — the first two can be right only by accident.',
    ],
    answer:
      'equal: $m/n$ regardless of need · proportional: a share of the declaration · the working set: 5 — the measured peak.',
  },
  {
    kind: 'table',
    caption: 'The frame-allocation census',
    head: ['Rung', 'Divides by', 'Ignores', 'The honest reading'],
    rows: [
      ['Equal allocation', 'head-count — m/n each', 'need entirely', 'simple, and blind by design'],
      ['Proportional allocation', 'declared size — $a_i = m \\cdot s_i / \\sum s_i$', 'locality', 'weighs promises, not use'],
      ['The working-set model', 'measured demand — $WSS_i$', 'nothing the window can see', 'the honest ladder'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Fair shares are not fitting shares',
    text: 'Equal division has a seductive defense — it is fair. But fairness between processes is not fitness for processes: when needs differ, an equal division starves the needy and over-feeds the idle, and the over-fed share is not harmless, because every frame parked on a cold process is a frame denied to a hot one. In five-year-old words: giving every child the same number of crayons is fair — and still a bad idea when one child draws all day and the other never draws at all. The disease this invites has a name, and the next section gives it. Treat $m/n$ as what it is — the simplest census, not the honest one.',
  },
  {
    kind: 'para',
    text: 'One census column remains: where may a replacement policy find its victims? Under **local replacement**, a faulting process can evict only its own pages, so whatever it suffers stays its own. Under **global replacement**, the hunt is system-wide, and a starving process can steal frames from anyone. Global is the common default, because it uses the whole pile flexibly — a fault grabs the best victim wherever the page sits. But when allocation goes wrong and a process falls below its working set, global replacement turns one process’s starvation into everybody’s. Each theft pushes another process below its own set, and the storm spreads process to process. Local replacement contains the fire — a thrashing process thrashes alone — at the price of leaving cold frames stranded inside cold processes.',
  },
  {
    kind: 'para',
    text: 'Allocation is not a one-time handshake, either. The population changes hour by hour. Processes exit and surrender their frames. Processes fork, and copy-on-write demands fresh ones. Phases end and needs shrink. So the allocator is forever re-dividing: the census runs at every admission, every exit, every re-sizing of a share. On modern machines the census also grows a WHERE column. Under **non-uniform memory access** (NUMA), frames are not all equal — a frame near the process’s CPU costs less to touch than one across the interconnect — so the allocator must mind distance as well as count. The three rungs survive every one of these extensions. Only the arithmetic gains a place.',
  },
  {
    kind: 'para',
    text: 'Even the honest rung, then, needs a measurement before it can act. “What the process actually uses” must become something countable. That measurement is the working set — but watching the disease before measuring the cure is this lesson’s honest order. The next section follows a healthy machine as it talks itself into collapse, one reasonable decision at a time. The collapse is not bad luck. It is what the ladder’s blind rungs do when the degree climbs.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'degree of multiprogramming',
        def: 'how many processes the long-term scheduler keeps resident at once — chapter 3’s dial, traded against the memory each resident process consumes; raise it and the same pile of frames divides thinner.',
      },
      {
        term: 'equal allocation',
        def: 'the division that gives each of $n$ processes $m/n$ of the $m$ shareable frames, regardless of need — simple, and blind to demand.',
      },
      {
        term: 'proportional allocation',
        def: 'the division that scales each process’s share to its declared address-space size, $a_i = m \\cdot s_i / \\sum s_i$ — it weighs declarations, not locality.',
      },
      {
        term: 'minimum frame count',
        def: 'the machine-set floor of frames below which a single instruction cannot complete; no allocation may divide below it.',
      },
      {
        term: 'local replacement',
        def: 'a replacement policy whose victims come only from the faulting process’s own pages — a starving process suffers alone.',
      },
      {
        term: 'global replacement',
        def: 'a replacement policy free to evict any page in the system — flexible in health, contagious in a storm.',
      },
    ],
  },
]

// ==================== seat 64 — part-os64-b.ts ====================

// Seat 6.4 — part b: SVG builders used in this file (the thrashing loop, the
// working-set window) + the MIDDLE third of the lesson.
// Pinned ground: pins-os6.txt §D (the thrashing census — a process thrashes when it
// spends more time paging than executing; the causal chain; the working-set walk —
// Δ = 10 over the 20-reference trace, {1,2,3,4} at t = 9, {1,2,3,4,5} at t = 13,
// peak 5; D = Σ WSSᵢ, suspend on shortage). House palette (vivid warm only): #2563eb,
// #1e293b, #64748b, #059669, #334155, #d97706, #7c3aed, #dc2626, panels #e2e8f0 /
// #e2e8f0, separators #94a3b8, faint grids #94a3b8; white only inside filled shapes.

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
    const stroke = hot === 'none' ? '#2563eb' : hot === 'storm' ? '#7c3aed' : '#dc2626'
    return (
      `<rect x="${x}" y="${y}" width="200" height="58" rx="9" fill="${hot === 'none' ? '#e2e8f0' : '#e2e8f0'}" stroke="${stroke}" stroke-width="${hot === 'none' ? 1.5 : 1.8}"/>` +
      `<text x="${x + 14}" y="${y + 24}" font-size="11.5" font-weight="700" fill="#1e293b" ${halo}>${t1}</text>` +
      `<text x="${x + 14}" y="${y + 43}" font-size="10.5" fill="#334155" ${halo}>${t2}</text>`
    )
  }
  return `<svg viewBox="0 0 780 396" role="img" aria-label="The thrashing feedback loop with seven links: the multiprogramming degree climbs too high; frames per process go thin; every process falls below its working set; every reference faults; the ready queue empties; CPU utilization collapses; and the scheduler, reading idle CPU as spare capacity, admits more processes, so the loop tightens and gets worse. A process thrashes when it spends more time paging than executing; the break is the working-set cure — suspend a process rather than starve everyone." ${font}>
<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DEADLY FEEDBACK — THE CHAIN THAT FEEDS ITSELF</text>
<text x="390" y="45" text-anchor="middle" font-size="11" fill="#334155">seven links in a loop: each fault blocks its process for a disk service — and the response to the symptom deepens the cause</text>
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
<rect x="252" y="150" width="256" height="112" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
<text x="380" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">A PROCESS THRASHES</text>
<text x="380" y="194" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>when it spends more time</text>
<text x="380" y="211" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>paging than executing</text>
<text x="380" y="233" text-anchor="middle" font-size="10.5" fill="#d97706" ${halo}>each reference pays a full disk service</text>
<text x="380" y="251" text-anchor="middle" font-size="10.5" font-style="italic" fill="#334155" ${halo}>the machine runs busy doing nothing</text>
<text x="390" y="366" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">the break: the working-set cure — suspend a process, or refuse the admission, rather than starve everyone</text>
<text x="390" y="384" text-anchor="middle" font-size="10.5" font-style="italic" fill="#334155">the paging disk runs at full tilt while the CPU idles — the storm’s signature, visible from outside</text>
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
  s += '<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE WORKING-SET WALK — Δ = 10 OVER TWENTY REFERENCES</text>'
  s += '<text x="390" y="42" text-anchor="middle" font-size="11" fill="#334155">the trace 1 2 1 3 1 2 4 1 2 3 1 2 5 1 2 3 4 1 2 3 — the window slides; the working set is the distinct pages it holds</text>'
  for (let t = 1; t <= 20; t++) {
    s += `<text x="${cx(t)}" y="58" text-anchor="middle" font-size="10" fill="#059669">t=${t}</text>`
    const hot = firsts.includes(t)
    s += `<rect x="${x0 + (t - 1) * cw}" y="62" width="${cw}" height="30" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#94a3b8'}" stroke-width="${hot ? 1.5 : 1}"/>`
    s += `<text x="${cx(t)}" y="82.5" text-anchor="middle" font-size="13" font-weight="700" fill="${hot ? '#7c3aed' : '#1e293b'}" ${halo}>${refs[t - 1]}</text>`
  }
  s += '<text x="68" y="81" text-anchor="end" font-size="10.5" fill="#334155">reference</text>'
  s += '<text x="8" y="138" font-size="10" fill="#334155">working-set</text>'
  s += '<text x="8" y="152" font-size="10" fill="#334155">size</text>'
  for (let t = 1; t <= 20; t++) {
    const h = sizes[t - 1] * 9
    s += `<rect x="${x0 + (t - 1) * cw + 4}" y="${162 - h}" width="24" height="${h}" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="1"/>`
  }
  s += '<line x1="76" y1="162" x2="716" y2="162" stroke="#94a3b8" stroke-width="1"/>'
  s += '<text x="292" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">4 pages from t = 7</text>'
  s += '<text x="524" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">5 pages from t = 13</text>'
  s += '<line x1="76" y1="186" x2="76" y2="180" stroke="#d97706" stroke-width="1.6"/>'
  s += '<line x1="364" y1="186" x2="364" y2="180" stroke="#d97706" stroke-width="1.6"/>'
  s += '<line x1="76" y1="186" x2="364" y2="186" stroke="#d97706" stroke-width="1.6"/>'
  s += '<text x="76" y="204" font-size="11" fill="#334155">the window at t = 9 — every reference so far: the set {1, 2, 3, 4} · 4 pages</text>'
  s += '<line x1="172" y1="228" x2="172" y2="222" stroke="#7c3aed" stroke-width="1.6"/>'
  s += '<line x1="492" y1="228" x2="492" y2="222" stroke="#7c3aed" stroke-width="1.6"/>'
  s += '<line x1="172" y1="228" x2="492" y2="228" stroke="#7c3aed" stroke-width="1.6"/>'
  s += '<text x="172" y="246" font-size="11" fill="#334155">the window at t = 13 — the last ten (t = 4 … t = 13): the set {1, 2, 3, 4, 5} · 5 pages</text>'
  s += '<rect x="76" y="262" width="640" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="396" y="282" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">the PEAK working set is 5 — the process needs five frames or it thrashes</text>'
  s += '<text x="396" y="298" text-anchor="middle" font-size="10.5" fill="#334155">demand D = Σ WSSᵢ across processes must fit the frame supply — if it does not, suspend a process</text>'
  s += '</svg>'
  return s
}

export const blocks64b: Block[] = [
  { kind: 'heading', text: 'Thrashing: The Sickness the Ladder Invites' },
  {
    kind: 'para',
    text: 'Run the ladder’s bottom rungs and watch the machine. The allocator divides by head-count or by declaration. The scheduler raises the resident count because idle CPU looks like waste. And the frames per process sink below what their neighborhoods actually use — each decision reasonable on its own. What follows is not slower progress. It is a collapse with a name. **Thrashing** is the census’s word for a process that spends more time paging than executing: the fault services — each a disk trip, pinned at roughly a millisecond in 6.3’s kindest reading against the 100 ns of an ordinary reference — begin to outweigh the nanoseconds of useful work between them. In five-year-old words: a child who spends the whole day walking to the book shelf and back has no time left for reading. The walking is the paging. The reading is the executing. When the walking beats the reading, the child is thrashing.',
  },
  {
    kind: 'para',
    text: 'The mechanism deserves to be walked as a causal chain, because every link is an honest decision and the dishonesty lives only in the loop. It begins with the degree of multiprogramming too high for the pile — too many processes resident for the frames to serve. Frames per process thin out. Each process falls below its working set, the measurement this lesson builds below: the granted share cannot hold the pages its references cluster on. Then every reference faults — the resident set is too small to satisfy any of them — and each fault blocks its process for a disk service, so the ready queue empties: chapter 2’s wait state, occupied by everybody at once. With nothing left to run, CPU utilization collapses. And now the fatal link. The scheduler, watching the CPU idle, concludes there is spare capacity and admits MORE processes, dividing the same thin pile thinner still. The loop feeds itself, and every turn of it makes the disease worse.',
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
      'The deadly feedback drawn as the census’s seven-link loop: the degree climbs, frames go thin, every process falls below its working set, every reference faults, the ready queue empties, utilization collapses — and the scheduler’s answer, admitting more processes, feeds the cause. The red return arrow is the loop tightening. The break is the working-set cure: suspend a process rather than starve everyone.',
    svg: os64ThrashingSpiralSvg(),
  },
  {
    kind: 'para',
    text: 'The census draws the whole story as one curve, and it is worth seeing whole. As the degree of multiprogramming climbs from one, CPU utilization rises — more residents means more chances somebody is ready to run — and it keeps rising to a peak. The peak is the honest boundary. There, the frames per process still cover their working sets, and the last process admitted is the last one that fits. Past the peak, the same move that always helped — admitting another resident — begins to hurt, because the newcomer’s frames come out of everybody’s share. Utilization falls, slowly at first and then off a cliff as the feedback loop engages. On the far side of the cliff the machine’s busiest device is the paging disk, running flat out to accomplish nothing. The system spends its whole budget maintaining the illusion while the illusion’s tenant barely computes.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The trap in the utilization curve',
    text: 'Standing to the left of the peak, an operator sees idle CPU and recommends growth — and up to the peak, that advice is right. Standing to the right of it, the same observation and the same instinct make the machine worse: the idleness is not too few processes but too little memory per process. In five-year-old words: a quiet classroom can mean “we need more children” or “the children have no desks to work at” — the same quiet, two opposite cures. Nothing about a single observation tells you which side you are on; the diagnostic that does is the paging device, which runs hot exactly when growth is wrong. A scheduler that answers falling utilization with rising admission is pouring fuel on the shortage — the curve’s two sides demand opposite moves, and only the device counters tell them apart.',
  },
  {
    kind: 'derivation',
    title: 'What thrashing does to the effective access time',
    statement:
      'Take 6.3’s pinned composition — the memory access at 100 ns, the fault service granted one flat millisecond — and push the fault rate toward the storm. What does one reference cost at the cliff?',
    steps: [
      {
        label: 'Recall the composition',
        formula: 'EAT = (1 - p) \\times 100 + p \\times 1{,}000{,}000 \\text{ ns}',
        explanation: 'The pinned average from 6.3: the lucky references pay the memory access, and the faulted ones pay the entire service.',
      },
      {
        label: 'Let the storm rage',
        formula: 'p \\to 1',
        explanation: 'Every process below its working set means every reference faults — the storm is exactly the limit this composition was built to price.',
      },
      {
        label: 'Read the limit',
        formula: 'EAT \\to 1{,}000{,}000 \\text{ ns} = 1 \\text{ ms}',
        explanation: 'The first term dies with $p$, so one reference costs one full fault service — a whole millisecond.',
      },
      {
        label: 'Price it in ordinary references',
        formula: '\\frac{1{,}000{,}000}{100} = 10{,}000',
        explanation: 'One single reference now costs ten thousand ordinary ones — against 6.3’s budget of one fault per hundred thousand that kept the slowdown under 10%.',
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
    text: 'Notice what did not happen in that walk: no replacement policy was consulted, and none could have helped. The census of 6.3 grades policies at a fixed frame count — whom to evict when a fault arrives — but below the working set there is no good victim. Evict any page, and the next reference recalls it, which is why a starving process faults on the same pages no matter which policy holds the clock. The allocation census decides whether the storm stays local. Under global replacement the starving newcomer steals frames from A, B and C, pushing each below its set in turn — one process’s starvation becomes everyone’s. Under local replacement it thrashes alone while the others keep their coverage. The lesson lands twice. Allocation sets the size of each slice. And the victim’s origin decides who pays when a slice was cut too thin.',
  },
  { kind: 'heading', text: 'The Working Set: Demand, Measured' },
  {
    kind: 'para',
    text: '6.3 defined locality of reference — the clustering of a program’s references into neighborhoods — and promised that this lesson would measure it. The measurement is the **working set**. Fix a **working-set window** of Δ references; the working set of a process at time $t$ is the set of distinct pages among its last Δ references — all of them so far, if fewer than Δ have happened. The **working-set size**, written $WSS_i$ for process $i$, is the count of that set. In five-year-old words: look at the last ten books a child fetched. The different ones now on the table are the working set. Count them, and the count is the size. Note the pairing with 6.3’s resident set — the pages a process actually holds: the resident set is the supply side, the working set the demand side, and health is the containment resident ⊇ working set, process by process, instant by instant.',
  },
  {
    kind: 'para',
    text: 'The window’s width is a judgment, and both errors have names. Make Δ too small and the window slides off the neighborhood’s tail. The measured set undercounts what the process needs, the allocator grants too little, and the process thrashes while an honest-looking number sits on the books. Make Δ too large and the window hoards history. Pages that left the neighborhood long ago stay counted. The set overcounts need, and frames get parked on a past the process has moved on from. The pinned walk below keeps Δ = 10 — wide enough to hold the neighborhood, narrow enough to forget the departed — and lets you watch a set grow, page by page, as the neighborhood widens.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'How the window got its Δ',
    text: 'The working-set idea was born from measurement, not theory. When virtual memory was young, engineers instrumented real programs and kept finding the same habit: references cluster, and the cluster moves slowly. The window wrote the habit down as a rule — count the distinct pages a program touches inside a fixed span of its own history, and that count predicts the frames it needs. The quiet triumph was administrative. It turned “this process needs more memory” from a complaint into a measurement — the first rung of the allocation ladder that could be audited. Every allocator that measures instead of declaring is descended from it.',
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
    text: 'The ledger’s honest readings: the set first reaches four pages at $t = 7$ and five at $t = 13$, and in this trace it never shrinks. Pages 1 and 2 recur so faithfully that the window never drops them, so the walk is a pure widening. A different phase would shed pages the same way it gained them. When a neighborhood retires, its pages stop recurring, the window slides past them, and the working set falls — a shrinking demand that the lower threshold of this lesson’s closing section is built to notice. The number to carry forward is the peak: five pages, the frame count below which this process thrashes.',
  },
  {
    kind: 'para',
    text: 'One process’s working set prices one process’s need; the machine’s arithmetic sums the ledger. Write the total **demand** $D = \\sum_i WSS_i$ — the union, across every resident process, of the pages its window says it actually uses, summed holder by holder. A page shared read-only — 6.3’s library case — is counted by each of its holders, which keeps the census honest rather than optimistic. The working-set test is then one line: if $D$ exceeds the number of shareable frames, the machine will thrash — not might, will — because the shortfall is spread by the very division that created it. And the census prescription is pinned: rather than starve everyone, **suspend** a process. Swap it out whole to the backing store, release its frames to the remaining residents, and readmit it only when the arithmetic fits again.',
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
    text: 'Suspension is honest but not free. The suspended process leaves for the backing store entire, and its pages return the way all pages return — one fault at a time — unless the kernel prepays the storm, a cousin this lesson meets in its last section. The census arithmetic stands anyway. While the process is out, its $WSS$ leaves the ledger, $D$ falls by that amount, and the remaining residents recover their coverage. Readmission is the same test in reverse. Bring a process back only when $D + WSS_j$ fits inside the pile — which is why the demand test is a loop, not a one-time gate.',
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
    text: 'Chapter 5 priced dedicated resources a process holds whole until release, and its avoidance asked the shape of question this test asks: is the next allocation safe — can everybody’s remaining need still be met? 6.3 closed by naming the page frame the big preemptible resource — stealable mid-instruction, behind the illusion — and the demand test is where that preemption gets a budget: frames may be stolen, but never below a working set, and never promised beyond the pile. In five-year-old words: look in the toy box before you promise a toy — never promise what the shelf cannot cover. The Banker’s honesty and the demand test share one spine: measure before you promise.',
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

// ==================== seat 64 — part-os64-c.ts ====================

// Seat 6.4 — part c: SVG builders used in this file's exercise solutions (the demand
// ledger, the PFF control loop) + the LAST third: the PFF alternative, the chapter's
// ledger, the quiz, the exercises.
// Pinned ground: pins-os6.txt §D (the demand ledger D = Σ WSSᵢ — suspend on shortage;
// the PFF control loop — above the upper threshold give frames, below the lower take
// them away). Quiz keys pinned [0, 2, 3, 4, 1]. House palette (vivid warm only): #2563eb,
// #1e293b, #64748b, #059669, #334155, #d97706, #7c3aed, #dc2626, panels #e2e8f0 /
// #e2e8f0, separators #94a3b8, faint grids #94a3b8; white only inside filled shapes.

function os64DemandSupplySvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  let s =
    '<svg viewBox="0 0 780 360" role="img" aria-label="The demand ledger: a supply of 14 shareable frames tiled exactly by process A with working-set size 5, process B with 4 and process C with 5, so demand equals supply; an arriving process D with working-set size 5 would push demand to 19, which exceeds the supply of 14 — the census prescribes suspending a process rather than starving everyone, and only a WSS-5 suspension restores the exact fit of 14." '
  s += font + '>'
  s += '<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE DEMAND LEDGER — D = Σ WSSᵢ AGAINST THE FRAME SUPPLY</text>'
  s += '<text x="390" y="42" text-anchor="middle" font-size="11" fill="#334155">three processes on the pinned trace — two at its peak (WSS 5), one at its t = 9 phase (WSS 4)</text>'
  s += '<rect x="40" y="64" width="560" height="36" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  for (let k = 1; k <= 13; k++) {
    s += `<line x1="${40 + k * 40}" y1="64" x2="${40 + k * 40}" y2="100" stroke="#94a3b8" stroke-width="1"/>`
  }
  s += '<text x="320" y="86" text-anchor="middle" font-size="11" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">the shareable frames — supply = 14</text>'
  s += '<rect x="40" y="124" width="200" height="36" rx="4" fill="#2563eb"/>'
  s += '<text x="140" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">process A · WSS 5</text>'
  s += '<rect x="240" y="124" width="160" height="36" rx="4" fill="#059669"/>'
  s += '<text x="320" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">process B · WSS 4</text>'
  s += '<rect x="400" y="124" width="200" height="36" rx="4" fill="#7c3aed"/>'
  s += '<text x="500" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">process C · WSS 5</text>'
  s += '<text x="320" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">demand D = 5 + 4 + 5 = 14 — the exact fit: every working set fits</text>'
  s += '<line x1="40" y1="192" x2="40" y2="186" stroke="#d97706" stroke-width="1.4"/>'
  s += '<line x1="600" y1="192" x2="600" y2="186" stroke="#d97706" stroke-width="1.4"/>'
  s += '<line x1="40" y1="192" x2="600" y2="192" stroke="#d97706" stroke-width="1.4"/>'
  s += '<rect x="40" y="214" width="200" height="36" rx="6" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="6 4"/>'
  s += '<text x="140" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ' + halo + '>arrives · WSS 5</text>'
  s += '<rect x="260" y="214" width="200" height="36" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="360" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">14 + 5 = 19 &gt; 14</text>'
  s += '<rect x="476" y="214" width="284" height="36" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="618" y="228" text-anchor="middle" font-size="10.5" fill="#dc2626">admit anyway and every process</text>'
  s += '<text x="618" y="243" text-anchor="middle" font-size="10.5" fill="#dc2626">falls below its working set</text>'
  s += '<rect x="40" y="272" width="560" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="320" y="291" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the census prescribes: SUSPEND a process rather than starve everyone</text>'
  s += '<text x="320" y="308" text-anchor="middle" font-size="10.5" fill="#334155">suspend a WSS-5 process — demand returns to 4 + 5 + 5 = 14, the exact fit again</text>'
  s += '<text x="390" y="344" text-anchor="middle" font-size="11" font-style="italic" fill="#334155">demand is honest only when measured — the working set, never the declaration</text>'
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
  s += '<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE PFF CONTROL LOOP — A THERMOSTAT FOR PAGE FAULTS</text>'
  s += '<text x="390" y="42" text-anchor="middle" font-size="11" fill="#334155">the kernel counts each process’s fault rate and steers it back into the band</text>'
  s += '<rect x="70" y="76" width="180" height="40" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'
  s += '<text x="160" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">BELOW THE LOWER BOUND</text>'
  s += '<text x="160" y="106" text-anchor="middle" font-size="10" fill="#334155">over-provisioned — frames idle</text>'
  s += '<rect x="250" y="76" width="220" height="40" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="360" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">THE BAND</text>'
  s += '<text x="360" y="106" text-anchor="middle" font-size="10" fill="#334155">healthy — hold the allocation</text>'
  s += '<rect x="470" y="76" width="180" height="40" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="560" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ABOVE THE UPPER BOUND</text>'
  s += '<text x="560" y="106" text-anchor="middle" font-size="10" fill="#334155">starving — faults cost disk reads</text>'
  s += '<line x1="250" y1="70" x2="250" y2="122" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="4 3"/>'
  s += '<line x1="470" y1="70" x2="470" y2="122" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="4 3"/>'
  s += '<text x="250" y="136" text-anchor="middle" font-size="10" fill="#334155">the lower bound</text>'
  s += '<text x="470" y="136" text-anchor="middle" font-size="10" fill="#334155">the upper bound</text>'
  s += '<text x="650" y="136" text-anchor="end" font-size="10" fill="#059669">the fault rate →</text>'
  s += '<polygon points="134,62 146,62 140,72" fill="#d97706"/>'
  s += '<polygon points="354,62 366,62 360,72" fill="#2563eb"/>'
  s += '<polygon points="554,62 566,62 560,72" fill="#dc2626"/>'
  s += arrow(140, 116, 140, 148, '#d97706')
  s += arrow(360, 116, 360, 148, '#2563eb')
  s += arrow(560, 116, 560, 148, '#dc2626')
  s += '<rect x="70" y="150" width="210" height="36" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'
  s += '<text x="175" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">TAKE FRAMES — back to the pool</text>'
  s += '<rect x="310" y="150" width="160" height="36" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="390" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">HOLD — nothing to do</text>'
  s += '<rect x="500" y="150" width="240" height="36" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="620" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">GIVE FRAMES — the set is too small</text>'
  s += '<rect x="70" y="210" width="200" height="52" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="170" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">MEASURE</text>'
  s += '<text x="170" y="248" text-anchor="middle" font-size="10" fill="#334155">counts the faults per reference</text>'
  s += '<rect x="300" y="210" width="200" height="52" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="400" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">DECIDE</text>'
  s += '<text x="400" y="248" text-anchor="middle" font-size="10" fill="#334155">give · hold · take</text>'
  s += '<rect x="530" y="210" width="200" height="52" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="630" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">ACT</text>'
  s += '<text x="630" y="248" text-anchor="middle" font-size="10" fill="#334155">frames move to or from the process</text>'
  s += arrow(272, 236, 296, 236, '#2563eb')
  s += arrow(502, 236, 526, 236, '#2563eb')
  s += '<path d="M 630 262 L 630 282 L 170 282 L 170 268" fill="none" stroke="#2563eb" stroke-width="1.6"/>'
  s += '<polygon points="170,262 164,272 176,272" fill="#2563eb"/>'
  s += '<text x="400" y="298" text-anchor="middle" font-size="10.5" fill="#334155" ' + halo + '>the loop closes — the rate returns toward the band: negative feedback</text>'
  s += '</svg>'
  return s
}

export const blocks64c: Block[] = [
  { kind: 'heading', text: 'The PFF Alternative: A Thermostat for Faults' },
  {
    kind: 'para',
    text: 'The working-set model is a ruler: it measures need directly and allocates by the reading. The **page-fault frequency** strategy — PFF — is a different instrument: a thermostat. The kernel already counts every fault, so it knows each process’s fault rate without any window machinery, and PFF declares two thresholds on that rate: an upper bound and a lower bound. The rule is one line, wired in three cases. A process whose measured rate rises above the upper bound has too few frames — give it more. A process whose rate falls below the lower bound has more than it uses — take some away. Inside the band, hold the allocation steady. In five-year-old words: watch how often each child runs to the book shelf. Running too often? Give more. Almost never? Take some back. Just right? Change nothing. The signal is the symptom itself, and the correction is wired against it.',
  },
  {
    kind: 'para',
    text: 'Why this works deserves the language of loops, because this lesson has now shown you both signs. The thrashing chain is positive feedback. The response to the symptom — idle CPU — amplifies the cause — thinner frames — and the loop tightens until somebody breaks it. PFF is negative feedback. The response to the symptom — a high fault rate — counteracts the cause — too little memory — and the loop settles, exactly the discipline of a thermostat reading temperature and nudging it back toward the band. The strategy’s honest advantage is directness. The working-set model must choose a window and trust locality to make the choice meaningful, while PFF measures the very quantity the whole chapter has been trying to control — the fault rate — and steers it. Its honest limit is the pool. Giving frames requires frames to give, and in a machine-wide storm the thermostat has nothing to hand out. At that point the demand test takes over, and suspension, not give-and-take, is the move.',
  },
  {
    kind: 'para',
    text: 'The two instruments earn their keep in different weathers. PFF is cheap — the counter is already there, and the rule is one comparison — and it reacts fast when a phase shifts under a fixed allocation. The working set is foresighted — it prices the need before the storm, not after the first readings — and it alone supplies the admission arithmetic. A thermostat cannot tell you how many children fit in the room. It can only tell you whether the one in front of it is running hot. Production systems therefore blend them: windows to price the demand at admission and suspension, thresholds to trim the allocation in flight. The census keeps its order — measure first, steer second.',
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
    text: 'One cousin completes the family: **prepaging** — fetching books before anyone asks for them. Pure demand paging pays for its laziness at startup — 6.3 watched a fresh process fault on its first fetch, then the next, and the next, while the opening neighborhood assembles itself one disk trip at a time. Prepaging spends I/O deliberately instead. When a process is admitted or resumed, bring in at once the pages its working set is expected to need, and the storm of small faults never happens. The honest risk is the mirror of the whole bet. Pages prefetched and never used were pure waste — I/O spent on a future that did not arrive. The two instruments of this section and the arithmetic above them are the same trade taken at different times. Measure now and pay exactly. Or predict once and pay possibly.',
  },
  { kind: 'heading', text: 'The Chapter’s Ledger' },
  {
    kind: 'para',
    text: 'Hold the chapter in one hand and it reads as one long fight against scarcity. Lesson 6.1 priced contiguous allocation and found its disease — fragmentation, the holes that fit nothing. Lesson 6.2 built the escape — paging, the translation walked through the MMU and cached in the TLB. Lesson 6.3 made the frames virtual — demand paging’s seven-step walk, copy-on-write’s priced-by-change fork, the replacement census with its Belady warning. And this lesson priced the frames themselves — the allocation ladder, the thrashing storm it invites, the working-set window that measures the demand, and the thermostat that steers the symptom. One sentence carries the whole chapter: memory management is the craft of keeping the illusion affordable — making the sum of what processes see bigger than the sum of what the machine holds, without ever letting the bill come due.',
  },
  {
    kind: 'para',
    text: 'The chapter also ends a longer arc. Every page this chapter evicted went somewhere and came back from somewhere: the backing store, whose regions — swap space and files alike — are laid out, journaled and scheduled by chapter 7, “File Systems and I/O.” The paging disk that ran hot through every thrashing scene is the same device chapter 7 will teach you to queue fairly. The swap-out that suspension prescribed is a write into a file system’s care. Virtual memory, in the end, is a partnership between two managers — the one that pages and the one that stores. And the partnership’s health is measured in the fault rate this lesson spent itself on.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Measurement beats intention',
    text: 'Every fix in this chapter replaced an intention with a measurement. The fit policies of 6.1 measured holes; the TLB of 6.2 measured translations; the replacement census of 6.3 measured the past as a proxy for the future; the working set measured need; PFF measured the symptom and steered it. In five-year-old words: do not guess how many crayons you need — count the ones you actually use. The failures ran the other way — fragmentation grew from unmeasured holes, and thrashing grew from dividing by head-count or declaration while the reference stream went unread. When a memory system misbehaves, the diagnostic question is always the ladder’s question: what does the allocator actually know?',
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
          'The census definition is a ratio. The fault service costs milliseconds — 6.3 pinned one flat millisecond against the 100 ns access, ten thousand ordinary references — so the balance tips long before anything looks dramatic. The census calls a process thrashing exactly when it spends more time paging than executing. Option 1 describes perfect health — zero faults is the goal the whole chapter works toward. Option 2 describes over-provisioning, the PFF controller’s lower zone, which wastes frames but never collapses the machine. Option 3 is virtual memory’s ordinary condition — 6.3’s opening bet — harmless exactly as long as locality keeps the resident set sufficient. Option 4 misfiles the failure. Frames are not held under wait conditions. Deadlock is chapter 5’s cycle of holds-and-wants. Thrashing is a feedback loop in which nobody holds anything — everybody is queueing for the disk.',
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
          'The window at t = 13 holds the last ten references, t = 4 through t = 13: the pages 3, 1, 2, 4, 1, 2, 3, 1, 2, 5 — and the distinct pages among them are {1, 2, 3, 4, 5}, five in all. Page 5 first enters the window exactly at t = 13, the pinned growth instant. Option 1 is the t = 9 set — the window’s earlier reading, taken before page 5 exists in the trace at all. Option 0 counts only the newest arrivals and drops pages 1 and 2, which recur in every window this trace offers. Option 3 evicts page 1 arbitrarily — nothing in the window’s arithmetic expels a page that keeps recurring. Option 4 invents a sixth page. The whole trace touches exactly five distinct pages, so no window can hold six.',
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
          'This is the census’s deadly feedback. An idle CPU looks like waste the scheduler can fix by raising the degree of multiprogramming, but the idleness is caused by too little memory per process — admitting more residents divides the same pile thinner, drops every process below its working set, and the storm deepens. Option 0 describes the cure, not the default. Suspension is the working-set prescription this lesson teaches, and the trap — on real systems and on exams alike — is precisely that the scheduler’s instinct runs the other way. Option 1 names a real containment — local replacement quarantines a thrashing process, and under it the process thrashes alone — but containment adds no frames, so utilization does not recover by itself. Option 2 confuses translations with frames: a TLB flush frees no memory at all. Option 4 is 6.3’s illegal-address answer misapplied. A legitimate faulting process must never be terminated, because paging’s transparency is the whole design contract.',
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
          'Pinned census: when total demand exceeds supply, suspend a process rather than starve everyone. Swap it out whole to the backing store, release its frames to the remaining residents, and readmit it only when the arithmetic fits again. Option 0 asks a replacement policy to do an allocation job. 6.3’s census already showed that no policy can save a process below its working set, because every policy faults on the same starving pages. Option 1 gets the direction backwards. Widening Δ makes each measured working set larger, so D grows. Shrinking Δ undercounts real need and hides the shortage without curing it. Option 2 imports 6.3’s snapshot honesty — FIFO won one particular string — and forgets that the fault storm is not a victim-choice problem. Option 3 is the ladder’s bottom rung: equal shares ignore need, which is exactly what produced the shortage. The prescription is subtraction of residents, not rearrangement of victims.',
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
          'PFF’s pinned loop: above the upper threshold, give frames; below the lower, take them away; inside the band, hold — a thermostat steering the fault rate back into the acceptable zone. A reading above the upper bound means the process is faulting too much. In this dialect that can only mean its resident set is too small for its need, so the controller grants frames and the rate falls. Option 0 runs the loop backwards — taking frames from a hot process raises its rate further. Option 2 misplaces the demand test. Suspension belongs to the working-set census when the whole pool is short, while PFF’s ordinary move within a healthy pool is give-and-take. Option 3 confuses the two strategies — Δ belongs to the working-set ruler, not the PFF meter, and changing the measuring instrument never changed a fact. Option 4 abolishes the scheme under discussion — virtual memory exists precisely so that not everything must be resident.',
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

// ==================== seat 6R — part-os6R-a.ts ====================

// =====================================================================
// Seat 6.R — "Unit 6 Completion Review" — part A (first third).
// Body Figure: THE UNIT MAP — the four seats as one chain, the bridges
// named, the inheritance from ch. 2/5, the handoff to ch. 7. Every
// number is the unit's engine-verified census, quoted exactly.
// =====================================================================

function os6RUnitMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const gapArrow = (x1: number, x2: number, y: number): string =>
    `<line x1="${x1 + 4}" y1="${y}" x2="${x2 - 9}" y2="${y}" stroke="#d97706" stroke-width="1.8"/>` +
    `<polygon points="${x2},${y} ${x2 - 10},${y - 4.5} ${x2 - 10},${y + 4.5}" fill="#d97706"/>`
  const bridge = (cx: number, yTop: number, l1: string, l2: string): string =>
    `<text x="${cx}" y="${yTop}" text-anchor="middle" fill="#1e293b" font-size="10" font-weight="700" ${halo}>${l1}</text>` +
    `<text x="${cx}" y="${yTop + 13}" text-anchor="middle" fill="#1e293b" font-size="10" font-weight="700" ${halo}>${l2}</text>`
  const island = (
    x: number,
    fill: string,
    title: string,
    lines: string[],
    stamp: string,
  ): string => {
    let s = `<rect x="${x}" y="92" width="252" height="288" rx="10" fill="${fill}" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${x + 126}" y="116" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700" ${halo}>${title}</text>`
    s += `<line x1="${x + 12}" y1="128" x2="${x + 240}" y2="128" stroke="#94a3b8" stroke-width="1"/>`
    lines.forEach((ln, i) => {
      s += `<text x="${x + 126}" y="${148 + i * 18}" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>${ln}</text>`
    })
    s += `<text x="${x + 126}" y="${152 + lines.length * 18}" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700" ${halo}>${stamp}</text>`
    return s
  }
  return `<svg viewBox="0 0 1500 500" role="img" aria-label="Unit 6 as one chain: chapter 2's address-space promise and chapter 5's priced resources enter at seat 6.1, the contiguous disease; the demand-removed bridge carries 6.1 to seat 6.2, the translation walked; the trap-inherited bridge carries 6.2 to seat 6.3, the replacement census; the frames-contested bridge carries 6.3 to seat 6.4, thrashing; and the backing store comes due in chapter 7, File Systems and I/O. Island numbers: 6.1 relocation 730 to 4,826 and 500 to 4,596, the 55-KB request first 180 best 270 worst 180, 190 KB free against a 100-KB refusal, compaction moves 40 KB; 6.2 the two walks 5,243 to 2,171 and 9,828 to 4,996, the census of 1,048,576 entries in 4 MB, the TLB at 130 and 121 ns; 6.3 the string on three frames FIFO 12 LRU 15 clock 15, LRU 12 on four, Belady 9 versus 10, copy-on-write; 6.4 the working-set peak of 5 on the Δ = 10 trace, the deadly feedback, the admission sum, PFF." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="70" cy="60" r="2"/><circle cx="220" cy="430" r="2"/><circle cx="470" cy="66" r="2"/><circle cx="700" cy="452" r="2"/><circle cx="960" cy="58" r="2"/><circle cx="1180" cy="446" r="2"/><circle cx="1460" cy="70" r="2"/><circle cx="1300" cy="60" r="2"/><circle cx="340" cy="452" r="2"/><circle cx="860" cy="60" r="2"/><circle cx="600" cy="450" r="2"/><circle cx="1100" cy="456" r="2"/>
  </g>
  <text x="750" y="26" text-anchor="middle" fill="#059669" font-size="13.5" font-weight="700">unit 6 as one chain — four seats, the bridges named, the handoff ahead</text>
  <text x="750" y="46" text-anchor="middle" fill="#64748b" font-size="11.5">every number on this map is engine-verified: recite the chain, then rebuild each flagship cold</text>
  <rect x="16" y="150" width="140" height="180" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="86" y="172" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700" ${halo}>the inheritance</text>
  <line x1="26" y1="182" x2="146" y2="182" stroke="#94a3b8" stroke-width="1"/>
  <text x="86" y="204" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>ch. 2 promised</text>
  <text x="86" y="222" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>each process a</text>
  <text x="86" y="240" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>private flat space</text>
  <text x="86" y="262" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>ch. 5 priced</text>
  <text x="86" y="280" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>every grant —</text>
  <text x="86" y="298" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>memory is next,</text>
  <text x="86" y="316" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>and ch. 3 watches</text>
  ${gapArrow(156, 236, 236)}
  ${bridge(196, 206, 'the promise', 'priced')}
  ${island(236, '#e2e8f0', '6.1 · the contiguous disease', [
    'the adder and the guard:',
    'base 4,096 · limit 1,024',
    '730 → 4,826 · 500 → 4,596',
    '55 KB: first 180 · best 270 · worst 180',
    '190 KB free — the 100-KB refusal',
    'compaction moves 40 KB, rebuilds 190',
  ], 'memory was there — the run was not')}
  ${gapArrow(488, 568, 236)}
  ${bridge(528, 206, 'the demand', 'removed')}
  ${island(568, '#e2e8f0', '6.2 · the translation walked', [
    'split · look up · re-glue',
    '5,243 → p 5, d 123 → f 2 → 2,171',
    '9,828 → p 9, d 900 → f 4 → 4,996',
    'the census: 2²⁰ = 1,048,576 entries',
    '× 4 B = 4 MB — the two-level split',
    'TLB: 130 ns at 90% · 121 ns at 99%',
  ], 'the offset never changes')}
  ${gapArrow(820, 900, 236)}
  ${bridge(860, 206, 'the trap', 'inherited')}
  ${island(900, '#e2e8f0', '6.3 · the replacement census', [
    'the string: 2,5,3,1,4,2,5,1,3,4,',
    '1,2,3,5,4,2 — on three frames',
    'FIFO 12 · LRU 15 · clock 15',
    'LRU falls to 12 on four frames',
    'Belady: FIFO 9 vs 10 — not a stack',
    'copy-on-write: 1-GB fork, one page',
  ], 'the walk ends in a restart')}
  ${gapArrow(1152, 1232, 236)}
  ${bridge(1192, 206, 'the frames', 'contested')}
  ${island(1232, '#e2e8f0', '6.4 · thrashing', [
    'the working-set census: Δ = 10,',
    'the demand peaks at 5 pages',
    'the deadly feedback: utilization',
    'falls, more admitted, fewer frames',
    'each, faults rise, the disk queue',
    'grows, the CPU idles — the loop',
    'the admission sum vs the frames · PFF',
  ], 'govern the sum, or the loop bites')}
  <line x1="1358" y1="380" x2="1358" y2="396" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="1358,404 1353.5,394 1362.5,394" fill="#d97706"/>
  <rect x="1232" y="404" width="252" height="84" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="1358" y="426" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700" ${halo}>ch. 7 · File Systems and I/O</text>
  <text x="1358" y="446" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>the backing store comes due:</text>
  <text x="1358" y="462" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>swap space · written-back pages ·</text>
  <text x="1358" y="478" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>the file side of every page</text>
  <text x="16" y="478" fill="#334155" font-size="11" font-style="italic">read left to right: the disease, the walk, the census, the loop — one unit, four flagships</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 6.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson64: Lesson = {
  id: 'os-thrashing-working-sets',
  number: '6.4',
  title: 'Thrashing and Working Sets',
  concepts: ['the frame-allocation ladder: equal, proportional, working-set demand', 'thrashing defined: more time paging than executing', 'the deadly feedback: low CPU usage admits more processes, which makes it worse', 'the working-set window: the delta-10 walk, the peak of 5 pages', 'the admission arithmetic: the union of working sets is the demand', 'the PFF alternative: the two-threshold control loop'],
  objectives: ['recite the allocation ladder and price each rung', 'trace the thrashing feedback loop link by link', 'compute a working set over a reference trace with a given window', 'apply the union-as-demand rule and decide the suspension', 'explain the PFF control loop and when it beats the static window', 'size a frame budget for a given process census'],
  prerequisites: ['os-virtual-memory-replacement-census', 'os-paging-translation-walked'],
  sources: ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks64a, ...blocks64b, ...blocks64c],
}

