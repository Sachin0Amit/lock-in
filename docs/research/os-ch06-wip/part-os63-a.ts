import type { Block } from '../../../src/data/library/types'

// Seat 6.3 — part a: SVG builders used in this file + the FIRST third of the lesson.
// House palette (vivid warm only): structure strokes #16a34a, primary ink #166534,
// mid text #65a30d, captions/teals #0d9488 / #0f766e, connectors/ticks #d97706,
// accents #ea580c, warning #dc2626, panels #fef3c7 / #ffedd5, separators #fcd34d,
// faint grids #5eead4; white only inside filled shapes.

function os63FaultWalkSvg(): string {
  const steps: { n: number; t: string; d: string }[] = [
    { n: 1, t: 'INVALID REFERENCE', d: 'the CPU presents a virtual address whose PTE says invalid — no translation is possible' },
    { n: 2, t: 'THE TRAP', d: 'the MMU raises a page fault; registers and the restart point are saved for the retry' },
    { n: 3, t: 'THE KERNEL CHECK', d: 'the OS finds the page legitimate but resident nowhere — the backing store has it' },
    { n: 4, t: 'THE FRAME FIND', d: 'a free frame comes off the free-frame list — or a victim is chosen for eviction' },
    { n: 5, t: 'THE DISK READ', d: 'the page is read from the backing store into the frame — the millisecond step' },
    { n: 6, t: 'THE PTE UPDATE', d: 'the entry is rewritten: valid set, frame number filled in' },
    { n: 7, t: 'THE RESTART', d: 'the instruction that faulted runs a second time — this run succeeds' },
  ]
  const centers = steps.map((_, i) => ({ x: 16 + i * 9 + 22, y: 54 + i * 47 + 20 }))
  let s =
    '<svg viewBox="0 0 780 412" role="img" aria-label="Seven-step page-fault walk: the CPU presents an address whose PTE is invalid; the MMU traps to the kernel; the OS checks and finds the page legitimate but resident nowhere; a free frame is found or a victim chosen; the disk read fills the frame; the PTE is updated valid with the frame number; the instruction restarts and its second run succeeds.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="390" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#166534">THE SEVEN-STEP PAGE-FAULT WALK</text>'
  s +=
    '<text x="390" y="42" text-anchor="middle" font-size="11.5" fill="#0f766e">from the invalid reference to the restart — the instruction that faulted runs a second time and succeeds</text>'
  const rail = centers.map((c) => `${c.x},${c.y}`).join(' ')
  s += `<polyline points="${rail}" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>`
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i]
    const y = 54 + i * 47
    const px = 16 + i * 9
    const pw = 748 - i * 9
    const last = i === 6
    s += `<rect x="${px}" y="${y}" width="${pw}" height="40" rx="8" fill="${
      last ? '#ffedd5' : i % 2 === 0 ? '#fef3c7' : '#ffedd5'
    }" stroke="${last ? '#ea580c' : '#16a34a'}" stroke-width="${last ? 1.8 : 1.5}"/>`
    s += `<circle cx="${px + 22}" cy="${y + 20}" r="11.5" fill="#ea580c"/>`
    s += `<text x="${px + 22}" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${st.n}</text>`
    s += `<text x="${px + 42}" y="${y + 24}" font-size="12.5" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.t}</text>`
    s += `<text x="${px + 230}" y="${y + 24}" font-size="11.5" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.d}</text>`
  }
  s +=
    '<text x="390" y="398" text-anchor="middle" font-size="11.5" font-style="italic" fill="#0f766e">the fault costs roughly a disk access — milliseconds against the nanoseconds of an ordinary memory reference</text>'
  s += '</g></svg>'
  return s
}

export const blocks63a: Block[] = [
  { kind: 'heading', text: 'Virtual Memory: The Resident Set Now Shrinks' },
  {
    kind: 'para',
    text: 'Lesson 6.2 built the translation: the MMU splits a virtual address, consults a page table — or hits the TLB first — and re-glues the offset onto a frame number. One assumption hid beneath all of that machinery: every page of the address space was already sitting in a frame, so the translation always had somewhere to go. Virtual memory is the daring sentence this lesson writes on top of it — the **resident set**, the subset of a process’s pages actually held in frames at a given moment, does not have to be the whole address space. The page table simply marks the absent pages, and the hardware agrees to complain the moment one of them is touched.',
  },
  {
    kind: 'para',
    text: 'The complaint is the whole design. Recall from 6.2’s protection census that every page-table entry carries a valid bit; under virtual memory that bit does double duty. Valid means both “this reference is legal” and “this page is in a frame right now.” Invalid means either “illegal address” or — the new case this lesson lives in — “legal page, but it lives on the backing store”: the secondary storage that holds the pages not currently resident, usually a swap-space region on a disk or NVM device. Chapter 7’s file systems own that storage; here we need only the contract, which has two clauses. Any page can be fetched from the store into a frame, and any modified page can be written back to it.',
  },
  {
    kind: 'para',
    text: 'Why would anyone believe a program can run with pieces of itself missing? Because real programs are rarely whole at any instant. Error-handling code may wait its entire life for an error that never arrives; arrays are declared grand and used small; options and features are compiled in and touched once a year. And even a program that eventually touches everything does not touch everything at once — its references cluster into neighborhoods, a habit called **locality of reference**, which 6.4 will measure as the working set. Virtual memory bets the machine on that clustering, and the bet pays three ways: programs escape the size of physical memory, more processes fit in the same RAM (raising CPU utilization with no new hardware), and a program loads only the pieces it actually uses.',
  },
  {
    kind: 'para',
    text: 'Notice what the bet permits: the sum of the resident sets no longer has to equal the sum of the address spaces — it only has to fit in the frames. A machine with modest DRAM can run programs whose footprints, added together, far exceed it, because at any instant each process truly needs only its resident set, and the backing store holds the remainder. This is the separation of logical memory from physical memory: a program is compiled for its address space, not for the DRAM. And 6.1’s worries about where to place a segment quietly dissolve once pages can live anywhere — or nowhere until demanded.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The conspiracy of silence',
    text: 'A virtual-memory system is a maintained illusion. The hardware half knows only two moves — translate, or trap. The software half, the page-fault handler, quietly fetches whatever is missing and lets the instruction run again, and the process itself is never told; from inside, every address it touches behaves as if it had always been resident. Transparency is not a courtesy here, it is the design contract — if programs had to know which pages were resident, every program would become a memory manager, and the whole edifice would collapse.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'virtual memory',
        def: 'the separation of logical memory (the address space each program sees) from physical memory (the frames the machine owns), so a process can run with only part of its pages resident.',
      },
      {
        term: 'resident set',
        def: 'the pages of a process actually held in frames at a given moment; under virtual memory a subset of the address space, not all of it.',
      },
      {
        term: 'backing store',
        def: 'the secondary storage (a swap-space region on disk or NVM) holding the pages not currently resident — the other half of every page’s life, managed by ch.7’s file systems.',
      },
      {
        term: 'locality of reference',
        def: 'the observed clustering of a program’s references into small neighborhoods over time — the habit that makes demand paging affordable, measured in 6.4 as the working set.',
      },
    ],
  },
  { kind: 'heading', text: 'Demand Paging: The Fault That Is Not an Error' },
  {
    kind: 'para',
    text: '**Demand paging** is the lazy implementation of the bet: bring a page into a frame only when some reference demands it, and never before. The name is literal — pages arrive on demand, first use first, and a page never referenced is never loaded at all. To the eye a demand-paged system looks exactly like 6.2’s plain paging with one convention changed: at any moment some PTEs say invalid, and touching one raises a **page fault** — a trap into the kernel, not an error report. The kernel’s entire job is to make each trap a self-erasing event.',
  },
  {
    kind: 'para',
    text: 'The mechanism deserves its own staircase — a seven-step walk in our own narration, and the single most examinable sequence in this seat. Every step is forced by the one before it, and the last step is the reason none of the others matter unless it works. Read it once for the flow and once for the costs: only one of these steps is expensive, and that step is the one the rest of the chapter tries to avoid.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The invalid reference. The CPU presents a virtual address; the MMU walks the translation and finds the PTE’s valid bit clear — the translation cannot complete.',
      'The trap. The MMU raises a page fault, saving the registers and the restart point of exactly the instruction that faulted.',
      'The kernel check. The OS consults its tables (kept with the process control block) and finds the page legitimate but resident nowhere — the backing store knows where it lives.',
      'The frame find. A free frame is taken from the free-frame list — or, when none is free, a victim page is chosen for eviction, the subject of this lesson’s census.',
      'The disk read. The page is read from the backing store into that frame — the step that costs milliseconds where everything else costs microseconds.',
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
    title: 'Illustration 1. Walk one never-resident reference through the seven steps.',
    steps: [
      'Take a single instruction — a load from a word on page 3 of a freshly exec’d process — issued when page 3 has never been touched.',
      'So, the MMU splits the virtual address, reads page 3’s PTE, and finds the valid bit clear: the translation cannot complete.',
      'Now, the hardware gives up quietly — it raises a page-fault trap, saving the registers and the restart point of exactly this instruction.',
      'Check the kernel’s side: the backing-store map says page 3 is legitimate, part of the executable, but resident nowhere.',
      'So, the handler takes a frame from the free-frame list and asks the disk to read page 3 into it.',
      'When the read completes, the PTE is rewritten — valid set, frame number filled in.',
      'Hence the restart: the same load runs a second time, the translation now resolves, and the process never learns the page was missing.',
    ],
    answer:
      'One fault costs roughly a disk access — milliseconds — where an ordinary reference costs nanoseconds; the illusion holds only because faults are rare.',
  },
  {
    kind: 'para',
    text: 'Step 7 hides the deepest engineering constraint in the whole scheme: any instruction must be restartable after a fault at any point of its execution. For most instructions this is nearly free — the trap saved the program counter and the registers, so the instruction simply re-executes from the top; a fault on the instruction fetch refetches it, and a fault on an operand refetches, decodes, and fetches again. The hard case is a single instruction that modifies several locations — picture a character-block move that straddles a page boundary and faults halfway through, with half the destination already overwritten. Architectures answer in one of two ways: touch both ends of both blocks before moving anything, so any fault happens before the first modification, or keep the overwritten values in temporary registers so the instruction can be unwound and repeated. Either way the same rule survives: the second run must be indistinguishable from a first run that never faulted.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A fault is a serviced event, not a failure',
    text: 'On a legitimate page, a fault is normal, expected, and budgeted — the system noticing that a lazy promise has come due. Termination is reserved for genuinely illegal addresses, the case where the kernel check fails. An infinite fault loop means the handler updated the wrong entry — a bug, not a policy. Examiners probe exactly this seam: the walk ends in a restart, not in a signal, not in a retry queue, and not in a termination.',
  },
  {
    kind: 'para',
    text: 'Pushed to its limit the scheme is called **pure demand paging**: the process starts with zero pages resident, so the very first instruction fetch traps, then the next, then the next — until the working neighborhood has assembled itself in frames. Locality is what keeps this from being absurd: once the hot pages arrive, the fault rate collapses, and the opening storm is repaid by every later reference that finds its page already there. While the disk works, the faulting process is blocked exactly as a wait blocks it — chapter 4’s monitors and chapter 3’s scheduler simply see a process that cannot run right now, and the CPU is lent elsewhere until the read completes. That lending is not charity; it is why the millisecond cost does not idle the whole machine.',
  },
  {
    kind: 'para',
    text: 'The arrangement leans on a supply of frames. The OS keeps a **free-frame list** — a pool of unassigned frames ready to satisfy faults and to absorb growth of stack or heap segments — and frames leaving the pool are zero-filled on demand before handover, so a previous process’s contents never leak into yours. As faults consume the pool it shrinks, and when it falls below a threshold it must be repopulated; repopulating it means evicting pages that somebody still owns. Choosing whom to evict is the replacement question — the census of this lesson’s second half.',
  },
  {
    kind: 'para',
    text: 'First, the bill — because everything downstream depends on faults being rare. Let $p$ be the fraction of references that fault, and let the **effective access time** (EAT) be the average cost of one reference. An unpaged reference pays only the memory access; a faulted reference pays the full service: the trap, the disk transfer, and the restart. The average is the probability-weighted sum of the two:',
  },
  {
    kind: 'equation',
    latex: 'EAT = (1 - p)\\,t_{\\mathrm{mem}} + p\\,t_{\\mathrm{fault}}',
    note: 'The pinned composition: the unpaged fraction pays the memory access; the faulted fraction pays the entire service — trap, transfer, restart.',
  },
  {
    kind: 'para',
    text: 'Now make the numbers honest. Take 6.2’s pinned memory access of 100 ns — the same figure that anchored the TLB walk — and grant the fault service the kindest possible reading of “a disk access”: one flat millisecond, 1,000,000 ns, with no queue and no seek lottery. One fault service is then ten thousand ordinary accesses, so even a microscopic $p$ drags the average toward the cliff. At one fault per thousand references the EAT is already about 1,100 ns — an eleven-fold slowdown bought by a rate that sounds negligible. The curve is not a slope, it is a cliff: the average stays flat only while $p$ stays microscopic, and every mechanism in the rest of this chapter exists to keep it there.',
  },
  {
    kind: 'derivation',
    title: 'How small must the fault rate be?',
    statement:
      'Grant the fault service a single flat millisecond — the kindest reading of “milliseconds” — and let the memory access keep 6.2’s pinned 100 ns. How small must the fault rate be for the paging overhead to stay under 10%?',
    steps: [
      {
        label: 'Write the average',
        formula: 'EAT = (1 - p) \\times 100 + p \\times 1{,}000{,}000 \\text{ ns}',
        explanation: 'The pinned composition: an unpaged reference costs 100 ns; a faulted one pays the whole granted service.',
      },
      {
        label: 'Collect the terms',
        formula: 'EAT = 100 + 999{,}900\\,p \\text{ ns}',
        explanation: 'Expand and group: the coefficient of $p$ is the excess of the service over one memory access — 1,000,000 minus 100.',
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
      'To keep the slowdown under 10%, the fault rate must stay below roughly $p = 10^{-5}$ — fewer than one fault per $100{,}000$ references. A single granted millisecond outweighs ten thousand ordinary accesses.',
  },
  {
    kind: 'formula',
    name: 'Effective access time (demand paging)',
    latex: 'EAT = (1 - p)\\,t_{\\mathrm{mem}} + p\\,t_{\\mathrm{fault}}',
    note: 'Read it as a budget: the fault rate must be small enough that the faulted fraction’s millisecond-scale service cannot dominate the average.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on this seat',
    text: 'The seven-step walk (above all the restart and its reason), the EAT composition and its arithmetic, the census counts on our string — FIFO 12, LRU 15, clock 15 on three frames, LRU 12 on four — and the Belady witness, FIFO 9 on three frames but 10 on four, are repeat marks with numerical answers. Reproduce the walks and the numbers reproduce themselves; that is the entire preparation strategy for this material.',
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
        def: 'the trap raised when a reference meets an invalid PTE — for a legitimate page, the trigger of the seven-step service walk; for an illegal address, a termination.',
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
