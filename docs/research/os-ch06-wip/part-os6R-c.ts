import type { Block } from '../../../src/data/library/types'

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
  const rungInk = (r: string): string => (r === 'L1' ? '#0f766e' : r === 'L2' ? '#d97706' : '#ea580c')
  const rungFill = (r: string): string => (r === 'L2' ? '#ffedd5' : '#fef3c7')
  let body = ''
  rows.forEach((r, i) => {
    const y = 78 + i * 40
    body += `<rect x="24" y="${y}" width="832" height="36" rx="6" fill="${rungFill(r.rung)}" stroke="#fcd34d" stroke-width="1"/>`
    body += `<circle cx="42" cy="${y + 18}" r="10" fill="#ea580c"/>`
    body += `<text x="42" y="${y + 22}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${r.q}</text>`
    body += `<text x="80" y="${y + 22}" text-anchor="middle" fill="${rungInk(r.rung)}" font-size="10.5" font-weight="700" ${halo}>${r.rung}</text>`
    body += `<text x="152" y="${y + 22}" text-anchor="middle" fill="#0f766e" font-size="10.5" ${halo}>${r.seat}</text>`
    body += `<text x="210" y="${y + 22}" fill="#166534" font-size="10.5" ${halo}>${r.text}</text>`
    body += `<rect x="724" y="${y + 8}" width="120" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="${rungInk(r.rung)}" stroke-width="1.2"/>`
    body += `<text x="784" y="${y + 22}" text-anchor="middle" fill="${rungInk(r.rung)}" font-size="10" font-weight="700" ${halo}>${r.bar}</text>`
  })
  return `<svg viewBox="0 0 880 540" role="img" aria-label="The self-test ledger: ten rows — four L1 recall questions on the relocation walk, the table census, the seven-step fault walk and the working set; four L2 cold-walk questions on the 55-KB placement, the TLB effective access time, the Belady audit and the deadly feedback; two L3 defenses on copy-on-write and the unit's most load-bearing trade — each row tagged to its seat, with the bar on the right: L1 verbatim, L2 cold walk, L3 defended." ${font}>
  <text x="440" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the self-test ledger — ten questions, three rungs, one bar</text>
  <text x="440" y="42" text-anchor="middle" fill="#65a30d" font-size="11">four L1 recalls · four L2 cold walks · two L3 defenses — every question tagged to its seat</text>
  <text x="42" y="66" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>Q</text>
  <text x="80" y="66" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>rung</text>
  <text x="152" y="66" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>seat</text>
  <text x="210" y="66" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>the question, in one line</text>
  <text x="784" y="66" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>the bar</text>
  ${body}
  <text x="440" y="500" text-anchor="middle" fill="#166534" font-size="11.5" ${halo}>the bar: L1 verbatim or not at all · L2 walked cold, every state named · L3 defended in full sentences</text>
  <text x="440" y="518" text-anchor="middle" fill="#65a30d" font-size="11">a failure is not a grade — it is an address: the seat to return to</text>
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
    const fill = d.keeper ? '#fef3c7' : '#ffedd5'
    const chipStroke = d.keeper ? '#0f766e' : '#d97706'
    const chipText = d.keeper ? 'KEEPER' : 'FORGETTABLE'
    body += `
  <rect x="${x}" y="70" width="98" height="210" rx="10" fill="${fill}" stroke="#16a34a" stroke-width="1.4"/>
  <text x="${cx}" y="92" font-size="12" font-weight="700" fill="#166534" text-anchor="middle" ${halo}>${d.title}</text>
  <g font-size="10" fill="#0f766e" text-anchor="middle" ${halo}>
    <text x="${cx}" y="118">${d.lines[0]}</text>
    <text x="${cx}" y="134">${d.lines[1]}</text>
    <text x="${cx}" y="150">${d.lines[2]}</text>
    <text x="${cx}" y="166">${d.lines[3]}</text>
    <text x="${cx}" y="182">${d.lines[4]}</text>
  </g>
  <rect x="${x + 12}" y="240" width="74" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
  <text x="${cx}" y="254" font-size="10" font-weight="700" fill="${chipStroke}" text-anchor="middle" ${halo}>${chipText}</text>`
  })
  return `<svg viewBox="0 0 770 360" role="img" aria-label="The one-week drill calendar: seven day cards — day 1 the translation walks cold with the EAT arithmetic; day 2 the fit census with the 190-KB refusal; day 3 the vocabulary drill; day 4 the replacement census with the Belady pair; day 5 the fault-family names; day 6 the working set with the admission sum and the deadly feedback; day 7 the full ten-question ladder. Keepers are re-derived cold; forgettables are drilled by name once." ${font}>
  <text x="385" y="44" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle" ${halo}>THE ONE-WEEK DRILL — keepers re-derived, forgettables only re-named</text>${body}
  <rect x="60" y="312" width="90" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="#0f766e" stroke-width="1.2"/>
  <text x="105" y="326" font-size="10" font-weight="700" fill="#0f766e" text-anchor="middle" ${halo}>KEEPER</text>
  <text x="162" y="326" font-size="10.5" fill="#166534" ${halo}>re-derive it cold, from nothing</text>
  <rect x="400" y="312" width="110" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="#d97706" stroke-width="1.2"/>
  <text x="455" y="326" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle" ${halo}>FORGETTABLE</text>
  <text x="522" y="326" font-size="10.5" fill="#166534" ${halo}>drill the name once, then look it up freely</text>
</svg>`
}

export const blocks6Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder: Ten Questions, Three Rungs' },
  {
    kind: 'para',
    text: 'Take it cold, and take it seriously, because this is the unit’s only honest instrument. The bar is set by rung: the four recall questions are owned verbatim or not at all; the four combine questions are walked with every state named — no waving at the middle of a computation; and at least one synthesize question is defended in full sentences, with the refused alternative priced. Each question below carries its rung and its seat, so a failure is not a grade — it is an address, naming exactly the lesson to return to. Write your answers down before you read a single key; the three worked examples and the honest-keys table come only after the ladder.',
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
    text: 'Three of the ten are worked end to end below — one per rung — because a ladder is best demonstrated by climbing it in front of you. Question 1 shows what verbatim ownership sounds like; question 6 shows a cold walk with both classic slips named and dodged; question 10 shows a defense that prices the refused alternative. The remaining seven keys are tabled afterwards, each as a checkable fact rather than a nudge.',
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
    text: 'The temptation after a review is to grade yourself on recognition — the keys look familiar, so the unit feels owned. Recognition is not recall. Close the lesson, write the relocation walk from nothing, weight the two lanes with the consult paid on both, walk the feedback loop with every link named, and only then compare. The keys are honest only if the comparison happens after the writing, never before.',
  },
  { kind: 'heading', text: 'The Drill Week and the Doorstep to Chapter 7' },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers are the things you must be able to rebuild from nothing: the translation walks with the EAT arithmetic (5,243 → 2,171, 9,828 → 4,996, 130 ns, 121 ns), the fit census with its witness (180 / 270 / 180, the 190-KB refusal, compaction’s 40 KB), the replacement census with its warning (FIFO 12, LRU 15, clock 15; 12 on four; 9 versus 10), and the working set with its budget (peak 5 on Δ = 10, the admission sum, the loop). The forgettables are names — the 50-percent rule, the ASID, vfork, the dirty and reference bits, PFF’s threshold vocabulary — real knowledge, but cheap to look up, and safe to look up precisely because the keepers give you the structure the names attach to.',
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
    text: 'The week alternates the load so no day is heavy and every keeper returns at least twice — days 1, 2, 4 and 6 re-derive one flagship each, days 3 and 5 drill the names once apiece, and day 7 runs the whole ladder again. The exercise set’s penultimate question asks you to commit to your own version of this calendar, and its solution figure draws ours.',
  },
  {
    kind: 'para',
    text: 'The doorstep itself is a contract coming due. All through 6.3 the backing store was a promise with two clauses — any page can be fetched from it into a frame, and any modified page can be written back to it — and the promise was never opened. Chapter 7, File Systems and I/O, owns that store: swap-space management, the file-backed pages that make a second kind of sharing possible, the devices and drivers that carry every page in both directions, and the buffering that stands between the millisecond disk and the nanosecond CPU. When you open chapter 7, its first move should feel like a handoff you already understand: you know both halves of every page’s life — the half in frames, which this unit priced, and the half on storage, whose turn is next.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The memory unit’s repeat register',
    text: 'The GATE CSE S8 and UGC NET U5 lines treat this unit as arithmetic, and they return to the same marks with fresh numbers each year: the split-and-re-glue (5,243 → 2,171 and 9,828 → 4,996); the effective access time weighting (130 ns at 90%, 121 ns at 99% — consult paid on both lanes); the census counts (FIFO 12, LRU 15, clock 15, and LRU 12 on four frames); the Belady direction (9 versus 10 — FIFO, not a stack algorithm); the working-set peak (5 on Δ = 10) with the admission inequality; and the strict guard (730 and 500 pass, 1,024 traps). All numerical, all one line each, all wrong in specific predictable ways. The register in one sentence: the numbers, produced cold.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. Contiguity was diagnosed and its witness convicted it; the translation was walked twice and its two bills paid; the resident set was shrunk until absence became a serviced event; the frame budget was governed at the door and by the fault rate; and the backing store — every page 6.3 fetched and every page it wrote back — waits one chapter away. Four seats, one chain, three bloodlines, four honest trades, ten questions, one drill week. Chapter 7 is waiting at the door with the store in its hands.',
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
