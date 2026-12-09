import type { Block } from '../../../src/data/library/types'

// Figure 3 — THE FRAGMENTATION WITNESS (pins-os6.txt §A: the external-fragmentation
// witness, OUR OWN — the three holes total 190 KB, yet a 100-KB request cannot be
// placed: no single hole is at least 100 KB, and first/best/worst all refuse).
function os61FragmentationWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const used = (x: number, w: number): string =>
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#16a34a" fill-opacity="0.12" stroke="#16a34a" stroke-width="1"/>`
  const hole = (x: number, w: number): string =>
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>`
  const mapText = (x: number, text: string, fill: string, size: number): string =>
    `<text x="${x}" y="76" text-anchor="middle" fill="${fill}" font-size="${size}" ${halo}>${text}</text>`
  const tick = (x: number, label: string): string =>
    `<line x1="${x}" y1="90" x2="${x}" y2="97" stroke="#fcd34d" stroke-width="1"/>` +
    `<text x="${x}" y="110" text-anchor="middle" fill="#65a30d" font-size="10.5">${label}</text>`
  const refuse = (x: number, title: string, l1: string, l2: string): string =>
    `<rect x="${x}" y="168" width="200" height="86" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>` +
    `<text x="${x + 100}" y="190" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">${title}</text>` +
    `<text x="${x + 100}" y="210" text-anchor="middle" fill="#166534" font-size="11.5">${l1}</text>` +
    `<text x="${x + 100}" y="227" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">${l2}</text>` +
    `<text x="${x + 100}" y="248" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">REFUSED</text>`
  return `<svg viewBox="0 0 660 376" role="img" aria-label="The external-fragmentation witness: the memory map holds free holes of 50, 80 and 60 KB totalling 190 KB, yet a 100-KB request is refused by first fit, best fit and worst fit alike, because the largest single hole is 80 KB — the memory is there, the contiguity is not." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the witness — 190 KB of free memory, one refused request</text>
${used(20, 180)}${mapText(110, 'used · 100 KB', '#0f766e', 11.5)}
${hole(200, 90)}${mapText(245, 'hole · 50 KB', '#d97706', 11.5)}
${used(290, 54)}${mapText(317, 'used · 30', '#0f766e', 10)}
${hole(344, 144)}${mapText(416, 'hole · 80 KB', '#d97706', 11.5)}
${used(488, 18)}
${hole(506, 108)}${mapText(560, 'hole · 60 KB', '#d97706', 11.5)}
${tick(20, '0')}${tick(200, '100')}${tick(344, '180')}${tick(506, '270')}${tick(614, '330')}
<text x="614" y="126" text-anchor="end" fill="#0d9488" font-size="10.5">offsets in KB</text>
<rect x="195" y="126" width="270" height="30" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="330" y="146" text-anchor="middle" fill="#ea580c" font-size="12.5" font-weight="700">the request: 100 KB — one contiguous block</text>
${refuse(20, 'first fit', 'scans 50, 80, 60 —', 'no hole ≥ 100 KB')}
${refuse(230, 'best fit', 'needs the smallest ≥ 100 —', 'no fitting hole exists')}
${refuse(440, 'worst fit', 'the largest hole: 80 KB', '80 &lt; 100 KB')}
<rect x="20" y="272" width="300" height="52" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="170" y="292" text-anchor="middle" fill="#166534" font-size="11.5">the sum of the free holes:</text>
<text x="170" y="313" text-anchor="middle" fill="#ea580c" font-size="13" font-weight="700">50 + 80 + 60 = 190 KB free</text>
<rect x="340" y="272" width="300" height="52" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
<text x="490" y="292" text-anchor="middle" fill="#166534" font-size="11.5">the largest single hole:</text>
<text x="490" y="313" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">80 KB &lt; 100 KB — too small</text>
<text x="330" y="356" text-anchor="middle" fill="#dc2626" font-size="13.5" font-weight="700">the memory is there — the contiguity is not: external fragmentation</text>
</svg>`
}

export const blocks61b: Block[] = [
  {
    kind: 'para',
    text: 'Whatever the policy chose, the choice left something behind — and the leftovers are where the discipline’s disease lives. External fragmentation exists when there is enough total memory space to satisfy a request but the available spaces are not contiguous: storage has been fragmented into a large number of small holes. The condition is not exotic; it is the steady state of any variable-partition system. Every split of a too-large hole manufactures a remainder, every departure leaves a block-shaped gap, and churn grinds the free space into scattered pieces. In the worst case there is a block of wasted memory between every two processes — free, unusable, and mocking — while, had the pieces been one big free block, the system might have been able to run several more processes.',
  },
  {
    kind: 'para',
    text: 'Watch the disease build itself on our own map. The user partition began life as one large hole; processes arrived and were carved from it, each carving leaving a remainder; processes departed, leaving gaps that no later arrival happened to fit exactly. Nothing in that history required a mistake — every individual decision was sensible, every policy did its job, the bookkeeping was flawless. The result is still the census map: used blocks of 100, 30 and 10 KB separated by free holes of 50, 80 and 60 KB at offsets 100, 180 and 270. The free memory is all there; it is simply not in one place. And the price is not abstract — every refused process is one less resident job for chapter 3’s scheduler to multiplex, so the disease quietly taxes the whole system’s degree of multiprogramming.',
  },
  {
    kind: 'para',
    text: 'Now the witness — the one scene this lesson exists to plant in your memory. The three holes total 50 + 80 + 60 = 190 KB of free memory, nearly twice the size of many perfectly reasonable requests. A 100-KB process asks to be loaded, and the allocator walks its list: 50 is too small, 80 is too small, 60 is too small. First fit scans and finds nothing that fits; best fit searches for the smallest hole that fits and discovers that no hole fits at all; worst fit takes the largest hole on offer, the 80, and 80 is still 20 KB short of the request. All three policies refuse — the arriving process waits in a queue or is rejected outright — while almost two hundred kilobytes of memory sit idle.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The fragmentation witness, audited',
    steps: [
      'Take the arithmetic first: the three holes total 50 + 80 + 60 = 190 KB of free memory — nearly twice the incoming request.',
      'So, ask what the request actually needs: one contiguous block of 100 KB, because contiguity is this discipline’s non-negotiable demand.',
      'Now, audit each policy: first fit scans 50, 80 and 60 and finds nothing at least 100 KB — refused; best fit looks for the smallest hole that is at least 100 KB and finds that no such hole exists — refused; worst fit takes the largest hole, 80 KB, and 80 is below 100 — refused.',
      'Check the best any policy could do: the largest single hole is 80 KB, still 20 KB short of the request.',
      'Hence the witness: 190 KB of capacity, zero ability to host one 100-KB request — external fragmentation, the disease of the discipline itself, not of any policy.',
    ],
    answer: 'All three policies refuse the 100-KB request: the holes total 190 KB, but the largest single hole is 80 KB — the memory is there, the contiguity is not.',
  },
  {
    kind: 'figure',
    caption: 'The external-fragmentation witness. The census map holds free holes of 50, 80 and 60 KB — 190 KB in all — yet the 100-KB request is refused by every policy: first fit finds nothing that fits, best fit finds no fitting hole to be the smallest of, and worst fit’s best offer is 80 KB, still 20 KB short. The arithmetic beneath: 190 KB of capacity, 80 KB of contiguity.',
    svg: os61FragmentationWitnessSvg(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'External fragmentation',
    text: 'External fragmentation exists when the total free memory suffices for a request but no single hole does — the free space lies scattered between the allocated blocks. Our witness: holes of 50, 80 and 60 KB, totalling 190 KB, refuse a 100-KB request under every fit policy. The memory is there; the contiguity is not. The name is “external” because the waste lies outside every allocated block, in the gaps between them.',
  },
  {
    kind: 'para',
    text: 'A natural objection deserves a straight answer: the memory is there — why not simply hand the process two holes, 80 KB here and 20 KB there? Because everything built in this lesson so far assumes one block. The relocation register holds one base; logical address k maps to base + k; there is no register value that can mean “k maps here for a while, then somewhere else.” The contiguity demand is not an aesthetic preference of the allocator — it is a structural consequence of the one-base MMU. Hold that thought through the cure that follows, because the escape that finally works is exactly a base per piece of the program — and a per-piece base table is what 6.2 will call a page table.',
  },
  {
    kind: 'para',
    text: 'No choice of policy rescues the system, though the choice does move the disease around. First fit is better for some systems, best fit for others, and even the detail of which end of a free block the allocator carves from — high end or low end — changes the shape of the leftovers left behind. The one thing no policy can do is place a request that no single hole can hold; arithmetic beats cleverness, every time. External fragmentation is a property of the discipline itself, not a bug in any of its policies.',
  },
  {
    kind: 'para',
    text: 'Fragmentation has a second face, and it is the price of the classic attempt to avoid the first. To stop the hole set from grinding into slivers, the natural move is to abandon variable partitions for fixed ones: break physical memory into fixed-size blocks and allocate only in units of the block size. Then every request is served by whole blocks, whatever the map looks like, and the hole set can never fragment. But a process whose need is not an exact multiple of the block size receives slightly more memory than it asked for, and the difference is dead weight: internal fragmentation — unused memory internal to a partition, allocated to the process and untouchable by anyone else. On our own numbers: an 80-KB fixed partition hosting a 55-KB process strands 80 − 55 = 25 KB inside the partition, allocated, owned, never touched. The total internal waste of a system is the sum of these differences across all its allocations.',
  },
  {
    kind: 'para',
    text: 'The two wastes differ in every way that matters. External waste lies between allocations and belongs to no one; internal waste lies inside an allocation and belongs to someone who cannot use it. External waste can be slid together and rebuilt — that is the next section’s cure — while internal waste cannot be moved at all, because it is welded inside a partition the process owns. Say it as a slogan and keep it: external is a disease of placement, internal a disease of granularity.',
  },
  {
    kind: 'table',
    caption: 'The fragmentation census: two diseases, two locations, two very different prognoses.',
    head: ['The question', 'External fragmentation', 'Internal fragmentation'],
    rows: [
      ['Where the waste lives', 'Between the allocated blocks — in the holes', 'Inside an allocated block — allocated but never used'],
      ['The scheme that breeds it', 'Variable partitions, under any fit policy', 'Fixed partitions, and any rounded-up allocation'],
      ['Our own witness', 'Three holes totalling 190 KB refuse a 100-KB request', 'An 80-KB fixed partition hosting a 55-KB process wastes 25 KB inside'],
      ['The cure available here', 'Compaction — slide the blocks together, at copying cost', 'None at this level — the cure is smaller allocation units (6.2’s frames)'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The 50-percent rule — named, not derived',
    text: 'Statistical analysis of first fit, run over long allocation histories, observes that given N allocated blocks, roughly another 0.5N blocks’ worth of memory is lost to fragmentation — so that as much as one-third of memory may be unusable. This lesson names the rule and declines to derive it: it is an empirical observation about what scanning-and-splitting does at scale, and it is historically the observation that motivated best-fit research. Keep it as a census line, not a theorem: N allocated, about 0.5N lost, one-third at risk.',
  },
  { kind: 'heading', text: 'The Cure at This Level: Compaction' },
  {
    kind: 'para',
    text: 'Compaction is the attempt to shuffle the contents of memory so as to place all the free memory together in one large block. The goal is exactly the reverse of the disease: instead of many scattered holes, one big hole. The simplest version walks the block table from the floor of the partition upward: every used block slides down until it touches the block below it, and the space it vacates joins the hole above. When the walk finishes, the used blocks form one solid prefix and every free byte has merged into a single hole at the top. On our census map the used blocks — 100 + 30 + 10 = 140 KB — would pack the bottom of the partition, and one 190-KB hole would stand above them: more than large enough for the 100-KB request that every policy just refused.',
  },
  {
    kind: 'para',
    text: 'The precondition is quiet but absolute: compaction is possible only if relocation is dynamic — done at execution time. If addresses were bound at assembly or load time, moving a process would be fatal: its physical landing spots would be literally written into its instructions, and after a slide every load and store would still name the old words — the moved process would read its neighbour’s memory or trap. But this lesson’s MMU adds the base register at run time, on every single reference, so a moved process needs exactly one change: a rewritten relocation register. No instruction changes and no data changes; the kernel performs one privileged store, and the process continues, now landing its logical words in a new neighbourhood. That is the whole legal basis of compaction — and it is why the register pair earned the opening section of this lesson.',
  },
  {
    kind: 'algorithm',
    title: 'The compaction walk (toward one end)',
    lines: [
      { code: 'walk the block table from the partition floor upward', note: 'the floor block never moves' },
      { code: 'next := the lowest used block with a hole below it' },
      { code: 'if none: stop — the free memory is already one hole' },
      { code: 'slide next down until it touches the block below (or the floor)' },
      { code: 'rewrite its relocation register to the new base', note: 'one privileged store — the legal basis' },
      { code: 'merge the space it vacated into the hole above it' },
      { code: 'repeat from the floor' },
    ],
    note: 'Every used block above the floor is copied once. On our census map the walk moves 30 + 10 = 40 KB of used blocks and rebuilds one 190-KB hole — possible only because the base is added at run time, so a moved process is simply a process with a new register value.',
  },
  {
    kind: 'para',
    text: 'The cost is honest and unpopular. Every block above the floor must be copied — on our map, 30 + 10 = 40 KB of used blocks move so that 190 KB of contiguity can be rebuilt — and while the copy runs, the CPU is doing nothing but shuffling bytes. Compaction is also, at best, a patch: the very next allocation from the big hole splits it again, the splits leave slivers again, and the disease regrows from the same arithmetic. A system may compact after every refusal, or on a timer, or never — each schedule trades CPU time against admission, and none of them cures anything. That is the structural verdict this lesson has been building toward: the cure that actually survives is not cleverer shuffling of contiguous blocks — it is to stop demanding contiguity at all.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'external fragmentation', def: 'Free memory exists in total quantity sufficient for a request, but no single hole is large enough — the waste lives between the allocated blocks. Our witness: 190 KB free, a 100-KB request refused.' },
      { term: 'internal fragmentation', def: 'Memory allocated to a process but never used by it — the waste lives inside an allocated block. Our witness: an 80-KB fixed partition hosting a 55-KB process wastes 25 KB inside.' },
      { term: 'fixed partitions', def: 'Physical memory broken in advance into fixed-size blocks, allocated only in whole units — the scheme whose rounding waste is internal fragmentation.' },
      { term: 'the 50-percent rule', def: 'The empirical observation that first fit, given N allocated blocks, statistically loses about 0.5N blocks’ worth of memory to fragmentation — as much as one-third unusable. Named, not derived.' },
      { term: 'compaction', def: 'Shuffling memory so all free space forms one large hole — sliding used blocks toward one end and rewriting their relocation registers. Legal only under dynamic relocation; paid for in copying.' },
    ],
  },
]
