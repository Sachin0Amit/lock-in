import type { Block, Lesson } from '../../src/data/library/types'
export const blocks1Ra: Block[] = [
  { kind: 'heading', text: 'The whole unit in four sentences' },
  {
    kind: 'para',
    text: 'This lesson is a review. Think of it as tidying a toy shelf after four big play days. Four lessons ago, this book asked a question that looked disarmingly simple: what is an operating system? Seat 1.1 answered it with a manager — the layer that stands between you and the hardware. It juggles the real machine, and while it works it sells you three friendly pretend-games: the three illusions. Seat 1.2 found the door every program must use to reach that manager. The door is the trust boundary of dual mode, crossed only through the trap. Seat 1.2 also priced the crossing: six syscall categories and thirteen pinned numbers. Seat 1.3 asked how the thing behind the door is built, and counted five honest answers, from the monolith to the hybrid. Seat 1.4 then rode a real Linux machine from cold power to a login prompt through a six-stage relay. At the end of the ride it watched systemd walk a dependency graph of eleven unit types. This review seat compresses all of that into four sentences, one table, one map, and a set of mixed problems that deliberately shuffle the four seats together.',
  },
  {
    kind: 'para',
    text: 'What is a completion review in this house? It is a compression test, not a highlight reel. A highlight reel shows pretty clips. A compression test asks you to carry the whole toy box in two small hands. Here is the rule we have used since the mathematics shelf: if you cannot restate a lesson in one **load-bearing sentence** — one sentence whose removal would collapse the lesson — you do not own it yet. A load-bearing sentence is the block that holds the tower up. Pull it out, and everything falls. Compression is also exactly what the examination lines reward. A GATE-style operating-systems item or a UGC NET unit-5 question on the basics of operating systems is rarely a whole-essay prompt. It is a one-sentence fact. Or a count. Or an ordering. Or a comparison delivered fast. So we begin by shrinking Unit 1 to its four sentences, one per seat. Everything after that is the proof that the sentences are true.',
  },
  {
    kind: 'para',
    text: '**Seat 1.1 — the manager.** Picture a busy toy room. One grown-up knows where every toy lives, lends them out fairly, and keeps the whole room safe. In a computer that grown-up is the **operating system**: it is the manager of the machine. It sells three **illusions** — friendly pretend-games every program gets to believe: the exclusive machine, endless memory, durable named files. It hands them out through nine **services** — six aimed at the user (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) and three aimed at the system itself (resource allocation, logging, protection and security). That is the sentence. Around it sit the two stack pictures the seat drew. One is the four-layer sandwich (hardware, the operating system kernel, system programs, application programs). The other is How Linux Works\' five levels of abstraction (hardware, kernel, system calls, the shell and system programs, user applications). Beneath the manager the seat also met the hardware being managed: device controllers with DMA, which move a whole block per interrupt instead of one interrupt per byte. It met the storage ladder, whose every rung is $2^{10}$ times the one below it. And it met the multiprocessing honesty that N CPUs deliver less than N times the throughput. The computer-fundamentals shelf already named the middle of that sandwich system software — operating system plus utilities plus device drivers. So this book\'s job is to take the manager apart, not to re-introduce it.',
  },
  {
    kind: 'para',
    text: '**Seat 1.2 — the trust boundary.** Now picture a house with one big rule. Visitors play in the playroom. Only the housekeeper may touch the mains switch. A computer has that rule too, and it is built into the hardware, not into good manners. The line between user and kernel is the **trust boundary**. A tiny hardware flag called the **mode bit** reads 0 in kernel mode and 1 in user mode. Privileged instructions (I/O control, timer and interrupt management, halt and restart) run only at 0. The only doors through the boundary are **traps** — exactly three kinds: the system call a program asks for, the exception it stumbles into, and the interrupt a device raises. Every request a program makes crosses as one of six **syscall categories** (process control, file management, device management, information maintenance, communications, protection), carrying at most five parameters in registers before the block method takes over. The seat pinned thirteen real x86-64 numbers, from the file quartet read = 0, write = 1, open = 2 and close = 3 up to exit_group = 231, the door every program finally exits through. And the seat drew the API line as well: POSIX, the IEEE 1003.1 family, names what a caller needs, while the run-time environment maps those names onto the numbered traps. The shell fronting the whole show is an ordinary user program — bash is not the kernel\'s cousin. It is a client.',
  },
  {
    kind: 'para',
    text: '**Seat 1.3 — the structures census.** Behind the door sits the kernel itself, and someone had to build it. How? Five ways — **monolithic**, **layered**, **microkernel**, **modules**, **hybrid** — and every shipped system is a compromise between performance and reliability. The monolith runs everything in one kernel-mode address space and pays with fragility, since a buggy driver can take the whole machine down. The microkernel keeps only IPC, scheduling and basic memory inside and pays with message passing, at two context switches plus copies per exchange. The layered design buys debuggability with per-crossing overhead. Modules buy the monolith\'s speed plus run-time extensibility. And hybrids such as macOS XNU and Windows NT keep performance-critical services inside the kernel for precisely the microkernel\'s reason. Dijkstra\'s THE system proved the layered faith in 1968 with six levels, numbered 0 to 5 from the hardware up: processor allocation at 0, memory management at 1, operator-console communication at 2, device management and buffering at 3, user programs at 4, the human operator at 5. Linux chose monolithic-plus-modules and grew to roughly forty million lines — maintainable only because the insmod, lsmod and modprobe discipline keeps the sprawl governable.',
  },
  {
    kind: 'para',
    text: '**Seat 1.4 — the live tour.** A real Linux boot is a **six-stage relay** — firmware (BIOS or UEFI), the bootloader (GRUB2), kernel startup, the initramfs detour, init as PID 1 (systemd on mainstream distros), and login — and the relay\'s rule is sweet and simple: each stage is just smart enough to load the next. The BIOS road reads a 512-byte master boot record that splits 446 + 64 + 2: bootstrap code, four 16-byte partition entries, and the 0x55AA signature. The UEFI road instead launches .efi programs from a FAT32 EFI System Partition on a GPT disk holding 128 partition entries. Either way vmlinuz lands in memory with a command line such as root=UUID=… ro quiet splash. The kernel mounts the initramfs first, pivots to the real root, and hands PID 1 to systemd, which walks its dependency graph of units. And PID 1 reaps orphans and adopts everything whose parent dies — the manager\'s first act after waking is to accept custody of everything that will ever run. Can you see why the first runner cannot be the strongest one? A runner can only carry what it is smart enough to lift.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The operating system is a manager that sells three illusions — the exclusive machine, endless memory, durable named files — through nine services, six user-facing and three system-facing.',
      'The trust boundary is hardware: dual mode with a mode bit (kernel 0, user 1), crossed only by traps, and every request a program makes enters as one of six syscall categories. A wall, not a politeness rule.',
      'Behind the boundary the kernel can be built five ways — monolithic, layered, microkernel, modules, hybrid — and every shipped kernel is a performance-versus-reliability compromise.',
      'A Linux boot is a six-stage relay — firmware, bootloader, kernel startup, initramfs, systemd as PID 1, login — in which each stage is smart enough to load the next.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one sentence per seat',
    text: 'These four sentences are deliberately load-bearing. Each one names its seat\'s census counts (3 and 9, then 2 and 6, then 5, then 6), so that reciting the sentence recites the numbers. The rule stands: if you cannot restate a lesson in one load-bearing sentence — one sentence whose removal would collapse the lesson — you do not own it yet. In five-year-old words: a load-bearing sentence is the one block under the tower. Pull it out and the tower falls; keep it and every count on it stays put. In the examination hall the sentence is the retrievable unit — a GATE-style item asking which of five listed items is not an operating-system service is really asking whether you own sentence one. Say all four out loud once now. Can you recite each with its numbers? The census table below will keep them honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Sort seven scattered facts into their seats',
    steps: [
      'Take the seven facts first, shuffled like an examiner\'s deck — no seat order at all: a mode bit reading 0, a partition count of 128 entries, a timer unit, a 64-byte range that follows 446 bytes of bootstrap code, the syscall number 57, THE level 2, and the phrase "endless memory".',
      'Now, the mode bit reading 0 is the kernel-side value of the dual-mode hardware switch — seat 1.2, where 0 means kernel (supervisor) mode and 1 means user mode. A flag, not a feeling.',
      'So, the 128 partition entries belong to GPT, the GUID Partition Table of the UEFI road — seat 1.4, which contrasts MBR\'s 4 primary partitions with GPT\'s 128. Count the pockets: 4 against 128.',
      'The timer unit is one of systemd\'s eleven unit types — seat 1.4 again, from the census service, socket, target, device, mount, automount, timer, path, slice, scope, swap. Eleven goals, each with its own name.',
      'Now, the 64 bytes that follow 446 bytes of bootstrap code are the MBR\'s partition table, four entries of 16 bytes each — seat 1.4\'s arithmetic 446 + 64 + 2 = 512. Do the sum on your fingers if it helps.',
      'The syscall number 57 is fork on x86-64 — seat 1.2, whose pinned table runs read 0, write 1, open 2, close 3, mmap 9, ioctl 16, pipe 22, getpid 39, clone 56, fork 57, execve 59, chmod 90, exit_group 231.',
      'THE level 2 is operator-console communication in Dijkstra\'s 1968 layered system — seat 1.3, whose six levels run from processor allocation at 0 up to the human operator at 5. Count from the floor up, like stairs.',
      'Check the last one: "endless memory" is the second illusion — seat 1.1, the manager\'s promise of a private, huge address space, cashed later in ch.6 Memory Management. A pretend-game now, a real machine later.',
      'Hence the filing: three facts to seat 1.4 (the GPT count, the timer unit, the MBR byte range), two to seat 1.2 (the mode bit, fork = 57), one to seat 1.3 (THE level 2), one to seat 1.1 (endless memory). Seven facts, four homes, nothing left on the floor.',
    ],
    answer: 'Seven facts, four seats: 1.1 endless memory; 1.2 mode bit 0 and fork = 57; 1.3 THE level 2; 1.4 GPT 128, the timer unit, and the 64-byte table after the 446-byte code.',
  },
  { kind: 'heading', text: 'The census harvest' },
  {
    kind: 'para',
    text: 'The four sentences carry the shape of the unit; the table below carries its inventory. This unit was deliberately built as a set of censuses — countable lists with pinned members. Why count things? Because the examination lines ask countable questions: how many services, which six categories, what order the stages run in, how the 512 bytes split. A countable fact is a drillable fact. And a drillable fact is one you can verify cold at nine in the morning, in a hall with a clock on the wall. Drill the table in both directions: cover the members column and recite it from the count, then cover the count and total the members yourself. Every count in the table was verified against the two real books this unit banks — Silberschatz, Galvin and Gagne\'s *Operating System Concepts* (10e, ch.1-2) for the services, syscall and structures censuses, and Ward\'s *How Linux Works* (3e, ch.1, 5 and 6) for the levels, boot and systemd censuses — with the thirteen x86-64 numbers checked against the kernel\'s own syscall table. Study the sources, never reproduce them.',
  },
  {
    kind: 'para',
    text: 'The table also settles the vocabulary fight the unit opened early. The **narrow** kernel is the one program running at all times. The **inclusive** operating system adds the system programs and shells around it — the everything-between-hardware-and-user view. This book prices the kernel while naming both. That is why the four-layer sandwich and the five HLW levels coexist without contradicting each other: the sandwich splits system programs from application programs, while HLW\'s ladder adds the system-call interface as its own visible rung between kernel and shell. Keep the two pictures separate in your head, and the counts (4 versus 5) stop colliding.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'census', def: 'A deliberately counted list — a counting game with fixed answers. The unit stores its facts as censuses — 3 illusions, 9 services, 6 syscall categories — so each can be recited, checked and examined.' },
      { term: 'load-bearing sentence', def: 'The one-sentence compression of a seat; remove it and the seat collapses, keep it and every census count hangs off it — like the one block that holds up a tower of blocks.' },
      { term: 'illusion', def: 'A convenient falsehood the manager sells so programs can be written simply: the exclusive machine, endless memory, durable named files. Each program gets a friendly pretend-game to believe.' },
      { term: 'trust boundary', def: 'The hardware-enforced line between user programs and the kernel, implemented as dual mode with a mode bit (0 kernel, 1 user). It is a wall, not a politeness rule.' },
      { term: 'trap', def: 'The hardware door through the trust boundary; exactly three kinds exist — the requested system call, the exception, the interrupt. A knock, a stumble, a bell.' },
      { term: 'syscall category', def: 'One of six filing drawers for every request a program makes: process control, file management, device management, information maintenance, communications, protection.' },
      { term: 'kernel structure', def: 'One of the five answers to how a kernel is built: monolithic, layered, microkernel, modules, hybrid. Five blueprints, one question.' },
      { term: 'boot stage', def: 'One leg of the six-stage relay that wakes a Linux machine: firmware, bootloader, kernel startup, initramfs, init (systemd as PID 1), login.' },
      { term: 'systemd unit', def: 'One of systemd\'s eleven named goals — service, socket, target, device, mount, automount, timer, path, slice, scope, swap — activated by walking a dependency graph.' },
    ],
  },
  {
    kind: 'table',
    caption: 'The census harvest — every count the unit built, side by side. The numbers are the unit. Count them like a song, and the song stays in your head.',
    head: ['Seat', 'Census', 'Count', 'The members, as the unit pinned them'],
    rows: [
      ['1.1', 'the illusions', '3', 'exclusive machine → ch.2 + ch.3 · endless memory → ch.6 · durable named files → ch.7'],
      ['1.1', 'services, user-facing', '6', 'user interface · program execution · I/O operations · file-system manipulation · communications · error detection'],
      ['1.1', 'services, system-facing', '3', 'resource allocation · logging (accounting) · protection and security'],
      ['1.1', 'the goals', '2 lists', 'user goals: convenient, easy to learn, reliable, safe, fast · system goals: easy to design, implement and maintain, flexible, reliable, correct, efficient'],
      ['1.1', 'the sandwich', '4', 'hardware → operating system (kernel) → system programs → application programs'],
      ['1.1', 'HLW levels', '5', 'hardware → kernel → system calls → shell and system programs → user applications'],
      ['1.2', 'modes', '2', 'mode bit 0 = kernel (supervisor) mode · mode bit 1 = user mode'],
      ['1.2', 'the traps', '3', 'system call (requested) · exception (error) · interrupt (device or hardware)'],
      ['1.2', 'syscall categories', '6', 'process control · file management · device management · information maintenance · communications · protection'],
      ['1.2', 'parameter methods', '3', 'registers · block or table in memory · stack — more than 5 parameters forces the block method'],
      ['1.2', 'pinned syscall numbers (x86-64)', '13', 'read 0 · write 1 · open 2 · close 3 · mmap 9 · ioctl 16 · pipe 22 · getpid 39 · clone 56 · fork 57 · execve 59 · chmod 90 · exit_group 231'],
      ['1.3', 'kernel structures', '5', 'monolithic · layered · microkernel · modules · hybrid'],
      ['1.3', 'THE levels (Dijkstra, 1968)', '6', '0 processor allocation · 1 memory management · 2 operator console · 3 I/O and buffering · 4 user programs · 5 the operator'],
      ['1.4', 'systemd unit types', '11', 'service · socket · target · device · mount · automount · timer · path · slice · scope · swap'],
      ['1.4', 'boot stages', '6', 'firmware → bootloader (GRUB2) → kernel startup → initramfs → init, PID 1 (systemd) → login'],
      ['1.4', 'the MBR split', '512', '446 bytes bootstrap code + 64 bytes partition table (4 × 16) + 2 bytes signature (0x55AA)'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The census bar — the unit\'s one-glance dashboard. One band per headline census, one segment per member, the count in the badge: 3 illusions, 9 services, 6 syscall categories, 6 THE levels, 5 kernel structures, 11 systemd unit types, 6 boot stages.',
    svg: os1RCensusBarSvg(),
  },
  {
    kind: 'para',
    text: 'The bar makes the unit\'s shape visible: seat 1.1 contributes the two promise-censuses (illusions, services), seat 1.2 the interface census (categories), seat 1.3 the build censuses (THE\'s levels, the five structures), and seat 1.4 the bring-up censuses (unit types, boot stages). The counts the bar omits for space are pinned in the table above and echoed in the note beneath it: 2 modes, 3 traps, 3 parameter methods, 4 sandwich layers, 5 HLW levels, 13 syscall numbers, 4 protection rings with only 0 and 3 in mainstream use, and the 512-byte MBR split. Nothing in this unit is uncountable, and that is a design decision. A countable syllabus is a finite syllabus. And a finite syllabus can be owned in an evening.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The confusable counts',
    text: 'Watch out: three censuses in this unit equal 6, and examiners love that. They are the 6 syscall categories, THE\'s 6 levels, and the 6 boot stages. Three more pairs get swapped under pressure: 4 sandwich layers versus 5 HLW levels (the sandwich splits system programs from applications; HLW adds the system-call rung), 9 total services versus the 6 user-facing ones (the 3 system-facing services are the difference), and MBR\'s 446 bytes of code versus its 64 bytes of table (code first, table second, 2-byte signature last). When a count feels shaky, do not guess the number. Rebuild it from the members instead — that is exactly what the harvest table is for. In five-year-old words: never trust a wobbly memory. Tip the toy box out and count the toys again, slowly.',
  },
]

// ---------------------------------------------------------------------------
// seat 1.R — section B (part-os1R-b.ts, authored by the 1R seat agent)
// ----------------------------------------------------------------===========

// part-os1R-b.ts — seat 1.R 'Unit 1 Completion Review', chunk b (CS RUN 23).
// MIDDLE THIRD: the concept map — the seat's centerpiece body figure (the four
// seat-boxes chained manager -> trust boundary -> structures -> boot tour,
// supplies from CF ch.5 and the COA/DLD seats above, the three illusion badges
// fanned down to their cashing chapters, the teal loop from the boot tour to
// ch.2's first workload) with the read-the-map walkthrough; Illustration 2 (one
// command, rm file.txt, traced from cold power to the returned prompt — the
// unit's whole story in one arc); then the exam map (the UGC NET U5 line's
// four sub-lines landing one per seat, the GATE CSE S8 area, and the door
// ahead to ch.2). Every number below is pinned in pins-os1.txt or derived from
// it in one step.

/* ------------------------------------------------------------------ */
/* Body figure builder: the unit concept map (the centerpiece)        */
/* ------------------------------------------------------------------ */

function os1RConceptMapSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669',
    green = '#2563eb', amber = '#d97706', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 11, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const head = (x1: number, y1: number, x2: number, y2: number, color: string, s = 7): string => {
    const a = Math.atan2(y2 - y1, x2 - x1)
    const b = `${x2 - s * Math.cos(a - 0.42)},${y2 - s * Math.sin(a - 0.42)}`
    const c = `${x2 - s * Math.cos(a + 0.42)},${y2 - s * Math.sin(a + 0.42)}`
    return `<polygon points="${x2},${y2} ${b} ${c}" fill="${color}"/>`
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, w = 1.8): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>` + head(x1, y1, x2, y2, color)
  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: number, rx: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  const p: string[] = []
  // banner
  p.push(T(500, 26, 'UNIT 1 · WHAT AN OPERATING SYSTEM IS', teal, '700', 12))
  // supply row
  p.push(box(50, 40, 280, 60, '#e2e8f0', amber, 1.5, 6))
  p.push(T(190, 62, 'computer-fundamentals ch.5', teal, '600', 11))
  p.push(T(190, 78, 'system software = operating system +', ink, 'normal', 10.5))
  p.push(T(190, 91, 'utilities + device drivers', ink, 'normal', 10.5))
  p.push(box(640, 40, 310, 60, '#e2e8f0', amber, 1.5, 6))
  p.push(T(795, 62, 'COA · DLD — the shelf\'s machine seats', teal, '600', 11))
  p.push(T(795, 78, 'COA owns the processor, memory, buses', ink, 'normal', 10.5))
  p.push(T(795, 91, 'DLD built the gates beneath', ink, 'normal', 10.5))
  p.push(arrow(190, 100, 140, 148, amber))
  p.push(arrow(830, 100, 880, 148, amber))
  // the four seat boxes, chained left to right
  const seats = [
    { x: 30, tag: 'SEAT 1.1', name: 'The Manager Layer', l1: '3 illusions · 9 services', l2: 'the 4-layer sandwich' },
    { x: 280, tag: 'SEAT 1.2', name: 'Kernel versus User', l1: 'mode bit 0/1 · the trap', l2: '6 categories · 13 numbers' },
    { x: 530, tag: 'SEAT 1.3', name: 'The Structures Census', l1: '5 ways to build', l2: 'THE\'s 6 levels' },
    { x: 780, tag: 'SEAT 1.4', name: 'A Linux Boots', l1: '6-stage relay · 11 units', l2: 'MBR 446+64+2 = 512' },
  ]
  seats.forEach((s) => {
    const c = s.x + 105
    p.push(box(s.x, 150, 210, 80, '#e2e8f0', green, 2, 8))
    p.push(T(c, 172, s.tag, amber, '600', 10))
    p.push(T(c, 190, s.name, ink, '700', 13))
    p.push(T(c, 207, s.l1, ink, 'normal', 11))
    p.push(T(c, 221, s.l2, lime, 'normal', 10.5))
  })
  p.push(arrow(242, 190, 276, 190, orange, 2))
  p.push(arrow(492, 190, 526, 190, orange, 2))
  p.push(arrow(742, 190, 776, 190, orange, 2))
  // the illusion pills hang from seat 1.1 on a spine
  p.push(`<line x1="135" y1="230" x2="135" y2="424" stroke="${amber}" stroke-width="1.2"/>`)
  const pills = [
    { y: 300, a: 'durable named files', b: 'cashed in ch.7 · file systems' },
    { y: 344, a: 'endless memory', b: 'cashed in ch.6 · memory management' },
    { y: 388, a: 'the exclusive machine', b: 'cashed in ch.2 + ch.3 · the shared CPU' },
  ]
  pills.forEach((pl) => {
    p.push(box(30, pl.y, 210, 36, '#e2e8f0', amber, 1.5, 17))
    p.push(T(135, pl.y + 14, pl.a, ink, '600', 11.5))
    p.push(T(135, pl.y + 28, pl.b, teal, 'normal', 9.5))
  })
  // the fan: each pill to its cashing chapter
  p.push(arrow(200, 336, 735, 540, amber))
  p.push(arrow(190, 380, 535, 540, amber))
  p.push(arrow(150, 424, 345, 540, amber))
  p.push(arrow(110, 424, 110, 540, amber))
  // the chapters row
  const chs = [
    { x: 60, w: 170, tag: 'ch.2', name: 'Processes & Threads', l1: 'the first workload', l2: 'fork · exec · threads · IPC' },
    { x: 270, w: 150, tag: 'ch.3', name: 'CPU Scheduling', l1: 'the CPU shared', l2: 'fairly and fast' },
    { x: 460, w: 150, tag: 'ch.6', name: 'Memory Management', l1: 'address spaces', l2: 'made real' },
    { x: 650, w: 170, tag: 'ch.7', name: 'File Systems & I/O', l1: 'names that survive', l2: 'power-offs' },
  ]
  chs.forEach((c) => {
    const m = c.x + c.w / 2
    p.push(box(c.x, 540, c.w, 80, '#e2e8f0', tealLine, 2, 8))
    p.push(T(m, 562, c.tag, tealLine, '600', 10))
    p.push(T(m, 580, c.name, ink, '700', 12.5))
    p.push(T(m, 597, c.l1, lime, 'normal', 10))
    p.push(T(m, 611, c.l2, ink, 'normal', 9.5))
  })
  // the loop: the booted manager takes its first workload
  p.push(`<polyline points="950,230 950,658 145,658 145,628" fill="none" stroke="${tealLine}" stroke-width="1.8"/>`)
  p.push(head(145, 658, 145, 622, tealLine))
  p.push(T(550, 648, 'after the tour, the booted manager takes its first real workload — the process (ch.2)', teal, '600', 11))
  return `<svg viewBox="0 0 1000 680" role="img" aria-label="Unit 1 concept map. Four seat boxes chain left to right: the manager layer with three illusions and nine services; kernel versus user with the mode bit and six syscall categories; the structures census with five kernel builds and THE's six levels; a Linux boots with the six-stage relay and eleven systemd unit types. Supply arrows descend from computer-fundamentals chapter 5 and from the COA and DLD machine seats. Three illusion badges fan down to their cashing chapters: durable named files to chapter 7, endless memory to chapter 6, the exclusive machine to chapters 2 and 3. A teal loop runs from the boot tour around to chapter 2, processes and threads, the manager's first workload." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Rb: Block[] = [
  { kind: 'heading', text: 'The concept map' },
  {
    kind: 'para',
    text: 'Sentences compress each seat; a map compresses the wiring between them. The figure below is the whole unit in one drawing, and it is built to be read in three passes. Read the middle row left to right, and you get the unit\'s argument: the manager sells its illusions, the trust boundary is *how* the manager stays in charge, the structures census is the five ways to *build* the manager, and the boot tour is a real manager — Linux — *waking up*, stage by stage. Read the top row and you get the unit\'s inheritance: the computer-fundamentals shelf supplied the naming (system software = operating system + utilities + device drivers), and the shelf\'s machine seats supply the ground — COA owns the processor, memory and buses the manager allocates, and DLD built the gates those circuits ride. Read the bottom row and you get the unit\'s promises: each illusion badge is pinned to the later chapter that cashes it, and the teal loop carries the booted machine straight into ch.2, where the manager receives its first real workload.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map. The four seats chain left to right — manager, trust boundary, structures, boot tour — with supplies from computer-fundamentals ch.5 and the COA/DLD seats above; the three illusion badges fan down to the chapters that cash them (ch.7, ch.6, ch.2 + ch.3), and the boot tour loops forward to ch.2, the manager\'s first workload.',
    svg: os1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the chain once more, slowly, because the arrows are doing real work. The arrow from seat 1.1 to seat 1.2 says that selling illusions *requires* an enforcement mechanism: you cannot promise a hundred programs one exclusive machine unless something with hardware authority decides who runs next. That authority is the mode bit and the trap. The arrow from seat 1.2 to seat 1.3 says that everything crossing the boundary has to live somewhere — and the somewhere is a design decision with five canonical answers. The arrow from seat 1.3 to seat 1.4 says that talking about designs is one thing and shipping one is another, so the unit ends by watching a real, shipped kernel (a monolithic-plus-modules Linux) come alive. And the fan of amber arrows underneath carries the unit\'s economics: every illusion is a debt, issued in seat 1.1 and redeemed by a later chapter — the exclusive machine by ch.2 Processes and Threads together with ch.3 CPU Scheduling, endless memory by ch.6 Memory Management, durable named files by ch.7 File Systems and I/O.',
  },
  {
    kind: 'para',
    text: 'The map also shows what this review owes the rest of the book. The teal loop is the hinge: the boot tour ends at a login prompt, the first thing a logged-in user does is run a program, and running programs is precisely ch.2\'s subject — fork, exec, process states, threads, IPC. Notice that you already own ch.2\'s opening numbers: fork is syscall 57 on x86-64 (the alias layered on clone, 56), execve is 59, and exit_group is 231. When the next unit takes the process apart, it will not be introducing strangers. It will be giving names to numbers you have already pinned.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Redraw the map cold',
    text: 'The map is a revision instrument, not decoration. Take a blank sheet and play the redraw game. Draw four boxes and connect them with three arrows. Hang the three illusion badges under the first box and fan them to their cashing chapters. Write each box\'s census counts (3 and 9; 2 and 6; 5 and 6; 6 and 11 and 512) from memory. Close the loop to ch.2. Can you reproduce this figure in ninety seconds? If you can, you hold the unit\'s skeleton, and the harvest table puts the flesh on it. This is exactly the connected mental model the UGC NET unit-5 line on structure, operations and services, system calls and system boot is asking you to carry into the hall.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One command, from cold power to the prompt',
    steps: [
      'Take a machine that is fully off, and press power. The firmware — BIOS or UEFI — is the first code the CPU runs: stage 1 of the six-stage relay.',
      'So, the firmware hands off to the bootloader, stage 2. On the BIOS road it loads the 512-byte master boot record, where GRUB2\'s boot.img begins within the 446 code bytes. On the UEFI road it launches a signed .efi program from the FAT32 EFI System Partition instead.',
      'Now, GRUB2 loads its core image, reads its configuration, shows its menu (normal.mod), and runs the linux command to load vmlinuz plus the initrd command to load the initramfs — kernel and first root land in memory together.',
      'Kernel startup is stage 3: decompress, initialize, probe devices — CPU, memory, buses, then devices. Why this order? Only a running kernel can mount anything at all.',
      'The initramfs detour is stage 4. The kernel mounts that compressed cpio archive as its first root. Why first? The drivers for the real root are files, and files need a filesystem. The embedded init loads those modules, then pivots (pivot_root) to the real root named by root=UUID=… on the command line.',
      'Now, user space starts, stage 5. The kernel runs PID 1 — systemd on mainstream distros — which walks its dependency graph from default.target, activating units (eleven types; the four boot-significant ones: service, target, socket, mount). Every started process lands in a control group, so no service can lose its children.',
      'Stage 6: systemd starts a login — getty or a display manager. You authenticate, and a shell greets you: an ordinary user program, bash perhaps, not a kernel cousin.',
      'Now type rm file.txt. The shell does not know rm by itself: UNIX implements most commands as separate system programs. So the shell searches the path for a file named rm, then forks (syscall 57 on x86-64, the alias layered on clone, 56) and execs it (execve, 59).',
      'So, the rm process runs in user mode — mode bit 1 — and asks the kernel to unlink file.txt: a file-management request through the trap. The hardware flips the bit to 0. The kernel\'s file-system code walks the file tables and removes the name. Control returns with the bit back at 1.',
      'Hence the close: rm ends through exit_group (syscall 231, returning 0), the shell\'s wait collects it, and the prompt returns. Cold power to returned prompt — the whole unit in one arc.',
    ],
    answer: 'From cold power to a returned prompt, one command touches all four seats: the six-stage relay (seat 1.4) wakes the machine, the manager\'s services (seat 1.1) name the file system that answers, the trust boundary (seat 1.2) is crossed at fork 57, execve 59, the unlink and exit_group 231 — and the machine doing it all is a monolithic-plus-modules Linux kernel (seat 1.3).',
  },
  { kind: 'heading', text: 'The exam map' },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this unit lands on the syllabi',
    text: 'The UGC NET computer-science syllabus (code 87, unit 5) lists "Basics of operating systems: structure, operations and services, system calls, system boot". Read the four sub-lines again and notice that each one is a seat of this unit: structure is seat 1.3, operations and services are seat 1.1, system calls are seat 1.2, and system boot is seat 1.4 — the chapter covers the line completely, and this review is its revision pass. The GATE CSE operating-systems area (S8 in the exam\'s own ordering) leans on the same ground for its basics and its structure-comparison questions. The shelf\'s exam-topic ledger routes every operating-systems line in both syllabi to this book, so treat the table below as your checklist. If a row\'s "what to recite" column is cold, the seat above it is your next stop.',
  },
  {
    kind: 'table',
    caption: 'The exam map — the unit\'s four seats against the syllabus lines they serve.',
    head: ['Exam sub-line', 'The unit\'s coverage', 'What to recite under pressure'],
    rows: [
      ['structure', 'seat 1.3 The Structures Census', 'the 5 builds with one honest cost each · THE\'s 6 levels · Linux as monolithic + modules at roughly 40,000,000 lines'],
      ['operations and services', 'seat 1.1 The Manager Layer and Its Illusions', 'the 3 illusions with their cashing chapters · the 9 services as 6 + 3 · the 4-layer sandwich and the 5 HLW levels'],
      ['system calls', 'seat 1.2 System Calls: Kernel versus User', 'mode bit 0/1 · the 3 traps · the 6 categories · the 3 parameter methods with the more-than-5 boundary · the 13 pinned numbers'],
      ['system boot', 'seat 1.4 A Linux Boots: the Live Tour', 'the 6 stages in order · the MBR split 446 + 64 + 2 = 512 · GPT\'s 128 entries · the 11 unit types · PID 0 the idle thread and PID 1 init'],
    ],
  },
  {
    kind: 'para',
    text: 'One door remains open, and it is the next chapter. The book ahead holds 10 chapters and 35 planned lessons, and ch.2 Processes and Threads is the first of them: it takes the manager\'s first workload apart — fork, exec, the process states, threads, and the IPC channels seat 1.2 filed under communications. Every later chapter named on this page is a promise being kept: ch.3 CPU Scheduling cashes the exclusive machine, ch.6 Memory Management cashes endless memory, and ch.7 File Systems and I/O cashes durable named files. Walk into ch.2 the way this unit ends — with a booted machine, a shell, and four syscall numbers already in your pocket. Then the process will look less like a new topic and more like the bill for the illusions you have been enjoying.',
  },
  {
    kind: 'para',
    text: 'The rest of this seat is the proof of work. First a five-item check at one-mark depth, shuffling all four seats. Then three sets of mixed problems — L1 to identify and order, L2 to apply the censuses to concrete artefacts, and L3 to argue the design choices the way the structures and boot seats argued them. Every number that appears in a solution is pinned in the unit\'s pin table or derived from it in one step, and every solution is a step chain you should be able to re-walk. Attempt each set cold before reading its solution. The census harvest table is the only reference you should need open.',
  },
]

// ---------------------------------------------------------------------------
// seat 1.R — section C (part-os1R-c.ts, authored by the 1R seat agent)
// ----------------------------------------------------------------===========

// part-os1R-c.ts — seat 1.R 'Unit 1 Completion Review', chunk c (CS RUN 23).
// LAST THIRD: the mixed retrieval pass — the five-item check (quiz key
// [2, 3, 1, 0, 4] exactly as the pin census pins V-OS1R), then the three
// worked mixed sets that are the review's bulk: L1 identify/census (place five
// syscalls in their categories, order the six boot stages, name the three
// illusions, fix the fork/clone flashcard), L2 apply (walk write(1, "hello\n", 6)
// through the trap, split the MBR, place five duties in THE's levels, classify
// five failure reports, read the boot record), L3 synthesize (why Linux chose
// monolithic + modules, why the initramfs detour exists, why two modes suffice
// on a 4-ring CPU). Three solution figures: the category grid, the boot
// ladder, the mode-transition strip. Every number below is pinned in
// pins-os1.txt or derived from it in one step.

/* ------------------------------------------------------------------ */
/* Solution-figure builders (house palette, thin lines, halo text)     */
/* ------------------------------------------------------------------ */

/** L1 solution figure: the six syscall categories with all 13 pinned numbers filed. */
function os1RCategoryGridSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669', green = '#2563eb', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(16, 24, 'The six syscall categories — thirteen pinned numbers, filed', teal, '700', 12.5, 'start'))
  const cells = [
    {
      title: 'process control', items: ['fork = 57 · clone = 56', 'execve = 59 · exit_group = 231', 'mmap = 9 · alloc-free memory'], note: 'end · abort · load · wait · signal',
    },
    {
      title: 'file management', items: ['read = 0 · write = 1', 'open = 2 · close = 3', 'create-delete · get-set attrs'], note: 'chmod = 90 files under protection',
    },
    {
      title: 'device management', items: ['ioctl = 16', 'request-release device', 'attach-detach device'], note: 'the thinnest drawer — one pinned call',
    },
    {
      title: 'information maintenance', items: ['getpid = 39', 'get-set time or date', 'get-set system data'], note: 'the system\'s own vital signs',
    },
    {
      title: 'communications', items: ['pipe = 22', 'create-delete pipe', 'send-receive messages'], note: 'message attributes get-set',
    },
    {
      title: 'protection', items: ['chmod = 90', 'get-set permissions', 'allow-deny user access'], note: 'the security drawer',
    },
  ]
  cells.forEach((c, i) => {
    const x = 16 + (i % 3) * 250
    const y = 40 + Math.floor(i / 3) * 134
    const fill = (i + Math.floor(i / 3)) % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    p.push(`<rect x="${x}" y="${y}" width="236" height="120" rx="7" fill="${fill}" stroke="${green}" stroke-width="1.5"/>`)
    const m = x + 118
    p.push(T(m, y + 24, c.title, ink, '700', 11.5))
    c.items.forEach((it, k) => p.push(T(m, y + 48 + k * 20, it, ink, k === 0 ? '600' : 'normal', 10.5)))
    p.push(T(m, y + 106, c.note, lime, 'normal', 9.5))
  })
  p.push(T(390, 316, 'clone = 56 came first — fork = 57 is the alias on top · every program ends through exit_group = 231', tealLine, '600', 10.5))
  return `<svg viewBox="0 0 780 330" role="img" aria-label="Syscall category grid: six boxes — process control holding fork 57, clone 56, execve 59, exit_group 231 and mmap 9; file management holding read 0, write 1, open 2, close 3; device management holding ioctl 16; information maintenance holding getpid 39; communications holding pipe 22; protection holding chmod 90." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L1 solution figure: the six boot stages in relay order. */
function os1RBootLadderSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669', green = '#2563eb', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(16, 24, 'The six-stage relay — each stage is smart enough to load the next', teal, '700', 12.5, 'start'))
  const stages = [
    { name: 'firmware', d1: 'BIOS or UEFI', d2: 'first code the CPU runs' },
    { name: 'bootloader', d1: 'GRUB2', d2: 'finds + loads the kernel' },
    { name: 'kernel start', d1: 'decompress · probe', d2: 'devices wake up' },
    { name: 'initramfs', d1: 'early user space', d2: 'drivers for the real root' },
    { name: 'init · PID 1', d1: 'systemd', d2: 'dependency-graph bring-up' },
    { name: 'login', d1: 'getty / display mgr', d2: 'the user session' },
  ]
  stages.forEach((s, i) => {
    const x = 16 + i * 162
    const fill = i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    p.push(`<rect x="${x}" y="40" width="138" height="78" rx="7" fill="${fill}" stroke="${green}" stroke-width="1.8"/>`)
    p.push(`<circle cx="${x + 20}" cy="60" r="11" fill="${orange}"/>`)
    p.push(T(x + 20, 64, String(i + 1), '#ffffff', '700', 11))
    p.push(T(x + 79, 64, s.name, ink, '700', 11.5))
    p.push(T(x + 69, 81, s.d1, ink, 'normal', 9.5))
    p.push(T(x + 69, 93, s.d2, lime, 'normal', 9))
    if (i < 5) {
      const ax = x + 138
      p.push(`<line x1="${ax}" y1="79" x2="${ax + 18}" y2="79" stroke="${orange}" stroke-width="2"/>`)
      p.push(`<polygon points="${ax + 24},79 ${ax + 16},75.5 ${ax + 16},82.5" fill="${orange}"/>`)
    }
  })
  p.push(T(490, 138, 'the relay rule — firmware → bootloader → kernel → initramfs → systemd → login', tealLine, '600', 10.5))
  p.push(T(490, 153, 'two roads to the same door: BIOS + MBR (446 + 64 + 2 = 512) or UEFI + GPT (128 entries) — either way vmlinuz lands in memory', tealLine, 'normal', 10.5))
  return `<svg viewBox="0 0 980 164" role="img" aria-label="Boot ladder: the six boot stages in relay order — firmware, bootloader GRUB2, kernel startup, initramfs early user space, init as PID 1 running systemd, and login — with the relay rule and the BIOS-MBR and UEFI-GPT roads noted beneath." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L2 solution figure: the mode-transition strip for write(1, "hello\n", 6). */
function os1RModeStripSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669', green = '#2563eb', amber = '#d97706', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const badge = (x: number, y: number, n: number): string =>
    `<circle cx="${x}" cy="${y}" r="11" fill="${orange}"/>` + T(x, y + 4, String(n), '#ffffff', '700', 11)
  const p: string[] = []
  p.push(T(16, 24, 'write(1, "hello\\n", 6) through the trap', teal, '700', 12.5, 'start'))
  // user band
  p.push(`<rect x="16" y="40" width="768" height="60" rx="6" fill="#e2e8f0" stroke="${amber}" stroke-width="1.5"/>`)
  p.push(T(28, 62, 'USER MODE · mode bit = 1', ink, '700', 11.5, 'start'))
  p.push(badge(250, 62, 1))
  p.push(T(270, 66, 'hello calls write(1, "hello\\n", 6)', ink, '600', 10.5, 'start'))
  p.push(T(270, 84, 'three parameters — few enough for the register method', lime, 'normal', 9.5, 'start'))
  // trap door
  p.push(`<line x1="420" y1="100" x2="420" y2="152" stroke="${orange}" stroke-width="2.2"/>`)
  p.push(`<polygon points="420,160 416,151 424,151" fill="${orange}"/>`)
  p.push(badge(396, 130, 2))
  p.push(T(432, 126, 'the trap — number 1 in a register', orange, '600', 10.5, 'start'))
  p.push(T(432, 142, 'hardware flips the bit 1 → 0', ink, 'normal', 10.5, 'start'))
  // kernel band
  p.push(`<rect x="16" y="160" width="768" height="60" rx="6" fill="#e2e8f0" stroke="${green}" stroke-width="1.5"/>`)
  p.push(T(28, 182, 'KERNEL MODE · mode bit = 0', ink, '700', 11.5, 'start'))
  p.push(badge(250, 178, 3))
  p.push(T(270, 182, 'dispatch — the table\'s entry 1 runs sys_write', ink, '600', 10.5, 'start'))
  p.push(badge(250, 202, 4))
  p.push(T(270, 206, 'the work — 6 bytes reach fd 1\'s device · 6 returns', ink, 'normal', 10.5, 'start'))
  // return
  p.push(`<line x1="700" y1="160" x2="700" y2="108" stroke="${tealLine}" stroke-width="2.2"/>`)
  p.push(`<polygon points="700,100 696,109 704,109" fill="${tealLine}"/>`)
  p.push(badge(676, 130, 5))
  p.push(T(712, 126, 'bit 0 → 1', tealLine, '600', 10.5, 'start'))
  p.push(T(712, 142, 'back to hello', tealLine, 'normal', 10.5, 'start'))
  p.push(T(16, 246, 'the census view: 2 modes · 3 trap kinds (syscall, exception, interrupt) · after the write, hello ends through exit_group = 231', tealLine, '600', 10.5, 'start'))
  return `<svg viewBox="0 0 800 258" role="img" aria-label="Mode-transition strip: the user-mode band with mode bit 1 where hello calls write with three register parameters, the orange trap arrow flipping the bit to 0, the kernel-mode band dispatching entry 1 to sys_write and writing 6 bytes to file descriptor 1's device, and the teal return arrow restoring bit 1." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Rc: Block[] = [
  {
    kind: 'para',
    text: 'How do you prove you own a unit? By mixed retrieval. The five checks below shuffle the four seats at one-mark depth; the three sets after them climb the house ladder — L1 to identify and order, L2 to apply the censuses to concrete artefacts, L3 to argue design choices the way the structures and boot seats argued them. Every number that appears in a solution is pinned in the unit\'s pin table or derived from it in one step, and every solution is written as a step chain you should be able to re-walk without notes. Do each set cold before reading its solution. The census harvest table is the only reference you should need open.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A one-mark census item asks for the unit\'s total count of operating-system services. What is the number? And how does it split?',
        options: [
          '6 — the user-facing services only, from user interface down to error detection',
          '3 — the system-facing services only: resource allocation, logging, protection',
          '9 — six user-facing services plus three system-facing services',
          '13 — the count of pinned x86-64 syscall numbers',
          '11 — the count of systemd unit types',
        ],
        answer: 2,
        explain: 'The services census is 9: the six user-facing services (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) plus the three system-facing ones (resource allocation, logging, protection and security). Option 0 quotes only the user half, and option 1 only the system half — each is a real list, which is exactly what makes them tempting. Option 3 confuses services with the thirteen pinned syscall numbers (read = 0 through exit_group = 231). Option 4 confuses them with systemd\'s eleven unit types. Both are genuine unit censuses, but neither counts services.',
      },
      {
        q: 'A BIOS machine reads sector 0 of its boot disk — 512 bytes. How do those bytes split?',
        options: [
          '446 bytes of partition table, 64 bytes of bootstrap code, then the 2-byte signature',
          '512 bytes of bootloader code, with the partition table living in the second sector',
          '440 bytes of code, 62 bytes of table, 10 bytes of flags',
          '446 bytes of bootstrap code, 64 bytes of partition table (four entries of 16 bytes), then the 2-byte 0x55AA signature',
          '446 + 64 + 4 = 514 bytes, with a two-byte gap before the first partition',
        ],
        answer: 3,
        explain: 'The pinned arithmetic is 446 + 64 + 2 = 512: bootstrap code first, then four 16-byte partition entries (4 × 16 = 64 bytes), then the 0x55AA signature. Option 0 swaps the first two fields — the code leads and the table follows. Option 2 invents a split the unit never pinned. Option 1 evicts the partition table from sector 0, where it actually lives. Option 4\'s total is 514, not 512. A sector is exactly 512 bytes — that is the whole reason a BIOS bootloader must be tiny and multistage.',
      },
      {
        q: 'A Linux syscall needs seven parameters. How are they passed to the kernel?',
        options: [
          'All seven travel in registers — registers are always the method',
          'By the block method: the parameters are placed in a block or table in memory, and the block\'s address travels in a register',
          'By pushing all seven onto the stack — the only method with no parameter limit',
          'By splitting the call into seven separate one-parameter syscalls',
          'Through the POSIX API, which passes parameters directly to the hardware',
        ],
        answer: 1,
        explain: 'Linux uses registers while the parameter count is five or fewer; past that boundary the block method takes over — parameters in a memory block or table, its address in a register — which is exactly the seven-parameter case. Option 0 ignores the five-register boundary. Options 2 and 4 each name a real idea but misapply it: the stack is one of the three parameter methods and, like the block, does not limit count or length, but it is not what Linux switches to at the boundary. And POSIX is an API standard (the IEEE 1003.1 family) naming what callers need, not a parameter-transport mechanism. Option 3 misunderstands interfaces — one request, one trap.',
      },
      {
        q: 'In Dijkstra\'s THE system (1968), what lives at level 0, the bottom of the six-level stack?',
        options: [
          'Processor allocation — the multiprogramming nucleus that switches the CPU between processes',
          'Memory management, with the drum as backing store',
          'Operator-console communication',
          'I/O device management and buffering, above which sit abstract devices',
          'The user programs',
        ],
        answer: 0,
        explain: 'THE\'s levels run 0 to 5, with processor allocation — the multiprogramming nucleus that hands the CPU from one process to the next — at the very bottom. Why so low? Every level above it needs a CPU to run on. Level 1 is memory management with the drum as backing store (option 1), level 2 is operator-console communication (option 2), level 3 is device management and buffering (option 3), and level 4 is the user programs (option 4); level 5 is the human operator. Note the layer law this embodies: a layer uses only lower layers\' services — which is exactly why allocation must sit at 0.',
      },
      {
        q: 'A disk controller finishes moving a block into memory and raises an interrupt. What happens to the mode bit?',
        options: [
          'Nothing — interrupts are serviced in user mode, so the bit stays at 1',
          'It flips from 0 to 1 so the handler can run, then back to 0',
          'The mode bit exists only for system calls, so it is untouched',
          'It flips to 0 only if the interrupted program had called read first',
          'The hardware flips it from 1 to 0 on the interrupt, the handler runs in kernel mode, and the saved state restores user mode — bit 1 — when the handler finishes',
        ],
        answer: 4,
        explain: 'Whenever a trap or interrupt occurs, the hardware switches to kernel mode — the bit goes to 0 — and the saved return state puts the CPU back in user mode (bit 1) after servicing. Option 0 has the direction of privilege exactly backwards: handlers need kernel mode to touch devices. Option 1 inverts the flip. Option 2 forgets the trap census — interrupts are one of the three ways through the boundary, alongside the requested system call and the exception. Option 3 invents a condition: the flip happens because a device signalled, no matter what the interrupted program was doing.',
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
            q: 'File these five x86-64 syscalls into their categories. Name each category from the six-drawer census: getpid (39), pipe (22), ioctl (16), chmod (90), exit_group (231).',
            solution: [
              'Take each call and ask what it manages, not what it is called. The category census runs process control, file management, device management, information maintenance, communications, protection.',
              'So, getpid (39) reports a process\'s own identifier — data about the system\'s state — so it files under information maintenance, the drawer of get-set time-or-date and get-set system data.',
              'pipe (22) builds the channel two processes talk through — communications, alongside message passing and the create-delete pipe calls.',
              'Now, ioctl (16) is the general device-control request — device management, the request-release-device drawer.',
              'chmod (90) changes a file\'s permission bits — protection, whose OSC examples are get-set permissions and allow-deny user access.',
              'And exit_group (231) ends the calling process and its thread group — process control, the drawer holding end, abort, load, execute, wait and signal.',
              'Check the count: five calls filed into five different drawers, leaving file management to keep its quartet read 0, write 1, open 2, close 3 to itself.',
            ],
            answer: 'getpid 39 → information maintenance · pipe 22 → communications · ioctl 16 → device management · chmod 90 → protection · exit_group 231 → process control.',
            figures: [
              {
                caption: 'The category grid — all thirteen pinned numbers filed into the six drawers. The five placed here land one to a drawer, and the file quartet keeps file management to itself.',
                svg: os1RCategoryGridSvg(),
              },
            ],
          },
          {
            q: 'A scrambled revision card reads: login, firmware, kernel startup, initramfs, systemd as PID 1, bootloader. Put the six boot stages back in relay order. Then give each stage\'s one-line job.',
            solution: [
              'Take the relay rule as the sorting key: each stage exists because it is just smart enough to load the next. So the least capable stage must come first.',
              'So, firmware (BIOS or UEFI) is stage 1 — the first code the CPU runs, which can only find and hand off to boot code.',
              'The bootloader (GRUB2) is stage 2 — it can read filesystems well enough to find vmlinuz and the initramfs, which firmware cannot.',
              'Now, kernel startup is stage 3 — decompress, initialize, probe devices — because only a running kernel can mount anything.',
              'The initramfs is stage 4 — the early user space carrying the drivers the real root needs, pivoting to that root once they load.',
              'systemd as PID 1 is stage 5 — the dependency-graph bring-up that activates units. And login is stage 6 — the user session, getty or a display manager.',
              'Check against the two roads: BIOS + MBR (446 + 64 + 2 = 512) or UEFI + GPT (128 entries). Both roads deliver stages 2 onward identically — that is why the order is road-independent.',
            ],
            answer: 'firmware → bootloader (GRUB2) → kernel startup → initramfs → init, PID 1 (systemd) → login.',
            figures: [
              {
                caption: 'The boot ladder — the six stages in relay order, each box carrying its one-line job, with the MBR and GPT roads noted beneath.',
                svg: os1RBootLadderSvg(),
              },
            ],
          },
          {
            q: 'Name the manager\'s three illusions. For each one, name the later chapter that cashes the promise.',
            solution: [
              'Take the illusions as promises the manager makes to every program it runs.',
              'So, the exclusive machine: each program is told it owns a whole CPU — cashed in ch.2 Processes and Threads, where the process is the fake private machine, and ch.3 CPU Scheduling, which keeps the lie running by sharing fairly.',
              'Endless memory: each process believes it owns a private, huge address space — cashed in ch.6 Memory Management.',
              'Durable named files: bytes are promised to survive power-offs, with names, sharing and protection — cashed in ch.7 File Systems and I/O.',
              'Check the direction of the cashing: the illusion is sold in seat 1.1, but the machinery that honours it is the back half of this book. That is why the concept map draws amber arrows from each badge down to its chapter.',
            ],
            answer: 'the exclusive machine → ch.2 + ch.3 · endless memory → ch.6 · durable named files → ch.7.',
          },
          {
            q: 'A friend\'s flashcard says fork = 56 and clone = 57 on x86-64. Correct the card. Then tell the story the numbers encode.',
            solution: [
              'Take the pinned table first: clone = 56 and fork = 57 — the card has the pair swapped.',
              'So, the story: clone (56) entered the x86-64 table first, as the richer call that says exactly which parts of a process to copy or share.',
              'Now, fork (57) arrived as an alias layered on top of clone — a plain fork is a clone with copy-everything, share-nothing defaults. So the kernel keeps one implementation under two numbers.',
              'Check the neighbourhood in the pinned table: getpid 39 and execve 59 sandwich the pair, and every program\'s story ends through exit_group 231 — thirteen numbers in total, of which these are two.',
            ],
            answer: 'clone = 56 came first; fork = 57 is the alias built on it — the flashcard swapped the two.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk write(1, "hello\\n", 6) through the trap, and name every hop. This is the strace census from seat 1.2: a two-syscall hello.',
            solution: [
              'Take the program hello running in user mode — the mode bit reads 1 — with its six-byte string "hello\\n" sitting in its buffer.',
              'So, main calls write through the C library. The wrapper places syscall number 1 in a register, then the parameters — fd 1, the buffer address, the count 6 — in more registers. Three parameters sit well under the five-register boundary, so neither the block method nor the stack is needed.',
              'Now, the wrapper executes the trap instruction: the hardware saves the program\'s state, flips the mode bit from 1 to 0, and vectors into the kernel.',
              'The kernel dispatches through the syscall table — entry 1 is write. The routine asks which file descriptor 1 is attached to, then hands the six bytes to that device\'s driver.',
              'Check the return path: the driver reports 6 bytes written, and write returns 6 — the string\'s length. The kernel restores the saved state, and the mode bit returns to 1 with control back in hello.',
              'Hence the census: the trip was user → trap → kernel (dispatch, work) → return. And the program\'s next and last call is exit_group(0) — syscall 231 — the door every program exits through.',
            ],
            answer: 'The hops: the call in user mode (bit 1) → the trap (bit flips 1 → 0) → table dispatch to write → the driver writes 6 bytes → return 6 with the bit back to 1 → and hello finally ends through exit_group = 231.',
            figures: [
              {
                caption: 'The mode-transition strip — write\'s five hops across the trust boundary. The mode bit\'s value shows on each side, and the register method carries the three parameters.',
                svg: os1RModeStripSvg(),
              },
            ],
          },
          {
            q: 'Split the master boot record: 512 bytes must account for the bootstrap code, the partition table and the signature. Give the arithmetic. Give the entry count it implies. And give the GPT contrast.',
            solution: [
              'Take the sector size as fixed: the MBR is exactly one 512-byte sector — sector 0 — and everything boot-related must fit inside it.',
              'So, the split: 446 bytes of bootstrap code (where GRUB2\'s boot.img begins), 64 bytes of partition table, and a 2-byte signature, 0x55AA, that marks the record as a real boot record.',
              'Now, the 64 table bytes hold 4 entries of 16 bytes each — the famous MBR limit of 4 primary partitions.',
              'Check the arithmetic: 446 + 64 + 2 = 512. And the signature is what the firmware reads to trust the sector.',
              'Hence the GPT contrast: UEFI\'s GUID Partition Table keeps a protective MBR at LBA 0 but stores its real entries in LBA 2-33 — 128 entries of 128 bytes. That is how the modern road dropped the 4-partition ceiling.',
            ],
            answer: '446 + 64 + 2 = 512 bytes; the 64 table bytes = 4 × 16-byte entries (4 primary partitions); GPT answers with 128 entries of 128 bytes in LBA 2-33 behind a protective MBR.',
          },
          {
            q: 'Place each duty in its THE level (0-5): (a) switch the CPU away from a finished quantum; (b) allocate memory and log its backing store on the drum; (c) echo a line to the operator\'s console; (d) buffer a disk device behind an abstract device interface; (e) run a payroll program; (f) the human who mounts tapes.',
            solution: [
              'Take the layer law as the sorting key: a level uses only lower levels. So ask what each duty needs beneath it.',
              'So, (a) switching the CPU is the multiprogramming nucleus itself — level 0, processor allocation — since everything else presumes a CPU that can be handed over.',
              '(b) Allocating memory with its drum backing store sits at level 1, above the nucleus that runs it.',
              'Now, (c) the operator console is level 2 — communication with the human appears only once memory exists to buffer it.',
              '(d) Device management and buffering is level 3, the level that turns real devices into abstract ones; (e) the payroll program is level 4, the user programs; and (f) the tape-mounting human is level 5, the operator.',
              'Check the ordering logic: 0 processor allocation, 1 memory, 2 console, 3 devices, 4 user programs, 5 operator — six levels, each trusting only the ones below it.',
            ],
            answer: '(a) 0 · (b) 1 · (c) 2 · (d) 3 · (e) 4 · (f) 5.',
          },
          {
            q: 'Classify each report by the services census — user-facing or system-facing, and which service: (a) "parity error reading block 4411"; (b) "permission denied — file owned by another user"; (c) "the scheduler picked process 17 next"; (d) "user aparna burned 3 hours of CPU this month"; (e) "the program asked the OS to read scores.dat".',
            solution: [
              'Take the census as the sorter: six user-facing services (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) and three system-facing ones (resource allocation, logging, protection and security).',
              'So, (a) the parity error is error detection — a user-facing service, the one that watches CPU, memory, devices and programs for faults.',
              '(b) "Permission denied" is protection and security — a system-facing service: controlled access to stored information.',
              'Now, (c) the scheduler\'s pick is resource allocation, system-facing — CPU time is the resource being assigned. And (d) the CPU-hours tally is logging (accounting), the record-keeping service.',
              '(e) Reading a named file is file-system manipulation, user-facing — the service of reading, writing and managing files and directories by name.',
              'Check the split across the five reports: two user-facing (a, e) and three system-facing (b, c, d) — the 6 + 3 census in miniature.',
            ],
            answer: '(a) error detection, user-facing · (b) protection and security, system-facing · (c) resource allocation, system-facing · (d) logging (accounting), system-facing · (e) file-system manipulation, user-facing.',
          },
          {
            q: 'A machine boots to a black screen. Name the three boot-record sources from the unit\'s census. Then say what each one shows you.',
            solution: [
              'Take the census first: the boot record lives in dmesg (the kernel ring buffer), journalctl -b (systemd\'s log of the current boot) and /var/log/ (the classic log files).',
              'So, journalctl -b replays the current boot\'s messages — kernel and units together. That makes it the first stop on a systemd machine: it stitches the whole bring-up into one ordered stream.',
              'Now, dmesg prints the live kernel ring buffer — what the kernel itself said while inspecting the CPU, memory, buses and devices. It is the right tool when the question is "did my hardware even register?".',
              '/var/log/ holds the classic per-service logs, the older convention that predates the journal, still useful for user-space pieces that never reach either stream.',
              'Check the reading order this unit recommends: journalctl -b first on systemd systems, dmesg for the kernel\'s own ring, /var/log/ for the classics. And remember that the kernel command line (root=UUID=… ro quiet splash) is itself visible at /proc/cmdline if you suspect the boot arguments.',
            ],
            answer: 'journalctl -b — systemd\'s boot log for the current boot; dmesg — the live kernel ring buffer; /var/log/ — the classic logs; read them in that order on a systemd machine.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design essay (seat 1.3). Linux runs monolithic with loadable kernel modules rather than a pure microkernel, at roughly forty million lines. Argue the trade in both directions. Then name the mechanism that keeps the monolith maintainable.',
            solution: [
              'Take the two honest costs from the structures census. The monolith runs everything in one kernel-mode address space — fast calls, no message tax — but one buggy driver can take the whole machine down. The microkernel keeps only IPC, scheduling and basic memory inside and runs the rest as user-space servers — a crashed server cannot sink the kernel — but every exchange costs message passing: copies plus two context switches.',
              'So, the performance argument: a syscall on a monolith is one boundary crossing. The same request served from user space crosses the boundary repeatedly (client to kernel to server to kernel to client) — which is why Windows NT moved performance-critical services back into the kernel over its history, and why macOS XNU keeps BSD services beside the Mach microkernel.',
              'Now, the Linux position: it chose the monolith\'s single address space for speed — the count crossed early 2025 at roughly 40,000,000 lines (39,819,522 at end-2024) — and paid down the maintenance debt with loadable kernel modules: object code linked at run time, so device drivers and file systems can be added with no rebuild and no reboot.',
              'The management mechanism is the module tooling: insmod loads a module, lsmod lists what is loaded, and modprobe resolves a module\'s dependencies before loading it. That discipline is what keeps one address space of that size governable.',
              'Hence the honest close: Linux is not a pure anything — it is the census\'s hybrid answer in spirit, monolithic speed with modular extensibility. And the exam-safe sentence is "monolithic, with modules".',
            ],
            answer: 'Monolithic for single-address-space speed; modules (insmod, lsmod, modprobe) for run-time extensibility without rebuild or reboot; the microkernel\'s reliability win was traded away because message passing taxes every service call.',
          },
          {
            q: 'Design essay (seat 1.4). Why does the boot need the initramfs detour at all — why can the kernel not simply mount its real root immediately? Explain the circularity. Then explain how the archive breaks it.',
            solution: [
              'Take the circularity head-on: mounting the real root may require a driver. On many machines that driver ships as a loadable kernel module. A module is a file. Reading a file requires a filesystem. Mounting that filesystem requires the driver. The loop is pinned shut.',
              'So, the precondition: distributions cannot bake every storage driver into one kernel — there are too many controllers — so many drivers ship as modules. And that shipping decision is what opens the loop.',
              'Now, the break: GRUB2\'s initrd command loads the initramfs — a compressed cpio archive of drivers plus a tiny early user space — into memory beside vmlinuz. The kernel mounts this archive as its first root with no storage driver at all, because the "disk" is already in memory.',
              'Inside, the embedded init loads exactly the modules the real root needs — finding it by the root=UUID=… argument from the kernel command line. It mounts the real root read-only first (the ro argument), and pivots: pivot_root swaps the temporary root for the permanent one.',
              'Check the escape hatch: a kernel that genuinely has every driver it needs built in can boot with no initramfs at all, shortening the boot. The detour is a contingency, not a law.',
              'Hence the one-sentence answer an examiner wants: the initramfs exists because root-disk drivers are files, and files need the very root they are needed to mount.',
            ],
            answer: 'The circularity: root-disk drivers are loadable modules (files), and files need a mounted filesystem. The initramfs breaks it as a first, memory-resident root carrying the drivers, then pivots (pivot_root) to the real root.',
          },
          {
            q: 'Synthesis essay (seats 1.2 + 1.3). The x86 CPU offers four protection rings, yet mainstream systems use only ring 0 and ring 3, matching the two-mode story. Why do two levels suffice? What would intermediate rings buy — and what would they cost?',
            solution: [
              'Take the hardware census first: x86 provides 4 protection rings, 0 through 3, and mainstream systems map kernel mode to ring 0 and user mode to ring 3. The middle rings 1 and 2 exist (MULTICS generalized layers into concentric rings, which is where the idea comes from) but are rarely used.',
              'So, why two suffice: the trust boundary the unit drew is binary — a program either acts for the kernel, with privileged instructions legal (I/O control, timer and interrupt management, halt and restart), or acts for the user, with everything privileged refused and trapped. And the mode bit expresses exactly that one bit of trust.',
              'Now, what intermediate rings could buy: a home for drivers or subsystem services more privileged than applications but less than the kernel — fault isolation without full user-space exile. It is the microkernel\'s middle ground.',
              'And the cost: every extra boundary is a crossing — the layered approach\'s honest tax, where each crossing adds overhead and a single syscall may walk several layers. Plus a portability problem: a two-mode kernel maps onto any hardware with a mode bit, while a middle-ring design binds itself to ring-bearing machines.',
              'Check the industry evidence: Windows NT began closer to a layered microkernel organization and moved layers into the kernel for speed, and macOS XNU sits Mach beside BSD for the same reason. When the middle ground was tried, performance pushed it out — and rings 1 and 2 stayed empty.',
              'Hence the design lesson the unit keeps teaching: boundaries buy reliability and cost crossings, and mainstream practice buys speed back by keeping the boundary count at one.',
            ],
            answer: 'Two levels suffice because the trust decision is binary (privileged or not) and the mode bit is portable hardware; intermediate rings would isolate drivers but add per-crossing overhead and hardware coupling — which is why rings 1 and 2 stay empty in mainstream systems.',
          },
        ],
      },
    ],
  },
]

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 1.R — Unit 1 Completion Review (seat 1.R, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson1R: Lesson = {
  id: 'os-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['the manager recap', 'the three illusions', 'the nine services', 'dual mode and the trap', 'the six syscall categories', 'the five structures', 'the six boot stages', 'the exam map'],
  objectives: ['compress the whole unit into its load-bearing sentences', 'answer mixed questions across all four seats', "read the unit's concept map fluently", 'know exactly which exam lines this unit serves'],
  prerequisites: ['os-the-manager-layer-and-its-illusions', 'os-system-calls-kernel-versus-user', 'os-the-structures-census', 'os-a-linux-boots-the-live-tour'],
  sources: ['cs-os-osc10e-ch1-2', 'cs-os-hlw3e-ch1-5-6', 'cs-os-web-syscalls', 'cs-os-web-the-systemd'],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}
