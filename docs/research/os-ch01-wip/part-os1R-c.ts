import type { Block } from '../../../src/data/library/types'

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
  const ink = '#166534', lime = '#65a30d', teal = '#0f766e', tealLine = '#0d9488', green = '#16a34a', orange = '#ea580c'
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
    const fill = (i + Math.floor(i / 3)) % 2 === 0 ? '#fef3c7' : '#ffedd5'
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
  const ink = '#166534', lime = '#65a30d', teal = '#0f766e', tealLine = '#0d9488', green = '#16a34a', orange = '#ea580c'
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
    const fill = i % 2 === 0 ? '#fef3c7' : '#ffedd5'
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
  const ink = '#166534', lime = '#65a30d', teal = '#0f766e', tealLine = '#0d9488', green = '#16a34a', amber = '#d97706', orange = '#ea580c'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const badge = (x: number, y: number, n: number): string =>
    `<circle cx="${x}" cy="${y}" r="11" fill="${orange}"/>` + T(x, y + 4, String(n), '#ffffff', '700', 11)
  const p: string[] = []
  p.push(T(16, 24, 'write(1, "hello\\n", 6) through the trap', teal, '700', 12.5, 'start'))
  // user band
  p.push(`<rect x="16" y="40" width="768" height="60" rx="6" fill="#ffedd5" stroke="${amber}" stroke-width="1.5"/>`)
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
  p.push(`<rect x="16" y="160" width="768" height="60" rx="6" fill="#fef3c7" stroke="${green}" stroke-width="1.5"/>`)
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
    text: 'The proof of ownership is mixed retrieval. The five checks below shuffle the four seats at one-mark depth; the three sets after them climb the house ladder — L1 to identify and order, L2 to apply the censuses to concrete artefacts, L3 to argue design choices the way the structures and boot seats argued them. Every number that appears in a solution is pinned in the unit\'s pin table or derived from it in one step, and every solution is written as a step chain you should be able to re-walk without notes. Do each set cold before reading its solution; the census harvest table is the only reference you should need open.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A one-mark census item asks for the unit\'s total count of operating-system services. What is the number, and how does it split?',
        options: [
          '6 — the user-facing services only, from user interface down to error detection',
          '3 — the system-facing services only: resource allocation, logging, protection',
          '9 — six user-facing services plus three system-facing services',
          '13 — the count of pinned x86-64 syscall numbers',
          '11 — the count of systemd unit types',
        ],
        answer: 2,
        explain: 'The services census is 9: the six user-facing services (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) plus the three system-facing ones (resource allocation, logging, protection and security). Option 0 quotes only the user half and option 1 only the system half — each is a real list, which is exactly what makes them tempting. Option 3 confuses services with the thirteen pinned syscall numbers (read = 0 through exit_group = 231), and option 4 confuses them with systemd\'s eleven unit types; both are genuine unit censuses, but neither counts services.',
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
        explain: 'The pinned arithmetic is 446 + 64 + 2 = 512: bootstrap code first, then four 16-byte partition entries (4 × 16 = 64 bytes), then the 0x55AA signature. Option 0 swaps the first two fields — the code leads and the table follows. Option 2 invents a split the unit never pinned, and option 1 evicts the partition table from sector 0, where it actually lives. Option 4\'s total is 514, not 512 — a sector is exactly 512 bytes, which is the whole reason a BIOS bootloader must be tiny and multistage.',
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
        explain: 'Linux uses registers while the parameter count is five or fewer; past that boundary the block method takes over — parameters in a memory block or table, its address in a register — which is exactly the seven-parameter case. Option 0 ignores the five-register boundary. Options 2 and 4 each name a real idea but misapply it: the stack is one of the three parameter methods and, like the block, does not limit count or length, but it is not what Linux switches to at the boundary; and POSIX is an API standard (the IEEE 1003.1 family) naming what callers need, not a parameter-transport mechanism. Option 3 misunderstands interfaces — one request, one trap.',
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
        explain: 'THE\'s levels run 0 to 5, with processor allocation — the multiprogramming nucleus that hands the CPU from one process to the next — at the very bottom, because every level above it needs a CPU to run on. Level 1 is memory management with the drum as backing store (option 1), level 2 is operator-console communication (option 2), level 3 is device management and buffering (option 3), and level 4 is the user programs (option 4); level 5 is the human operator. Note the layer law this embodies: a layer uses only lower layers\' services — which is exactly why allocation must sit at 0.',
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
        explain: 'Whenever a trap or interrupt occurs, the hardware switches to kernel mode — the bit goes to 0 — and the saved return state puts the CPU back in user mode (bit 1) after servicing. Option 0 has the direction of privilege exactly backwards: handlers need kernel mode to touch devices. Option 1 inverts the flip. Option 2 forgets the trap census — interrupts are one of the three ways through the boundary, alongside the requested system call and the exception. Option 3 invents a condition: the flip happens because a device signalled, regardless of what the interrupted program was doing.',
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
            q: 'File these five x86-64 syscalls into their categories, naming each category from the six-drawer census: getpid (39), pipe (22), ioctl (16), chmod (90), exit_group (231).',
            solution: [
              'Take each call and ask what it manages, not what it is called: the category census runs process control, file management, device management, information maintenance, communications, protection.',
              'So, getpid (39) reports a process\'s own identifier — data about the system\'s state — so it files under information maintenance, the drawer of get-set time-or-date and get-set system data.',
              'pipe (22) creates the channel two processes talk through — communications, alongside message passing and the create-delete pipe calls.',
              'Now, ioctl (16) is the general device-control request — device management, the request-release-device drawer.',
              'chmod (90) changes a file\'s permission bits — protection, whose OSC examples are get-set permissions and allow-deny user access.',
              'And exit_group (231) ends the calling process and its thread group — process control, the drawer holding end, abort, load, execute, wait and signal.',
              'Check the count: five calls filed into five different drawers, leaving file management to keep its quartet read 0, write 1, open 2, close 3 to itself.',
            ],
            answer: 'getpid 39 → information maintenance · pipe 22 → communications · ioctl 16 → device management · chmod 90 → protection · exit_group 231 → process control.',
            figures: [
              {
                caption: 'The category grid — all thirteen pinned numbers filed into the six drawers; the five placed here land one to a drawer, with the file quartet keeping file management.',
                svg: os1RCategoryGridSvg(),
              },
            ],
          },
          {
            q: 'A scrambled revision card reads: login, firmware, kernel startup, initramfs, systemd as PID 1, bootloader. Restore the six boot stages to their relay order and give each stage\'s one-line job.',
            solution: [
              'Take the relay rule as the sorting key: each stage exists because it is just smart enough to load the next, so the least capable stage must come first.',
              'So, firmware (BIOS or UEFI) is stage 1 — the first code the CPU runs, which can only find and hand off to boot code.',
              'The bootloader (GRUB2) is stage 2 — it can read filesystems well enough to find vmlinuz and the initramfs, which firmware cannot.',
              'Now, kernel startup is stage 3 — decompress, initialize, probe devices — because only a running kernel can mount anything.',
              'The initramfs is stage 4 — the early user space carrying the drivers the real root needs, pivoting to that root once they load.',
              'systemd as PID 1 is stage 5 — the dependency-graph bring-up that activates units; and login is stage 6 — the user session, getty or a display manager.',
              'Check against the two roads: BIOS + MBR (446 + 64 + 2 = 512) or UEFI + GPT (128 entries) — both roads deliver stages 2 onward identically, which is why the order is road-independent.',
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
            q: 'Name the manager\'s three illusions, and for each, the later chapter that cashes the promise.',
            solution: [
              'Take the illusions as promises the manager makes to every program it runs.',
              'So, the exclusive machine: each program is told it owns a whole CPU — cashed in ch.2 Processes and Threads, where the process is the fake private machine, and ch.3 CPU Scheduling, which keeps the lie running by sharing fairly.',
              'Endless memory: each process believes it owns a private, huge address space — cashed in ch.6 Memory Management.',
              'Durable named files: bytes are promised to survive power-offs, with names, sharing and protection — cashed in ch.7 File Systems and I/O.',
              'Check the direction of the cashing: the illusion is sold in seat 1.1, but the machinery that honours it is the back half of this book — that is why the concept map draws amber arrows from each badge down to its chapter.',
            ],
            answer: 'the exclusive machine → ch.2 + ch.3 · endless memory → ch.6 · durable named files → ch.7.',
          },
          {
            q: 'A friend\'s flashcard says fork = 56 and clone = 57 on x86-64. Correct the card, and tell the story the numbers encode.',
            solution: [
              'Take the pinned table first: clone = 56 and fork = 57 — the card has the pair swapped.',
              'So, the story: clone (56) entered the x86-64 table first, as the richer call that says exactly which parts of a process to copy or share.',
              'Now, fork (57) arrived as an alias layered on top of clone — a plain fork is a clone with copy-everything, share-nothing defaults, so the kernel keeps one implementation under two numbers.',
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
            q: 'Walk write(1, "hello\\n", 6) through the trap, naming every hop. This is the strace census from seat 1.2: a two-syscall hello.',
            solution: [
              'Take the program hello running in user mode — the mode bit reads 1 — with its six-byte string "hello\\n" sitting in its buffer.',
              'So, main calls write through the C library: the wrapper places syscall number 1 in a register, then the parameters — fd 1, the buffer address, the count 6 — in more registers; three parameters sit well under the five-register boundary, so neither the block method nor the stack is needed.',
              'Now, the wrapper executes the trap instruction: the hardware saves the program\'s state, flips the mode bit from 1 to 0, and vectors into the kernel.',
              'The kernel dispatches through the syscall table — entry 1 is write — and the routine asks which file descriptor 1 is attached to, then hands the six bytes to that device\'s driver.',
              'Check the return path: the driver reports 6 bytes written, write returns 6 — the string\'s length — the kernel restores the saved state, and the mode bit returns to 1 with control back in hello.',
              'Hence the census: the trip was user → trap → kernel (dispatch, work) → return, and the program\'s next and last call is exit_group(0) — syscall 231 — the door every program exits through.',
            ],
            answer: 'The hops: the call in user mode (bit 1) → the trap (bit flips 1 → 0) → table dispatch to write → the driver writes 6 bytes → return 6 with the bit back to 1 → and hello finally ends through exit_group = 231.',
            figures: [
              {
                caption: 'The mode-transition strip — write\'s five hops across the trust boundary, with the mode bit\'s value on each side and the register method carrying the three parameters.',
                svg: os1RModeStripSvg(),
              },
            ],
          },
          {
            q: 'Split the master boot record: 512 bytes must account for the bootstrap code, the partition table and the signature. Give the arithmetic, the entry count it implies, and the GPT contrast.',
            solution: [
              'Take the sector size as fixed: the MBR is exactly one 512-byte sector — sector 0 — and everything boot-related must fit inside it.',
              'So, the split: 446 bytes of bootstrap code (where GRUB2\'s boot.img begins), 64 bytes of partition table, and a 2-byte signature, 0x55AA, that marks the record as a real boot record.',
              'Now, the 64 table bytes hold 4 entries of 16 bytes each — the famous MBR limit of 4 primary partitions.',
              'Check the arithmetic: 446 + 64 + 2 = 512, and the signature is what the firmware reads to trust the sector.',
              'Hence the GPT contrast: UEFI\'s GUID Partition Table keeps a protective MBR at LBA 0 but stores its real entries in LBA 2-33 — 128 entries of 128 bytes — which is how the modern road dropped the 4-partition ceiling.',
            ],
            answer: '446 + 64 + 2 = 512 bytes; the 64 table bytes = 4 × 16-byte entries (4 primary partitions); GPT answers with 128 entries of 128 bytes in LBA 2-33 behind a protective MBR.',
          },
          {
            q: 'Place each duty in its THE level (0-5): (a) switch the CPU away from a finished quantum; (b) allocate memory and log its backing store on the drum; (c) echo a line to the operator\'s console; (d) buffer a disk device behind an abstract device interface; (e) run a payroll program; (f) the human who mounts tapes.',
            solution: [
              'Take the layer law as the sorting key: a level uses only lower levels, so ask what each duty needs beneath it.',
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
              'Now, (c) the scheduler\'s pick is resource allocation, system-facing — CPU time is the resource being assigned; and (d) the CPU-hours tally is logging (accounting), the record-keeping service.',
              '(e) Reading a named file is file-system manipulation, user-facing — the service of reading, writing and managing files and directories by name.',
              'Check the split across the five reports: two user-facing (a, e) and three system-facing (b, c, d) — the 6 + 3 census in miniature.',
            ],
            answer: '(a) error detection, user-facing · (b) protection and security, system-facing · (c) resource allocation, system-facing · (d) logging (accounting), system-facing · (e) file-system manipulation, user-facing.',
          },
          {
            q: 'A machine boots to a black screen. Name the three boot-record sources from the unit\'s census, and what each one shows you.',
            solution: [
              'Take the census first: the boot record lives in dmesg (the kernel ring buffer), journalctl -b (systemd\'s log of the current boot) and /var/log/ (the classic log files).',
              'So, journalctl -b replays the current boot\'s messages — kernel and units together — which makes it the first stop on a systemd machine, because it stitches the whole bring-up into one ordered stream.',
              'Now, dmesg prints the live kernel ring buffer — what the kernel itself said while inspecting the CPU, memory, buses and devices — the right tool when the question is "did my hardware even register?".',
              '/var/log/ holds the classic per-service logs, the older convention that predates the journal, still useful for user-space pieces that never reach either stream.',
              'Check the reading order this unit recommends: journalctl -b first on systemd systems, dmesg for the kernel\'s own ring, /var/log/ for the classics — and remember that the kernel command line (root=UUID=… ro quiet splash) is itself visible at /proc/cmdline if you suspect the boot arguments.',
            ],
            answer: 'journalctl -b — systemd\'s boot log for the current boot; dmesg — the live kernel ring buffer; /var/log/ — the classic logs; read them in that order on a systemd machine.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design essay (seat 1.3). Linux runs monolithic with loadable kernel modules rather than a pure microkernel, at roughly forty million lines. Argue the trade in both directions, and name the mechanism that keeps the monolith maintainable.',
            solution: [
              'Take the two honest costs from the structures census. The monolith runs everything in one kernel-mode address space — fast calls, no message tax — but one buggy driver can take the whole machine down. The microkernel keeps only IPC, scheduling and basic memory inside and runs the rest as user-space servers — a crashed server cannot sink the kernel — but every exchange costs message passing: copies plus two context switches.',
              'So, the performance argument: a syscall on a monolith is one boundary crossing; the same request served from user space crosses the boundary repeatedly (client to kernel to server to kernel to client), which is why Windows NT moved performance-critical services back into the kernel over its history and why macOS XNU keeps BSD services beside the Mach microkernel.',
              'Now, the Linux position: it chose the monolith\'s single address space for speed — the count crossed early 2025 at roughly 40,000,000 lines (39,819,522 at end-2024) — and paid down the maintenance debt with loadable kernel modules: object code linked at run time, so device drivers and file systems can be added with no rebuild and no reboot.',
              'The management mechanism is the module tooling: insmod loads a module, lsmod lists what is loaded, and modprobe resolves a module\'s dependencies before loading it — that discipline is what keeps one address space of that size governable.',
              'Hence the honest close: Linux is not a pure anything — it is the census\'s hybrid answer in spirit, monolithic speed with modular extensibility, and the exam-safe sentence is "monolithic, with modules".',
            ],
            answer: 'Monolithic for single-address-space speed; modules (insmod, lsmod, modprobe) for run-time extensibility without rebuild or reboot; the microkernel\'s reliability win was traded away because message passing taxes every service call.',
          },
          {
            q: 'Design essay (seat 1.4). Why does the boot need the initramfs detour at all — why can the kernel not simply mount its real root immediately? Explain the circularity and how the archive breaks it.',
            solution: [
              'Take the circularity head-on: mounting the real root may require a driver; on many machines that driver ships as a loadable kernel module; a module is a file; reading a file requires a filesystem; mounting that filesystem requires the driver. The loop is pinned shut.',
              'So, the precondition: distributions cannot bake every storage driver into one kernel — there are too many controllers — so many drivers ship as modules, and that shipping decision is what opens the loop.',
              'Now, the break: GRUB2\'s initrd command loads the initramfs — a compressed cpio archive of drivers plus a tiny early user space — into memory beside vmlinuz; the kernel mounts this archive as its first root with no storage driver at all, because the "disk" is already in memory.',
              'Inside, the embedded init loads exactly the modules the real root needs — finding it by the root=UUID=… argument from the kernel command line — mounts the real root read-only first (the ro argument), and pivots: pivot_root swaps the temporary root for the permanent one.',
              'Check the escape hatch: a kernel that genuinely has every driver it needs built in can boot with no initramfs at all, shortening the boot — the detour is a contingency, not a law.',
              'Hence the one-sentence answer an examiner wants: the initramfs exists because root-disk drivers are files, and files need the very root they are needed to mount.',
            ],
            answer: 'The circularity: root-disk drivers are loadable modules (files), and files need a mounted filesystem. The initramfs breaks it as a first, memory-resident root carrying the drivers, then pivots (pivot_root) to the real root.',
          },
          {
            q: 'Synthesis essay (seats 1.2 + 1.3). The x86 CPU offers four protection rings, yet mainstream systems use only ring 0 and ring 3, matching the two-mode story. Why do two levels suffice, and what would intermediate rings buy — and cost?',
            solution: [
              'Take the hardware census first: x86 provides 4 protection rings, 0 through 3, and mainstream systems map kernel mode to ring 0 and user mode to ring 3 — the middle rings 1 and 2 exist (MULTICS generalized layers into concentric rings, which is where the idea comes from) but are rarely used.',
              'So, why two suffice: the trust boundary the unit drew is binary — a program either acts for the kernel, with privileged instructions legal (I/O control, timer and interrupt management, halt and restart), or acts for the user, with everything privileged refused and trapped — and the mode bit expresses exactly that one bit of trust.',
              'Now, what intermediate rings could buy: a home for drivers or subsystem services more privileged than applications but less than the kernel — fault isolation without full user-space exile, the microkernel\'s middle ground.',
              'And the cost: every extra boundary is a crossing — the layered approach\'s honest tax, where each crossing adds overhead and a single syscall may walk several layers — plus a portability problem, because a two-mode kernel maps onto any hardware with a mode bit, while a middle-ring design binds itself to ring-bearing machines.',
              'Check the industry evidence: Windows NT began closer to a layered microkernel organization and moved layers into the kernel for speed, and macOS XNU sits Mach beside BSD for the same reason — when the middle ground was tried, performance pushed it out, and rings 1 and 2 stayed empty.',
              'Hence the design lesson the unit keeps teaching: boundaries buy reliability and cost crossings, and mainstream practice buys speed back by keeping the boundary count at one.',
            ],
            answer: 'Two levels suffice because the trust decision is binary (privileged or not) and the mode bit is portable hardware; intermediate rings would isolate drivers but add per-crossing overhead and hardware coupling — which is why rings 1 and 2 stay empty in mainstream systems.',
          },
        ],
      },
    ],
  },
]
