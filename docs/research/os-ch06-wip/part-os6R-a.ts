import type { Block } from '../../../src/data/library/types'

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
    `<text x="${cx}" y="${yTop}" text-anchor="middle" fill="#166534" font-size="10" font-weight="700" ${halo}>${l1}</text>` +
    `<text x="${cx}" y="${yTop + 13}" text-anchor="middle" fill="#166534" font-size="10" font-weight="700" ${halo}>${l2}</text>`
  const island = (
    x: number,
    fill: string,
    title: string,
    lines: string[],
    stamp: string,
  ): string => {
    let s = `<rect x="${x}" y="92" width="252" height="288" rx="10" fill="${fill}" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${x + 126}" y="116" text-anchor="middle" fill="#166534" font-size="12" font-weight="700" ${halo}>${title}</text>`
    s += `<line x1="${x + 12}" y1="128" x2="${x + 240}" y2="128" stroke="#fcd34d" stroke-width="1"/>`
    lines.forEach((ln, i) => {
      s += `<text x="${x + 126}" y="${148 + i * 18}" text-anchor="middle" fill="#166534" font-size="10" ${halo}>${ln}</text>`
    })
    s += `<text x="${x + 126}" y="${152 + lines.length * 18}" text-anchor="middle" fill="#ea580c" font-size="10.5" font-weight="700" ${halo}>${stamp}</text>`
    return s
  }
  return `<svg viewBox="0 0 1500 500" role="img" aria-label="Unit 6 as one chain: chapter 2's address-space promise and chapter 5's priced resources enter at seat 6.1, the contiguous disease; the demand-removed bridge carries 6.1 to seat 6.2, the translation walked; the trap-inherited bridge carries 6.2 to seat 6.3, the replacement census; the frames-contested bridge carries 6.3 to seat 6.4, thrashing; and the backing store comes due in chapter 7, File Systems and I/O. Island numbers: 6.1 relocation 730 to 4,826 and 500 to 4,596, the 55-KB request first 180 best 270 worst 180, 190 KB free against a 100-KB refusal, compaction moves 40 KB; 6.2 the two walks 5,243 to 2,171 and 9,828 to 4,996, the census of 1,048,576 entries in 4 MB, the TLB at 130 and 121 ns; 6.3 the string on three frames FIFO 12 LRU 15 clock 15, LRU 12 on four, Belady 9 versus 10, copy-on-write; 6.4 the working-set peak of 5 on the Δ = 10 trace, the deadly feedback, the admission sum, PFF." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="70" cy="60" r="2"/><circle cx="220" cy="430" r="2"/><circle cx="470" cy="66" r="2"/><circle cx="700" cy="452" r="2"/><circle cx="960" cy="58" r="2"/><circle cx="1180" cy="446" r="2"/><circle cx="1460" cy="70" r="2"/><circle cx="1300" cy="60" r="2"/><circle cx="340" cy="452" r="2"/><circle cx="860" cy="60" r="2"/><circle cx="600" cy="450" r="2"/><circle cx="1100" cy="456" r="2"/>
  </g>
  <text x="750" y="26" text-anchor="middle" fill="#0d9488" font-size="13.5" font-weight="700">unit 6 as one chain — four seats, the bridges named, the handoff ahead</text>
  <text x="750" y="46" text-anchor="middle" fill="#65a30d" font-size="11.5">every number on this map is engine-verified: recite the chain, then rebuild each flagship cold</text>
  <rect x="16" y="150" width="140" height="180" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="86" y="172" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="700" ${halo}>the inheritance</text>
  <line x1="26" y1="182" x2="146" y2="182" stroke="#fcd34d" stroke-width="1"/>
  <text x="86" y="204" text-anchor="middle" fill="#166534" font-size="10" ${halo}>ch. 2 promised</text>
  <text x="86" y="222" text-anchor="middle" fill="#166534" font-size="10" ${halo}>each process a</text>
  <text x="86" y="240" text-anchor="middle" fill="#166534" font-size="10" ${halo}>private flat space</text>
  <text x="86" y="262" text-anchor="middle" fill="#166534" font-size="10" ${halo}>ch. 5 priced</text>
  <text x="86" y="280" text-anchor="middle" fill="#166534" font-size="10" ${halo}>every grant —</text>
  <text x="86" y="298" text-anchor="middle" fill="#166534" font-size="10" ${halo}>memory is next,</text>
  <text x="86" y="316" text-anchor="middle" fill="#166534" font-size="10" ${halo}>and ch. 3 watches</text>
  ${gapArrow(156, 236, 236)}
  ${bridge(196, 206, 'the promise', 'priced')}
  ${island(236, '#fef3c7', '6.1 · the contiguous disease', [
    'the adder and the guard:',
    'base 4,096 · limit 1,024',
    '730 → 4,826 · 500 → 4,596',
    '55 KB: first 180 · best 270 · worst 180',
    '190 KB free — the 100-KB refusal',
    'compaction moves 40 KB, rebuilds 190',
  ], 'memory was there — the run was not')}
  ${gapArrow(488, 568, 236)}
  ${bridge(528, 206, 'the demand', 'removed')}
  ${island(568, '#ffedd5', '6.2 · the translation walked', [
    'split · look up · re-glue',
    '5,243 → p 5, d 123 → f 2 → 2,171',
    '9,828 → p 9, d 900 → f 4 → 4,996',
    'the census: 2²⁰ = 1,048,576 entries',
    '× 4 B = 4 MB — the two-level split',
    'TLB: 130 ns at 90% · 121 ns at 99%',
  ], 'the offset never changes')}
  ${gapArrow(820, 900, 236)}
  ${bridge(860, 206, 'the trap', 'inherited')}
  ${island(900, '#fef3c7', '6.3 · the replacement census', [
    'the string: 2,5,3,1,4,2,5,1,3,4,',
    '1,2,3,5,4,2 — on three frames',
    'FIFO 12 · LRU 15 · clock 15',
    'LRU falls to 12 on four frames',
    'Belady: FIFO 9 vs 10 — not a stack',
    'copy-on-write: 1-GB fork, one page',
  ], 'the walk ends in a restart')}
  ${gapArrow(1152, 1232, 236)}
  ${bridge(1192, 206, 'the frames', 'contested')}
  ${island(1232, '#ffedd5', '6.4 · thrashing', [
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
  <rect x="1232" y="404" width="252" height="84" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="1358" y="426" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="700" ${halo}>ch. 7 · File Systems and I/O</text>
  <text x="1358" y="446" text-anchor="middle" fill="#166534" font-size="10" ${halo}>the backing store comes due:</text>
  <text x="1358" y="462" text-anchor="middle" fill="#166534" font-size="10" ${halo}>swap space · written-back pages ·</text>
  <text x="1358" y="478" text-anchor="middle" fill="#166534" font-size="10" ${halo}>the file side of every page</text>
  <text x="16" y="478" fill="#0f766e" font-size="11" font-style="italic">read left to right: the disease, the walk, the census, the loop — one unit, four flagships</text>
</svg>`
}

export const blocks6Ra: Block[] = [
  {
    kind: 'para',
    text: 'A unit review has one honest job: to make sure the four lessons you just read come back to you as one thing. Unit 6 priced memory — the biggest and most finely sliced prize an operating system manages — and it did so in four movements that lean on each other more tightly than any unit so far. Lesson 6.1 diagnosed the disease of demanding contiguity and priced its only cure; 6.2 built the translation machinery that removed the demand itself; 6.3 let the resident set shrink until absence became a serviced event and billed fork by damage rather than by size; 6.4 governed the frame budget when several processes contested it, and named the feedback loop that punishes pretending the budget away. This lesson closes the ring: recite the census, walk the concept map, trace the three bloodlines, reckon the honest trades, climb the self-test ladder, lay out the drill week, and stand at the door of chapter 7.',
  },
  {
    kind: 'para',
    text: 'Start with a warning about how to read what follows, because a review tempts you to recognize rather than to own. Every number in this lesson is engine-verified — the same pin table that graded the four seats’ own witnesses grades the recitations here — and the numbers are quoted exactly: the relocation walk 730 → 4,826 and 500 → 4,596; the fit policies separated on the 55-KB request — first → 180, best → 270, worst → 180; the 190-KB-free-yet-100-KB-refused witness; the two translation witnesses 5,243 → 2,171 and 9,828 → 4,996; the table census of 1,048,576 entries in 4 MB; the effective access times 130 ns at 90% and 121 ns at 99%; the replacement counts FIFO 12, LRU 15, clock 15, with LRU 12 on four frames; the Belady pair at 9 versus 10; the working-set peak of 5 on the Δ = 10 trace. Treat each of them as a fact you can rebuild from nothing, not a string you would recognize on a flashcard.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Recite the four seats’ engine-verified flagships — the witnesses, quoted exactly, rebuilt cold.',
      'Walk the concept map: one chain from chapter 2’s address-space promise to chapter 7’s file systems, every bridge named.',
      'Trace the three bloodlines — TRANSLATION, ILLUSION, CONTROL — across all four seats, and file every fact on its line.',
      'Reckon the unit’s honest trades: the placement trade, the translation trade, the laziness trade, the degree trade — each deal beside its bill.',
      'Climb the ten-question self-test ladder — L1 verbatim, L2 cold, L3 defended — and grade yourself against honest keys.',
      'Lay out the one-week drill — keepers re-derived, forgettables re-named — and stand at the doorstep of chapter 7.',
    ],
  },
  { kind: 'heading', text: 'The Unit Census: Four Seats, Four Flagships' },
  {
    kind: 'para',
    text: 'Why numbers first? Because in this unit the ideas live in their witnesses. Contiguity is not an abstraction — it is three holes totalling 190 KB refusing a 100-KB request while every policy shrugs. Translation is not a metaphor — it is 5,243 splitting into page 5 and offset 123 and reassembling as 2,171. Thrashing is not a mood — it is a working-set demand of 5 pages met by fewer frames than that, wrapped in a feedback loop that reads its own symptom as a cure. Recite the census and you hold the unit’s skeleton; the prose of four lessons then has somewhere to hang.',
  },
  {
    kind: 'table',
    caption: 'The unit census — the four flagships as the engine verified them.',
    head: ['Seat', 'The flagship, exactly as the engine verified it'],
    rows: [
      [
        '6.1 · the contiguous disease',
        'Relocation with base 4,096 and limit 1,024: logical 730 → 4,826, logical 500 → 4,596, and logical 1,024 fails the strict guard and traps. The fit policies separated on the 55-KB request — first → 180 (25 KB left), best → 270 (5 KB left), worst → 180 (25 KB left). The witness: 190 KB free, yet a 100-KB request refused. Compaction moves 30 + 10 = 40 KB to rebuild one 190-KB hole.',
      ],
      [
        '6.2 · the translation walked',
        '5,243 → page 5, offset 123 → frame 2 → 2,171; 9,828 → page 9, offset 900 → frame 4 → 4,996; the offset never changes. The table census: 2²⁰ = 1,048,576 entries × 4 B = 4 MB, answered by the two-level split (1,024-entry outer page, 4-KB inner tables). The TLB arithmetic: a hit pays 120 ns, a miss 220 ns, so EAT is 130 ns at 90% and 121 ns at 99%, against 100 ns unpaged.',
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
    text: 'Read the four flagships as one story and the unit stops being a pile of mechanisms. A process wants one unbroken run of memory, and the demand itself is the disease (6.1). Cut both sides into same-size pieces and the disease dies by construction — at the price of translating every single access (6.2). Once pages are independent units, nothing forces all of them to be present, so absence itself becomes a trap-and-service event, and eviction becomes a policy with a census (6.3). And once several processes share a fixed pile of frames, the real question is budgetary — whose pages, how many — and overcommitting the budget does not slow the machine down gently; it makes it thrash (6.4). Four seats, one escalation.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Recite seat 6.1 — the walk, the three readings, the witness.',
    steps: [
      'Take the MMU’s first act: a base register at 4,096 and a limit register at 1,024 — one adder, one strict guard, the whole machine.',
      'So land the two witnesses: logical 730 passes the guard (730 < 1,024) and reaches 4,096 + 730 = 4,826; logical 500 reaches 4,096 + 500 = 4,596; and logical 1,024 fails the strict test — 1,024 < 1,024 is false — so it traps as a fatal addressing error, never touching memory.',
      'Now the hole census: free holes of 50 KB at offset 100, 80 KB at 180 and 60 KB at 270, sitting between used blocks of 100, 30 and 10 KB.',
      'Check the 55-KB request against all three policies: first fit scans in offset order — 50 fails, so the hole at 180 is taken first, with 80 − 55 = 25 KB left; best fit takes the smallest hole that fits — the 60 at 270 — and leaves a 5-KB sliver; worst fit takes the largest, the 80 at 180, with 25 KB left.',
      'Hence the witness: 50 + 80 + 60 = 190 KB of free memory, yet a 100-KB request is refused by every policy, because the largest single hole is 80 KB. The memory is there; the contiguity is not.',
    ],
    answer:
      '730 → 4,826 and 500 → 4,596; the fits separate on 55 KB — first 180, best 270, worst 180; 190 KB free, 100 KB refused; compaction moves 30 + 10 = 40 KB to rebuild one 190-KB hole.',
  },
  {
    kind: 'para',
    text: 'The flagship carried a diagnosis, and the diagnosis is worth restating in one breath. The three fit policies never disagreed about the disease — they read the same hole list three ways, and all three were eventually defeated by scattering. The empirical 50-percent rule — named, not derived — says first fit statistically loses about 0.5N blocks’ worth of memory to fragmentation, as much as a third unusable. Compaction is the only repair at this level, and it is honest about its price: on our census map it must move 30 + 10 = 40 KB of used blocks to rebuild one 190-KB hole, and it is legal only because the MMU relocates every address at run time — a moved process is simply a process with a new register value. The structural verdict that closed the seat: the cure that survives is not cleverer shuffling of contiguous blocks but the removal of the contiguity demand itself.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Recite seat 6.2 — the two witnesses and the two bills.',
    steps: [
      'Take witness one: 5,243 = 5 × 1,024 + 123, so the address splits into page 5 and offset 123; the table maps page 5 → frame 2; the re-glue builds 2 × 1,024 + 123 = 2,171.',
      'So witness two: 9,828 = 9 × 1,024 + 900 — page 9, offset 900; frame 4; and 4 × 1,024 + 900 = 4,996. The offset never changes: split, look up, re-glue the same offset onto a different frame.',
      'Now the size bill: a 32-bit space on 4-KB pages holds 2²⁰ = 1,048,576 pages, and at 4 bytes an entry the flat table is 4 MB per process — too big to hold, which the two-level split answers: a 1,024-entry outer page (4 KB) pointing at 1,024-entry inner tables (4 KB each), most of them absent for a sparse process.',
      'Check the speed bill: with 20 ns to consult the TLB and 100 ns for a memory access, a hit pays 20 + 100 = 120 ns and a miss pays 20 + 100 + 100 = 220 ns; weighted, EAT = 0.9 × 120 + 0.1 × 220 = 130 ns at a 90% hit ratio, and 121 ns at 99% — against the 100 ns an unpaged access would pay.',
      'Hence the seat’s register: two walks, one census, two bills — each of them a one-line computation an examiner can re-dress in fresh numbers.',
    ],
    answer:
      '5,243 → 2,171 and 9,828 → 4,996 through the same table; 1,048,576 entries at 4 B is 4 MB flat; two levels shrink it; the TLB buys 130 ns at 90% and 121 ns at 99%.',
  },
  {
    kind: 'para',
    text: 'The two bills are the seat’s honest ledger. The size bill is answered by hierarchy: paging the page table keeps only the used branches of the map resident, exactly as the scheme itself keeps only the used pages of a process. The speed bill is answered by caching, and the arithmetic says the hit ratio is the whole game — at 90% the walk costs a 30 percent premium over raw memory, and at 99% the premium shrinks to about a fifth; locality, which 6.3 would soon measure as the working set, is what makes those ratios real rather than hoped for. And the seat’s parting gift deserves its echo: because translation is per-page and per-process, two page tables may point at the same frame, so one read-only copy of a shared library serves every process that links it — the private world and the physical one no longer need the same shape.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Recite seat 6.3 — the census, the warning, the billing.',
    steps: [
      'Take the string: 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 on three frames — sixteen references, five pages, one engine.',
      'So the census: FIFO faults 12, LRU 15, clock 15 — and give LRU a fourth frame and it falls to 12, the stack-algorithm guarantee that more frames can only help it.',
      'Now the warning pair: on the Belady string 2,4,6,8,2,4,7,2,4,6,8,7, FIFO faults 9 on three frames but 10 on four — more frames made it worse, which is possible because FIFO is not a stack algorithm; LRU and OPT are immune by construction.',
      'Check the mechanism beneath all of it: the seven-step fault walk — invalid reference, trap, kernel check, frame find, disk read, PTE update, restart — ends in a restart, never a signal; and copy-on-write bills the fork by damage, so the 1-GB address space whose child writes one page copies one page.',
      'Hence the seat’s verdict: the fault is a serviced event, the census grades the evictors, and Belady’s anomaly warns that only stack algorithms honor the intuition that more memory means fewer faults.',
    ],
    answer:
      'FIFO 12, LRU 15, clock 15 on three frames; LRU 12 on four; the Belady pair at 9 versus 10 for FIFO; the seven-step walk ends in a restart; copy-on-write copies exactly the damaged page.',
  },
  {
    kind: 'para',
    text: 'What made 6.3 more than a catalogue was the contract holding it together — the conspiracy of silence. The hardware half knows two moves, translate or trap; the software half quietly fetches whatever is missing and lets the faulting instruction run a second time; and the process is never told, because if programs had to know which pages were resident, every program would become a memory manager and the edifice would collapse. The cost structure is equally honest: an ordinary reference costs nanoseconds, a fault costs a disk access — milliseconds — so the effective-access-time composition is the honesty check that keeps the bet payable. And copy-on-write carried the unit’s most quotable inversion: cost tracks change, not declaration — the practical face of a chapter that prices memory by touch rather than by possession, exactly where chapter 5’s dedicated devices sit at the opposite pole.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recite seat 6.4 — the peak, the loop, the two cures.',
    steps: [
      'Take the measurement: with a working-set window of Δ = 10, count reference by reference the distinct pages seen in the last ten references — on our trace the count peaks at 5.',
      'So the admission arithmetic: a process thrashes when its resident set is smaller than its working set, so the system admits processes only while the sum of their working-set demands fits the frame count — and suspends the surplus, releasing their frames to the survivors.',
      'Now the deadly feedback, link by link: CPU utilization falls; the scheduler reads idle CPU as underload and admits more processes; each process now holds fewer frames; fault rates climb; the disk queue grows; the CPU idles more — and utilization falls further, feeding the very loop it was trying to cure.',
      'Check the two cures: working-set admission breaks the loop at the door — the sum must fit before anyone enters — and PFF, the page-fault frequency scheme, breaks it at the grant: faulting above the upper threshold says give this process frames, and falling below the lower threshold says frames may be taken back.',
      'Hence the seat’s register: peak 5 on Δ = 10, the admission sum against the frame count, and the fault-rate governor — the unit closes not with a faster evictor but with an honest budget.',
    ],
    answer:
      'The working-set peak is 5 on the Δ = 10 trace; admission proceeds only while the sum of demands fits the frames; the deadly feedback punishes overcommitment; PFF governs by fault-rate thresholds.',
  },
  {
    kind: 'para',
    text: 'Seat 6.4 deserves its reputation as the unit’s strange loop, in the full sense: the system slows down, the evidence of slowing is low CPU utilization, and the scheduler responds to that evidence by adding load — a self-amplifying cycle in which the cure is the disease. Notice the rhyme with chapter 5, because it is not an accident: the Banker refused unsafe grants by demanding declarations and auditing every request against them, and working-set admission refuses overcommitment by measuring demands and auditing the sum against the frames. Both chapters end the same way — with a budget enforced at the door, not a cleverer scramble inside. And notice what the cure is not: no replacement policy, however elegant, can conjure frames. LRU at 15 faults on our string was a census result; LRU on a machine that has overcommitted is just an orderly way to lose.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'the memory-management unit (MMU)',
        def: 'the hardware mapper between the addresses a CPU generates and the addresses memory sees; its simplest act is the base-and-limit pair — one adder, one guard — walked in 6.1 as 730 → 4,826 and 500 → 4,596.',
      },
      {
        term: 'external fragmentation',
        def: 'total free memory suffices for a request while no single hole does — the disease of contiguous allocation, witnessed as 190 KB free refusing a 100-KB request under every fit policy.',
      },
      {
        term: 'paging',
        def: 'the fixed-size cut on both sides — frames in physical memory, pages in the address space — so any free frame fits any page; external fragmentation dies by construction, and every access pays the translation.',
      },
      {
        term: 'translation look-aside buffer (TLB)',
        def: 'the cache of page-to-frame pairs that answers the walk’s speed bill; on our pinned timing a hit pays 120 ns and a miss 220 ns, so EAT is 130 ns at 90% and 121 ns at 99%.',
      },
      {
        term: 'demand paging',
        def: 'the lazy implementation of virtual memory — a page enters a frame only when some reference demands it; the page fault is the mechanism, and the seven-step walk ends in a restart.',
      },
      {
        term: 'copy-on-write',
        def: 'fork maps the child onto the parent’s pages read-only and defers all copying until a first write traps; a 1-GB address space whose child writes one page copies one page.',
      },
      {
        term: 'working set',
        def: 'the distinct pages a process references within the last Δ references — on our Δ = 10 trace the demand peaks at 5; the resident set must cover it or the process thrashes.',
      },
      {
        term: 'thrashing',
        def: 'paging that buys no progress: overcommitment past the admission sum drives the deadly feedback, and the cure is the budget — admission arithmetic and PFF — not a faster evictor.',
      },
    ],
  },
  { kind: 'heading', text: 'The Concept Map: One Honest Chain' },
  {
    kind: 'para',
    text: 'A map before a ladder, because testing is pointless if the material is still four separate drawers. The unit is one chain with named bridges, and the map below draws it end to end: the inheritance on the left, the four seats as islands, the handoff on the right. What the map adds that a table cannot is the direction of travel — each bridge is a demand removed or a question inherited — so when memory of a seat blurs, you can recover it from its neighbours rather than rereading it.',
  },
  {
    kind: 'figure',
    caption:
      'The unit map: chapter 2’s address-space promise and chapter 5’s priced resources enter at 6.1; the demand-removed bridge carries 6.1 to 6.2, where the fixed-size cut ends contiguity; the trap-inherited bridge carries 6.2 to 6.3, where the valid bit becomes the fault trigger; the frames-contested bridge carries 6.3 to 6.4, where replacement becomes allocation; and the backing store comes due in chapter 7. Every island carries its flagship numbers exactly as the engine verified them.',
    svg: os6RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the bridges one by one, because each names a real dependency. The entry bridge — the promise priced — is chapter 2 handing every process a private, flat address space and chapter 5 teaching the habit of pricing every grant; memory is the biggest grant of all. The bridge from 6.1 to 6.2 — the demand removed — is the unit’s pivot: once both sides are cut into same-size pieces, no free frame can be the wrong size, and the disease that killed contiguity dies by construction. The bridge from 6.2 to 6.3 — the trap inherited — is a single bit doing double duty: the valid bit that 6.2 used to mark legality becomes, under virtual memory, the fault trigger that lets absence be serviced. The bridge from 6.3 to 6.4 — the frames contested — is arithmetic, not mechanism: with several processes and a fixed pile of frames, the eviction question ("which page leaves this frame?") becomes an allocation question ("whose pages, and how many?"). And the exit bridge — the backing store comes due — is the contract chapter 7 inherits: every page 6.3 fetched and every page it wrote back lived on storage that file systems and I/O own.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chain is the unit, not the four titles',
    text: 'If you can narrate the five bridges from memory, you own the unit’s causal spine: a promise made (ch. 2), a disease diagnosed (6.1), a demand removed (6.2), an absence serviced (6.3), a budget governed (6.4), a store inherited (ch. 7). The seats’ individual mechanisms — fit policies, TLB lanes, replacement traces, threshold diagrams — are local furniture along that spine. When an exam question arrives, place it on the chain first and its scope is already half-decided.',
  },
]
