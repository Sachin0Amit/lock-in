import type { Block } from '../../../src/data/library/types'

// Solution figure — THE COMPACTION PANEL (pins-os6.txt §A: the compaction honesty —
// sliding blocks together is possible ONLY because the MMU adds the base at run
// time; every moved process just gets a new base register value).
function os61CompactionPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const used = (x: number, w: number, y0: number): string =>
    `<rect x="${x}" y="${y0}" width="${w}" height="32" fill="#16a34a" fill-opacity="0.12" stroke="#16a34a" stroke-width="1"/>`
  const hole = (x: number, w: number, y0: number): string =>
    `<rect x="${x}" y="${y0}" width="${w}" height="32" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>`
  const barText = (x: number, y0: number, text: string, fill: string, size: number): string =>
    `<text x="${x}" y="${y0 + 20}" text-anchor="middle" fill="${fill}" font-size="${size}" ${halo}>${text}</text>`
  return `<svg viewBox="0 0 660 282" role="img" aria-label="The compaction panel: before, the used blocks A, B and C are separated by holes of 50, 80 and 60 KB; after sliding B and C to the floor, the used blocks pack 0 through 140 and one 190-KB hole remains, hosting the 100-KB request with 90 KB left — B and C merely get rewritten relocation registers, possible only because the base is added at run time, at the cost of copying 40 KB of used blocks." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">compaction — slide the used blocks to the floor, rebuild one hole</text>
<text x="20" y="52" fill="#0f766e" font-size="12" font-weight="700">before — three scattered holes, the 100-KB request waiting</text>
${used(20, 180, 58)}${barText(110, 58, 'A · 100 KB', '#0f766e', 11)}
${hole(200, 90, 58)}${barText(245, 58, 'hole 50', '#d97706', 11)}
${used(290, 54, 58)}${barText(317, 58, 'B · 30', '#0f766e', 10.5)}
${hole(344, 144, 58)}${barText(416, 58, 'hole 80', '#d97706', 11)}
${used(488, 18, 58)}${barText(497, 58, 'C', '#0f766e', 10)}
${hole(506, 108, 58)}${barText(560, 58, 'hole 60', '#d97706', 11)}
<line x1="317" y1="96" x2="235" y2="144" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(227, 150, -0.857, 0.514, '#ea580c')}
<line x1="497" y1="96" x2="271" y2="144" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(263, 150, -0.974, 0.225, '#ea580c')}
<text x="20" y="132" fill="#65a30d" font-size="11">A never moves — already at the floor</text>
<text x="20" y="168" fill="#0f766e" font-size="12" font-weight="700">after — the used blocks packed at the floor, one 190-KB hole</text>
${used(20, 180, 172)}${barText(110, 172, 'A · 100 KB', '#0f766e', 11)}
${used(200, 54, 172)}${barText(227, 172, 'B · 30', '#0f766e', 10.5)}
${used(254, 18, 172)}${barText(263, 172, 'C', '#0f766e', 10)}
${hole(272, 342, 172)}
<rect x="272" y="172" width="180" height="32" fill="#ea580c" stroke="#ea580c" stroke-width="1.2"/>
<text x="362" y="192" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">the 100-KB request — placed</text>
<rect x="452" y="172" width="162" height="32" fill="#fcd34d" stroke="#d97706" stroke-width="1.2"/>
<text x="533" y="192" text-anchor="middle" fill="#166534" font-size="11" ${halo}>90 KB left</text>
<text x="20" y="226" fill="#166534" font-size="12">B slides from offset 150 to 100, C from 260 to 130 — each needs only a rewritten base register</text>
<text x="20" y="246" fill="#d97706" font-size="12">legal only because the base is added at run time — no address is burned into the code</text>
<text x="20" y="268" fill="#dc2626" font-size="12.5" font-weight="700">the honest cost: 30 + 10 = 40 KB of used blocks copied, to recover one 190-KB hole</text>
</svg>`
}

// Solution figure — THE INTERNAL-VS-EXTERNAL COMPARISON (pins-os6.txt §A: the
// fragmentation census — external: the holes exist but are scattered (our witness,
// 190 KB free, 100 KB refused); internal: the allocated block is bigger than the
// request, the sum of the differences — 80-KB partition, 55-KB process, 25 KB lost).
function os61ComparisonSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const line = (x: number, y: number, text: string, fill: string, size: number, bold = false): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}"${bold ? ' font-weight="700"' : ''}>${text}</text>`
  return `<svg viewBox="0 0 660 352" role="img" aria-label="The comparison: external fragmentation — three holes of 50, 80 and 60 KB totalling 190 KB free yet refusing a 100-KB request, the waste living between the blocks, cured by compaction; internal fragmentation — an 80-KB fixed partition hosting a 55-KB process wastes 25 KB inside the allocation, untouched and invisible to other processes, cured only by smaller units; external is a disease of placement, internal of granularity." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the two faces of the waste — between allocations, and inside one</text>
<rect x="20" y="44" width="300" height="252" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
${line(170, 68, 'EXTERNAL', '#166534', 14, true)}
${line(170, 86, 'the holes exist, but scattered', '#65a30d', 12)}
<rect x="36" y="102" width="66" height="24" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
<text x="69" y="119" text-anchor="middle" fill="#d97706" font-size="11" ${halo}>50</text>
<rect x="110" y="102" width="106" height="24" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
<text x="163" y="119" text-anchor="middle" fill="#d97706" font-size="11" ${halo}>80</text>
<rect x="224" y="102" width="80" height="24" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
<text x="264" y="119" text-anchor="middle" fill="#d97706" font-size="11" ${halo}>60</text>
${line(170, 150, 'sum: 50 + 80 + 60 = 190 KB free', '#166534', 12)}
${line(170, 170, 'the request: 100 KB — refused', '#dc2626', 12, true)}
${line(170, 190, 'the waste lives BETWEEN the', '#d97706', 11.5)}
${line(170, 206, 'allocated blocks — in the holes', '#d97706', 11.5)}
${line(170, 232, 'cure here: compaction — or stop', '#65a30d', 11.5)}
${line(170, 248, 'demanding contiguity (6.2’s frames)', '#65a30d', 11.5)}
<rect x="340" y="44" width="300" height="252" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
${line(490, 68, 'INTERNAL', '#166534', 14, true)}
${line(490, 86, 'the partition outsizes the process', '#65a30d', 12)}
<rect x="366" y="102" width="248" height="24" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
<rect x="366" y="102" width="165" height="24" fill="#ea580c" stroke="#ea580c" stroke-width="1.2"/>
<text x="448" y="119" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">the 55-KB process</text>
<rect x="531" y="102" width="83" height="24" fill="#fcd34d" stroke="#d97706" stroke-width="1.2"/>
<text x="572" y="119" text-anchor="middle" fill="#166534" font-size="10" ${halo}>25 KB unused</text>
${line(490, 150, 'one 80-KB fixed partition', '#166534', 12)}
${line(490, 170, '80 − 55 = 25 KB lost INSIDE', '#dc2626', 12, true)}
${line(490, 190, 'allocated, owned — never touched,', '#d97706', 11.5)}
${line(490, 206, 'invisible to every other process', '#d97706', 11.5)}
${line(490, 232, 'cure here: none at this level —', '#65a30d', 11.5)}
${line(490, 248, 'only smaller allocation units', '#65a30d', 11.5)}
<text x="330" y="336" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">external is a disease of PLACEMENT — internal is a disease of GRANULARITY</text>
</svg>`
}

export const blocks61c: Block[] = [
  { kind: 'heading', text: 'Where the Discipline Dies of Its Own Arithmetic' },
  {
    kind: 'para',
    text: 'Set the lesson’s numbers side by side and read the autopsy. The holes held 190 KB while the largest single hole held 80 — capacity without contiguity, and a 100-KB request refused by every policy in the house. The 50-percent rule says the condition is not an accident but a tendency: at scale, first fit statistically leaves about half the free-hole total in unusably small pieces. Compaction can rebuild the big hole, at the price of copying every block above the floor — 40 KB of copying on our map, to recover 190 KB of contiguity — and the very next allocation splits the recovered hole again. The discipline is not losing to bad luck; it is dying of its own arithmetic.',
  },
  {
    kind: 'para',
    text: 'The escape is to drop the demand that kills it. Contiguous allocation’s non-negotiable is that a request of size n must find a single hole at least n large — and no policy, however clever, can satisfy that demand from a map ground into slivers. So the surviving cure changes the demand itself: permit the logical address space of a process to be noncontiguous in physical memory. Cut logical memory into fixed-size pages and physical memory into same-size frames, and any page can land in any free frame — a page-sized placement always finds a page-sized slot, whatever the map looks like. That is paging, the most common memory-management scheme in computing, and it is 6.2’s whole subject. External fragmentation dies by construction — no hole can ever be too small for a unit of one frame — while internal fragmentation survives only as sub-page rounding, the last residue of the disease this lesson diagnosed.',
  },
  {
    kind: 'para',
    text: 'What carries forward unchanged is the addressing machinery this lesson built. The two addresses stay; the MMU stays; the run-time addition of a base stays — the base simply shrinks from one register per process to one base per page, which is what a page table is. The resource thread continues too: chapter 5’s tables priced dedicated resources, memory is the biggest and most finely sliced one, and the page frame is the unit that will make preemption cheap — 6.3 will take frames away from running processes mid-flight, and 6.4 will price what happens when too few remain. The backing store that makes the whole illusion possible gets its own craft in chapter 7. Nothing you learned here is wasted; the discipline dies, but its registers inherit everything.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE lens — repeat marks',
    text: 'Two numerical shapes from this lesson are repeat marks in GATE CSE and in UGC NET’s operating-systems portions. First, the translation: given a base, a limit and a logical address, produce the physical address or name the trap — and remember that the comparison is strict (legal means logical strictly below the limit; logical 1,024 with limit 1,024 traps). Second, the fit: given a hole list and a request, name each policy’s pick and its leftover — on our census, the 55-KB request separates first fit (the hole at 180, 25 KB left) from best fit (the hole at 270, 5 KB left) while worst fit rejoins first fit at 180. Train both directions: numbers to verdict, and verdict back to numbers.',
  },
  {
    kind: 'formula',
    name: 'The base-plus-limit translation',
    latex: '\\text{physical} = \\text{logical} + \\text{base} \\quad (\\text{legal only while } \\text{logical} < \\text{limit})',
    note: 'The whole MMU of this lesson in one line. The base is added at run time — which is what lets a process move (compaction now, pages in 6.2); the limit is compared strictly — legal logicals run 0 through limit − 1, so with limit 1,024 the word 1,023 maps to 5,119 while 1,024 already traps.',
  },
  {
    kind: 'para',
    text: 'Contiguous allocation was the first discipline, and it earned its retirement honestly: two registers, a hole list, three policies — and a disease no policy cures. The next lesson keeps the registers and abandons the contiguity. The frame is waiting.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A process runs with relocation register 4,096 and limit register 1,024. The CPU generates the logical address 730. Which physical address does memory receive?',
        options: [
          '4,826 — the guard passes 730 (strictly below 1,024) and the adder computes 730 + 4,096.',
          '4,596 — the adder used the wrong logical word: that is where logical 500 lands, not 730.',
          '5,120 — the adder adds the base to the limit and sends that to memory.',
          '730 — under dynamic relocation the logical address goes to memory unchanged.',
          'None — the reference traps, because 730 lies at or beyond the limit.',
        ],
        answer: 0,
        explain: 'The guard passes (730 is strictly below 1,024) and the adder performs the only arithmetic the scheme knows: 730 + 4,096 = 4,826, the pinned walk. Option 1 quotes a real landing, but the wrong one — 4,596 is where logical 500 lands; it is the other half of the same witness, not the answer to this reference. Option 2 adds the base to the limit (4,096 + 1,024 = 5,120), which is one past the last legal word — the exclusive end of the window, not a word any reference maps to. Option 3 forgets the MMU entirely: under execution-time binding the logical address is never sent to memory as-is — that is the entire point of the relocation register. Option 4 invents a violation: 730 is comfortably below 1,024, and the trap condition is logical at or above the limit, which 730 does not meet.',
      },
      {
        q: 'Same process: base 4,096, limit 1,024. Which of these logical addresses traps?',
        options: [
          'Logical 0 — the very first word of the address space always traps.',
          'Logical 1,024 — the guard demands strictly below the limit, and 1,024 equals it.',
          'Logical 1,023 — it is the last word of the range, and the last word always traps.',
          'Both 500 and 730 — both lie above the base.',
          'None of these — the limit is compared against physical addresses, and 4,096 is legal.',
        ],
        answer: 1,
        explain: 'The guard’s test is strict: a logical address is legal only while it lies strictly below the limit, and 1,024 equals the limit — equality fails, so the address traps before any addition, exactly as the pinned walk says. Option 0 is backwards: logical 0 is the first legal word and maps to the base itself, 4,096. Option 2 falls for the classic off-by-one — 1,023 is the last legal word (it maps to 5,119), and “last” does not mean “illegal”; this is the distractor to train against. Option 3 confuses the two registers’ jobs: 500 and 730 both lie below the limit and both map (to 4,596 and 4,826), and the guard never looks at physical addresses anyway. Option 4 misstates the operand — the limit is compared against the logical address, and 4,096 is a physical address, the window’s base.',
      },
      {
        q: 'Free holes sit at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB). A 55-KB request arrives. Which hole does best fit choose, and what is left over?',
        options: [
          'The hole at 100 — it is the first hole in the list.',
          'The hole at 180 — it is the largest hole, so it leaves the most room for others.',
          'The hole at 180 — it is the first hole big enough for the request.',
          'The hole at 270 — 60 KB is the smallest hole that fits, and 5 KB is left.',
          'No hole — 55 KB exceeds every hole, so the request is refused outright.',
        ],
        answer: 3,
        explain: 'Best fit allocates the smallest hole that is big enough: the hole at 100 is out (50 is below 55), leaving 80 and 60 as the candidates, and 60 is smaller — so the hole at 270 is taken, leaving 60 − 55 = 5 KB, the pinned separation. Option 0 quotes first fit’s scanning rule, and the hole at 100 could not host the request anyway. Option 1 quotes worst fit’s rule; it is true that 80 KB is the largest hole, but that fact is irrelevant to best fit, which minimizes the leftover rather than maximizing headroom. Option 2 is first fit’s actual pick — 180 is the first hole that fits — and this 55-KB request is precisely the one chosen to separate the policies. Option 4 invents a refusal: refusals happen when no hole fits at all (the 100-KB witness), and two holes fit here.',
      },
      {
        q: 'The same three holes — 50, 80 and 60 KB, totalling 190 KB — are all free when a 100-KB request arrives. Every fit policy refuses it. What is this failure called, and why does it happen?',
        options: [
          'Internal fragmentation — the request is smaller than the partitions it is matched against.',
          'The 50-percent rule — half of all free holes are always unusable.',
          'External fragmentation — the total free memory suffices, but no single hole is large enough; the free space is not contiguous.',
          'A limit-register trap — the request violates the MMU’s guard.',
          'Starvation — the request waits forever while smaller requests keep being served.',
        ],
        answer: 2,
        explain: 'This is external fragmentation by definition: the total free memory (190 KB) far exceeds the request (100 KB), but the largest single hole is 80 KB, so no policy can place it — the waste lies between the allocated blocks, and the memory is there while the contiguity is not. Option 0 names the other disease: internal fragmentation is waste inside an allocated block, the fixed-partition rounding, and nothing here has been allocated too big. Option 1 cites the 50-percent rule, an empirical measurement of how much memory first fit leaves unusable at scale — a statistic about slivers, not the name of this event. Option 3 drags in the limit register, which guards one process’s address space; the allocator’s refusal involves no MMU register at all. Option 4 borrows chapter 5’s starvation — but starvation is indefinite waiting while others keep being served, whereas this request is not being overtaken in any queue: it is unplaceable outright, and no service order can ever host it.',
      },
      {
        q: 'Why is compaction — sliding every used block toward one end of memory — possible only when relocation is dynamic, bound at execution time?',
        options: [
          'Because the limit register must be rechecked at run time before any move.',
          'Because adjacent holes merge automatically once the blocks move.',
          'Because the operating system sits in high memory, above the user partition.',
          'Because compaction copies only the free holes, not the used blocks.',
          'Because the base is added at run time by the MMU: a moved process just needs its relocation register rewritten, and no address is burned into its code.',
        ],
        answer: 4,
        explain: 'Compaction moves processes, and moving a process is safe only if no physical address is baked into it. Under dynamic relocation the MMU adds the base register on every reference at run time, so a moved process needs exactly one change — a rewritten relocation register, one privileged store — and its code is untouched: the pinned compaction honesty. Option 0 confuses the registers’ jobs: the limit guard protects the address space and plays no part in whether a move is legal. Option 1 describes hole coalescing, the bookkeeping merge that happens on releases; it neither enables nor explains moving live processes. Option 2 is true of many systems but irrelevant — operating-system placement does not decide whether user processes may be relocated. Option 3 inverts the cost: compaction copies the used blocks (the holes are what it is trying to create), and if it copied only holes it would copy nothing at all.',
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
            q: 'A process runs with relocation register 4,096 and limit register 1,024. For each logical address — 730, 500, 1,024, 1,500 — give the physical address the memory receives, or name the trap.',
            solution: [
              'Take the two registers as given: the base 4,096 is what gets added to every passing address, and the limit 1,024 is what the guard compares against, strictly.',
              'So, logical 730: the guard asks whether 730 lies below 1,024 — yes — and the adder computes 730 + 4,096 = 4,826.',
              'Now, logical 500: the guard passes it too, and 500 + 4,096 = 4,596.',
              'Now, logical 1,024: the guard asks whether 1,024 lies below 1,024 — equality fails the strict test — so the address traps and is never added to anything.',
              'Now, logical 1,500: the guard fails it as well (1,500 is far above 1,024) — the second trap.',
              'Check the window: legal logicals run 0 through 1,023, so legal physicals run 4,096 through 5,119 — and both mapped words, 4,826 and 4,596, sit inside it.',
              'Hence the walk: 730 → 4,826 and 500 → 4,596 map; 1,024 and 1,500 trap — two landings, two guards fired.',
            ],
            answer: 'Logical 730 maps to 4,826 and logical 500 maps to 4,596; logical 1,024 and 1,500 trap — the guard fires on any logical address at or above the limit.',
          },
          {
            q: 'Free holes sit at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB). First a 40-KB request arrives, then a 55-KB request. Walk first fit and best fit on both requests and say which request separates the policies.',
            solution: [
              'Take the hole list in offset order — 100 (50 KB), 180 (80 KB), 270 (60 KB) — the same list both policies read.',
              'So, the 40-KB request under first fit: the hole at 100 is the first that fits, so it is taken, leaving 50 − 40 = 10 KB there.',
              'Now, the same request under best fit: the smallest hole that fits is the 50-KB hole at 100 — the same pick, the same 10-KB leftover.',
              'So the 40-KB request cannot separate the two policies — on it, they agree completely.',
              'Now, the 55-KB request under first fit: the hole at 100 fails (50 is below 55), so the scan takes the hole at 180, the first that fits, leaving 80 − 55 = 25 KB.',
              'Now, the same request under best fit: the candidates that fit are 80 and 60, and 60 is smaller, so the hole at 270 is taken, leaving 60 − 55 = 5 KB.',
              'Check the disagreement: the two policies now hold different holes — 180 versus 270 — on the very same list.',
              'Hence the 55-KB request is the separator: 40 KB let first fit and best fit agree, while 55 KB forces them apart.',
            ],
            answer: 'The 40-KB request takes the hole at 100 under both policies (10 KB left). The 55-KB request separates them: first fit takes 180 (25 KB left), best fit takes 270 (5 KB left).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The three holes at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB) are all free — 190 KB in total — when a 100-KB request arrives. Show that every policy refuses it, and name exactly what kind of failure this is.',
            solution: [
              'Take the request’s demand first: one contiguous block of 100 KB, because contiguity is this discipline’s non-negotiable.',
              'So, examine the holes one by one: 50 KB, 80 KB, 60 KB — the largest single hole on the map is 80 KB.',
              'Now, first fit: it scans in offset order and finds no hole at least 100 KB — refused.',
              'Now, best fit: it looks for the smallest hole that is at least 100 KB, and no hole that big exists at all — the policy’s target is undefined — refused.',
              'Now, worst fit: it takes the largest hole, 80 KB, and 80 is still 20 KB short of 100 — refused.',
              'Check the arithmetic that makes it absurd: the holes total 50 + 80 + 60 = 190 KB, nearly twice the request.',
              'Hence the failure is external fragmentation: 190 KB of capacity with no contiguity — the memory is there, the contiguity is not.',
            ],
            answer: 'All three policies refuse: the largest single hole is 80 KB, below the 100-KB request. The failure is external fragmentation — 190 KB of free memory, no single hole big enough.',
          },
          {
            q: 'Two systems waste memory. System A uses variable partitions: its three holes (50, 80 and 60 KB — 190 KB free) refuse a 100-KB request. System B uses fixed 80-KB partitions: a 55-KB process occupies one of them. Name each system’s disease, locate the waste precisely, and say which one compaction can fix.',
            solution: [
              'Take system A: the waste is the hole pattern itself — 190 KB of free memory scattered into 50, 80 and 60 KB pieces between the used blocks.',
              'So the waste lives between the allocations — no allocation contains it, yet no allocation can use it — that is external fragmentation.',
              'Now, take system B: the partition is 80 KB, the process needs 55 KB, and 80 − 55 = 25 KB sit inside the partition.',
              'So the waste lives inside an allocated block — the partition is fully allocated, yet 25 KB of it will never be touched — that is internal fragmentation.',
              'Check the fix: sliding system A’s used blocks together rebuilds one 190-KB hole, so compaction works there — the waste is between blocks; system B’s 25 KB cannot be slid anywhere, because it sits inside a partition the process owns.',
              'Hence compaction cures only the external kind — internal fragmentation needs the smaller allocation units that 6.2’s frames will bring.',
            ],
            answer: 'A: external fragmentation — 190 KB scattered between allocations, fixable by compaction. B: internal fragmentation — 25 KB wasted inside an allocated 80-KB partition, beyond compaction’s reach.',
            figures: [
              {
                caption: 'The comparison for this solution: on the left, external fragmentation — three scattered holes totalling 190 KB that cannot host one 100-KB request; on the right, internal fragmentation — a fixed 80-KB partition with a 55-KB process and 25 KB allocated but never used inside.',
                svg: os61ComparisonSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Our census map: process A occupies offsets 0-100, a 50-KB hole at 100, process B at 150-180, an 80-KB hole at 180, process C at 260-270, and a 60-KB hole at 270; the partition ends at offset 330 (all in KB). A 100-KB request has just been refused. Compact the map, place the request, and explain why the compaction is legal.',
            solution: [
              'Take the map before compaction: A holds 0-100, B holds 150-180, C holds 260-270 — used blocks totalling 100 + 30 + 10 = 140 KB — with the three holes between them.',
              'So, slide the blocks toward the floor: A never moves, B slides from offset 150 to offset 100, and C slides from 260 to 130.',
              'Now, the used blocks are contiguous: A, B and C pack offsets 0 through 140, and all the free space is one hole of 330 − 140 = 190 KB beginning at offset 140.',
              'Now, place the refused request: 100 KB of the 190-KB hole is allocated, leaving 190 − 100 = 90 KB.',
              'Check the legality: B’s and C’s code just moved, but their addresses are logical — the MMU adds each process’s base register at run time, so B and C simply get rewritten relocation registers, and neither instruction nor data changes.',
              'Hence compaction is legal exactly because relocation is dynamic — no address is burned into the code — and the honest cost is the copying: 30 + 10 = 40 KB of used blocks moved to recover one 190-KB hole.',
            ],
            answer: 'After compaction the used blocks pack 0-140; one 190-KB hole stands at offset 140, hosting the 100-KB request with 90 KB left. Legal only because the base is added at run time; cost: 40 KB copied.',
            figures: [
              {
                caption: 'The compaction for this solution: before — the used blocks A, B and C separated by the 50-, 80- and 60-KB holes; after — the blocks packed at the floor (0-140) and one 190-KB hole above, with the 100-KB request carved and 90 KB left.',
                svg: os61CompactionPanelSvg(),
              },
            ],
          },
          {
            q: 'The 50-percent rule is named, not derived. State the rule, say which policy it is an observation about, and connect it to our census: what leftover does each policy leave after the 55-KB placement, and which of the two leftovers is the rule actually talking about?',
            solution: [
              'Take the rule’s statement first: under first fit, statistical analysis over long allocation histories finds that given N allocated blocks, roughly another 0.5N blocks’ worth of memory is lost to fragmentation — so as much as one-third of memory may be unusable.',
              'So the rule is an empirical observation about first fit’s leftovers — the small slivers that scanning-and-splitting leaves behind at scale — and it is historically what motivated best-fit research.',
              'Now, read our census: after first fit places 55 KB in the 80-KB hole at 180, the leftover there is 25 KB — a hole another request could still use.',
              'Now, after best fit places the same 55 KB in the 60-KB hole at 270, the leftover is 5 KB — a sliver almost nothing can use.',
              'Check the irony: best fit minimizes each leftover, and that is exactly what breeds uselessness — the smallest leftover is the least usable one, which is the pattern the 50-percent rule measures at scale.',
              'Hence the rule’s warning: whichever policy you choose, the leftovers accumulate into the scattered-hole pattern that refused the 100-KB request — external fragmentation again.',
            ],
            answer: 'The rule: with N allocated blocks, first fit statistically loses about 0.5N blocks’ worth — up to one-third unusable (named, not derived). On our census, first fit leaves 25 KB while best fit leaves a 5-KB sliver — the minimized leftover is the least usable, and that is the sliver the rule counts.',
          },
        ],
      },
    ],
  },
]
