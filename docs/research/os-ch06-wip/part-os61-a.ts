import type { Block } from '../../../src/data/library/types'

// Figure 1 — THE RELOCATION PANEL (pins-os6.txt §A: the relocation walk, OUR OWN —
// base 4,096, limit 1,024: logical 730 maps to 4,826; logical 500 maps to 4,596;
// logical 1,024 and 1,500 fail the strict guard and trap).
function os61RelocationPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const mapped = (y: number, logical: string, guard: string, physical: string): string =>
    `<rect x="40" y="${y - 17}" width="130" height="34" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>` +
    `<text x="105" y="${y + 5}" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">${logical}</text>` +
    `<text x="250" y="${y + 4}" text-anchor="middle" fill="#65a30d" font-size="12.5">${guard}</text>` +
    `<text x="385" y="${y + 4}" text-anchor="middle" fill="#166534" font-size="12.5">+ 4,096</text>` +
    `<rect x="460" y="${y - 17}" width="160" height="34" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>` +
    `<text x="540" y="${y + 5}" text-anchor="middle" fill="#ea580c" font-size="14" font-weight="700">${physical}</text>`
  const trapped = (y: number, logical: string, guard: string): string =>
    `<rect x="40" y="${y - 17}" width="130" height="34" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>` +
    `<text x="105" y="${y + 5}" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">${logical}</text>` +
    `<text x="250" y="${y + 4}" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">${guard}</text>` +
    `<text x="385" y="${y + 4}" text-anchor="middle" fill="#65a30d" font-size="12.5">(never reached)</text>` +
    `<rect x="460" y="${y - 17}" width="160" height="34" rx="6" fill="#fef3c7" stroke="#dc2626" stroke-width="1.5"/>` +
    `<text x="540" y="${y + 5}" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">TRAP — fatal error</text>`
  const xOf = (addr: number): number => 40 + ((addr - 4096) / 1024) * 580
  return `<svg viewBox="0 0 660 408" role="img" aria-label="The relocation panel: with base register 4,096 and limit register 1,024, the MMU maps logical 730 to physical 4,826 and logical 500 to 4,596, while logical 1,024 and logical 1,500 fail the strict guard and trap as fatal addressing errors; the process legal window runs from 4,096 to 5,119." ${font}>
<text x="330" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the simplest MMU — the base adds, the limit guards</text>
<text x="330" y="44" text-anchor="middle" fill="#65a30d" font-size="12">relocation (base) register = 4,096 · limit register = 1,024</text>
<text x="105" y="70" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">logical</text>
<text x="250" y="70" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">the guard</text>
<text x="385" y="70" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">the adder</text>
<text x="540" y="70" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">physical</text>
${mapped(104, '730', '730 &lt; 1,024 — pass', '4,826')}
${mapped(168, '500', '500 &lt; 1,024 — pass', '4,596')}
${trapped(232, '1,024', '1,024 &lt; 1,024 — NO')}
${trapped(296, '1,500', '1,500 &lt; 1,024 — NO')}
<rect x="40" y="336" width="580" height="30" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<line x1="${xOf(4596).toFixed(1)}" y1="336" x2="${xOf(4596).toFixed(1)}" y2="366" stroke="#d97706" stroke-width="1.5"/>
<line x1="${xOf(4826).toFixed(1)}" y1="336" x2="${xOf(4826).toFixed(1)}" y2="366" stroke="#d97706" stroke-width="1.5"/>
<text x="50" y="357" fill="#0f766e" font-size="10.5" ${halo}>4,096 — the base</text>
<text x="610" y="357" text-anchor="end" fill="#0f766e" font-size="10.5" ${halo}>5,119 — last legal</text>
<text x="${xOf(4596).toFixed(1)}" y="357" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" ${halo}>4,596</text>
<text x="${xOf(4826).toFixed(1)}" y="357" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" ${halo}>4,826</text>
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
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#16a34a" fill-opacity="0.12" stroke="#16a34a" stroke-width="1"/>`
  const hole = (x: number, w: number): string =>
    `<rect x="${x}" y="54" width="${w}" height="36" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>`
  const mapText = (x: number, text: string, fill: string, size: number): string =>
    `<text x="${x}" y="76" text-anchor="middle" fill="${fill}" font-size="${size}" ${halo}>${text}</text>`
  const tick = (x: number, label: string): string =>
    `<line x1="${x}" y1="90" x2="${x}" y2="97" stroke="#fcd34d" stroke-width="1"/>` +
    `<text x="${x}" y="110" text-anchor="middle" fill="#65a30d" font-size="10.5">${label}</text>`
  const skipped = (x: number, w: number, yBar: number, note: string, noteFill: string): string =>
    `<rect x="${x}" y="${yBar}" width="${w}" height="22" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="${x + w / 2}" y="${yBar + 15}" text-anchor="middle" fill="${noteFill}" font-size="10.5"${noteFill === '#dc2626' ? ' font-weight="700"' : ''} ${halo}>${note}</text>`
  const picked = (x: number, yBar: number, carveW: number, leftW: number, leftLabel: string): string =>
    `<rect x="${x}" y="${yBar}" width="${carveW}" height="22" fill="#ea580c" stroke="#ea580c" stroke-width="1.2"/>` +
    `<text x="${x + carveW / 2}" y="${yBar + 15}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">55 KB</text>` +
    `<rect x="${x + carveW}" y="${yBar}" width="${leftW}" height="22" fill="#fcd34d" stroke="#d97706" stroke-width="1.2"/>` +
    (leftLabel === '' ? '' : `<text x="${x + carveW + leftW / 2}" y="${yBar + 15}" text-anchor="middle" fill="#166534" font-size="10" ${halo}>${leftLabel}</text>`)
  const under = (yU: number): string =>
    `<text x="70" y="${yU}" text-anchor="middle" fill="#0f766e" font-size="10.5">at 100 · 50 KB</text>` +
    `<text x="212" y="${yU}" text-anchor="middle" fill="#0f766e" font-size="10.5">at 180 · 80 KB</text>` +
    `<text x="364" y="${yU}" text-anchor="middle" fill="#0f766e" font-size="10.5">at 270 · 60 KB</text>`
  return `<svg viewBox="0 0 660 428" role="img" aria-label="The hole ledger: a memory map with free holes at offsets 100, 180 and 270 of 50, 80 and 60 KB between used blocks of 100, 30 and 10 KB; a 55-KB request is placed three ways — first fit takes the hole at 180 with 25 KB left, best fit takes the hole at 270 with 5 KB left, worst fit takes the hole at 180 with 25 KB left." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the hole ledger — one map, one 55-KB request, three readings</text>
${used(20, 180)}${mapText(110, 'used · 100 KB', '#0f766e', 11.5)}
${hole(200, 90)}${mapText(245, 'hole · 50 KB', '#d97706', 11.5)}
${used(290, 54)}${mapText(317, 'used · 30', '#0f766e', 10)}
${hole(344, 144)}${mapText(416, 'hole · 80 KB', '#d97706', 11.5)}
${used(488, 18)}
${hole(506, 108)}${mapText(560, 'hole · 60 KB', '#d97706', 11.5)}
${tick(20, '0')}${tick(200, '100')}${tick(344, '180')}${tick(506, '270')}${tick(614, '330')}
<text x="614" y="126" text-anchor="end" fill="#0d9488" font-size="10.5">offsets in KB</text>
<text x="330" y="136" text-anchor="middle" fill="#ea580c" font-size="12.5" font-weight="700">the request: 55 KB — one contiguous block</text>
<text x="20" y="156" fill="#166534" font-size="13" font-weight="700">first fit</text>
<text x="88" y="156" fill="#65a30d" font-size="12">take the FIRST hole that is big enough</text>
${skipped(20, 100, 164, '50 &lt; 55', '#dc2626')}
${picked(132, 164, 110, 50, '25 left')}
${skipped(304, 120, 164, 'not reached', '#65a30d')}
${under(196)}
<text x="440" y="166" fill="#166534" font-size="11.5">scan in offset order: 50 fails,</text>
<text x="440" y="182" fill="#166534" font-size="11.5">180 is the first ≥ 55 — take it</text>
<text x="440" y="198" fill="#166534" font-size="11.5">leftover: 80 − 55 = 25 KB</text>
<line x1="20" y1="210" x2="644" y2="210" stroke="#fcd34d" stroke-width="1"/>
<text x="20" y="232" fill="#166534" font-size="13" font-weight="700">best fit</text>
<text x="88" y="232" fill="#65a30d" font-size="12">take the SMALLEST hole that is big enough</text>
${skipped(20, 100, 240, '50 &lt; 55', '#dc2626')}
${skipped(132, 160, 240, 'not smallest — skipped', '#65a30d')}
${picked(304, 240, 110, 10, '')}
${under(272)}
<line x1="419" y1="264" x2="419" y2="280" stroke="#dc2626" stroke-width="1"/>
<text x="419" y="292" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">5 KB left — a sliver</text>
<text x="440" y="242" fill="#166534" font-size="11.5">candidates ≥ 55: 80 and 60</text>
<text x="440" y="258" fill="#166534" font-size="11.5">60 is the smaller — take 270</text>
<text x="440" y="274" fill="#166534" font-size="11.5">leftover: 60 − 55 = 5 KB</text>
<line x1="20" y1="302" x2="644" y2="302" stroke="#fcd34d" stroke-width="1"/>
<text x="20" y="324" fill="#166534" font-size="13" font-weight="700">worst fit</text>
<text x="88" y="324" fill="#65a30d" font-size="12">take the LARGEST hole</text>
${skipped(20, 100, 332, 'not largest', '#65a30d')}
${picked(132, 332, 110, 50, '25 left')}
${skipped(304, 120, 332, 'not largest', '#65a30d')}
${under(364)}
<text x="440" y="334" fill="#166534" font-size="11.5">the largest hole: 80 at 180</text>
<text x="440" y="350" fill="#166534" font-size="11.5">take it — the biggest leftover</text>
<text x="440" y="366" fill="#166534" font-size="11.5">may be the most useful one</text>
<text x="440" y="382" fill="#166534" font-size="11.5">(80 − 55 = 25 KB left)</text>
<text x="330" y="400" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">the same hole list, read three ways</text>
<text x="330" y="416" text-anchor="middle" fill="#65a30d" font-size="11.5">first scans in order · best minimizes the leftover · worst maximizes it</text>
</svg>`
}

export const blocks61a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 5 priced resources, and priced them honestly. Its resource-allocation tables asked every process to declare its maximums, and the Banker of 5.3 audited each grant against those declarations — but the goods on those tables were printers and tape drives, dedicated resources that admit one holder at a time and let go only voluntarily. The CPU sat at the opposite pole: the scheduler of chapter 3 revoked it every quantum, which made it the perfectly preemptible resource. Memory is the biggest prize between the poles, and the one the operating system slices most finely — much of what a modern kernel actually does all day is manage memory. This chapter finally prices it, and the pricing starts here.',
  },
  {
    kind: 'para',
    text: "Chapter 2 handed every process an address space — the private, flat illusion of a memory that begins at address 0, the same illusion that fork copied when it cloned a process — and then deliberately never asked how the illusion was paid for. This lesson begins the payment plan. The address space now walks through a hardware mapper called the memory-management unit, and the first allocation discipline we price is the oldest and simplest: keep the whole program in one contiguous block of memory, guard the block with two registers, and hand new programs blocks carved from a list of free holes. The discipline is fast, easy to reason about — and terminally ill. Its disease has a name, fragmentation, and this lesson takes that disease's full history: the two forms it takes, the empirical rule that measures it, and the one cure available at this level.",
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The two addresses — logical versus physical, and the MMU that maps between them at run time.',
      'The base and limit registers — the simplest MMU there is: one adder and one guard, walked on our own arithmetic.',
      'Contiguous allocation — variable partitions, our own hole census, and the three fit policies: first, best, worst.',
      'The disease — external and internal fragmentation, the 50-percent rule, and the 190-KB witness.',
      'The cure at this level — compaction: what it costs, and why dynamic relocation is its only legal basis.',
    ],
  },
  { kind: 'heading', text: 'The Two Addresses' },
  {
    kind: 'para',
    text: 'Start where the hardware starts. In the middle of every instruction cycle the CPU fetches an instruction, may fetch operands, and may store results back — each move carrying an address to the memory unit, which sees nothing but a stream of such addresses and neither knows nor cares how they were generated or what they are for. To reason about memory we can therefore ignore the program entirely and study only the sequence of addresses a running process generates. Two kinds of address live in that stream, and the whole chapter turns on telling them apart.',
  },
  {
    kind: 'para',
    text: 'An address generated by the CPU is a logical address — an offset measured from the start of the program’s own address space, the language every pointer, every variable reference and every instruction fetch in your code speaks. An address seen by the memory unit — the one actually loaded into the memory’s address register, naming a physical word of DRAM — is a physical address. The two coincide only in the simplest machines; in every system worth studying they differ, and hardware maps one to the other while the program runs. When binding is postponed until execution time, the logical address earns its second name, the virtual address — the two terms are used interchangeably. The set of all logical addresses a program can generate is its logical address space, and the physical addresses they map to form the physical address space.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Logical versus physical — the run-time split',
    text: 'A logical address is generated by the CPU: an offset from the program’s start. A physical address is what the memory unit sees: a word of DRAM. The run-time map from one to the other is performed by the memory-management unit (MMU) — a hardware device, not a kernel routine, because the operating system does not sit between the CPU and its memory accesses; the performance penalty would be intolerable. Logical addresses are the program’s truth, physical addresses are the machine’s, and the MMU is the translator standing between the two truths.',
  },
  {
    kind: 'para',
    text: 'Addresses are not born physical; they climb a binding ladder, and the rung at which an address is fixed decides everything about where a process may live. At compile time, if the compiler somehow knows the process’s future residence, it can emit absolute code — but any later move forces a recompilation. At load time the compiler emits relocatable code and the loader patches in the final addresses, so a move now only requires a reload. At execution time the binding is postponed until the reference itself is made, and the process may be moved even while it runs, provided special hardware does the mapping on every reference. Most operating systems use the execution-time scheme, and everything in this chapter assumes it.',
  },
  {
    kind: 'para',
    text: 'Why run time, concretely? Because many processes must coexist, and where a process lands depends on which other processes happen to be resident when it arrives — a fact nobody can know at compile time, and one that changes from run to run. Execution-time binding is the only rung that tolerates that uncertainty, and it buys more than flexibility: as this lesson’s last section shows, it is what makes moving a live process legal at all. Two neighbouring tricks postpone work rather than addresses, and deserve a name in passing. Dynamic loading keeps routines on disk in relocatable form and loads each only when it is first called — a user-side design discipline needing no special kernel support, invaluable when error handlers dwarf the happy path. Dynamically linked libraries postpone linking itself to run time, so one copy of a shared library can serve many processes — though letting several processes share one set of addresses needs the kernel’s help, a debt that 6.2’s paging will repay.',
  },
  {
    kind: 'para',
    text: 'Now the mapper itself, in its simplest possible form — the form early machines used and the form every later scheme generalizes. The MMU keeps two registers. The first, the relocation register — also called the base register — holds the smallest legal physical address of the running process, and on every memory reference the hardware adds it to the logical address before the word is fetched. The second, the limit register, holds the size of the logical range; every generated logical address is compared against it before any addition happens, and an address that fails the comparison traps to the kernel as a fatal addressing error. The base translates; the limit guards. One adder and one comparator are the entire machine.',
  },
  {
    kind: 'equation',
    latex: '\\text{physical} = \\text{logical} + \\text{base}',
    note: 'The adder half of the simplest MMU. The guard half never touches the arithmetic: a logical address is legal only while it is strictly below the limit register — a logical address at or above the limit traps to the kernel as a fatal addressing error, before any addition happens.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The relocation walk, computed',
    steps: [
      'Take the registers as the dispatcher left them: the relocation (base) register holds 4,096 and the limit register holds 1,024 — so the process’s legal logical words run 0 through 1,023.',
      'So, when the CPU generates the logical address 730, the guard compares: 730 is strictly below 1,024 — pass — and the adder computes 730 + 4,096 = 4,826, the physical address memory receives.',
      'Now, the logical address 500: the guard passes it too (500 is below 1,024), and the adder sends 500 + 4,096 = 4,596 to memory.',
      'Now, the logical address 1,024: the guard asks whether 1,024 is strictly below 1,024 — equality fails the strict test — so the address traps to the kernel as a fatal error and is never added to anything.',
      'Now, the logical address 1,500: the guard fails it even harder (1,500 is well above 1,024) — the second trap.',
      'Check the window: legal logicals run 0 through 1,023, so legal physicals run 4,096 through 5,119 — and both mapped words, 4,826 and 4,596, sit inside it.',
      'Hence the walk: 730 → 4,826 and 500 → 4,596 map; 1,024 and 1,500 trap — two landings, two guards fired.',
    ],
    answer: 'Logical 730 maps to physical 4,826; logical 500 maps to 4,596; logical 1,024 and logical 1,500 trap — the guard fires on any logical address at or above the limit.',
  },
  {
    kind: 'figure',
    caption: 'The relocation panel. With relocation register 4,096 and limit register 1,024, the guard passes logical 730 and logical 500 and the adder maps them to physical 4,826 and 4,596; logical 1,024 and 1,500 fail the strict guard and trap as fatal addressing errors. Below, the process’s legal window runs from 4,096 to 5,119 — both landings inside it, both refusals never reaching memory.',
    svg: os61RelocationPanelSvg(),
  },
  {
    kind: 'para',
    text: 'The trap is not an inconvenience; it is the protection system. The comparison happens on every address generated in user mode, so a program cannot — accidentally or deliberately — reach into the operating system’s memory or another process’s: any attempt is caught before the fetch and treated as a fatal error for the offender. The registers themselves can be loaded only by the operating system, using special privileged instructions available solely in kernel mode, so a user program cannot lower its own guard. When the CPU scheduler picks the next process, the dispatcher loads that process’s relocation and limit registers as part of the context switch — the pair is per-process state, swapped like any register. And in kernel mode the operating system keeps unrestricted access to all of memory, which is what lets it load programs, dump them for debugging and carry out I/O into user buffers; the same register pair is even what lets the kernel’s own footprint flex, since an idle device driver’s code and buffers can be evicted from memory and reclaimed for other needs.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The guard is strict — read it twice',
    text: 'Legal means strictly below the limit. With limit 1,024 the legal logicals run 0 through 1,023 — so logical 1,023 maps (to 5,119, the last word of the window) while logical 1,024 already traps, even though it “looks” like it belongs. The exam trap is precisely this off-by-one: equality fails the guard, and 4,096 + 1,024 = 5,120 is one past the last legal word, not a word of the process.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One register, three futures',
    text: 'Notice what the relocation register quietly promises: because the base is added at run time, on every reference, the program’s code contains no physical address at all. A process can therefore be placed anywhere (the loader simply picks a base), moved after loading (the kernel simply rewrites the base — the entire legal basis of this lesson’s compaction), and eventually scattered across many small placements (6.2’s page tables are, at heart, one base per page). The whole chapter hangs off this one adder.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'logical (virtual) address', def: 'The address the CPU generates — an offset measured from the start of the program’s own address space.' },
      { term: 'physical address', def: 'The address the memory unit sees — the one loaded into the memory’s address register, naming a word of DRAM.' },
      { term: 'memory-management unit (MMU)', def: 'The hardware device that maps logical addresses to physical addresses at run time. This lesson’s MMU is the simplest possible: a relocation register that adds and a limit register that guards.' },
      { term: 'relocation (base) register', def: 'The MMU register holding the smallest legal physical address of the running process; it is added to every logical address at run time.' },
      { term: 'limit register', def: 'The MMU register holding the size of the process’s logical range; any logical address at or above the limit traps before reaching memory.' },
      { term: 'binding', def: 'Fixing an address to a memory location. The ladder runs compile time, load time, execution time — only the last rung lets a process move after it has started.' },
      { term: 'logical address space', def: 'The set of all logical addresses a program can generate; the physical addresses they map to form the physical address space.' },
    ],
  },
  { kind: 'heading', text: 'One Block per Program: Contiguous Allocation' },
  {
    kind: 'para',
    text: 'With translation and protection in place, the allocation question can finally be asked. Main memory divides into two partitions — one for the operating system and one for user processes — and although the operating system may sit at either end, most systems, Linux and Windows among them, place it in high memory. Within the user partition, the contiguous scheme’s rule is blunt: each process is contained in a single section of memory, contiguous with the section holding the next process. The operating system keeps a table recording which parts of memory are available and which are occupied, and admits, queues or rejects arriving processes according to that table. The unit of the table’s free side is the hole — a contiguous block of available memory.',
  },
  {
    kind: 'para',
    text: 'Holes have a life cycle. When a request of size n arrives, the system searches the hole set for a block that can hold it; if the chosen hole is too large, it is split — one part is allocated to the arriving process and the remainder returned to the set as a smaller hole. When a process terminates, its block is released back into the set, and if the new hole is adjacent to existing holes the neighbours merge into one larger hole, because two touching free blocks are indistinguishable from a single block. Memory thus churns between one large initial hole and a shifting population of smaller ones. The general question — how to satisfy a request of size n from a list of free holes — is the dynamic storage-allocation problem, and it appears wherever blocks are managed, from memory to disk; chapter 7’s file systems will meet it again.',
  },
  {
    kind: 'para',
    text: 'The dynamic storage-allocation problem has many answers, but three policies cover the classical ground, and all three read the same hole list with different orders of preference. First fit, best fit and worst fit differ only in which hole they choose — the split-on-allocate and merge-on-release bookkeeping underneath is identical. The choice is where an allocator shows its character, and it is where the exam questions live.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '**First fit.** Allocate the first hole that is big enough. The scan starts at the beginning of the set — or where the previous first-fit search ended — and can stop the moment a fitting hole is found.',
      '**Best fit.** Allocate the smallest hole that is big enough. The entire list must be searched unless it is kept sorted by size; the reward is the smallest possible leftover hole.',
      '**Worst fit.** Allocate the largest hole. The whole list must be searched here too; the reward is the largest leftover — which the policy’s defenders argue is more likely to stay useful than the slivers best fit leaves.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Hole, and the variable-partition scheme',
    text: 'A hole is a contiguous block of free memory available for allocation. In the variable-partition scheme, partitions are not fixed in advance: each is created to order, may contain exactly one process, and the hole set’s shape is whatever past arrivals and departures have left behind. Our own census map — the one every walk in this lesson reads — is a 330-KB user partition whose free holes sit at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB), with used blocks of 100, 30 and 10 KB packed around them.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The fit policies, walked',
    steps: [
      'Take the census map as the allocator sees it: free holes at offset 100 (50 KB), offset 180 (80 KB) and offset 270 (60 KB) — the list every policy is about to read its own way.',
      'So, the warm-up request of 40 KB: first fit scans from the bottom, the hole at 100 is the first that fits, and it is taken — leaving 50 − 40 = 10 KB behind.',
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
    caption: 'The hole ledger. The census map — used blocks of 100, 30 and 10 KB around free holes of 50, 80 and 60 KB at offsets 100, 180 and 270 — read three ways for one 55-KB request: first fit takes the hole at 180 (the first big enough, 25 KB left), best fit takes the hole at 270 (60 KB the smallest that fits, 5 KB left), and worst fit rejoins first fit at 180 (80 KB the largest, 25 KB left).',
    svg: os61HoleLedgerSvg(),
  },
  {
    kind: 'table',
    caption: 'The policy census on our own hole list — the request that separates them is 55 KB.',
    head: ['Policy', 'The rule it follows', 'Its pick for 55 KB', 'The leftover it leaves'],
    rows: [
      ['First fit', 'Allocate the first hole that is big enough — scanning can stop as soon as one is found', 'The hole at 180 — the first at least 55 KB (the 50-KB hole fails)', '80 − 55 = 25 KB at 180'],
      ['Best fit', 'Allocate the smallest hole that is big enough — the whole list must be searched unless kept sorted by size', 'The hole at 270 — 60 KB is the smallest at least 55 KB', '60 − 55 = 5 KB at 270 — a sliver'],
      ['Worst fit', 'Allocate the largest hole — the whole list must be searched here too', 'The hole at 180 — 80 KB is the largest hole on the map', '80 − 55 = 25 KB at 180 — the biggest leftover'],
    ],
  },
  {
    kind: 'para',
    text: 'Two honest footnotes close the allocation story. Simulations have consistently shown that first fit and best fit both beat worst fit on time and storage utilization, while neither of the two is a clear overall winner on utilization — first fit is generally faster, because its scan may stop early. And the policies’ leftovers — the 25-KB remainders and the 5-KB sliver of our own walk — are not bookkeeping trivia: they are the raw material of the disease this discipline cannot avoid. What churn does to those leftovers is the next section’s whole subject.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'hole', def: 'A contiguous block of free memory available for allocation. On our census map: holes at offsets 100 (50 KB), 180 (80 KB) and 270 (60 KB).' },
      { term: 'variable-partition scheme', def: 'Allocation in partitions created to order, each holding exactly one process; the hole set’s shape is whatever past arrivals and departures left behind.' },
      { term: 'dynamic storage-allocation problem', def: 'How to satisfy a request of size n from a list of free holes — the general problem the three fit policies answer.' },
      { term: 'first fit', def: 'Allocate the first hole that is big enough; the scan can stop at the first fit.' },
      { term: 'best fit', def: 'Allocate the smallest hole that is big enough; the whole list must be searched unless sorted by size.' },
      { term: 'worst fit', def: 'Allocate the largest hole; the whole list must be searched, and the leftover is the largest.' },
    ],
  },
]
