import type { Block } from '../../../src/data/library/types'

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
      return `<rect x="${x}" y="${y}" width="226" height="88" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="${x + 14}" y="${y + 26}" font-size="10" font-weight="600" fill="#166534" ${halo} ${F}>${c.book}</text>
  <line x1="${x + 14}" y1="${y + 44}" x2="${x + 40}" y2="${y + 44}" stroke="#d97706" stroke-width="1.8"/>
  <path d="M ${x + 46} ${y + 44} L ${x + 36} ${y + 40} L ${x + 36} ${y + 48} Z" fill="#d97706"/>
  <text x="${x + 14}" y="${y + 70}" font-size="10.5" font-weight="700" fill="#ea580c" ${halo} ${F}>${c.echo}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 344" role="img" aria-label="The echo panel: six cards, each pairing one of the book’s mechanisms with the living system’s name for it — the mode bit of chapter 1 as kernel mode against user mode; the PCB census of chapter 2 as task_struct; the criteria panel of chapter 3 as CFS, the fair share; the journal replay of chapter 7 as the ext-family journal; the permissions arithmetic of chapter 8 as the protection mask; the hypervisor ladder of chapter 9 as kernel virtualization support. The bottom band states the synthesis honesty: every mechanism the book built is the living system’s machinery, under different names — the census is the payoff of the whole book." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE ECHO PANEL — THE BOOK’S MECHANISMS, THE LIVING SYSTEM’S NAMES</text>
  ${panel}
  <rect x="24" y="262" width="712" height="64" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="286" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>THE SYNTHESIS HONESTY — every mechanism the book built is the living system’s machinery</text>
  <text x="380" y="308" text-anchor="middle" font-size="10" fill="#166534" ${F}>under different names: the census is the payoff of the whole book — one page, one machine, one arc</text>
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
    return `<rect x="${x}" y="${y}" width="132" height="72" rx="8" fill="${last ? '#ffedd5' : '#fef3c7'}" stroke="${last ? '#ea580c' : '#16a34a'}" stroke-width="${last ? 1.8 : 1.2}"/>
  <text x="${x + 8}" y="${y + 18}" font-size="10.5" font-weight="700" fill="${last ? '#ea580c' : '#0f766e'}" ${halo} ${F}>ch.${r.n} · ${r.station}</text>
  <text x="${x + 8}" y="${y + 37}" font-size="9" fill="#166534" ${halo} ${F}>${r.l1}</text>
  <text x="${x + 8}" y="${y + 51}" font-size="9" fill="#166534" ${halo} ${F}>${r.l2}</text>`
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
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE LADDER COUSIN — BOOT TO SYNTHESIS, TEN RUNGS</text>
  ${top}
  ${topArrows}
  <line x1="674" y1="128" x2="674" y2="166" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 674 172 L 668 160 L 680 160 Z" fill="#d97706"/>
  ${bottom}
  ${bottomArrows}
  <rect x="24" y="258" width="712" height="40" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="283" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ea580c" ${halo} ${F}>THE ORDER IS THE ARC — boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis</text>
</svg>`
}

export const blocks101c: Block[] = [
  { kind: 'heading', text: 'The Synthesis Honesty' },
  {
    kind: 'para',
    text: 'Say the honesty plainly, because it is the chapter’s thesis and the book’s last lesson: every mechanism this book built IS the living system’s actual machinery, under different names. That is not a compliment the chapter pays Linux; it is a verification Linux pays the book. When chapter 2 taught you the PCB census, it was teaching the fields of a structure that exists — task_struct, with identity, environment and context exactly as censused. When chapter 7 replayed a journal, it was rehearsing the recovery logic the ext family runs after every crash. When chapter 8 did the permissions arithmetic — read, write, execute against owner, group, world — it was teaching you to read a protection mask, bit for bit. The book’s diagrams were never cartoons of a machine; they were portraits of one, drawn from a slightly kinder angle.',
  },
  {
    kind: 'para',
    text: 'Honesty also means naming where the echo is a renaming rather than a transcription. Peterson’s two-process protocol does not run, verbatim, inside the kernel; the kernel’s own primitives are spinlocks and semaphores, with the preempt count deciding when the kernel itself may be interrupted and the top-half/bottom-half split dividing interrupt work — the same discipline (mutual exclusion, progress, bounded waiting) in different clothes. The Banker’s walk is an admission analysis, not a nightly kernel routine — it is the examination’s instrument, and lesson 10.2 reprices it cold. What survives every renaming is the invariant: the question each chapter answered is the question the living system answers, and the mechanism it built is the mechanism the living system implements or bounds. Renaming a discipline is not weakening it; it is evidence the discipline was general enough to survive contact with production.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One page, one machine, one arc',
    text: 'The synthesis, compressed to its smallest honest form. ONE PAGE — the ladder: ten rungs, every flagship named. ONE MACHINE — the arc: ten stations in working order, each rung load-bearing for the rungs above it. ONE ARC — a single command walks the page from keystroke to disk, and every station it crosses is a chapter you have already passed. The recall standard this page sets is the standard the examination sets too: any station, quizzed cold, must be nameable in a breath.',
  },
  {
    kind: 'para',
    text: 'Use the page the way revisers use a map. Cover the mechanism column of the ladder and recite it from the chapter names; cover the chapter names and recite them from the mechanisms; read the arc aloud until the order is reflex rather than recall. The ladder is also a triage device: an operating-systems question can only live at one of the ten stations, so the moment a question names its subject — a wait, a lock, a page, an inode, a mask — you already know which station owns it and which chapter’s engine to run. Half of examination speed is knowing where you are; the ladder is the compass, and unlike most compasses it fits on one page.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The book closes the way the machine boots: deliberately, and in order. One page — the ladder, ten rungs, every flagship named. One machine — the arc, ten stations, one command walked end to end. One arc that turned out to be the chapter order all along. And one honesty: the machine is real — it is running, this minute, on telephones and room-filling supercomputers alike, and its names for your mechanisms are the case study you have just read. The manager this book set out to introduce — the thing that turns a power button into a working machine — is now a colleague: you know its stations, its engines, its census numbers and its living name.',
  },
  {
    kind: 'para',
    text: 'Two doors stand open from this page, and the unit walks through both. Lesson 10.2 reprices the craft: the four numerical engines the examination loves — the Gantt trace, the Banker walk, the fault arithmetic, the fork counting — return on fresh numbers, cold, timed, at gate level; the craft census is where the ladder stops being a map and becomes a workshop. Lesson 10.3 opens the doorsteps proper: the manager meets the network in Distributed Systems, and is rented at scale in Cloud Computing — and the IaaS/PaaS/SaaS theory belongs to the Cloud Computing book on this shelf, a cross-reference this book declares rather than duplicates. A finished book that pretends to be the whole subject would be lying twice; this one points at the next volumes and hands you the ladder on the way out.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What this lesson served on the syllabus line',
    text: 'Close the ledger honestly. This lesson served the whole arc as revision — the syllabus’s operating-systems line on one page; it served the "Security: protection, access matrix" ground again at the guard station; it served the "Virtual machines: types and implementations, virtualization" ground at the hypervisor rung; and it served the standard closing question of every systems examination and interview — name the mechanism, then name it in the living kernel. The ladder is the answer key to all four asks, and the echo census is the evidence.',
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
            q: 'Rebuild the one-page ladder from memory: list the ten chapters in book order, each with its flagship mechanism and its arc station.',
            solution: [
              'Take the spine first: the rungs are ordered by dependency — nothing can be protected before the mode bit exists, nothing scheduled before processes exist — so the ladder runs ch.1 to ch.10, top to bottom.',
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
            q: 'Name the ten arc stations in order, and for each name the chapter that owns it.',
            solution: [
              'Take the census in one breath, pinned: boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.',
              'So, the first five owners: boot is ch.1 (the mode bit and the trap census); process is ch.2 (fork/exec/wait and the PCB census); schedule is ch.3 (the Gantt trace and the criteria panel); synchronize is ch.4 (Peterson/semaphores/monitors); deadlock is ch.5 (the four conditions and the Banker walk).',
              'Now, the last five owners: memory is ch.6 (the page-table walk and the TLB arithmetic); file is ch.7 (the inode reach ladder and the journal replay); practice is ch.8 (the single tree and the permissions arithmetic); guard is ch.9 (the access matrix and the hypervisor ladder); synthesis is ch.10 (the synthesis itself).',
              'Check the pairing rule: the arc’s station order equals the chapter order — the machine’s working order is the book’s teaching order, which is the structural coincidence the whole synthesis rests on.',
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
            q: 'State the Linux history census: the year development began, who began it, the target processor and its distinction, and what the first release lacked.',
            solution: [
              'Take the year and the author first: Linux development began in 1991, when Linus Torvalds — a Finnish university student — set out to create a small, self-contained kernel.',
              'So, the target: the 80386 processor — the first true 32-bit processor in Intel’s range of PC-compatible CPUs; the 32-bitness is the load-bearing fact.',
              'Now, the first release’s two limits: it had NO networking, and it ran only on 80386-compatible Intel processors and PC hardware.',
              'Check the shape of the claim: a small kernel for a personal-computer processor, with free source that grew a worldwide Internet collaboration — from a partial subset of services toward a full modern system.',
              'Hence the census in one line: 1991 · Linus Torvalds · the 80386 (the first true 32-bit Intel processor) · the first release with no networking, 80386-compatible only.',
            ],
            answer: '1991, Linus Torvalds, the 80386 — the first true 32-bit Intel processor — and a first release with NO networking that ran only on 80386-compatible machines.',
          },
          {
            q: 'Walk a loadable kernel module from request to registration: what must the discipline do before the kernel accepts the module?',
            solution: [
              'Take the trigger: a process requests a service — a device, a file system, a network protocol — that the kernel does not currently have loaded; the kernel informs the module manager and gives it the chance to load it.',
              'So, the loader — a user-mode utility — asks the kernel to reserve a contiguous area of kernel virtual memory, and the kernel returns the address so the loader can relocate the module’s code.',
              'Now, the decisive step: the loader scans the module for unresolved references and resolves each against the kernel’s EXPORTED symbol table, substituting real addresses; if any reference cannot be resolved, the module is REJECTED — all-or-nothing, no half-loaded modules.',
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
              'Hence the hypervisor ladder: the kernel’s own virtualization support — one kernel hosting another, the manager managed one level up; the panel closes with the census’s verdict: every mechanism the book built is the living system’s machinery, under different names.',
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
            q: 'Walk the command note add "close the till" through the arc yourself: name each of the ten stations it crosses and the mechanism that station contributes.',
            solution: [
              'Take station 1, boot: the machine came up first — firmware handed off, the kernel rose in kernel mode with the mode bit on the manager’s side, daemons started, the shell appeared; without this station there is no prompt to type at, and every key press after it is itself a trap across the mode boundary.',
              'So, stations 2 and 3 — process and schedule: the shell forks a child, the child execs the note tool, and a PCB is allocated; the scheduler queues the child and the Gantt trace gains one more segment for the criteria panel to judge.',
              'Now, stations 4 and 5 — synchronize and deadlock: the child takes the ledger’s mutex before appending — a semaphore wait inside a monitor’s house — and the fixed lock order denies the circular wait, so the four conditions never close.',
              'Now, station 6, memory: demand paging pulls the tool’s pages in as they are touched, the page-table walk turns each virtual address into a frame, and the TLB shortens every walk after the first.',
              'Check stations 7 and 8 — file and practice: the append climbs the inode reach ladder while the journal takes the transaction before the blocks are touched; the single tree resolves the path and the permission bits — owner, group, world — admit the operator’s write.',
              'Check station 9, guard: the child’s domain — its uid plus the files it holds open — is exactly one row of the access matrix, and on a virtualised till the hypervisor ladder would stand one level above the whole walk.',
              'Hence station 10, synthesis: the line is durably on disk, the shell reaps the child with wait(), and the arc closes — from the machine’s first tap to the manager managed, ten stations, one command, one machine.',
            ],
            answer: 'boot the trap census · process fork/exec and the PCB · schedule the trace segment · synchronize the mutex · deadlock the ordering that keeps the four conditions open · memory the page walk · file the inode and journal · practice the tree and the permission bits · guard the matrix row · synthesis the closed arc.',
          },
          {
            q: 'A friend claims the book built a toy: "none of this runs on a real machine." Refute the claim with the echo census, and be honest about where the echo is literal and where it is a renaming of the discipline.',
            solution: [
              'Take the strongest refutation first: the PCB census is literally a structure in the living kernel — task_struct, holding identity, environment and context exactly as chapter 2 censused them; the book did not invent the census, it discovered one that ships on telephones and room-filling supercomputers alike.',
              'So, extend the literal echoes: the mode bit is kernel mode against user mode; the criteria panel is CFS policy — N runnable tasks sharing the processor; the journal replay is the ext-family journal, committed then replayed, with recovery completing committed work and undoing aborted work; the permissions arithmetic is the protection mask, read/write/execute × owner/group/world, adjudicated by UID and GID; the hypervisor ladder is the kernel’s own virtualization support.',
              'Now, be honest about the renamings: Peterson’s two-process protocol is a teaching instrument — the kernel’s own primitives are spinlocks and semaphores, with the preempt count and the top-half/bottom-half split — which honour the same invariants (mutual exclusion, progress, bounded waiting) that Peterson proved achievable.',
              'Check the second honest renaming: the Banker’s walk is an admission analysis, not a nightly kernel routine — it is the examination’s instrument, repriced cold in lesson 10.2 — so claim it as analysis discipline, not as a resident algorithm.',
              'Hence the refutation closes: a toy explains its subject and stops; this book’s every mechanism either runs in the living system or runs in it under different names, and where the name changed the invariant survived — the census is the payoff.',
            ],
            answer: 'literal: task_struct, kernel/user mode, CFS, the ext journal, the protection mask, virtualization support; renamed with the invariant intact: Peterson → spinlocks and semaphores; Banker → the analysis engine of 10.2 — the book built the living machinery under teaching names.',
          },
        ],
      },
    ],
  },
]
