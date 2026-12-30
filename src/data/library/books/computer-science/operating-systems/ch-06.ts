import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 6 "Memory Management"
 * (whole-chapter 5-of-5: CS RUN 38, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files; the pins engine
 * ALL GREEN 32/32 before any prose — OUR OWN translation walks (logical
 * 5,243 splits as page 5 offset 123, maps to frame 2, physical 2,171;
 * logical 9,828 to page 9 offset 900, frame 4, physical 4,996; the
 * offset NEVER changes), the TLB arithmetic (hit 120 ns, miss 220 ns,
 * EAT 130 ns at 90%, 121 ns at 99%), the page-table census (1,048,576
 * entries at 4 B/PTE = 4 MB, the two-level split), the fit policies
 * separated on the 55-KB request (first-fit 180, best-fit 270,
 * worst-fit 180), the external-fragmentation witness (190 KB free, a
 * 100-KB request refused by all three policies), the replacement
 * census on our own string (FIFO 12 / LRU 15 / clock 15 on 3 frames;
 * LRU 12 on 4), the Belady anomaly on our own spaced symbols
 * (2,4,6,8,2,4,7,2,4,6,8,7 — FIFO 9 faults on 3 frames but 10 on 4),
 * the copy-on-write census, and the working-set peak-5 walk on the
 * delta-10 trace with the thrashing feedback and the admission
 * arithmetic).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch9-10 (Silberschatz OSC 10e ch.9
 * 'Main Memory' + ch.10 'Virtual Memory', the banked extract
 * osc-ch9-10-ref.txt — pp.455-570: the two-addresses census, the MMU,
 * contiguous allocation with the fit policies and fragmentation, the
 * paging walk, the TLB, segmentation, demand paging, copy-on-write,
 * the replacement census with Belady's anomaly, frame allocation,
 * thrashing and the working-set model) and cs-os-hlw3e-ch1-5-6 (the
 * banked How Linux Works extracts — the userspace view of addresses).
 * STUDY-NEVER-REPRODUCE absolute: every page table, reference string,
 * trace, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os6.py and closed per-lesson by the Z
 * census (verify-cs-os-ch06.ts).
 */
// ==================== seat 61 — part-os61-a.ts ====================

// Figure 1 — THE RELOCATION PANEL (pins-os6.txt §A: the relocation walk, OUR OWN —
// base 4,096, limit 1,024: logical 730 maps to 4,826; logical 500 maps to 4,596;
// logical 1,024 and 1,500 fail the strict guard and trap).
function os61RelocationPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const mapped = (y: number, logical: string, guard: string, physical: string): string =>
    `<rect x="40" y="${y - 17}" width="130" height="34" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="105" y="${y + 5}" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">${logical}</text>` +
    `<text x="250" y="${y + 4}" text-anchor="middle" fill="#64748b" font-size="12.5">${guard}</text>` +
    `<text x="385" y="${y + 4}" text-anchor="middle" fill="#1e293b" font-size="12.5">+ 4,096</text>` +
    `<rect x="460" y="${y - 17}" width="160" height="34" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="540" y="${y + 5}" text-anchor="middle" fill="#7c3aed" font-size="14" font-weight="700">${physical}</text>`
  const trapped = (y: number, logical: string, guard: string): string =>
    `<rect x="40" y="${y - 17}" width="130" height="34" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="105" y="${y + 5}" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">${logical}</text>` +
    `<text x="250" y="${y + 4}" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">${guard}</text>` +
    `<text x="385" y="${y + 4}" text-anchor="middle" fill="#64748b" font-size="12.5">(never reached)</text>` +
    `<rect x="460" y="${y - 17}" width="160" height="34" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>` +
    `<text x="540" y="${y + 5}" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">TRAP — fatal error</text>`
  const xOf = (addr: number): number => 40 + ((addr - 4096) / 1024) * 580
  return `<svg viewBox="0 0 660 408" role="img" aria-label="The relocation panel: with base register 4,096 and limit register 1,024, the MMU maps logical 730 to physical 4,826 and logical 500 to 4,596, while logical 1,024 and logical 1,500 fail the strict guard and trap as fatal addressing errors; the process legal window runs from 4,096 to 5,119." ${font}>
<text x="330" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the simplest MMU — the base adds, the limit guards</text>
<text x="330" y="44" text-anchor="middle" fill="#64748b" font-size="12">relocation (base) register = 4,096 · limit register = 1,024</text>
<text x="105" y="70" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">logical</text>
<text x="250" y="70" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">the guard</text>
<text x="385" y="70" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">the adder</text>
<text x="540" y="70" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">physical</text>
${mapped(104, '730', '730 &lt; 1,024 — pass', '4,826')}
${mapped(168, '500', '500 &lt; 1,024 — pass', '4,596')}
${trapped(232, '1,024', '1,024 &lt; 1,024 — NO')}
${trapped(296, '1,500', '1,500 &lt; 1,024 — NO')}
<rect x="40" y="336" width="580" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<line x1="${xOf(4596).toFixed(1)}" y1="336" x2="${xOf(4596).toFixed(1)}" y2="366" stroke="#d97706" stroke-width="1.5"/>
<line x1="${xOf(4826).toFixed(1)}" y1="336" x2="${xOf(4826).toFixed(1)}" y2="366" stroke="#d97706" stroke-width="1.5"/>
<text x="50" y="357" fill="#334155" font-size="10.5" ${halo}>4,096 — the base</text>
<text x="610" y="357" text-anchor="end" fill="#334155" font-size="10.5" ${halo}>5,119 — last legal</text>
<text x="${xOf(4596).toFixed(1)}" y="357" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>4,596</text>
<text x="${xOf(4826).toFixed(1)}" y="357" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" ${halo}>4,826</text>
<text x="330" y="390" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">the legal range is logical 0 through 1,023 — both landings fall inside; the refusals never reach memory</text>
</svg>`
}

// Figure 2 — THE HOLE LEDGER (pins-os6.txt §A: the fit census — holes at offsets
// 100 (50 KB), 180 (80 KB), 270 (60 KB); the 55-KB request separates the policies:
// first fit takes 180, best fit takes 270 with 5 KB left, worst fit takes 180).
function os61HoleLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const used = (x: number, w: number): string =>
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1"/>`
  const hole = (x: number, w: number): string =>
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  const mapText = (x: number, text: string, fill: string, size: number): string =>
    `<text x="${x}" y="76" text-anchor="middle" fill="${fill}" font-size="${size}" ${halo}>${text}</text>`
  const tick = (x: number, label: string): string =>
    `<line x1="${x}" y1="90" x2="${x}" y2="97" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="${x}" y="110" text-anchor="middle" fill="#64748b" font-size="10.5">${label}</text>`
  const skipped = (x: number, w: number, yBar: number, note: string, noteFill: string): string =>
    `<rect x="${x}" y="${yBar}" width="${w}" height="22" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="${x + w / 2}" y="${yBar + 15}" text-anchor="middle" fill="${noteFill}" font-size="10.5"${noteFill === '#dc2626' ? ' font-weight="700"' : ''} ${halo}>${note}</text>`
  const picked = (x: number, yBar: number, carveW: number, leftW: number, leftLabel: string): string =>
    `<rect x="${x}" y="${yBar}" width="${carveW}" height="22" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.2"/>` +
    `<text x="${x + carveW / 2}" y="${yBar + 15}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">55 KB</text>` +
    `<rect x="${x + carveW}" y="${yBar}" width="${leftW}" height="22" fill="#94a3b8" stroke="#d97706" stroke-width="1.2"/>` +
    (leftLabel === '' ? '' : `<text x="${x + carveW + leftW / 2}" y="${yBar + 15}" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>${leftLabel}</text>`)
  const under = (yU: number): string =>
    `<text x="70" y="${yU}" text-anchor="middle" fill="#334155" font-size="10.5">at 100 · 50 KB</text>` +
    `<text x="212" y="${yU}" text-anchor="middle" fill="#334155" font-size="10.5">at 180 · 80 KB</text>` +
    `<text x="364" y="${yU}" text-anchor="middle" fill="#334155" font-size="10.5">at 270 · 60 KB</text>`
  return `<svg viewBox="0 0 660 428" role="img" aria-label="The hole ledger: a memory map with free holes at offsets 100, 180 and 270 of 50, 80 and 60 KB between used blocks of 100, 30 and 10 KB; a 55-KB request is placed three ways — first fit takes the hole at 180 with 25 KB left, best fit takes the hole at 270 with 5 KB left, worst fit takes the hole at 180 with 25 KB left." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the hole ledger — one map, one 55-KB request, three readings</text>
${used(20, 180)}${mapText(110, 'used · 100 KB', '#334155', 11.5)}
${hole(200, 90)}${mapText(245, 'hole · 50 KB', '#d97706', 11.5)}
${used(290, 54)}${mapText(317, 'used · 30', '#334155', 10)}
${hole(344, 144)}${mapText(416, 'hole · 80 KB', '#d97706', 11.5)}
${used(488, 18)}
${hole(506, 108)}${mapText(560, 'hole · 60 KB', '#d97706', 11.5)}
${tick(20, '0')}${tick(200, '100')}${tick(344, '180')}${tick(506, '270')}${tick(614, '330')}
<text x="614" y="126" text-anchor="end" fill="#059669" font-size="10.5">offsets in KB</text>
<text x="330" y="136" text-anchor="middle" fill="#7c3aed" font-size="12.5" font-weight="700">the request: 55 KB — one contiguous block</text>
<text x="20" y="156" fill="#1e293b" font-size="13" font-weight="700">first fit</text>
<text x="88" y="156" fill="#64748b" font-size="12">take the FIRST hole that is big enough</text>
${skipped(20, 100, 164, '50 &lt; 55', '#dc2626')}
${picked(132, 164, 110, 50, '25 left')}
${skipped(304, 120, 164, 'not reached', '#64748b')}
${under(196)}
<text x="440" y="166" fill="#1e293b" font-size="11.5">scan in offset order: 50 fails,</text>
<text x="440" y="182" fill="#1e293b" font-size="11.5">180 is the first ≥ 55 — take it</text>
<text x="440" y="198" fill="#1e293b" font-size="11.5">leftover: 80 − 55 = 25 KB</text>
<line x1="20" y1="210" x2="644" y2="210" stroke="#94a3b8" stroke-width="1"/>
<text x="20" y="232" fill="#1e293b" font-size="13" font-weight="700">best fit</text>
<text x="88" y="232" fill="#64748b" font-size="12">take the SMALLEST hole that is big enough</text>
${skipped(20, 100, 240, '50 &lt; 55', '#dc2626')}
${skipped(132, 160, 240, 'not smallest — skipped', '#64748b')}
${picked(304, 240, 110, 10, '')}
${under(272)}
<line x1="419" y1="264" x2="419" y2="280" stroke="#dc2626" stroke-width="1"/>
<text x="419" y="292" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">5 KB left — a sliver</text>
<text x="440" y="242" fill="#1e293b" font-size="11.5">candidates ≥ 55: 80 and 60</text>
<text x="440" y="258" fill="#1e293b" font-size="11.5">60 is the smaller — take 270</text>
<text x="440" y="274" fill="#1e293b" font-size="11.5">leftover: 60 − 55 = 5 KB</text>
<line x1="20" y1="302" x2="644" y2="302" stroke="#94a3b8" stroke-width="1"/>
<text x="20" y="324" fill="#1e293b" font-size="13" font-weight="700">worst fit</text>
<text x="88" y="324" fill="#64748b" font-size="12">take the LARGEST hole</text>
${skipped(20, 100, 332, 'not largest', '#64748b')}
${picked(132, 332, 110, 50, '25 left')}
${skipped(304, 120, 332, 'not largest', '#64748b')}
${under(364)}
<text x="440" y="334" fill="#1e293b" font-size="11.5">the largest hole: 80 at 180</text>
<text x="440" y="350" fill="#1e293b" font-size="11.5">take it — the biggest leftover</text>
<text x="440" y="366" fill="#1e293b" font-size="11.5">may be the most useful one</text>
<text x="440" y="382" fill="#1e293b" font-size="11.5">(80 − 55 = 25 KB left)</text>
<text x="330" y="400" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">the same hole list, read three ways</text>
<text x="330" y="416" text-anchor="middle" fill="#64748b" font-size="11.5">first scans in order · best minimizes the leftover · worst maximizes it</text>
</svg>`
}

export const blocks61a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 5 priced resources, and priced them honestly. Its resource-allocation tables asked every process to declare its maximums, and the Banker of 5.3 audited each grant against those declarations. But the goods on those tables were printers and tape drives — dedicated resources. Think of one special crayon in a classroom: only one child can hold it at a time, and it comes back only when that child hands it over. The CPU sat at the opposite pole. The scheduler of chapter 3 took it away every quantum, so it was the perfectly preemptible resource — the easiest thing in the room to share. Memory is the biggest prize between the poles, and the one the operating system slices most finely. Much of what a modern kernel actually does all day is manage memory. This chapter finally prices it, and the pricing starts here.',
  },
  {
    kind: 'para',
    text: "Chapter 2 handed every process an address space — a private, flat pretend memory that begins at address 0, the same pretend memory that fork copied when it cloned a process — and then deliberately never asked how the pretend was paid for. This lesson begins the payment plan. The address space now walks through a hardware mapper called the **memory-management unit**, and the first allocation discipline we price is the oldest and simplest: keep the whole program in one **contiguous** block of memory — one unbroken piece, no gaps — guard the block with two registers, and hand new programs blocks carved from a list of free **holes**. The discipline is fast, easy to reason about — and terminally ill. Its disease has a name, **fragmentation**, and this lesson takes that disease's full history: the two forms it takes, the counting rule that measures it, and the one cure available at this level.",
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The two addresses — logical versus physical, the pretend and the real, and the MMU that maps between them at run time.',
      'The base and limit registers — the simplest MMU there is: one adder and one guard, walked on our own friendly numbers.',
      'Contiguous allocation — variable partitions, our own hole census, and the three fit policies: first fit, best fit, worst fit.',
      'The disease — external and internal fragmentation, the 50-percent rule, and the 190-KB witness.',
      'The cure at this level — compaction: what it costs, and why dynamic relocation is its only legal basis.',
    ],
  },
  { kind: 'heading', text: 'The Two Addresses: One Pretend, One Real' },
  {
    kind: 'para',
    text: 'Start where the hardware starts. In the middle of every instruction cycle the CPU fetches an instruction. It may fetch operands. It may store results back. Every one of those moves carries an address to the memory unit. The memory unit sees nothing but a stream of addresses — it neither knows nor cares how they were generated or what they are for. So here is our thinking trick: ignore the program entirely. Study only the sequence of addresses a running process generates. Two kinds of address live in that stream, and the whole chapter turns on telling them apart.',
  },
  {
    kind: 'para',
    text: 'An address generated by the CPU is a **logical address** — a step counted from the start of the program’s own address space, the language every pointer, every variable reference and every instruction fetch in your code speaks. An address seen by the memory unit — the one actually loaded into the memory’s address register, naming a physical word of DRAM — is a **physical address**. The pretend address and the real address coincide only in the simplest machines. In every system worth studying they differ, and hardware maps one to the other while the program runs. When binding is postponed until execution time, the logical address earns its second name, the **virtual address** — the two terms are used interchangeably. The set of all logical addresses a program can generate is its **logical address space**, and the physical addresses they map to form the **physical address space**.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Logical versus physical — the run-time split',
    text: 'A logical address is generated by the CPU: an offset from the program’s start. A physical address is what the memory unit sees: a word of DRAM. In five-year-old words: the logical address is the number the program shouts, the physical address is the real spot on the memory shelf, and the translator in between turns each shout into a spot. The run-time map from one to the other is performed by the **memory-management unit (MMU)** — a hardware device, not a kernel routine, because the operating system does not sit between the CPU and its memory accesses; the performance penalty would be intolerable. Logical addresses are the program’s truth, physical addresses are the machine’s, and the MMU is the translator standing between the two truths.',
  },
  {
    kind: 'para',
    text: 'Addresses are not born physical; they climb a ladder called **binding** — binding is just the fixing of an address to a memory place — and the rung at which an address is fixed decides everything about where a process may live. Rung one: compile time. If the compiler somehow knows the process’s future residence, it can emit absolute code — but any later move forces a recompilation. Rung two: load time. The compiler emits relocatable code and the loader patches in the final addresses, so a move now only requires a reload. Rung three: execution time. The binding is postponed until the reference itself is made, and the process may be moved even while it runs, provided special hardware does the mapping on every reference. Most operating systems use the execution-time rung, and everything in this chapter assumes it.',
  },
  {
    kind: 'para',
    text: 'Why run time, concretely? Picture many children sharing one bedroom, arriving one at a time. Where a new child sleeps depends on who is already in the room that day. Many processes must coexist the same way: where a process lands depends on which other processes happen to be resident when it arrives — a fact nobody can know at compile time, and one that changes from run to run. Execution-time binding is the only rung that tolerates that uncertainty, and it buys more than flexibility: as this lesson’s last section shows, it is what makes moving a live process legal at all. Two neighbouring tricks postpone work rather than addresses, and deserve a name in passing. **Dynamic loading** keeps routines on disk in relocatable form and loads each only when it is first called — a user-side design discipline needing no special kernel support, invaluable when error handlers dwarf the happy path. **Dynamically linked libraries** postpone linking itself to run time, so one copy of a shared library can serve many processes — though letting several processes share one set of addresses needs the kernel’s help, a debt that 6.2’s paging will repay.',
  },
  {
    kind: 'para',
    text: 'Now the mapper itself, in its simplest possible form — the form early machines used and the form every later scheme generalizes. The MMU keeps two registers. The first, the **relocation register** — also called the **base register** — holds the smallest legal physical address of the running process, and on every memory reference the hardware adds it to the logical address before the word is fetched. It is the adder. The second, the **limit register**, holds the size of the logical range; every generated logical address is compared against it before any addition happens, and an address that fails the comparison **traps** to the kernel as a fatal addressing error. It is the guard. The base translates; the limit guards. One adder and one comparator are the entire machine.',
  },
  {
    kind: 'equation',
    latex: '\\text{physical} = \\text{logical} + \\text{base}',
    note: 'The adder half of the simplest MMU. The guard half never touches the arithmetic: a logical address is legal only while it is strictly below the limit register — a logical address at or above the limit traps to the kernel as a fatal addressing error, before any addition happens. One register adds, one register guards; that is the whole MMU.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The relocation walk, computed step by step',
    steps: [
      'Take the registers as the dispatcher left them: the relocation (base) register holds 4,096 and the limit register holds 1,024 — so the process’s legal logical words run 0 through 1,023. The base is where the block lives; the limit is how long the block is.',
      'So, when the CPU generates the logical address 730, the guard compares: is 730 strictly below 1,024? Yes — pass — and the adder computes 730 + 4,096 = 4,826, the physical address memory receives.',
      'Now, the logical address 500: the guard passes it too (500 is below 1,024), and the adder sends 500 + 4,096 = 4,596 to memory.',
      'Now, the logical address 1,024: the guard asks whether 1,024 is strictly below 1,024 — it is not; equality fails the strict test — so the address traps to the kernel as a fatal error and is never added to anything.',
      'Now, the logical address 1,500: the guard fails it even harder (1,500 is well above 1,024) — the second trap.',
      'Check the window: legal logicals run 0 through 1,023, so legal physicals run 4,096 through 5,119 — and both mapped words, 4,826 and 4,596, sit inside it. Both landings are safe at home.',
      'Hence the walk: 730 → 4,826 and 500 → 4,596 map; 1,024 and 1,500 trap — two landings, two guards fired.',
    ],
    answer: 'Logical 730 maps to physical 4,826; logical 500 maps to 4,596; logical 1,024 and logical 1,500 trap — the guard fires on any logical address at or above the limit.',
  },
  {
    kind: 'figure',
    caption: 'The relocation panel. With relocation register 4,096 and limit register 1,024, the guard passes logical 730 and logical 500, and the adder maps them to physical 4,826 and 4,596; logical 1,024 and 1,500 fail the strict guard and trap as fatal addressing errors. Below, the process’s legal window runs from 4,096 to 5,119 — both landings sit inside it, and both refusals never reach memory.',
    svg: os61RelocationPanelSvg(),
  },
  {
    kind: 'para',
    text: 'The trap is not an inconvenience; it is the protection system. The comparison happens on every address generated in user mode, so a program cannot — accidentally or deliberately — reach into the operating system’s memory or another process’s: any attempt is caught before the fetch and treated as a fatal error for the offender. Could a clever program lower its own guard? No. The registers themselves can be loaded only by the operating system, using special **privileged instructions** available solely in kernel mode. When the CPU scheduler picks the next process, the dispatcher loads that process’s relocation and limit registers as part of the context switch — the pair is per-process state, swapped like any register. And in kernel mode the operating system keeps unrestricted access to all of memory, which is what lets it load programs, dump them for debugging and carry out I/O into user buffers. The same register pair is even what lets the kernel’s own footprint flex, since an idle device driver’s code and buffers can be evicted from memory and reclaimed for other needs.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The guard is strict — read it twice',
    text: 'Legal means strictly below the limit. In five-year-old words: the rope ends one step short of the fence — the last legal word is the last one below the limit, and stepping right on the limit line is already over the rope. With limit 1,024 the legal logicals run 0 through 1,023 — so logical 1,023 maps (to 5,119, the last word of the window) while logical 1,024 already traps, even though it “looks” like it belongs. The exam trap is precisely this off-by-one: equality fails the guard, and 4,096 + 1,024 = 5,120 is one past the last legal word, not a word of the process.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One register, three futures',
    text: 'Notice what the relocation register quietly promises: because the base is added at run time, on every reference, the program’s code contains no physical address at all. A process can therefore be placed anywhere (the loader simply picks a base), moved after loading (the kernel simply rewrites the base — the entire legal basis of this lesson’s compaction), and eventually scattered across many small placements (6.2’s page tables are, at heart, one base per page). The whole chapter hangs off this one adder. Remember that promise; the cure at the end of the lesson will cash it in.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'logical (virtual) address', def: 'The address the CPU generates — a step counted from the start of the program’s own address space. People also call it the virtual address.' },
      { term: 'physical address', def: 'The address the memory unit sees — the one loaded into the memory’s address register, naming a real word of DRAM.' },
      { term: 'memory-management unit (MMU)', def: 'The hardware device that maps logical addresses to physical addresses at run time. This lesson’s MMU is the simplest possible: a relocation register that adds and a limit register that guards — the translator between the pretend and the real.' },
      { term: 'relocation (base) register', def: 'The MMU register holding the smallest legal physical address of the running process; the adder adds it to every logical address at run time.' },
      { term: 'limit register', def: 'The MMU register holding the size of the process’s logical range; the guard checks it, and any logical address at or above the limit traps before reaching memory.' },
      { term: 'binding', def: 'Fixing an address to a memory place. The ladder runs compile time, load time, execution time — only the last rung lets a process move after it has started.' },
      { term: 'logical address space', def: 'All the logical addresses a program can generate, taken together; the physical addresses they map to form the physical address space.' },
    ],
  },
  { kind: 'heading', text: 'One Block per Program: Contiguous Allocation' },
  {
    kind: 'para',
    text: 'With translation and protection in place, the allocation question can finally be asked. Main memory splits into two big partitions — one for the operating system and one for user processes. The operating system may sit at either end, but most systems, Linux and Windows among them, put it in high memory. Inside the user partition, the contiguous scheme has one blunt rule: each process is contained in a single section of memory, contiguous with the section holding the next process — one unbroken stretch, no gaps. The operating system keeps a table recording which parts of memory are available and which are occupied, and admits, queues or rejects arriving processes according to that table. The unit of the table’s free side is the **hole** — a contiguous block of available memory, like an empty shelf space of one exact size.',
  },
  {
    kind: 'para',
    text: 'Holes have a life cycle, like seats at a lunch table. When a request of size n arrives, the system searches the hole set for a block that can hold it. If the chosen hole is too large, it is split — one part is allocated to the arriving process and the remainder returned to the set as a smaller hole. When a process terminates, its block is released back into the set, and if the new hole is adjacent to existing holes the neighbours merge into one larger hole, because two touching free blocks are indistinguishable from a single block. And so memory churns: it starts as one large initial hole and becomes a shifting population of smaller ones. The general question — how to satisfy a request of size n from a list of free holes — is the **dynamic storage-allocation problem**, and it appears wherever blocks are managed, from memory to disk; chapter 7’s file systems will meet it again.',
  },
  {
    kind: 'para',
    text: 'The dynamic storage-allocation problem has many answers, but three policies cover the classical ground. All three read the same hole list; they differ only in which hole they grab. **First fit**, **best fit** and **worst fit** differ only in the choosing — the split-on-allocate and merge-on-release bookkeeping underneath is identical. The choice is where an allocator shows its character, and it is where the exam questions live.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '**First fit.** Take the first hole that is big enough. The scan starts at the beginning of the set — or where the previous first-fit search ended — and can stop the moment a fitting hole is found.',
      '**Best fit.** Take the smallest hole that is big enough. The entire list must be searched unless it is kept sorted by size; the reward is the smallest possible leftover hole.',
      '**Worst fit.** Take the largest hole. The whole list must be searched here too; the reward is the largest leftover — which the policy’s defenders say is more likely to stay useful than the slivers best fit leaves.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Hole, and the variable-partition scheme',
    text: 'A hole is a contiguous block of free memory available for allocation. In five-year-old words: a hole is an empty stretch of shelf, one unbroken piece, big enough to hold a whole new toy box. In the **variable-partition scheme**, partitions are not fixed in advance: each is created to order, may contain exactly one process, and the hole set’s shape is whatever past arrivals and departures have left behind. Our own census map — the one every walk in this lesson reads — is a 330-KB user partition whose free holes sit at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB), with used blocks of 100, 30 and 10 KB packed around them.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The fit policies, walked',
    steps: [
      'Take the census map as the allocator sees it: free holes at offset 100 (50 KB), offset 180 (80 KB) and offset 270 (60 KB) — the list every policy is about to read its own way.',
      'So, the warm-up request of 40 KB: first fit scans from the bottom, the hole at 100 is the first that fits, and it is taken — leaving 50 − 40 = 10 KB behind. Ten kilobytes of shelf room, still free.',
      'Now, the same 40 KB under best fit: the smallest hole that fits is the 50-KB hole at 100 — the same pick, the same 10-KB leftover — so the warm-up does not separate the policies.',
      'Now, the request that does separate them: 55 KB. First fit scans — the hole at 100 fails (50 is below 55), the hole at 180 fits — so 180 is taken, leaving 80 − 55 = 25 KB.',
      'Now, best fit on the same 55 KB: the candidates that fit are 80 and 60, and 60 is smaller, so the hole at 270 is taken — leaving 60 − 55 = 5 KB, a sliver.',
      'Now, worst fit on the same request: the largest hole is the 80 at offset 180, so 180 is taken — leaving 80 − 55 = 25 KB, the biggest leftover, which the policy hopes will be the most useful one.',
      'Check the disagreement: two different placements came out of one hole list — first and worst both take 180, best takes 270.',
      'Hence the separation: 40 KB let first fit and best fit agree, while 55 KB forces them apart — and the leftovers, 25 KB versus a 5-KB sliver, are the raw material of the disease the next section names.',
    ],
    answer: 'The 40-KB request takes the hole at 100 under both first fit and best fit (10 KB left). The 55-KB request separates the policies: first fit takes 180 (25 KB left), best fit takes 270 (5 KB left), worst fit takes 180 (25 KB left).',
  },
  {
    kind: 'figure',
    caption: 'The hole ledger. The census map — used blocks of 100, 30 and 10 KB around free holes of 50, 80 and 60 KB at offsets 100, 180 and 270 — is read three ways for one 55-KB request. First fit takes the hole at 180 (the first big enough, 25 KB left). Best fit takes the hole at 270 (60 KB, the smallest that fits, 5 KB left). Worst fit rejoins first fit at 180 (80 KB, the largest, 25 KB left).',
    svg: os61HoleLedgerSvg(),
  },
  {
    kind: 'table',
    caption: 'The policy census on our own hole list — the 55-KB request is the one that separates them.',
    head: ['Policy', 'The rule it follows', 'Its pick for 55 KB', 'The leftover it leaves'],
    rows: [
      ['First fit', 'Take the first hole that is big enough — scanning can stop as soon as one is found', 'The hole at 180 — the first at least 55 KB (the 50-KB hole fails)', '80 − 55 = 25 KB at 180'],
      ['Best fit', 'Take the smallest hole that is big enough — the whole list must be searched unless kept sorted by size', 'The hole at 270 — 60 KB is the smallest at least 55 KB', '60 − 55 = 5 KB at 270 — a sliver'],
      ['Worst fit', 'Take the largest hole — the whole list must be searched here too', 'The hole at 180 — 80 KB is the largest hole on the map', '80 − 55 = 25 KB at 180 — the biggest leftover'],
    ],
  },
  {
    kind: 'para',
    text: 'Two honest footnotes close the allocation story. First: simulations have shown it again and again — first fit and best fit both beat worst fit on time and storage utilization, while neither of the two is a clear overall winner on utilization. First fit is generally faster, because its scan may stop early. Second: the policies’ leftovers — the 25-KB remainders and the 5-KB sliver of our own walk — are not bookkeeping trivia. They are the raw material of a disease this discipline cannot avoid. What churn does to those leftovers is the next section’s whole subject.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'hole', def: 'One unbroken block of free memory, available for allocation. On our census map: holes at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB).' },
      { term: 'variable-partition scheme', def: 'Allocation in partitions created to order, each holding exactly one process; the hole set’s shape is simply whatever past arrivals and departures left behind.' },
      { term: 'dynamic storage-allocation problem', def: 'How to satisfy a request of size n from a list of free holes — the big general problem the three fit policies answer.' },
      { term: 'first fit', def: 'Take the first hole that is big enough; the scan can stop at the first fit.' },
      { term: 'best fit', def: 'Take the smallest hole that is big enough; the whole list must be searched unless kept sorted by size.' },
      { term: 'worst fit', def: 'Take the largest hole; the whole list must be searched, and the leftover is the largest.' },
    ],
  },
]

// ==================== seat 61 — part-os61-b.ts ====================

// Figure 3 — THE FRAGMENTATION WITNESS (pins-os6.txt §A: the external-fragmentation
// witness, OUR OWN — the three holes total 190 KB, yet a 100-KB request cannot be
// placed: no single hole is at least 100 KB, and first/best/worst all refuse).
function os61FragmentationWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const used = (x: number, w: number): string =>
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1"/>`
  const hole = (x: number, w: number): string =>
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  const mapText = (x: number, text: string, fill: string, size: number): string =>
    `<text x="${x}" y="76" text-anchor="middle" fill="${fill}" font-size="${size}" ${halo}>${text}</text>`
  const tick = (x: number, label: string): string =>
    `<line x1="${x}" y1="90" x2="${x}" y2="97" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="${x}" y="110" text-anchor="middle" fill="#64748b" font-size="10.5">${label}</text>`
  const refuse = (x: number, title: string, l1: string, l2: string): string =>
    `<rect x="${x}" y="168" width="200" height="86" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="${x + 100}" y="190" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">${title}</text>` +
    `<text x="${x + 100}" y="210" text-anchor="middle" fill="#1e293b" font-size="11.5">${l1}</text>` +
    `<text x="${x + 100}" y="227" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">${l2}</text>` +
    `<text x="${x + 100}" y="248" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">REFUSED</text>`
  return `<svg viewBox="0 0 660 376" role="img" aria-label="The external-fragmentation witness: the memory map holds free holes of 50, 80 and 60 KB totalling 190 KB, yet a 100-KB request is refused by first fit, best fit and worst fit alike, because the largest single hole is 80 KB — the memory is there, the contiguity is not." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the witness — 190 KB of free memory, one refused request</text>
${used(20, 180)}${mapText(110, 'used · 100 KB', '#334155', 11.5)}
${hole(200, 90)}${mapText(245, 'hole · 50 KB', '#d97706', 11.5)}
${used(290, 54)}${mapText(317, 'used · 30', '#334155', 10)}
${hole(344, 144)}${mapText(416, 'hole · 80 KB', '#d97706', 11.5)}
${used(488, 18)}
${hole(506, 108)}${mapText(560, 'hole · 60 KB', '#d97706', 11.5)}
${tick(20, '0')}${tick(200, '100')}${tick(344, '180')}${tick(506, '270')}${tick(614, '330')}
<text x="614" y="126" text-anchor="end" fill="#059669" font-size="10.5">offsets in KB</text>
<rect x="195" y="126" width="270" height="30" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="330" y="146" text-anchor="middle" fill="#7c3aed" font-size="12.5" font-weight="700">the request: 100 KB — one contiguous block</text>
${refuse(20, 'first fit', 'scans 50, 80, 60 —', 'no hole ≥ 100 KB')}
${refuse(230, 'best fit', 'needs the smallest ≥ 100 —', 'no fitting hole exists')}
${refuse(440, 'worst fit', 'the largest hole: 80 KB', '80 &lt; 100 KB')}
<rect x="20" y="272" width="300" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="170" y="292" text-anchor="middle" fill="#1e293b" font-size="11.5">the sum of the free holes:</text>
<text x="170" y="313" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="700">50 + 80 + 60 = 190 KB free</text>
<rect x="340" y="272" width="300" height="52" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="490" y="292" text-anchor="middle" fill="#1e293b" font-size="11.5">the largest single hole:</text>
<text x="490" y="313" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">80 KB &lt; 100 KB — too small</text>
<text x="330" y="356" text-anchor="middle" fill="#dc2626" font-size="13.5" font-weight="700">the memory is there — the contiguity is not: external fragmentation</text>
</svg>`
}

export const blocks61b: Block[] = [
  {
    kind: 'para',
    text: 'Whatever the policy chose, the choice left something behind — and the leftovers are where the discipline’s disease lives. **External fragmentation** exists when there is enough total memory space to satisfy a request but the available spaces are not contiguous: storage has been fragmented into a large number of small holes. This is not a rare sickness; it is the steady state of any variable-partition system. Watch why. Every split of a too-large hole manufactures a remainder. Every departure leaves a block-shaped gap. And churn grinds the free space into scattered pieces. In the worst case there is a block of wasted memory between every two processes — free, unusable, and mocking — while, had the pieces been one big free block, the system might have been able to run several more processes.',
  },
  {
    kind: 'para',
    text: 'Watch the disease build itself on our own map. The user partition began life as one large hole. Processes arrived and were carved from it, each carving leaving a remainder. Processes departed, leaving gaps that no later arrival happened to fit exactly. Notice something unfair: nothing in that history required a mistake. Every individual decision was sensible, every policy did its job, the bookkeeping was flawless. The result is still the census map: used blocks of 100, 30 and 10 KB separated by free holes of 50, 80 and 60 KB at offsets 100, 180 and 270. The free memory is all there; it is simply not in one place. And the price is not pretend — every refused process is one less resident job for chapter 3’s scheduler to multiplex, so the disease quietly taxes the whole system’s degree of multiprogramming.',
  },
  {
    kind: 'para',
    text: 'Now meet the witness — the one scene this lesson exists to plant in your memory. The three holes total 50 + 80 + 60 = 190 KB of free memory, nearly twice the size of many perfectly reasonable requests. A 100-KB process asks to be loaded, and the allocator walks its list. 50 is too small. 80 is too small. 60 is too small. First fit scans and finds nothing that fits. Best fit searches for the smallest hole that fits and discovers that no hole fits at all. Worst fit takes the largest hole on offer, the 80 — and 80 is still 20 KB short of the request. All three policies refuse — the arriving process waits in a queue or is rejected outright — while almost two hundred kilobytes of memory sit idle. Can you feel the unfairness? The memory is there. The one unbroken piece is not.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The fragmentation witness, audited',
    steps: [
      'Take the arithmetic first: the three holes total 50 + 80 + 60 = 190 KB of free memory — nearly twice the incoming request.',
      'So, ask what the request actually needs: one contiguous block of 100 KB, because contiguity is this discipline’s non-negotiable demand — no two-hole trick, no crumbs.',
      'Now, audit each policy: first fit scans 50, 80 and 60 and finds nothing at least 100 KB — refused; best fit looks for the smallest hole that is at least 100 KB and finds that no such hole exists — refused; worst fit takes the largest hole, 80 KB, and 80 is below 100 — refused.',
      'Check the best any policy could do: the largest single hole is 80 KB, still 20 KB short of the request.',
      'Hence the witness: 190 KB of capacity, zero ability to host one 100-KB request — external fragmentation, the disease of the discipline itself, not of any policy.',
    ],
    answer: 'All three policies refuse the 100-KB request: the holes total 190 KB, but the largest single hole is 80 KB — the memory is there, the contiguity is not.',
  },
  {
    kind: 'figure',
    caption: 'The external-fragmentation witness. The census map holds free holes of 50, 80 and 60 KB — 190 KB in all — yet the 100-KB request is refused by every policy. First fit finds nothing that fits. Best fit finds no fitting hole to be the smallest of. Worst fit’s best offer is 80 KB, still 20 KB short. The arithmetic beneath: 190 KB of capacity, 80 KB of contiguity.',
    svg: os61FragmentationWitnessSvg(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'External fragmentation',
    text: 'External fragmentation exists when the total free memory suffices for a request but no single hole does — the free space lies scattered between the allocated blocks. In five-year-old words: you have enough cookie crumbs to make one whole cookie, but crumbs are not a cookie — no single piece is big enough, and crumbs will not smash back together by themselves. Our witness: holes of 50, 80 and 60 KB, totalling 190 KB, refuse a 100-KB request under every fit policy. The memory is there; the contiguity is not. The name is “external” because the waste lies outside every allocated block, in the gaps between them.',
  },
  {
    kind: 'para',
    text: 'A natural objection deserves a straight answer. The memory is there — why not simply hand the process two holes, 80 KB here and 20 KB there? Because everything built in this lesson so far assumes one block. The relocation register holds one base; logical address k maps to base + k; there is no register value that can mean “k maps here for a while, then somewhere else.” So the contiguity demand is not a fussy preference of the allocator — it is a structural consequence of the one-base MMU. Hold that thought through the cure that follows, because the escape that finally works is exactly a base per piece of the program — and a per-piece base table is what 6.2 will call a page table.',
  },
  {
    kind: 'para',
    text: 'No choice of policy rescues the system, though the choice does move the disease around. First fit is better for some systems, best fit for others. Even the little detail of which end of a free block the allocator carves from — high end or low end — changes the shape of the leftovers left behind. But the one thing no policy can do is place a request that no single hole can hold. Arithmetic beats cleverness, every time. External fragmentation is a property of the discipline itself, not a bug in any of its policies.',
  },
  {
    kind: 'para',
    text: 'Fragmentation has a second face, and it is the price of the classic attempt to avoid the first. To stop the hole set from grinding into slivers, the natural move is to abandon variable partitions for **fixed partitions**: break physical memory into fixed-size blocks and allocate only in units of the block size. Then every request is served by whole blocks, whatever the map looks like, and the hole set can never fragment. But here is the catch: a process whose need is not an exact multiple of the block size receives slightly more memory than it asked for, and the difference is dead weight. That is **internal fragmentation** — unused memory internal to a partition, allocated to the process and untouchable by anyone else. On our own numbers: an 80-KB fixed partition hosting a 55-KB process strands 80 − 55 = 25 KB inside the partition, allocated, owned, never touched. The total internal waste of a system is the sum of these differences across all its allocations.',
  },
  {
    kind: 'para',
    text: 'The two wastes differ in every way that matters. External waste lies between allocations and belongs to no one. Internal waste lies inside an allocation and belongs to someone who cannot use it. External waste can be slid together and rebuilt — that is the next section’s cure — while internal waste cannot be moved at all, because it is welded inside a partition the process owns. Say it as a slogan and keep it: external is a disease of placement, internal a disease of granularity.',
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
    text: 'Statistical analysis of first fit, run over long allocation histories, observes that given N allocated blocks, roughly another 0.5N blocks’ worth of memory is lost to fragmentation — so that as much as one-third of memory may be unusable. In five-year-old words: when first fit plays the splitting game for a long, long time, about half as much space again as it handed out gets lost in slivers — for every two toy boxes it places, one more toy box’s worth of room ends up wasted. This lesson names the rule — the **50-percent rule** — and declines to derive it: it is an empirical observation about what scanning-and-splitting does at scale, and it is historically the observation that motivated best-fit research. Keep it as a census line, not a theorem: N allocated, about 0.5N lost, one-third at risk.',
  },
  { kind: 'heading', text: 'The Cure at This Level: Compaction' },
  {
    kind: 'para',
    text: '**Compaction** is the attempt to shuffle the contents of memory so as to place all the free memory together in one large block. The goal is exactly the reverse of the disease: instead of many scattered holes, one big hole. Picture pushing all the furniture to one wall of the room, so the middle opens up. The simplest version walks the block table from the floor of the partition upward: every used block slides down until it touches the block below it, and the space it vacates joins the hole above. When the walk finishes, the used blocks form one solid prefix and every free byte has merged into a single hole at the top. On our census map the used blocks — 100 + 30 + 10 = 140 KB — would pack the bottom of the partition, and one 190-KB hole would stand above them: more than large enough for the 100-KB request that every policy just refused.',
  },
  {
    kind: 'para',
    text: 'The precondition is quiet but absolute: compaction is possible only if relocation is **dynamic** — done at execution time. Why? Slide a labelled toy box, and its label must still point at the same toy. If addresses were bound at assembly or load time, moving a process would be fatal: its physical landing spots would be literally written into its instructions, and after a slide every load and store would still name the old words — the moved process would read its neighbour’s memory or trap. But this lesson’s MMU adds the base register at run time, on every single reference, so a moved process needs exactly one change: a rewritten relocation register. No instruction changes and no data changes; the kernel performs one privileged store, and the process continues, now landing its logical words in a new neighbourhood. That is the whole legal basis of compaction — and it is why the register pair earned the opening section of this lesson.',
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
    note: 'Every used block above the floor is copied once — each one pays a copying toll. On our census map the walk moves 30 + 10 = 40 KB of used blocks and rebuilds one 190-KB hole — possible only because the base is added at run time, so a moved process is simply a process with a new register value.',
  },
  {
    kind: 'para',
    text: 'The cost is honest and unpopular. Every block above the floor must be copied — on our map, 30 + 10 = 40 KB of used blocks move so that 190 KB of contiguity can be rebuilt — and while the copy runs, the CPU is doing nothing but shuffling bytes. Compaction is also, at best, a patch. The very next allocation from the big hole splits it again, the splits leave slivers again, and the disease regrows from the same arithmetic. A system may compact after every refusal, or on a timer, or never — each schedule trades CPU time against admission, and none of them cures anything. So here is the structural verdict this lesson has been building toward: the cure that actually survives is not cleverer shuffling of contiguous blocks — it is to stop demanding contiguity at all.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'external fragmentation', def: 'In total there is enough free memory for a request, but no single hole is large enough — the waste lives between the allocated blocks. Our witness: 190 KB free, a 100-KB request refused.' },
      { term: 'internal fragmentation', def: 'Memory allocated to a process but never used by it — the waste lives inside an allocated block. Our witness: an 80-KB fixed partition hosting a 55-KB process wastes 25 KB inside.' },
      { term: 'fixed partitions', def: 'Physical memory broken in advance into fixed-size blocks, allocated only in whole units — the scheme whose rounding waste is internal fragmentation.' },
      { term: 'the 50-percent rule', def: 'The empirical observation that first fit, given N allocated blocks, statistically loses about 0.5N blocks’ worth of memory to fragmentation — as much as one-third unusable. Named, not derived.' },
      { term: 'compaction', def: 'Shuffling memory so all free space forms one large hole — sliding used blocks toward one end and rewriting their relocation registers. Legal only under dynamic relocation; paid for in copying.' },
    ],
  },
]

// ==================== seat 61 — part-os61-c.ts ====================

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
    `<rect x="${x}" y="${y0}" width="${w}" height="32" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1"/>`
  const hole = (x: number, w: number, y0: number): string =>
    `<rect x="${x}" y="${y0}" width="${w}" height="32" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  const barText = (x: number, y0: number, text: string, fill: string, size: number): string =>
    `<text x="${x}" y="${y0 + 20}" text-anchor="middle" fill="${fill}" font-size="${size}" ${halo}>${text}</text>`
  return `<svg viewBox="0 0 660 282" role="img" aria-label="The compaction panel: before, the used blocks A, B and C are separated by holes of 50, 80 and 60 KB; after sliding B and C to the floor, the used blocks pack 0 through 140 and one 190-KB hole remains, hosting the 100-KB request with 90 KB left — B and C merely get rewritten relocation registers, possible only because the base is added at run time, at the cost of copying 40 KB of used blocks." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">compaction — slide the used blocks to the floor, rebuild one hole</text>
<text x="20" y="52" fill="#334155" font-size="12" font-weight="700">before — three scattered holes, the 100-KB request waiting</text>
${used(20, 180, 58)}${barText(110, 58, 'A · 100 KB', '#334155', 11)}
${hole(200, 90, 58)}${barText(245, 58, 'hole 50', '#d97706', 11)}
${used(290, 54, 58)}${barText(317, 58, 'B · 30', '#334155', 10.5)}
${hole(344, 144, 58)}${barText(416, 58, 'hole 80', '#d97706', 11)}
${used(488, 18, 58)}${barText(497, 58, 'C', '#334155', 10)}
${hole(506, 108, 58)}${barText(560, 58, 'hole 60', '#d97706', 11)}
<line x1="317" y1="96" x2="235" y2="144" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,4"/>
${head(227, 150, -0.857, 0.514, '#7c3aed')}
<line x1="497" y1="96" x2="271" y2="144" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,4"/>
${head(263, 150, -0.974, 0.225, '#7c3aed')}
<text x="20" y="132" fill="#64748b" font-size="11">A never moves — already at the floor</text>
<text x="20" y="168" fill="#334155" font-size="12" font-weight="700">after — the used blocks packed at the floor, one 190-KB hole</text>
${used(20, 180, 172)}${barText(110, 172, 'A · 100 KB', '#334155', 11)}
${used(200, 54, 172)}${barText(227, 172, 'B · 30', '#334155', 10.5)}
${used(254, 18, 172)}${barText(263, 172, 'C', '#334155', 10)}
${hole(272, 342, 172)}
<rect x="272" y="172" width="180" height="32" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.2"/>
<text x="362" y="192" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">the 100-KB request — placed</text>
<rect x="452" y="172" width="162" height="32" fill="#94a3b8" stroke="#d97706" stroke-width="1.2"/>
<text x="533" y="192" text-anchor="middle" fill="#1e293b" font-size="11" ${halo}>90 KB left</text>
<text x="20" y="226" fill="#1e293b" font-size="12">B slides from offset 150 to 100, C from 260 to 130 — each needs only a rewritten base register</text>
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
<text x="330" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the two faces of the waste — between allocations, and inside one</text>
<rect x="20" y="44" width="300" height="252" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
${line(170, 68, 'EXTERNAL', '#1e293b', 14, true)}
${line(170, 86, 'the holes exist, but scattered', '#64748b', 12)}
<rect x="36" y="102" width="66" height="24" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="69" y="119" text-anchor="middle" fill="#d97706" font-size="11" ${halo}>50</text>
<rect x="110" y="102" width="106" height="24" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="163" y="119" text-anchor="middle" fill="#d97706" font-size="11" ${halo}>80</text>
<rect x="224" y="102" width="80" height="24" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="264" y="119" text-anchor="middle" fill="#d97706" font-size="11" ${halo}>60</text>
${line(170, 150, 'sum: 50 + 80 + 60 = 190 KB free', '#1e293b', 12)}
${line(170, 170, 'the request: 100 KB — refused', '#dc2626', 12, true)}
${line(170, 190, 'the waste lives BETWEEN the', '#d97706', 11.5)}
${line(170, 206, 'allocated blocks — in the holes', '#d97706', 11.5)}
${line(170, 232, 'cure here: compaction — or stop', '#64748b', 11.5)}
${line(170, 248, 'demanding contiguity (6.2’s frames)', '#64748b', 11.5)}
<rect x="340" y="44" width="300" height="252" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
${line(490, 68, 'INTERNAL', '#1e293b', 14, true)}
${line(490, 86, 'the partition outsizes the process', '#64748b', 12)}
<rect x="366" y="102" width="248" height="24" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<rect x="366" y="102" width="165" height="24" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.2"/>
<text x="448" y="119" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">the 55-KB process</text>
<rect x="531" y="102" width="83" height="24" fill="#94a3b8" stroke="#d97706" stroke-width="1.2"/>
<text x="572" y="119" text-anchor="middle" fill="#1e293b" font-size="10" ${halo}>25 KB unused</text>
${line(490, 150, 'one 80-KB fixed partition', '#1e293b', 12)}
${line(490, 170, '80 − 55 = 25 KB lost INSIDE', '#dc2626', 12, true)}
${line(490, 190, 'allocated, owned — never touched,', '#d97706', 11.5)}
${line(490, 206, 'invisible to every other process', '#d97706', 11.5)}
${line(490, 232, 'cure here: none at this level —', '#64748b', 11.5)}
${line(490, 248, 'only smaller allocation units', '#64748b', 11.5)}
<text x="330" y="336" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">external is a disease of PLACEMENT — internal is a disease of GRANULARITY</text>
</svg>`
}

export const blocks61c: Block[] = [
  { kind: 'heading', text: 'Where the Discipline Dies of Its Own Arithmetic' },
  {
    kind: 'para',
    text: 'Set the lesson’s numbers side by side and read the autopsy. The holes held 190 KB while the largest single hole held 80 — capacity without contiguity, and a 100-KB request refused by every policy in the house. The 50-percent rule says the condition is not an accident but a tendency: at scale, first fit statistically leaves about half the free-hole total in unusably small pieces. Compaction can rebuild the big hole — but it pays by copying every block above the floor. On our map that is 40 KB of copying to recover 190 KB of contiguity, and the very next allocation splits the recovered hole again. The discipline is not losing to bad luck. It is dying of its own arithmetic.',
  },
  {
    kind: 'para',
    text: 'The escape is to drop the demand that kills it. Contiguous allocation’s non-negotiable is that a request of size n must find a single hole at least n large — and no policy, however clever, can satisfy that demand from a map ground into slivers. So the surviving cure changes the demand itself: permit the logical address space of a process to be noncontiguous in physical memory. Cut logical memory into fixed-size **pages** and physical memory into same-size **frames**, and any page can land in any free frame — a page-sized placement always finds a page-sized slot, whatever the map looks like, like same-size puzzle pieces instead of one giant piece. That is **paging**, the most common memory-management scheme in computing, and it is 6.2’s whole subject. External fragmentation dies by construction — no hole can ever be too small for a unit of one frame — while internal fragmentation survives only as sub-page rounding, the last residue of the disease this lesson diagnosed.',
  },
  {
    kind: 'para',
    text: 'What carries forward unchanged is the addressing machinery this lesson built. The two addresses stay. The MMU stays. The run-time addition of a base stays — the base simply shrinks from one register per process to one base per page, which is what a page table is. The resource thread continues too. Chapter 5’s tables priced dedicated resources, memory is the biggest and most finely sliced one, and the page frame is the unit that will make preemption cheap — 6.3 will take frames away from running processes mid-flight, and 6.4 will price what happens when too few remain. The backing store that makes the whole illusion possible gets its own craft in chapter 7. Nothing you learned here is wasted. The discipline dies, but its registers inherit everything.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE lens — repeat marks',
    text: 'Two numerical shapes from this lesson are repeat marks in GATE CSE and in UGC NET’s operating-systems portions. First, the translation: given a base, a limit and a logical address, produce the physical address or name the trap — and remember the comparison is strict (legal means logical strictly below the limit; logical 1,024 with limit 1,024 traps). Second, the fit: given a hole list and a request, name each policy’s pick and its leftover — on our census, the 55-KB request separates first fit (the hole at 180, 25 KB left) from best fit (the hole at 270, 5 KB left), while worst fit rejoins first fit at 180. Train both directions: numbers to verdict, and verdict back to numbers.',
  },
  {
    kind: 'formula',
    name: 'The base-plus-limit translation',
    latex: '\\text{physical} = \\text{logical} + \\text{base} \\quad (\\text{legal only while } \\text{logical} < \\text{limit})',
    note: 'The whole MMU of this lesson in one line. The base is added at run time — which is what lets a process move (compaction now, pages in 6.2). The limit is compared strictly — legal logicals run 0 through limit − 1, so with limit 1,024 the word 1,023 maps to 5,119 while 1,024 already traps. One line: one adder, one guard.',
  },
  {
    kind: 'para',
    text: 'Contiguous allocation was the first discipline, and it earned its retirement honestly: two registers, a hole list, three policies — and a disease no policy can cure. The next lesson keeps the registers and drops the contiguity. The frame is waiting.',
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
        explain: 'The guard passes (730 is strictly below 1,024) and the adder does the only arithmetic the scheme knows: 730 + 4,096 = 4,826, the pinned walk. Option 1 quotes a real landing, but the wrong one — 4,596 is where logical 500 lands, the other half of the same witness, not the answer to this reference. Option 2 adds the base to the limit (4,096 + 1,024 = 5,120) — that is one past the last legal word, the exclusive end of the window, not a word any reference maps to. Option 3 forgets the MMU entirely: under execution-time binding the logical address is never sent to memory as-is — that is the entire point of the relocation register. Option 4 invents a violation: 730 is comfortably below 1,024, and the trap condition is logical at or above the limit, which 730 does not meet.',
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
        explain: 'The guard’s test is strict: a logical address is legal only while it lies strictly below the limit, and 1,024 equals the limit — equality fails, so the address traps before any addition, exactly as the pinned walk says. Option 0 is backwards: logical 0 is the first legal word, and it maps to the base itself, 4,096. Option 2 falls for the classic off-by-one — 1,023 is the last legal word (it maps to 5,119), and “last” does not mean “illegal”; this is the distractor to train against. Option 3 mixes up the two registers’ jobs: 500 and 730 both lie below the limit and both map (to 4,596 and 4,826), and the guard never looks at physical addresses anyway. Option 4 misstates the operand — the limit is compared against the logical address, and 4,096 is a physical address, the window’s base.',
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
        explain: 'Best fit takes the smallest hole that is big enough. The hole at 100 is out (50 is below 55), so the candidates are 80 and 60, and 60 is smaller — the hole at 270 is taken, leaving 60 − 55 = 5 KB, the pinned separation. Option 0 quotes first fit’s scanning rule — and the hole at 100 could not host the request anyway. Option 1 quotes worst fit’s rule: it is true that 80 KB is the largest hole, but that fact is irrelevant to best fit, which makes the leftover small rather than making headroom big. Option 2 is first fit’s actual pick — 180 is the first hole that fits — and this 55-KB request is exactly the one chosen to separate the policies. Option 4 invents a refusal: refusals happen when no hole fits at all (the 100-KB witness), and two holes fit here.',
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
        explain: 'This is external fragmentation by definition: the total free memory (190 KB) far exceeds the request (100 KB), but the largest single hole is 80 KB, so no policy can place it — the waste lies between the allocated blocks, and the memory is there while the contiguity is not. Option 0 names the other disease: internal fragmentation is waste inside an allocated block, the fixed-partition rounding, and nothing here was allocated too big. Option 1 cites the 50-percent rule — an empirical measurement of how much memory first fit leaves unusable at scale, a statistic about slivers, not the name of this event. Option 3 drags in the limit register, which guards one process’s address space; the allocator’s refusal uses no MMU register at all. Option 4 borrows chapter 5’s starvation — but starvation is waiting forever while others keep being served, and this request is not being overtaken in any queue: it is unplaceable outright, and no service order can ever host it.',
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
        explain: 'Compaction moves processes, and moving a process is safe only if no physical address is baked into it. Under dynamic relocation the MMU adds the base register on every reference at run time, so a moved process needs exactly one change — a rewritten relocation register, one privileged store — and its code is untouched: the pinned compaction honesty. Option 0 mixes up the registers’ jobs: the limit guard protects the address space and plays no part in whether a move is legal. Option 1 describes hole coalescing, the bookkeeping merge that happens on releases; it neither enables nor explains moving live processes. Option 2 is true of many systems but irrelevant — where the operating system sits does not decide whether user processes may be moved. Option 3 turns the cost upside down: compaction copies the used blocks (the holes are what it is trying to create), and if it copied only holes it would copy nothing at all.',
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
              'Take the two registers as given: the base 4,096 is what gets added to every passing address, and the limit 1,024 is what the guard compares against — strictly.',
              'So, logical 730: the guard asks whether 730 lies below 1,024 — yes — and the adder computes 730 + 4,096 = 4,826.',
              'Now, logical 500: the guard passes it too, and 500 + 4,096 = 4,596.',
              'Now, logical 1,024: the guard asks whether 1,024 lies below 1,024 — it is not; equality fails the strict test — so the address traps and is never added to anything.',
              'Now, logical 1,500: the guard fails it as well (1,500 is far above 1,024) — the second trap.',
              'Check the window: legal logicals run 0 through 1,023, so legal physicals run 4,096 through 5,119 — and both mapped words, 4,826 and 4,596, sit inside it. Both landings are safe at home.',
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

// ==================== seat 62 — part-os62-a.ts ====================

// =====================================================================
// Seat 6.2 — "Paging: the Translation Walked" — part A (first third).
// Body Figure 1: THE TRANSLATION WALK, both pinned witnesses (pins §B):
// logical 5,243 splits page 5, offset 123 → frame 2 → 2 × 1,024 + 123
// = 2,171; logical 9,828 splits page 9, offset 900 → frame 4 →
// 4 × 1,024 + 900 = 4,996. The offset never changes.
// =====================================================================

// Figure 1 — the translation walk: split, look up, re-glue; the offset
// bypasses the table and meets the frame number at the re-glue.
function os62TranslationWalkSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  // One lane per walk: logical → (p | d) → page-table chip → (f | d) → physical,
  // with the offset arcing UNDER the table (it never enters it).
  const lane = (
    dy: number,
    elbowY: number,
    walkLabel: string,
    logical: string,
    pVal: string,
    dVal: string,
    chipHead: string,
    entry: string,
    fVal: string,
    d2Val: string,
    phys: string,
    arcLabel: string,
  ): string => {
    const chipTop = 66 + dy
    return `
<text x="18" y="${78 + dy}" fill="#059669" font-size="11" font-weight="600">${walkLabel}</text>
<rect x="16" y="${88 + dy}" width="104" height="54" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="68" y="${106 + dy}" text-anchor="middle" fill="#059669" font-size="10.5">logical</text>
<text x="68" y="${129 + dy}" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">${logical}</text>
<line x1="124" y1="${115 + dy}" x2="136" y2="${115 + dy}" stroke="#d97706" stroke-width="2"/>
${head(140, 115 + dy, 1, 0, '#d97706')}
<rect x="142" y="${88 + dy}" width="62" height="54" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="173" y="${106 + dy}" text-anchor="middle" fill="#059669" font-size="10.5">page</text>
<text x="173" y="${129 + dy}" text-anchor="middle" fill="#7c3aed" font-size="14" font-weight="700">${pVal}</text>
<rect x="210" y="${88 + dy}" width="84" height="54" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
<text x="252" y="${106 + dy}" text-anchor="middle" fill="#059669" font-size="10.5">offset</text>
<text x="252" y="${129 + dy}" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">${dVal}</text>
<polyline points="173,${86 + dy} 173,${elbowY} 381,${elbowY} 381,${chipTop - 6}" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
${head(381, chipTop - 3, 0, 1, '#7c3aed')}
<text x="279" y="${elbowY - 6}" text-anchor="middle" fill="#d97706" font-size="10.5">index p</text>
<rect x="322" y="${chipTop}" width="118" height="96" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="381" y="${84 + dy}" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="600">${chipHead}</text>
<line x1="330" y1="${92 + dy}" x2="432" y2="${92 + dy}" stroke="#94a3b8" stroke-width="1"/>
<text x="381" y="${107 + dy}" text-anchor="middle" fill="#94a3b8" font-size="12">· · ·</text>
<rect x="326" y="${112 + dy}" width="110" height="24" fill="#e2e8f0"/>
<text x="381" y="${129 + dy}" text-anchor="middle" fill="#7c3aed" font-size="14" font-weight="700">${entry}</text>
<text x="381" y="${157 + dy}" text-anchor="middle" fill="#94a3b8" font-size="12">· · ·</text>
<line x1="442" y1="${124 + dy}" x2="448" y2="${124 + dy}" stroke="#7c3aed" stroke-width="2"/>
${head(452, 124 + dy, 1, 0, '#7c3aed')}
<rect x="456" y="${88 + dy}" width="62" height="54" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="487" y="${106 + dy}" text-anchor="middle" fill="#059669" font-size="10.5">frame</text>
<text x="487" y="${129 + dy}" text-anchor="middle" fill="#7c3aed" font-size="14" font-weight="700">${fVal}</text>
<rect x="524" y="${88 + dy}" width="84" height="54" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
<text x="566" y="${106 + dy}" text-anchor="middle" fill="#059669" font-size="10.5">offset</text>
<text x="566" y="${129 + dy}" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">${d2Val}</text>
<line x1="612" y1="${115 + dy}" x2="624" y2="${115 + dy}" stroke="#d97706" stroke-width="2"/>
${head(628, 115 + dy, 1, 0, '#d97706')}
<rect x="632" y="${88 + dy}" width="120" height="54" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="692" y="${106 + dy}" text-anchor="middle" fill="#059669" font-size="10.5">physical</text>
<text x="692" y="${129 + dy}" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">${phys}</text>
<path d="M252,${146 + dy} C320,${190 + dy} 500,${190 + dy} 566,${146 + dy}" fill="none" stroke="#059669" stroke-width="2"/>
<text x="409" y="${184 + dy}" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600" ${halo}>${arcLabel}</text>`
  }
  return `<svg viewBox="0 0 780 448" role="img" aria-label="The translation walk on our 16-page machine, both witnesses. Walk one: logical 5,243 splits into page 5 and offset 123; the page table says page 5 lives in frame 2; the offset bypasses the table unchanged and the re-glue builds 2 times 1,024 plus 123, physical 2,171. Walk two: logical 9,828 splits into page 9 and offset 900; page 9 lives in frame 4; physical 4 times 1,024 plus 900 equals 4,996. The offset never changes." ${font}>
<text x="390" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the translation walk — split · look up · re-glue</text>
${lane(0, 52, 'walk 1', '5,243', 'p = 5', '123', 'page table — 16 rows', '5 → 2', 'f = 2', '123', '2,171', 'the offset never changes')}
${lane(140, 198, 'walk 2', '9,828', 'p = 9', '900', 'the same table', '9 → 4', 'f = 4', '900', '4,996', 'd = 900 — unchanged')}
<rect x="16" y="340" width="748" height="88" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="390" y="362" text-anchor="middle" fill="#1e293b" font-size="12.5">walk 1 — logical 5,243 = 5 × 1,024 + 123 · page 5, offset 123 · frame 2 → physical 2 × 1,024 + 123 = 2,171</text>
<text x="390" y="386" text-anchor="middle" fill="#1e293b" font-size="12.5">walk 2 — logical 9,828 · page 9, offset 900 · frame 4 → physical 4 × 1,024 + 900 = 4,996</text>
<text x="390" y="414" text-anchor="middle" fill="#7c3aed" font-size="12.5" font-weight="700">the offset never changes — split, look up, re-glue the SAME offset onto a DIFFERENT frame</text>
</svg>`
}

export const blocks62a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 6.1 ended with a verdict, not a cure. Remember the sad game? Three free holes totaled 190 KB. A process asked for 100 KB. The answer was no — the memory was there, but no single hole was big enough. So we priced the only repair: compaction, sliding everything together. It is expensive, and it works only because the MMU relocates every address at run time. Now look closer, and the story turns uglier. The sickness never lived in the allocation policies. First-fit, best-fit and worst-fit merely read the same hole list three different ways. The sickness lived in the demand itself — the demand that a process occupy one unbroken run of physical memory. This lesson removes that demand. Watch what happens next.',
  },
  {
    kind: 'para',
    text: 'The move is called **paging**, and its preparation is a pair of cuts. Cut the process\u2019s logical address space into fixed-size pieces called **pages**. Cut physical memory into pieces of the very same size called **frames**. Every page is exactly the size of every frame — so think of a cookie tray: every cookie fits every slot. Any free frame can hold any page, and placement stops being a geometry problem. It becomes bookkeeping. A process\u2019s pages scatter across physical memory like cards tucked into different pockets, and the scattering is not a defect — it is the point. No free frame can ever be the wrong size, so the external fragmentation of 6.1 cannot arise at all. The price is that every single memory access must now be translated through a table. This lesson walks that translation, number by number.',
  },
  {
    kind: 'para',
    text: 'Here is the plan for the lesson. We build the page table and its walk on a small machine of our own — 16 pages of 1,024 bytes each — where every step of the arithmetic is small enough to check in your head. Then two bills arrive, and we pay both. Bill one: the table itself grows too big when address spaces get real. The two-level split answers it. Bill two: the walk itself is too slow when every access pays it. The translation look-aside buffer answers it. Segmentation arrives at the end, named honestly as the other possible division of an address space. And 6.3 is already waiting just offstage: once pages are independent units, nothing forces all of them into memory at once. Only some pages need to be resident — and virtual memory is born.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '6.2 — the move: pages and frames, and why external fragmentation dies by construction.',
      '6.2 — the walk: the split, the page table, the frame re-glue, on our own 16-page machine.',
      '6.2 — the size bill: the 1,048,576-entry census and the two-level split.',
      '6.2 — the speed bill: the TLB and the effective-access-time arithmetic.',
      '6.2 — segmentation, named: division by meaning, and the paged-segment hybrid.',
    ],
  },
  { kind: 'heading', text: 'The Move: Same-Size Pieces on Both Sides' },
  {
    kind: 'para',
    text: 'The definitions first, because everything else hangs on them. Physical memory is divided into fixed-size blocks called **frames**. A frame is the unit the allocator hands out, and its size is fixed by the hardware. A process\u2019s logical address space is divided into blocks of that same size called **pages**. A page is the unit of the process\u2019s demand. The equality is the entire trick. In 6.1 a request succeeded only where one sufficiently large hole existed. Here, a request for a page succeeds wherever any free frame exists, because every frame is a perfect fit. The backing store is cut the same way — into blocks the size of frames, or small clusters of them — so a page moves between disk and memory as a whole unit and is never re-packed.',
  },
  {
    kind: 'para',
    text: 'Loading a process becomes a loop a first-year student could write. Say the process spans n pages. The operating system takes n frames off its **free-frame list** — a plain list of unallocated frame numbers — and fills in the process\u2019s **page table** as it loads. Page 0 goes into one frame, and its frame number is recorded. Page 1 goes into another. And so on. Two tables now exist, and the difference between them matters. The per-process page table maps that process\u2019s page numbers to frame numbers. The system-wide **frame table** has one entry per physical frame and records whether it is free or, if not, which page of which process holds it. The frame table is the allocator\u2019s ledger. The page table is the translator\u2019s map — and the translator consults it on every reference.',
  },
  {
    kind: 'para',
    text: 'So what dies, and what survives? External fragmentation dies by construction. A free frame is already frame-shaped, and no arrangement of pages can make it unusable to another page. Internal fragmentation survives in miniature. A process whose last page is half empty still occupies a whole frame, so the waste is bounded by the tail of the last page. That is the fixed-partition disease of 6.1 returning — but capped at one page instead of poisoning the whole allocator. Compaction, 6.1\u2019s expensive rescue, becomes unnecessary rather than merely possible. There is nothing to slide together, because no arrangement of pages is better than any other. The disease that killed contiguity is dead the moment contiguity stops being required.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Paging — the definition',
    text: 'Physical memory is divided into fixed-size frames; each process\u2019s logical address space is divided into pages of the same size; a per-process page table maps page number to frame number, and the MMU performs the mapping on every memory reference. Any free frame may hold any page — which is why external fragmentation cannot arise: no free frame is ever the wrong size. In five-year-old words: cut your drawing into little squares, and cut the wall into little squares of the very same size. Now any square of your drawing can be pinned onto any free square of the wall, and a lookup card tells you which square went where.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The allocator\u2019s whole job becomes \u201cnext from the list\u201d',
    text: 'Compare the placement questions. In 6.1 the allocator asked \u201cwhere is a hole big enough, and which policy chooses it?\u201d — three policies, three answers, all eventually defeated by scattering. In paged memory the question is just \u201cis the free-frame list empty?\u201d The answer is either \u201ctake the next frame\u201d or \u201cthe process must wait for memory\u201d. The entire science of placement evaporates. What replaces it is the translation machinery this lesson builds. That trade — placement for translation — looks like a terrible deal right up until you notice something: translation can be cached. That is exactly where this lesson ends up.',
  },
  {
    kind: 'para',
    text: 'One more gift falls out of the fixed-size cut, and it matters for everything from shared libraries to 6.3\u2019s copy-on-write trick. Translation is per-page and per-process. So two page tables may point their entries at the same frame: one read-only copy of shared code can serve many processes at once, and each process believes it owns that code privately. Chapter 2 introduced the address space as the private world of a process. Paging is what makes the privacy affordable, because the private world and the physical one no longer need the same shape. Sharing is also where the protection bits inside a page-table entry earn their keep. A shared code page must be read-only for everyone, and the hardware must refuse a write. Those bits get their full census later in this lesson, once the walk itself is on the table.',
  },
  {
    kind: 'table',
    caption: 'The allocator before and after the move — 6.1 against 6.2.',
    head: ['The allocator\u2019s question', '6.1 — contiguous allocation', '6.2 — paging'],
    rows: [
      ['Where may this unit live?', 'Only where one hole at least the unit\u2019s whole size fits', 'Any free frame — one page at a time'],
      ['Can free memory scatter uselessly?', 'Yes — external fragmentation, the disease we watched', 'No — every free frame fits every page, by construction'],
      ['What waste remains?', 'External holes, plus internal slack in fixed partitions', 'Internal only, capped at the last page\u2019s tail'],
      ['What does the scheme cost?', 'Compaction to repair — possible only with dynamic relocation', 'A page table per process, and a translation on every single access'],
      ['What does the hardware add?', 'A base register and a limit register', 'The page-table walk — and, to save the walk, a TLB'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'page', def: 'a little block of fixed size, cut out of a process\u2019s logical address space — the unit the CPU\u2019s addresses come in.' },
      { term: 'frame', def: 'a little block of physical memory, exactly the size of a page — the unit the allocator hands out.' },
      { term: 'page table', def: 'the per-process map from page number to frame number — the MMU consults it on every single reference.' },
      { term: 'page-table entry (PTE)', def: 'one row of the page table: a frame number plus the protection bits.' },
      { term: 'free-frame list', def: 'the kernel\u2019s list of unallocated frames — paging\u2019s entire placement policy is \u201ctake the next one\u201d.' },
      { term: 'frame table', def: 'the system-wide table with one entry per physical frame: free, or allocated to which page of which process.' },
    ],
  },
  { kind: 'heading', text: 'The Page Table and the Translation Walk' },
  {
    kind: 'para',
    text: 'Every address the CPU generates is now two numbers glued together. The high-order bits form the **page number** p — which page this address lives in. The low-order bits form the **page offset** (also called the displacement) d — where inside that page the byte sits. Hardware designers choose page sizes as powers of two for one friendly reason: it makes this split free. With page size 2ⁿ, the low n bits ARE the offset and the bits above them ARE the page number — cut apart by wiring rather than by division. Our machine keeps the arithmetic gentle: 16 pages of 1,024 bytes each. Since 1,024 = 2¹⁰, the low ten bits of any address are its offset. Four page-number bits sit above them. And the whole space is 16 × 1,024 = 16,384 bytes.',
  },
  {
    kind: 'equation',
    latex: 'p = \\lfloor a / 2^n \\rfloor, \\qquad d = a \\bmod 2^n',
    note: 'The split of a logical address a under page size 2ⁿ: a division on paper, a bit-slice in practice. On our machine n = 10, and the page number runs 0 through 15.',
  },
  {
    kind: 'para',
    text: 'The walk itself has three moves, and the MMU makes them on every single reference. Move one: extract the page number p and use it as an index into the page table — the page number was never a location, only a row number. Move two: read the page-table entry at row p and take from it the frame number f, along with the protection bits we census shortly. Move three: re-glue — build the physical address as the frame number times the page size, plus the offset. The offset is not looked up, not translated, not touched. It is carried across verbatim. The procedure, written as the hardware lives it:',
  },
  {
    kind: 'algorithm',
    title: 'The MMU walk (single-level table)',
    lines: [
      { code: 'split a → (p, d)', note: 'the page size 2ⁿ slices the address; no arithmetic, just wiring' },
      { code: 'f ← PTE[p].frame', note: 'p indexes the per-process page table; the entry answers with a frame number' },
      { code: 'check PTE[p].protection', note: 'valid and read/write/execute are checked in the same step as the lookup — a violation traps' },
      { code: 'return f × PAGE_SIZE + d', note: 're-glue: the SAME offset lands on the new frame — d never changes' },
    ],
    note: 'Every logical address pays this walk — which is why the table\u2019s size and the walk\u2019s speed become the two bills this lesson must answer.',
  },
  {
    kind: 'equation',
    latex: '\\text{physical address} = f \\times \\text{page size} + d',
    note: 'The frame number replaces the page number; the offset d is copied across unchanged. On our machine: physical = f × 1,024 + d.',
  },
  {
    kind: 'figure',
    caption:
      'The translation walk on our machine, both pinned walks shown as lanes. Left to right: the logical address splits into page and offset; the page number indexes the page table (16 rows, the two our walks touch highlighted); the offset skips the lookup entirely and meets the frame number at the re-glue. Walk 1: 5,243 → page 5, offset 123 → frame 2 → 2,171. Walk 2: 9,828 → page 9, offset 900 → frame 4 → 4,996.',
    svg: os62TranslationWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Now the machine runs. Our own frame map — the one this lesson uses everywhere — reads: page 5 lives in frame 2, and page 9 lives in frame 4. The other fourteen rows exist, but they do not need numbers of their own yet. The CPU presents the logical address 5,243, and the MMU walks it end to end:',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the address 5,243 through our page table.',
    steps: [
      'Take the logical address $5{,}243$ and the page size $1{,}024 = 2^{10}$: ten low bits of offset, the bits above them the page number.',
      'So, split by division: $5 \\times 1{,}024 = 5{,}120$, and $5{,}243 - 5{,}120 = 123$ — page 5, offset 123.',
      'Now read the map: our frame map says page 5 lives in frame 2.',
      'Re-glue: physical $= 2 \\times 1{,}024 + 123 = 2{,}171$.',
      'Check the span: frame 2 occupies physical bytes $2{,}048$ through $3{,}071$, and $2{,}171$ sits inside it — the walk closes.',
    ],
    answer: 'logical 5,243 → page 5, offset 123 → frame 2 → physical 2,171.',
  },
  {
    kind: 'para',
    text: 'The second walk confirms the pattern on a different page. The CPU issues the logical address 9,828; the split lands on page 9, offset 900, and the map sends page 9 to frame 4. The re-glue closes the walk: 4 × 1,024 + 900 = 4,996. Now notice what the two walks together demonstrate. The same small table served two addresses, and the two pages happened to sit in two different frames — page 5 in frame 2, page 9 in frame 4 — because nothing in the scheme cares which frame a page lands in. That indifference is the freedom that killed external fragmentation. Here it is, seen from inside the hardware.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The classic slip: re-gluing onto the page number',
    text: 'The walk\u2019s last step glues the offset onto the FRAME number — and exam papers love the candidate who glues it onto the page number instead. Run that mistake on our first walk: 5 × 1,024 + 123 = 5,243. The logical address walks in, and the logical address walks out. No translation has occurred. The tell is structural: the physical address must be built from f, the number the TABLE returned, never from p, the number the table was asked about. If your answer to a translation question equals the logical address you were given, you have re-glued onto p.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Offset invariance',
    text: 'If pages and frames share the size 2ⁿ, then every logical address a = p · 2ⁿ + d maps to physical = f · 2ⁿ + d with the same d: the low n bits are never translated. The page number is an index — a row in a table. The offset is a position inside a unit — and since every unit is the same size, the position means the same thing whichever unit holds the page. Carry d through the entire walk unchanged; it is p alone that the machinery replaces. In five-year-old words: when you move to a new house, the house number changes — but bed number 3 in the bunk room is still bed number 3. Nobody translates where you sleep inside the room.',
  },
  {
    kind: 'para',
    text: 'What exactly is in a page-table entry, then? Enough for the walk, and a little more. There is the frame number. Then a handful of bits that say what may be done to this page: whether it is valid at all, whether it may be read, written, or executed, and two bookkeeping flags called dirty and referenced, which we put to work when 6.3 starts evicting pages. On our machine\u2019s census the entry is a few bytes. On a real 32-bit machine the standard is 4 bytes per entry — a number the next section needs, because it multiplies a table straight past a megabyte.',
  },
]

// ==================== seat 62 — part-os62-b.ts ====================

// =====================================================================
// Seat 6.2 — "Paging: the Translation Walked" — part B (middle third).
// Body Figure 2: THE TLB LEDGER (pins §B: TLB 20 ns, memory 100 ns, hit
// ratio 90% → hit 120 ns, miss 220 ns, EAT = 0.9 × 120 + 0.1 × 220 =
// 130 ns; at 99% → 121 ns). Example figure for Illustration 3: THE
// TWO-LEVEL TREE (the 1,024-entry outer page, inner tables, absent ones).
// =====================================================================

// Figure 2 — the TLB ledger: the hit/miss cost tree with the EAT
// arithmetic at 90% and 99%.
function os62TlbLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 780 492" role="img" aria-label="The TLB ledger. The CPU presents a logical address to the TLB, a 20-nanosecond lookup. A hit costs 20 plus 100, that is 120 nanoseconds, one memory access — the data itself. A miss costs 20 plus 100 plus 100, that is 220 nanoseconds, two memory accesses — the page-table entry, then the data. The effective access time is h times 120 plus (1 minus h) times 220: 130 nanoseconds at a 90% hit ratio, 121 nanoseconds at 99%, against 100 nanoseconds unpaged." ${font}>
<text x="390" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the TLB ledger — what one memory reference costs</text>
<rect x="40" y="56" width="120" height="56" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="100" y="78" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">CPU</text>
<text x="100" y="98" text-anchor="middle" fill="#059669" font-size="11">a logical address</text>
<line x1="164" y1="86" x2="228" y2="86" stroke="#d97706" stroke-width="2"/>
${head(232, 86, 1, 0, '#d97706')}
<rect x="236" y="48" width="160" height="76" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="316" y="70" text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="700">TLB</text>
<text x="316" y="88" text-anchor="middle" fill="#059669" font-size="10.5">the cache of TRANSLATIONS</text>
<text x="316" y="106" text-anchor="middle" fill="#64748b" font-size="11">lookup: 20 ns</text>
<line x1="400" y1="78" x2="458" y2="78" stroke="#2563eb" stroke-width="2"/>
${head(462, 78, 1, 0, '#2563eb')}
<text x="432" y="68" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>hit — h</text>
<rect x="468" y="44" width="288" height="104" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="612" y="68" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">HIT — the page number is already there</text>
<text x="612" y="94" text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="700">20 + 100 = 120 ns</text>
<text x="612" y="118" text-anchor="middle" fill="#059669" font-size="11">one memory access — the data itself</text>
<line x1="400" y1="96" x2="460" y2="198" stroke="#dc2626" stroke-width="2"/>
${head(465, 202, 0.524, 0.852, '#dc2626')}
<text x="398" y="160" text-anchor="end" fill="#dc2626" font-size="11.5" font-weight="700" ${halo}>miss — 1 − h</text>
<rect x="468" y="170" width="288" height="122" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="612" y="194" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">MISS — walk the page table, then fetch</text>
<text x="612" y="222" text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="700">20 + 100 + 100 = 220 ns</text>
<text x="612" y="246" text-anchor="middle" fill="#059669" font-size="11">two memory accesses — the PTE, then the data</text>
<text x="612" y="268" text-anchor="middle" fill="#64748b" font-size="10.5">the pair is then installed in the TLB</text>
<line x1="40" y1="312" x2="740" y2="312" stroke="#94a3b8" stroke-width="1.5"/>
<text x="390" y="340" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">EAT = h × 120 + (1 − h) × 220 ns</text>
<text x="390" y="358" text-anchor="middle" fill="#059669" font-size="11">our pinned timing — TLB 20 ns, memory 100 ns</text>
<text x="44" y="388" fill="#1e293b" font-size="11.5">unpaged</text>
<rect x="150" y="372" width="150" height="24" fill="none" stroke="#059669" stroke-width="1.5" stroke-dasharray="6,4"/>
<text x="308" y="388" fill="#334155" font-size="11.5">100 ns</text>
<text x="44" y="420" fill="#1e293b" font-size="11.5">h = 90%</text>
<rect x="150" y="404" width="195" height="24" fill="#d97706"/>
<text x="158" y="420" fill="#ffffff" font-size="12" font-weight="700">130 ns — the pinned walk</text>
<text x="353" y="420" fill="#64748b" font-size="11">= 0.9 × 120 + 0.1 × 220</text>
<text x="44" y="452" fill="#1e293b" font-size="11.5">h = 99%</text>
<rect x="150" y="436" width="182" height="24" fill="#2563eb"/>
<text x="158" y="452" fill="#ffffff" font-size="12" font-weight="700">121 ns — locality at work</text>
<text x="341" y="452" fill="#64748b" font-size="11">= 0.99 × 120 + 0.01 × 220</text>
<text x="390" y="478" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="700">nine points of hit ratio bought nine nanoseconds — the hit ratio is the whole game</text>
</svg>`
}

// The two-level table tree: the address split p₁ | p₂ | d, the outer page,
// one present inner table, and one ABSENT.
function os62TwoLevelTreeSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 780 450" role="img" aria-label="The two-level split of a 32-bit address space with 4-KB pages. The address cuts three ways: p one, 10 bits, indexes the outer page; p two, 10 bits, indexes within an inner table; d, 12 bits, is the offset. The outer page holds 1,024 entries in 4 KB; each inner table holds 1,024 entries in 4 KB. Outer entry 0 points at inner table A, present; outer entry 1 is invalid, so its inner table is absent — never allocated — the sparse win." ${font}>
<text x="390" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the two-level split — page the page table</text>
<text x="90" y="40" fill="#059669" font-size="11">a 32-bit logical address</text>
<rect x="90" y="48" width="188" height="40" fill="#7c3aed"/>
<rect x="278" y="48" width="187" height="40" fill="#d97706"/>
<rect x="465" y="48" width="225" height="40" fill="#059669"/>
<text x="184" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">p₁ — 10 bits</text>
<text x="371" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">p₂ — 10 bits</text>
<text x="577" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">d — 12 bits</text>
<text x="577" y="106" text-anchor="middle" fill="#059669" font-size="10.5">d — the offset, unchanged</text>
<line x1="184" y1="88" x2="184" y2="124" stroke="#d97706" stroke-width="1.5"/>
${head(184, 127, 0, 1, '#d97706')}
<text x="196" y="110" fill="#d97706" font-size="10.5">p₁ picks</text>
<polyline points="371,88 371,132 500,132 500,144" fill="none" stroke="#d97706" stroke-width="1.5"/>
${head(500, 147, 0, 1, '#d97706')}
<text x="435" y="126" text-anchor="middle" fill="#d97706" font-size="10.5" ${halo}>p₂ indexes within</text>
<rect x="90" y="130" width="240" height="140" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="210" y="152" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">outer page — 1,024 entries — 4 KB</text>
<line x1="98" y1="160" x2="322" y2="160" stroke="#94a3b8" stroke-width="1"/>
<rect x="96" y="168" width="228" height="24" fill="#e2e8f0"/>
<text x="210" y="185" text-anchor="middle" fill="#1e293b" font-size="12">0 → inner table A</text>
<text x="210" y="213" text-anchor="middle" fill="#dc2626" font-size="12">1 → ABSENT</text>
<text x="210" y="237" text-anchor="middle" fill="#94a3b8" font-size="12">· · ·</text>
<text x="210" y="259" text-anchor="middle" fill="#94a3b8" font-size="12">1,023 → ·</text>
<rect x="430" y="150" width="180" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="520" y="170" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">inner table A</text>
<text x="520" y="186" text-anchor="middle" fill="#64748b" font-size="10.5">1,024 entries — 4 KB</text>
<line x1="438" y1="194" x2="602" y2="194" stroke="#94a3b8" stroke-width="1"/>
<text x="520" y="212" text-anchor="middle" fill="#059669" font-size="10.5">page → frame</text>
<text x="520" y="232" text-anchor="middle" fill="#1e293b" font-size="11">0 → ·</text>
<text x="520" y="252" text-anchor="middle" fill="#1e293b" font-size="11">1,023 → ·</text>
<line x1="324" y1="180" x2="424" y2="190" stroke="#d97706" stroke-width="1.5"/>
${head(427, 190, 1, 0.098, '#d97706')}
<text x="375" y="170" text-anchor="middle" fill="#d97706" font-size="10.5" ${halo}>points at</text>
<path d="M324,213 C380,300 560,300 630,240" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="7,5"/>
${head(632, 238, 0.759, -0.651, '#dc2626')}
<text x="472" y="296" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>invalid — traps</text>
<rect x="630" y="170" width="140" height="110" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="7,5"/>
<text x="700" y="196" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">inner table B</text>
<text x="700" y="214" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">ABSENT —</text>
<text x="700" y="232" text-anchor="middle" fill="#059669" font-size="10.5">never allocated</text>
<text x="700" y="252" text-anchor="middle" fill="#1e293b" font-size="10.5">the sparse win</text>
<rect x="90" y="352" width="680" height="68" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="430" y="374" text-anchor="middle" fill="#1e293b" font-size="12">the census: 2²⁰ = 1,048,576 entries × 4 B = 4 MB — one flat map per process, too big to hold</text>
<text x="430" y="398" text-anchor="middle" fill="#059669" font-size="11.5">the walk: p₁ picks the outer entry · p₂ indexes the inner table it points at · d rides along unchanged</text>
</svg>`
}

export const blocks62b: Block[] = [
  { kind: 'heading', text: 'The Table Grows Too Big — the Two-Level Split Answers' },
  {
    kind: 'para',
    text: 'Our 16-page machine hides the problem it is about to cause. Count its map: sixteen entries, a few bytes each — small enough to keep anywhere. Now scale honestly, to a machine with a 32-bit logical address space — for a long generation the standard width of a desktop processor — running 4-KB pages. The census runs two divisions. First: 4,096 bytes per page means the low twelve bits of every address are offsets, and the remaining twenty bits name pages. So the space holds 2²⁰ = 1,048,576 pages. Second: a flat page table needs one entry per page — 1,048,576 entries. One million, 1 M in the census\u2019s shorthand, or 1,024 K if you prefer your megabyte in kilos.',
  },
  {
    kind: 'para',
    text: 'Now multiply by the entry size. At 4 bytes per page-table entry — the typical width on such machines — the single-level table comes to 4 MB per process. Sit with that number: 4 MB of map, per process, before the process has stored a single byte of its own. Compare it with 6.1\u2019s entire hardware budget — a base register and a limit register, two registers doing the whole job for a contiguous process. A 4-MB table cannot live in registers. So it lives in main memory, and a page-table base register (PTBR) points at it. That at least keeps context switches cheap, since switching page tables becomes switching one register. But the bill is real: with the table in memory, every memory reference now needs a memory reference just to read its own translation.',
  },
  {
    kind: 'para',
    text: 'The rescue applies paging\u2019s own trick to paging\u2019s own data: page the page table. Split the 2²⁰ entries as 2¹⁰ × 2¹⁰. A small outer page holds 1,024 entries, and each one points at an inner table of 1,024 entries. The outer page costs 1,024 × 4 B = 4 KB — exactly one frame — and so does every inner table. The logical address now cuts three ways. Its twenty page-number bits split 10 + 10: p₁ selects an outer entry, and p₂ indexes within the inner table that entry points at. The twelve offset bits ride along exactly as before. Because translation reads the outer table first and walks inward, this layout is also called a forward-mapped page table: the mapping is followed from the front of the address to the frame.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Draw the two-level split for the 32-bit census.',
    steps: [
      'Take the census first: $2^{20} = 1{,}048{,}576$ entries at 4 B each — a 4-MB flat map per process.',
      'Now split the entry count: $2^{20} = 2^{10} \\times 2^{10}$ — an outer page of 1,024 entries pointing at inner tables of 1,024 entries.',
      'Check the sizes: the outer page is $1{,}024 \\times 4$ B $= 4$ KB; every inner table is 4 KB too; and each inner table maps $1{,}024 \\times 4$ KB $= 4$ MB of address space.',
      'So, the address cuts three ways — $p_1$ (10 bits) picks the outer entry, $p_2$ (10 bits) indexes within that inner table, $d$ (12 bits) is the offset as always.',
      'Hence the sparse win: a process touching pages under only one outer entry allocates the outer page plus that single inner table — 4 KB + 4 KB = 8 KB of map — where the flat table would have billed 4 MB.',
    ],
    answer: 'outer page: 1,024 entries, 4 KB; inner tables: 1,024 entries, 4 KB each; untouched regions leave their inner tables absent.',
    figures: [
      {
        caption:
          'The two-level split of a 32-bit space: the address cuts p₁ | p₂ | d; a 1,024-entry outer page (4 KB) points at 1,024-entry inner tables (4 KB each); an invalid outer entry leaves its inner table absent — never allocated. That is the sparse win.',
        svg: os62TwoLevelTreeSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Where does the win live? In what stays ABSENT. Inner tables are allocated only when some outer entry needs them — that is, when the process actually touches a page in that 4-MB stretch of its address space. An outer entry whose region was never touched simply marks itself invalid. A typical process is a sparse citizen of its own space: a code segment near one end, a stack at the other, a heap growing beside it, and an enormous middle of nothing. A flat table bills for all that nothing at 4 MB. The two-level table bills only for the corners actually used. The map shrinks toward the shape of the demand — and that same shape is exactly what 6.3\u2019s working sets will exploit one lesson from now.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes close the census. First, the split scales worse than it looks: as address spaces grow past 32 bits, the outer page itself grows, and the scheme answers by paging the outer page too — three levels, four levels, each level adding one more memory access to a walk that already feels slow. For 64-bit spaces the hierarchical answer becomes unwieldy, and the named alternatives — hashed page tables and inverted page tables — trade walk length for search instead. Second, this is architecture ground more than operating-system ground. The full x86-64 story — how many levels its tables run, which page sizes it offers — is owned by our sibling volume on computer organization and architecture, and we cross-reference it by name rather than repeat it here. Our business is the economics: levels cost accesses, and accesses are about to become the whole argument.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is paged like the memory it maps',
    text: 'Look at what the two-level split actually did. The outer page is exactly one frame. Each inner table is exactly one frame. An absent inner table is an unallocated frame. The translation machinery is built from the same unit it manages — self-similarity, all the way down. That is why the scheme grows by adding levels rather than by growing tables, and why the sparse-space win is structural rather than clever: the map can no more fragment your memory than the pages can.',
  },
  { kind: 'heading', text: 'The TLB: a Cache of Translations' },
  {
    kind: 'para',
    text: 'State the bill bluntly: with the page table in memory, every data reference pays two memory accesses. One fetches the page-table entry. One fetches the data itself. Memory runs at half speed. That is intolerable as a standing condition, and the fix is the oldest idea in computing: cache what is used repeatedly. The **translation look-aside buffer** (TLB) is a small, fast, associative store on the MMU\u2019s side of memory, holding a few recent TRANSLATIONS. Not data — translations. Each entry carries a page number, the frame number it maps to, and the protection bits that came along. Present it with a page number, and it compares against all its keys at once, answering within nanoseconds whether it already knows where that page lives.',
  },
  {
    kind: 'para',
    text: 'The order of operations decides the economics. On every reference the MMU asks the TLB first. A hit — the page number is already there — hands over the frame number immediately, and the reference proceeds with a single memory access, for the data itself. A miss means the full walk: read the page-table entry from memory, and only then fetch the data — two memory accesses. Afterward, the pair of page number and frame number is installed in the TLB, so the next reference to that page hits. When the TLB is full, an entry must be evicted to make room, and the entries are few enough that this too is a small replacement problem — the same species of question 6.3 will ask about whole pages.',
  },
  {
    kind: 'algorithm',
    title: 'The translation with a TLB (the order that saves the walk)',
    lines: [
      { code: 'e ← TLB.lookup(p)', note: 'the MMU asks the TLB FIRST — before any memory is touched' },
      { code: 'if hit:   f ← e.frame', note: 'one memory access follows: the data itself' },
      { code: 'else:     f ← walk PTE[p] in memory', note: 'a miss pays the table walk before the data fetch — two accesses — then installs the pair in the TLB' },
      { code: 'check e.protection', note: 'the bits travel with the translation; a violation traps in either lane' },
      { code: 'return f × PAGE_SIZE + d', note: 'the re-glue is the same as ever — the offset never changes' },
    ],
    note: 'A hit costs one memory access; a miss costs two. Everything in the effective-access-time arithmetic falls out of this one difference.',
  },
  {
    kind: 'para',
    text: 'One refinement keeps the cache honest across process changes. TLB entries belong to processes — a translation is only true within one address space. So a naive TLB must be flushed at every context switch, throwing away its warm entries; otherwise the next process would read the previous one\u2019s frames. Hardware that stores an address-space identifier (ASID) in each entry does better. The tag names the owning process. Entries whose ASID does not match the running process are treated as misses, and useful translations survive the switch. It is a small field doing a large favor — chapter 3\u2019s scheduler may move among processes freely without chapter 6 paying a translation tax on every move.',
  },
  {
    kind: 'derivation',
    title: 'The effective access time at a 90% hit ratio',
    statement:
      'A machine prices a TLB consult at 20 ns and a memory access at 100 ns. Suppose 90% of references find their page number already waiting in the TLB. What does the average memory reference cost then?',
    steps: [
      {
        label: 'Price the hit lane',
        formula: 't_{\\text{hit}} = 20 + 100 = 120\\ \\text{ns}',
        explanation: 'The TLB answers yes. Then the data itself is fetched — one memory access rides along.',
      },
      {
        label: 'Price the miss lane',
        formula: 't_{\\text{miss}} = 20 + 100 + 100 = 220\\ \\text{ns}',
        explanation: 'The TLB answers no. The consult is paid regardless. Then the PTE is read from the page table in memory, then the data: two memory accesses.',
      },
      {
        label: 'Weight by probability',
        formula: 'EAT = 0.9 \\times 120 + 0.1 \\times 220',
        explanation: 'The hit ratio h prices the hit lane; everything else, 1 − h, prices the miss lane.',
      },
      {
        label: 'Add the lanes',
        formula: 'EAT = 108 + 22 = 130\\ \\text{ns}',
        explanation: 'The average reference costs 130 ns — a 30% premium over the 100 ns an unpaged machine would pay.',
      },
    ],
    result:
      'At a 90% hit ratio the effective access time is $130$ ns — and the same machine at 99% computes to $121$ ns, which Illustration 2 works below.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Work the TLB arithmetic at 90% and at 99%.',
    steps: [
      'Take the two lanes from the derivation: hit $= 20 + 100 = 120$ ns; miss $= 20 + 100 + 100 = 220$ ns.',
      'So, at $h = 0.90$: $EAT = 0.9 \\times 120 + 0.1 \\times 220 = 108 + 22 = 130$ ns.',
      'Now raise the ratio: at $h = 0.99$, $EAT = 0.99 \\times 120 + 0.01 \\times 220 = 118.8 + 2.2 = 121$ ns.',
      'Check the gain: nine points of hit ratio bought $130 - 121 = 9$ ns — roughly seven percent off the average access.',
      'Hence the reading: the hit ratio is the whole game, and what makes a 99% ratio reachable at all is locality — a running program really does revisit a small set of pages for a while. That is what the hardware is buying.',
    ],
    answer: '130 ns at 90%; 121 ns at 99% — the hit ratio is the whole game.',
  },
  {
    kind: 'figure',
    caption:
      'The TLB ledger. Every reference asks the TLB (20 ns) before anything else: a hit pays 20 + 100 = 120 ns — one memory access, the data; a miss pays 20 + 100 + 100 = 220 ns — the PTE fetch, then the data. Weighted, EAT = h × 120 + (1 − h) × 220: 130 ns at h = 90%, 121 ns at h = 99%, against the 100 ns of an unpaged access. The consult is paid on both lanes.',
    svg: os62TlbLedgerSvg(),
  },
  {
    kind: 'formula',
    name: 'Effective access time (with a TLB)',
    latex: 'EAT = h\\,(t_{\\text{TLB}} + t_{\\text{mem}}) + (1 - h)\\,(t_{\\text{TLB}} + 2\\,t_{\\text{mem}})',
    note: 'A hit pays one memory access; a miss pays two — the TLB consult is paid on both lanes. With our pinned timing (20 ns, 100 ns): 130 ns at h = 0.90, 121 ns at h = 0.99.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The classic slip: dropping the TLB\u2019s 20 ns from the miss lane',
    text: 'The miss does not begin at the page table. The hardware still asked the TLB first, and it waited 20 ns to be told no. Only then does it pay 100 ns for the PTE and 100 ns for the data — 20 + 100 + 100 = 220 ns, not 200. The same slip in reverse shortchanges the hit lane: 120 ns, not 100. The consult is the membership fee of asking, paid on both lanes. Every effective-access-time question on an examination paper is guarding this exact 20 ns.',
  },
  {
    kind: 'para',
    text: 'Why believe in 99%? Because programs are creatures of habit. A loop executes from a few pages of code and touches a few pages of data, over and over, in a small window of time. A function call walks a stack that lives on one page for hundreds of pushes. The working set — the pages a process is actually using right now — is tiny next to the address space the process believes it owns. The TLB needs to hold only a small set of translations to cover it. The 90% figure in our pinned arithmetic is the pessimistic end of the scale; real caches of translations sit close to the 99% case. That is why the weighted average barely notices that paging exists. The same locality, one level up, is the entire foundation of 6.3: only the working set truly needs to be resident.',
  },
  {
    kind: 'para',
    text: 'Now open the page-table entry fully, because its extra bits are about to become the chapter\u2019s currency. The **valid bit** answers the question the walk never asks aloud: is this page in the process\u2019s space at all? An invalid entry means the reference traps to the operating system — and that trap is precisely the door 6.3 walks through. A page can be perfectly legitimate and resident nowhere, and the valid bit was born to say so. The **dirty bit** records whether the page has been written since it was loaded. When 6.3 evicts a page, dirty decides between writing it back to the backing store and simply dropping it. The **referenced bit** records whether the page was touched recently — it is the evidence every practical replacement algorithm reads. And the **read/write/execute bits** are the permission check: the walk compares the access being attempted against what the page permits, and a mismatch traps. Memory protection thus arrives as a free rider on translation — checked in the same step as the frame lookup, with no second pass over the address — and the trap that a violation raises blocks the process exactly the way a wait did in chapter 4.',
  },
  {
    kind: 'table',
    caption: 'The page-table entry\u2019s bits — what each records, and who reads it next.',
    head: ['Bit', 'Who sets it', 'What it records', 'Who reads it next'],
    rows: [
      ['valid', 'The OS, when mapping or unmapping a page', 'Whether this page belongs to the process\u2019s space at all', 'The fault path — 6.3 turns the trap into demand paging'],
      ['dirty', 'The hardware, on the first write', 'Whether the page was written since it was loaded', 'The eviction of 6.3 — a clean page is dropped, a dirty one written back'],
      ['referenced', 'The hardware, on any access', 'Whether the page was touched recently', 'The replacement census of 6.3 — the evidence behind LRU approximations'],
      ['read / write / execute', 'The OS, at map time', 'Which accesses the page permits', 'The walk itself — a violation traps like a chapter-4 wait'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'translation look-aside buffer (TLB)', def: 'the small, fast hardware cache of translations — page-number-to-frame-number pairs with their protection bits — always asked before the page table.' },
      { term: 'hit ratio', def: 'the fraction of references whose page number the TLB already holds — the single number the effective access time depends on.' },
      { term: 'effective access time (EAT)', def: 'the probability-weighted average cost of a memory reference: the hit lane priced by h, the miss lane by 1 − h.' },
      { term: 'address-space identifier (ASID)', def: 'a per-process tag stored in TLB entries, so translations can survive a context switch without being mistaken for another process\u2019s.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two numerical repeat marks',
    text: 'The GATE CSE and UGC NET operating-systems lines drill this lesson twice, and both marks are numerical. First, the split and re-glue: given an address and a page size, produce the page number and offset, then the physical address — our walks 5,243 → 2,171 and 9,828 → 4,996 are exactly this shape. Second, the effective access time: weight the hit and miss lanes by the hit ratio — 130 ns at 90% and 121 ns at 99% on our pinned timing. Both answers are one line of arithmetic each. Both punish the same slips: the offset re-computed against the frame, and the TLB\u2019s 20 ns dropped from the miss lane. Practice until each is a reflex.',
  },
]

// ==================== seat 62 — part-os62-c.ts ====================

// =====================================================================
// Seat 6.2 — "Paging: the Translation Walked" — part C (last third):
// segmentation named, the close, the quiz (key V-OS62: [0, 2, 1, 3, 4])
// and the exercises. Solution figures: THE PAGE-SIZE CENSUS panel and
// THE SEGMENT-VS-PAGE division comparison.
// =====================================================================

// Solution figure — the census panel: from a 32-bit space to a 4-MB map.
function os62SizeCensusSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The page-size census for a 32-bit address space with 4-KB pages and 4-byte entries. Two to the thirty-two bytes of space divided by two to the twelve bytes per page gives two to the twenty, 1,048,576 entries. Multiplied by 4 bytes per entry, the single-level table is 4 MB. The two-level answer: an outer page of 1,024 entries in 4 KB pointing at inner tables of 1,024 entries, 4 KB each; most of them stay absent for a sparse process." ${font}>
<text x="380" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the page-size census — from a 32-bit space to a 4-MB map</text>
<rect x="30" y="56" width="180" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="78" text-anchor="middle" fill="#059669" font-size="11">32-bit logical space</text>
<text x="120" y="104" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">2³² bytes</text>
<text x="233" y="102" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">÷</text>
<rect x="256" y="56" width="150" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="331" y="78" text-anchor="middle" fill="#059669" font-size="11">page size</text>
<text x="331" y="104" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">4 KB = 2¹² B</text>
<text x="431" y="102" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">=</text>
<rect x="456" y="56" width="220" height="64" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="566" y="78" text-anchor="middle" fill="#059669" font-size="11">page-table entries</text>
<text x="566" y="104" text-anchor="middle" fill="#7c3aed" font-size="16" font-weight="700">2²⁰ = 1,048,576</text>
<polyline points="470,120 470,138 120,138 120,148" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
${head(120, 151, 0, 1, '#94a3b8')}
<rect x="30" y="152" width="180" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="174" text-anchor="middle" fill="#059669" font-size="11">the entry count</text>
<text x="120" y="200" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">1,048,576 entries</text>
<text x="233" y="198" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">×</text>
<rect x="256" y="152" width="150" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="331" y="174" text-anchor="middle" fill="#059669" font-size="11">per entry</text>
<text x="331" y="200" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">4 B</text>
<text x="431" y="198" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">=</text>
<rect x="456" y="152" width="220" height="64" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="566" y="174" text-anchor="middle" fill="#059669" font-size="11">the single-level table</text>
<text x="566" y="200" text-anchor="middle" fill="#7c3aed" font-size="16" font-weight="700">4 MB</text>
<rect x="30" y="248" width="700" height="160" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="50" y="276" fill="#1e293b" font-size="13" font-weight="700">the two-level answer</text>
<text x="50" y="302" fill="#1e293b" font-size="12.5">2²⁰ = 2¹⁰ × 2¹⁰ — an outer page of 1,024 entries (1,024 × 4 B = 4 KB)</text>
<text x="50" y="326" fill="#1e293b" font-size="12.5">pointing at inner tables of 1,024 entries — 4 KB each</text>
<text x="50" y="350" fill="#059669" font-size="12">check: each inner table maps 1,024 × 4 KB = 4 MB of the space; 1,024 of them span all 4 GB</text>
<text x="50" y="378" fill="#7c3aed" font-size="12">a sparse process leaves most inner tables ABSENT — the map shrinks to what is used</text>
</svg>`
}

// Solution figure — the two divisions of one address space, and the hybrid.
function os62SegmentPageSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const strip = (top: number, label: string): string =>
    `<rect x="430" y="${top}" width="100" height="32" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="480" y="${top + 20}" text-anchor="middle" fill="#1e293b" font-size="11">${label}</text>`
  const slot = (top: number, label: string, hot: boolean): string =>
    `<rect x="610" y="${top}" width="100" height="24" ${hot ? 'fill="#e2e8f0" stroke="#7c3aed"' : 'fill="none" stroke="#2563eb"'} stroke-width="1.5"/>
<text x="660" y="${top + 16}" text-anchor="middle" fill="${hot ? '#7c3aed' : '#94a3b8'}" font-size="${hot ? '11' : '12'}" ${hot ? 'font-weight="700"' : ''}>${label}</text>`
  const hop = (py: number, sy: number, color: string, dashed: boolean, ux: number, uy: number): string =>
    `<line x1="534" y1="${py}" x2="598" y2="${sy}" stroke="${color}" stroke-width="${dashed ? 1.5 : 2}"${dashed ? ' stroke-dasharray="5,4"' : ''}/>
${head(602, sy - uy * 4, ux, uy, color)}`
  return `<svg viewBox="0 0 760 470" role="img" aria-label="Two ways to divide one address space. Left — segmentation, division by meaning: variable-height logical units, code, heap and stack, each with its own base and limit pair. Right — paging, division by the frame: equal-size pages mapped to any free frame, with our own pair page five to frame two numbered. Below — the paged-segment hybrid: the segment table points at page tables, which point at any free frames." ${font}>
<text x="380" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">two ways to divide one address space</text>
<rect x="30" y="56" width="330" height="270" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="195" y="76" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">segmentation — division by MEANING</text>
<text x="195" y="90" text-anchor="middle" fill="#059669" font-size="10.5">the units are the logical ones — code, heap, stack —</text>
<text x="195" y="104" text-anchor="middle" fill="#059669" font-size="10.5">one base + limit pair each, and the sizes vary</text>
<rect x="70" y="112" width="130" height="52" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="135" y="132" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">code</text>
<text x="135" y="148" text-anchor="middle" fill="#059669" font-size="10">read-only</text>
<rect x="70" y="180" width="130" height="70" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="135" y="205" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">heap</text>
<text x="135" y="221" text-anchor="middle" fill="#059669" font-size="10">grows</text>
<rect x="70" y="268" width="130" height="48" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="135" y="288" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">stack</text>
<text x="135" y="304" text-anchor="middle" fill="#059669" font-size="10">grows down</text>
<text x="208" y="142" fill="#059669" font-size="10.5">base₁ + limit₁</text>
<text x="208" y="219" fill="#059669" font-size="10.5">base₂ + limit₂</text>
<text x="208" y="295" fill="#059669" font-size="10.5">base₃ + limit₃</text>
<rect x="400" y="56" width="330" height="270" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="565" y="76" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">paging — division by the FRAME</text>
<text x="565" y="90" text-anchor="middle" fill="#059669" font-size="10.5">one fixed size — the page — invisible to the programmer</text>
${strip(96, 'page 0')}
${strip(128, 'page 1')}
${strip(160, 'page 2')}
${strip(192, 'page 3')}
${strip(224, 'page 4')}
${strip(256, 'page 5')}
${slot(96, '·', false)}
${slot(120, '·', false)}
${slot(144, 'frame 2', true)}
${slot(168, '·', false)}
${slot(192, '·', false)}
${slot(216, '·', false)}
${slot(240, '·', false)}
${slot(264, '·', false)}
${hop(112, 108, '#059669', true, 0.998, -0.06)}
${hop(144, 132, '#059669', true, 0.984, -0.179)}
${hop(176, 180, '#059669', true, 0.998, 0.06)}
${hop(208, 204, '#059669', true, 0.998, -0.06)}
${hop(240, 228, '#059669', true, 0.984, -0.179)}
${hop(272, 160, '#7c3aed', false, 0.494, -0.869)}
<text x="565" y="304" text-anchor="middle" fill="#059669" font-size="10.5">any page fits any frame</text>
<text x="565" y="318" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700">the numbered pair is ours: page 5 → frame 2</text>
<rect x="30" y="352" width="700" height="76" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="380" y="374" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the paged-segment hybrid — the segment table points at page tables:</text>
<rect x="90" y="386" width="130" height="24" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="155" y="402" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="700">segment table</text>
<line x1="224" y1="398" x2="272" y2="398" stroke="#d97706" stroke-width="2"/>
${head(276, 398, 1, 0, '#d97706')}
<rect x="280" y="386" width="180" height="24" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="370" y="402" text-anchor="middle" fill="#1e293b" font-size="11">each segment\u2019s page table</text>
<line x1="464" y1="398" x2="492" y2="398" stroke="#d97706" stroke-width="2"/>
${head(496, 398, 1, 0, '#d97706')}
<rect x="500" y="386" width="170" height="24" rx="4" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
<text x="585" y="402" text-anchor="middle" fill="#334155" font-size="11">any free frame</text>
<text x="380" y="448" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="700">segments give the shape — meaning, protection, growth · pages give the placement — any frame</text>
</svg>`
}

export const blocks62c: Block[] = [
  { kind: 'heading', text: 'Segmentation, Named: Division by Meaning' },
  {
    kind: 'para',
    text: 'Paging divided the address space by size — a decision the hardware made once, blind to what the bytes mean. The other classical division cuts where the programmer actually cuts: by logical unit. A program is not one undifferentiated strip of bytes. It has a code segment, a stack, a heap, data tables — units the programmer and the compiler can name. Segmentation is the scheme that maps each unit separately. A **segment** is a logical unit of the address space, and each segment gets its own base and limit pair: the base says where this unit begins in physical memory, and the limit says how long it runs. The hardware is exactly 6.1\u2019s — an adder and a comparator — just issued once per segment instead of once per process.',
  },
  {
    kind: 'para',
    text: 'Set the two divisions side by side, and each one\u2019s virtue is the other\u2019s defect. Paging divides by the frame: fixed size, invisible to the programmer, placeable anywhere — and blind, because no page boundary means anything. Segmentation divides by meaning: the units are visible, exactly as big as their jobs, naturally protected (a code segment can be read-only as a whole) and naturally growing (a heap segment grows by raising its limit) — and expensive to place, because a segment of unusual size is just 6.1\u2019s request for a contiguous hole, all over again. The programmer\u2019s view and the protection model love segmentation. The allocator\u2019s ledger loves paging. And the disease that killed contiguity is segmentation\u2019s inheritance: variable-size units placed as wholes re-create external fragmentation the moment they churn.',
  },
  {
    kind: 'para',
    text: 'The resolution is the hybrid, and it is where the classical architectures converged. In paged segmentation, each segment\u2019s logical run of addresses is itself paged: the segment table\u2019s entries do not point at physical memory directly — they point at page tables. The segment supplies the shape: meaning, protection, growth, a base and limit in logical terms. The pages supply the placement: any free frame, no external fragmentation. The walk glues the two together. Pure segmentation re-inherits 6.1\u2019s disease. Pure paging hides the program\u2019s logical structure. The hybrid keeps both economies. How real 64-bit machines settled this question — what x86-64 kept of segmentation, what it retired, and how many levels its tables run — is computer-architecture ground, owned by our sibling volume on computer organization and architecture; we name it, cross-reference it, and leave it there.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Segment — the definition',
    text: 'A logical unit of the address space — the code, the stack, the heap — mapped by its own base + limit pair: the base gives the unit\u2019s physical beginning, the limit its length. Paging divides an address space by the frame; segmentation divides it by meaning. In five-year-old words: keep your toys in boxes by kind — one box for cars, one for blocks, one for bears — with a label on each box saying where it starts and how long it is. Paging instead cuts everything into same-size cubes and forgets the toy names.',
  },
  {
    kind: 'table',
    caption: 'The two divisions of one address space, and the hybrid that takes the best of each.',
    head: ['The question', 'Paging', 'Segmentation'],
    rows: [
      ['What is the unit?', 'The page — fixed size, chosen by the hardware', 'The segment — a logical unit the programmer names'],
      ['How big is a unit?', 'One size for everything', 'Exactly as big as its job — sizes vary'],
      ['Can the programmer see it?', 'No — the space still looks flat and private', 'Yes — the program knows where each unit begins'],
      ['What does placement cost?', 'Any free frame fits any page — no external fragmentation', 'A contiguous hole per segment — 6.1\u2019s disease returns'],
      ['What does the unit carry?', 'A frame number and the protection bits, per page', 'A base and a limit per segment — and, in the hybrid, a pointer to a page table'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'segment', def: 'a logical unit of the address space — the code, the stack, the heap — mapped by its own base + limit pair.' },
      { term: 'segmentation', def: 'the scheme that divides the logical address space by meaning rather than by size — cut where the programmer cuts.' },
      { term: 'paged segmentation', def: 'the hybrid: segments give the logical shape, and each segment\u2019s pages are paged — the segment table points at page tables.' },
    ],
  },
  { kind: 'heading', text: 'The Illusion, Complete' },
  {
    kind: 'para',
    text: 'Stand back and look at the machine this lesson built. An address space — the private, flat memory that chapter 2 promised every process — now walks through a memory management unit. The unit splits the address into page and offset. It looks the page up in a per-process table (one level on our toy, two or more on real machines). It re-glues the untouched offset onto a frame number. And it keeps the answer cached in a TLB, so the walk almost never happens twice. Every process believes in one contiguous, private memory; physically, its pages are scattered across whatever frames the allocator had free, interleaved with every other process\u2019s pages and with shared code. The illusion is complete, and it is cheap: 130 ns at a 90% hit ratio, 121 ns at 99%, against the 100 ns of the raw memory underneath it.',
  },
  {
    kind: 'para',
    text: 'And one door is visibly unlocked. The valid bit already permits a page to be nowhere at all — the trap it raises is just an event the operating system may answer. Lesson 6.3 opens that door deliberately and calls the result virtual memory. Only some pages need to be resident; the rest live on the backing store — the file-system territory of chapter 7 — and are fetched on the fault, which blocks the process exactly the way a wait did in chapter 4. The dirty and referenced bits this lesson introduced become the evidence the replacement census reads, and the working-set arithmetic prices how many frames each process truly needs. The translation is finished. What remains is deciding what is worth translating — and that is the next lesson\u2019s whole argument.',
  },
  {
    kind: 'para',
    text: 'For the examination lines, hold two reflexes. The address split and re-glue: page = address divided by page size, offset = the remainder, physical = frame × page size + offset — with our two walks (5,243 → 2,171 and 9,828 → 4,996) as the pattern to practice on. And the effective access time: weight the hit and miss lanes by the hit ratio, remembering that the TLB\u2019s consult is paid on both — 130 ns at 90%, 121 ns at 99%. Everything else this lesson built — the census, the two-level split, the ASID, the hybrid — attaches to those two arithmetics. That is why the papers return to them with fresh numbers every year.',
  },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'On our machine — 16 pages of 1,024 bytes, page 5 mapped to frame 2, page 9 mapped to frame 4 — the CPU hands over the logical address 5,243. Where does the translation walk send it?',
      options: [
        'Page 5, offset 123 → frame 2 → physical 2 × 1,024 + 123 = 2,171',
        'Page 5, offset 123, but re-glued onto the page number: 5 × 1,024 + 123 = 5,243 — the physical address equals the logical one',
        'Page 5, offset 124 → frame 2 → physical 2 × 1,024 + 124 = 2,172',
        'Page 52, offset 43 → frame 2 → physical 2 × 1,024 + 43 = 2,091',
        'Page 9, offset 900 → frame 4 → physical 4 × 1,024 + 900 = 4,996',
      ],
      answer: 0,
      explain:
        'The split is division by the page size: 5 × 1,024 = 5,120 and 5,243 − 5,120 = 123, so p = 5 and d = 123. Row 5 of the map gives frame 2. The re-glue builds 2 × 1,024 + 123 = 2,171, which lands inside frame 2\u2019s span of 2,048 through 3,071. Option 1 commits the classic slip — gluing the offset onto the PAGE number returns the logical address itself, so no translation happened at all. Option 2 is an off-by-one remainder: 5,120 + 124 = 5,244, not 5,243, so the offset is 123. Option 3 slices decimal digits instead of dividing by 1,024 — page 52 cannot even exist in a 16-page space. Option 4 reads the wrong row of the map: that is 9,828\u2019s walk, not 5,243\u2019s. The page number comes from the address, never from the table.',
    },
    {
      q: 'A machine prices a TLB consult at 20 ns and a memory access at 100 ns. At a 90% hit ratio, what is the effective access time?',
      options: [
        '120 ns — at these ratios the hit lane is all that matters',
        '220 ns — price the worst case, the miss lane, to be safe',
        '130 ns — 0.9 × 120 + 0.1 × 220',
        '121 ns — 0.99 × 120 + 0.01 × 220',
        '100 ns — the TLB consult hides in the pipeline, so only the data access is paid',
      ],
      answer: 2,
      explain:
        'First the lanes: a hit pays the consult plus one memory access, 20 + 100 = 120 ns; a miss pays the consult, the PTE fetch and the data, 20 + 100 + 100 = 220 ns. The EAT weights them: 0.9 × 120 + 0.1 × 220 = 108 + 22 = 130 ns. Option 0 prices only the hit lane — the 10% miss share looks small, but its 220 ns cost contributes 22 ns and cannot be ignored. Option 1 prices only the miss lane — the worst case is a bound, not an average. Option 3 is the right arithmetic at the wrong ratio: 121 ns belongs to the 99% case. Option 4 drops the consult from the hit lane: in this priced model the 20 ns is paid on both lanes — the membership fee of asking.',
    },
    {
      q: 'The census: a 32-bit logical address space, 4-KB pages, 4-byte page-table entries. How large is one process\u2019s single-level page table?',
      options: [
        '4 KB — one frame, the size of one inner table',
        '4 MB — 1,048,576 entries at 4 bytes each',
        '1 MB — 1,048,576 bytes, one byte per entry',
        '4 GB — the table must map the whole space, byte by byte',
        '4,096 entries — 2¹², one entry per page of the space, and nothing more',
      ],
      answer: 1,
      explain:
        'Count the pages first: 2³² bytes of space divided by 2¹² bytes per page is 2²⁰ = 1,048,576 pages, so a flat table needs 1,048,576 entries; at 4 bytes each that is 4 MB. Option 0 quotes the size of one inner table — a piece of the two-level split, not the flat map. Option 2 halves the cost by shrinking the entry to one byte; the census pins 4 B per entry. Option 3 confuses the space with the map — the table describes the 4-GB space but is a thousand times smaller than it. Option 4 confuses the page size (4,096 bytes) with the page count (1,048,576) — exactly the slip the census exists to catch.',
    },
    {
      q: 'What does the TLB cache, and what does a hit save?',
      options: [
        'Data bytes — a hit saves the trip to memory for the data itself',
        'Whole page tables — a hit promotes the entire table into registers',
        'Frame numbers only — the protection bits must still be fetched from memory',
        'Translations — page-to-frame pairs with their protection bits; a hit costs one memory access instead of two',
        'Offsets — a hit lets the MMU skip the split of the logical address',
      ],
      answer: 3,
      explain:
        'The TLB is the cache of TRANSLATIONS: each entry holds a page number, the frame number it maps to, and the protection bits that came along. A hit hands the MMU the frame number at once, so the reference pays one memory access — the data itself — instead of two (the PTE fetch, then the data). Option 0 describes a data cache; the TLB never holds bytes. Option 1 overstates the machinery — registers held small tables in 6.1\u2019s world, but a modern table is megabytes, which is the whole table-size problem. Option 2 is wrong on the census: the protection bits travel inside the TLB entry, which is why protection is checked even on a hit. Option 4 is confused twice over — the split is a free bit-slice, not a lookup, and the offset is never cached, because it is never translated at all.',
    },
    {
      q: 'Segmentation, named. Which sentence divides the two schemes honestly?',
      options: [
        'Paging divides by meaning and segmentation by frame — a segment is exactly one frame wide',
        'Segmentation maps each logical unit with a frame number, and paging maps each unit with a base and limit',
        'Segmentation kills external fragmentation by scattering its units across any free frames',
        'In the hybrid, the page tables point at segments, so the frames carry the meaning',
        'Segmentation gives each logical unit — code, stack, heap — a base and limit; paging divides by the frame; in the hybrid the segment table points at page tables',
      ],
      answer: 4,
      explain:
        'The census, verbatim: a segment is a logical unit with a base + limit pair; paging divides by the frame, segmentation divides by meaning; and the hybrid has the segment table point at page tables. Option 0 reverses the two divisions. Option 1 reverses the hardware — it is segments that carry a base and limit, pages that carry frame numbers. Option 2 awards segmentation paging\u2019s cure: a variable-size unit placed contiguously re-inherits 6.1\u2019s external fragmentation, and it is the PAGE that scatters across any free frame. Option 3 reverses the hybrid\u2019s direction — the segment table points at the page tables, not the other way around. Only option 4 gets the division, the hardware and the hybrid all pointing the right way.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Split and re-glue, completely. Our machine has 16 pages of 1,024 bytes, with page 5 mapped to frame 2 and page 9 mapped to frame 4. Walk the logical address 5,243 from end to end. Then confirm that your answer lands inside frame 2\u2019s span of physical memory.',
          solution: [
            'Take the logical address $5{,}243$ and the page size $1{,}024 = 2^{10}$: ten low bits of offset, the bits above them the page number.',
            'So, split by division: $5 \\times 1{,}024 = 5{,}120$, and $5{,}243 - 5{,}120 = 123$ — page 5, offset 123.',
            'Now read the map: our frame map says page 5 lives in frame 2.',
            'Re-glue: physical $= 2 \\times 1{,}024 + 123 = 2{,}171$.',
            'Check the span: frame 2 occupies bytes $2{,}048$ through $3{,}071$, and $2{,}171$ lies inside it — the walk closes.',
          ],
          answer: 'page 5, offset 123 → frame 2 → physical 2,171, inside frame 2\u2019s span 2,048–3,071.',
        },
        {
          q: 'Prove the offset invariance on both pinned walks, and then catch the trap. (a) Show that walk 1 (logical 5,243 → frame 2, physical 2,171) and walk 2 (logical 9,828 → page 9, offset 900 → frame 4, physical 4,996) carry their offsets across unchanged. (b) What comes out if the MMU re-glues the offset onto the page number instead of the frame number, using walk 1?',
          solution: [
            'Take walk 1: the split gives $d = 123$; the re-glue computes $2 \\times 1{,}024 + 123$ — the 123 that enters is the 123 that left. Unchanged.',
            'Now walk 2: the split gives offset 900; the re-glue computes $4 \\times 1{,}024 + 900 = 4{,}996$ — again the same offset rides across.',
            'So, in both walks only the page number is translated (5 → 2, 9 → 4); the offset is copied verbatim, because pages and frames share one size and a position inside the unit means the same thing in any unit.',
            'Now the trap: gluing walk 1\u2019s offset onto the page number gives $5 \\times 1{,}024 + 123 = 5{,}243$.',
            'Check what came out: the logical address itself — the translation never happened.',
            'Hence the rule: the frame number replaces the page number at the re-glue; it never accompanies it.',
          ],
          answer: '(a) the offsets 123 and 900 ride across unchanged; (b) 5 × 1,024 + 123 = 5,243 — the logical address returns, the trap exposed.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The TLB ledger, both ratios. With the TLB at 20 ns and memory at 100 ns, compute the hit cost, the miss cost, and the effective access time at 90% and at 99%. What did the nine extra points of hit ratio buy? And what property of real programs is it really buying?',
          solution: [
            'Take the hit lane: the TLB consult, then the data — $20 + 100 = 120$ ns.',
            'Now the miss lane: the consult, then the PTE fetch from the page table in memory, then the data — $20 + 100 + 100 = 220$ ns.',
            'So, at $h = 0.90$: $EAT = 0.9 \\times 120 + 0.1 \\times 220 = 108 + 22 = 130$ ns.',
            'Now at $h = 0.99$: $EAT = 0.99 \\times 120 + 0.01 \\times 220 = 118.8 + 2.2 = 121$ ns.',
            'Check the gain: $130 - 121 = 9$ ns for nine points of hit ratio — roughly seven percent off the average access.',
            'Hence the reading: the hit ratio is the whole game, and what makes 99% reachable at all is locality — a running program revisits a small set of pages for a while. That is what the hardware is buying.',
          ],
          answer: 'hit 120 ns; miss 220 ns; EAT 130 ns at 90%, 121 ns at 99% — nine points of ratio bought 9 ns.',
        },
        {
          q: 'The census, end to end. A 32-bit logical space uses 4-KB pages and 4-byte PTEs. Compute the single-level table\u2019s entry count and size; then draw the two-level split and price a sparse process that touches pages under only one outer entry.',
          solution: [
            'Take the space: 32 bits means $2^{32}$ bytes, and each page is $2^{12}$ bytes.',
            'So, the entry count: $2^{32} / 2^{12} = 2^{20} = 1{,}048{,}576$ entries — one per page.',
            'Now the size: $1{,}048{,}576 \\times 4$ B $= 4$ MB for one process\u2019s flat map.',
            'Now split it: $2^{20} = 2^{10} \\times 2^{10}$ — an outer page of 1,024 entries pointing at inner tables of 1,024 entries each.',
            'Check the sizes: the outer page is $1{,}024 \\times 4$ B $= 4$ KB; each inner table is 4 KB as well, and each one maps $1{,}024 \\times 4$ KB $= 4$ MB of the space.',
            'Hence the sparse win: a process touching pages under a single outer entry allocates the outer page plus one inner table — $4 + 4 = 8$ KB — against the 4 MB a flat map would burn.',
          ],
          answer: '1,048,576 entries; 4 MB flat; two-level: outer page 4 KB, inner tables 4 KB each; the sparse process pays 8 KB.',
          figures: [
            {
              caption:
                'The census panel for the 32-bit case: 2³² bytes of space ÷ 2¹²-byte pages = 2²⁰ = 1,048,576 entries; × 4 B per entry = 4 MB single-level; the two-level answer — a 4-KB outer page pointing at 4-KB inner tables, most of them absent for a sparse process.',
              svg: os62SizeCensusSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Walk a two-level translation, field by field. A 32-bit machine uses 4-KB pages and the two-level split. Name what each address field does, what an invalid outer entry means, and why sparse address spaces are the split\u2019s whole justification.',
          solution: [
            'Take the 32-bit address under 4-KB pages: the low 12 bits are the offset $d$, and the upper 20 bits are the page number.',
            'So, the split divides the page number $10 + 10$: $p_1$ (10 bits) indexes the outer page of 1,024 entries; $p_2$ (10 bits) indexes within the inner table that entry points at.',
            'Now the walk: read outer entry $p_1$; if it is invalid, the inner table is ABSENT — the reference traps, and the operating system decides what that means.',
            'If it is valid, inner entry $p_2$ yields the frame number, and $d$ rides along unchanged: physical $= f \\times 4$ KB $+\\ d$.',
            'Check the coverage: one inner table spans $1{,}024$ pages $= 1{,}024 \\times 4$ KB $= 4$ MB of address space, and 1,024 of them span all 4 GB.',
            'Hence the justification: a mostly-empty space pays only for the inner tables it touches, while a flat table would always cost its full 4 MB.',
          ],
          answer: 'p₁ selects the outer entry, p₂ indexes the inner table, d is the offset; an invalid outer entry means the inner table is absent — a trap; sparse spaces pay only for what they touch.',
        },
        {
          q: 'Price the two divisions and the hybrid. Contrast paging and segmentation on four counts — the unit, the size, the visibility to the programmer, and the fragmentation bill — then explain the paged-segment hybrid, and why neither pure scheme survived alone.',
          solution: [
            'Take the unit: paging divides by the frame — fixed-size pages the programmer never sees; segmentation divides by meaning — the code, the stack, the heap, units the programmer names.',
            'So, the size: every page is one hardware-chosen size; every segment is exactly as big as its logical unit, so sizes vary.',
            'Now the visibility: pages are invisible — the space still looks flat and private; segments are visible — the program knows where each unit begins.',
            'Now the bill: paging kills external fragmentation (any free frame fits any page) but keeps a sliver of internal waste in the last page; segmentation places each unit contiguously, so 6.1\u2019s disease returns the moment segments churn.',
            'Hence the hybrid: keep segments as the logical shape — meaning, protection, growth — but page each segment; the segment table points at page tables, and placement becomes frame bookkeeping.',
            'Check the survivors: pure segmentation inherits the fragmentation disease, pure paging hides the program\u2019s structure, and the hybrid is what the real architectures converged toward — the full x86-64 story belongs to our sibling volume on computer organization and architecture.',
          ],
          answer: 'paging divides by frame (fixed, invisible, no external fragmentation); segmentation divides by meaning (variable, visible, 6.1\u2019s disease returns); the hybrid — the segment table points at page tables — keeps the shape and buys the placement.',
          figures: [
            {
              caption:
                'The two divisions side by side: segmentation — variable-height logical units (code, heap, stack), one base + limit each; paging — equal pages mapped to any free frame, with our pinned pair page 5 → frame 2 numbered; below, the hybrid chain: segment table → page tables → any free frame.',
              svg: os62SegmentPageSvg(),
            },
          ],
        },
      ],
    },
  ] },
]

// ==================== seat 63 — part-os63-a.ts ====================

// Seat 6.3 — part a: SVG builders used in this file + the FIRST third of the lesson.
// House palette (vivid warm only): structure strokes #2563eb, primary ink #1e293b,
// mid text #64748b, captions/teals #059669 / #334155, connectors/ticks #d97706,
// accents #7c3aed, warning #dc2626, panels #e2e8f0 / #e2e8f0, separators #94a3b8,
// faint grids #94a3b8; white only inside filled shapes.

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
    '<text x="390" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">THE SEVEN-STEP PAGE-FAULT WALK</text>'
  s +=
    '<text x="390" y="42" text-anchor="middle" font-size="11.5" fill="#334155">from the invalid reference to the restart — the instruction that faulted runs a second time and succeeds</text>'
  const rail = centers.map((c) => `${c.x},${c.y}`).join(' ')
  s += `<polyline points="${rail}" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>`
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i]
    const y = 54 + i * 47
    const px = 16 + i * 9
    const pw = 748 - i * 9
    const last = i === 6
    s += `<rect x="${px}" y="${y}" width="${pw}" height="40" rx="8" fill="${
      last ? '#e2e8f0' : i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    }" stroke="${last ? '#7c3aed' : '#2563eb'}" stroke-width="${last ? 1.8 : 1.5}"/>`
    s += `<circle cx="${px + 22}" cy="${y + 20}" r="11.5" fill="#7c3aed"/>`
    s += `<text x="${px + 22}" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${st.n}</text>`
    s += `<text x="${px + 42}" y="${y + 24}" font-size="12.5" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.t}</text>`
    s += `<text x="${px + 230}" y="${y + 24}" font-size="11.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.d}</text>`
  }
  s +=
    '<text x="390" y="398" text-anchor="middle" font-size="11.5" font-style="italic" fill="#334155">the fault costs roughly a disk access — milliseconds against the nanoseconds of an ordinary memory reference</text>'
  s += '</g></svg>'
  return s
}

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

// ---------------------------------------------------------------------------
// Lesson 6.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson61: Lesson = {
  id: 'os-contiguous-allocation-disease',
  number: '6.1',
  title: 'Contiguous Allocation and Its Disease',
  concepts: ['the two addresses: logical versus physical, the MMU as the run-time mapper', 'the base and limit registers: the simplest MMU, the relocation walk', 'the three fit policies: first-fit, best-fit, worst-fit', 'external fragmentation: the holes sum to enough, no single hole fits', 'internal fragmentation: the allocated-but-unused inside fixed partitions', 'the 50-percent rule: first-fit leaves about half the holes unusably small', 'compaction: sliding the blocks together, possible only with dynamic relocation'],
  objectives: ['distinguish the logical address from the physical address and say who translates', 'walk the base-plus-limit relocation and name the trap condition', 'place a request under each of the three fit policies and say which hole each picks', 'exhibit the external-fragmentation witness and price the refused request', 'distinguish external from internal fragmentation by where the waste lives', 'explain why compaction needs dynamic relocation and what it costs'],
  prerequisites: ['os-unit-5-completion-review', 'os-fork-exec-creation'],
  sources: ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks61a, ...blocks61b, ...blocks61c],
}

// ---------------------------------------------------------------------------
// Lesson 6.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson62: Lesson = {
  id: 'os-paging-translation-walked',
  number: '6.2',
  title: 'Paging: the Translation Walked',
  concepts: ['the move: pages on one side, frames on the other, any page in any frame', 'the page table and the translation walk: split, look up, re-glue', 'the offset invariance law: the offset never changes', 'the table-size census: 1,048,576 entries, the two-level split', 'the TLB: the cache of translations, a hit costs one memory access', 'the EAT arithmetic: 130 ns at 90 percent, 121 ns at 99', 'segmentation named: division by meaning against division by frame'],
  objectives: ['explain how paging kills external fragmentation by construction', 'walk a logical address through the split, the lookup and the re-glue', 'compute a page table size for a given address space and page size', 'derive the effective access time for a given hit ratio and timing census', 'explain what the TLB caches and why the ASID lets entries survive switches', 'distinguish segmentation from paging and name the hybrid'],
  prerequisites: ['os-contiguous-allocation-disease', 'os-fork-exec-creation'],
  sources: ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks62a, ...blocks62b, ...blocks62c],
}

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

export const chapter6: Chapter = {
  number: 6,
  slug: 'memory-management',
  title: 'Memory Management',
  summary:
    'The illusion of endless memory, in little words: contiguous allocation and its fragmentation disease (the shoe boxes that leave gaps), paging (the address translation walked through the MMU — the page number finds the frame, the offset walks inside it; the TLB as the little notebook of translations), segmentation named, and virtual memory — demand paging, the page-replacement census, Belady\u2019s surprise, thrashing and the working set (a desk that only fits four books).',
  status: 'complete',
  lessons: [
    lesson61,
  lesson62,
  lesson63,
  lesson64,
  lesson6R,
  ],
  plannedLessons: [],
}
