import type { Block, Lesson } from '../../src/data/library/types'
export const blocks63a: Block[] = [
  { kind: 'heading', text: 'Virtual Memory: Not Every Page Sits in a Frame' },
  {
    kind: 'para',
    text: 'Let us play a small game first. You have a big bookshelf at home. Your desk is tiny — only a few books fit on it. Do you need every book on the desk at once? No. The rest live on the shelf, and you fetch one when you need it. Lesson 6.2 built the translation: the MMU splits a virtual address, consults a page table — or hits the TLB first — and re-glues the offset onto a frame number. One assumption hid beneath all of that machinery. Every page of the address space was already sitting in a frame, so the translation always had somewhere to go. Virtual memory is the daring sentence this lesson writes on top of it. The **resident set** — the subset of a process’s pages actually held in frames at a given moment — does not have to be the whole address space. The page table simply marks the absent pages. The hardware agrees to complain the moment one of them is touched.',
  },
  {
    kind: 'para',
    text: 'That complaint is the whole design. Remember 6.2’s protection census? Every page-table entry carries a valid bit. Under virtual memory, that bit does double duty. Valid means two things at once: “this reference is legal” and “this page is in a frame right now.” Invalid can mean “illegal address.” Or it can mean — the new case this lesson lives in — “legal page, but it lives on the **backing store**.” The backing store is the secondary storage that holds the pages not currently resident: usually a swap-space region on a disk or NVM device. Think of it as the big shelf behind the desk. Chapter 7’s file systems own that storage. Here we need only the contract, and it has two clauses. Any page can be fetched from the store into a frame. And any modified page can be written back to it.',
  },
  {
    kind: 'para',
    text: 'Why would anyone believe a program can run with pieces of itself missing? Because real programs are rarely whole at any instant. Think of a toy chest on a rainy day — you only take out the toys you are playing with right now. Error-handling code may wait its entire life for an error that never arrives. Arrays are declared grand and used small. Options and features are compiled in and touched once a year. And even a program that eventually touches everything does not touch everything at once. Its references cluster into neighborhoods, a habit called **locality of reference**, which 6.4 will measure as the working set. Virtual memory bets the machine on that clustering, and the bet pays three ways. Programs escape the size of physical memory. More processes fit in the same RAM, raising CPU utilization with no new hardware. And a program loads only the pieces it actually uses.',
  },
  {
    kind: 'para',
    text: 'Notice what the bet permits. The sum of the resident sets no longer has to equal the sum of the address spaces — it only has to fit in the frames. So a machine with modest DRAM can run programs whose footprints, added together, far exceed it. At any instant, each process truly needs only its resident set, and the backing store holds the remainder. This is the separation of logical memory from physical memory: a program is compiled for its address space, not for the DRAM. And 6.1’s worries about where to place a segment quietly dissolve, once pages can live anywhere — or nowhere until demanded.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The conspiracy of silence',
    text: 'A virtual-memory system is a maintained illusion. In five-year-old words: the computer plays pretend, and from your seat the pretend is always true. The hardware half knows only two moves — translate, or trap. The software half, the page-fault handler, quietly fetches whatever is missing and lets the instruction run again. The process itself is never told. From inside, every address it touches behaves as if it had always been resident. Transparency is not a courtesy here — it is the design contract. If programs had to know which pages were resident, every program would become a memory manager, and the whole edifice would collapse.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'virtual memory',
        def: 'the trick that keeps logical memory — the address space each program sees — separate from physical memory — the frames the machine actually owns — so a process can run with only part of its pages resident.',
      },
      {
        term: 'resident set',
        def: 'the pages of a process actually held in frames right now; under virtual memory it is a subset of the address space, never the whole thing.',
      },
      {
        term: 'backing store',
        def: 'the secondary storage (a swap-space region on disk or NVM) holding the pages not currently resident — the big shelf behind the desk, the other half of every page’s life, managed by ch.7’s file systems.',
      },
      {
        term: 'locality of reference',
        def: 'the observed clustering of a program’s references into small neighborhoods over time — a habit, like playing with one toy set at a time — that makes demand paging affordable, measured in 6.4 as the working set.',
      },
    ],
  },
  { kind: 'heading', text: 'Demand Paging: The Fault That Is Not a Mistake' },
  {
    kind: 'para',
    text: '**Demand paging** is the lazy implementation of the bet. Like a tidy child, the computer brings out one toy at a time. Bring a page into a frame only when some reference demands it — and never before. The name is literal. Pages arrive on demand, first use first. A page never referenced is never loaded at all. To the eye, a demand-paged system looks exactly like 6.2’s plain paging with one convention changed: at any moment some PTEs say invalid. Touching one raises a **page fault** — a trap into the kernel, not an error report. The kernel’s entire job is to make each trap a self-erasing event.',
  },
  {
    kind: 'para',
    text: 'The mechanism deserves its own staircase: a seven-step walk in our own narration, and the single most examinable sequence in this seat. Every step is forced by the one before it. The last step is the reason none of the others matter unless it works. Read it once for the flow, and once for the costs. Only one of these steps is expensive — and that step is the one the rest of the chapter tries to avoid.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The invalid reference. The CPU presents a virtual address. The MMU walks the translation and finds the PTE’s valid bit clear — the translation cannot complete.',
      'The trap. The MMU raises a page fault. It saves the registers and the restart point of exactly the instruction that faulted.',
      'The kernel check. The OS consults its tables (kept with the process control block) and finds the page legitimate but resident nowhere — the backing store knows where it lives.',
      'The frame find. A free frame is taken from the free-frame list — or, when none is free, a victim page is chosen for eviction. That choice is the subject of this lesson’s census.',
      'The disk read. The page is read from the backing store into that frame. This step costs milliseconds where everything else costs microseconds.',
      'The PTE update. The entry is rewritten: valid set, frame number filled in.',
      'The restart. The instruction that faulted runs a second time — and this time the translation succeeds. The process never learns the page was missing.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'The seven-step page-fault walk drawn as a staircase from the invalid reference to the restart: the trap, the kernel check, the frame find, the disk read, and the PTE update all exist so that the faulting instruction can run a second time — and succeed because the translation now resolves.',
    svg: os63FaultWalkSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk one never-resident reference through all seven steps.',
    steps: [
      'Take a single instruction: a load from a word on page 3 of a freshly exec’d process. Page 3 has never been touched.',
      'So, the MMU splits the virtual address, reads page 3’s PTE, and finds the valid bit clear — the translation cannot complete.',
      'Now, the hardware gives up quietly. It raises a page-fault trap, saving the registers and the restart point of exactly this instruction.',
      'Check the kernel’s side: the backing-store map says page 3 is legitimate, part of the executable, but resident nowhere.',
      'So, the handler takes a frame from the free-frame list and asks the disk to read page 3 into it.',
      'When the read completes, the PTE is rewritten — valid set, frame number filled in.',
      'Hence the restart: the same load runs a second time, the translation now resolves, and the process never learns the page was missing.',
    ],
    answer:
      'One fault costs roughly a disk access — milliseconds — where an ordinary reference costs nanoseconds. The illusion holds only because faults are rare.',
  },
  {
    kind: 'para',
    text: 'Step 7 hides the deepest engineering constraint in the whole scheme. Any instruction must be restartable after a fault, at any point of its execution. For most instructions this is nearly free: the trap saved the program counter and the registers, so the instruction simply re-executes from the top. A fault on the instruction fetch refetches it. A fault on an operand refetches, decodes, and fetches again. The hard case is a single instruction that modifies several locations. Picture a character-block move that straddles a page boundary and faults halfway through, with half the destination already overwritten. Architectures answer in one of two ways. Touch both ends of both blocks before moving anything, so any fault happens before the first modification. Or keep the overwritten values in temporary registers, so the instruction can be unwound and repeated. Either way the same rule survives: the second run must be indistinguishable from a first run that never faulted.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A fault is a serviced event, not a failure',
    text: 'On a legitimate page, a fault is normal, expected, and budgeted — the system noticing that a lazy promise has come due. In five-year-old words: the toy is not broken. You are just telling the grown-up, “I need the next piece — please fetch it.” Termination is reserved for genuinely illegal addresses, the case where the kernel check fails. An infinite fault loop means the handler updated the wrong entry — a bug, not a policy. Examiners probe exactly this seam: the walk ends in a restart. Not in a signal, not in a retry queue, and not in a termination.',
  },
  {
    kind: 'para',
    text: 'Pushed to its limit, the scheme is called **pure demand paging**. The process starts with zero pages resident. So the very first instruction fetch traps, then the next, then the next — until the working neighborhood has assembled itself in frames. Locality is what keeps this from being absurd. Once the hot pages arrive, the fault rate collapses, and the opening storm is repaid by every later reference that finds its page already there. While the disk works, the faulting process is blocked exactly as a wait blocks it. Chapter 4’s monitors and chapter 3’s scheduler simply see a process that cannot run right now, and the CPU is lent elsewhere until the read completes. That lending is not charity. It is why the millisecond cost does not idle the whole machine.',
  },
  {
    kind: 'para',
    text: 'The arrangement leans on a supply of frames. The OS keeps a **free-frame list** — a pool of unassigned frames, ready to satisfy faults and to absorb growth of stack or heap segments. Frames leaving the pool are zero-filled on demand before handover, so a previous process’s contents never leak into yours. As faults consume the pool, it shrinks. When it falls below a threshold, it must be repopulated. And repopulating it means evicting pages that somebody still owns. Choosing whom to evict is the replacement question — the census of this lesson’s second half.',
  },
  {
    kind: 'para',
    text: 'First, the bill — because everything downstream depends on faults being rare. Let $p$ be the fraction of references that fault. Let the **effective access time** (EAT) be the average cost of one reference. An unpaged reference pays only the memory access. A faulted reference pays the full service: the trap, the disk transfer, and the restart. The average is the probability-weighted sum of the two:',
  },
  {
    kind: 'equation',
    latex: 'EAT = (1 - p)\\,t_{\\mathrm{mem}} + p\\,t_{\\mathrm{fault}}',
    note: 'The pinned composition: the unpaged fraction pays the memory access. The faulted fraction pays the entire service — trap, transfer, restart.',
  },
  {
    kind: 'para',
    text: 'Now make the numbers honest. Take 6.2’s pinned memory access of 100 ns — the same figure that anchored the TLB walk. Grant the fault service the kindest possible reading of “a disk access”: one flat millisecond, 1,000,000 ns, with no queue and no seek lottery. One fault service is then ten thousand ordinary accesses. So even a microscopic $p$ drags the average toward the cliff. At one fault per thousand references, the EAT is already about 1,100 ns — an eleven-fold slowdown bought by a rate that sounds negligible. The curve is not a slope; it is a cliff. The average stays flat only while $p$ stays microscopic. Every mechanism in the rest of this chapter exists to keep it there.',
  },
  {
    kind: 'derivation',
    title: 'How small must the fault rate be?',
    statement:
      'Give the fault service a single flat millisecond — the kindest reading of “milliseconds” — and let the memory access keep 6.2’s pinned 100 ns. How small must the fault rate be, for the paging overhead to stay under 10%?',
    steps: [
      {
        label: 'Write the average',
        formula: 'EAT = (1 - p) \\times 100 + p \\times 1{,}000{,}000 \\text{ ns}',
        explanation: 'The pinned composition: an unpaged reference costs 100 ns. A faulted one pays the whole granted service.',
      },
      {
        label: 'Collect the terms',
        formula: 'EAT = 100 + 999{,}900\\,p \\text{ ns}',
        explanation: 'Expand and group. The coefficient of $p$ is the excess of the service over one memory access — 1,000,000 minus 100.',
      },
      {
        label: 'Impose the budget',
        formula: '100 + 999{,}900\\,p \\le 110',
        explanation: 'A 10% slowdown means the average may rise at most 10 ns above the unpaged 100 ns.',
      },
      {
        label: 'Solve for the rate',
        formula: 'p \\le \\frac{10}{999{,}900} \\approx 10^{-5}',
        explanation: 'About one fault per hundred thousand references — the budget the whole virtual-memory machinery exists to defend.',
      },
    ],
    result:
      'To keep the slowdown under 10%, the fault rate must stay below roughly $p = 10^{-5}$ — fewer than one fault per $100{,}000$ references. One single granted millisecond outweighs ten thousand ordinary accesses.',
  },
  {
    kind: 'formula',
    name: 'Effective access time (demand paging)',
    latex: 'EAT = (1 - p)\\,t_{\\mathrm{mem}} + p\\,t_{\\mathrm{fault}}',
    note: 'Read it as a budget. The fault rate must stay small enough that the faulted fraction’s millisecond-scale service cannot dominate the average.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on this seat',
    text: 'The seven-step walk (above all the restart and its reason), the EAT composition and its arithmetic, the census counts on our string — FIFO 12, LRU 15, clock 15 on three frames, LRU 12 on four — and the Belady witness, FIFO 9 on three frames but 10 on four: all of these are repeat marks with numerical answers. Learn to reproduce the walks, and the numbers reproduce themselves. That is the entire preparation strategy for this material.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'demand paging',
        def: 'the scheme that loads a page into a frame only when a reference demands it — never in advance.',
      },
      {
        term: 'page fault',
        def: 'the trap raised when a reference meets an invalid PTE. For a legitimate page, it is the trigger of the seven-step service walk. For an illegal address, it is a termination.',
      },
      {
        term: 'pure demand paging',
        def: 'starting a process with zero pages resident and letting the first fetch fault — never bring a page in until it is required.',
      },
      {
        term: 'effective access time (EAT)',
        def: 'the probability-weighted average cost per memory reference: the unpaged fraction times the memory access plus the faulted fraction times the fault service.',
      },
      {
        term: 'free-frame list',
        def: 'the OS’s pool of unassigned frames, zero-filled on demand before handover to a faulting (or growing) process.',
      },
    ],
  },
]

// ==================== seat 63 — part-os63-b.ts ====================

// Seat 6.3 — part b: SVG builders used in this file (copy-on-write panel, census table)
// + the MIDDLE third of the lesson. House palette (vivid warm only): #2563eb, #1e293b,
// #64748b, #059669, #334155, #d97706, #7c3aed, #dc2626, panels #e2e8f0 / #e2e8f0,
// separators #94a3b8, faint grids #94a3b8; white only inside filled shapes.

function os63Arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  dash = false,
): string {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 7 * Math.cos(ang)
  const hy = y2 - 7 * Math.sin(ang)
  const p2x = hx - 4.2 * Math.sin(ang)
  const p2y = hy + 4.2 * Math.cos(ang)
  const p3x = hx + 4.2 * Math.sin(ang)
  const p3y = hy - 4.2 * Math.cos(ang)
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="1.6"` +
    (dash ? ' stroke-dasharray="5 4"' : '') +
    `/><polygon points="${x2},${y2} ${p2x},${p2y} ${p3x},${p3y}" fill="${color}"/>`
  )
}

function os63CopyOnWriteSvg(): string {
  let s =
    '<svg viewBox="0 0 780 436" role="img" aria-label="Copy-on-write diagram: before the first write, the child’s page table maps the same read-only frames as the parent and nothing is copied at fork; after the child writes one page, that page is copied to a new writable frame while every other page stays shared.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="390" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">COPY-ON-WRITE — SHARE AT fork(), COPY ON THE FIRST WRITE</text>'
  s +=
    '<text x="190" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">BEFORE: the child shares the parent’s read-only pages</text>'
  s +=
    '<text x="588" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">AFTER: the first write traps — one page is copied</text>'
  s +=
    '<text x="674" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">the child writes p5: protection trap</text>'
  s += '<line x1="385" y1="44" x2="385" y2="404" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>'

  const table = (
    x: number,
    who: string,
    e1: string,
    e2: string,
    hotSecond: boolean,
  ): string => {
    let t = `<rect x="${x}" y="70" width="140" height="76" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    t += `<text x="${x + 8}" y="88" font-size="11.5" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${who}</text>`
    t += `<text x="${x + 8}" y="108" font-size="11" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${e1}</text>`
    t += `<text x="${x + 8}" y="126" font-size="11" fill="${hotSecond ? '#7c3aed' : '#334155'}" font-weight="${hotSecond ? 700 : 400}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${e2}</text>`
    return t
  }
  s += table(36, 'PARENT · table', 'p2 → f5 · R/O', 'p5 → f9 · R/O', false)
  s += table(204, 'CHILD · table', 'p2 → f5 · R/O', 'p5 → f9 · R/O', false)
  s += table(436, 'PARENT · table', 'p2 → f5 · R/O', 'p5 → f9 · R/O', false)
  s += table(604, 'CHILD · table', 'p2 → f5 · R/O', 'p5 → f21 · R/W', true)

  const frame = (
    x: number,
    y: number,
    w: number,
    title: string,
    sub: string,
    hot: boolean,
  ): string => {
    let t = `<rect x="${x}" y="${y}" width="${w}" height="64" rx="8" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.5}"/>`
    t += `<text x="${x + 8}" y="${y + 22}" font-size="11.5" font-weight="700" fill="${hot ? '#7c3aed' : '#1e293b'}"} paint-order="stroke" stroke="#ffffff" stroke-width="3">${title}</text>`
    t += `<text x="${x + 8}" y="${y + 42}" font-size="10.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${sub}</text>`
    return t
  }
  s += frame(36, 240, 140, 'frame f5', 'shared · read-only', false)
  s += frame(204, 240, 140, 'frame f9', 'shared · read-only', false)
  s += frame(436, 240, 110, 'frame f5', 'still shared · R/O', false)
  s += frame(566, 240, 110, 'frame f9', 'still shared · R/O', false)
  s += frame(604, 336, 140, 'frame f21 — the copy', 'R/W · one page copied', true)

  // left: both tables point at both frames — sharing
  s += os63Arrow(76, 146, 76, 234, '#2563eb')
  s += os63Arrow(224, 146, 140, 234, '#d97706')
  s += os63Arrow(156, 146, 268, 234, '#2563eb')
  s += os63Arrow(284, 146, 284, 234, '#d97706')
  s +=
    '<text x="190" y="330" text-anchor="middle" font-size="11" fill="#334155">fork builds the tables — no frame is copied</text>'

  // right: the written page alone is duplicated
  s += os63Arrow(476, 146, 476, 234, '#2563eb')
  s += os63Arrow(614, 146, 520, 234, '#d97706')
  s += os63Arrow(556, 146, 610, 234, '#2563eb')
  s += os63Arrow(700, 146, 700, 330, '#d97706')
  s += os63Arrow(612, 304, 636, 332, '#d97706', true)
  s +=
    '<text x="598" y="324" text-anchor="end" font-size="10.5" font-weight="700" fill="#d97706">the one written page is copied</text>'

  s += '<line x1="16" y1="392" x2="40" y2="392" stroke="#2563eb" stroke-width="1.8"/>'
  s +=
    '<text x="46" y="396" font-size="10.5" fill="#334155">the parent’s mapping</text>'
  s += '<line x1="16" y1="408" x2="40" y2="408" stroke="#d97706" stroke-width="1.8"/>'
  s +=
    '<text x="46" y="412" font-size="10.5" fill="#334155">the child’s mapping</text>'
  s +=
    '<text x="390" y="424" text-anchor="middle" font-size="11.5" font-style="italic" fill="#334155">a fork of a 1-GB address space that writes one page copies one page — not a gigabyte</text>'
  s += '</g></svg>'
  return s
}

function os63CensusTableSvg(): string {
  const refs = [2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2]
  const cw = 27
  const x0 = 62
  const walks: {
    name: string
    count: number
    good: boolean
    frames: number[][]
    faults: number[]
    news: number[]
  }[] = [
    {
      name: 'FIFO — first-in, first-out (evict the oldest arrival)',
      count: 12,
      good: true,
      frames: [
        [2, 2, 2, 1, 1, 1, 5, 5, 5, 4, 4, 4, 4, 4, 4, 4],
        [0, 5, 5, 5, 4, 4, 4, 1, 1, 1, 1, 2, 2, 2, 2, 2],
        [0, 0, 3, 3, 3, 2, 2, 2, 3, 3, 3, 3, 3, 5, 5, 5],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 0],
      news: [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, -1, 1, -1, 2, -1, -1],
    },
    {
      name: 'LRU — least recently used (evict the stalest use)',
      count: 15,
      good: false,
      frames: [
        [2, 2, 2, 1, 1, 1, 5, 5, 5, 4, 4, 4, 3, 3, 3, 2],
        [0, 5, 5, 5, 4, 4, 4, 1, 1, 1, 1, 1, 1, 5, 5, 5],
        [0, 0, 3, 3, 3, 2, 2, 2, 3, 3, 3, 2, 2, 2, 4, 4],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
      news: [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, -1, 2, 0, 1, 2, 0],
    },
    {
      name: 'clock — second-chance sweep (rows are queue positions)',
      count: 15,
      good: false,
      frames: [
        [2, 2, 2, 1, 1, 1, 5, 5, 5, 4, 4, 4, 4, 5, 5, 5],
        [0, 5, 5, 5, 4, 4, 4, 1, 1, 1, 1, 1, 3, 3, 3, 2],
        [0, 0, 3, 3, 3, 2, 2, 2, 3, 3, 3, 2, 2, 2, 4, 4],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
      news: [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, -1, 2, 1, 0, 2, 1],
    },
  ]
  let s =
    '<svg viewBox="0 0 620 510" role="img" aria-label="Replacement census on reference string 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 with three frames: complete frame-row walks for FIFO with 12 faults, LRU with 15 faults, and clock with 15 faults, newly loaded pages highlighted and fault marks dotted under each column.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="310" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE REPLACEMENT CENSUS — OUR STRING, THREE FRAMES</text>'
  s +=
    '<text x="310" y="38" text-anchor="middle" font-size="11" fill="#334155">reference string 2 · 5 · 3 · 1 · 4 · 2 · 5 · 1 · 3 · 4 · 1 · 2 · 3 · 5 · 4 · 2</text>'
  let top = 46
  for (const w of walks) {
    s += `<text x="8" y="${top + 18}" font-size="12.5" font-weight="700" fill="#1e293b">${w.name}</text>`
    s += `<rect x="498" y="${top + 4}" width="112" height="20" rx="6" fill="${w.good ? '#e2e8f0' : '#e2e8f0'}" stroke="${w.good ? '#2563eb' : '#dc2626'}" stroke-width="1.5"/>`
    s += `<text x="554" y="${top + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${w.good ? '#1e293b' : '#dc2626'}">${w.count} faults</text>`
    const refY = top + 28
    for (let j = 0; j < 16; j++) {
      const cx = x0 + j * cw
      s += `<rect x="${cx}" y="${refY}" width="${cw}" height="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
      s += `<text x="${cx + 13.5}" y="${refY + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${refs[j]}</text>`
    }
    s += `<text x="56" y="${refY + 15}" text-anchor="end" font-size="10.5" fill="#334155">reference</text>`
    for (let r = 0; r < 3; r++) {
      const fy = top + 50 + r * 22
      s += `<text x="56" y="${fy + 15}" text-anchor="end" font-size="10.5" fill="#334155">frame ${r + 1}</text>`
      for (let j = 0; j < 16; j++) {
        const cx = x0 + j * cw
        const v = w.frames[r][j]
        const isNew = w.news[j] === r
        s += `<rect x="${cx}" y="${fy}" width="${cw}" height="22" fill="${isNew ? '#e2e8f0' : 'none'}" stroke="#94a3b8" stroke-width="1"/>`
        if (v > 0) {
          if (isNew) {
            s += `<text x="${cx + 13.5}" y="${fy + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">${v}</text>`
          } else {
            s += `<text x="${cx + 13.5}" y="${fy + 15}" text-anchor="middle" font-size="11" fill="#1e293b">${v}</text>`
          }
        }
      }
    }
    const fcy = top + 128
    for (let j = 0; j < 16; j++) {
      if (w.faults[j] === 1) {
        s += `<circle cx="${x0 + j * cw + 13.5}" cy="${fcy}" r="3.5" fill="#dc2626"/>`
      }
    }
    s += `<text x="56" y="${fcy + 3.5}" text-anchor="end" font-size="10.5" fill="#334155">faults</text>`
    top += 142
  }
  s +=
    '<text x="310" y="484" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the census: FIFO 12 · LRU 15 · clock 15 faults — and LRU on 4 frames falls to 12</text>'
  s +=
    '<text x="310" y="500" text-anchor="middle" font-size="10.5" font-style="italic" fill="#059669">orange cells are newly loaded pages · dots mark faults · empty cells are unfilled frames</text>'
  s += '</g></svg>'
  return s
}

export const blocks63b: Block[] = [
  { kind: 'heading', text: 'Copy-on-Write: fork() Pays Only for What Changes' },
  {
    kind: 'para',
    text: 'Imagine a friend lends you a giant sticker book. You want to add exactly one sticker. Would you photocopy the whole book first? Of course not. Chapter 2 introduced the process-creation pair: fork() duplicates a running process, and exec() immediately throws the duplicate’s image away and loads a new program. Watch that sequence from the memory system’s chair and a scandal appears. The naive fork copies the parent’s entire address space, page by page, into fresh frames. Most of that copying is performed for a customer who never shows up. The child execs, the copied pages are discarded, and the machine has spent an entire address space’s worth of copying to buy a few instructions of duplicated life. Virtual memory supplies the repair, and the repair is pure table-craft.',
  },
  {
    kind: 'para',
    text: '**Copy-on-write** (COW) is the repair’s name. At fork time the kernel does not copy. It maps the child’s page table onto the parent’s frames, entering every shared page in both tables with both entries marked read-only. No frame is duplicated at all. The fork becomes an exercise in building one more page table — the machinery 6.2 already built, run twice. The pages carry a private agreement between hardware and kernel: read all you like, but the first write will talk to the manager.',
  },
  {
    kind: 'figure',
    caption:
      'Copy-on-write before and after the first write: at fork() the child’s page table maps the parent’s read-only frames and nothing is copied; when the child writes one page, that write traps and only the single written page is copied into a new writable frame — every other page stays shared.',
    svg: os63CopyOnWriteSvg(),
  },
  {
    kind: 'para',
    text: 'The manager is the page-fault handler wearing its other hat. The child’s first write to a shared page meets a read-only PTE and traps — this time as a **protection fault**, not a not-resident fault. The handler recognizes the copy-on-write marking. It takes one frame from the free-frame list, copies that single page into it, re-points the child’s PTE at the copy with the write permission restored, and restarts the write. The bill follows the damage — and only the damage. A fork of a 1-GB address space in which the child writes one page copies one page, not a gigabyte. The parent’s untouched gigabyte is never duplicated at all. And by symmetry the rule protects both sides, since a write by the parent is trapped and serviced exactly the same way.',
  },
  {
    kind: 'para',
    text: 'Two corollaries follow. First, chapter 2’s cheap-fork argument is now literal. The fork/exec pattern stops being wasteful, because the copy never happens for pages exec would discard anyway — cost tracks change, not size. Second, the same sharing machinery carries past fork. System libraries map read-only into many address spaces at once, so one physical copy of the standard C library serves every process that links it. And none of them can tell, because none of them is allowed to write it. BSD-flavored systems add vfork(), an even barer variant: the parent suspends while the child borrows the address space outright. It is safe only for the exec-immediately pattern — and living proof that the copy was always optional.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Virtual memory is what makes fork cheap',
    text: 'Without copy-on-write, fork’s cost is proportional to the address space. With it, the cost is proportional to what the child actually changes. The 1-GB address space that writes one page pays for one page. That inversion — pricing by use rather than by declaration — is the practical face of this entire chapter. It recurs wherever virtual memory meets the resource questions of chapter 5: dedicated devices are priced by possession, but a page frame is priced by touch.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'copy-on-write (COW)',
        def: 'the fork strategy that maps the child onto the parent’s pages marked read-only and copies a page only when some process first writes it — one written page, one copy.',
      },
      {
        term: 'protection fault',
        def: 'the trap raised by a write to a read-only page — under COW, the signal that triggers exactly one copy.',
      },
      {
        term: 'shared pages',
        def: 'frames entered read-only in two or more page tables at once — the state of every page between fork and the first write.',
      },
    ],
  },
  { kind: 'heading', text: 'The Replacement Census: Three Policies, One String' },
  {
    kind: 'para',
    text: 'Sooner or later the free-frame list runs dry — and on purpose. The system over-commits memory deliberately. It admits more processes than the frames could hold fully resident, because it knows most of most programs is idle. That was the opening bet. Then the day arrives. A fault is served, the handler reaches for the free-frame list — and the list is empty. Every frame belongs to somebody. Terminating the faulting process breaks the transparency promise: a program dying for a page the OS promised to lazy-load is a broken promise. Swapping out an entire process is heavy machinery for a one-page need. The proportionate answer is **page replacement**: choose a victim, evict it, and hand its frame to the faulting page.',
  },
  {
    kind: 'para',
    text: 'The seven-step walk grows one branch at step 4. When no free frame exists, “find a free frame” becomes “choose a **victim**” — and the choice drags a cost with it. If the victim is dirty, its contents must be written back to the backing store before the frame is reused: its modify bit, from 6.2’s protection census, records that the page has been written since it was last read in. If the victim is clean, the write-back is skipped entirely. An unmodified page is already faithfully represented on the store — and code pages are the classic case, since they are read in and never written. The dirty bit is thus a halver of I/O. Practical policies grow a second obligation alongside “pick well”: prefer clean victims when quality is otherwise equal.',
  },
  {
    kind: 'algorithm',
    title: 'Page replacement — the fault walk, extended',
    lines: [
      { code: 'trap; save registers and the restart point', note: 'steps 1–3 of the walk are unchanged: the fault is legitimate.' },
      { code: 'if free-frame list is nonempty: frame ← take a frame', note: 'the lucky path — no victim, no eviction.' },
      { code: 'else: victim ← REPLACEMENT_POLICY(resident pages)', note: 'the census’s question: FIFO, LRU, clock, or another policy picks.' },
      { code: 'if dirty(victim): write victim back to the backing store', note: 'clean victims skip this line — the store already holds their contents.' },
      { code: 'read the desired page from the backing store into the frame', note: 'the millisecond step.' },
      { code: 'update PTEs: victim ← invalid, desired ← valid with the frame', note: 'both tables change — one page leaves, one arrives.' },
      { code: 'restart the faulting instruction — its second run succeeds', note: 'the walk’s fixed ending.' },
    ],
    note: 'With no free frame, two page transfers — the write-back and the read-in — can ride on one fault. The dirty bit exists to cancel the first of them whenever it can.',
  },
  {
    kind: 'para',
    text: 'How do we grade a replacement policy? Run it against a **reference string** — the sequence of page numbers a process touches — and count the faults. Two honest reductions keep strings small. Keep only the page number, because the offset within the page is irrelevant to residency. And collapse immediate repeats, because a page just referenced cannot fault again on the very next reference to itself. Real traces produce a million addresses a second, so hand-auditable artificial strings carry the classroom. Ours has sixteen references over five distinct pages, run on three frames: **2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2**. The first three references fault no matter what, because the frames start empty. Everything after that is the policy’s own doing.',
  },
  {
    kind: 'figure',
    caption:
      'The replacement census on our string with three frames — the engine’s enumeration, quoted exactly: the three complete walks side by side, each frame row a small grid, newly loaded pages highlighted in their column and fault marks dotted below. FIFO faults 12, LRU faults 15, clock faults 15.',
    svg: os63CensusTableSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Compute the census by hand on our string.',
    steps: [
      'Take the string 2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2 and three frames; the first three references fault by necessity, because the frames start empty.',
      'So, every later fault is a choice: FIFO evicts the oldest arrival, LRU the least recently used, clock the first frame the hand finds with its reference bit clear.',
      'Now, walk FIFO: after the first ten references all fault, the queue settles, and the eleventh, thirteenth, fifteenth and sixteenth references — pages 1, 3, 4, 2 — hit; the count is 12.',
      'Walk LRU: the same first ten faults, a hit on the eleventh, then five straight faults to the end — the count is 15, the recency heuristic losing to the blind queue on this string.',
      'Walk clock: the hand clears second chances as it sweeps, and the count is 15 as well.',
      'Check the totals against the engine: FIFO 12, LRU 15, clock 15 — and give LRU a fourth frame and it falls to 12, the stack-algorithm guarantee.',
    ],
    answer: 'FIFO 12 · LRU 15 · clock 15 on three frames; LRU falls to 12 on four frames.',
  },
  {
    kind: 'para',
    text: '**FIFO** — first-in, first-out — keeps a queue of pages in arrival order and always evicts the head: the oldest page in memory, no matter how busy it is. Picture children in line for the swings: whoever got in line first leaves first. On our string the first ten references all fault, because the string keeps asking for pages the queue has just evicted. The hits arrive only at the eleventh (page 1, resident since reference 8), the thirteenth (page 3), the fifteenth (page 4), and the sixteenth (page 2) — twelve faults in all. FIFO’s charm is its price: a queue needs no clock, no counter, and no hardware help. Its flaw is its blindness. Arrival age says nothing about use. A page initialized once at startup and read every microsecond since counts as “oldest” forever, and the queue will evict the busiest page in memory with a clear conscience.',
  },
  {
    kind: 'para',
    text: '**LRU** — least recently used — replaces the page whose last use lies furthest in the past: the page nobody has touched for the longest time. It is OPT turned around. The optimal policy asks “who is needed furthest in the future?” LRU asks “who was needed least recently?” It bets that the past predicts the future — which is precisely what locality claims. On our string the bet loses: fifteen faults, three worse than FIFO’s twelve, with the eleventh reference the only hit. The recency heuristic walks into the string’s cycling pattern and pays for it. The census honesty is instructive: a smarter heuristic is not a guaranteed winner on every string, and this string happens to reward the blind queue. The deeper problem is the bill. True LRU must update a timestamp or a stack on every single memory reference. Doing that in software would slow every reference by an order of magnitude. So real machines hand the job to approximations.',
  },
  {
    kind: 'para',
    text: 'The standard approximation starts from a hardware gift: the **reference bit** in each PTE, set by the hardware whenever the page is touched. Second-chance — better known as the **clock algorithm** — is FIFO with a conscience. The frames sit in a circular queue under a moving hand. When a victim is needed, the hand inspects the page it points at. Reference bit clear: evict it. Reference bit set: clear the bit — that is the second chance — advance the hand, and try again. A page that keeps earning references keeps its seat, while an unforgiven page is evicted on the hand’s next visit. On our string the sweep collects fifteen faults, matching LRU at a fraction of the bookkeeping. And in the degenerate case where every bit is set, the hand clears its way around the whole circle and lands where it started — pure FIFO again.',
  },
  {
    kind: 'para',
    text: 'The yardstick the whole census is measured against is **OPT**, the optimal policy: evict the page that will not be needed for the longest time in the future. OPT is the provable lower bound on faults for a given string and frame count — no policy can do better — and it never suffers the anomaly of the next section. It is also undeployable, because it requires the future reference string, and a running system does not have tomorrow’s newspaper. The same embarrassment keeps SJF a textbook ideal in chapter 3’s scheduling. OPT’s practical role is to grade the field. A new practical policy earns its keep by reporting how close it stays to OPT on real traces. The optimal count itself can be computed only after the fact — never while it matters.',
  },
  {
    kind: 'para',
    text: 'There are stranger families in the catalogue, kept here for completeness. Counting policies maintain a per-page reference count. LFU evicts the least frequently used page, and MFU the most frequently used. One argues that a small count means long idle. The other argues that a small count means freshly loaded and unproven. Both pay for the counting, and both approximate OPT poorly — a page hot in an early phase keeps its big count forever and squats in memory after its work is done. Neither is common in practice. The census’s real field is narrower: FIFO for its price, LRU’s approximation for its locality sense, and everything graded by OPT.',
  },
  {
    kind: 'para',
    text: 'Production systems also blunt the costs around the policy. Page buffering keeps a small pool of free frames anyway. The desired page reads into a pool frame at once, the victim is written out afterward in the background, and the freed frame rejoins the pool — the faulting process does not wait for the victim’s write-back. A companion trick writes dirty pages out while the paging device would otherwise sit idle, so victims tend to be clean by the time they are chosen. Some systems go further and remember which page each free frame still holds. Then a page evicted by mistake is reclaimed from the pool with no I/O at all — an insurance policy against exactly the wrong-victim problem the census is about.',
  },
  {
    kind: 'para',
    text: 'One more census column matters more than the raw counts. Give LRU a fourth frame and run our string again: twelve faults, down from fifteen — and not because the string got kinder. LRU with $m$ frames always holds the $m$ most recently used pages. So LRU with $m + 1$ frames holds everything the $m$-frame run holds, plus one, and gaining a frame can only help. FIFO enjoys no such guarantee, as the next section demonstrates with a witness. The property — faults never increase when frames increase — belongs to policies called **stack algorithms**. It splits the census cleanly: LRU and OPT have it, FIFO does not.',
  },
  {
    kind: 'table',
    caption: 'The census on our string — engine-enumerated, three frames unless noted',
    head: ['Policy', '3 frames', '4 frames', 'Reading'],
    rows: [
      ['FIFO', '12 faults', 'no guarantee either way', 'the blind queue wins this string'],
      ['LRU', '15 faults', '12 faults', 'recency loses here, but is monotone in frames'],
      ['clock', '15 faults', 'no guarantee either way', 'matches LRU here at FIFO’s price'],
      ['OPT', 'yardstick', 'yardstick', 'provable lower bound; needs the future'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The census is a snapshot, not a ranking',
    text: 'FIFO beat LRU twelve to fifteen on this string. On the next string the ranking can flip, and for scans that revisit old pages before new ones, even MFU can beat LRU. What the census establishes is not “FIFO is better.” It is two durable facts: OPT is the bound everything is graded against, and stack algorithms are monotone in frames. Any exam answer that claims LRU always beats FIFO is claiming something no census supports — the counts are string-dependent, and only the structural properties generalize.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'reference string',
        def: 'the sequence of page numbers a process references, with offsets dropped and immediate repeats collapsed — the test data of replacement studies.',
      },
      {
        term: 'victim',
        def: 'the page a replacement policy chooses to evict when a fault arrives and no frame is free.',
      },
      {
        term: 'second-chance (clock) algorithm',
        def: 'FIFO plus the reference bit: the hand sweeps the circular queue, sparing pages whose bit is set (clearing it) and evicting the first page whose bit is clear.',
      },
      {
        term: 'stack algorithm',
        def: 'a policy whose m-frame page set is always a subset of its (m+1)-frame set — the inclusion property that guarantees more frames never mean more faults; LRU and OPT have it, FIFO does not.',
      },
    ],
  },
]

// ==================== seat 63 — part-os63-c.ts ====================

// Seat 6.3 — part c: SVG builders used in this file (the Belady pair, the EAT curve)
// + the LAST third of the lesson: Belady’s anomaly, the close, the quiz, the exercises.
// House palette (vivid warm only): #2563eb, #1e293b, #64748b, #059669, #334155,
// #d97706, #7c3aed, #dc2626, panels #e2e8f0 / #e2e8f0, separators #94a3b8,
// faint grids #94a3b8; white only inside filled shapes.

function os63BeladyPairSvg(): string {
  const refs = [2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7]
  const cw = 27
  const x0 = 58
  const blocks: {
    name: string
    count: string
    worse: boolean
    frames: number[][]
    faults: number[]
    news: number[]
  }[] = [
    {
      name: 'FIFO · 3 frames',
      count: '9 faults',
      worse: false,
      frames: [
        [2, 2, 2, 8, 8, 8, 7, 7, 7, 7, 7, 7],
        [0, 4, 4, 4, 2, 2, 2, 2, 2, 6, 6, 6],
        [0, 0, 6, 6, 6, 4, 4, 4, 4, 4, 8, 8],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0],
      news: [0, 1, 2, 0, 1, 2, 0, -1, -1, 1, 2, -1],
    },
    {
      name: 'FIFO · 4 frames',
      count: '10 faults — WORSE',
      worse: true,
      frames: [
        [2, 2, 2, 2, 2, 2, 7, 7, 7, 7, 8, 8],
        [0, 4, 4, 4, 4, 4, 4, 2, 2, 2, 2, 7],
        [0, 0, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4],
        [0, 0, 0, 8, 8, 8, 8, 8, 8, 6, 6, 6],
      ],
      faults: [1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1],
      news: [0, 1, 2, 3, -1, -1, 0, 1, 2, 3, 0, 1],
    },
  ]
  let s =
    '<svg viewBox="0 0 560 422" role="img" aria-label="Belady pair: FIFO on the reference string 2,4,6,8,2,4,7,2,4,6,8,7 — the 3-frame walk faults 9 times, the 4-frame walk faults 10 times, and the banded reference 8 is where the small run hits while the large run, having evicted page 2, faults.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="280" y="22" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">BELADY’S ANOMALY — FIFO ON OUR SPACED STRING</text>'
  s +=
    '<text x="280" y="40" text-anchor="middle" font-size="11" fill="#334155">the same string under the same policy — only the frame count changes</text>'
  const tops = [50, 228]
  for (let b = 0; b < 2; b++) {
    const w = blocks[b]
    const top = tops[b]
    const nrows = w.frames.length
    const refY = top + 28
    // divergence band at reference 8 (0-based column 7)
    const fcy = top + 50 + nrows * 22 + 12
    s += `<rect x="${x0 + 7 * cw - 0.5}" y="${refY - 1}" width="${cw + 1}" height="${fcy - refY + 7}" fill="#94a3b8" opacity="0.35"/>`
    s += `<text x="8" y="${top + 18}" font-size="12.5" font-weight="700" fill="#1e293b">${w.name}</text>`
    const bw = w.worse ? 162 : 110
    s += `<rect x="390" y="${top + 4}" width="${bw}" height="20" rx="6" fill="${w.worse ? '#e2e8f0' : '#e2e8f0'}" stroke="${w.worse ? '#dc2626' : '#2563eb'}" stroke-width="1.5"/>`
    s += `<text x="${390 + bw / 2}" y="${top + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${w.worse ? '#dc2626' : '#1e293b'}">${w.count}</text>`
    for (let j = 0; j < 12; j++) {
      const cx = x0 + j * cw
      s += `<rect x="${cx}" y="${refY}" width="${cw}" height="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
      s += `<text x="${cx + 13.5}" y="${refY + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${refs[j]}</text>`
    }
    s += `<text x="52" y="${refY + 15}" text-anchor="end" font-size="10.5" fill="#334155">reference</text>`
    for (let r = 0; r < nrows; r++) {
      const fy = top + 50 + r * 22
      s += `<text x="52" y="${fy + 15}" text-anchor="end" font-size="10.5" fill="#334155">frame ${r + 1}</text>`
      for (let j = 0; j < 12; j++) {
        const cx = x0 + j * cw
        const v = w.frames[r][j]
        const isNew = w.news[j] === r
        s += `<rect x="${cx}" y="${fy}" width="${cw}" height="22" fill="${isNew ? '#e2e8f0' : 'none'}" stroke="#94a3b8" stroke-width="1"/>`
        if (v > 0) {
          if (isNew) {
            s += `<text x="${cx + 13.5}" y="${fy + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">${v}</text>`
          } else {
            s += `<text x="${cx + 13.5}" y="${fy + 15}" text-anchor="middle" font-size="11" fill="#1e293b">${v}</text>`
          }
        }
      }
    }
    for (let j = 0; j < 12; j++) {
      if (w.faults[j] === 1) {
        s += `<circle cx="${x0 + j * cw + 13.5}" cy="${fcy}" r="3.5" fill="#dc2626"/>`
      }
    }
    s += `<text x="52" y="${fcy + 3.5}" text-anchor="end" font-size="10.5" fill="#334155">faults</text>`
  }
  s +=
    '<text x="280" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">at reference 8 — the second 2 — the 3-frame run hits</text>'
  s +=
    '<text x="280" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">but the 4-frame run evicted page 2 at reference 7 and must fault</text>'
  s +=
    '<text x="280" y="398" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">more frames made it worse: 10 faults against 9 — the anomaly belongs to FIFO</text>'
  s +=
    '<text x="280" y="414" text-anchor="middle" font-size="10.5" font-style="italic" fill="#059669">orange cells are newly loaded pages · dots are faults · the band marks reference 8</text>'
  s += '</g></svg>'
  return s
}

function os63EatCurveSvg(): string {
  // EAT(p) = (1 - p)·100 ns + p·1,000,000 ns; log x (10^-6 .. 10^-2), log y (100 .. 10,000 ns)
  const px = (lgP: number): number => 120 + (lgP + 6) * 90
  const py = (eat: number): number => 252 - (Math.log10(eat) - 2) * 86
  const pts: { p: number; eat: number; label: string }[] = [
    { p: 1e-6, eat: 101, label: '101' },
    { p: 1e-5, eat: 110, label: '110' },
    { p: 1e-4, eat: 200, label: '200' },
    { p: 1e-3, eat: 1100, label: '≈1,100' },
    { p: 1e-2, eat: 10100, label: '≈10,100' },
  ]
  let s =
    '<svg viewBox="0 0 640 336" role="img" aria-label="Effective access time against the page-fault rate on log-log axes, memory at 100 ns and fault service at one flat millisecond: the curve reads 101 ns at one fault per million references, 110 ns at one per 100,000, 200 ns at one per 10,000, about 1,100 ns at one per thousand, and about 10,100 ns at one per hundred.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="320" y="22" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">EFFECTIVE ACCESS TIME AGAINST THE FAULT RATE</text>'
  s +=
    '<text x="320" y="40" text-anchor="middle" font-size="11" fill="#334155">memory access 100 ns · fault service granted at one flat millisecond — log–log axes</text>'
  s += '<line x1="104" y1="60" x2="104" y2="252" stroke="#1e293b" stroke-width="1.5"/>'
  s += '<line x1="104" y1="252" x2="556" y2="252" stroke="#1e293b" stroke-width="1.5"/>'
  s += '<line x1="104" y1="166" x2="556" y2="166" stroke="#94a3b8" stroke-width="1"/>'
  s += '<line x1="104" y1="80" x2="556" y2="80" stroke="#94a3b8" stroke-width="1"/>'
  s += '<line x1="104" y1="248.4" x2="556" y2="248.4" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/>'
  s +=
    '<text x="556" y="243" text-anchor="end" font-size="10.5" font-weight="700" fill="#d97706">10% slowdown budget — 110 ns</text>'
  const yLabels = [
    { y: 252, t: '100 ns — unpaged' },
    { y: 166, t: '1,000 ns' },
    { y: 80, t: '10,000 ns' },
  ]
  for (const yl of yLabels) {
    s += `<text x="98" y="${yl.y + 3.5}" text-anchor="end" font-size="10.5" fill="#334155">${yl.t}</text>`
  }
  const xTicks = [
    { lg: -6, t: '10⁻⁶', sub: '1 per million' },
    { lg: -5, t: '10⁻⁵', sub: '1 per 100,000' },
    { lg: -4, t: '10⁻⁴', sub: '1 per 10,000' },
    { lg: -3, t: '10⁻³', sub: '1 per 1,000' },
    { lg: -2, t: '10⁻²', sub: '1 per 100' },
  ]
  for (const xt of xTicks) {
    const tx = px(xt.lg)
    s += `<line x1="${tx}" y1="252" x2="${tx}" y2="256" stroke="#1e293b" stroke-width="1.5"/>`
    s += `<text x="${tx}" y="270" text-anchor="middle" font-size="10.5" fill="#334155">${xt.t}</text>`
    s += `<text x="${tx}" y="284" text-anchor="middle" font-size="10" fill="#059669">${xt.sub}</text>`
  }
  s +=
    '<text x="330" y="302" text-anchor="middle" font-size="11.5" fill="#334155">page-fault rate p (log scale)</text>'
  s += '<text x="104" y="58" font-size="11" fill="#334155">EAT (ns, log scale)</text>'
  const curve = pts.map((pt) => `${px(Math.log10(pt.p))},${py(pt.eat)}`).join(' ')
  s += `<polyline points="${curve}" fill="none" stroke="#7c3aed" stroke-width="2" stroke-linejoin="round"/>`
  for (let i = 0; i < pts.length; i++) {
    const cx = px(Math.log10(pts[i].p))
    const cy = py(pts[i].eat)
    s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1"/>`
    const lx = i === 4 ? cx - 12 : cx + 8
    const ly = i === 4 ? cy - 8 : cy - 5
    s += `<text x="${lx}" y="${ly}" font-size="10.5" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">${pts[i].label}</text>`
  }
  s +=
    '<text x="320" y="326" text-anchor="middle" font-size="11" font-style="italic" fill="#334155">even a tiny p destroys the average — the faulted fraction pays the whole millisecond</text>'
  s += '</g></svg>'
  return s
}

export const blocks63c: Block[] = [
  { kind: 'heading', text: 'Belady’s Anomaly: When More Frames Hurt' },
  {
    kind: 'para',
    text: 'Intuition says the fault curve bends only one way: more frames, fewer faults, down to the floor of one fault per distinct page. Early replacement research tested that intuition by enumerating policies against growing frame counts. On some strings it failed — the fault count rose. The failure is **Belady’s anomaly**: for some algorithms and some strings, adding frames increases faults. It feels like musical chairs gone wrong: you add a chair, and somehow more players end up standing. Before you distrust the arithmetic, watch it happen on a witness small enough to audit by hand — our own string on spaced symbols, twelve references, five pages.',
  },
  {
    kind: 'para',
    text: 'The string: **2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7**, run under FIFO on three frames and then on four. Same string, same policy — only the frame count changes. The even spacing is deliberate. The first sweep of the queue is forced by the distinct opening pages, and the closing repeat pattern is what punishes the larger queue.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Audit the Belady string on three frames and on four.',
    steps: [
      'Take the spaced string 2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7 — five distinct pages, FIFO throughout.',
      'So, on three frames: the first seven references fault (2, 4, 6, 8, 2, 4, 7), the eighth and ninth hit (2 and 4 are resident), the tenth and eleventh fault (6, 8), and the twelfth hits (7); the count is 9.',
      'Now, on four frames: the first four fault (2, 4, 6, 8), the fifth and sixth hit (2, 4), and the seventh through twelfth references all fault; the count is 10.',
      'Check the divergence: at the eighth reference — the second 2 — the 3-frame run holds {2, 4, 7} and hits, while the 4-frame run evicted 2 at the seventh reference to make room for 7, and must fault to get it back.',
      'Hence the audit’s verdict: more frames made FIFO worse, 9 → 10, because the extra frame changed which page the queue evicted — and it evicted the one about to be needed.',
    ],
    answer: 'FIFO faults 9 on 3 frames but 10 on 4 — Belady’s anomaly, witnessed on our own string.',
  },
  {
    kind: 'para',
    text: 'Why did the extra frame hurt? Audit the two walks at the seventh reference, the arrival of page 7. The three-frame run must evict, and it evicts page 8 — pages 2 and 4 survive in its frames. The four-frame run must also evict, but its queue is longer and its oldest arrival is page 2, so it evicts 2 and keeps 6 and 8. And the very next reference is 2. The small run holds that page and hits. The big run evicted it, and so it faults. The extra frame did not add capacity where it mattered. It changed which page the queue sacrificed — and the queue sacrificed exactly the page about to be needed. Nothing in arrival-order bookkeeping prevents this: FIFO keeps no record of use.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Stack algorithms never suffer Belady’s anomaly',
    text: 'A replacement policy is a stack algorithm when the set of pages it holds with $m$ frames is always a subset of the set it holds with $m + 1$ frames — the inclusion property, required at every instant of the walk. In five-year-old words: a bigger hand always keeps every toy the smaller hand kept — and maybe one more, never one fewer. LRU qualifies: the $m$ most recently used pages are always among the $m + 1$ most recently used. OPT qualifies the same way. For such policies, gaining a frame can only add pages, so a reference that hit before still hits, and the fault count is non-increasing in the frame count. FIFO keeps no record of use, has no inclusion property, and on our witness its extra frame evicts exactly the page the smaller configuration keeps.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The anomaly has one owner',
    text: 'Belady’s anomaly belongs to FIFO — to non-stack algorithms — and never to LRU or OPT. An option that says “LRU suffers Belady’s anomaly when …” is offering a falsehood. A question that asks which policy can show more faults with more frames wants FIFO. And the counts to quote are 9 on three frames against 10 on four — on a string where the anomaly actually occurs, not on an arbitrary one.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'How the anomaly got its name',
    text: 'The effect carries the name of the researcher whose enumerations exposed it. In early studies of replacement, investigators counted faults against frame counts and found that the comfortable assumption “more memory, fewer faults” was simply not always true. The discovery did quiet damage. It launched the search for a provably optimal policy, which found OPT, and it motivated the stack-algorithm theory that explains exactly who is immune and why. The general lesson outlives paging: in resource systems, test the monotonicity intuitions first — those are the ones that fail quietly.',
  },
  {
    kind: 'table',
    caption: 'FIFO on the Belady string — the engine’s audit',
    head: ['Configuration', 'Faults', 'Verdict'],
    rows: [
      ['3 frames', '9', 'the expected direction — faults are few'],
      ['4 frames', '10', 'MORE faults with MORE frames — the anomaly'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Belady’s anomaly',
        def: 'the rise in fault count when frames are added — possible for non-stack policies such as FIFO, impossible for stack algorithms; on our string, 9 faults on 3 frames become 10 on 4.',
      },
      {
        term: 'inclusion property',
        def: 'the defining condition of a stack algorithm: with m frames the held page set is contained in the set held with m + 1 frames, at every instant of the walk.',
      },
    ],
  },
  { kind: 'heading', text: 'The Frames Are the Scarce Resource' },
  {
    kind: 'para',
    text: 'The census prices the policies; it does not price the frames. Everything in this lesson assumed a fixed frame count and asked “whom do we evict next?” A real system must first answer “how many frames does each process get at all?” That is a different question with different arithmetic. Give a process fewer frames than its locality needs, and no replacement policy can save it. Every policy faults on the same starving working set, the EAT cliff from earlier arrives, and the system spends its time paging instead of computing. Lesson 6.4 names that collapse thrashing and measures its cure, the working set.',
  },
  {
    kind: 'para',
    text: 'Hold the seat’s ledger together and it reads like this. The seven-step walk turns absence into presence at the cost of a disk access. The EAT composition says that cost must stay rare, or it dominates everything. Copy-on-write prices forking by change rather than by size. The census grades the eviction policies on our string — FIFO 12, LRU 15, clock 15, with LRU falling to 12 once a fourth frame arrives. And the Belady witness warns that only the stack algorithms can promise the intuition “more memory, fewer faults.” The next lesson asks the question the census has been circling: with a fixed pile of frames and several processes, who gets how many — and what happens when the honest answer is “not enough to go around.”',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The page frame is the big preemptible resource',
    text: 'Chapter 5’s tables priced dedicated resources — printers, tape drives — that a process holds whole until release. The page frame is the opposite extreme: granular, evictable, and instantly stealable, with the eviction itself hidden behind an illusion the process cannot see. That combination is why memory management, not device allocation, is where operating systems do their subtlest arithmetic. A frame can be taken from a running process mid-instruction, provided the fault handler keeps its promises. Every policy in this census is a strategy for keeping those promises cheaply.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A process references a page whose PTE says invalid. The kernel check confirms the page is legitimate but resident nowhere. In what order do the remaining moves run?',
        options: [
          'Find a free frame, read the page from the backing store into it, update the PTE, then restart the faulting instruction',
          'Write the page back to the backing store, update the PTE, then restart the faulting instruction',
          'Terminate the process — a fault is a fatal memory error',
          'Update the PTE first, then read the page into the frame, then restart the instruction',
          'Flush the TLB, swap the whole process out, then reload its page table',
        ],
        answer: 0,
        explain:
          'Steps 4–7 of the pinned walk run in exactly this order: the frame find, the disk read, the PTE update, then the restart — whose second run succeeds because the translation now resolves. Option 1 reverses the traffic: the desired page is read IN from the store. Write-backs belong to the victim, and only when its dirty bit is set. Option 2 describes the illegal-address outcome; a legitimate-but-nonresident page is paged in, because paging must stay transparent. Option 3 is impossible bookkeeping — the PTE gets its frame number only after the read completes. Option 4 is the whole-process sledgehammer; the fault is handled one page at a time.',
      },
      {
        q: 'On our census string 2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2 the engine’s enumeration reads FIFO 12, LRU 15, clock 15 on three frames. What does LRU fault on the same string with four frames?',
        options: [
          '9 faults',
          '10 faults',
          '15 faults — the extra frame buys nothing',
          '12 faults',
          '18 faults',
        ],
        answer: 3,
        explain:
          'Pinned: LRU faults 12 on four frames — down from its 15 on three — because LRU is a stack algorithm, and its fault count can only fall (or hold) when frames are added. Option 0 and option 1 are the Belady-string FIFO counts — wrong string, wrong policy. Option 2 is the three-frame count; on this string, the fourth frame genuinely saves three faults. Option 4 would violate the inclusion property, which a stack algorithm cannot do — more frames never hurt LRU.',
      },
      {
        q: 'The string 2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7 runs under FIFO on three frames and then on four. What are the two fault counts, and what does the comparison show?',
        options: [
          '9 and 9 — the frame count does not matter',
          '10 and 9 — more frames help, as they always should',
          '9 and 10 — more frames made it worse: Belady’s anomaly',
          '10 and 10 — the extra frame is simply ignored',
          '12 and 10 — both counts rise with frames',
        ],
        answer: 2,
        explain:
          'Engine-verified: FIFO faults 9 on three frames and 10 on four. More frames made it worse — that is Belady’s anomaly, and it is possible because FIFO is not a stack algorithm. Option 0 denies the anomaly outright. Option 1 is the direction every intuition expects — and the direction stack algorithms like LRU and OPT guarantee — but FIFO offers no such promise. Options 3 and 4 are miscounted enumerations; the walk yields exactly 9 and 10, with the four-frame run losing at the eighth reference, the second 2.',
      },
      {
        q: 'fork() creates a child under copy-on-write. The parent’s address space is 1 GB, and the child immediately writes exactly one page. How much copying does the fork perform?',
        options: [
          'The full 1 GB — fork must duplicate the address space',
          'Every page the parent has ever written to — its dirty pages',
          'Half the address space — the writable half',
          'Every shared page, since both page tables point at the same frames',
          'Exactly the single written page',
        ],
        answer: 4,
        explain:
          'Pinned census: fork maps the child onto the parent’s read-only pages. The first write traps. Only then is the single written page copied — a 1-GB space that writes one page copies one page. Option 0 is naive fork without copy-on-write. Option 1 confuses the dirty bit’s job: it records pages modified since load to spare victims unnecessary write-backs, and it does not trigger copies. Option 2 has no mechanism behind it at all. Option 3 confuses sharing with copying: sharing is precisely what defers the copying.',
      },
      {
        q: 'Which statement about OPT (optimal page replacement) is honest?',
        options: [
          'OPT is deployed on real systems because it needs no hardware support',
          'OPT replaces the page used furthest in the future — the provable lower bound every practical policy is graded against, undeployable because the future reference string is unknown',
          'OPT replaces the least recently used page and is a good practical approximation',
          'OPT is a stack algorithm only when the frame count is a power of two',
          'OPT suffers Belady’s anomaly on every string with repeated pages',
        ],
        answer: 1,
        explain:
          'OPT replaces the page whose next use lies furthest in the future — the provable lower bound on faults for a fixed frame count, and therefore the yardstick every practical policy is graded against. It cannot be deployed, because a running system does not know its future reference string. That is the same reason chapter 3’s SJF remains a textbook ideal. Option 0 inverts its defining handicap. Option 2 describes LRU, OPT’s backward-looking cousin. Option 3 is invented — the stack property does not care about powers of two. Option 4 is the opposite of the truth: OPT is a stack algorithm and can never show Belady’s anomaly.',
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
            q: 'A load instruction references page 3 for the first time in a process running under demand paging. List the seven steps the system takes. Then explain why the instruction that faulted must run a second time.',
            solution: [
              'Take the reference: the MMU splits the virtual address, reads page 3’s PTE, and finds the valid bit clear — the translation cannot complete.',
              'So, the hardware raises a page-fault trap, saving the registers and the restart point of exactly this instruction.',
              'Now, the kernel checks its backing-store map: page 3 is legitimate — part of the executable — but resident nowhere.',
              'The handler takes a frame from the free-frame list, reads the page from the backing store into it, and updates the PTE: valid set, frame number filled in.',
              'Check why the restart is forced rather than optional: the trap aborted the instruction mid-flight, so no result was ever written — the only way forward is to run it again from the top.',
              'Hence the second run: the translation now resolves, and the same load completes, having paid one disk access — milliseconds — where an ordinary reference costs nanoseconds.',
            ],
            answer:
              'invalid reference → trap → kernel check → frame find → disk read → PTE update → restart; the second run succeeds because the PTE now resolves.',
          },
          {
            q: 'Grant the page-fault service one flat millisecond and take the memory access as 100 ns (6.2’s pinned walk). Compute the effective access time at $p = 1/1{,}000$, and find the largest fault rate that keeps the slowdown under 10%.',
            solution: [
              'Take the pinned composition: $EAT = (1 - p) \\times 100 + p \\times 1{,}000{,}000$ ns.',
              'So, at $p = 1/1{,}000$: $EAT = 0.999 \\times 100 + 0.001 \\times 1{,}000{,}000 = 99.9 + 1{,}000 = 1{,}099.9$ ns.',
              'Now, set that against the unpaged 100 ns — a slowdown of about eleven times, bought by one faulting reference in a thousand.',
              'Check the 10% budget: the average may rise at most 10 ns, so $100 + 999{,}900\\,p \\le 110$.',
              'So, $p \\le 10/999{,}900 \\approx 10^{-5}$ — fewer than one fault per hundred thousand references.',
              'Hence the honesty: one fault service outweighs ten thousand ordinary accesses, so the average survives only while $p$ stays microscopic.',
            ],
            answer:
              'EAT ≈ 1,100 ns at p = 1/1,000 (eleven times the unpaged cost); the 10% budget demands p below roughly one fault per 100,000 references.',
            figures: [
              {
                caption:
                  'Effective access time against the fault rate, log–log: the curve stays near 100 ns only while p is microscopic — 101 ns at one fault per million, 110 ns at one per 100,000, about 1,100 ns at one per thousand, about 10,100 ns at one per hundred.',
                svg: os63EatCurveSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk our census string 2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2 on three frames under FIFO. Count the faults and name the references that hit.',
            solution: [
              'Take three empty frames and a FIFO queue; the first three references (2, 5, 3) fault by necessity and fill the frames.',
              'So, reference 4 (page 1) faults and evicts page 2; reference 5 (page 4) evicts page 5; reference 6 (page 2) evicts page 3 — the queue always surrenders its oldest arrival.',
              'Now, references 7 through 10 (pages 5, 1, 3, 4) keep faulting, each evicting the next arrival in line.',
              'Check reference 11: page 1 is resident (it arrived at reference 8), so the eleventh reference is the first hit and the queue is untouched.',
              'So, reference 12 (page 2) faults — evicting page 1 — reference 13 (page 3) hits, reference 14 (page 5) faults — evicting page 3 — and references 15 (page 4) and 16 (page 2) hit.',
              'Hence the count: faults at references 1 through 10, 12, and 14 — twelve in all, matching the engine’s enumeration.',
            ],
            answer:
              '12 faults; the hits are references 11 (page 1), 13 (page 3), 15 (page 4), and 16 (page 2).',
          },
          {
            q: 'Run the same census string under LRU with four frames. Count the faults, and compare with LRU’s three-frame count of 15.',
            solution: [
              'Take four empty frames; references 1 through 4 (pages 2, 5, 3, 1) fault to fill them.',
              'So, reference 5 (page 4) evicts the least recently used page 2, and reference 6 (page 2) faults right back, evicting page 5.',
              'Now, reference 7 (page 5) evicts page 3 — but reference 8 (page 1) hits: the fourth frame still holds page 1, which the three-frame run had already lost.',
              'Check the rest: 9 (page 3) evicts page 4; 10 (page 4) evicts page 2; 11 (page 1) hits; 12 (page 2) evicts page 5; 13 (page 3) hits; 14 (page 5) evicts page 4; 15 (page 4) evicts page 1; 16 (page 2) hits.',
              'So, the faults are references 1–7, 9, 10, 12, 14, and 15 — twelve in all.',
              'Hence the comparison: 12 on four frames against 15 on three, three fewer — the monotone behavior of a stack algorithm, whose m-frame page set is always inside its (m+1)-frame set.',
            ],
            answer: '12 faults on 4 frames (against 15 on 3) — more frames never hurt LRU.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the Belady string 2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7 under FIFO on three frames and then on four frames. Give both fault counts and pinpoint the reference where the four-frame run loses.',
            solution: [
              'Take three frames first: 2, 4, 6 fault to fill; 8 evicts 2; 2 evicts 4; 4 evicts 6; 7 evicts 8 — seven straight faults.',
              'So, references 8 and 9 (pages 2 and 4) hit — both resident — and references 10 and 11 (pages 6, 8) fault, evicting 2 then 4; reference 12 (page 7) hits: nine faults in all.',
              'Now, four frames: 2, 4, 6, 8 fault to fill; references 5 and 6 (pages 2, 4) hit; reference 7 (page 7) evicts 2, the oldest arrival — and everything unravels.',
              'Check reference 8: page 2 was just evicted, so the run faults to get it back, and pages 4, 6, 8, then 7 fault in turn — six faults after the two hits: ten in all.',
              'So, the extra frame changed which page the queue sacrificed at reference 7 — page 2 instead of page 8 — and page 2 was exactly the next page needed.',
              'Hence the anomaly, witnessed: 9 faults on 3 frames, 10 on 4 — more memory made it worse, and the loss is pinned to reference 8.',
            ],
            answer:
              '9 faults on 3 frames; 10 on 4 — the four-frame run loses at reference 8, where page 2, evicted at reference 7, is needed again.',
            figures: [
              {
                caption:
                  'The Belady pair on our spaced string: FIFO’s complete walk on 3 frames (9 faults) and on 4 frames (10 faults), with the divergence band at reference 8 — the second 2 — where the small run hits and the large run faults.',
                svg: os63BeladyPairSvg(),
              },
            ],
          },
          {
            q: 'Define a stack algorithm, and prove in two sentences that LRU is one. Then use the inclusion property to explain why FIFO’s 9-to-10 loss on the Belady string had to be possible.',
            solution: [
              'Take the definition: a policy is a stack algorithm when the set of pages it holds with m frames is always a subset of the set it holds with m + 1 frames — the inclusion property, at every instant.',
              'So, LRU qualifies: with m frames it holds exactly the m most recently used pages, and the m most recently used are always among the m + 1 most recently used.',
              'Now, OPT qualifies the same way, so both policies can only gain from an extra frame — a reference that hit before still hits, and the fault count is non-increasing in frames.',
              'Check FIFO against the property on the Belady string: after the seventh reference, the 3-frame run holds {2, 4, 7} while the 4-frame run holds {4, 6, 8, 7} — page 2 sits in the smaller set but not the larger, so inclusion is broken.',
              'Hence the loss was possible: arrival order keeps no record of use, so nothing forces the smaller run’s pages inside the larger run’s — an extra frame can evict exactly the page the smaller run would have kept, and on our string it does.',
            ],
            answer:
              'LRU (and OPT) satisfy the inclusion property, so more frames never hurt; FIFO violates it after reference 7 of the Belady string — page 2 is held with 3 frames but not with 4 — which is why the 9-to-10 loss was possible.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 64 — part-os64-a.ts ====================

// Seat 6.4 — part a: SVG builder (the allocation ladder) + the FIRST third of the lesson.
// Pinned ground: pins-os6.txt §D (the frame-allocation census — equal: simple, ignores
// need; proportional: by size, still ignores locality; the working-set model: actual
// demand — the honest ladder). House palette (vivid warm only): structure strokes
// #2563eb, primary ink #1e293b, mid text #64748b, captions/teals #059669 / #334155,
// connectors/ticks #d97706, accents #7c3aed, warning #dc2626, panels #e2e8f0 / #e2e8f0,
// separators #94a3b8, faint grids #94a3b8; white only inside filled shapes.

function os64AllocationLadderSvg(): string {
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
  const rung = (
    x: number,
    y: number,
    n: string,
    title: string,
    b1: string,
    b2: string,
    knows: string,
    verdict: string,
    verdictFill: string,
  ): string =>
    `<rect x="${x}" y="${y}" width="216" height="124" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    `<circle cx="${x + 24}" cy="${y + 24}" r="12" fill="#7c3aed"/>` +
    `<text x="${x + 24}" y="${y + 28.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${n}</text>` +
    `<text x="${x + 44}" y="${y + 29}" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${title}</text>` +
    `<text x="${x + 14}" y="${y + 56}" font-size="11.5" fill="#334155" ${halo}>${b1}</text>` +
    `<text x="${x + 14}" y="${y + 74}" font-size="11.5" fill="#334155" ${halo}>${b2}</text>` +
    `<text x="${x + 14}" y="${y + 98}" font-size="11.5" font-weight="700" fill="#334155" ${halo}>${knows}</text>` +
    `<text x="${x + 14}" y="${y + 116}" font-size="11.5" font-weight="700" fill="${verdictFill}" ${halo}>${verdict}</text>`
  return `<svg viewBox="0 0 780 396" role="img" aria-label="The allocation ladder with three rungs: equal allocation gives every process the same share, m over n frames, and ignores need; proportional allocation divides by declared size and still ignores locality; the working-set model divides by measured demand WSS, the pages actually in use — the honest rung." ${font}>
<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE ALLOCATION LADDER — WHO GETS HOW MANY FRAMES?</text>
<text x="390" y="45" text-anchor="middle" font-size="11.5" fill="#334155">three ways to divide a fixed pile of m frames among n processes — each rung knows more than the one below</text>
${rung(28, 232, '1', 'EQUAL ALLOCATION', 'every process receives the same', 'count: m / n frames', 'KNOWS: the head-count (n)', 'IGNORES: need entirely', '#dc2626')}
${arrow(246, 257, 278, 257, '#d97706')}
${rung(282, 158, '2', 'PROPORTIONAL ALLOCATION', 'shares follow the declared', 'size sᵢ: aᵢ = m · sᵢ / Σ sᵢ', 'KNOWS: the declared size', 'IGNORES: locality', '#dc2626')}
${arrow(500, 183, 532, 183, '#d97706')}
${rung(536, 84, '3', 'THE WORKING-SET MODEL', 'shares follow the measured', 'demand: WSSᵢ — pages in use', 'KNOWS: the measured demand', 'IGNORES: nothing it can see', '#1e293b')}
<rect x="560" y="62" width="140" height="20" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="630" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">the honest rung</text>
<text x="390" y="384" text-anchor="middle" font-size="11" font-style="italic" fill="#334155">the ladder climbs from counting heads to weighing declarations to measuring use — only the top rung sees the process</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 6.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson63: Lesson = {
  id: 'os-virtual-memory-replacement-census',
  number: '6.3',
  title: 'Virtual Memory and the Replacement Census',
  concepts: ['demand paging: the resident set does not have to be the whole address space', 'the page-fault walk: trap, check, find, read, update, restart', 'the effective-access-time honesty: even a tiny fault rate destroys the average', 'copy-on-write: fork shares read-only, the first write copies one page', 'the replacement census: FIFO 12, LRU 15, clock 15 on our own string', 'the Belady anomaly: FIFO 9 faults on 3 frames but 10 on 4, never LRU', 'OPT the yardstick, not a policy'],
  objectives: ['narrate the seven-step fault walk including the restart', 'price the fault rate against the memory access honestly', 'explain why fork is cheap under copy-on-write', 'walk a reference string on 3 frames under each policy and count faults', 'exhibit the Belady anomaly and explain the stack-algorithm distinction', 'defend a replacement policy choice for a given workload'],
  prerequisites: ['os-paging-translation-walked', 'os-fork-exec-creation'],
  sources: ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks63a, ...blocks63b, ...blocks63c],
}

