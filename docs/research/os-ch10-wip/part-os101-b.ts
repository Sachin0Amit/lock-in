import type { Block } from '../../../src/data/library/types'

// ==================== seat 10.1, part b — the walk’s second half, then the Linux case study ====================
// Figure builder: THE LINUX CASE STUDY (the 1991 census band over the book-vs-Linux mapping — the
// book’s flagship mechanisms on the left, the living system’s names on the right).

function os101LinuxCaseSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const pairs = [
    { tag: 'ch.1 · the mode bit', mech: 'the trap census — dual mode', name: 'kernel mode vs user mode', detail: 'all kernel code privileged; no user code in the kernel' },
    { tag: 'ch.1 · the structure census', mech: 'the LKM census', name: 'a monolithic kernel + modules', detail: 'loadable kernel modules, loaded and unloaded on demand' },
    { tag: 'ch.2 · the PCB census', mech: 'fork/exec/wait', name: 'task_struct — the descriptor', detail: 'fork() and exec(); clone() with its share flags — tasks' },
    { tag: 'ch.3 · the criteria panel', mech: 'the Gantt trace', name: 'CFS — the fair scheduler', detail: 'N runnable tasks, each afforded its weighted share' },
    { tag: 'ch.4 · semaphores, monitors', mech: 'Peterson’s protocol', name: 'spinlocks and semaphores', detail: 'the preempt count; top and bottom halves' },
    { tag: 'ch.6 · the page-table walk', mech: 'the TLB arithmetic', name: 'vm_area_struct + page tables', detail: 'the page cache; copy-on-write; paging, never swapping' },
    { tag: 'ch.7 · the reach ladder', mech: 'the journal replay', name: 'the VFS + the ext journal', detail: 'inode · file · superblock · dentry; committed, then replayed' },
    { tag: 'ch.8/9 · permission bits', mech: 'the access matrix', name: 'the protection mask; UID/GID', detail: 'read/write/execute × owner/group/world; setuid' },
    { tag: 'ch.9 · the hypervisor ladder', mech: 'the manager managed', name: 'kernel virtualization support', detail: 'one kernel hosting another — the ladder’s top rung' },
  ]
  const rows = pairs
    .map((p, i) => {
      const y = 124 + i * 56
      return `<rect x="24" y="${y}" width="310" height="52" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="36" y="${y + 21}" font-size="9.5" font-weight="600" fill="#0f766e" ${halo} ${F}>${p.tag}</text>
  <text x="36" y="${y + 40}" font-size="10.5" font-weight="600" fill="#166534" ${halo} ${F}>${p.mech}</text>
  <line x1="340" y1="${y + 26}" x2="418" y2="${y + 26}" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 424 ${y + 26} L 412 ${y + 22} L 412 ${y + 30} Z" fill="#d97706"/>
  <rect x="426" y="${y}" width="310" height="52" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
  <text x="438" y="${y + 21}" font-size="10.5" font-weight="700" fill="#ea580c" ${halo} ${F}>${p.name}</text>
  <text x="438" y="${y + 40}" font-size="9.5" fill="#166534" ${halo} ${F}>${p.detail}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 648" role="img" aria-label="The Linux case study. The 1991 census band: development began in 1991 — Linus Torvalds, a small, self-contained kernel for the 80386, the first true 32-bit Intel processor; the first release had NO networking and ran only on 80386-compatible machines. Below, the mapping — the book’s flagship mechanisms on the left, the living system’s names on the right: the mode bit as kernel mode vs user mode; the LKM census as the monolithic kernel plus loadable modules; the PCB as task_struct with fork, exec and clone; the criteria panel as CFS the fair scheduler; Peterson’s protocol as kernel spinlocks and semaphores with the preempt count; the page-table walk as vm_area_struct plus hardware page tables with copy-on-write; the reach ladder and journal replay as the VFS objects and the ext-family journal; the permission bits and access matrix as the protection mask with UID and GID; the hypervisor ladder as kernel virtualization support." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE LINUX CASE STUDY — THE BOOK’S MACHINERY, LINUX’S NAMES</text>

  <!-- the 1991 census band -->
  <rect x="24" y="34" width="712" height="64" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo} ${F}>THE 1991 CENSUS — development began in 1991: Linus Torvalds, a small, self-contained kernel</text>
  <text x="380" y="78" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>for the 80386 — the first true 32-bit Intel processor; the first release had NO networking, and ran only on 80386-compatible machines</text>

  <!-- column headers -->
  <text x="179" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>THE BOOK BUILT</text>
  <text x="581" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>LINUX CALLS IT</text>

  ${rows}
</svg>`
}

export const blocks101b: Block[] = [
  {
    kind: 'para',
    text: 'Walk the second half. At station six the child faults its first instruction and demand paging answers: the tool’s pages are not pre-loaded — they arrive as they are touched, the page-table walk turns each virtual address into a frame number, and the TLB shortens the walk for every address after the first. At station seven the append becomes a file-system event: the note tool resolves the ledger’s inode, the reach ladder counts off the blocks — direct, then indirect — and the journal takes the transaction BEFORE the blocks are touched, so a crash mid-write leaves recovery a replay instead of a ruin. At station eight the practice pole holds the floor: the single tree resolves the path the tool opened, and the permission bits on the ledger admit the operator’s write — owner, group, world, each read-write-execute. At station nine the guard looks down on the whole walk: the child’s domain — its uid plus the files it holds open — is one row of the access matrix, nothing more; and if this shop ran its till inside a virtual machine, the hypervisor ladder would stand one level above every station at once. At station ten the line lands on the disk platter, the shell reaps the child, and the walk is done: ten stations, one command, one machine.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk one command.',
    steps: [
      'Take the command and pin it: note add "close the till" — one line typed at a shell prompt, bound for the ledger on disk; every station of the arc will touch it.',
      'So, boot and process first: the machine came up in kernel mode and dropped to user mode behind the shell; the shell forks a child, the child execs the note tool, and a PCB is allocated to carry the child’s identity, state and bookkeeping.',
      'Now, schedule and synchronize: the scheduler queues the child — the Gantt trace gains a segment — and when the child runs it takes the ledger’s mutex, a semaphore wait, before it appends.',
      'Now, deadlock and memory: the fixed lock order denies the circular wait, so the four conditions never close; meanwhile demand paging brings the tool’s pages in, and the TLB shortens each page-table walk.',
      'Check file, practice and guard: the append climbs the inode reach ladder and the journal takes the transaction first; the single tree resolves the path and the permission bits admit the operator; the child’s domain — uid plus open files — is its row of the access matrix.',
      'Hence synthesis: the line is durably on disk, the shell reaps the child with wait(), and the arc closes — from the machine’s first tap to the manager managed, ten stations, one command, one machine.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The arc is a map, not a stopwatch',
    text: 'Students misread the arc in one reliable way: as a pipeline, visited once, in strict sequence. It is not. A real command interleaves — the permission check happens at open time, the pages fault in throughout the run, the scheduler intervenes between every pair of stations, and the journal write overlaps the block writes. The arc’s order is ownership, not timing: each station names the chapter that owns the mechanism being used at that moment. Walk the map in its own order and you meet every mechanism exactly once, in the order the book installed them — but never claim a real note command executes stations serially, because the examination will happily ask which stations overlap.',
  },
  {
    kind: 'para',
    text: 'Why does the arc end where it ends — at guard, then synthesis? Because protection is the station that makes the other stations survivable: without the matrix, one misbehaving process undoes the scheduler, the locks, the pager and the journal in a single stray write. The guard is the manager managed from inside — each process bounded by its row. The hypervisor ladder is the same idea one level up — the whole manager bounded by another manager — and that is why ch.9 could carry both without strain. And synthesis is the arc’s tenth station precisely because a machine that can be named can be carried: the walk you just took is the machine’s whole curriculum, compressed to a command. From the first tap of power to the manager managed: that is the arc’s census, and it is pinned.',
  },
  { kind: 'heading', text: 'The Linux Case Study' },
  {
    kind: 'para',
    text: 'A concept is only fully owned when it survives contact with a complete, real system — where the trade-offs were actually made, under real deadlines, by real engineers, and the result runs on everything from telephones to room-filling supercomputers. That is the case study’s job here, and the system is Linux. The choice is not nostalgia: Linux is a UNIX-family system, descended in spirit from the same lineage this book’s practice pole taught in chapter 8, and — more importantly for us — its kernel implements, in production, essentially every mechanism this book spent nine chapters building. The case study reads the book’s arc onto the living system and counts the echoes; the census that comes back is the payoff of the whole book.',
  },
  {
    kind: 'para',
    text: 'Begin where the system began, with the history census the pins bank. Linux development began in 1991, when Linus Torvalds — a Finnish university student — set out to create a small, self-contained kernel for the 80386 processor: the first true 32-bit processor in Intel’s range of PC-compatible CPUs. Two facts in that census shape everything after. First, the target was a personal-computer processor, not a laboratory minicomputer — the system grew up squeezing maximal function out of modest hardware, and the instinct never left it. Second, the source was made available freely — at no cost, with minimal distribution restrictions — very early, so the kernel’s history became a collaboration of developers across the Internet, growing from a partial subset of UNIX services toward everything a modern system is expected to provide.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The first release',
    text: 'The first public release was small enough to hold in the head. It had NO networking. It ran only on 80386-compatible Intel processors and PC hardware, with extremely limited device-driver support. The virtual memory subsystem was basic — but it was already honest: shared pages with copy-on-write and protected address spaces were there from the start. The only file system it understood was the Minix file system, the platform the first kernels were cross-developed on. Networking, the wider architectures, the grown-up file systems — all of that came later, milestone by milestone. The census is worth memorising exactly because the gap between that release and today’s system is the whole story of an operating system growing up in public.',
  },
  {
    kind: 'para',
    text: 'Now the design principles, because they decide which echoes you will find. In overall design the system resembles the traditional, non-microkernel UNIX implementations: the kernel is a single, monolithic binary. The stated reason is performance — everything shares one address space, so a call from one subsystem into another is a cheap C function invocation rather than a message hop between address spaces, and hardware interrupts need no context switch to reach kernel code. The price is the melting pot: core scheduling and virtual memory, the device drivers, the file systems and the networking code all live in the same address space. Modularity survives anyway — through the module discipline below — and the mode boundary is kept absolute: kernel code runs in the processor’s privileged kernel mode with full access to the machine’s resources, user code runs in user mode with a controlled subset, and no user code is built into this kernel at all.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the KERNEL — the core privileged executive: processes and threads, scheduling, virtual memory, file systems, device drivers, networking; all of it in kernel mode.',
      'the SYSTEM LIBRARIES — the standard function layer applications actually call; the C library implements the user-mode side of the system-call interface, plus much functionality that never needs kernel privilege at all.',
      'the SYSTEM UTILITIES — the specialised management programs: one-shot tools that initialise and configure the system, and the daemons that run permanently — answering network connections, accepting logons, updating logs.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Kernel, system, distribution',
    text: 'Keep the three layers distinct, because the examination enjoys blurring them. The KERNEL is the original piece at the centre — the privileged executive that manages all system resources and interacts directly with the hardware. The Linux SYSTEM adds the supporting software around the kernel — much of it shared with the wider UNIX world (the BSD tools, the X window system, the GNU project’s compiler and libraries) — which is why "Linux" strictly names a kernel, and the system is a family album. A DISTRIBUTION is the packaged product: the kernel and system plus administrative tools for installation, upgrading and package management. Saying "the Linux kernel has no GUI" and "my Linux laptop has a GUI" are both true, because they talk about different layers.',
  },
  {
    kind: 'para',
    text: 'Here is chapter 1’s structure census, come back as living discipline: the loadable kernel modules. The kernel can load and unload arbitrary sections of kernel code at run time. A module runs in privileged kernel mode — full access to the machine, no less than the kernel itself — and may implement a device driver, a file system, or a networking protocol. The convenience is exactly the one chapter 1 advertised: without modules, testing a new driver means recompiling, relinking and rebooting the whole kernel; with modules, the driver is compiled alone and loaded into the already-running kernel — and distributed as a module so users need not rebuild anything. A standard minimal kernel can boot with no extra drivers built in, loading them explicitly at startup or on demand — the till’s barcode-scanner driver arriving when the scanner is plugged in, and leaving when it is unplugged.',
  },
  {
    kind: 'algorithm',
    title: 'The module-load discipline — from request to registration',
    lines: [
      { code: 'a process requests a service the kernel does not currently have loaded', note: 'a device, a file system, a network protocol — the kernel informs the module manager, not the user' },
      { code: 'the loader utility (user mode) asks the kernel to reserve kernel memory for the module', note: 'the kernel returns the address; the loader relocates the module’s code to it' },
      { code: 'the loader scans the module for unresolved references and resolves each against the kernel’s exported symbol table', note: 'a symbol must be explicitly exported — the exported set is the module’s entire interface to the kernel' },
      { code: 'if any reference cannot be resolved: REJECT the module', note: 'all-or-nothing — the kernel accepts no half-loaded modules' },
      { code: 'a second call copies the module in and adds its own exported symbols to the kernel’s table', note: 'later modules may now link against the newcomer' },
      { code: 'the kernel calls the module’s startup routine, which registers its functionality in the dynamic tables', note: 'device drivers (character, block, network), file systems, network protocols, binary formats' },
      { code: 'the conflict-resolution mechanism lets the module reserve hardware resources in advance', note: 'I/O ports, interrupt lines, DMA channels — reserved against clashes, refused if taken' },
      { code: 'when the service is no longer in use, the manager unloads the module', note: 'the census closes: load on demand, register on arrival, reserve before use, unload when idle' },
    ],
    note: 'Chapter 1 asked how a monolithic kernel stays modular; here is the answer as mechanism, not slogan. Note the two-sided honesty of the symbol table: the kernel exports only what it chooses, and the module is accepted only if everything it wants is on that list.',
  },
  {
    kind: 'para',
    text: 'Now the echoes, station by station — and the process station echoes loudest. The PCB of chapter 2 is called, in the living kernel, task_struct: a single structure holding exactly the census the chapter taught — identity (the PID, the credentials, the personality, the namespace), environment (the argument and environment vectors, inherited from the parent and replaced at exec()), and context (the scheduling context with its saved registers, the accounting, the file table, the signal-handler table, the virtual-memory context). The creation liturgy is chapter 2’s, word for word: fork() creates a process without loading a new program; exec() runs a new program without creating a process; wait() reaps. And the process-versus-thread question gets the cleanest answer in any system: Linux does not distinguish them — it calls both tasks — because clone() takes flags saying which subcontexts the child SHARES (the memory space, the file-system info, the signal handlers, the open files). fork() is simply clone() with the flags set to share nothing. The book’s distinction survives as a flag set; the census survives intact.',
  },
  {
    kind: 'para',
    text: 'The schedule station echoes as the Completely Fair Scheduler — CFS — and the echo is a critique of chapter 3’s first engine. The traditional UNIX scheduler this book taught first — fixed time slices, boosted or penalised by priority — is precisely the design CFS replaced. Fair scheduling eliminates fixed slices: if $N$ tasks are runnable, each is afforded a proportion of the processor’s time — start from an equal $1/N$, then weight each task’s share by its nice value (smaller nice, higher weight; the default nice leaves the weight unchanged). Two configurable dials bound the policy: the TARGET LATENCY — the interval within which every runnable task must run at least once — and the MINIMUM GRANULARITY — the floor beneath which no allotment may sink, however many tasks are runnable, because switch costs paid per allotment would otherwise eat the machine. Above the fair class sit the real-time classes, first-come-first-served and round-robin, where absolute priority outranks fairness. The criteria panel never changed; it simply became policy.',
  },
  {
    kind: 'equation',
    latex: '\\text{allotment}_i \\;\\propto\\; \\frac{w_i}{\\sum_{j} w_j}',
    note: 'The CFS share: with N runnable tasks, task i runs for a slice proportional to its weight over the total weight of all runnable tasks — no fixed quantum appears anywhere in the formula; the target latency and the minimum granularity bound the result, and the nice value sets the weights.',
  },
  {
    kind: 'figure',
    caption: 'The Linux case study. The 1991 census band: development began in 1991 — Linus Torvalds, a small, self-contained kernel for the 80386, the first true 32-bit Intel processor; the first release had NO networking and ran only on 80386-compatible machines. Below, the mapping — the book’s flagship mechanisms left, the living system’s names right: the mode bit as kernel mode vs user mode; the LKM census as the monolithic kernel plus loadable modules; the PCB as task_struct with fork(), exec() and clone(); the criteria panel as CFS the fair scheduler; Peterson’s protocol as the kernel’s spinlocks and semaphores with the preempt count; the page-table walk as vm_area_struct plus hardware page tables with copy-on-write; the reach ladder and journal replay as the VFS objects and the ext-family journal; the permission bits and access matrix as the protection mask with UID and GID; the hypervisor ladder as kernel virtualization support.',
    svg: os101LinuxCaseSvg(),
  },
  {
    kind: 'table',
    caption: 'The echo census — ten stations, ten flagship mechanisms, and what the living kernel calls each. The ch.5 row is honest: the Banker walk is the analysis engine, repriced cold in lesson 10.2.',
    head: ['the book’s station', 'the book’s mechanism', 'the living system’s name'],
    rows: [
      ['ch.1 · boot', 'the mode bit and the trap census', 'kernel mode vs user mode — the privileged split; no user code in the kernel'],
      ['ch.1 · boot', 'the structure census (the LKM census)', 'a monolithic kernel plus loadable kernel modules, loaded on demand'],
      ['ch.2 · process', 'the PCB census', 'task_struct — identity, environment and context in one descriptor'],
      ['ch.2 · process', 'fork/exec/wait', 'fork() and exec(); clone() with its share flags — everything is a task'],
      ['ch.3 · schedule', 'the criteria panel and the Gantt trace', 'CFS — each of N runnable tasks afforded its weighted share of the processor'],
      ['ch.4 · synchronize', 'Peterson/semaphores/monitors', 'kernel spinlocks and semaphores; the preempt count; top and bottom halves'],
      ['ch.5 · deadlock', 'the four conditions and the Banker walk', 'the analysis discipline — order the locks, deny the circular wait; 10.2 reprices it cold'],
      ['ch.6 · memory', 'the page-table walk and the TLB arithmetic', 'vm_area_struct regions plus hardware page tables; the page cache; copy-on-write'],
      ['ch.7 · file', 'the inode reach ladder and the journal replay', 'the VFS objects; the ext-family journal — committed, replayed, recovered'],
      ['ch.8/9 · practice and guard', 'the single tree, the permission bits, the matrix', 'one mount tree over many file systems; the protection mask — read/write/execute × owner/group/world; UID and GID; setuid'],
    ],
  },
  {
    kind: 'para',
    text: 'The resource stations echo just as loudly. The memory station’s two views are the living system’s own design: each address space is described logically as a set of regions — vm_area_struct entries with permissions and backing — and physically through the hardware page tables the pager fills on demand; pages are loaded on demand, shared pages are copy-on-write, and there is no whole-process swapping at all — paging only, individual pages moving between memory and backing store. The file station echoes as the virtual file system: four object types — the inode object for a file, the file object for an open file, the superblock object for a mounted file system, the dentry object for a directory entry — each carrying a function table, so the VFS can call a read without knowing whether the inode belongs to a disk, a network or a purely virtual file system whose contents are computed on demand. And the journal is chapter 7’s replay, running nightly: transactions are written sequentially to the journal and committed; the journal is then replayed across the real structures; on recovery, committed work is completed and aborted work is undone — the circular-buffer discipline the reach ladder’s chapter called the journal replay.',
  },
  {
    kind: 'para',
    text: 'The guard station closes the census. Authentication in the living system keeps the classical password-plus-salt shape chapter 9 sketched, but its modern discipline is pluggable authentication modules — PAM — a shared library any system component can call, with modules loaded on demand per a system-wide configuration; the LKM trick, applied to the door itself. Access control is the protection mask: every object carries read, write and execute permissions for owner, group and world, adjudicated by UID and GID — chapter 8’s permissions arithmetic, bit for bit — with one privileged root UID that bypasses the checks, and the setuid mechanism (real against effective identity) that lets a program borrow a file owner’s rights for one task. Add the kernel’s virtualization support — one kernel hosting another, the hypervisor ladder’s top rung — and the census is complete: every station of the arc has a row in the living system.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census is the payoff',
    text: 'Stop and notice what the mapping proved. The book did not build a toy and call it a manager: it built — station by station — the actual machinery of one of the most widely deployed kernels in the world, under teaching names. The mode bit is kernel mode. The PCB is task_struct. The criteria panel is CFS policy. The locks are spinlocks and semaphores. The page walk is the two-view address space. The reach ladder is the VFS inode. The journal replay is the ext-family journal. The permission bits are the protection mask. The hypervisor ladder is kernel virtualization support. That the mapping is this literal is not luck — it is the payoff of the whole book, and the next section states it honestly.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'monolithic kernel', def: 'a kernel built as one binary in one address space — chosen for performance: subsystems cooperate by cheap function invocation, not interprocess messages; the Linux design.' },
      { term: 'loadable kernel module', def: 'a section of kernel code loaded and unloaded at run time; it runs in privileged kernel mode and may implement a device driver, a file system or a network protocol.' },
      { term: 'exported symbol', def: 'a kernel symbol explicitly published in the kernel’s symbol table — the well-defined interface a module may call; unexported internals are unreachable, and unresolved references reject the module.' },
      { term: 'task_struct', def: 'the Linux process descriptor — the PCB of the living kernel: identity, environment and context in one structure, allocated per task.' },
      { term: 'CFS', def: 'the Completely Fair Scheduler — fair scheduling with no fixed slices: N runnable tasks share the processor, each weighted by its nice value, bounded by the target latency and the minimum granularity.' },
      { term: 'virtual file system', def: 'the abstraction layer that lets many file systems — disk, network, virtual — present one interface, through the inode, file, superblock and dentry objects and their function tables.' },
      { term: 'protection mask', def: 'the living system’s permissions arithmetic: read, write and execute for owner, group and world, adjudicated by UID and GID, with setuid allowing a borrowed effective identity.' },
    ],
  },
]
