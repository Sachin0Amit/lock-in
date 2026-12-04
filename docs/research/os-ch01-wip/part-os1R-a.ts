import type { Block } from '../../../src/data/library/types'

// part-os1R-a.ts — seat 1.R 'Unit 1 Completion Review', chunk a (CS RUN 23).
// FIRST THIRD: the compression discipline — the whole unit in four load-bearing
// sentences (one per seat), Illustration 1 (the mixed census quiz-walk that
// files seven scattered facts into their seats), then the census harvest: the
// terms block, the full revision table (every count the unit pinned, side by
// side) and the census-bar dashboard figure. Body figure 1 of 2 lives here
// (the census bar); the concept map, Illustration 2, the exam map, the quiz
// (key [2, 3, 1, 0, 4] per the pin census) and the three mixed exercise sets
// live in chunks b and c. Every number below is pinned in pins-os1.txt or
// derived from it in one step.

/* ------------------------------------------------------------------ */
/* Body figure builder: the census bar (the unit's one-glance dashboard) */
/* ------------------------------------------------------------------ */

function os1RCensusBarSvg(): string {
  const ink = '#166534', lime = '#65a30d', teal = '#0f766e', tealLine = '#0d9488',
    green = '#16a34a', orange = '#ea580c'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 11, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'The unit in numbers — every census, one glance', teal, '700', 13, 'start'))
  p.push(T(746, 24, 'one segment = one member', lime, '600', 10.5, 'end'))
  const rows = [
    { label: '1.1 · the three illusions', n: 3 },
    { label: '1.1 · the nine services (6 + 3)', n: 9 },
    { label: '1.2 · syscall categories', n: 6 },
    { label: '1.3 · THE\'s levels (0-5)', n: 6 },
    { label: '1.3 · kernel structures', n: 5 },
    { label: '1.4 · systemd unit types', n: 11 },
    { label: '1.4 · boot stages', n: 6 },
  ]
  rows.forEach((r, i) => {
    const y = 42 + i * 38
    p.push(T(200, y + 17, r.label, ink, '600', 11, 'end'))
    const fill = i % 2 === 0 ? '#fef3c7' : '#ffedd5'
    for (let k = 0; k < r.n; k++) {
      const x = 212 + k * 39
      p.push(`<rect x="${x}" y="${y}" width="36" height="26" rx="4" fill="${fill}" stroke="${green}" stroke-width="1"/>`)
    }
    const endX = 212 + r.n * 39 - 3
    p.push(`<circle cx="${endX + 24}" cy="${y + 13}" r="13" fill="${orange}"/>`)
    p.push(T(endX + 24, y + 17.5, String(r.n), '#ffffff', '700', 13))
  })
  p.push(T(14, 330, 'also pinned: 2 modes · 3 traps · 3 parameter methods · 13 syscall numbers', tealLine, '600', 10.5, 'start'))
  p.push(T(14, 347, '4 sandwich layers · 5 HLW levels · 512 = 446 + 64 + 2', tealLine, '600', 10.5, 'start'))
  return `<svg viewBox="0 0 760 362" role="img" aria-label="Census bar dashboard: seven horizontal bands, one segment per member, counts in orange badges — three illusions, nine services, six syscall categories, six THE levels, five kernel structures, eleven systemd unit types, six boot stages." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Ra: Block[] = [
  { kind: 'heading', text: 'The unit in four sentences' },
  {
    kind: 'para',
    text: 'Four seats ago, this book opened with a question that looked disarmingly simple: what is an operating system? Seat 1.1 answered it with a manager — the layer that stands between you and the hardware, selling you three convenient illusions while it juggles the real machine. Seat 1.2 found the door every program must use to reach that manager: the trust boundary of dual mode, crossed only through the trap, and it priced the crossing in six syscall categories and thirteen pinned numbers. Seat 1.3 asked how the thing behind the door is built and counted five honest answers, from the monolith to the hybrid. Seat 1.4 then rode a real Linux machine from cold power to a login prompt through a six-stage relay and watched systemd walk a dependency graph of eleven unit types. This review seat compresses all of that into four sentences, one table, one map, and a set of mixed problems that deliberately shuffle the four seats together.',
  },
  {
    kind: 'para',
    text: 'A completion review in this house is a compression test, not a highlight reel. The rule we have used since the mathematics shelf: if you cannot restate a lesson in one load-bearing sentence — one sentence whose removal would collapse the lesson — you do not own it yet. Compression is also exactly what the examination lines reward. A GATE-style operating-systems item or a UGC NET unit-5 question on the basics of operating systems is rarely a whole-essay prompt; it is a one-sentence fact, a count, an ordering, or a comparison delivered fast. So we begin by shrinking Unit 1 to its four sentences, one per seat, and everything after that is the proof that the sentences are true.',
  },
  {
    kind: 'para',
    text: '**Seat 1.1 — the manager.** The operating system is the manager of the machine: it sells three illusions (the exclusive machine, endless memory, durable named files) through nine services — six aimed at the user (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) and three aimed at the system itself (resource allocation, logging, protection and security). That is the sentence. Around it sit the two stack pictures the seat drew: the four-layer sandwich (hardware, the operating system kernel, system programs, application programs) and How Linux Works\' five levels of abstraction (hardware, kernel, system calls, the shell and system programs, user applications). Beneath the manager the seat also met the hardware being managed — device controllers with DMA, which move a whole block per interrupt instead of one interrupt per byte, the storage ladder whose every rung is $2^{10}$ times the one below it, and the multiprocessing honesty that N CPUs deliver less than N times the throughput. The computer-fundamentals shelf already named the middle of that sandwich system software — operating system plus utilities plus device drivers — and this book\'s job is to take the manager apart, not to re-introduce it.',
  },
  {
    kind: 'para',
    text: '**Seat 1.2 — the trust boundary.** The boundary between user and kernel is hardware, not etiquette: a mode bit reads 0 in kernel mode and 1 in user mode, privileged instructions (I/O control, timer and interrupt management, halt and restart) run only at 0, and the only doors through the boundary are traps — exactly three kinds: the system call a program asks for, the exception it stumbles into, and the interrupt a device raises. Every request a program makes crosses as one of six syscall categories (process control, file management, device management, information maintenance, communications, protection), carrying at most five parameters in registers before the block method takes over. The seat pinned thirteen real x86-64 numbers, from the file quartet read = 0, write = 1, open = 2 and close = 3 up to exit_group = 231, the door every program finally exits through, and it drew the API line as well: POSIX, the IEEE 1003.1 family, names what a caller needs, while the run-time environment maps those names onto the numbered traps. And the shell fronting the whole show is an ordinary user program — bash is not the kernel\'s cousin; it is a client.',
  },
  {
    kind: 'para',
    text: '**Seat 1.3 — the structures census.** Behind the door, the kernel itself can be built five ways — monolithic, layered, microkernel, modules, hybrid — and every shipped system is a compromise between performance and reliability. The monolith runs everything in one kernel-mode address space and pays with fragility, since a buggy driver can take the whole machine down; the microkernel keeps only IPC, scheduling and basic memory inside and pays with message passing, at two context switches plus copies per exchange; the layered design buys debuggability with per-crossing overhead; modules buy the monolith\'s speed plus run-time extensibility; and hybrids such as macOS XNU and Windows NT keep performance-critical services inside the kernel for precisely the microkernel\'s reason. Dijkstra\'s THE system proved the layered faith in 1968 with six levels, numbered 0 to 5 from the hardware up: processor allocation at 0, memory management at 1, operator-console communication at 2, device management and buffering at 3, user programs at 4, the human operator at 5. Linux chose monolithic-plus-modules and grew to roughly forty million lines — maintainable only because the insmod, lsmod and modprobe discipline keeps the sprawl governable.',
  },
  {
    kind: 'para',
    text: '**Seat 1.4 — the live tour.** A real Linux boot is a six-stage relay — firmware (BIOS or UEFI), the bootloader (GRUB2), kernel startup, the initramfs detour, init as PID 1 (systemd on mainstream distros), and login — and the relay\'s rule is that each stage is just smart enough to load the next. The BIOS road reads a 512-byte master boot record that splits 446 + 64 + 2: bootstrap code, four 16-byte partition entries, and the 0x55AA signature; the UEFI road instead launches .efi programs from a FAT32 EFI System Partition on a GPT disk holding 128 partition entries. Either way vmlinuz lands in memory with a command line such as root=UUID=… ro quiet splash, the kernel mounts the initramfs first, pivots to the real root, and hands PID 1 to systemd, which walks its dependency graph of units. PID 1 reaps orphans and adopts everything whose parent dies — the manager\'s first act after waking is to accept custody of everything that will ever run.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The operating system is a manager that sells three illusions — the exclusive machine, endless memory, durable named files — through nine services, six user-facing and three system-facing.',
      'The trust boundary is hardware: dual mode with a mode bit (kernel 0, user 1), crossed only by traps, and every request a program makes enters as one of six syscall categories.',
      'Behind the boundary the kernel can be built five ways — monolithic, layered, microkernel, modules, hybrid — and every shipped kernel is a performance-versus-reliability compromise.',
      'A Linux boot is a six-stage relay — firmware, bootloader, kernel startup, initramfs, systemd as PID 1, login — in which each stage is smart enough to load the next.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one sentence per seat',
    text: 'These four sentences are deliberately load-bearing: each one names its seat\'s census counts (3 and 9, then 2 and 6, then 5, then 6), so that reciting the sentence recites the numbers. In the examination hall the sentence is the retrievable unit — a GATE-style item asking which of five listed items is not an operating-system service is really asking whether you own sentence one. Say all four out loud once now; the census table below will keep them honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. File seven scattered facts into their seats',
    steps: [
      'Take the seven facts as an examiner would shuffle them — in no seat order: a mode bit reading 0, a partition count of 128 entries, a timer unit, a 64-byte range that follows 446 bytes of bootstrap code, the syscall number 57, THE level 2, and the phrase "endless memory".',
      'Now, the mode bit reading 0 is the kernel-side value of the dual-mode hardware switch — seat 1.2, where 0 means kernel (supervisor) mode and 1 means user mode.',
      'So, the 128 partition entries belong to GPT, the GUID Partition Table of the UEFI road — seat 1.4, which contrasts MBR\'s 4 primary partitions with GPT\'s 128.',
      'The timer unit is one of systemd\'s eleven unit types — seat 1.4 again, from the census service, socket, target, device, mount, automount, timer, path, slice, scope, swap.',
      'Now, the 64 bytes that follow 446 bytes of bootstrap code are the MBR\'s partition table, four entries of 16 bytes each — seat 1.4\'s arithmetic 446 + 64 + 2 = 512.',
      'The syscall number 57 is fork on x86-64 — seat 1.2, whose pinned table runs read 0, write 1, open 2, close 3, mmap 9, ioctl 16, pipe 22, getpid 39, clone 56, fork 57, execve 59, chmod 90, exit_group 231.',
      'THE level 2 is operator-console communication in Dijkstra\'s 1968 layered system — seat 1.3, whose six levels run from processor allocation at 0 up to the human operator at 5.',
      'Check the last one: "endless memory" is the second illusion — seat 1.1, the manager\'s promise of a private, huge address space, cashed later in ch.6 Memory Management.',
      'Hence the filing: three facts to seat 1.4 (the GPT count, the timer unit, the MBR byte range), two to seat 1.2 (the mode bit, fork = 57), one to seat 1.3 (THE level 2), one to seat 1.1 (endless memory).',
    ],
    answer: 'Seven facts, four seats: 1.1 endless memory; 1.2 mode bit 0 and fork = 57; 1.3 THE level 2; 1.4 GPT 128, the timer unit, and the 64-byte table after the 446-byte code.',
  },
  { kind: 'heading', text: 'The census harvest' },
  {
    kind: 'para',
    text: 'The four sentences carry the shape of the unit; the table below carries its inventory. This unit was deliberately built as a set of censuses — countable lists with pinned members — because the examination lines ask countable questions: how many services, which six categories, what order the stages run in, how the 512 bytes split. A countable fact is a drillable fact, and a drillable fact is one you can verify cold at nine in the morning in a hall with a clock on the wall. Drill the table in both directions: cover the members column and recite it from the count, then cover the count and total the members yourself. Every count in the table was verified against the two real books this unit banks — Silberschatz, Galvin and Gagne\'s *Operating System Concepts* (10e, ch.1-2) for the services, syscall and structures censuses, and Ward\'s *How Linux Works* (3e, ch.1, 5 and 6) for the levels, boot and systemd censuses — with the thirteen x86-64 numbers checked against the kernel\'s own syscall table. Study the sources, never reproduce them.',
  },
  {
    kind: 'para',
    text: 'The table also settles the vocabulary fight the unit opened early. The **narrow** kernel is the one program running at all times; the **inclusive** operating system adds the system programs and shells around it — the everything-between-hardware-and-user view — and this book prices the kernel while naming both. That is why the four-layer sandwich and the five HLW levels coexist without contradicting each other: the sandwich splits system programs from application programs, while HLW\'s ladder adds the system-call interface as its own visible rung between kernel and shell. Keep the two pictures separate in your head and the counts (4 versus 5) stop colliding.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'census', def: 'A deliberately counted list. The unit stores its facts as censuses — 3 illusions, 9 services, 6 syscall categories — so each can be recited, checked and examined.' },
      { term: 'load-bearing sentence', def: 'The one-sentence compression of a seat; remove it and the seat collapses, keep it and every census count hangs off it.' },
      { term: 'illusion', def: 'A convenient falsehood the manager sells so programs can be written simply: the exclusive machine, endless memory, durable named files.' },
      { term: 'trust boundary', def: 'The hardware-enforced line between user programs and the kernel, implemented as dual mode with a mode bit (0 kernel, 1 user).' },
      { term: 'trap', def: 'The hardware door through the trust boundary; exactly three kinds exist — the requested system call, the exception, the interrupt.' },
      { term: 'syscall category', def: 'One of six filing drawers for every request a program makes: process control, file management, device management, information maintenance, communications, protection.' },
      { term: 'kernel structure', def: 'One of the five answers to how a kernel is built: monolithic, layered, microkernel, modules, hybrid.' },
      { term: 'boot stage', def: 'One leg of the six-stage relay that wakes a Linux machine: firmware, bootloader, kernel startup, initramfs, init (systemd as PID 1), login.' },
      { term: 'systemd unit', def: 'One of systemd\'s eleven named goals — service, socket, target, device, mount, automount, timer, path, slice, scope, swap — activated by walking a dependency graph.' },
    ],
  },
  {
    kind: 'table',
    caption: 'The census harvest — every count the unit built, side by side. The numbers are the unit.',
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
    text: 'The bar makes the unit\'s shape visible: seat 1.1 contributes the two promise-censuses (illusions, services), seat 1.2 the interface census (categories), seat 1.3 the build censuses (THE\'s levels, the five structures), and seat 1.4 the bring-up censuses (unit types, boot stages). The counts the bar omits for space are pinned in the table above and echoed in the note beneath it: 2 modes, 3 traps, 3 parameter methods, 4 sandwich layers, 5 HLW levels, 13 syscall numbers, 4 protection rings with only 0 and 3 in mainstream use, and the 512-byte MBR split. Nothing in this unit is uncountable, and that is a design decision — a countable syllabus is a finite syllabus, and a finite syllabus can be owned in an evening.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The confusable counts',
    text: 'Three censuses in this unit equal 6, and examiners love that: the 6 syscall categories, THE\'s 6 levels, and the 6 boot stages. Three more pairs get swapped under pressure: 4 sandwich layers versus 5 HLW levels (the sandwich splits system programs from applications; HLW adds the system-call rung), 9 total services versus the 6 user-facing ones (the 3 system-facing services are the difference), and MBR\'s 446 bytes of code versus its 64 bytes of table (code first, table second, 2-byte signature last). When a count feels shaky, rebuild it from the members instead of guessing the number — that is exactly what the harvest table is for.',
  },
]
