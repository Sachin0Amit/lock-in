import type { Block } from '../../../src/data/library/types'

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
    { y: 88, label: 'TRANSLATION', sub: 'maps every access', ink: '#166534', stroke: '#16a34a', fill: '#fef3c7' },
    { y: 208, label: 'ILLUSION', sub: 'keeps the promise', ink: '#0f766e', stroke: '#0d9488', fill: '#ffedd5' },
    { y: 328, label: 'CONTROL', sub: 'budgets the frames', ink: '#166534', stroke: '#d97706', fill: '#fef3c7' },
  ]
  let grid = ''
  rows.forEach((r) => {
    grid += `<text x="66" y="${r.y + 50}" text-anchor="middle" fill="${r.ink}" font-size="11" font-weight="700" ${halo}>${r.label}</text>`
    grid += `<text x="66" y="${r.y + 66}" text-anchor="middle" fill="#65a30d" font-size="9.5" ${halo}>${r.sub}</text>`
    for (let c = 0; c < 3; c++) grid += link(c, r.y, r.stroke)
  })
  return `<svg viewBox="0 0 930 496" role="img" aria-label="The three bloodlines as a grid: four seat columns — 6.1 contiguous, 6.2 paging, 6.3 virtual memory, 6.4 thrashing — crossed by three rows. The TRANSLATION row runs the adder and the guard, the split-look-up-re-glue walks, the fault's interruption and restart, and policy's refusal to touch the walk. The ILLUSION row runs the failed unbroken run, the scattered private world, the resident set with copy-on-write, and the overcommit that breaks the promise. The CONTROL row runs the one hole list read three ways, the free-frame list, the eviction census FIFO 12 LRU 15 clock 15 with Belady 9 versus 10, and the working set with the admission sum and PFF." ${font}>
  <text x="465" y="26" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the three bloodlines — three lines across four seats</text>
  <text x="465" y="44" text-anchor="middle" fill="#65a30d" font-size="11">TRANSLATION maps every access · ILLUSION keeps the private world · CONTROL budgets the frames</text>
  ${heads
    .map(
      (h, i) =>
        `<text x="${colCx[i]}" y="74" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700" ${halo}>${h}</text>`,
    )
    .join('')}
  ${grid}
  ${chip(0, 88, '#fef3c7', '#16a34a', '#166534', ['the adder and the guard', 'base 4,096 · limit 1,024', '730 → 4,826 · 500 → 4,596'])}
  ${chip(1, 88, '#fef3c7', '#16a34a', '#166534', ['split · look up · re-glue', '5,243 → 2,171 · 9,828 → 4,996', 'two levels · TLB 130 / 121 ns'])}
  ${chip(2, 88, '#fef3c7', '#16a34a', '#166534', ['the walk never changes', 'the fault interrupts it —', 'the restart resumes it'])}
  ${chip(3, 88, '#fef3c7', '#16a34a', '#166534', ['policy never touches it', 'it only decides which pages', 'sit in frames at all'])}
  ${chip(0, 208, '#ffedd5', '#0d9488', '#0f766e', ['one unbroken run —', 'the promise that failed', 'the 190-KB witness'])}
  ${chip(1, 208, '#ffedd5', '#0d9488', '#0f766e', ['the private world, scattered', 'any frame holds any page', 'sharing made affordable'])}
  ${chip(2, 208, '#ffedd5', '#0d9488', '#0f766e', ['the resident set shrinks', 'absence is serviced, not fatal', 'copy-on-write bills the change'])}
  ${chip(3, 208, '#ffedd5', '#0d9488', '#0f766e', ['the promise must stay cheap', 'overcommit breaks it —', 'the feedback feeds itself'])}
  ${chip(0, 328, '#fef3c7', '#d97706', '#166534', ['one hole list, three readings', 'first 180 · best 270 · worst 180', 'then the 100-KB refusal'])}
  ${chip(1, 328, '#fef3c7', '#d97706', '#166534', ['the free-frame list', 'take the next frame', 'placement becomes bookkeeping'])}
  ${chip(2, 328, '#fef3c7', '#d97706', '#166534', ['the eviction census', 'FIFO 12 · LRU 15 · clock 15', 'LRU 12 on four · Belady 9 vs 10'])}
  ${chip(3, 328, '#fef3c7', '#d97706', '#166534', ['the working set: peak 5 (Δ = 10)', 'the admission sum vs the frames', 'PFF — the fault-rate governor'])}
  <text x="465" y="462" text-anchor="middle" fill="#166534" font-size="11.5" ${halo}>trace any one line across the four columns and the unit reads as one story</text>
  <text x="465" y="478" text-anchor="middle" fill="#65a30d" font-size="11">the numbers on every chip are the census you must recite cold</text>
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
    let s = `<rect x="${x}" y="${y}" width="408" height="240" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${x + 16}" y="${y + 26}" fill="#166534" font-size="12.5" font-weight="700" ${halo}>${title}</text>`
    s += `<text x="${x + 392}" y="${y + 26}" text-anchor="end" fill="#0f766e" font-size="10.5" ${halo}>${tag}</text>`
    s += `<rect x="${x + 12}" y="${y + 40}" width="188" height="186" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.2"/>`
    s += `<text x="${x + 106}" y="${y + 60}" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>you get</text>`
    s += `<rect x="${x + 208}" y="${y + 40}" width="188" height="186" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>`
    s += `<text x="${x + 302}" y="${y + 60}" text-anchor="middle" fill="#ea580c" font-size="10.5" font-weight="700" ${halo}>you pay</text>`
    deal.forEach((ln, i) => {
      if (ln !== '')
        s += `<text x="${x + 106}" y="${y + 82 + i * 16.5}" text-anchor="middle" fill="#166534" font-size="10" ${halo}>${ln}</text>`
    })
    bill.forEach((ln, i) => {
      if (ln !== '')
        s += `<text x="${x + 302}" y="${y + 82 + i * 16.5}" text-anchor="middle" fill="#166534" font-size="10" ${halo}>${ln}</text>`
    })
    return s
  }
  return `<svg viewBox="0 0 880 600" role="img" aria-label="The honest trades recap as four cards, each with a deal panel and a bill panel. The placement trade, seats 6.1 to 6.2: you get any-free-frame-fits and compaction made unnecessary; you pay translation on every access. The translation trade, seat 6.2: you get the two-level split and the TLB at 130 ns and 121 ns; you pay a flat census of 1,048,576 entries and a 220-ns miss lane. The laziness trade, seat 6.3: you get pages priced by touch, the 1-GB fork that writes one page copies one page; you pay a fault that costs a disk access. The degree trade, seat 6.4: you get higher utilization while every working set fits, peak 5 on Δ = 10; you pay the deadly feedback past the admission sum, governed by admission and PFF." ${font}>
  <text x="440" y="26" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the honest trades recap — what each seat paid, and what it bought</text>
  <text x="440" y="44" text-anchor="middle" fill="#65a30d" font-size="11">four trades, none of them free — recite the deal beside the bill</text>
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
  <text x="440" y="586" text-anchor="middle" fill="#0f766e" font-size="11.5" font-style="italic">every trade has a flip condition — know it, and you know when to take the other side</text>
</svg>`
}

export const blocks6Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: 'A four-seat unit holds dozens of names, but only a handful of load-bearing ideas — and the load-bearing ones run its full length. We call them bloodlines because they behave like inheritance: each seat receives them, uses them, and passes them on changed. The **TRANSLATION** line carries the machinery that maps every address from the process’s world to the machine’s. The **ILLUSION** line carries the promise that machinery maintains — a private, flat, always-present memory that never really exists. The **CONTROL** line carries the budget — who gets which frames, and how many. File every fact in the unit on exactly one of these lines and the unit’s apparent bulk collapses into three stories you can tell separately and braid together.',
  },
  {
    kind: 'para',
    text: 'The TRANSLATION line begins with the adder and the guard — base 4,096, limit 1,024, and the walk 730 → 4,826 that made the smallest possible MMU concrete. It thickens in 6.2 into the page-table walk: split 5,243 into page 5 and offset 123, look up frame 2, re-glue 2,171 — with the two-level split answering the census of 1,048,576 entries and 4 MB, and the TLB answering the walk’s speed bill at 130 ns and 121 ns. Then the line’s invariant, worth saying aloud: the walk itself never changes again. In 6.3 the fault interrupts it and the restart resumes it, mid-instruction, without the process ever learning; in 6.4 no policy touches it at all — policy only decides which pages happen to sit in frames for it to translate.',
  },
  {
    kind: 'para',
    text: 'The ILLUSION line is the promise of chapter 2 finally kept — and its whole career is a set of increasingly clever ways to keep it cheaply. Seat 6.1 took the promise literally, one unbroken run of memory per process, and the witness convicted the literal reading: 190 KB free, a 100-KB request refused. Seat 6.2 made the promise affordable: pages scattered across whatever frames were free, one read-only library copy serving many processes, each of which believes it owns that code privately. Seat 6.3 made the promise elastic: the resident set shrinks below the address space, absence is serviced by the seven-step walk, and the process still believes every page was always there — the conspiracy of silence that copy-on-write extends by billing a 1-GB fork for the one page its child damages. Seat 6.4 found the promise’s budget: the illusion is cheap only while overcommitment stays inside the admission sum, and past that line the maintained smile becomes thrashing.',
  },
  {
    kind: 'para',
    text: 'The CONTROL line asks one question in four costumes: who gets which frames, and how many? In 6.1 it wears the hole list — one list, three readings, and on our 55-KB request first fit took 180, best fit 270, worst fit 180, before the 100-KB refusal exposed them all. In 6.2 it becomes the free-frame list, and the whole science of placement evaporates into take-the-next-frame bookkeeping. In 6.3 it becomes the eviction census — FIFO 12, LRU 15, clock 15 on three frames, LRU 12 on four, with Belady’s 9-versus-10 warning that only stack algorithms honor more-frames-help. In 6.4 it becomes the working set — the census peak of 5 on the Δ = 10 trace — with the admission sum and PFF as the governors. Same question, sharpened each seat.',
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
    text: 'The GATE CSE and UGC NET operating-systems lines reward this filing habit directly. Translation-line questions want arithmetic — the split, the re-glue, the weighted access time — and they are answered in one line each. Illusion-line questions want the maintained-promise story — the seven-step walk ending in a restart, copy-on-write’s billing, the transparency contract — and they punish option text that turns a fault into a failure. Control-line questions want the census and the budget — the fault counts, the Belady direction, the admission sum — and they punish the belief that any eviction policy can conjure frames. File the question on its bloodline and the answer’s shape is decided before its arithmetic begins.',
  },
  { kind: 'heading', text: 'The Honest Trades Recap' },
  {
    kind: 'para',
    text: 'A unit that trades honestly is a unit you can defend in an interview, because you can state what each mechanism cost and not merely what it does. The unit made four trades, all with its eyes open, and the figure below sets each deal beside its bill. Two of the trades were structural — contiguity given up for translation, placement given up for bookkeeping — and two were budgetary — eager loading given up for lazy pricing, raw multiprogramming given up for governed admission. Read the four cards left to right and you are reading the unit’s own biography.',
  },
  {
    kind: 'figure',
    caption:
      'The honest trades recap as four cards, each with a deal panel (you get) and a bill panel (you pay): the placement trade from 6.1 to 6.2 — any free frame fits any page, at the price of translating every access; the translation trade of 6.2 — the two-level split and the TLB at 130 ns and 121 ns, paid for by a flat census of 1,048,576 entries and a 220-ns miss lane; the laziness trade of 6.3 — pages priced by touch and the 1-GB fork that writes one page copying one page, paid for by faults that cost a disk access; the degree trade of 6.4 — utilization that pays while every working set fits, past which the deadly feedback takes over and only admission and PFF govern.',
    svg: os6RTradesQuadrantSvg(),
  },
  {
    kind: 'para',
    text: 'The placement trade is the pivot of the whole unit, so state it exactly. What 6.2 gave up was not a policy but a demand — the demand that a process occupy one unbroken run of physical memory — and with the demand gone, external fragmentation died by construction: no free frame can ever be the wrong size, which is why the 190-KB witness becomes structurally impossible rather than merely patched. What 6.2 accepted in exchange is a per-access tax: every reference must now be split, looked up, and re-glued before it touches RAM. The translation trade is that tax being renegotiated twice. The size bill — 1,048,576 entries at 4 bytes is 4 MB per process — is answered by paging the page itself into two levels, a 1,024-entry outer page pointing at 4-KB inner tables, most of them absent for a sparse process. The speed bill is answered by caching, and its arithmetic is the unit’s most repeat-marked one-liner.',
  },
  {
    kind: 'formula',
    name: 'The effective access time',
    latex: 'EAT = h \\cdot t_{hit} + (1 - h) \\cdot t_{miss}',
    note: 'With the seat’s pinned timing — 20 ns to consult the TLB, 100 ns for a memory access — a hit pays 20 + 100 = 120 ns and a miss pays 20 + 100 + 100 = 220 ns, so EAT = 130 ns at h = 0.90 and 121 ns at h = 0.99, against the 100 ns an unpaged access would pay. The hit ratio, which locality delivers, is the whole game.',
  },
  {
    kind: 'para',
    text: 'The laziness trade inverted the unit’s economics. Before it, a page cost what it was declared to be; after it, a page costs what is done to it — a never-referenced page occupies nothing, and the 1-GB fork whose child writes one page copies one page, the bill following the damage instead of the declaration. The price of that inversion is a fault: when laziness’s promise comes due, the missing page costs a disk access — milliseconds where an ordinary reference costs nanoseconds — so the bet pays only while locality keeps faults rare, which is exactly why 6.4 measures locality as the working set rather than hoping for it. The degree trade, finally, is the unit’s political economy: multiprogramming raises utilization while every admitted working set fits in the frame count, and one process past that line, the deadly feedback converts extra load into less progress. The governor is a budget — admit to the sum, or rule by fault rate — and its inequality deserves a card of its own.',
  },
  {
    kind: 'formula',
    name: 'The admission inequality',
    latex: '\\sum_{i \\,\\in\\, \\mathrm{admitted}} |WS_i| \\;\\le\\; m',
    note: 'Working-set admission lets a process in only while the sum of the admitted working sets fits the frame count m. On our Δ = 10 trace a single process demands at most 5 pages; suspend the surplus processes rather than squeezing everyone — no eviction policy can make the inequality false.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The four tempting simplifications',
    text: 'Each of these sentences is false, and each fails on a number you now own. "Best fit is best" — on our census it was best fit that left the 5-KB sliver, too small to serve anyone; the name is a policy, not a verdict. "The TLB makes translation free" — 130 ns at a 90% hit ratio is a 30 percent premium over raw memory, not zero. "More frames always mean fewer faults" — Belady’s pair says otherwise: FIFO faults 9 on three frames and 10 on four, because it is not a stack algorithm. "LRU fixes thrashing" — no eviction rule can conjure frames; when the admission inequality fails, the cure is the budget, not the evictor.',
  },
  {
    kind: 'para',
    text: 'Trades recited, the map walked, the census owned — the unit now asks the only question that matters: what can you actually produce, cold, on a blank page? Recognition is cheap; every reader recognizes these numbers by now, and recognition is exactly what an examination does not accept. The self-test ladder in the next section is the honest instrument: ten questions on three rungs, each tagged to its seat, graded against keys that name the standard rather than the mood.',
  },
]
