import type { Block, Lesson } from '../../src/data/library/types'
export const blocks101a: Block[] = [
  { kind: 'heading', text: 'Nine Chapters, One Machine' },
  {
    kind: 'para',
    text: 'Nine chapters ago, the **manager** was a rumour. You pressed a power button. A screen lit up. A prompt appeared — and somewhere between the button and the prompt, a machine had been invented on your behalf. That machine is the operating system: the quiet **manager** of the whole computer. Since then, this book has taken that manager apart in public, one station at a time. Chapter 1 pried open the mode bit and counted the traps. Chapter 2 taught processes to be born with fork(), dressed with exec(), and reaped with wait(). Chapter 3 raced them across a Gantt trace and read the verdict off the criteria panel. Chapter 4 locked them with Peterson, semaphores and monitors. Chapter 5 named the four conditions and walked the Banker through his tables. Chapter 6 paged memory through the page-table walk and priced the TLB. Chapter 7 climbed the inode reach ladder and replayed the journal. Chapter 8 walked the single tree and did the permissions arithmetic. Chapter 9 drew the access matrix and stacked the hypervisor ladder. That was the taking-apart. This chapter is the putting-back-together.',
  },
  {
    kind: 'para',
    text: 'This is the tenth and final chapter, and it has exactly one job: putting the machine back together. A final chapter can fail in two familiar ways. It can pad forward into material nobody needed. Or it can wave vaguely at the past and take a victory lap. This one does neither. The method is strict. First, take the nine machines the book built and bolt them together on one page — so you can see the whole book in a single glance. Second, walk one command through the whole assembly, from keystroke to disk — so you see the machine working, not just posing. Third, prove the assembly is not a classroom mock-up: every mechanism this book built runs in production, this minute, inside a system you can install yourself. That proof is the **Linux case study** — a complete, real system, examined station by station — and it is the spine of this lesson.',
  },
  {
    kind: 'para',
    text: 'The unit divides its labour three ways, and knowing the split helps you read this page. Lesson 10.1 — this lesson — assembles the machine: the one-page ladder, the arc walk, and the living-system mapping. Lesson 10.2 reprices the craft. The four numerical engines the examination loves — the Gantt trace, the Banker walk, the fault arithmetic, the fork counting — come back on fresh numbers, cold, under exam conditions. Lesson 10.3 opens the doorsteps. There the manager meets the network, and the shelf continues into Distributed Systems and Cloud Computing. This lesson hands the baton to 10.2 at its close; the doorsteps remain 10.3’s to open. Nothing in the next three lessons will be new machinery — the machinery is finished. What remains is three things: seeing it whole, pricing it cold, and pointing it at the world.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What a synthesis chapter owes you',
    text: 'What does a synthesis chapter owe you? Three things — and this one signs for all three. First, a MAP. One page you can hold in your head in the examination hall. Every chapter is a station on it, and every station has a name. Second, PROOF OF COHERENCE. Evidence that the nine stations were never nine machines — they were one machine, shown to you nine times. Third, A DOORSTEP. An honest statement of what this book does not cover, and which book on the shelf picks it up next. A chapter that claims to synthesise but gives you none of the three has only repeated itself, with feeling.',
  },
  { kind: 'heading', text: 'The One-Page Ladder' },
  {
    kind: 'para',
    text: 'Every chapter of this book carried one **flagship mechanism** — the single engine that, if the chapter were taken from you tomorrow, you could still name in a breath. That was a discipline, not an accident. Each chapter installed exactly one load-bearing beam. Everything else in the chapter hung from that beam — the definitions, the illustrations, the census tables. So the ladder writes itself. Take the ten chapters in book order. Write beside each one its flagship mechanism. The whole book now stands on one page. And because the chapter order turns out to be the machine’s own working order, the arc’s station stands beside each rung as well. That coincidence — pedagogy matching machinery — is the first quiet payoff of the synthesis. The rest of the lesson stands on it. Picture ten toys in a row, each with one big moving part — name the moving part, and the toy is yours.',
  },
  {
    kind: 'para',
    text: 'Now a word of honesty about this choice, because a census that names one flagship per chapter could be read as erasing the rest. It is not erasing anything. Each chapter built more than one mechanism — chapter 4 built three lock families, and chapter 7 built both the naming and the durability machinery. The flagship is simply the one the census pinned: the beam the examination and the rest of the book lean on hardest. Naming Peterson does not delete the test-and-set. Naming the journal does not delete the disk arm. The ladder is a recall device, not an inventory. It guarantees one thing: the biggest idea in each chapter is never more than one breath away.',
  },
  {
    kind: 'figure',
    caption: 'The one-page ladder. Ten rungs in book order. Each rung carries its flagship mechanism and its arc station: ch.1 the mode bit and the trap census (boot); ch.2 fork/exec/wait and the PCB census (process); ch.3 the Gantt trace and the criteria panel (schedule); ch.4 Peterson/semaphores/monitors (synchronize); ch.5 the four conditions and the Banker walk (deadlock); ch.6 the page-table walk and the TLB arithmetic (memory); ch.7 the inode reach ladder and the journal replay (file); ch.8 the single tree and the permissions arithmetic (practice); ch.9 the access matrix and the hypervisor ladder (guard); ch.10 — highlighted — the synthesis itself (synthesis). The band beneath states the census: ten chapters, ten flagship mechanisms, ten arc stations.',
    svg: os101LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder as a spine, not a list — each rung assumes the rung above it. It is like a tower of blocks: each block needs the block under it to stay up. There is nothing to protect until the mode bit exists. So ch.1 comes first, and protection is a latecomer at ch.9. There is nothing to schedule until processes exist — ch.2 before ch.3. And there is nothing to deadlock until processes hold locks — ch.4 before ch.5. Paging presumes processes to own the pages. Files presume memory to cache their blocks in. The single tree and its permission bits presume files to arrange. The access matrix and the hypervisor presume objects and processes to relate. So the order is logical necessity first, and authorial chronology second.',
  },
  {
    kind: 'para',
    text: 'And the ladder reads in both directions. Downward it is construction: each station adds one capability to the machine beneath it. Upward it is justification. Ask why the guard exists, and the answer lives two rungs down — processes and objects to relate. Ask why files journal, and the answer lives a rung down — durable names need crash-safe writes. Ask why processes exist at all, and the answer lives at the bottom — the mode bit needs something to contain. A syllabus you can only read downward is a list. A syllabus that survives being read upward is a machine. Hold both readings — the examination tests both.',
  },
  {
    kind: 'table',
    caption: 'The one-page ladder — ten chapters, ten flagship mechanisms, ten arc stations. Read down for construction, up for justification.',
    head: ['rung', 'chapter', 'flagship mechanism', 'arc station'],
    rows: [
      ['ch.1', 'What an Operating System Is', 'the mode bit and the trap census', 'boot'],
      ['ch.2', 'Processes and Threads', 'fork/exec/wait and the PCB census', 'process'],
      ['ch.3', 'CPU Scheduling', 'the Gantt trace and the criteria panel', 'schedule'],
      ['ch.4', 'Synchronization', 'Peterson/semaphores/monitors', 'synchronize'],
      ['ch.5', 'Deadlocks', 'the four conditions and the Banker walk', 'deadlock'],
      ['ch.6', 'Memory Management', 'the page-table walk and the TLB arithmetic', 'memory'],
      ['ch.7', 'File Systems and I/O', 'the inode reach ladder and the journal replay', 'file'],
      ['ch.8', 'The Linux Practice Pole', 'the single tree and the permissions arithmetic', 'practice'],
      ['ch.9', 'Protection, Security and Virtual Machines', 'the access matrix and the hypervisor ladder', 'guard'],
      ['ch.10', 'The Synthesis and the Doorstep', 'the synthesis itself', 'synthesis'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the ladder aloud.',
    steps: [
      'Take the first rung and say it whole: ch.1, What an Operating System Is — the mode bit and the trap census — station boot. The machine comes up privileged. It counts its traps. Then it pulls the ladder up behind it, so nothing unprivileged can climb back up.',
      'So, rung two: ch.2, Processes and Threads — fork/exec/wait and the PCB census — station process. A birth with fork(), a change of clothes with exec(), and a reaping with wait() — with a control block holding the whole story.',
      'Now, rung three: ch.3, CPU Scheduling — the Gantt trace and the criteria panel — station schedule. The trace draws where the time went. The panel judges it — waiting time, turnaround time, response time.',
      'Now, rungs four and five together: ch.4, Synchronization — Peterson/semaphores/monitors — station synchronize; ch.5, Deadlocks — the four conditions and the Banker walk — station deadlock. First the lock. Then the sickness the lock can catch. Then the physician who walks the tables.',
      'Check rungs six and seven: ch.6, Memory Management — the page-table walk and the TLB arithmetic — station memory; ch.7, File Systems and I/O — the inode reach ladder and the journal replay — station file. An address becomes a page. A page becomes a block. A block becomes a file — and the journal makes the file survive the crash.',
      'Hence the last three rungs: ch.8, The Linux Practice Pole — the single tree and the permissions arithmetic — station practice; ch.9, Protection, Security and Virtual Machines — the access matrix and the hypervisor ladder — station guard; ch.10, The Synthesis and the Doorstep — the synthesis itself — station synthesis. Said aloud, the ladder is the arc, and the arc is the book.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the syllabus on one page',
    text: 'The examination ledger for this book names two live lines: "Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication", and "Virtual machines: types and implementations, virtualization". This lesson serves both from inside the ladder. The guard station is the protection-and-access-matrix ground. The hypervisor ladder is the virtual-machines ground. You crossed both in chapter 9, and the ladder keeps both one glance away. The larger service is the whole rung set: an operating-systems paper can only ask about stations of this ladder. So the ladder is the syllabus on one page. From here on, revision is walking the ladder — not paging the book.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'synthesis', def: 'the putting-together a final chapter performs — the parts built earlier are shown again as one machine, delivering a map, a proof of coherence, and a doorstep.' },
      { term: 'flagship mechanism', def: 'the one load-bearing engine each chapter of this book installed — the mode bit, the PCB census, the Gantt trace, and so on — a thing you can name in one breath.' },
      { term: 'the one-page ladder', def: 'the ten chapters in book order, each with its flagship mechanism and its arc station beside it — the whole book resting on one page.' },
      { term: 'the arc', def: 'the machine’s own working order — ten stations, pinned: boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.' },
      { term: 'echo', def: 'the case-study relation: a mechanism this book built showing up again in a living system under a different name — the PCB echoing as the process descriptor task_struct.' },
      { term: 'case study', def: 'a complete, real system taken as the testing ground for concepts — here Linux, mapped station by station onto this book’s arc.' },
    ],
  },
  { kind: 'heading', text: 'The Arc Walked' },
  {
    kind: 'para',
    text: 'The ladder gives you the machine in book order; the arc gives you the machine in working order. And the census is pinned: TEN stations, boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis, from the machine’s first tap to the manager managed. The two orders are the same order. Can you guess why? Because each engine was taught exactly when the machine needed it next. That match is the deepest structural fact this book has to teach. The chapter order made teaching sense — each engine arrived exactly when it had something to work on. And that same order is the one the machine follows when it comes alive and when it serves a command. The arc is not a metaphor laid over the book after the fact. It is the book’s own spine — walked instead of built.',
  },
  {
    kind: 'para',
    text: 'To make the arc breathe, walk one command through it, all the way, keystroke to disk. Keep our small transaction shop: a terminal by the till, a ledger the shop cannot afford to lose, and an operator who types one line at the prompt — note add "close the till" — and presses Enter. One little line — and ten stations ahead. Walk it with us. That single, unremarkable line will cross every station of the arc. The boot that made the prompt possible. The fork and exec that turned the keystroke into a process. The scheduler’s segment on the trace. The mutex on the ledger. The ordering discipline that keeps the locks safe. The pages that carry the code. The inode and journal that make the write durable. The tree and permission bits that admit it. The matrix row that bounds it. And, at the very end, this page — the synthesis that names the whole walk.',
  },
  {
    kind: 'para',
    text: 'Treat the arc as an ownership map rather than a pipeline diagram. Every mechanism the walk touches belongs to exactly one station — the chapter that installed it — and the arc’s order says who owns what. The trap is boot’s. The control block is process’s. The trace is schedule’s. The mutex is synchronize’s. The four conditions are deadlock’s. The page walk is memory’s. The inode and journal are file’s. The tree and the permission bits are practice’s. The matrix row is guard’s. The naming of the whole walk is synthesis’s. Ownership is what lets ten stations cover one command without gaps: if a mechanism is working, some station owns it. If no station owns it, the machine is not doing it.',
  },
  {
    kind: 'figure',
    caption: 'The arc walk. One command — note add "close the till" — travels the ten stations. Boot: firmware hands off, the kernel rises in kernel mode, the shell appears. Process: the shell forks a child, the child execs the note tool, a PCB is allocated. Schedule: the scheduler queues the child and the Gantt trace gains a segment. Synchronize: the child takes the ledger’s mutex before the append. Deadlock: lock ordering refuses the circular wait — the four conditions never close. Memory: demand paging pulls the tool’s pages in and the TLB shortens every walk. File: the append reaches the inode and the journal takes the transaction first. Practice: the single tree resolves the path and the permission bits admit the operator. Guard: the child’s domain — uid plus open files — is its row of the matrix. Synthesis: the line lands on disk — the manager managed. The closing band prints the pinned arc census.',
    svg: os101ArcWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the first half. The prompt the operator types at exists because station one finished its work long ago. The firmware handed off. The kernel came up with the mode bit on the manager’s side. The daemons started. The shell appeared. The keystroke itself is station one’s census in miniature — every key press is an interrupt, a trap across the mode boundary, one more crossing of the guarded path. At station two the shell forks a child. The child execs the note tool. And a PCB — identity, state, bookkeeping — is allocated to hold the story. At station three the scheduler accepts the child into the run queue, and the Gantt trace gains one more segment — a segment the criteria panel will later judge. At station four the child takes the ledger’s mutex before appending — the semaphore’s discipline, the monitor’s house. At station five that discipline pays its quiet rent: because the locks are always taken in a fixed order, the circular-wait condition never closes, and the four conditions that make up a deadlock never all hold at once.',
  },
]

// ---------------------------------------------------------------------------
// 101 part part-os101-b.ts
// ---------------------------------------------------------------------------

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
      return `<rect x="24" y="${y}" width="310" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="36" y="${y + 21}" font-size="9.5" font-weight="600" fill="#334155" ${halo} ${F}>${p.tag}</text>
  <text x="36" y="${y + 40}" font-size="10.5" font-weight="600" fill="#1e293b" ${halo} ${F}>${p.mech}</text>
  <line x1="340" y1="${y + 26}" x2="418" y2="${y + 26}" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 424 ${y + 26} L 412 ${y + 22} L 412 ${y + 30} Z" fill="#d97706"/>
  <rect x="426" y="${y}" width="310" height="52" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="438" y="${y + 21}" font-size="10.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>${p.name}</text>
  <text x="438" y="${y + 40}" font-size="9.5" fill="#1e293b" ${halo} ${F}>${p.detail}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 648" role="img" aria-label="The Linux case study. The 1991 census band: development began in 1991 — Linus Torvalds, a small, self-contained kernel for the 80386, the first true 32-bit Intel processor; the first release had NO networking and ran only on 80386-compatible machines. Below, the mapping — the book’s flagship mechanisms on the left, the living system’s names on the right: the mode bit as kernel mode vs user mode; the LKM census as the monolithic kernel plus loadable modules; the PCB as task_struct with fork, exec and clone; the criteria panel as CFS the fair scheduler; Peterson’s protocol as kernel spinlocks and semaphores with the preempt count; the page-table walk as vm_area_struct plus hardware page tables with copy-on-write; the reach ladder and journal replay as the VFS objects and the ext-family journal; the permission bits and access matrix as the protection mask with UID and GID; the hypervisor ladder as kernel virtualization support." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE LINUX CASE STUDY — THE BOOK’S MACHINERY, LINUX’S NAMES</text>

  <!-- the 1991 census band -->
  <rect x="24" y="34" width="712" height="64" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo} ${F}>THE 1991 CENSUS — development began in 1991: Linus Torvalds, a small, self-contained kernel</text>
  <text x="380" y="78" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>for the 80386 — the first true 32-bit Intel processor; the first release had NO networking, and ran only on 80386-compatible machines</text>

  <!-- column headers -->
  <text x="179" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>THE BOOK BUILT</text>
  <text x="581" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>LINUX CALLS IT</text>

  ${rows}
</svg>`
}

export const blocks101b: Block[] = [
  {
    kind: 'para',
    text: 'Walk the second half. At station six the child faults its first instruction, and demand paging answers. The tool’s pages are not pre-loaded — they arrive as they are touched. The page-table walk turns each virtual address into a frame number, and the TLB shortens the walk for every address after the first. At station seven the append becomes a file-system event. The note tool resolves the ledger’s inode. The reach ladder counts off the blocks — direct, then indirect. And the journal takes the transaction BEFORE the blocks are touched, so a crash mid-write leaves recovery a replay instead of a ruin. At station eight the practice pole holds the floor. The single tree resolves the path the tool opened. And the permission bits on the ledger admit the operator’s write — owner, group, world, each read-write-execute. At station nine the guard looks down on the whole walk. The child’s domain — its uid plus the files it holds open — is one row of the access matrix, nothing more. And if this shop ran its till inside a virtual machine, the hypervisor ladder would stand one level above every station at once. At station ten the line lands on the disk platter. The shell reaps the child. The walk is done: ten stations, one command, one machine.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk one command.',
    steps: [
      'Take the command and pin it: note add "close the till" — one line typed at a shell prompt, bound for the ledger on disk. Every station of the arc will touch it.',
      'So, boot and process first: the machine came up in kernel mode and dropped to user mode behind the shell. The shell forks a child. The child execs the note tool. And a PCB is allocated to carry the child’s identity, state and bookkeeping.',
      'Now, schedule and synchronize: the scheduler queues the child — the Gantt trace gains a segment — and when the child runs, it takes the ledger’s mutex, a semaphore wait, before it appends.',
      'Now, deadlock and memory: the fixed lock order denies the circular wait, so the four conditions never close. Meanwhile demand paging brings the tool’s pages in, and the TLB shortens each page-table walk.',
      'Check file, practice and guard: the append climbs the inode reach ladder and the journal takes the transaction first. The single tree resolves the path and the permission bits admit the operator. And the child’s domain — uid plus open files — is its row of the access matrix.',
      'Hence synthesis: the line is durably on disk. The shell reaps the child with wait(). The arc closes — from the machine’s first tap to the manager managed, ten stations, one command, one machine.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The arc is a map, not a stopwatch',
    text: 'Students misread the arc in one reliable way: as a pipeline, visited once, in strict sequence. It is not. A real command interleaves. The permission check happens at open time. The pages fault in throughout the run. The scheduler steps in between every pair of stations. And the journal write overlaps the block writes. The arc’s order is ownership, not timing: each station names the chapter that owns the mechanism being used at that moment. Walk the map in its own order, and you meet every mechanism exactly once, in the order the book installed them. But never claim a real note command executes the stations serially — the examination will happily ask which stations overlap.',
  },
  {
    kind: 'para',
    text: 'Why does the arc end where it ends — at guard, then synthesis? Because protection is the station that makes the other stations survivable. Without the matrix, one misbehaving process undoes the scheduler, the locks, the pager and the journal in a single stray write. The guard is the manager managed from inside — each process bounded by its row. The hypervisor ladder is the same idea one level up — the whole manager bounded by another manager. That is why ch.9 could carry both without strain. And synthesis is the arc’s tenth station for a simple reason: a machine that can be named is a machine that can be carried. The walk you just took is the machine’s whole curriculum, compressed to a command. From the first tap of power to the manager managed: that is the arc’s census, and it is pinned.',
  },
  { kind: 'heading', text: 'The Linux Case Study' },
  {
    kind: 'para',
    text: 'A concept is only fully owned when it survives contact with a complete, real system — where the trade-offs were actually made, under real deadlines, by real engineers, and the result runs on everything from telephones to room-filling supercomputers. That is the case study’s job here, and the system is Linux. The choice is not nostalgia. Linux is a UNIX-family system, descended in spirit from the same lineage this book’s practice pole taught in chapter 8. And — more importantly for us — its kernel implements, in production, essentially every mechanism this book spent nine chapters building. The case study reads the book’s arc onto the living system and counts the echoes. The census that comes back is the payoff of the whole book.',
  },
  {
    kind: 'para',
    text: 'Begin where the system began, with the history census the pins bank. Every system has a birthday, and Linux’s birthday facts are pinned — so learn them exactly. Linux development began in 1991, when Linus Torvalds — a Finnish university student — set out to create a small, self-contained kernel for the 80386 processor: the first true 32-bit processor in Intel’s range of PC-compatible CPUs. Two facts in that census shape everything after. First, the target was a personal-computer processor, not a laboratory minicomputer. So the system grew up squeezing maximal function out of modest hardware — and the instinct never left it. Second, the source was made available freely — at no cost, with minimal distribution restrictions — very early. So the kernel’s history became a collaboration of developers across the Internet, growing from a partial subset of UNIX services toward everything a modern system is expected to provide.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The first release',
    text: 'The first public release was small enough to hold in the head. It had NO networking. It ran only on 80386-compatible Intel processors and PC hardware, with extremely limited device-driver support. The virtual memory subsystem was basic — but it was already honest: shared pages with copy-on-write and protected address spaces were there from the start. The only file system it understood was the Minix file system, the platform the first kernels were cross-developed on. Networking, the wider architectures, the grown-up file systems — all of that came later, milestone by milestone. The census is worth memorising exactly because the gap between that release and today’s system is the whole story of an operating system growing up in public.',
  },
  {
    kind: 'para',
    text: 'Now the design principles, because they decide which echoes you will find. In overall design the system resembles the traditional, non-microkernel UNIX implementations: the kernel is one single **monolithic kernel** — one binary. The stated reason is performance. Everything shares one address space, so a call from one subsystem into another is a cheap C function invocation rather than a message hop between address spaces. And hardware interrupts need no context switch to reach kernel code. The price is the melting pot: core scheduling and virtual memory, the device drivers, the file systems and the networking code all live in the same address space. Modularity survives anyway — through the module discipline below. And the mode boundary is kept absolute. Kernel code runs in the processor’s privileged **kernel mode**, with full access to the machine’s resources. User code runs in **user mode**, with a controlled subset. And no user code is built into this kernel at all.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the KERNEL — the core privileged executive: processes and threads, scheduling, virtual memory, file systems, device drivers, networking. All of it runs in kernel mode.',
      'the SYSTEM LIBRARIES — the standard function layer applications actually call. The C library implements the user-mode side of the system-call interface, plus much functionality that never needs kernel privilege at all.',
      'the SYSTEM UTILITIES — the specialised management programs: one-shot tools that initialise and configure the system, and the daemons that run permanently — answering network connections, accepting logons, updating logs.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Kernel, system, distribution',
    text: 'Keep the three layers distinct, because the examination enjoys blurring them. The KERNEL is the original piece at the centre — the privileged executive that manages all system resources and interacts directly with the hardware. The Linux SYSTEM adds the supporting software around the kernel — much of it shared with the wider UNIX world (the BSD tools, the X window system, the GNU project’s compiler and libraries) — which is why "Linux" strictly names a kernel, and the system is a family album. A DISTRIBUTION is the packaged product: the kernel and system plus administrative tools for installation, upgrading and package management. In five-year-old words: the KERNEL is the boss brain that talks straight to the machine’s muscles. The SYSTEM is that boss brain plus all the helper programs around it. A DISTRIBUTION is the whole lunchbox you take home — brain, helpers, and the tools that set everything up. Saying "the Linux kernel has no GUI" and "my Linux laptop has a GUI" are both true, because they talk about different layers.',
  },
  {
    kind: 'para',
    text: 'Here is chapter 1’s structure census, come back as living discipline: the **loadable kernel module** — a piece of kernel code you can plug in and pull out while the system runs. The kernel can load and unload arbitrary sections of kernel code at run time. A module runs in privileged kernel mode — full access to the machine, no less than the kernel itself — and may implement a device driver, a file system, or a networking protocol. The convenience is exactly the one chapter 1 advertised. Without modules, testing a new driver means recompiling, relinking and rebooting the whole kernel. With modules, the driver is compiled alone and loaded into the already-running kernel — and distributed as a module, so users need not rebuild anything. It is like swapping one puzzle piece while the whole picture stays on the wall. A standard minimal kernel can boot with no extra drivers built in, loading them explicitly at startup or on demand. The till’s barcode-scanner driver arrives when the scanner is plugged in, and leaves when it is unplugged.',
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
    note: 'Chapter 1 asked how a monolithic kernel stays modular. Here is the answer as mechanism, not slogan. Notice the two-sided honesty of the symbol table: the kernel exports only what it chooses to export, and the module is accepted only if everything it wants is on that list.',
  },
  {
    kind: 'para',
    text: 'Now the echoes, station by station — and the process station echoes loudest. The PCB of chapter 2 is called, in the living kernel, **task_struct**: a single structure holding exactly the census the chapter taught. Identity: the PID, the credentials, the personality, the namespace. Environment: the argument and environment vectors, inherited from the parent and replaced at exec(). Context: the scheduling context with its saved registers, the accounting, the file table, the signal-handler table, the virtual-memory context. The creation liturgy is chapter 2’s, word for word: fork() creates a process without loading a new program; exec() runs a new program without creating a process; wait() reaps. And the process-versus-thread question gets the cleanest answer in any system. Linux does not distinguish them — it calls both tasks — because clone() takes flags saying which subcontexts the child SHARES: the memory space, the file-system info, the signal handlers, the open files. fork() is simply clone() with the flags set to share nothing. The book’s distinction survives as a flag set; the census survives intact.',
  },
  {
    kind: 'para',
    text: 'The schedule station echoes as the Completely Fair Scheduler — **CFS** — and the echo is a critique of chapter 3’s first engine. The traditional UNIX scheduler this book taught first — fixed time slices, boosted or penalised by priority — is precisely the design CFS replaced. Fair scheduling eliminates fixed slices: if $N$ tasks are runnable, each is afforded a proportion of the processor’s time. Picture $N$ friends sharing one big cookie: everyone gets a fair slice, and a friend with a bigger weight gets a bigger slice. Start from an equal $1/N$, then weight each task’s share by its nice value (smaller nice, higher weight; the default nice leaves the weight unchanged). Two configurable dials bound the policy. The TARGET LATENCY is the interval within which every runnable task must run at least once. The MINIMUM GRANULARITY is the floor beneath which no allotment may sink, however many tasks are runnable — because switch costs paid per allotment would otherwise eat the machine. Above the fair class sit the real-time classes, first-come-first-served and round-robin, where absolute priority outranks fairness. The criteria panel never changed; it simply became policy.',
  },
  {
    kind: 'equation',
    latex: '\\text{allotment}_i \\;\\propto\\; \\frac{w_i}{\\sum_{j} w_j}',
    note: 'The CFS share: with N runnable tasks, task i runs for a slice proportional to its weight over the total weight of all runnable tasks — no fixed quantum appears anywhere in the formula. The target latency and the minimum granularity bound the result, and the nice value sets the weights.',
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
    text: 'The resource stations echo just as loudly. The memory station’s two views are the living system’s own design. Each address space is described logically as a set of regions — vm_area_struct entries with permissions and backing — and physically through the hardware page tables the pager fills on demand. Pages are loaded on demand. Shared pages are copy-on-write. And there is no whole-process swapping at all — paging only, individual pages moving between memory and backing store. The file station echoes as the **virtual file system** — one front door for many file systems. It has four object types: the inode object for a file, the file object for an open file, the superblock object for a mounted file system, and the dentry object for a directory entry. Each carries a function table, so the VFS can call a read without knowing whether the inode belongs to a disk, a network or a purely virtual file system whose contents are computed on demand. And the journal is chapter 7’s replay, running nightly. Transactions are written sequentially to the journal and committed. The journal is then replayed across the real structures. On recovery, committed work is completed and aborted work is undone — the circular-buffer discipline the reach ladder’s chapter called the journal replay.',
  },
  {
    kind: 'para',
    text: 'The guard station closes the census. Authentication in the living system keeps the classical password-plus-salt shape chapter 9 sketched, but its modern discipline is **pluggable authentication modules** — PAM — a shared library any system component can call, with modules loaded on demand per a system-wide configuration. It is the LKM trick, applied to the door itself. Access control is the **protection mask**: every object carries read, write and execute permissions for owner, group and world, adjudicated by UID and GID — chapter 8’s permissions arithmetic, bit for bit. There is one privileged root UID that bypasses the checks. And the setuid mechanism (real against effective identity) lets a program borrow a file owner’s rights for one task. Add the kernel’s virtualization support — one kernel hosting another, the hypervisor ladder’s top rung — and the census is complete: every station of the arc has a row in the living system.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census is the payoff',
    text: 'Stop and notice what the mapping proved. The book did not build a toy and call it a manager. It built — station by station — the actual machinery of one of the most widely deployed kernels in the world, under teaching names. Same machine, different name tags. The mode bit is kernel mode. The PCB is task_struct. The criteria panel is CFS policy. The locks are spinlocks and semaphores. The page walk is the two-view address space. The reach ladder is the VFS inode. The journal replay is the ext-family journal. The permission bits are the protection mask. The hypervisor ladder is kernel virtualization support. That the mapping is this literal is not luck — it is the payoff of the whole book, and the next section states it honestly.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'monolithic kernel', def: 'a kernel built as one binary in one address space — chosen for performance: subsystems cooperate by cheap function invocation, not interprocess messages; the Linux design.' },
      { term: 'loadable kernel module', def: 'a section of kernel code loaded and unloaded at run time; it runs in privileged kernel mode and may implement a device driver, a file system or a network protocol.' },
      { term: 'exported symbol', def: 'a kernel symbol explicitly published in the kernel’s symbol table — the well-defined doorway a module may call through; unexported internals are unreachable, and unresolved references reject the module.' },
      { term: 'task_struct', def: 'the Linux process descriptor — the PCB of the living kernel: identity, environment and context in one structure, one per task.' },
      { term: 'CFS', def: 'the Completely Fair Scheduler — fair scheduling with no fixed slices: N runnable tasks share the processor, each weighted by its nice value, bounded by the target latency and the minimum granularity.' },
      { term: 'virtual file system', def: 'the abstraction layer that lets many file systems — disk, network, virtual — present one face, through the inode, file, superblock and dentry objects and their function tables.' },
      { term: 'protection mask', def: 'the living system’s permissions arithmetic: read, write and execute for owner, group and world, decided by UID and GID, with setuid allowing a borrowed effective identity.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// 101 part part-os101-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.1, part c — the synthesis honesty, the doorstep, quiz, exercises ====================
// Figure builders: THE ECHO PANEL (the book’s mechanisms beside the living system’s names — the
// solution figure for the echo-census exercise) and THE BOOT-TO-GUARD LADDER COUSIN (the ten rungs
// compact — the solution figure for the rebuild-the-ladder exercise).

function os101EchoPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cards = [
    { book: 'the mode bit · ch.1', echo: 'kernel mode / user mode' },
    { book: 'the PCB census · ch.2', echo: 'task_struct' },
    { book: 'the criteria panel · ch.3', echo: 'CFS — the fair share' },
    { book: 'the journal replay · ch.7', echo: 'the ext-family journal' },
    { book: 'the permissions arithmetic · ch.8', echo: 'the protection mask' },
    { book: 'the hypervisor ladder · ch.9', echo: 'kernel virtualization support' },
  ]
  const panel = cards
    .map((c, i) => {
      const x = 24 + (i % 3) * 243
      const y = 48 + Math.floor(i / 3) * 108
      return `<rect x="${x}" y="${y}" width="226" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="${x + 14}" y="${y + 26}" font-size="10" font-weight="600" fill="#1e293b" ${halo} ${F}>${c.book}</text>
  <line x1="${x + 14}" y1="${y + 44}" x2="${x + 40}" y2="${y + 44}" stroke="#d97706" stroke-width="1.8"/>
  <path d="M ${x + 46} ${y + 44} L ${x + 36} ${y + 40} L ${x + 36} ${y + 48} Z" fill="#d97706"/>
  <text x="${x + 14}" y="${y + 70}" font-size="10.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>${c.echo}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 344" role="img" aria-label="The echo panel: six cards, each pairing one of the book’s mechanisms with the living system’s name for it — the mode bit of chapter 1 as kernel mode against user mode; the PCB census of chapter 2 as task_struct; the criteria panel of chapter 3 as CFS, the fair share; the journal replay of chapter 7 as the ext-family journal; the permissions arithmetic of chapter 8 as the protection mask; the hypervisor ladder of chapter 9 as kernel virtualization support. The bottom band states the synthesis honesty: every mechanism the book built is the living system’s machinery, under different names — the census is the payoff of the whole book." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE ECHO PANEL — THE BOOK’S MECHANISMS, THE LIVING SYSTEM’S NAMES</text>
  ${panel}
  <rect x="24" y="262" width="712" height="64" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="286" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE SYNTHESIS HONESTY — every mechanism the book built is the living system’s machinery</text>
  <text x="380" y="308" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>under different names: the census is the payoff of the whole book — one page, one machine, one arc</text>
</svg>`
}

function os101BootGuardSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rungs = [
    { n: 1, station: 'boot', l1: 'the mode bit', l2: 'the trap census' },
    { n: 2, station: 'process', l1: 'fork/exec/wait', l2: 'the PCB census' },
    { n: 3, station: 'schedule', l1: 'the Gantt trace', l2: 'the criteria panel' },
    { n: 4, station: 'synchronize', l1: 'Peterson/semaphores', l2: 'monitors' },
    { n: 5, station: 'deadlock', l1: 'the four conditions', l2: 'the Banker walk' },
    { n: 6, station: 'memory', l1: 'the page-table walk', l2: 'the TLB arithmetic' },
    { n: 7, station: 'file', l1: 'the inode reach ladder', l2: 'the journal replay' },
    { n: 8, station: 'practice', l1: 'the single tree', l2: 'the permissions arith.' },
    { n: 9, station: 'guard', l1: 'the access matrix', l2: 'the hypervisor ladder' },
    { n: 10, station: 'synthesis', l1: 'the synthesis itself', l2: '— this page' },
  ]
  const chip = (r: { n: number; station: string; l1: string; l2: string }, x: number, y: number) => {
    const last = r.n === 10
    return `<rect x="${x}" y="${y}" width="132" height="72" rx="8" fill="${last ? '#e2e8f0' : '#e2e8f0'}" stroke="${last ? '#7c3aed' : '#2563eb'}" stroke-width="${last ? 1.8 : 1.2}"/>
  <text x="${x + 8}" y="${y + 18}" font-size="10.5" font-weight="700" fill="${last ? '#7c3aed' : '#334155'}" ${halo} ${F}>ch.${r.n} · ${r.station}</text>
  <text x="${x + 8}" y="${y + 37}" font-size="9" fill="#1e293b" ${halo} ${F}>${r.l1}</text>
  <text x="${x + 8}" y="${y + 51}" font-size="9" fill="#1e293b" ${halo} ${F}>${r.l2}</text>`
  }
  const top = rungs.slice(0, 5).map((r, i) => chip(r, 20 + i * 147, 56)).join('\n  ')
  const bottom = rungs
    .slice(5)
    .map((r, i) => chip(r, 608 - i * 147, 176))
    .join('\n  ')
  const topArrows = [167, 314, 461, 608]
    .map(
      (x) => `<line x1="${x - 12}" y1="92" x2="${x - 2}" y2="92" stroke="#d97706" stroke-width="1.8"/>
  <path d="M ${x} 92 L ${x - 8} 88 L ${x - 8} 96 Z" fill="#d97706"/>`,
    )
    .join('\n  ')
  const bottomArrows = [608, 461, 314, 167]
    .map(
      (x) => `<line x1="${x - 2}" y1="212" x2="${x - 12}" y2="212" stroke="#d97706" stroke-width="1.8"/>
  <path d="M ${x - 14} 212 L ${x - 6} 208 L ${x - 6} 216 Z" fill="#d97706"/>`,
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 316" role="img" aria-label="The boot-to-synthesis ladder cousin: ten chips in a snake — chapters 1 to 5 left to right on the top row, then the walk turns and chapters 6 to 10 run right to left on the bottom row. Chapter 1 boot — the mode bit and the trap census. Chapter 2 process — fork/exec/wait and the PCB census. Chapter 3 schedule — the Gantt trace and the criteria panel. Chapter 4 synchronize — Peterson/semaphores and monitors. Chapter 5 deadlock — the four conditions and the Banker walk. Chapter 6 memory — the page-table walk and the TLB arithmetic. Chapter 7 file — the inode reach ladder and the journal replay. Chapter 8 practice — the single tree and the permissions arithmetic. Chapter 9 guard — the access matrix and the hypervisor ladder. Chapter 10 synthesis — the synthesis itself, highlighted. The bottom band prints the order as the pinned arc." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE LADDER COUSIN — BOOT TO SYNTHESIS, TEN RUNGS</text>
  ${top}
  ${topArrows}
  <line x1="674" y1="128" x2="674" y2="166" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 674 172 L 668 160 L 680 160 Z" fill="#d97706"/>
  ${bottom}
  ${bottomArrows}
  <rect x="24" y="258" width="712" height="40" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="283" text-anchor="middle" font-size="9.5" font-weight="600" fill="#7c3aed" ${halo} ${F}>THE ORDER IS THE ARC — boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis</text>
</svg>`
}

export const blocks101c: Block[] = [
  { kind: 'heading', text: 'The Synthesis Honesty' },
  {
    kind: 'para',
    text: 'Say the honesty plainly, because it is the chapter’s thesis and the book’s last lesson: every mechanism this book built IS the living system’s actual machinery, under different names. Here is a tiny game: point at any engine in this book, and this lesson will hand you its living name. That is not a compliment the chapter pays Linux. It is a verification Linux pays the book. When chapter 2 taught you the PCB census, it was teaching the fields of a structure that exists — task_struct, with identity, environment and context exactly as censused. When chapter 7 replayed a journal, it was rehearsing the recovery logic the ext family runs after every crash. When chapter 8 did the permissions arithmetic — read, write, execute against owner, group, world — it was teaching you to read a protection mask, bit for bit. The book’s diagrams were never cartoons of a machine. They were portraits of one, drawn from a slightly kinder angle.',
  },
  {
    kind: 'para',
    text: 'Honesty also means naming where the echo is a renaming rather than a transcription. Peterson’s two-process protocol does not run, verbatim, inside the kernel. The kernel’s own primitives are spinlocks and semaphores, with the preempt count deciding when the kernel itself may be interrupted and the top-half/bottom-half split dividing interrupt work — the same discipline (mutual exclusion, progress, bounded waiting) in different clothes. The Banker’s walk is an admission analysis, not a nightly kernel routine — it is the examination’s instrument, and lesson 10.2 reprices it cold. What survives every renaming is the invariant: the question each chapter answered is the question the living system answers, and the mechanism it built is the mechanism the living system implements or bounds. Renaming a discipline is not weakening it. It is evidence the discipline was general enough to survive contact with production.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One page, one machine, one arc',
    text: 'The synthesis, compressed to its smallest honest form. ONE PAGE — the ladder: ten rungs, every flagship named. ONE MACHINE — the arc: ten stations in working order, each rung load-bearing for the rungs above it. ONE ARC — a single command walks the page from keystroke to disk, and every station it crosses is a chapter you have already passed. The recall standard this page sets is the standard the examination sets too: any station, quizzed cold, must be nameable in one breath.',
  },
  {
    kind: 'para',
    text: 'Use the page the way revisers use a map. Cover the mechanism column of the ladder and recite it from the chapter names. Cover the chapter names and recite them from the mechanisms. Read the arc aloud until the order is reflex rather than recall. The ladder is also a triage device: an operating-systems question can only live at one of the ten stations. So the moment a question names its subject — a wait, a lock, a page, an inode, a mask — you already know which station owns it and which chapter’s engine to run. Half of examination speed is knowing where you are. The ladder is the compass, and unlike most compasses it fits on one page.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The book closes the way the machine boots: deliberately, and in order. One page — the ladder, ten rungs, every flagship named. One machine — the arc, ten stations, one command walked end to end. One arc that turned out to be the chapter order all along. And one honesty: the machine is real. It is running, this minute, on telephones and room-filling supercomputers alike, and its names for your mechanisms are the case study you have just read. The manager this book set out to introduce — the thing that turns a power button into a working machine — is now a colleague: you know its stations, its engines, its census numbers and its living name.',
  },
  {
    kind: 'para',
    text: 'Two doors stand open from this page, and the unit walks through both. Lesson 10.2 reprices the craft. The four numerical engines the examination loves — the Gantt trace, the Banker walk, the fault arithmetic, the fork counting — return on fresh numbers: cold, timed, at gate level. There the ladder stops being a map and becomes a workshop. Lesson 10.3 opens the doorsteps proper. The manager meets the network in Distributed Systems, and is rented at scale in Cloud Computing — and the IaaS/PaaS/SaaS theory belongs to the Cloud Computing book on this shelf, a cross-reference this book declares rather than duplicates. A finished book that pretends to be the whole subject would be lying twice. This one points at the next volumes and hands you the ladder on the way out.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What this lesson served on the syllabus line',
    text: 'Close the ledger honestly. This lesson served the whole arc as revision — the syllabus’s operating-systems line on one page. It served the "Security: protection, access matrix" ground again at the guard station. It served the "Virtual machines: types and implementations, virtualization" ground at the hypervisor rung. And it served the standard closing question of every systems examination and interview — name the mechanism, then name it in the living kernel. The ladder is the answer key to all four asks, and the echo census is the evidence.',
  },
  {
    kind: 'para',
    text: 'One page, then. Fold it and keep it: boot is the mode bit, process is the PCB, schedule is the Gantt trace, synchronize is the semaphore, deadlock is the Banker, memory is the page walk, file is the inode, practice is the tree, guard is the matrix — and synthesis is the page itself. The next lesson prices this craft cold, on fresh numbers, against the clock. Bring the ladder.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The Linux history census. Which statement is the verified one?',
        options: [
          'Development began in 1991: Linus Torvalds, a Finnish university student, creating a small, self-contained kernel for the 80386 — the first true 32-bit Intel processor — and the first release had NO networking.',
          'Development began in 1991, but the first release already shipped full networking — the project began life as a network file server.',
          'Development began in 1991, for the 80386 — but the 80386 was not a 32-bit processor, so the kernel’s 32-bit memory model arrived only with later processors.',
          'Development began in 1991, and the first release ran on many architectures at once — SPARC, Alpha and MIPS support from day one.',
          'Development began in 1991, but as a microkernel: user-mode servers implemented the file system and the drivers from the very first release.',
        ],
        answer: 0,
        explain: 'The pinned census: development began in 1991, when Linus Torvalds began creating a small, self-contained kernel for the 80386 — the first true 32-bit Intel processor in the PC-compatible range — and the first release had NO networking. Option 1 fails on the release: the first release had no networking at all; networking arrived only with a later milestone, and it was among that milestone’s biggest new features. Option 2 fails on the processor: the 80386 was the first TRUE 32-BIT Intel processor — its 32-bitness is precisely why it was the chosen target. Option 3 fails on portability: the first release ran only on 80386-compatible Intel processors and PC hardware — the other architectures were integrated later, not from day one. Option 4 fails on the architecture: the kernel is a single, monolithic binary in one address space, with loadable modules for modularity — not a microkernel with user-mode servers.',
      },
      {
        q: 'Which option pairs chapters with their flagship mechanisms correctly?',
        options: [
          'ch.2 — the four conditions and the Banker walk; ch.4 — the mode bit and the trap census; ch.6 — the access matrix and the hypervisor ladder.',
          'ch.1 — the mode bit and the trap census; ch.2 — fork/exec/wait and the PCB census; ch.3 — the Gantt trace and the criteria panel.',
          'ch.5 — the page-table walk and the TLB arithmetic; ch.7 — the single tree and the permissions arithmetic; ch.8 — the inode reach ladder and the journal replay.',
          'ch.4 — the four conditions and the Banker walk; ch.5 — Peterson/semaphores/monitors; ch.9 — the page-table walk and the TLB arithmetic.',
          'ch.6 — the journal replay; ch.8 — the hypervisor ladder; ch.10 — the single tree and the permissions arithmetic.',
        ],
        answer: 1,
        explain: 'The one-page ladder pins the pairings: ch.1 the mode bit and the trap census; ch.2 fork/exec/wait and the PCB census; ch.3 the Gantt trace and the criteria panel — option 1 restates the first three rungs exactly. Option 0 misassigns three rungs: the four conditions and the Banker walk are ch.5’s flagship, the mode bit and trap census are ch.1’s, and the access matrix and hypervisor ladder are ch.9’s. Option 2 is off by one station throughout: the page-table walk and TLB arithmetic are ch.6’s, the single tree and permissions arithmetic are ch.8’s, and the inode reach ladder and journal replay are ch.7’s. Option 3 swaps the lock pair: Peterson/semaphores/monitors is ch.4’s engine, while the four conditions and the Banker walk belong to ch.5 — and ch.9’s flagship is the matrix and the hypervisor, not the page walk. Option 4 fails on all three counts: the journal replay is ch.7’s, the hypervisor ladder is ch.9’s, and the single tree and permissions arithmetic are ch.8’s — ch.10’s flagship is the synthesis itself.',
      },
      {
        q: 'The arc census: which is the correct order of the ten stations?',
        options: [
          'boot → process → memory → schedule → synchronize → deadlock → file → practice → guard → synthesis.',
          'boot → schedule → process → synchronize → deadlock → memory → file → practice → guard → synthesis.',
          'process → boot → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.',
          'boot → process → schedule → synchronize → memory → deadlock → file → practice → guard → synthesis.',
          'boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.',
        ],
        answer: 4,
        explain: 'The pinned arc is boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis — option 4, from the machine’s first tap to the manager managed. Option 0 fails in the early middle: memory cannot precede schedule — pages belong to processes, a process must be queued and run before its pages fault, and the memory station owns the page-table walk that serves running code. Option 1 fails at the second step: you cannot schedule before a process exists — the scheduler’s queue is a queue of processes, so boot hands over to process, and only then to schedule. Option 2 fails at the very first step: nothing precedes boot — the machine’s first tap is the arc’s first station, and a process cannot exist before the machine that runs it. Option 3 swaps the middle pair: deadlock follows synchronization, not memory — the four conditions require processes already holding locks, and locks are the synchronize station’s machinery; the Banker walk presumes the semaphore.',
      },
      {
        q: 'What is the discipline of the Completely Fair Scheduler (CFS)?',
        options: [
          'Every task receives a fixed time slice, boosted or penalised by its priority — the traditional UNIX design, retained unchanged.',
          'Tasks run first-come, first-served until they exit or block — the ready queue is never reordered.',
          'One queue is serviced round-robin, every task receiving an identical fixed quantum regardless of how many tasks are runnable.',
          'No fixed time slices: with N tasks runnable, each is afforded its share of the processor — weighted by its nice value, bounded below by a minimum granularity — so allotments shrink and grow with the load.',
          'A lottery: every task holds tickets, and a random draw decides who runs next — fairness emerges from the odds.',
        ],
        answer: 3,
        explain: 'CFS is fair scheduling: it eliminates fixed time slices — with N runnable tasks each is afforded its proportion of the processor, weighted by nice value, with the target latency bounding the interval in which every runnable task must run at least once and the minimum granularity flooring each allotment so switching costs never dominate as the run queue grows. Option 0 names the traditional fixed-slice UNIX scheduler — the very design CFS was created to replace. Option 1 confuses the fair policy with a real-time class: first-come-first-served is one of the real-time policies, where absolute priority outranks fairness. Option 2 makes the twin mistake — round-robin is the other real-time class, and identical fixed quanta regardless of load are exactly what fair scheduling abolished. Option 4 names lottery scheduling, a different design in which fairness is statistical rather than proportional — not the living kernel’s fair policy.',
      },
      {
        q: 'A loadable kernel module asks to join the running kernel. What does the discipline require before it is accepted?',
        options: [
          'Nothing but a reboot: the module is linked into the kernel image, and the machine restarts with the new kernel.',
          'The module is copied in verbatim and its symbols are resolved lazily, on first use — an unresolved reference surfaces as a crash later.',
          'The loader reserves kernel memory, resolves the module’s unresolved references against the kernel’s exported symbol table — rejecting the module if any reference cannot be resolved — and only then is it copied in, its startup routine registering its functionality in the kernel’s tables.',
          'The module is loaded into user memory and runs in user mode, communicating with the kernel through ordinary interprocess communication.',
          'The module is copied in first; registration in the kernel’s driver tables is optional and can be deferred until an administrator runs the registration tool.',
        ],
        answer: 2,
        explain: 'The load discipline is all-or-nothing and it happens in kernel mode: the loader asks the kernel to reserve kernel memory; it scans the module for unresolved references and resolves each against the kernel’s EXPORTED symbol table; it rejects the module outright if any reference cannot be resolved; then the module is copied in, and the kernel calls its startup routine, which registers its functionality — a device driver, a file system, a network protocol, a binary format — in the dynamic tables, with the conflict-resolution mechanism reserving hardware resources against clashes. Option 0 denies the entire point: modules exist precisely so a running kernel need not be rebuilt or rebooted. Option 1 inverts the failure model: resolution happens at load time, and an unresolvable module is REJECTED — the kernel accepts no half-loaded modules. Option 3 misstates the mode: modules run in privileged kernel mode with full access to the machine — which is exactly why the discipline is strict. Option 4 leaves the module an isolated region of memory: until the startup routine registers it, the kernel does not know what functionality it provides — registration is the arrival, not an optional afterthought.',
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
            q: 'Rebuild the one-page ladder from memory. List the ten chapters in book order, each with its flagship mechanism and its arc station.',
            solution: [
              'Take the spine first: the rungs are ordered by dependency — nothing can be protected before the mode bit exists, and nothing scheduled before processes exist. So the ladder runs ch.1 to ch.10, top to bottom.',
              'So, the first rung: ch.1, What an Operating System Is — the mode bit and the trap census — at station boot.',
              'Now, the process block: ch.2, Processes and Threads — fork/exec/wait and the PCB census — at station process; ch.3, CPU Scheduling — the Gantt trace and the criteria panel — at station schedule; ch.4, Synchronization — Peterson/semaphores/monitors — at station synchronize; ch.5, Deadlocks — the four conditions and the Banker walk — at station deadlock.',
              'Check the resource block: ch.6, Memory Management — the page-table walk and the TLB arithmetic — at station memory; ch.7, File Systems and I/O — the inode reach ladder and the journal replay — at station file.',
              'Now, the last three rungs: ch.8, The Linux Practice Pole — the single tree and the permissions arithmetic — at station practice; ch.9, Protection, Security and Virtual Machines — the access matrix and the hypervisor ladder — at station guard; ch.10, The Synthesis and the Doorstep — the synthesis itself — at station synthesis.',
              'Hence the ladder closes onto the arc: the chapter order is the station order — boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis — ten rungs, one page, one machine.',
            ],
            answer: 'ten rungs — ch.1 boot (the mode bit and the trap census) through ch.10 synthesis (the synthesis itself); the order is the pinned arc.',
            figures: [
              {
                caption: 'The ladder cousin: the ten rungs from boot to synthesis, each chapter chip carrying its flagship mechanism; the bottom band prints the order as the pinned arc census.',
                svg: os101BootGuardSvg(),
              },
            ],
          },
          {
            q: 'Name the ten arc stations in order, and for each one name the chapter that owns it.',
            solution: [
              'Take the census in one breath, pinned: boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.',
              'So, the first five owners: boot is ch.1 (the mode bit and the trap census); process is ch.2 (fork/exec/wait and the PCB census); schedule is ch.3 (the Gantt trace and the criteria panel); synchronize is ch.4 (Peterson/semaphores/monitors); deadlock is ch.5 (the four conditions and the Banker walk).',
              'Now, the last five owners: memory is ch.6 (the page-table walk and the TLB arithmetic); file is ch.7 (the inode reach ladder and the journal replay); practice is ch.8 (the single tree and the permissions arithmetic); guard is ch.9 (the access matrix and the hypervisor ladder); synthesis is ch.10 (the synthesis itself).',
              'Check the pairing rule: the arc’s station order equals the chapter order. The machine’s working order is the book’s teaching order — which is the structural coincidence the whole synthesis rests on.',
              'Hence each station is a chapter and each chapter a station: ten and ten, no orphans on either side.',
            ],
            answer: 'boot ch.1 · process ch.2 · schedule ch.3 · synchronize ch.4 · deadlock ch.5 · memory ch.6 · file ch.7 · practice ch.8 · guard ch.9 · synthesis ch.10.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'State the Linux history census: the year development began, who began it, the target processor and its big distinction, and what the first release lacked.',
            solution: [
              'Take the year and the author first: Linux development began in 1991, when Linus Torvalds — a Finnish university student — set out to create a small, self-contained kernel.',
              'So, the target: the 80386 processor — the first true 32-bit processor in Intel’s range of PC-compatible CPUs. The 32-bitness is the load-bearing fact.',
              'Now, the first release’s two limits: it had NO networking, and it ran only on 80386-compatible Intel processors and PC hardware.',
              'Check the shape of the claim: a small kernel for a personal-computer processor, with free source that grew a worldwide Internet collaboration — from a partial subset of services toward a full modern system.',
              'Hence the census in one line: 1991 · Linus Torvalds · the 80386 (the first true 32-bit Intel processor) · the first release with no networking, 80386-compatible only.',
            ],
            answer: '1991, Linus Torvalds, the 80386 — the first true 32-bit Intel processor — and a first release with NO networking that ran only on 80386-compatible machines.',
          },
          {
            q: 'Walk a loadable kernel module from request to registration. What must the discipline do before the kernel says yes to the module?',
            solution: [
              'Take the trigger: a process requests a service — a device, a file system, a network protocol — that the kernel does not currently have loaded; the kernel informs the module manager and gives it the chance to load it.',
              'So, the loader — a user-mode utility — asks the kernel to reserve a contiguous area of kernel virtual memory. The kernel returns the address, so the loader can relocate the module’s code there.',
              'Now, the decisive step: the loader scans the module for unresolved references and resolves each against the kernel’s EXPORTED symbol table, substituting real addresses. If any reference cannot be resolved, the module is REJECTED — all-or-nothing, no half-loaded modules.',
              'Then a second call copies the module verbatim into the reserved space and adds the module’s own exported symbols to the kernel’s table, so later modules may link against the newcomer.',
              'Check the arrival: the kernel calls the module’s startup routine, which registers its functionality in the dynamic tables — device drivers (character, block, network), file systems, network protocols, binary formats — while the conflict-resolution mechanism lets the module reserve hardware resources (I/O ports, interrupt lines, DMA channels) against clashes.',
              'Hence the census closes: load on demand, register on arrival, reserve before use, unload when idle — the chapter-1 structure census running as living discipline inside a monolithic kernel.',
            ],
            answer: 'reserve kernel memory, resolve every unresolved reference against the exported symbol table or reject, copy in, then register via the startup routine and reserve hardware resources — all in kernel mode.',
          },
          {
            q: 'The echo census: give the living kernel’s name for each of the book’s mechanisms — the mode bit, the PCB, the criteria panel, the journal replay, the permissions arithmetic, the hypervisor ladder.',
            solution: [
              'Take the mode bit first: the living system calls its two sides kernel mode and user mode — all kernel code runs privileged, and no user code is built into the kernel.',
              'So, the PCB: the process descriptor is task_struct — identity, environment and context, exactly the chapter-2 census, one structure per task.',
              'Now, the criteria panel: the time-sharing policy is the Completely Fair Scheduler — fair scheduling, with N runnable tasks each afforded its weighted share of the processor, bounded by target latency and minimum granularity.',
              'Check the journal replay: the ext-family journal — transactions written sequentially and committed, then replayed across the real structures, with recovery completing committed work and undoing aborted work.',
              'Now, the permissions arithmetic: the protection mask — read, write and execute for owner, group and world, adjudicated by UID and GID, with setuid allowing a borrowed effective identity.',
              'Hence the hypervisor ladder: the kernel’s own virtualization support — one kernel hosting another, the manager managed one level up. The panel closes with the census’s verdict: every mechanism the book built is the living system’s machinery, under different names.',
            ],
            answer: 'kernel mode/user mode · task_struct · CFS · the ext-family journal · the protection mask with UID and GID · kernel virtualization support.',
            figures: [
              {
                caption: 'The echo panel: six of the book’s mechanisms beside the living system’s names — the mode bit, the PCB, the criteria panel, the journal replay, the permissions arithmetic and the hypervisor ladder; the band states the synthesis honesty.',
                svg: os101EchoPanelSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the command note add "close the till" through the arc yourself. Name each of the ten stations it crosses, and the mechanism that station contributes.',
            solution: [
              'Take station 1, boot: the machine came up first — firmware handed off, the kernel rose in kernel mode with the mode bit on the manager’s side, daemons started, the shell appeared. Without this station there is no prompt to type at. And every key press after it is itself a trap across the mode boundary.',
              'So, stations 2 and 3 — process and schedule: the shell forks a child, the child execs the note tool, and a PCB is allocated. The scheduler queues the child, and the Gantt trace gains one more segment for the criteria panel to judge.',
              'Now, stations 4 and 5 — synchronize and deadlock: the child takes the ledger’s mutex before appending — a semaphore wait inside a monitor’s house. And the fixed lock order denies the circular wait, so the four conditions never close.',
              'Now, station 6, memory: demand paging pulls the tool’s pages in as they are touched, the page-table walk turns each virtual address into a frame, and the TLB shortens every walk after the first.',
              'Check stations 7 and 8 — file and practice: the append climbs the inode reach ladder while the journal takes the transaction before the blocks are touched; the single tree resolves the path and the permission bits — owner, group, world — admit the operator’s write.',
              'Check station 9, guard: the child’s domain — its uid plus the files it holds open — is exactly one row of the access matrix, and on a virtualised till the hypervisor ladder would stand one level above the whole walk.',
              'Hence station 10, synthesis: the line is durably on disk, the shell reaps the child with wait(), and the arc closes — from the machine’s first tap to the manager managed, ten stations, one command, one machine.',
            ],
            answer: 'boot the trap census · process fork/exec and the PCB · schedule the trace segment · synchronize the mutex · deadlock the ordering that keeps the four conditions open · memory the page walk · file the inode and journal · practice the tree and the permission bits · guard the matrix row · synthesis the closed arc.',
          },
          {
            q: 'A friend claims the book built a toy: "none of this runs on a real machine." Refute the claim with the echo census. Be honest about where the echo is literal, and where it is a renaming of the discipline.',
            solution: [
              'Take the strongest refutation first: the PCB census is literally a structure in the living kernel — task_struct, holding identity, environment and context exactly as chapter 2 censused them; the book did not invent the census, it discovered one that ships on telephones and room-filling supercomputers alike.',
              'So, extend the literal echoes: the mode bit is kernel mode against user mode; the criteria panel is CFS policy — N runnable tasks sharing the processor; the journal replay is the ext-family journal, committed then replayed, with recovery completing committed work and undoing aborted work; the permissions arithmetic is the protection mask, read/write/execute × owner/group/world, adjudicated by UID and GID; the hypervisor ladder is the kernel’s own virtualization support.',
              'Now, be honest about the renamings: Peterson’s two-process protocol is a teaching instrument. The kernel’s own primitives are spinlocks and semaphores, with the preempt count and the top-half/bottom-half split — which honour the same invariants (mutual exclusion, progress, bounded waiting) that Peterson proved achievable.',
              'Check the second honest renaming: the Banker’s walk is an admission analysis, not a nightly kernel routine — it is the examination’s instrument, repriced cold in lesson 10.2. So claim it as analysis discipline, not as a resident algorithm.',
              'Hence the refutation closes: a toy explains its subject and stops; this book’s every mechanism either runs in the living system or runs in it under different names, and where the name changed the invariant survived — the census is the payoff.',
            ],
            answer: 'literal: task_struct, kernel/user mode, CFS, the ext journal, the protection mask, virtualization support; renamed with the invariant intact: Peterson → spinlocks and semaphores; Banker → the analysis engine of 10.2 — the book built the living machinery under teaching names.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 102 part part-os102-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.2, part a — the craft census opens; the Gantt cousin ====================
// Figure builder: THE GANTT COUSIN — the workload W 10 / X 4 / Y 16 / Z 8 (all arriving at 0),
// FCFS and SJF traces drawn side by side, every wait, turnaround and average priced on the page.

function os102GanttCousinSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const bursts: Record<string, number> = { W: 10, X: 4, Y: 16, Z: 8 }
  const X = (t: number) => 140 + t * 14
  const fcfs = [
    { name: 'W', from: 0, to: 10 },
    { name: 'X', from: 10, to: 14 },
    { name: 'Y', from: 14, to: 30 },
    { name: 'Z', from: 30, to: 38 },
  ]
  const sjf = [
    { name: 'X', from: 0, to: 4 },
    { name: 'Z', from: 4, to: 12 },
    { name: 'W', from: 12, to: 22 },
    { name: 'Y', from: 22, to: 38 },
  ]
  const trace = (y: number, segs: { name: string; from: number; to: number }[]) =>
    segs
      .map(
        (s, i) =>
          `<rect x="${X(s.from)}" y="${y}" width="${(s.to - s.from) * 14}" height="34" fill="${
            i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
          }" stroke="#2563eb" stroke-width="1.4"/>
  <text x="${(X(s.from) + X(s.to)) / 2}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b" ${halo} ${F}>${s.name} · ${bursts[s.name]}</text>`
      )
      .join('\n  ')
  const ticks = (y: number, ts: number[]) =>
    ts
      .map(
        (t) =>
          `<line x1="${X(t)}" y1="${y}" x2="${X(t)}" y2="${y + 5}" stroke="#d97706" stroke-width="1.4"/>
  <text x="${X(t)}" y="${y + 17}" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>${t}</text>`
      )
      .join('\n  ')
  return `<svg viewBox="0 0 760 452" role="img" aria-label="The Gantt cousin: one workload — W burst 10, X burst 4, Y burst 16, Z burst 8, all arriving at 0 — priced under two orders. FCFS runs W, X, Y, Z: waits 0, 10, 14, 30, turnarounds 10, 14, 30, 38, average wait 13.5, average turnaround 23. SJF runs X, Z, W, Y: waits 0, 4, 12, 22, turnarounds 4, 12, 22, 38, average wait 9.5, average turnaround 19. The verdict band: SJF saves 16 wait-seconds, the average-wait gap 4.0." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE GANTT COUSIN — ONE WORKLOAD, TWO TRACES, THE VERDICT PRICED</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the workload — W 10 · X 4 · Y 16 · Z 8 · every burst in seconds, all four processes arriving at 0</text>

  <text x="24" y="74" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>FCFS — first come, first served · order W, X, Y, Z</text>
  ${trace(84, fcfs)}
  ${ticks(118, [0, 10, 14, 30, 38])}
  <text x="406" y="160" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>waits — W 0 · X 10 · Y 14 · Z 30 · total 54 · average 13.5</text>
  <text x="406" y="178" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>turnarounds — W 10 · X 14 · Y 30 · Z 38 · total 92 · average 23</text>

  <text x="24" y="212" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>SJF — shortest job first · order X, Z, W, Y</text>
  ${trace(222, sjf)}
  ${ticks(256, [0, 4, 12, 22, 38])}
  <text x="406" y="298" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>waits — X 0 · Z 4 · W 12 · Y 22 · total 38 · average 9.5</text>
  <text x="406" y="316" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>turnarounds — X 4 · Z 12 · W 22 · Y 38 · total 76 · average 19</text>

  <rect x="24" y="340" width="712" height="104" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="380" y="368" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE VERDICT — SJF SAVES 16 WAIT-SECONDS · THE AVG-WAIT GAP 4.0</text>
  <text x="380" y="392" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>total wait 54 → 38 · average wait 13.5 → 9.5 · average turnaround 23 → 19 — the same four bursts, reordered</text>
  <text x="380" y="416" text-anchor="middle" font-size="10" fill="#334155" ${F}>16 wait-seconds saved across 4 jobs = 4.0 per job — chapter 3’s criteria panel, repriced cold</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 10.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson101: Lesson = {
  id: 'os-manager-on-one-page',
  number: '10.1',
  title: 'The Manager on One Page',
  concepts: [
        'the one-page ladder: ten chapters, each with its flagship mechanism',
    'the arc census: boot to synthesis, ten stations',
    'the Linux case study: 1991, the 80386, the LKM discipline',
    'the echoes: task_struct, the scheduler, the ext journal, the protection masks',
    'the synthesis honesty: the book’s machinery IS the living system’s',
  ],
  objectives: [
        'recite the ten-chapter ladder with its mechanisms',
    'walk one command through every station',
    'narrate the Linux history census',
    'map each book mechanism onto its Linux name',
    'state the payoff of the synthesis',
  ],
  prerequisites: [
        'os-unit-9-completion-review',
    'os-a-linux-boots-the-live-tour',
  ],
  sources: [
        'cs-os-osc10e-ch20',
    'cs-os-osc10e-ch16-18',
  ],
  blocks: [...blocks101a, ...blocks101b, ...blocks101c],
}

