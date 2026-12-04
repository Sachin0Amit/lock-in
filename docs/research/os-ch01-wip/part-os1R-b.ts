import type { Block } from '../../../src/data/library/types'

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
  const ink = '#166534', lime = '#65a30d', teal = '#0f766e', tealLine = '#0d9488',
    green = '#16a34a', amber = '#d97706', orange = '#ea580c'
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
  p.push(box(50, 40, 280, 60, '#ffedd5', amber, 1.5, 6))
  p.push(T(190, 62, 'computer-fundamentals ch.5', teal, '600', 11))
  p.push(T(190, 78, 'system software = operating system +', ink, 'normal', 10.5))
  p.push(T(190, 91, 'utilities + device drivers', ink, 'normal', 10.5))
  p.push(box(640, 40, 310, 60, '#ffedd5', amber, 1.5, 6))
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
    p.push(box(s.x, 150, 210, 80, '#fef3c7', green, 2, 8))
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
    p.push(box(30, pl.y, 210, 36, '#ffedd5', amber, 1.5, 17))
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
    p.push(box(c.x, 540, c.w, 80, '#fef3c7', tealLine, 2, 8))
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
    text: 'Sentences compress each seat; a map compresses the wiring between them. The figure below is the whole unit in one drawing, and it is built to be read in three passes. Read the middle row left to right and you get the unit\'s argument: the manager sells its illusions, the trust boundary is *how* the manager stays in charge, the structures census is the five ways to *build* the manager, and the boot tour is a real manager — Linux — *waking up*, stage by stage. Read the top row and you get the unit\'s inheritance: the computer-fundamentals shelf supplied the naming (system software = operating system + utilities + device drivers), and the shelf\'s machine seats supply the ground — COA owns the processor, memory and buses the manager allocates, and DLD built the gates those circuits ride. Read the bottom row and you get the unit\'s promises: each illusion badge is pinned to the later chapter that cashes it, and the teal loop carries the booted machine straight into ch.2, where the manager receives its first real workload.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map. The four seats chain left to right — manager, trust boundary, structures, boot tour — with supplies from computer-fundamentals ch.5 and the COA/DLD seats above; the three illusion badges fan down to the chapters that cash them (ch.7, ch.6, ch.2 + ch.3), and the boot tour loops forward to ch.2, the manager\'s first workload.',
    svg: os1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the chain once more, slowly, because the arrows are doing logical work. The arrow from seat 1.1 to seat 1.2 says that selling illusions *requires* an enforcement mechanism: you cannot promise a hundred programs one exclusive machine unless something with hardware authority decides who runs next, and that authority is the mode bit and the trap. The arrow from seat 1.2 to seat 1.3 says that everything crossing the boundary has to live somewhere, and the somewhere is a design decision with five canonical answers. The arrow from seat 1.3 to seat 1.4 says that talking about designs is one thing and shipping one is another — so the unit ends by watching a real, shipped kernel (a monolithic-plus-modules Linux) come alive. And the fan of amber arrows underneath carries the unit\'s economics: every illusion is a debt, issued in seat 1.1 and redeemed by a later chapter — the exclusive machine by ch.2 Processes and Threads together with ch.3 CPU Scheduling, endless memory by ch.6 Memory Management, durable named files by ch.7 File Systems and I/O.',
  },
  {
    kind: 'para',
    text: 'The map also shows what this review owes the rest of the book. The teal loop is the hinge: the boot tour ends at a login prompt, the first thing a logged-in user does is run a program, and running programs is precisely ch.2\'s subject — fork, exec, process states, threads, IPC. Notice that you already own ch.2\'s opening numbers: fork is syscall 57 on x86-64 (the alias layered on clone, 56), execve is 59, and exit_group is 231. When the next unit takes the process apart, it will not be introducing strangers; it will be giving names to numbers you have already pinned.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Redraw the map cold',
    text: 'The map is a revision instrument, not decoration. Take a blank sheet: draw four boxes and connect them with three arrows; hang the three illusion badges under the first box and fan them to their cashing chapters; write each box\'s census counts (3 and 9; 2 and 6; 5 and 6; 6 and 11 and 512) from memory; close the loop to ch.2. If you can reproduce this figure in ninety seconds, you hold the unit\'s skeleton, and the harvest table puts the flesh on it. This is exactly the connected mental model the UGC NET unit-5 line on structure, operations and services, system calls and system boot is asking you to carry into the hall.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One command from cold power to completion',
    steps: [
      'Take a machine that is fully off, and press power: the firmware — BIOS or UEFI — is the first code the CPU runs, stage 1 of the six-stage relay.',
      'So, the firmware hands off to the bootloader, stage 2: on the BIOS road it loads the 512-byte master boot record, where GRUB2\'s boot.img begins within the 446 code bytes; on the UEFI road it launches a signed .efi program from the FAT32 EFI System Partition instead.',
      'Now, GRUB2 loads its core image, reads its configuration, shows its menu (normal.mod), and runs the linux command to load vmlinuz plus the initrd command to load the initramfs — kernel and first root land in memory together.',
      'Kernel startup, stage 3: decompress, initialize, probe devices — CPU, memory, buses, then devices — because only a running kernel can mount anything at all.',
      'The initramfs detour, stage 4: the kernel mounts that compressed cpio archive as its first root, since the drivers for the real root are files and files need a filesystem; the embedded init loads those modules, then pivots (pivot_root) to the real root named by root=UUID=… on the command line.',
      'Now, user space starts, stage 5: the kernel runs PID 1 — systemd on mainstream distros — which walks its dependency graph from default.target, activating units (eleven types; the four boot-significant ones: service, target, socket, mount) and placing every started process in a control group so no service can lose its children.',
      'Stage 6: systemd starts a login — getty or a display manager — you authenticate, and a shell greets you: an ordinary user program, bash perhaps, not a kernel cousin.',
      'Now type rm file.txt. The shell does not know rm: UNIX implements most commands as separate system programs, so the shell searches the path for a file named rm, then forks (syscall 57 on x86-64, the alias layered on clone, 56) and execs it (execve, 59).',
      'So, the rm process runs in user mode — mode bit 1 — and asks the kernel to unlink file.txt: a file-management request through the trap, where the hardware flips the bit to 0, the kernel\'s file-system code walks the file tables and removes the name, and control returns with the bit back at 1.',
      'Hence the close: rm ends through exit_group (syscall 231, returning 0), the shell\'s wait collects it, and the prompt returns — cold power to returned prompt, the whole unit in one arc.',
    ],
    answer: 'From cold power to a returned prompt, one command touches all four seats: the six-stage relay (seat 1.4) wakes the machine, the manager\'s services (seat 1.1) name the file system that answers, the trust boundary (seat 1.2) is crossed at fork 57, execve 59, the unlink and exit_group 231 — and the machine doing it all is a monolithic-plus-modules Linux kernel (seat 1.3).',
  },
  { kind: 'heading', text: 'The exam map' },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this unit lands on the syllabi',
    text: 'The UGC NET computer-science syllabus (code 87, unit 5) lists "Basics of operating systems: structure, operations and services, system calls, system boot". Read the four sub-lines again and notice that each one is a seat of this unit: structure is seat 1.3, operations and services are seat 1.1, system calls are seat 1.2, and system boot is seat 1.4 — the chapter covers the line completely, and this review is its revision pass. The GATE CSE operating-systems area (S8 in the exam\'s own ordering) leans on the same ground for its basics and its structure-comparison questions. The shelf\'s exam-topic ledger routes every operating-systems line in both syllabi to this book, so treat the table below as your checklist: if a row\'s "what to recite" column is cold, the seat above it is your next stop.',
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
    text: 'One door remains open, and it is the next chapter. The book ahead holds 10 chapters and 35 planned lessons, and ch.2 Processes and Threads is the first of them: it takes the manager\'s first workload apart — fork, exec, the process states, threads, and the IPC channels seat 1.2 filed under communications. Every later chapter named on this page is a promise being kept: ch.3 CPU Scheduling cashes the exclusive machine, ch.6 Memory Management cashes endless memory, and ch.7 File Systems and I/O cashes durable named files. Walk into ch.2 the way this unit ends — with a booted machine, a shell, and four syscall numbers already in your pocket — and the process will look less like a new topic and more like the bill for the illusions you have been enjoying.',
  },
  {
    kind: 'para',
    text: 'The rest of this seat is the proof of work. First a five-item check at one-mark depth, shuffling all four seats; then three sets of mixed problems — L1 to identify and order, L2 to apply the censuses to concrete artefacts, and L3 to argue the design choices the way the structures and boot seats argued them. Every number that appears in a solution is pinned in the unit\'s pin table or derived from it in one step, and every solution is a step chain you should be able to re-walk. Attempt each set cold before reading its solution; the census harvest table is the only reference you should need open.',
  },
]
