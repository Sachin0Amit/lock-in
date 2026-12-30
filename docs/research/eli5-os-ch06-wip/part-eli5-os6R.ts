import type { Block, Lesson } from '../../src/data/library/types'
export const blocks6Ra: Block[] = [
  {
    kind: 'para',
    text: 'This lesson is a review. A review has one honest job: it makes sure the four lessons you just read come back to you as one thing. Think of four beads on one string. If the string slips, the beads scatter. Unit 6 priced memory. It is the biggest and most finely sliced prize an operating system manages. It priced it in four lessons that lean on each other. Lesson 6.1 diagnosed the disease of demanding contiguity and priced its only cure. Contiguity means one unbroken run of memory, like one long unbroken shelf. Lesson 6.2 built the translation machinery that removed the demand itself. Lesson 6.3 let the resident set shrink until absence became a serviced event, and billed fork by damage rather than by size. Lesson 6.4 governed the frame budget when several processes contested it, and named the feedback loop that punishes pretending the budget away. Now this lesson closes the ring. You will recite the census. You will walk the concept map. You will trace the three bloodlines. You will reckon the honest trades. You will climb the self-test ladder. You will lay out the drill week. And then you will stand at the door of chapter 7.',
  },
  {
    kind: 'para',
    text: 'First, a warning about how to read what follows. A review can tempt you to just recognize things. Recognizing is weak. Owning is strong. So here is a game to make you own them. Every number in this lesson is engine-verified. The same pin table that graded the four seats’ own witnesses grades the recitations here. And every number is quoted exactly. Say the relocation walk: 730 → 4,826 and 500 → 4,596. Say where the fit policies split on the 55-KB request: first → 180, best → 270, worst → 180. Say the witness: 190 KB free, yet a 100-KB request refused. Say the two translation witnesses: 5,243 → 2,171 and 9,828 → 4,996. Say the table census: 1,048,576 entries in 4 MB. Say the effective access times: 130 ns at 90% and 121 ns at 99%. Say the replacement counts: FIFO 12, LRU 15, clock 15, with LRU 12 on four frames. Say the Belady pair: 9 versus 10. Say the working-set peak: 5 on the Δ = 10 trace. Do not treat them as flashcards to recognize. Treat each one as a fact you can rebuild from nothing, like counting your own toys out of the box again. Count them aloud. Then you own them.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Say the four seats’ engine-verified flagships out loud — the witnesses, quoted exactly, rebuilt cold from nothing.',
      'Walk the concept map: one chain from chapter 2’s address-space promise to chapter 7’s file systems, and name every bridge as you go.',
      'Trace the three bloodlines — TRANSLATION, ILLUSION, CONTROL — across all four seats, and file every fact on its own line.',
      'Reckon the unit’s honest trades: the placement trade, the translation trade, the laziness trade, the degree trade — set each deal beside its bill.',
      'Climb the ten-question self-test ladder — L1 verbatim, L2 cold, L3 defended — and grade yourself with the honest keys, not with your feelings.',
      'Lay out the one-week drill — keepers re-derived, forgettables re-named — and then stand at the doorstep of chapter 7.',
    ],
  },
  { kind: 'heading', text: 'The Unit Census: Four Seats and Four Flagships' },
  {
    kind: 'para',
    text: 'Why do numbers come first? Because in this unit the ideas live inside their witnesses. A witness is a number that proves an idea, the way a photograph proves a birthday. Contiguity is not an abstraction — it is three holes totalling 190 KB refusing a 100-KB request while every policy shrugs. Translation is not a metaphor — it is 5,243 splitting into page 5 and offset 123 and reassembling as 2,171. Thrashing is not a mood. It is a working-set demand of 5 pages met by fewer frames than that. It is a feedback loop that reads its own symptom as a cure. Say the census and you hold the unit’s skeleton. Then the prose of four lessons has somewhere to hang.',
  },
  {
    kind: 'table',
    caption: 'The unit census — the four flagships, exactly as the engine verified them.',
    head: ['Seat', 'The flagship, exactly as the engine verified it'],
    rows: [
      [
        '6.1 · the contiguous disease',
        'Relocation with base 4,096 and limit 1,024: logical 730 → 4,826, logical 500 → 4,596, and logical 1,024 fails the strict guard and traps. The fit policies split apart on the 55-KB request — first → 180 (25 KB left), best → 270 (5 KB left), worst → 180 (25 KB left). The witness: 190 KB free, yet a 100-KB request refused. Compaction moves 30 + 10 = 40 KB to rebuild one 190-KB hole.',
      ],
      [
        '6.2 · the translation walked',
        '5,243 → page 5, offset 123 → frame 2 → 2,171; 9,828 → page 9, offset 900 → frame 4 → 4,996; and the offset never changes. The table census: 2²⁰ = 1,048,576 entries × 4 B = 4 MB, answered by the two-level split (1,024-entry outer page, 4-KB inner tables). The TLB arithmetic: a hit pays 120 ns, a miss 220 ns, so EAT is 130 ns at 90% and 121 ns at 99%, against 100 ns unpaged.',
      ],
      [
        '6.3 · the replacement census',
        'Our string 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 on three frames: FIFO 12, LRU 15, clock 15 — and LRU 12 on four frames, the stack-algorithm guarantee. The Belady pair 2,4,6,8,2,4,7,2,4,6,8,7 at 9-vs-10: FIFO faults 9 on three frames but 10 on four. Copy-on-write: the 1-GB fork that writes one page copies one page.',
      ],
      [
        '6.4 · thrashing',
        'The working-set census on the Δ = 10 trace: the demand peaks at 5 pages. The deadly feedback — utilization falls, more processes admitted, fewer frames each, more faults, longer disk queue, idler CPU, utilization falls further. The admission arithmetic: admit only while the sum of working sets fits the frame count. PFF: the fault-rate governor with its two thresholds.',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'Read the four flagships as one story, and the unit stops being a pile of parts. Here is the whole climb. A process wants one unbroken run of memory, and the demand itself is the disease (6.1). Cut both sides into same-size pieces and the disease dies by construction — but now every single access pays for a translation (6.2). Once pages are independent pieces, nothing forces all of them to be present. So absence itself becomes a trap-and-service event, and eviction becomes a policy with a census (6.3). And once several processes share one fixed pile of frames, the real question is a budget question — whose pages, and how many? Spend past the budget and the machine does not slow down gently. It thrashes (6.4). Four seats, one escalation.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Say seat 6.1 back — the walk, the three readings, the witness.',
    steps: [
      'Take the MMU’s first act. It is a base register at 4,096 and a limit register at 1,024 — one adder, one strict guard, and that is the whole machine.',
      'So land the two witnesses. Logical 730 passes the guard (730 < 1,024) and reaches 4,096 + 730 = 4,826. Logical 500 reaches 4,096 + 500 = 4,596. And logical 1,024 fails the strict test — 1,024 < 1,024 is false — so it traps as a fatal addressing error, never touching memory.',
      'Now the hole census. Free holes sit at offset 100 (50 KB), 180 (80 KB) and 270 (60 KB), with used blocks of 100, 30 and 10 KB packed between them.',
      'Check the 55-KB request against all three policies. First fit scans in offset order — 50 fails, so the hole at 180 is taken first, with 80 − 55 = 25 KB left. Best fit takes the smallest hole that fits — the 60 at 270 — and leaves a 5-KB sliver. Worst fit takes the largest, the 80 at 180, with 25 KB left.',
      'Hence the witness: 50 + 80 + 60 = 190 KB of free memory, yet a 100-KB request is refused by every policy, because the largest single hole is 80 KB. The memory is there. The contiguity is not.',
    ],
    answer:
      '730 → 4,826 and 500 → 4,596; the fits separate on 55 KB — first 180, best 270, worst 180; 190 KB free, 100 KB refused; compaction moves 30 + 10 = 40 KB to rebuild one 190-KB hole.',
  },
  {
    kind: 'para',
    text: 'The flagship carried a diagnosis, and the diagnosis deserves one plain restatement. The three fit policies never disagreed about the disease. They read the same hole list three ways. All three were beaten in the end by scattering. The empirical 50-percent rule — named, not derived — says first fit statistically loses about 0.5N blocks’ worth of memory to fragmentation. That can be as much as a third of memory, unusable. Compaction is the only repair at this level, and it is honest about its price. On our census map it must move 30 + 10 = 40 KB of used blocks to rebuild one 190-KB hole. Why is moving legal? Because the MMU relocates every address at run time. A moved process is simply a process with a new register value. The structural verdict that closed the seat is short. The cure that survives is not cleverer shuffling of contiguous blocks. It is the removal of the contiguity demand itself.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Say seat 6.2 back — the two witnesses and the two bills.',
    steps: [
      'Take witness one: 5,243 = 5 × 1,024 + 123. So the address splits into page 5 and offset 123. The table maps page 5 → frame 2, and the re-glue builds 2 × 1,024 + 123 = 2,171.',
      'So witness two: 9,828 = 9 × 1,024 + 900 — page 9, offset 900; frame 4; and 4 × 1,024 + 900 = 4,996. The offset never changes: split, look up, re-glue the same offset onto a different frame.',
      'Now the size bill. A 32-bit space on 4-KB pages holds 2²⁰ = 1,048,576 pages, and at 4 bytes an entry the flat table is 4 MB per process — too big to hold. The two-level split answers it: a 1,024-entry outer page (4 KB) pointing at 1,024-entry inner tables (4 KB each), most of them absent for a sparse process.',
      'Check the speed bill. With 20 ns to consult the TLB and 100 ns for a memory access, a hit pays 20 + 100 = 120 ns and a miss pays 20 + 100 + 100 = 220 ns. Weighted, EAT = 0.9 × 120 + 0.1 × 220 = 130 ns at a 90% hit ratio, and 121 ns at 99% — against the 100 ns an unpaged access would pay.',
      'Hence the seat’s register: two walks, one census, two bills — each of them a one-line computation an examiner can re-dress in fresh numbers.',
    ],
    answer:
      '5,243 → 2,171 and 9,828 → 4,996 through the same table; 1,048,576 entries at 4 B is 4 MB flat; two levels shrink it; the TLB buys 130 ns at 90% and 121 ns at 99%.',
  },
  {
    kind: 'para',
    text: 'The two bills are the seat’s honest ledger. The size bill is answered by hierarchy. Paging the page table keeps only the used branches of the map resident — exactly as the scheme keeps only the used pages of a process. The speed bill is answered by caching, and the arithmetic says the hit ratio is the whole game. At 90% the walk costs a 30 percent premium over raw memory. At 99% the premium shrinks to about a fifth. And locality is what makes those ratios real rather than hoped for. Seat 6.3 would soon measure it as the working set. The seat’s parting gift deserves its echo too. Translation is per-page and per-process. So two page tables may point at the same frame. One read-only copy of a shared library then serves every process that links it. One copy instead of many — can you see the saving? The private world and the physical one no longer need the same shape.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Say seat 6.3 back — the census, the warning, the billing.',
    steps: [
      'Take the string: 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 on three frames — sixteen references, five pages, one engine.',
      'So the census: FIFO faults 12, LRU 15, clock 15 — and give LRU a fourth frame and it falls to 12. That is the stack-algorithm guarantee: more frames can only help it.',
      'Now the warning pair. On the Belady string 2,4,6,8,2,4,7,2,4,6,8,7, FIFO faults 9 on three frames but 10 on four — more frames made it worse. That is possible because FIFO is not a stack algorithm; LRU and OPT are immune by construction.',
      'Check the mechanism beneath all of it. The seven-step fault walk — invalid reference, trap, kernel check, frame find, disk read, PTE update, restart — ends in a restart, never a signal. And copy-on-write bills the fork by damage, so the 1-GB address space whose child writes one page copies one page.',
      'Hence the seat’s verdict: the fault is a serviced event, the census grades the evictors, and Belady’s anomaly warns that only stack algorithms honor the intuition that more memory means fewer faults.',
    ],
    answer:
      'FIFO 12, LRU 15, clock 15 on three frames; LRU 12 on four; the Belady pair at 9 versus 10 for FIFO; the seven-step walk ends in a restart; copy-on-write copies exactly the damaged page.',
  },
  {
    kind: 'para',
    text: 'What made 6.3 more than a catalogue was the contract holding it together — the conspiracy of silence. The hardware half knows two moves: translate, or trap. The software half quietly fetches whatever is missing and lets the faulting instruction run a second time. And the process is never told. If programs had to know which pages were resident, every program would become a memory manager, and the edifice would collapse. The cost structure is equally honest. An ordinary reference costs nanoseconds. A fault costs a disk access — milliseconds. So the effective-access-time composition is the honesty check that keeps the bet payable. And copy-on-write carried the unit’s most quotable inversion: cost tracks change, not declaration. That is the practical face of a chapter that prices memory by touch, not by possession. Chapter 5’s dedicated devices sit at the opposite pole.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Say seat 6.4 back — the peak, the loop, the two cures.',
    steps: [
      'Take the measurement. With a working-set window of Δ = 10, count reference by reference the distinct pages seen in the last ten references — on our trace the count peaks at 5.',
      'So the admission arithmetic. A process thrashes when its resident set is smaller than its working set. So the system admits processes only while the sum of their working-set demands fits the frame count — and suspends the surplus, releasing their frames to the survivors.',
      'Now the deadly feedback, link by link. CPU utilization falls. The scheduler reads idle CPU as underload and admits more processes. Each process now holds fewer frames. Fault rates climb. The disk queue grows. The CPU idles more — and utilization falls further, feeding the very loop it was trying to cure.',
      'Check the two cures. Working-set admission breaks the loop at the door — the sum must fit before anyone enters. And PFF, the page-fault frequency scheme, breaks it at the grant: faulting above the upper threshold says give this process frames, and falling below the lower threshold says frames may be taken back.',
      'Hence the seat’s register: peak 5 on Δ = 10, the admission sum against the frame count, and the fault-rate governor — the unit closes not with a faster evictor but with an honest budget.',
    ],
    answer:
      'The working-set peak is 5 on the Δ = 10 trace; admission proceeds only while the sum of demands fits the frames; the deadly feedback punishes overcommitment; PFF governs by fault-rate thresholds.',
  },
  {
    kind: 'para',
    text: 'Seat 6.4 deserves its reputation as the unit’s strange loop, in the full sense. The system slows down. The evidence of slowing is low CPU utilization. And the scheduler responds to that evidence by adding load. The cure is the disease. That is a self-amplifying cycle. Notice the rhyme with chapter 5, because it is not an accident. The Banker refused unsafe grants by demanding declarations and auditing every request against them. Working-set admission refuses overcommitment by measuring demands and auditing the sum against the frames. Both chapters end the same way — with a budget enforced at the door, not a cleverer scramble inside. And notice what the cure is not: no replacement policy, however elegant, can conjure frames. LRU at 15 faults on our string was a census result. LRU on a machine that has overcommitted is just an orderly way to lose.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'the memory-management unit (MMU)',
        def: 'the hardware mapper between the addresses a CPU generates and the addresses memory sees — like a helper who quietly rewrites every address before it is used. Its simplest act is the base-and-limit pair: one adder, one guard, walked in 6.1 as 730 → 4,826 and 500 → 4,596.',
      },
      {
        term: 'external fragmentation',
        def: 'total free memory suffices for a request while no single hole does — like owning enough puzzle pieces for the whole picture, but none in the shape you need next. It is the disease of contiguous allocation, witnessed as 190 KB free refusing a 100-KB request under every fit policy.',
      },
      {
        term: 'paging',
        def: 'the fixed-size cut on both sides — frames in physical memory, pages in the address space — like cutting every drawing and every cubby of the shelf to one matching size, so any drawing fits any cubby. Any free frame fits any page; external fragmentation dies by construction, and every access pays the translation.',
      },
      {
        term: 'translation look-aside buffer (TLB)',
        def: 'the cache of page-to-frame pairs that answers the walk’s speed bill — a cheat sheet taped to your desk, so most answers need no trip to the big book. On our pinned timing a hit pays 120 ns and a miss 220 ns, so EAT is 130 ns at 90% and 121 ns at 99%.',
      },
      {
        term: 'demand paging',
        def: 'the lazy implementation of virtual memory — like a toy that leaves the cupboard only when you truly ask to play with it. A page enters a frame only when some reference demands it; the page fault is the mechanism, and the seven-step walk ends in a restart.',
      },
      {
        term: 'copy-on-write',
        def: 'fork maps the child onto the parent’s pages read-only and defers all copying until a first write traps — like twins sharing one coloring book, where only the page that really gets drawn on earns a fresh copy. A 1-GB address space whose child writes one page copies one page.',
      },
      {
        term: 'working set',
        def: 'the distinct pages a process references within the last Δ references — just the small pile of toys it is playing with right now. On our Δ = 10 trace the demand peaks at 5; the resident set must cover it or the process thrashes.',
      },
      {
        term: 'thrashing',
        def: 'paging that buys no progress — like children so busy swapping toys that nobody gets to play: overcommitment past the admission sum drives the deadly feedback, and the cure is the budget — admission arithmetic and PFF — not a faster evictor.',
      },
    ],
  },
  { kind: 'heading', text: 'The Concept Map: One Honest Chain' },
  {
    kind: 'para',
    text: 'A map before a ladder, because testing is pointless if the material is still four separate drawers. The unit is one chain with named bridges. The map below draws it end to end: the inheritance on the left, the four seats as islands, the handoff on the right. What the map adds that a table cannot is the direction of travel. Each bridge is a demand removed or a question inherited. So when memory of a seat blurs, you can recover it from its neighbours rather than rereading it.',
  },
  {
    kind: 'figure',
    caption:
      'The unit map: chapter 2’s address-space promise and chapter 5’s priced resources enter at 6.1; the demand-removed bridge carries 6.1 to 6.2, where the fixed-size cut ends contiguity; the trap-inherited bridge carries 6.2 to 6.3, where the valid bit becomes the fault trigger; the frames-contested bridge carries 6.3 to 6.4, where replacement becomes allocation; and the backing store comes due in chapter 7. Every island carries its flagship numbers exactly as the engine verified them.',
    svg: os6RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the bridges one by one, because each names a real dependency. The entry bridge — the promise priced — is chapter 2 handing every process a private, flat address space. It is also chapter 5 teaching the habit of pricing every grant. Memory is the biggest grant of all. The bridge from 6.1 to 6.2 — the demand removed — is the unit’s pivot. Cut both sides into same-size pieces, and no free frame can be the wrong size. The disease that killed contiguity dies by construction. The bridge from 6.2 to 6.3 — the trap inherited — is a single bit doing double duty. The valid bit that 6.2 used to mark legality becomes, under virtual memory, the fault trigger that lets absence be serviced. The bridge from 6.3 to 6.4 — the frames contested — is arithmetic, not mechanism. With several processes and a fixed pile of frames, the eviction question ("which page leaves this frame?") becomes an allocation question ("whose pages, and how many?"). And the exit bridge — the backing store comes due — is the contract chapter 7 inherits. Every page 6.3 fetched, and every page it wrote back, lived on storage that file systems and I/O own.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chain is the unit, not the four titles',
    text: 'If you can narrate the five bridges from memory, you own the unit’s causal spine: a promise made (ch. 2), a disease diagnosed (6.1), a demand removed (6.2), an absence serviced (6.3), a budget governed (6.4), a store inherited (ch. 7). In five-year-old words: the unit is one long story, not four separate titles. Tell the whole story and you truly own it. Memorizing the titles alone is not owning yet. The seats’ individual mechanisms — fit policies, TLB lanes, replacement traces, threshold diagrams — are local furniture along that spine. When an exam question arrives, place it on the chain first and its scope is already half-decided.',
  },
]

// ==================== seat 6R — part-os6R-b.ts ====================

// =====================================================================
// Seat 6.R — "Unit 6 Completion Review" — part B (middle third).
// Body Figure 2: THE THREE BLOODLINES (the TRANSLATION, ILLUSION and
// CONTROL lines across the four seats). Body Figure 3: THE TRADES
// QUADRANT (the four honest trades — deal panel beside bill panel).
// Every number is the unit's engine-verified census, quoted exactly.
// =====================================================================

function os6RBloodlinesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const colX = [124, 324, 524, 724]
  const colCx = colX.map((x) => x + 95)
  const heads = ['6.1 · contiguous', '6.2 · paging', '6.3 · virtual memory', '6.4 · thrashing']
  const chip = (
    col: number,
    y: number,
    fill: string,
    stroke: string,
    ink: string,
    lines: string[],
  ): string => {
    let s = `<rect x="${colX[col]}" y="${y}" width="190" height="112" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
    s += `<text x="${colCx[col]}" y="${y + 26}" text-anchor="middle" fill="${ink}" font-size="10.5" font-weight="700" ${halo}>${lines[0]}</text>`
    for (let i = 1; i < lines.length; i++) {
      s += `<text x="${colCx[col]}" y="${y + 46 + (i - 1) * 17}" text-anchor="middle" fill="${ink}" font-size="10" ${halo}>${lines[i]}</text>`
    }
    return s
  }
  const link = (col: number, y: number, stroke: string): string =>
    `<line x1="${colX[col] + 190}" y1="${y + 56}" x2="${colX[col + 1]}" y2="${y + 56}" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="3 3"/>`
  const rows = [
    { y: 88, label: 'TRANSLATION', sub: 'maps every access', ink: '#1e293b', stroke: '#2563eb', fill: '#e2e8f0' },
    { y: 208, label: 'ILLUSION', sub: 'keeps the promise', ink: '#334155', stroke: '#059669', fill: '#e2e8f0' },
    { y: 328, label: 'CONTROL', sub: 'budgets the frames', ink: '#1e293b', stroke: '#d97706', fill: '#e2e8f0' },
  ]
  let grid = ''
  rows.forEach((r) => {
    grid += `<text x="66" y="${r.y + 50}" text-anchor="middle" fill="${r.ink}" font-size="11" font-weight="700" ${halo}>${r.label}</text>`
    grid += `<text x="66" y="${r.y + 66}" text-anchor="middle" fill="#64748b" font-size="9.5" ${halo}>${r.sub}</text>`
    for (let c = 0; c < 3; c++) grid += link(c, r.y, r.stroke)
  })
  return `<svg viewBox="0 0 930 496" role="img" aria-label="The three bloodlines as a grid: four seat columns — 6.1 contiguous, 6.2 paging, 6.3 virtual memory, 6.4 thrashing — crossed by three rows. The TRANSLATION row runs the adder and the guard, the split-look-up-re-glue walks, the fault's interruption and restart, and policy's refusal to touch the walk. The ILLUSION row runs the failed unbroken run, the scattered private world, the resident set with copy-on-write, and the overcommit that breaks the promise. The CONTROL row runs the one hole list read three ways, the free-frame list, the eviction census FIFO 12 LRU 15 clock 15 with Belady 9 versus 10, and the working set with the admission sum and PFF." ${font}>
  <text x="465" y="26" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the three bloodlines — three lines across four seats</text>
  <text x="465" y="44" text-anchor="middle" fill="#64748b" font-size="11">TRANSLATION maps every access · ILLUSION keeps the private world · CONTROL budgets the frames</text>
  ${heads
    .map(
      (h, i) =>
        `<text x="${colCx[i]}" y="74" text-anchor="middle" fill="#334155" font-size="11" font-weight="700" ${halo}>${h}</text>`,
    )
    .join('')}
  ${grid}
  ${chip(0, 88, '#e2e8f0', '#2563eb', '#1e293b', ['the adder and the guard', 'base 4,096 · limit 1,024', '730 → 4,826 · 500 → 4,596'])}
  ${chip(1, 88, '#e2e8f0', '#2563eb', '#1e293b', ['split · look up · re-glue', '5,243 → 2,171 · 9,828 → 4,996', 'two levels · TLB 130 / 121 ns'])}
  ${chip(2, 88, '#e2e8f0', '#2563eb', '#1e293b', ['the walk never changes', 'the fault interrupts it —', 'the restart resumes it'])}
  ${chip(3, 88, '#e2e8f0', '#2563eb', '#1e293b', ['policy never touches it', 'it only decides which pages', 'sit in frames at all'])}
  ${chip(0, 208, '#e2e8f0', '#059669', '#334155', ['one unbroken run —', 'the promise that failed', 'the 190-KB witness'])}
  ${chip(1, 208, '#e2e8f0', '#059669', '#334155', ['the private world, scattered', 'any frame holds any page', 'sharing made affordable'])}
  ${chip(2, 208, '#e2e8f0', '#059669', '#334155', ['the resident set shrinks', 'absence is serviced, not fatal', 'copy-on-write bills the change'])}
  ${chip(3, 208, '#e2e8f0', '#059669', '#334155', ['the promise must stay cheap', 'overcommit breaks it —', 'the feedback feeds itself'])}
  ${chip(0, 328, '#e2e8f0', '#d97706', '#1e293b', ['one hole list, three readings', 'first 180 · best 270 · worst 180', 'then the 100-KB refusal'])}
  ${chip(1, 328, '#e2e8f0', '#d97706', '#1e293b', ['the free-frame list', 'take the next frame', 'placement becomes bookkeeping'])}
  ${chip(2, 328, '#e2e8f0', '#d97706', '#1e293b', ['the eviction census', 'FIFO 12 · LRU 15 · clock 15', 'LRU 12 on four · Belady 9 vs 10'])}
  ${chip(3, 328, '#e2e8f0', '#d97706', '#1e293b', ['the working set: peak 5 (Δ = 10)', 'the admission sum vs the frames', 'PFF — the fault-rate governor'])}
  <text x="465" y="462" text-anchor="middle" fill="#1e293b" font-size="11.5" ${halo}>trace any one line across the four columns and the unit reads as one story</text>
  <text x="465" y="478" text-anchor="middle" fill="#64748b" font-size="11">the numbers on every chip are the census you must recite cold</text>
</svg>`
}

function os6RTradesQuadrantSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const card = (
    x: number,
    y: number,
    title: string,
    tag: string,
    deal: string[],
    bill: string[],
  ): string => {
    let s = `<rect x="${x}" y="${y}" width="408" height="240" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="${x + 16}" y="${y + 26}" fill="#1e293b" font-size="12.5" font-weight="700" ${halo}>${title}</text>`
    s += `<text x="${x + 392}" y="${y + 26}" text-anchor="end" fill="#334155" font-size="10.5" ${halo}>${tag}</text>`
    s += `<rect x="${x + 12}" y="${y + 40}" width="188" height="186" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`
    s += `<text x="${x + 106}" y="${y + 60}" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>you get</text>`
    s += `<rect x="${x + 208}" y="${y + 40}" width="188" height="186" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>`
    s += `<text x="${x + 302}" y="${y + 60}" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700" ${halo}>you pay</text>`
    deal.forEach((ln, i) => {
      if (ln !== '')
        s += `<text x="${x + 106}" y="${y + 82 + i * 16.5}" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>${ln}</text>`
    })
    bill.forEach((ln, i) => {
      if (ln !== '')
        s += `<text x="${x + 302}" y="${y + 82 + i * 16.5}" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>${ln}</text>`
    })
    return s
  }
  return `<svg viewBox="0 0 880 600" role="img" aria-label="The honest trades recap as four cards, each with a deal panel and a bill panel. The placement trade, seats 6.1 to 6.2: you get any-free-frame-fits and compaction made unnecessary; you pay translation on every access. The translation trade, seat 6.2: you get the two-level split and the TLB at 130 ns and 121 ns; you pay a flat census of 1,048,576 entries and a 220-ns miss lane. The laziness trade, seat 6.3: you get pages priced by touch, the 1-GB fork that writes one page copies one page; you pay a fault that costs a disk access. The degree trade, seat 6.4: you get higher utilization while every working set fits, peak 5 on Δ = 10; you pay the deadly feedback past the admission sum, governed by admission and PFF." ${font}>
  <text x="440" y="26" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the honest trades recap — what each seat paid, and what it bought</text>
  <text x="440" y="44" text-anchor="middle" fill="#64748b" font-size="11">four trades, none of them free — recite the deal beside the bill</text>
  ${card(20, 64, 'THE PLACEMENT TRADE', 'seats 6.1 → 6.2', [
    'any free frame fits any page',
    '— external fragmentation',
    'dies by construction',
    '',
    'compaction becomes',
    'unnecessary, not merely',
    'possible',
  ], [
    'every access must translate',
    '— split, look up, re-glue',
    '— before it touches RAM',
    '',
    'placement science traded',
    'away for the walk',
  ])}
  ${card(452, 64, 'THE TRANSLATION TRADE', 'seat 6.2', [
    'the two-level split shrinks',
    'the 4-MB flat census to',
    'what is actually used',
    '',
    'the TLB caches the walk:',
    '130 ns at 90%',
    '121 ns at 99%',
  ], [
    'a flat census of',
    '1,048,576 entries per',
    'process, 4 B each',
    '',
    'a miss pays two accesses',
    '— 220 ns on our timing',
  ])}
  ${card(20, 322, 'THE LAZINESS TRADE', 'seat 6.3', [
    'only touched pages occupy',
    'frames — untouched pages',
    'cost nothing at all',
    '',
    'the 1-GB fork that writes',
    'one page copies one page',
  ], [
    'a fault costs a disk access',
    '— milliseconds, against',
    'nanoseconds',
    '',
    'the bet pays only while',
    'locality keeps faults rare',
  ])}
  ${card(452, 322, 'THE DEGREE TRADE', 'seat 6.4', [
    'more processes, higher',
    'utilization — while every',
    'working set fits',
    '(the peak on Δ = 10 is 5)',
    '',
    'the multiprogramming dial',
    'pays honestly',
  ], [
    'past the admission sum:',
    'the deadly feedback —',
    'faults rise, the disk',
    'queue grows, the CPU idles',
    '',
    'cures: admission · PFF',
  ])}
  <text x="440" y="586" text-anchor="middle" fill="#334155" font-size="11.5" font-style="italic">every trade has a flip condition — know it, and you know when to take the other side</text>
</svg>`
}

export const blocks6Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: 'A four-seat unit holds dozens of names. But only a handful of load-bearing ideas carry its weight — and they run its full length. We call them bloodlines because they behave like inheritance: each seat receives them, uses them, and passes them on changed. Picture each one as a colored line running through all four lessons. The **TRANSLATION** line carries the machinery that maps every address from the process’s world to the machine’s. The **ILLUSION** line carries the promise that machinery maintains — a private, flat, always-present memory that never really exists. The **CONTROL** line carries the budget — who gets which frames, and how many. File every fact on exactly one line. Then the unit’s apparent bulk collapses into three stories you can tell separately and braid together.',
  },
  {
    kind: 'para',
    text: 'The TRANSLATION line begins with the adder and the guard — base 4,096, limit 1,024, and the walk 730 → 4,826 that made the smallest possible MMU concrete. It thickens in 6.2 into the page-table walk: split 5,243 into page 5 and offset 123, look up frame 2, re-glue 2,171. The two-level split answers the census of 1,048,576 entries and 4 MB. The TLB answers the walk’s speed bill at 130 ns and 121 ns. Then comes the line’s invariant, worth saying aloud: the walk itself never changes again. In 6.3 the fault interrupts it and the restart resumes it — mid-instruction, without the process ever learning. In 6.4 no policy touches it at all. Policy only decides which pages happen to sit in frames for it to translate.',
  },
  {
    kind: 'para',
    text: 'The ILLUSION line is the promise of chapter 2 finally kept — and its whole career is a set of increasingly clever ways to keep it cheaply. Seat 6.1 took the promise literally: one unbroken run of memory per process. The witness convicted the literal reading — 190 KB free, a 100-KB request refused. Seat 6.2 made the promise affordable: pages scattered across whatever frames were free, one read-only library copy serving many processes, each of which believes it owns that code privately. Seat 6.3 made the promise elastic: the resident set shrinks below the address space, and absence is serviced by the seven-step walk. The process still believes every page was always there. That is the conspiracy of silence. Copy-on-write extends it by billing a 1-GB fork for the one page its child damages. Seat 6.4 found the promise’s budget: the illusion is cheap only while overcommitment stays inside the admission sum. Past that line, the maintained smile becomes thrashing.',
  },
  {
    kind: 'para',
    text: 'The CONTROL line asks one question in four costumes: who gets which frames, and how many? In 6.1 it wears the hole list — one list, three readings. On our 55-KB request first fit took 180, best fit 270, worst fit 180. Then the 100-KB refusal exposed them all. In 6.2 it becomes the free-frame list, and the whole science of placement evaporates into take-the-next-frame bookkeeping. In 6.3 it becomes the eviction census — FIFO 12, LRU 15, clock 15 on three frames, LRU 12 on four, with Belady’s 9-versus-10 warning that only stack algorithms honor more-frames-help. In 6.4 it becomes the working set — the census peak of 5 on the Δ = 10 trace — with the admission sum and PFF as the governors. Same question, sharpened each seat.',
  },
  {
    kind: 'figure',
    caption:
      'The three bloodlines as a grid: four seat columns crossed by the TRANSLATION row (the adder and guard, the split-look-up-re-glue walks, the fault’s interruption and the restart, policy’s refusal to touch the walk), the ILLUSION row (the failed unbroken run, the scattered private world, the resident set with copy-on-write, the overcommit that breaks the promise), and the CONTROL row (the hole list read three ways, the free-frame list, the eviction census, the working set with the admission sum and PFF). Dashed links mark each line flowing seat to seat.',
    svg: os6RBloodlinesSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 5. The bloodlines walked — one access at three altitudes.',
    steps: [
      'Take one access — the CPU presents logical 9,828 — and read it on the TRANSLATION line first: it splits into page 9 and offset 900, is looked up (page 9 → frame 4), and is re-glued as 4 × 1,024 + 900 = 4,996, with the TLB standing by so that the second visit costs a hit’s 120 ns rather than a miss’s 220 ns.',
      'So read the same access on the ILLUSION line: the process believes address 9,828 has always been its own and always present — and if the PTE were invalid, this access would become the seven-step walk, ending in a restart that erases the whole event from the process’s history.',
      'Now read it on the CONTROL line: whether page 9 is resident at all was a budget decision — the eviction census decided whose page it displaced to get a frame, and the working-set arithmetic decides whether the process holds enough frames for its demand to be met at all.',
      'Check the three readings against the grid: three lines, one access, no crossings — translation maps, illusion maintains, control budgets.',
      'Hence the filing drill: when a fact arrives — a number, a mechanism, a trade — name its line first, and the unit’s bulk stays three short stories instead of four long lessons.',
    ],
    answer:
      'One access, three altitudes: 9,828 → 4,996 on the mapping line, a serviced absence on the promise line, and a budget decision on the control line.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Name the line before you answer',
    text: 'The GATE CSE and UGC NET operating-systems lines reward this filing habit directly. Translation-line questions want arithmetic — the split, the re-glue, the weighted access time — and they are answered in one line each. Illusion-line questions want the maintained-promise story — the seven-step walk ending in a restart, copy-on-write’s billing, the transparency contract — and they punish option text that turns a fault into a failure. Control-line questions want the census and the budget — the fault counts, the Belady direction, the admission sum — and they punish the belief that any eviction policy can conjure frames. File the question on its bloodline and the answer’s shape is decided before its arithmetic begins. In five-year-old words: every question asks about one of three jobs — the mapping job, the promising job, or the budgeting job. Name the job first, and the kind of answer it wants is already half-known.',
  },
  { kind: 'heading', text: 'The Honest Trades Recap' },
  {
    kind: 'para',
    text: 'A unit that trades honestly is a unit you can defend in an interview. Why? Because you can state what each mechanism cost, not merely what it does. The unit made four trades, all with its eyes open. The figure below sets each deal beside its bill, like a receipt that shows what you bought and what you paid. Two of the trades were structural — contiguity given up for translation, placement given up for bookkeeping. Two were budgetary — eager loading given up for lazy pricing, raw multiprogramming given up for governed admission. Read the four cards left to right and you are reading the unit’s own biography.',
  },
  {
    kind: 'figure',
    caption:
      'The honest trades recap as four cards, each with a deal panel (you get) and a bill panel (you pay): the placement trade from 6.1 to 6.2 — any free frame fits any page, at the price of translating every access; the translation trade of 6.2 — the two-level split and the TLB at 130 ns and 121 ns, paid for by a flat census of 1,048,576 entries and a 220-ns miss lane; the laziness trade of 6.3 — pages priced by touch and the 1-GB fork that writes one page copying one page, paid for by faults that cost a disk access; the degree trade of 6.4 — utilization that pays while every working set fits, past which the deadly feedback takes over and only admission and PFF govern.',
    svg: os6RTradesQuadrantSvg(),
  },
  {
    kind: 'para',
    text: 'The placement trade is the pivot of the whole unit, so state it exactly. What 6.2 gave up was not a policy but a demand — the demand that a process occupy one unbroken run of physical memory. With the demand gone, external fragmentation died by construction: no free frame can ever be the wrong size. That is why the 190-KB witness becomes structurally impossible, not merely patched. What 6.2 accepted in exchange is a per-access tax: every reference must now be split, looked up, and re-glued before it touches RAM. The translation trade is that tax being renegotiated twice. The size bill — 1,048,576 entries at 4 bytes is 4 MB per process — is answered by paging the page itself into two levels. A 1,024-entry outer page points at 4-KB inner tables, most of them absent for a sparse process. The speed bill is answered by caching, and its arithmetic is the unit’s most repeat-marked one-liner.',
  },
  {
    kind: 'formula',
    name: 'The effective access time',
    latex: 'EAT = h \\cdot t_{hit} + (1 - h) \\cdot t_{miss}',
    note: 'With the seat’s pinned timing — 20 ns to consult the TLB, 100 ns for a memory access — a hit pays 20 + 100 = 120 ns. A miss pays 20 + 100 + 100 = 220 ns. So EAT = 130 ns at h = 0.90 and 121 ns at h = 0.99, against the 100 ns an unpaged access would pay. The hit ratio, which locality delivers, is the whole game. In five-year-old words: most trips take the shortcut, so the average trip is only a little slower than a shortcut trip — and far faster than a detour trip. The more often the shortcut works, the closer the average stays to fast.',
  },
  {
    kind: 'para',
    text: 'The laziness trade inverted the unit’s economics. Before it, a page cost what it was declared to be. After it, a page costs what is done to it. A never-referenced page occupies nothing. The 1-GB fork whose child writes one page copies one page. The bill follows the damage, not the declaration. The price of that inversion is a fault. When laziness’s promise comes due, the missing page costs a disk access — milliseconds where an ordinary reference costs nanoseconds. So the bet pays only while locality keeps faults rare. That is exactly why 6.4 measures locality as the working set rather than hoping for it. The degree trade, finally, is the unit’s political economy: multiprogramming raises utilization while every admitted working set fits in the frame count. One process past that line, and the deadly feedback converts extra load into less progress. The governor is a budget — admit to the sum, or rule by fault rate. Its inequality deserves a card of its own.',
  },
  {
    kind: 'formula',
    name: 'The admission inequality',
    latex: '\\sum_{i \\,\\in\\, \\mathrm{admitted}} |WS_i| \\;\\le\\; m',
    note: 'Working-set admission lets a process in only while the sum of the admitted working sets fits the frame count m. On our Δ = 10 trace a single process demands at most 5 pages; suspend the surplus processes rather than squeezing everyone — no eviction policy can make the inequality false. In five-year-old words: the frames are chairs and the working sets are coats. If all the coats together need more hooks than there are chairs, some children wait outside with their coats on. You cannot shrink a coat by wishing.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The four tempting simplifications',
    text: 'Each of these sentences is false, and each fails on a number you now own. In five-year-old words: each trap is a short name pretending to be the whole truth. Say the whole sentence with its number in it, and the trap snaps shut on itself, not on you. "Best fit is best" — on our census it was best fit that left the 5-KB sliver, too small to serve anyone; the name is a policy, not a verdict. "The TLB makes translation free" — 130 ns at a 90% hit ratio is a 30 percent premium over raw memory, not zero. "More frames always mean fewer faults" — Belady’s pair says otherwise: FIFO faults 9 on three frames and 10 on four, because it is not a stack algorithm. "LRU fixes thrashing" — no eviction rule can conjure frames; when the admission inequality fails, the cure is the budget, not the evictor.',
  },
  {
    kind: 'para',
    text: 'Trades recited, the map walked, the census owned — the unit now asks the only question that matters: what can you actually produce, cold, on a blank page? Recognition is cheap. Every reader recognizes these numbers by now. But recognition is exactly what an examination does not accept. The self-test ladder in the next section is the honest instrument: ten questions on three rungs, each tagged to its seat, graded against keys that name the standard rather than the mood.',
  },
]

// ==================== seat 6R — part-os6R-c.ts ====================

// =====================================================================
// Seat 6.R — "Unit 6 Completion Review" — part C (last third).
// Body Figure 4: THE SELF-TEST LEDGER (ten questions, three rungs, the
// grading bar) at the head of the ladder. Body Figure 5: THE ONE-WEEK
// DRILL calendar appears as the solution figure of the drill-design
// exercise; the ledger reappears as the solution figure of the
// ladder-composition exercise. Ends with the quiz (keys [4, 3, 0, 2, 1])
// and the exercises (L1/L2/L3 across all four seats).
// =====================================================================

function os6RSelfTestLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const rows: { q: number; rung: string; seat: string; text: string; bar: string }[] = [
    { q: 1, rung: 'L1', seat: '6.1', text: 'the relocation walk: 730 → 4,826 · 500 → 4,596 · 1,024 traps', bar: 'verbatim' },
    { q: 2, rung: 'L1', seat: '6.2', text: 'the census: 2²⁰ = 1,048,576 entries · 4 MB · the two-level split', bar: 'verbatim' },
    { q: 3, rung: 'L1', seat: '6.3', text: 'the seven-step fault walk from memory — and its one expensive step', bar: 'verbatim' },
    { q: 4, rung: 'L1', seat: '6.4', text: 'the working set · peak 5 on Δ = 10 · the admission sum', bar: 'verbatim' },
    { q: 5, rung: 'L2', seat: '6.1', text: 'the 55-KB request placed: first 180 · best 270 · worst 180', bar: 'cold walk' },
    { q: 6, rung: 'L2', seat: '6.2', text: 'the TLB walk: hit 120 · miss 220 → EAT at 90% and at 99%', bar: 'cold walk' },
    { q: 7, rung: 'L2', seat: '6.3', text: 'the Belady audit: FIFO 9 on three · 10 on four — why not LRU', bar: 'cold walk' },
    { q: 8, rung: 'L2', seat: '6.4', text: 'the deadly feedback, link by link, from utilization down', bar: 'cold walk' },
    { q: 9, rung: 'L3', seat: '6.3', text: 'copy-on-write defended: the 1-GB fork that copies one page', bar: 'defended' },
    { q: 10, rung: 'L3', seat: 'unit', text: 'the unit\u2019s most load-bearing trade, chosen and defended', bar: 'defended' },
  ]
  const rungInk = (r: string): string => (r === 'L1' ? '#334155' : r === 'L2' ? '#d97706' : '#7c3aed')
  const rungFill = (r: string): string => (r === 'L2' ? '#e2e8f0' : '#e2e8f0')
  let body = ''
  rows.forEach((r, i) => {
    const y = 78 + i * 40
    body += `<rect x="24" y="${y}" width="832" height="36" rx="6" fill="${rungFill(r.rung)}" stroke="#94a3b8" stroke-width="1"/>`
    body += `<circle cx="42" cy="${y + 18}" r="10" fill="#7c3aed"/>`
    body += `<text x="42" y="${y + 22}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${r.q}</text>`
    body += `<text x="80" y="${y + 22}" text-anchor="middle" fill="${rungInk(r.rung)}" font-size="10.5" font-weight="700" ${halo}>${r.rung}</text>`
    body += `<text x="152" y="${y + 22}" text-anchor="middle" fill="#334155" font-size="10.5" ${halo}>${r.seat}</text>`
    body += `<text x="210" y="${y + 22}" fill="#1e293b" font-size="10.5" ${halo}>${r.text}</text>`
    body += `<rect x="724" y="${y + 8}" width="120" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="${rungInk(r.rung)}" stroke-width="1.2"/>`
    body += `<text x="784" y="${y + 22}" text-anchor="middle" fill="${rungInk(r.rung)}" font-size="10" font-weight="700" ${halo}>${r.bar}</text>`
  })
  return `<svg viewBox="0 0 880 540" role="img" aria-label="The self-test ledger: ten rows — four L1 recall questions on the relocation walk, the table census, the seven-step fault walk and the working set; four L2 cold-walk questions on the 55-KB placement, the TLB effective access time, the Belady audit and the deadly feedback; two L3 defenses on copy-on-write and the unit's most load-bearing trade — each row tagged to its seat, with the bar on the right: L1 verbatim, L2 cold walk, L3 defended." ${font}>
  <text x="440" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="700">the self-test ledger — ten questions, three rungs, one bar</text>
  <text x="440" y="42" text-anchor="middle" fill="#64748b" font-size="11">four L1 recalls · four L2 cold walks · two L3 defenses — every question tagged to its seat</text>
  <text x="42" y="66" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>Q</text>
  <text x="80" y="66" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>rung</text>
  <text x="152" y="66" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>seat</text>
  <text x="210" y="66" fill="#334155" font-size="10.5" font-weight="700" ${halo}>the question, in one line</text>
  <text x="784" y="66" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" ${halo}>the bar</text>
  ${body}
  <text x="440" y="500" text-anchor="middle" fill="#1e293b" font-size="11.5" ${halo}>the bar: L1 verbatim or not at all · L2 walked cold, every state named · L3 defended in full sentences</text>
  <text x="440" y="518" text-anchor="middle" fill="#64748b" font-size="11">a failure is not a grade — it is an address: the seat to return to</text>
</svg>`
}

function os6RWeekPlanSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days: { title: string; lines: string[]; keeper: boolean }[] = [
    { title: 'DAY 1', lines: ['the translation', 'walks cold:', '5,243 → 2,171', '9,828 → 4,996', 'EAT 130 · 121'], keeper: true },
    { title: 'DAY 2', lines: ['the fit census:', '55 KB → 180 /', '270 / 180 —', 'and the 190-KB', 'refusal'], keeper: true },
    { title: 'DAY 3', lines: ['the vocabulary:', 'external vs', 'internal · the', '50-percent rule', '· ASID · 2-level'], keeper: false },
    { title: 'DAY 4', lines: ['the census:', 'FIFO 12 · LRU', '15 · clock 15', 'LRU 12 on four', '· Belady 9 vs 10'], keeper: true },
    { title: 'DAY 5', lines: ['the fault-family', 'names: the', 'seven steps ·', 'dirty bit ·', 'vfork · PFF'], keeper: false },
    { title: 'DAY 6', lines: ['the working set:', 'Δ = 10 · peak 5', 'the admission', 'sum · the deadly', 'feedback walked'], keeper: true },
    { title: 'DAY 7', lines: ['the full ladder', 'again — ten', 'questions, no', 'notes, graded', 'honestly'], keeper: true },
  ]
  let body = ''
  days.forEach((d, i) => {
    const x = 18 + i * 104
    const cx = x + 49
    const fill = d.keeper ? '#e2e8f0' : '#e2e8f0'
    const chipStroke = d.keeper ? '#334155' : '#d97706'
    const chipText = d.keeper ? 'KEEPER' : 'FORGETTABLE'
    body += `
  <rect x="${x}" y="70" width="98" height="210" rx="10" fill="${fill}" stroke="#2563eb" stroke-width="1.4"/>
  <text x="${cx}" y="92" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${d.title}</text>
  <g font-size="10" fill="#334155" text-anchor="middle" ${halo}>
    <text x="${cx}" y="118">${d.lines[0]}</text>
    <text x="${cx}" y="134">${d.lines[1]}</text>
    <text x="${cx}" y="150">${d.lines[2]}</text>
    <text x="${cx}" y="166">${d.lines[3]}</text>
    <text x="${cx}" y="182">${d.lines[4]}</text>
  </g>
  <rect x="${x + 12}" y="240" width="74" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
  <text x="${cx}" y="254" font-size="10" font-weight="700" fill="${chipStroke}" text-anchor="middle" ${halo}>${chipText}</text>`
  })
  return `<svg viewBox="0 0 770 360" role="img" aria-label="The one-week drill calendar: seven day cards — day 1 the translation walks cold with the EAT arithmetic; day 2 the fit census with the 190-KB refusal; day 3 the vocabulary drill; day 4 the replacement census with the Belady pair; day 5 the fault-family names; day 6 the working set with the admission sum and the deadly feedback; day 7 the full ten-question ladder. Keepers are re-derived cold; forgettables are drilled by name once." ${font}>
  <text x="385" y="44" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>THE ONE-WEEK DRILL — keepers re-derived, forgettables only re-named</text>${body}
  <rect x="60" y="312" width="90" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="#334155" stroke-width="1.2"/>
  <text x="105" y="326" font-size="10" font-weight="700" fill="#334155" text-anchor="middle" ${halo}>KEEPER</text>
  <text x="162" y="326" font-size="10.5" fill="#1e293b" ${halo}>re-derive it cold, from nothing</text>
  <rect x="400" y="312" width="110" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="#d97706" stroke-width="1.2"/>
  <text x="455" y="326" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle" ${halo}>FORGETTABLE</text>
  <text x="522" y="326" font-size="10.5" fill="#1e293b" ${halo}>drill the name once, then look it up freely</text>
</svg>`
}

export const blocks6Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder: Ten Questions, Three Rungs' },
  {
    kind: 'para',
    text: 'Take it cold, and take it seriously, because this is the unit’s only honest instrument. The bar is set by rung. The four recall questions are owned verbatim or not at all. The four combine questions are walked with every state named — no waving at the middle of a computation. And at least one synthesize question is defended in full sentences, with the refused alternative priced. Each question below carries its rung and its seat. So a failure is not a grade — it is an address, naming exactly the lesson to return to. Write your answers down before you read a single key. The three worked examples and the honest-keys table come only after the ladder.',
  },
  {
    kind: 'figure',
    caption:
      'The self-test ledger: ten rows on three rungs — four L1 recall questions (the relocation walk, the table census, the seven-step fault walk, the working set), four L2 cold walks (the 55-KB placement, the effective access time, the Belady audit, the deadly feedback), and two L3 defenses (copy-on-write, the unit’s most load-bearing trade) — each tagged to its seat, with the bar on the right: verbatim, cold walk, defended.',
    svg: os6RSelfTestLedgerSvg(),
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '[L1 · seat 6.1] Walk the relocation pair cold: base 4,096, limit 1,024. Where do logical 730 and 500 land, what does logical 1,024 do, and what is the process’s legal physical window?',
      '[L1 · seat 6.2] State the table census for a 32-bit space with 4-KB pages and 4-byte entries — entry count, flat size — and say what the two-level split changes about it.',
      '[L1 · seat 6.3] Recite the seven-step page-fault walk from memory, name the one expensive step with its cost order, and say what the final step forces the architecture to guarantee.',
      '[L1 · seat 6.4] Define the working set, give the census peak on the Δ = 10 trace, and state the admission arithmetic as one inequality with its enforcement rule.',
      '[L2 · seat 6.1] Place the 55-KB request on the census map under all three fit policies, leftovers included, and then explain why 190 KB of free memory refuses a 100-KB request.',
      '[L2 · seat 6.2] On the pinned timings — 20 ns to consult the TLB, 100 ns for a memory access — compute the effective access time at 90% and at 99%, and state the premium over the unpaged 100 ns at each.',
      '[L2 · seat 6.3] Audit FIFO on the Belady string 2,4,6,8,2,4,7,2,4,6,8,7 for three frames and for four, and explain why LRU can never produce such a pair.',
      '[L2 · seat 6.4] Walk the deadly feedback link by link from the first falling utilization, and say precisely where working-set admission and PFF each break the loop.',
      '[L3 · seat 6.3] fork() under copy-on-write: the child writes exactly one page of a 1-GB space. What is copied, when, and why is the trap a protection fault rather than an ordinary page fault? Defend the billing.',
      '[L3 · the whole unit] Choose the unit’s most load-bearing trade and defend it in full sentences — the deal, the bill, and the flip condition under which you would take the other side.',
    ],
  },
  {
    kind: 'para',
    text: 'Three of the ten are worked end to end below — one per rung — because a ladder is best demonstrated by climbing it in front of you. Question 1 shows what verbatim ownership sounds like. Question 6 shows a cold walk with both classic slips named and dodged. Question 10 shows a defense that prices the refused alternative. The remaining seven keys are tabled afterwards, each as a checkable fact rather than a nudge.',
  },
  {
    kind: 'example',
    title: 'Illustration 6. The self-test worked — one question per rung.',
    steps: [
      'Take question 1 at the recall rung — the relocation pair, base 4,096 and limit 1,024. The strict guard passes 730 (730 < 1,024), so logical 730 lands at 4,096 + 730 = 4,826; logical 500 lands at 4,096 + 500 = 4,596; logical 1,024 fails the strict test — 1,024 < 1,024 is false — and traps as a fatal addressing error that never reaches memory. The legal window is logical 0 through 1,023, landing at physical 4,096 through 5,119.',
      'So check the recall bar: every number named, the strictness of the guard stated, and the trap identified as a refusal rather than a wrap — that is what verbatim ownership means.',
      'Now question 6 at the combine rung — the TLB walk on the pinned timings. A hit pays 20 + 100 = 120 ns; a miss pays 20 + 100 + 100 = 220 ns, because the PTE fetch itself is a memory access; weighted, EAT = 0.9 × 120 + 0.1 × 220 = 130 ns at 90%, and EAT = 0.99 × 120 + 0.01 × 220 = 121 ns at 99%, against the 100 ns an unpaged machine pays.',
      'Check the two classic slips on this rung: dropping the TLB consult from the miss lane — which would give 200 ns, not 220 — and forgetting that the hit lane pays the consult too. The premium is 30 percent at 90% and about a fifth at 99% — the hit ratio is the whole game.',
      'Now question 10 at the synthesize rung — the unit’s most load-bearing trade. Defend the degree trade: multiprogramming bought utilization with frames as the currency, and the working-set census — peak 5 on Δ = 10 — is the exchange rate; past the admission sum, the deadly feedback spends the whole machine to buy nothing. The flip condition: when memory is abundant relative to demand, admit freely — the trade only bites at the budget’s edge.',
      'Check the defense’s honesty: the refused alternative — governing by replacement policy — fails on the census itself, for LRU cost 15 faults on three frames and no evictor changes the inequality. Hence budgets, not scavengers.',
    ],
    answer:
      'The three rungs in miniature — the pair recited, the lanes weighted, the budget defended — and the same standard applies to the seven keys below.',
  },
  {
    kind: 'table',
    caption: 'The honest keys for the seven questions not worked above.',
    head: ['Question', 'The honest key'],
    rows: [
      [
        '2 · the table census',
        '2²⁰ = 1,048,576 entries × 4 B = 4 MB per process; the two-level split: a 1,024-entry outer page (4 KB) pointing at 1,024-entry inner tables (4 KB each), most of them absent for a sparse process — page the page table.',
      ],
      [
        '3 · the seven-step walk',
        'Invalid reference, trap, kernel check, frame find, disk read, PTE update, restart — and the disk read is the expensive step, milliseconds against nanoseconds; the restart forces every instruction to be restartable after a fault at any point.',
      ],
      [
        '4 · the working set and the peak',
        'The distinct pages referenced in the last Δ references; on the Δ = 10 trace the demand peaks at 5. Admit only while the sum of working sets fits the frame count — suspend the surplus, never squeeze everyone.',
      ],
      [
        '5 · the fit placement',
        'First fit takes the hole at 180 (25 KB left), best fit the 60 at 270 (a 5-KB sliver left), worst fit the 80 at 180 (25 KB left); then 50 + 80 + 60 = 190 KB free refuses the 100-KB request, because the largest single hole is 80 KB — the memory is there, the contiguity is not.',
      ],
      [
        '7 · the Belady audit',
        'On 2,4,6,8,2,4,7,2,4,6,8,7, FIFO faults 9 on three frames but 10 on four — more frames made it worse, possible because FIFO is not a stack algorithm; LRU and OPT carry the inclusion property, so more frames can only help them (our census: 15 on three falling to 12 on four).',
      ],
      [
        '8 · the deadly feedback',
        'Utilization falls → more processes admitted → fewer frames each → fault rates climb → the disk queue grows → the CPU idles more → utilization falls further. Admission breaks the loop at the door (the sum must fit); PFF breaks it at the grant (above the upper threshold, give frames; below the lower, take them back).',
      ],
      [
        '9 · the copy-on-write billing',
        'fork maps the child onto the parent’s pages read-only; the first write traps as a protection fault — the page is resident, the write is illegal; the handler copies exactly that page, re-points the child’s PTE with write permission, and restarts. One page copied, however large the address space.',
      ],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Grade against the keys, not against familiarity',
    text: 'The temptation after a review is to grade yourself on recognition — the keys look familiar, so the unit feels owned. Recognition is not recall. Close the lesson, write the relocation walk from nothing, weight the two lanes with the consult paid on both, walk the feedback loop with every link named, and only then compare. The keys are honest only if the comparison happens after the writing, never before. In five-year-old words: knowing a thing when you see it is easy. Saying it with nothing shown to you is the real test. Do the hard part first, then peek.',
  },
  { kind: 'heading', text: 'The Drill Week and the Doorstep to Chapter 7' },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. Keepers are like tying your own shoes: nobody can do it for you, so you must rebuild them from nothing. They are: the translation walks with the EAT arithmetic (5,243 → 2,171, 9,828 → 4,996, 130 ns, 121 ns); the fit census with its witness (180 / 270 / 180, the 190-KB refusal, compaction’s 40 KB); the replacement census with its warning (FIFO 12, LRU 15, clock 15; 12 on four; 9 versus 10). Then the working set with its budget: peak 5 on Δ = 10, the admission sum, the loop. The forgettables are names — the 50-percent rule, the ASID, vfork, the dirty and reference bits, PFF’s threshold vocabulary. They are real knowledge, but cheap to look up. And they are safe to look up, because the keepers give you the structure the names attach to.',
  },
  {
    kind: 'table',
    caption: 'The one-week drill: keepers re-derived, forgettables only re-named.',
    head: ['Day', 'The drill', 'Type'],
    rows: [
      ['Day 1', 'Re-derive the translation walks cold: 5,243 → 2,171 · 9,828 → 4,996 · EAT 130 ns at 90%, 121 ns at 99%', 'Keeper'],
      ['Day 2', 'The fit census: the 55-KB request placed 180 / 270 / 180 with leftovers; the 190-KB refusal; compaction’s 40 KB', 'Keeper'],
      ['Day 3', 'The vocabulary drill: external vs internal fragmentation, the 50-percent rule, ASID, the two-level split’s parts', 'Forgettable'],
      ['Day 4', 'The replacement census: FIFO 12 · LRU 15 · clock 15; LRU 12 on four; Belady 9 vs 10; the seven-step walk', 'Keeper'],
      ['Day 5', 'The fault-family names: the dirty bit, the reference bit, vfork, PFF’s two thresholds', 'Forgettable'],
      ['Day 6', 'The working set: the Δ = 10 census with its peak of 5, the admission sum, the deadly feedback walked link by link', 'Keeper'],
      ['Day 7', 'The full ten-question ladder again, cold, no notes, graded against the same bar', 'Keeper'],
    ],
  },
  {
    kind: 'para',
    text: 'The week alternates the load, so no day is heavy. Every keeper returns at least twice. Days 1, 2, 4 and 6 re-derive one flagship each. Days 3 and 5 drill the names once apiece. Day 7 runs the whole ladder again. The exercise set’s penultimate question asks you to commit to your own version of this calendar, and its solution figure draws ours.',
  },
  {
    kind: 'para',
    text: 'The doorstep itself is a contract coming due. All through 6.3 the backing store was a promise with two clauses. Any page can be fetched from it into a frame. Any modified page can be written back to it. And the promise was never opened. Chapter 7, File Systems and I/O, owns that store. It owns the swap-space management. It owns the file-backed pages that make a second kind of sharing possible. It owns the devices and drivers that carry every page in both directions. And it owns the buffering that stands between the millisecond disk and the nanosecond CPU. When you open chapter 7, its first move should feel like a handoff you already understand. You know both halves of every page’s life — the half in frames, which this unit priced, and the half on storage, whose turn is next.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The memory unit’s repeat register',
    text: 'The GATE CSE S8 and UGC NET U5 lines treat this unit as arithmetic, and they return to the same marks with fresh numbers each year: the split-and-re-glue (5,243 → 2,171 and 9,828 → 4,996); the effective access time weighting (130 ns at 90%, 121 ns at 99% — consult paid on both lanes); the census counts (FIFO 12, LRU 15, clock 15, and LRU 12 on four frames); the Belady direction (9 versus 10 — FIFO, not a stack algorithm); the working-set peak (5 on Δ = 10) with the admission inequality; and the strict guard (730 and 500 pass, 1,024 traps). All numerical, all one line each, all wrong in specific predictable ways. The register in one sentence: the numbers, produced cold. In five-year-old words: the exam changes the costume but keeps the trick. Practice the trick until your hands can do it with no notes at all.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. Contiguity was diagnosed, and its witness convicted it. The translation was walked twice, and its two bills paid. The resident set was shrunk until absence became a serviced event. The frame budget was governed at the door and by the fault rate. And the backing store — every page 6.3 fetched and every page it wrote back — waits one chapter away. Four seats, one chain, three bloodlines, four honest trades, ten questions, one drill week. Chapter 7 is waiting at the door with the store in its hands.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The census map holds free holes at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB). A 55-KB request arrives. Which line gives the engine-verified placement, leftovers included?',
        options: [
          'First fit takes 180, best fit takes 180, worst fit takes 270 — the leftovers are 25, 25 and 5 KB.',
          'First fit takes 270, best fit takes 270, worst fit takes 180 — the scan skips the 80-KB hole at 180.',
          'All three policies refuse the request — the largest hole, 80 KB, is not exactly 55 KB.',
          'First fit takes 180, best fit takes 270, worst fit takes 270 — the leftovers are 25 and 5 KB.',
          'First fit takes 180 (25 KB left), best fit takes 270 (5 KB left), worst fit takes 180 (25 KB left).',
        ],
        answer: 4,
        explain:
          'The engine census is exact. First fit scans in offset order — 50 fails, so the hole at 180 is taken first, with 80 − 55 = 25 KB left; best fit searches for the smallest hole that fits, finds the 60 at 270, and leaves a 5-KB sliver; worst fit takes the largest hole on offer, the 80 at 180, with 25 KB left — option 4. Option 0 hands worst fit best fit’s hole at 270, but worst wants the largest leftover, not the smallest. Option 1 has first fit skip the 80-KB hole, which offset order never does — 180 is the first hole big enough, so first fit lands there. Option 2 invents an exactness requirement the census does not have: a 55-KB request fits an 80-KB hole with room to spare, which is the whole point of the three policies. Option 3 gets best fit right but hands worst fit the 60-KB hole — worst fit’s name is a policy about the largest hole, and 80 beats 60.',
      },
      {
        q: 'Logical 9,828 arrives on our 16-page machine (1,024-byte pages). Which line is the walk the engine verified?',
        options: [
          'Page 9, offset 828; frame 4; physical 4,924.',
          'Page 9, offset 900; frame 4; physical 4,996 — after the offset itself is translated through the table.',
          'Page 10, offset −196 — the address overruns the machine and traps.',
          'Page 9, offset 900; the table maps 9 → frame 4; physical 4 × 1,024 + 900 = 4,996 — the offset never changes.',
          'Page 9, offset 900; frame 2 — the frame of the first witness — physical 2 × 1,024 + 900 = 2,948.',
        ],
        answer: 3,
        explain:
          'Walk it: 9 × 1,024 = 9,216, and 9,828 − 9,216 = 900 — page 9, offset 900; the table maps page 9 to frame 4; the re-glue builds 4 × 1,024 + 900 = 4,996, and the offset never changes — option 3. Option 0 mis-subtracts (the offset is 900, not 828) and compounds the slip into 4,924. Option 1 gets every number right and then adds a falsehood — the offset bypasses the table entirely: split, look up, re-glue the same offset onto a different frame. Option 2 is impossible arithmetic: 9,828 sits well inside the 16-page machine (16 × 1,024 = 16,384), and a genuinely out-of-range page traps as an addressing error, never as a negative offset. Option 4 grafts the first witness’s frame onto the second walk — page 9 lives in frame 4; frame 2 belongs to page 5, and the two walks share one table, not one frame.',
      },
      {
        q: 'Our reference string 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 runs on three frames. What does the engine’s replacement census say?',
        options: [
          'FIFO faults 12, LRU 15, clock 15 — and LRU falls to 12 on four frames.',
          'FIFO faults 15, LRU 12, clock 12 — FIFO pays for its age.',
          'FIFO faults 12, LRU 15, clock 12 — the second chance equals the first.',
          'FIFO faults 9, LRU 10, clock 9 — the Belady-string counts carry over.',
          'All three fault 12 — with three frames the policies converge.',
        ],
        answer: 0,
        explain:
          'The engine walked the string on three frames and the census is FIFO 12, LRU 15, clock 15, with LRU falling to 12 on four frames — the stack-algorithm guarantee — so option 0 is the verified distribution. Option 1 swaps the policies’ bills: on this string it is FIFO that faults least, and LRU that pays 15. Option 2 misprices the clock’s mercy — its second chance costs three faults over FIFO here, not zero; the engine says 15. Option 3 quotes the Belady-string counts, 9 and 10, which belong to the string 2,4,6,8,2,4,7,2,4,6,8,7 — the wrong string entirely. Option 4 invents a convergence the census denies: three policies, three behaviours, one of them cheaper by three faults — convergence is a property of the numbers running out, not of the policies agreeing.',
      },
      {
        q: 'The working-set census and the admission arithmetic of seat 6.4: which line is honest?',
        options: [
          'The working set peaked at 10 on our trace — the window size is the demand.',
          'The working set peaked at 5, and the cure for falling utilization is always to admit more processes.',
          'The working set peaked at 5 on the Δ = 10 trace, and admission proceeds only while the sum of the admitted working sets fits the frame count — the surplus is suspended.',
          'The working set peaked at 5, and PFF raises the multiprogramming level whenever the fault rate rises.',
          'The working set peaked at 5, and thrashing is best cured by a better replacement policy such as LRU.',
        ],
        answer: 2,
        explain:
          'On the Δ = 10 trace the census counted, reference by reference, the distinct pages seen in the last ten references, and the demand peaked at 5; admission arithmetic lets processes in only while the sum of their working sets fits the frame count, suspending the surplus — option 2. Option 0 confuses the window with the count: Δ = 10 is the looking-back distance, and 5 is the demand it measured. Option 1 is the deadly feedback itself — reading low utilization as a call for more processes is exactly the loop that thrashes. Option 3 reverses PFF: a fault rate above the upper threshold says the process needs more frames, which means the multiprogramming level must fall, not rise. Option 4 asks an eviction policy to conjure frames — when the admission sum exceeds the frames, no replacement rule can save the machine; only the budget can.',
      },
      {
        q: 'The unit’s three bloodlines. Which assignment is honest?',
        options: [
          'TRANSLATION owns the fit policies; ILLUSION owns the TLB; CONTROL owns copy-on-write.',
          'TRANSLATION runs the MMU walk — base and limit, the page table, two levels, the TLB; ILLUSION runs the private-space promise — scattered pages, the resident set, copy-on-write; CONTROL runs the frame budget — the fit policies, the replacement census, the working set and PFF.',
          'TRANSLATION owns compaction; ILLUSION owns the base-and-limit guard; CONTROL owns the 50-percent rule.',
          'TRANSLATION is the EAT arithmetic; ILLUSION is the fit census; CONTROL is the frame table.',
          'TRANSLATION owns copy-on-write; ILLUSION owns Belady’s anomaly; CONTROL owns the TLB hit ratio.',
        ],
        answer: 1,
        explain:
          'The three lines: TRANSLATION carries the mapping machinery — the adder and guard of 6.1, the split-look-up-re-glue of 6.2, its two-level and TLB answers, the fault’s interruption and the restart; ILLUSION carries the maintained promise — the private world scattered across frames, shrunk to the resident set, billed by copy-on-write; CONTROL carries the budget — the hole list, the free-frame list, the eviction census, the working set with admission and PFF. Option 1 files every concept correctly. Option 0 hands the TLB to the illusion and copy-on-write to the budget — both are misfiled, the TLB caches the translation and copy-on-write maintains the fork illusion. Option 2 shuffles all three again: compaction and the 50-percent rule are control’s first appearance in 6.1, and the base-and-limit pair is translation’s first act. Option 3 and option 4 reshuffle once more — Belady’s anomaly belongs to control’s census, the EAT arithmetic is the translation line’s cost of doing business, and the TLB hit ratio measures the translation cache, not the budget.',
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
            q: 'Walk the relocation register pair cold: base 4,096, limit 1,024. Where do logical 730 and 500 land, what does logical 1,024 do, and what is the process’s legal physical window?',
            solution: [
              'Take the guard first: the limit register enforces a strict inequality, so an address passes only if it is strictly less than 1,024.',
              'So land the witnesses: 730 passes and reaches 4,096 + 730 = 4,826; 500 passes and reaches 4,096 + 500 = 4,596.',
              'Now rule on the boundary: 1,024 < 1,024 is false, so logical 1,024 fails the guard and traps as a fatal addressing error — the reference never reaches memory.',
              'Check the window: legal logical addresses run 0 through 1,023, landing at physical 4,096 through 5,119.',
              'Hence the pair is one adder and one guard: every legal address is relocated by addition and protected by comparison.',
            ],
            answer: '730 → 4,826 and 500 → 4,596; logical 1,024 traps; the legal window is logical 0–1,023, physical 4,096–5,119.',
          },
          {
            q: 'State the table census for a 32-bit address space with 4-KB pages and 4-byte entries, and say exactly what the two-level split changes about it.',
            solution: [
              'Take the split of the address: 4,096 bytes per page leaves twelve bits of offset, so the remaining twenty bits name pages — the space holds 2²⁰ = 1,048,576 pages.',
              'So the flat census: one entry per page at 4 bytes each gives 1,048,576 × 4 B = 4 MB of page table per process — too big to hold flat for every process at once.',
              'Now the split: a 1,024-entry outer page (4 KB) points at inner tables of 1,024 entries each (4 KB apiece), so the full map still reaches 1,024 × 1,024 = 1,048,576 entries.',
              'Check the payoff: a sparse process keeps most inner tables absent — the table pays for pages that exist, not for the holes in the address space.',
              'Hence the size bill is answered by hierarchy: page the page table, exactly as the scheme pages the process.',
            ],
            answer: '1,048,576 entries at 4 B = 4 MB flat; two levels of 1,024 × 1,024 keep only the used branches resident.',
          },
          {
            q: 'Recite the seven-step page-fault walk from memory, name the one expensive step, and say what the final step forces the architecture to guarantee.',
            solution: [
              'Take the walk in order: the invalid reference, the trap, the kernel check, the frame find, the disk read, the PTE update, the restart.',
              'So the expensive step: the disk read, which costs milliseconds where every other step costs microseconds or less — the step the whole chapter tries to make rare.',
              'Now the kernel check’s fork in the road: a legitimate but absent page is fetched and serviced; a genuinely illegal address terminates — termination is reserved for the check’s failure, not for the trap itself.',
              'Check the final step’s demand: the restart requires every instruction to be restartable after a fault at any point — the saved registers and program counter let the second run succeed indistinguishably from a first run that never faulted.',
              'Hence the walk’s verdict: a fault is a serviced event, and the process never learns the page was missing.',
            ],
            answer:
              'Invalid reference, trap, kernel check, frame find, disk read, PTE update, restart; the disk read is the millisecond step; the restart demands restartable instructions.',
          },
          {
            q: 'Define the working set, give the census peak on the Δ = 10 trace, and state the admission arithmetic as one inequality with its enforcement rule.',
            solution: [
              'Take the definition: the working set at time t is the set of distinct pages referenced in the last Δ references — the process’s current neighbourhood of demand.',
              'So the census: on our Δ = 10 trace, the count of distinct pages in the window peaks at 5 — the process’s maximum simultaneous need.',
              'Now the inequality: admit — and keep — processes only while the sum of their working-set demands is at most the frame count; the surplus is suspended, not squeezed.',
              'Check the enforcement rule: suspension releases the suspended processes’ frames to the survivors, so the residents’ working sets come back inside the budget.',
              'Hence the seat’s one-line economics: measure the demand, admit to the sum, and never ask an eviction policy to make the inequality false.',
            ],
            answer: 'The distinct pages in the last Δ references; peak 5 on Δ = 10; admit while the sum of working sets fits the frames, suspending the surplus.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The census map holds free holes of 50 KB at offset 100, 80 KB at 180 and 60 KB at 270. Place a 55-KB request under all three fit policies with each leftover, then explain the 190-KB refusal of the 100-KB request, and price the compaction that repairs it.',
            solution: [
              'Take the policies one at a time. First fit scans in offset order: 50 < 55 fails, and the hole at 180 is the first that fits, so 180 is taken with 80 − 55 = 25 KB left.',
              'So best fit: among the holes that fit — 80 and 60 — it takes the smaller, the 60 at 270, leaving a 5-KB sliver too small to serve anyone.',
              'Now worst fit: it takes the largest hole on offer, the 80 at 180, leaving 25 KB — the same landing as first fit, for the opposite reason.',
              'Check the refusal: 50 + 80 + 60 = 190 KB free, but the largest single hole is 80 KB, so a 100-KB request is refused by all three policies — the memory is there, the contiguity is not.',
              'So price the repair: compaction slides the used blocks above the floor — 30 + 10 = 40 KB of copying — and rebuilds one 190-KB hole, more than large enough for the refused request.',
              'Hence the legal basis matters as much as the price: compaction is possible only because the MMU relocates every address at run time, so a moved process is simply a process with a new base register.',
            ],
            answer:
              'First 180 (25 KB left) · best 270 (5 KB left) · worst 180 (25 KB left); 190 KB free refuses 100 KB because the largest hole is 80 KB; compaction copies 40 KB to rebuild one 190-KB hole.',
          },
          {
            q: 'On the pinned timings — 20 ns to consult the TLB, 100 ns for a memory access — compute the effective access time at a 90% hit ratio and at 99%, and state the premium over an unpaged machine at each.',
            solution: [
              'Take the hit lane first: consult the TLB, then read the data — 20 + 100 = 120 ns.',
              'So the miss lane: consult the TLB, fetch the PTE from memory, then read the data — 20 + 100 + 100 = 220 ns; the consult is paid on both lanes.',
              'Now weight the lanes at 90%: EAT = 0.9 × 120 + 0.1 × 220 = 108 + 22 = 130 ns.',
              'Check the weighting at 99%: EAT = 0.99 × 120 + 0.01 × 220 = 118.8 + 2.2 = 121 ns.',
              'Hence the premium: against the 100 ns an unpaged access pays, 130 ns is a 30 percent premium at 90%, and 121 ns about a fifth at 99% — the hit ratio, which locality delivers, is the whole game.',
            ],
            answer: '120 ns hit · 220 ns miss · EAT = 130 ns at 90% and 121 ns at 99%, against 100 ns unpaged — a 30% premium at 90%, about a fifth at 99%.',
          },
          {
            q: 'Audit FIFO on the Belady string 2,4,6,8,2,4,7,2,4,6,8,7 for three frames and for four. Give both fault counts, name the phenomenon, and prove LRU can never produce such a pair.',
            solution: [
              'Take the three-frame run: the engine’s audit gives 9 faults on the twelve references.',
              'So the four-frame run: the same string, one more frame — and the faults rise to 10. More memory made it worse.',
              'Now name the phenomenon: Belady’s anomaly, possible because FIFO is not a stack algorithm — the resident set under k frames need not be contained in the resident set under k + 1.',
              'Check the proof for LRU: LRU keeps the most recently used pages, so the k-frame resident set is always a subset of the (k + 1)-frame set — the inclusion property — which means its fault count can only fall (or hold) when frames are added; our census confirms it, 15 on three frames falling to 12 on four.',
              'Hence the examiner’s one-liner: more frames can only help a stack algorithm — LRU and OPT — while FIFO offers no such promise.',
            ],
            answer: 'FIFO faults 9 on three frames and 10 on four — Belady’s anomaly, because FIFO is not a stack algorithm; LRU’s inclusion property forbids the pair (15 → 12).',
          },
          {
            q: 'Walk the deadly feedback link by link from the first falling utilization, and say precisely where working-set admission and PFF each break the loop.',
            solution: [
              'Take the loop’s entry: CPU utilization falls — processes are spending their quanta waiting rather than computing.',
              'So the naive response: the scheduler reads idle CPU as underload and raises the multiprogramming level — more processes admitted.',
              'Now the consequences, in order: each process holds fewer frames → the resident sets fall below the working sets → fault rates climb → the faulting processes queue for the disk → the disk queue grows → the CPU idles even more → utilization falls further, and the loop feeds itself.',
              'Check where admission breaks it: at the door — the sum of the admitted working sets must fit the frame count, so the overcommitted process is suspended and its frames return to the survivors.',
              'So where PFF breaks it: at the grant — a fault rate above the upper threshold says give this process frames, and a rate below the lower threshold says frames may be taken back, so allocation follows the demand.',
              'Hence the shared lesson: both cures replace the utilization dial with a memory signal, because utilization measures the symptom and the symptom is the disease’s fuel.',
            ],
            answer:
              'Utilization falls → more admitted → fewer frames each → more faults → longer disk queue → idler CPU → utilization falls further; admission breaks the loop at the door, PFF at the grant.',
          },
          {
            q: 'Explain why the 190-KB witness of 6.1 is structurally impossible under paging, which waste can still happen there, and why compaction becomes unnecessary rather than merely possible.',
            solution: [
              'Take the witness’s mechanism: three holes totalling 190 KB refused a 100-KB request because no single hole was large enough — the free memory existed in the wrong shapes.',
              'So read it under paging: frames are all the same size and pages are cut to that size, so any free frame is a perfect fit for any page — there is no wrong shape left for free memory to have.',
              'Now the waste that survives: internal fragmentation, in miniature — a process whose last page is half empty still occupies a whole frame, so the waste is capped at the tail of the last page.',
              'Check compaction’s new status: with no arrangement of pages better than any other, there is nothing to slide together — compaction is unnecessary, not merely expensive.',
              'Hence the trade’s honest bill: external fragmentation dies by construction, and the per-access translation tax is the price — the tax 6.2 renegotiated with the two-level split and the TLB.',
            ],
            answer:
              'Any free frame fits any page, so external fragmentation dies by construction; internal waste survives capped at the last page’s tail; compaction becomes unnecessary.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'fork() runs under copy-on-write: the parent’s address space is 1 GB, and the child immediately writes exactly one page. What is copied, when, and why is the trap a protection fault rather than an ordinary page fault? Defend the billing.',
            solution: [
              'Take the fork’s first move: the child’s page table is filled with pointers to the parent’s frames, with every shared page marked read-only in both tables.',
              'So the child’s first write: it meets a read-only PTE and traps — the page is resident and the address is legal, so the fault is about the write permission, not the residency: a protection fault.',
              'Now the handler’s service: take one frame from the free-frame list, copy exactly the faulting page into it, re-point the child’s PTE at the copy with the write permission restored, and restart the write — which now succeeds.',
              'Check the billing: a 1-GB address space in which the child writes one page copies one page; the parent’s untouched gigabyte is never duplicated, and a write by the parent is serviced symmetrically.',
              'Hence the defence: the bill follows the damage, not the declaration — the same pricing-by-touch that virtual memory applies to residency, applied to inheritance.',
            ],
            answer:
              'Exactly one page, at the child’s first write, via a protection fault on a resident read-only page; the handler copies that page, re-points the PTE, and restarts — cost tracks change, not size.',
          },
          {
            q: 'A system’s fault rate is climbing and utilization collapsing. Choose between working-set admission and PFF as the primary control, and defend the choice against the alternative — including the honest flip condition.',
            solution: [
              'Take the decision’s datum: what the governor can observe. Working-set admission needs the measured demand — the Δ-window count per process; PFF needs only the per-process fault rate, which is nearly free to observe.',
              'So choose admission as primary when measurement is affordable: it stops the deadly feedback at the door, because the sum of admitted working sets must fit the frames before anyone enters — prevention rather than reaction.',
              'Now defend against PFF: its strength is that it needs no window and no model, and it follows drifting demand gracefully — above the upper threshold, give frames; below the lower, take them — but it learns of overcommitment only after the fault rate has already told the tale.',
              'Check the flip condition: when working sets shift faster than they can be measured, or when measurement is too costly, the reactive governor wins — PFF degrades gracefully where admission starves for data.',
              'Hence the honest close: admission for stable, measurable demand; PFF for drifting demand; and the utilization dial for neither — it measures the symptom, and the symptom is the fuel.',
            ],
            answer:
              'Admission when the working set can be measured — it prevents overcommitment at the door; PFF when demand drifts or measurement is dear; never the utilization dial.',
          },
          {
            q: 'Design your own one-week drill for this unit: split the material into keepers you re-derive and forgettables you only re-name, assign the load across seven days, and state what day 7 must prove. The solution figure draws our own calendar.',
            solution: [
              'Take the split first. Keepers — the translation walks with the EAT arithmetic (5,243 → 2,171, 9,828 → 4,996, 130 ns, 121 ns), the fit census with the 190-KB refusal and compaction’s 40 KB, the replacement census with the Belady pair (12, 15, 15; 12 on four; 9 versus 10), and the working set with the admission sum (peak 5 on Δ = 10). Forgettables — the names: the 50-percent rule, external versus internal as a pair of terms, the ASID, the dirty and reference bits, vfork, PFF’s threshold vocabulary.',
              'So assign the load: days 1, 2, 4 and 6 re-derive the keepers — one flagship per day; days 3 and 5 drill the names once each, which is all a forgettable asks.',
              'Now space the returns: every keeper is met at least twice in the week (day 7 returns all of them), and no day carries more than one re-derivation — alternated, not stacked.',
              'Check day 7: the full ten-question ladder again, cold and unaided, graded against the same bar — L1 verbatim, L2 walked with every state named, one L3 defended in full sentences.',
              'Hence the calendar in the figure: day 1 the translation walks, day 2 the fit census, day 3 the vocabulary, day 4 the replacement census, day 5 the fault-family names, day 6 the working set and the loop, day 7 the ladder.',
            ],
            answer:
              'A week with keepers re-derived on days 1, 2, 4 and 6, names drilled once on days 3 and 5, and day 7 re-running the ten-question ladder cold.',
            figures: [
              {
                caption:
                  'Our own one-week drill calendar: seven day cards alternating keepers — re-derived cold — with forgettables, whose names are drilled once; day 7 re-runs the full ten-question ladder under the same bar.',
                svg: os6RWeekPlanSvg(),
              },
            ],
          },
          {
            q: 'Compose your own ten-question self-test ladder for a study partner: map each question to a rung and a seat, set the bar for each rung, and check that all four seats appear at least twice. The solution figure is our ledger, read as the composition rubric.',
            solution: [
              'Take the rung counts first: four L1 recalls, four L2 cold walks, two L3 defenses — the ratio that makes a ladder honest rather than uniform.',
              'So map the seats: L1 — the relocation pair (6.1), the table census (6.2), the seven-step walk (6.3), the working set (6.4); L2 — the 55-KB placement, the EAT at two hit ratios, the Belady audit, the deadly feedback; L3 — copy-on-write defended, and one whole-unit trade defended.',
              'Now set the bar per rung: L1 is verbatim or not at all; L2 is walked cold with every state named; L3 is defended in full sentences with the refused alternative priced.',
              'Check the coverage: 6.1 appears in questions 1 and 5; 6.2 in 2 and 6; 6.3 in 3, 7 and 9; 6.4 in 4 and 8; and the whole unit in 10 — every seat at least twice.',
              'Hence the ledger in the figure: ten rows, three rungs, one bar — the rubric your partner grades against and the map your failure addresses.',
            ],
            answer:
              'Four L1 recalls, four L2 cold walks, two L3 defenses; every seat at least twice; the bar: verbatim, cold, defended.',
            figures: [
              {
                caption:
                  'The self-test ledger as the composition rubric: ten rows — four L1 recalls, four L2 cold walks, two L3 defenses — each tagged to its seat, with the bar on the right naming what ownership means on that rung.',
                svg: os6RSelfTestLedgerSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 6.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson6R: Lesson = {
  id: 'os-unit-6-completion-review',
  number: '6.R',
  title: 'Unit 6 Completion Review',
  concepts: ['the unit census: four seats, four engine-verified flagships', 'the concept map: the address space to the MMU to the disease to the cure to the census to the admission', 'the three bloodlines: translation, illusion, control', 'the honest trades recap: first versus best, table depth, hit ratio, anomaly ownership', 'the self-test ladder with worked answers', 'the drill week and the doorstep to file systems'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a design choice', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
  prerequisites: ['os-contiguous-allocation-disease', 'os-paging-translation-walked', 'os-virtual-memory-replacement-census', 'os-thrashing-working-sets'],
  sources: ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks6Ra, ...blocks6Rb, ...blocks6Rc],
}
