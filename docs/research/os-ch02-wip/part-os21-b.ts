import type { Block } from '../../../src/data/library/types'

function os21TraceWalkSvg(twice = false): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const accent = 'stroke="#ea580c" stroke-width="2" marker-end="url(#os21tw)"'
  const faint = 'stroke="#d97706" stroke-width="1.2" opacity="0.35"'
  const base = `
  <line x1="133" y1="102" x2="258" y2="102" ${faint}/>
  <line x1="338" y1="102" x2="497" y2="102" ${faint}/>
  <path d="M 512.5 69.5 Q 422 30 327.6 74.4" fill="none" ${faint}/>
  <line x1="579.4" y1="132.8" x2="658" y2="202" ${faint}/>
  <line x1="512.1" y1="134.1" x2="449" y2="195" ${faint}/>
  <line x1="392.8" y1="196.4" x2="330" y2="132" ${faint}/>`
  const walkedA = `
  <line x1="133" y1="102" x2="258" y2="102" ${accent}/>
  <line x1="338" y1="102" x2="497" y2="102" ${accent}/>
  <path d="M 512.5 69.5 Q 422 30 327.6 74.4" fill="none" ${accent}/>
  <line x1="579.4" y1="132.8" x2="658" y2="202" ${accent}/>
  <line x1="512.1" y1="134.1" x2="449" y2="195" ${accent}/>
  <line x1="392.8" y1="196.4" x2="330" y2="132" ${accent}/>`
  const walkedB = `
  <line x1="133" y1="102" x2="258" y2="102" ${accent}/>
  <line x1="338" y1="102" x2="497" y2="102" ${accent}/>
  <line x1="579.4" y1="132.8" x2="658" y2="202" ${accent}/>
  <line x1="512.1" y1="134.1" x2="449" y2="195" ${accent}/>
  <line x1="392.8" y1="196.4" x2="330" y2="132" ${accent}/>`
  const badge = (n: number, x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="11" fill="#ea580c"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="600" ${F}>${n}</text>`
  const badgesA = [
    badge(1, 198, 86), badge(2, 380, 86), badge(4, 422, 86), badge(7, 464, 86),
    badge(3, 420, 46), badge(5, 490, 176), badge(6, 349, 174), badge(8, 631, 157),
  ].join('\n  ')
  const badgesB = [
    badge(1, 198, 86), badge(2, 380, 86), badge(5, 422, 86), badge(8, 464, 86),
    badge(3, 510, 157), badge(6, 464, 190), badge(4, 362, 187), badge(7, 333, 157), badge(9, 631, 157),
  ].join('\n  ')
  const title = twice
    ? 'THE TWICE-WAITING TRACE — NINE EVENTS'
    : 'THE FLAGSHIP TRACE — EIGHT EVENTS ON THE DIAGRAM'
  const legend = twice
    ? `<text x="400" y="306" text-anchor="middle" font-size="12" fill="#166534" ${F}>1 admitted · 2 dispatch · 3 I/O wait (open) · 4 completion · 5 dispatch</text>
  <text x="400" y="326" text-anchor="middle" font-size="12" fill="#166534" ${F}>6 I/O wait (read) · 7 completion · 8 dispatch · 9 exit</text>`
    : `<text x="400" y="312" text-anchor="middle" font-size="12" fill="#166534" ${F}>1 admitted · 2 dispatch · 3 interrupt · 4 dispatch · 5 I/O wait · 6 completion · 7 dispatch · 8 exit</text>`
  const vb = twice ? '0 0 800 348' : '0 0 800 334'
  const aria = twice
    ? 'The twice-waiting trace on the five-state diagram: nine numbered events — admitted, dispatched, an I/O wait to open a file, completion, dispatched, a second I/O wait to read from the disk, completion, dispatched again, exit — with the waiting state visited twice at events 3 and 6.'
    : 'The flagship trace walked on the five-state diagram: eight numbered events — admitted, dispatched, preempted by the interrupt, dispatched again, an I/O wait on a read, completion, dispatched a third time, exit — with the accent path marking the walked transitions and the faint arrows the unwalked ones.'
  return `<svg viewBox="${vb}" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os21tw" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <text x="400" y="22" text-anchor="middle" font-size="12.5" fill="#0d9488" font-weight="600" ${F}>${title}</text>
  ${base}
  ${twice ? walkedB : walkedA}
  <circle cx="95" cy="102" r="38" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="95" y="107" text-anchor="middle" font-size="13" fill="#166534" font-weight="600" ${halo} ${F}>new</text>
  <circle cx="300" cy="102" r="38" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="300" y="107" text-anchor="middle" font-size="13" fill="#166534" font-weight="600" ${halo} ${F}>ready</text>
  <circle cx="545" cy="102" r="44" fill="none" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="545" cy="102" r="38" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="545" y="107" text-anchor="middle" font-size="13" fill="#ea580c" font-weight="600" ${halo} ${F}>running</text>
  <circle cx="420" cy="224" r="38" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="420" y="229" text-anchor="middle" font-size="13" fill="#166534" font-weight="600" ${halo} ${F}>waiting</text>
  <circle cx="690" cy="232" r="38" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="690" y="237" text-anchor="middle" font-size="12.5" fill="#166534" font-weight="600" ${halo} ${F}>terminated</text>
  ${twice ? badgesB : badgesA}
  <line x1="60" y1="288" x2="740" y2="288" stroke="#fcd34d" stroke-width="1.2"/>
  ${legend}
</svg>`
}

function os21QueueViewSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const box = (x: number, y: number, name: string, state: string) => `
  <rect x="${x}" y="${y}" width="90" height="46" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="${x + 45}" y="${y + 19}" text-anchor="middle" font-size="13.5" fill="#166534" font-weight="600" ${F}>${name}</text>
  <text x="${x + 45}" y="${y + 36}" text-anchor="middle" font-size="12" fill="#65a30d" ${F}>${state}</text>`
  return `<svg viewBox="0 0 780 352" role="img" aria-label="The queue view: a ready queue as a linked list of four PCBs — tail P7, P5, P3, head P2 — feeding a CPU core that runs P1 and therefore belongs to no queue; a disk device queue holding the two waiting PCBs P6 and P4; and a legend of the three queue events — dispatch, I/O or event wait, I/O or event completion." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os21qv" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <text x="40" y="26" font-size="13" fill="#0d9488" font-weight="600" ${F}>THE QUEUE VIEW — PCBs linked into queues</text>
  <text x="70" y="56" font-size="12.5" fill="#0f766e" font-weight="600" ${F}>ready queue — a linked list of PCBs</text>
  ${box(70, 64, 'P7', 'ready')}
  ${box(190, 64, 'P5', 'ready')}
  ${box(310, 64, 'P3', 'ready')}
  ${box(430, 64, 'P2', 'ready')}
  <line x1="430" y1="87" x2="404" y2="87" stroke="#ea580c" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <line x1="310" y1="87" x2="284" y2="87" stroke="#ea580c" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <line x1="190" y1="87" x2="164" y2="87" stroke="#ea580c" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <text x="115" y="126" text-anchor="middle" font-size="12" fill="#d97706" ${F}>tail</text>
  <text x="475" y="126" text-anchor="middle" font-size="12" fill="#d97706" ${F}>head</text>
  <rect x="610" y="62" width="130" height="50" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text x="675" y="82" text-anchor="middle" font-size="12.5" fill="#166534" font-weight="600" ${F}>CPU core</text>
  <text x="675" y="100" text-anchor="middle" font-size="12.5" fill="#ea580c" font-weight="600" ${F}>running: P1</text>
  <line x1="520" y1="87" x2="606" y2="87" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21qv)"/>
  <text x="565" y="76" text-anchor="middle" font-size="12" fill="#d97706" ${F}>dispatch</text>

  <text x="150" y="200" font-size="12.5" fill="#0f766e" font-weight="600" ${F}>device queue — the disk’s wait queue</text>
  ${box(190, 208, 'P6', 'waiting')}
  ${box(330, 208, 'P4', 'waiting')}
  <line x1="330" y1="231" x2="284" y2="231" stroke="#ea580c" stroke-width="1.6" marker-end="url(#os21qv)"/>
  <text x="235" y="270" text-anchor="middle" font-size="12" fill="#d97706" ${F}>tail</text>
  <text x="375" y="270" text-anchor="middle" font-size="12" fill="#d97706" ${F}>head</text>
  <rect x="600" y="206" width="130" height="50" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="665" y="226" text-anchor="middle" font-size="12.5" fill="#166534" font-weight="600" ${F}>disk device</text>
  <text x="665" y="244" text-anchor="middle" font-size="12" fill="#65a30d" ${F}>devices run slower</text>
  <line x1="420" y1="231" x2="596" y2="231" stroke="#ea580c" stroke-width="1.8" marker-end="url(#os21qv)"/>
  <text x="508" y="222" text-anchor="middle" font-size="12" fill="#d97706" ${F}>serves</text>

  <rect x="40" y="288" width="700" height="56" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="390" y="306" text-anchor="middle" font-size="12" fill="#166534" ${F}>on dispatch — the head PCB leaves the ready queue; the running process belongs to no queue</text>
  <text x="390" y="322" text-anchor="middle" font-size="12" fill="#166534" ${F}>on an I/O or event wait — the PCB is linked into the tail of that device’s queue</text>
  <text x="390" y="338" text-anchor="middle" font-size="12" fill="#166534" ${F}>on I/O or event completion — the PCB is re-linked into the tail of the ready queue</text>
</svg>`
}

export const blocks21b: Block[] = [
  { kind: 'heading', text: 'The Repository: the Process Control Block' },
  {
    kind: 'para',
    text: 'Ask the kernel what a process is and it does not answer with philosophy; it answers with a record. Each process is represented in the operating system by a **process control block** — PCB for short, also called a task control block. The PCB is “the repository for all the data needed to start, or restart, a process,” along with some accounting data. That second clause is doing honest work: some of the record exists to run the process, and some of it exists to bill for it. When section 5 lands on Linux you will meet this record as an actual C structure with a name; first, the general census — eight fields, in the order this book uses everywhere:',
  },
  {
    kind: 'list',
    items: [
      '**process state** — new, ready, running, waiting, terminated; the state census of this lesson lives as a field, not a diagram.',
      '**process number (pid)** — the unique integer that names this process; the handle everything else in the system points at it with.',
      '**program counter** — the address of the next instruction to execute for this process.',
      '**CPU registers** — accumulators, index registers, stack pointers, general-purpose registers, and condition codes; the live values of the machine.',
      '**CPU-scheduling information** — a process priority, pointers to scheduling queues, and any other scheduling parameters.',
      '**memory-management information** — such as the values of the base and limit registers, and the page tables (or segment tables), depending on the memory system.',
      '**accounting information** — the amount of CPU time and real time used, time limits, account numbers, job or process numbers.',
      '**I/O status information** — the list of I/O devices allocated to the process, and the list of open files.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The process control block as a stacked card of eight fields, in census order: process state, process number (pid), program counter, CPU registers, CPU-scheduling information, memory-management information, accounting information, I/O status information. The accent bar marks fields 3 and 4 — the program counter and the CPU registers, the pair saved when an interrupt fires — and the side panels carry the register-save note and the switch-cost honesty.',
    svg: os21PcbPanelSvg(),
  },
  {
    kind: 'para',
    text: 'It is worth pausing on the word *repository*. A process is not its program text — that sits in the file; nor is it the core, which it only borrows. What persists across every state change, every preemption, every wait, is the PCB: the record that says who the process is and where it stands. While the process lives, the PCB is the process as far as the kernel’s data structures are concerned; when the process terminates, the PCB and the resources are deallocated together. “The repository for all the data needed to start, or restart, a process” is a precise sentence, and Illustration 2 makes it concrete.',
  },
  {
    kind: 'para',
    text: 'Two of the eight fields deserve their own spotlight, because they are what an interrupt reads and writes. Along with the program counter, the register contents must be saved when an interrupt occurs, to allow the process to be continued correctly afterward when it is rescheduled to run. Fields 3 and 4 — the program counter and the CPU registers — are the process’s exact position and velocity; the other six say who it is, what it owns, what it may touch, where its memory is, how long it may run, and what it has spent so far. The panel’s note is the register-save note, and it is the mechanical heart of the next paragraph.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Fill the PCB at the moment of the read',
    steps: [
      'Take our flagship process at event 5 of Illustration 1 — the instant it moved into waiting because of a read request. Field 1, process state, reads waiting: the diagram and the record agree.',
      'So, field 2, the process number: this process’s pid — the unique integer by which the kernel, and every other process, will name it from now on.',
      'Now field 3, the program counter: the address of the instruction just after the read request. When the process is dispatched again, execution resumes there — not at the beginning.',
      'Take field 4, the CPU registers: the accumulators, index registers, the stack pointer, the condition codes — the complete register image, frozen at the moment the core was taken away.',
      'So, field 5, CPU-scheduling information: its priority, and the queue pointer that links this PCB into the disk’s device queue. A process in the waiting state is, physically, a PCB linked into a list — section 6 makes that picture exact.',
      'Now field 6, memory-management information: the base and limit values and the page tables that say where this process’s memory is and how far it may reach.',
      'Take field 7, accounting information: the CPU time and real time used so far — the bill up to this instant.',
      'Hence field 8, I/O status information: the devices allocated to the process, and among its open files, the source file being read.',
    ],
    answer:
      'The card is complete: eight fields, one honest sentence of content each. With this record, the system could stop the process now, run a thousand others in the meantime, and later restart it exactly where it left off. That is what repository means.',
  },
  {
    kind: 'para',
    text: 'That restart is not poetry; it is a mechanism, and it has a name. Switching the CPU core to another process requires performing a state save of the current process and a state restore of a different one. This task is the **context switch**: when one occurs, the kernel saves the context of the old process into its PCB — the value of the CPU registers, the process state, the memory-management information — and loads the saved context of the new process scheduled to run. Chapter 1’s mode transitions return here: the interrupt that forces the switch drops the core into kernel mode, and it is inside the kernel that the save and the restore are done. The register file being copied belongs to the hardware — the machine COA describes, built from the gates DLD designed — but the copy’s destination and its purpose are pure operating system.',
  },
  {
    kind: 'para',
    text: 'Now the honesty about cost: context-switch time is pure overhead, because the system does no useful work while switching. Its speed varies from machine to machine — with the memory speed, the number of registers that must be copied, and the existence of special instructions; some processors can load or store all registers with a single instruction, and some provide multiple register sets, so that a switch can be as cheap as changing a pointer to the current register set. A typical switch takes several microseconds. That sounds small until you multiply: a scheduler that switches often buys responsiveness at a measurable price, and how often to pay is a design decision — chapter 3’s, when scheduling’s discipline arrives. Chapter 6 will deepen the memory half of the bill, because preserving one process’s address space while preparing the next one’s is real work too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why an interrupted process is not a dead one',
    text: 'The PCB is what makes preemption survivable. When the timer interrupt rips the core away from a process, the program counter and the register set are saved into fields 3 and 4 of its PCB; when the scheduler brings the process back, the same values are restored and execution continues exactly where it left off. Without that repository, an interrupted process could never be continued correctly afterward — preemption would be execution. This is the quiet miracle under every time-sharing system you have ever used.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The eight-field checklist',
    text: 'The GATE CSE S8 and UGC NET U5 lines ask the PCB as a membership question: which of the following is stored in a process control block? The census is your checklist — state, pid, program counter, registers, CPU-scheduling information, memory-management information, accounting information, I/O status information. Common impostors offered as distractors are items that live elsewhere: the bootstrap loader, a file’s on-disk metadata, the compiler’s symbol table. When in doubt, ask: could the kernel restart this process with only this field’s help? If not, it is not PCB material.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'process control block (PCB)',
        def: 'The per-process repository the kernel keeps — all the data needed to start, or restart, a process, along with some accounting data; also called a task control block.',
      },
      {
        term: 'context switch',
        def: 'The kernel’s act of saving the current process’s context into its PCB and loading another process’s saved context — a state save followed by a state restore.',
      },
      {
        term: 'register-save note',
        def: 'The rule that the program counter and the CPU registers are saved into the PCB when an interrupt occurs, so the process can be continued correctly when it is rescheduled to run.',
      },
    ],
  },
  { kind: 'heading', text: 'The Linux Ground: task_struct, pid, systemd, /proc' },
  {
    kind: 'para',
    text: 'Everything so far has been written in the general voice that operating-systems textbooks use. Linux lets us check that voice against a real machine. On Linux the process control block is a C structure named **task_struct**, defined in the kernel’s include/linux/sched.h. It holds exactly the census you now know — the state of the process, scheduling and memory-management information, the list of open files — plus the family bookkeeping: a pointer to the process’s parent, and lists of its children and its siblings. A process’s parent is the process that created it; its children are any processes it creates; its siblings are children of the same parent. The abstract sentence “the PCB is a repository” is, on this machine, a struct in a header file — and a list of them.',
  },
  {
    kind: 'para',
    text: 'The kernel’s own view is worth one paragraph of its own. Within the Linux kernel, all active processes are represented using a doubly linked list of task_struct, so operations that must visit every process are walks down one list. And the kernel maintains a pointer, named current, to the process executing on the system at this instant — so it always knows whose PCB to bill and whose state to change. When the kernel wants to change the state of the currently running process, a single line does it: current->state = new_state. That one assignment is this lesson’s entire state diagram, executed — a transition fires by writing a field in a task_struct.',
  },
  {
    kind: 'para',
    text: 'Processes are identified by a unique integer, the **pid**, and Linux’s process tree has a root: **systemd**, the system’s initial process, which always has a pid of 1 and is the first user process created when the system boots. Chapter 1’s boot tour ended exactly here — the kernel starts systemd, and everything user-visible grows from it: systemd creates the service processes, such as a login manager, and those in turn create the shells and editors users actually touch. The tree is real bookkeeping, not a metaphor — each task_struct carries its parent pointer, and a walk up the chain from any process reaches pid 1. How children get made — the fork() and exec() calls, and the arithmetic of process trees — is lesson 2.2’s story, and systemd is already planted at its root.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'From System V init to systemd',
    text: 'Traditional UNIX systems rooted their process tree at init — System V init, assigned pid 1, the first process created at boot. Recent Linux distributions have replaced it with systemd, which serves the same role as the system’s initial process but is much more flexible, and can provide more services. The boot tour of chapter 1 ended at this exact spot, and this chapter explains what the handoff means: the kernel starts one user process, and that process becomes the parent that everything else descends from.',
  },
  {
    kind: 'para',
    text: 'Linux also gives the ledger a window you can look through: the **/proc** file system, where each process appears as a directory named by its pid. A read through a process’s window reports what the kernel keeps in its task_struct — the command the task is running, the value of the task’s pid, and the current state of the task. Commands such as ps, which lists complete information for all processes currently active, and pstree, which displays a tree of all the processes in the system, are built on this kind of view. The /proc window is how the census stops being a textbook claim: state, pid, and command are sitting there, one directory per process, readable while the machine runs.',
  },
  {
    kind: 'figure',
    caption: 'The /proc window on a Linux system: one directory per process, named by its pid — 1 for systemd (the initial process at the tree’s root), 8415 logind, 8416 bash, 9204 vim, drawn as a parent chain. Reading one directory reports what task_struct keeps: the command the task is running, its pid, and its current state.',
    svg: os21ProcWindowSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'pid',
        def: 'The unique integer that identifies a process; on Linux it also names the process’s directory in the /proc window.',
      },
      {
        term: 'task_struct',
        def: 'The C structure, defined in the Linux kernel’s include/linux/sched.h, that is the process control block on Linux; all active processes form a doubly linked list of them.',
      },
      {
        term: 'systemd',
        def: 'The Linux system’s initial process — pid 1, the root of the process tree, the first user process created at boot; the successor of System V init, and more flexible than it.',
      },
    ],
  },
]
