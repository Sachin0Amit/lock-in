import type { Block } from '../../../src/data/library/types'

function os21ProcWindowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const dirCard = (
    x: number,
    y: number,
    w: number,
    pid: string,
    name: string,
    root: boolean,
  ) => `
  <rect x="${x}" y="${y}" width="${w}" height="44" rx="8" fill="#ffedd5" stroke="${root ? '#ea580c' : '#fcd34d'}" stroke-width="${root ? 1.8 : 1.2}"/>
  <text x="${x + 14}" y="${y + 27}" font-size="13.5" fill="#166534" font-weight="600" ${F}>${pid}/</text>
  <text x="${x + 46}" y="${y + 27}" font-size="12.5" fill="#0f766e" ${F}>${name}</text>`
  return `<svg viewBox="0 0 760 400" role="img" aria-label="The /proc window on a Linux system: a panel of process directories named by pid — 1 for systemd the initial process at the tree’s root, 8415 logind, 8416 bash, 9204 vim, drawn as a parent chain — beside a card showing that reading a directory reports the command the task is running, its pid, and its current state, and a card naming task_struct as the process control block on Linux." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" fill="#0d9488" font-weight="600" ${F}>THE /proc WINDOW — ONE DIRECTORY PER PROCESS</text>

  <rect x="36" y="48" width="330" height="340" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="201" y="74" text-anchor="middle" font-size="14" fill="#166534" font-weight="600" ${F}>/proc</text>
  <text x="201" y="92" text-anchor="middle" font-size="12" fill="#65a30d" ${F}>each process is a directory named by its pid</text>
  ${dirCard(66, 104, 270, '1', 'systemd — the initial process', true)}
  ${dirCard(96, 156, 240, '8415', 'logind', false)}
  ${dirCard(126, 208, 210, '8416', 'bash', false)}
  ${dirCard(156, 260, 180, '9204', 'vim', false)}
  <path d="M 76 148 L 76 178 L 94 178" fill="none" stroke="#d97706" stroke-width="1.2"/>
  <path d="M 106 200 L 106 230 L 124 230" fill="none" stroke="#d97706" stroke-width="1.2"/>
  <path d="M 136 252 L 136 282 L 154 282" fill="none" stroke="#d97706" stroke-width="1.2"/>
  <text transform="rotate(-90 58 214)" x="58" y="214" text-anchor="middle" font-size="12" fill="#d97706" ${F}>parent links</text>
  <text x="201" y="334" text-anchor="middle" font-size="12" fill="#65a30d" ${F}>… a directory for every pid</text>

  <rect x="400" y="48" width="324" height="176" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
  <text x="562" y="74" text-anchor="middle" font-size="12.5" fill="#166534" font-weight="600" ${F}>reading one directory — /proc/9204</text>
  <text x="562" y="98" text-anchor="middle" font-size="12" fill="#166534" ${F}>a read through the window reports:</text>
  <text x="562" y="116" text-anchor="middle" font-size="12" fill="#ea580c" font-weight="600" ${F}>the command the task is running — vim</text>
  <text x="562" y="134" text-anchor="middle" font-size="12" fill="#ea580c" font-weight="600" ${F}>the value of the task’s pid — 9204</text>
  <text x="562" y="152" text-anchor="middle" font-size="12" fill="#ea580c" font-weight="600" ${F}>the current state of the task</text>
  <text x="562" y="178" text-anchor="middle" font-size="12" fill="#0f766e" ${F}>all three live in the task_struct</text>

  <rect x="400" y="244" width="324" height="144" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="562" y="270" text-anchor="middle" font-size="12.5" fill="#166534" font-weight="600" ${F}>task_struct — the PCB on Linux</text>
  <text x="562" y="292" text-anchor="middle" font-size="12" fill="#166534" ${F}>the C structure that represents each process;</text>
  <text x="562" y="310" text-anchor="middle" font-size="12" fill="#166534" ${F}>defined in the kernel’s include/linux/sched.h;</text>
  <text x="562" y="328" text-anchor="middle" font-size="12" fill="#166534" ${F}>all active processes form a doubly linked</text>
  <text x="562" y="346" text-anchor="middle" font-size="12" fill="#166534" ${F}>list of task_struct, and the kernel’s pointer</text>
  <text x="562" y="364" text-anchor="middle" font-size="12" fill="#166534" ${F}>current names the process executing now</text>
</svg>`
}

export const blocks21c: Block[] = [
  { kind: 'heading', text: 'The Queue Preview (and an Honest Boundary)' },
  {
    kind: 'para',
    text: 'The state diagram tracks one process; a machine runs thousands. The bridge between the two views is the queue. As processes enter the system they are put into a **ready queue**, where they wait to execute on a core. The ready queue is generally stored as a linked list: a ready-queue header contains pointers to the first PCB in the list, and each PCB includes a pointer field that points to the next PCB in the queue. The same pattern serves every device: when a running process makes an I/O request to a device such as a disk — and devices run significantly slower than processors — the process is placed in that device’s wait queue, a **device queue**. And before any of that, processes waiting to be admitted into memory sit in the **job pool**. Three waiting rooms, one linked-list shape, and the PCB is the thing being linked — which is why the PCB carries scheduling-queue pointers among its eight fields.',
  },
  {
    kind: 'para',
    text: 'Two officials move processes between these rooms, and we name them here without doing their work. The **long-term scheduler** selects processes from the job pool and admits them into memory — it is the hand behind the admitted transition, and it sets the **degree of multiprogramming**, the number of processes currently in memory. The **short-term scheduler** — the CPU scheduler — selects from among the processes in the ready queue and allocates a core to one of them; it is the hand behind scheduler dispatch, and it must choose extremely often, because an I/O-bound process may execute for only a few milliseconds before it must wait again. Which process each scheduler should pick, how often, and how fairly — that discipline is chapter 3’s subject, and this chapter will not pre-empt it. We are only building the vocabulary the queues hold.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Audit the queues on a single-core machine',
    steps: [
      'Take our own roster on a single-core machine: seven processes in memory. P1 is running — it owns the core. P2, P3, P5 and P7 are ready. P4 and P6 have each requested the disk and are waiting.',
      'So, audit the ready queue: its header points at the first PCB, and the list links P2, P3, P5, P7 — four PCBs in order, each holding a pointer to the next.',
      'Now audit the disk’s device queue: it links P4 and P6 — two PCBs, parked until the disk reports completion.',
      'Take P1, the running process: it is in no queue at all. The core is not a waiting room; a dispatched process has left the line and is executing.',
      'Check the census: four ready plus two waiting plus one running equals seven processes in memory — so the degree of multiprogramming is seven.',
      'Hence the whole system in one sentence: one PCB on the core, four linked in the ready queue, two linked in the disk’s queue — and seven task_structs, if this were Linux.',
    ],
    answer:
      'Ready queue: 4 PCBs. Device queue: 2 PCBs. In no queue: 1 — the running process. Degree of multiprogramming: 7.',
  },
  {
    kind: 'para',
    text: 'Why are some machines’ device queues long and others’ ready queues? Because most processes have one of two honest temperaments. An **I/O-bound** process spends more of its time doing I/O than doing computation — its traces visit the waiting state often and the running state in short bursts. A **CPU-bound** process generates I/O requests infrequently, using more of its time doing computations — it clings to the running state when it can get it. The mix of temperaments shapes every queue’s length, and balancing that mix is, once again, chapter 3’s discipline, not ours. The vocabulary, though, is now yours.',
  },
  {
    kind: 'table',
    caption: 'The queue preview at a glance',
    head: ['Queue', 'Who waits in it', 'Who serves it', 'The transition it feeds'],
    rows: [
      ['ready queue', 'the PCBs of processes ready and waiting for a core', 'the short-term (CPU) scheduler', 'scheduler dispatch: ready → running'],
      ['device queue (one per device)', 'the PCBs waiting on one device’s I/O or event', 'the device itself, reporting completion', 'I/O or event completion: waiting → ready'],
      ['job pool', 'processes waiting to be admitted into memory', 'the long-term scheduler', 'admitted: new → ready'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The boundary is real',
    text: 'This lesson names the ready queue, the device queues, the job pool, and the long-term and short-term schedulers — and then stops, on purpose. Which process the short-term scheduler picks, how long a slice lasts, and how the degree of multiprogramming should be tuned are scheduling questions, and chapter 3 owns them all. Naming the cast here is not staging the play; it is learning who is on stage before the plot starts.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'ready queue',
        def: 'The linked list of PCBs of processes that are ready and waiting to be assigned to a processor core; its header points to the first PCB, and each PCB points to the next.',
      },
      {
        term: 'device queue',
        def: 'The wait queue holding the PCBs of processes waiting on one device — for example, a disk — because devices run significantly slower than processors.',
      },
      {
        term: 'job pool',
        def: 'Where processes wait to be admitted into memory; the long-term scheduler selects from it.',
      },
      {
        term: 'degree of multiprogramming',
        def: 'The number of processes currently in memory.',
      },
      {
        term: 'long-term scheduler',
        def: 'The scheduler that selects processes from the job pool and admits them into memory — the hand behind the admitted transition.',
      },
      {
        term: 'short-term scheduler',
        def: 'The CPU scheduler, which selects from the ready queue and allocates a core to one process — the hand behind scheduler dispatch; its discipline is chapter 3’s.',
      },
    ],
  },
  { kind: 'heading', text: 'Close: the Unit of Currency' },
  {
    kind: 'para',
    text: 'Look back at what this one lesson built, because the rest of the book will spend it. The process — a program in execution — is the manager’s unit of currency. Scheduling (chapter 3) asks which of the ready processes gets the core. Synchronization (chapter 4) asks how processes share without corrupting — the rendezvous where two executions must meet safely, which we name here and do not yet solve. Memory (chapter 6) is laid out and protected per process — the base and limit registers and page tables we filed as PCB field 6. Files (chapter 7) are opened by processes — field 8’s list of open files. Even threads, later in this chapter, are best understood as what a process does with the parts of itself it can share. Every column of the manager’s ledger is priced in the unit this lesson defined.',
  },
  {
    kind: 'para',
    text: 'For the examination lines this book serves — GATE CSE S8 and UGC NET U5 — the repeat marks of this seat are exactly its censuses. Expect the state-transition question: which transitions are legal, what fires each, and which state a process lands in after a described event. A timer expiring is an interrupt, not a wait; a completed read is an I/O or event completion, and it lands the process in ready, not running. Expect the census counts: one entrance and three exits for running; three entrances and one exit for ready; terminated the sink; new the birth. Expect the PCB membership question against the eight-field checklist, and the pair: program the passive file, process the active entity. And expect the single-core law stated as a true-or-false trap — only one process per core at any instant, however many are ready and waiting.',
  },
  {
    kind: 'para',
    text: 'The next lesson turns to birth. We have treated a process as given — admitted, ready, dispatched — but processes are made by other processes: on UNIX and Linux by fork(), which copies, and exec(), which replaces; on Windows by CreateProcess(), which loads. The fork/exec discipline, the arithmetic of process trees, and the wait/exit pairing between parent and child are lesson 2.2’s ground, and systemd — already planted here at the root — will turn out to be the ancestor that started it all. Close this lesson the way you should close any census: a program is a file; a process is that file in motion; the five states are the phases of its motion; the six transitions are the only moves it may make; and the diagram, the PCB, and the queues are the three views the operating system keeps of every process it manages.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement is the honest single-core law?',
        options: [
          'Several processes may be running on one processor core at any instant, provided they time-share politely.',
          'Only one process may be running on a processor core at any instant, and at most one process may be ready at a time.',
          'A multicore processor is treated as a single core, so only one process in the whole machine runs at any instant.',
          'The ready state holds at most one process per core — one to execute and one kept warm in reserve.',
          'Only one process can be running on any processor core at any instant, while many processes may be ready and waiting.',
        ],
        answer: 4,
        explain:
          'Option 4 is the law as banked: one running process per processor core at any instant, and no limit on how many are ready and waiting — which is precisely why the ready and waiting states exist. Option 0 contradicts the law’s first half; a core is not shared politely, it is owned by one process at a time. Option 1 grafts on a false second half: nothing caps the ready population. Option 2 confuses the machine with the core — a multicore system runs one process per core, so several processes truly run at once. Option 3 invents a reserve process that no rule provides for.',
      },
      {
        q: 'A process is executing when the timer interrupt fires and its slice ends. Which transition fires, and between which states?',
        options: [
          'I/O or event wait — running to waiting',
          'interrupt — running to ready',
          'exit — running to terminated',
          'scheduler dispatch — ready to running',
          'I/O or event completion — waiting to ready',
        ],
        answer: 1,
        explain:
          'A timer that ends a slice takes the core away without the process asking for anything: that is the interrupt transition, running to ready — option 1. Option 0 describes the process choosing to wait on an event, which is a request it makes, not something done to it. Option 2 is the process’s own final act; a timer cannot terminate it. Option 3 names the opposite move, made later when the scheduler grants a core to a ready process. Option 4 fires only after an awaited event arrives — a slice expiring is not an event completion.',
      },
      {
        q: 'Which pairing is the honest program-versus-process census?',
        options: [
          'A program is a passive entity — an executable file on disk; a process is an active entity — a program counter plus the resources it holds.',
          'A program is an active entity — a program counter plus resources; a process is a passive entity — an executable file on disk.',
          'A program is a process that has terminated; a process is a program waiting to be loaded into memory.',
          'The two words are synonyms, and operating systems keep both purely for stylistic variety.',
          'A program is only the compiled text section; a process is the program plus a pid, and nothing else differs between them.',
        ],
        answer: 0,
        explain:
          'Option 0 states the pair as banked: the program is the passive file of instructions on disk; the process is that program in motion — a program counter for the next instruction plus the associated resources. Option 1 swaps the adjectives and is wrong in both halves. Option 2 invents a lifecycle relation — termination does not demote a process to a program, and loading is what promotes a program to a process. Option 3 is false: the distinction is structural, not stylistic, and the whole chapter depends on it. Option 4 shrinks the difference to a pid; a process also holds live registers, its own memory sections, open files, and devices.',
      },
      {
        q: 'The kernel switches the core from process P to process Q. What, precisely, happens?',
        options: [
          'Q’s PCB is copied into P’s PCB, so that both processes can resume identically afterward.',
          'P is discarded and Q is created afresh from its executable file, since a suspended process cannot be resumed.',
          'All registers are flushed to disk, then reloaded later from the system’s boot image.',
          'Nothing needs saving, because the PCB mirrors the process’s registers automatically in real time.',
          'P’s context — program counter and registers, with state and memory information — is saved into P’s PCB, and Q’s previously saved context is loaded from Q’s PCB.',
        ],
        answer: 4,
        explain:
          'A context switch is a state save followed by a state restore: the kernel saves P’s current context into P’s PCB and loads Q’s saved context from Q’s PCB, after which Q executes — option 4. Option 0 would erase the very distinction between processes; PCBs are per-process and are never merged. Option 1 describes creation, not switching — resuming is exactly what the saved context makes possible. Option 2 invents a detour through disk; the save lands in the PCB, in memory. Option 3 denies the mechanism: the registers are not mirrored for free — saving them is the work the switch does, which is why switch time is pure overhead.',
      },
      {
        q: 'On a Linux system, which structure is the process control block, and which process sits at the root of the process tree?',
        options: [
          'The PCB is the inode table, and the root process is the bash shell.',
          'The PCB is the page table, and the root process is the kernel’s loader.',
          'The PCB is the C structure task_struct, and the root process is systemd — the system’s initial process, System V init’s successor.',
          'The PCB is a shell variable, and the root process is logind.',
          'The PCB is the /proc directory itself, and the root process is the first user to log in.',
        ],
        answer: 2,
        explain:
          'Option 2 is the Linux ground: task_struct, defined in the kernel’s include/linux/sched.h, is the PCB, and systemd — pid 1, the first user process created at boot, more flexible than the System V init it succeeded — is the tree’s root. Option 0 confuses process records with file-system metadata and seats a mere shell at the root. Option 1 mistakes a memory-management structure for the process record. Option 3 is dimensionally wrong — a variable cannot hold an eight-field record per process. Option 4 inverts the relationship: /proc is a window onto the processes, not the PCB itself, and the tree’s root is fixed at boot, not at login.',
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
            q: 'Walk the flagship trace: a process is admitted, dispatched, preempted by the timer, dispatched again, waits on a read from the disk, the read completes, it is dispatched a third time, and it exits. Name each transition as it fires, and count how many times the process enters the ready state.',
            solution: [
              'Take the creation: when it finishes, the new → ready transition fires, named admitted.',
              'So the first grant of the core: ready → running fires, named scheduler dispatch.',
              'Now the timer interrupt strikes and the slice ends: running → ready fires, named interrupt — the process loses the seat, not its place in line.',
              'Take the second grant: ready → running fires again — scheduler dispatch.',
              'So the read request: running → waiting fires, named I/O or event wait.',
              'Now the disk finishes: waiting → ready fires, named I/O or event completion.',
              'Take the third grant: ready → running fires — scheduler dispatch.',
              'Hence the final instruction: running → terminated fires, named exit.',
              'Check the count: the process entered ready three times — after admitted, after the interrupt, and after the event completion.',
            ],
            answer:
              'Eight transitions fire in order: admitted, scheduler dispatch, interrupt, scheduler dispatch, I/O or event wait, I/O or event completion, scheduler dispatch, exit. Ready is entered 3 times, running 3 times, waiting once.',
            figures: [
              {
                caption:
                  'The flagship trace walked on the five-state diagram, eight events numbered: 1 admitted, 2 scheduler dispatch, 3 interrupt (the arc above), 4 scheduler dispatch, 5 I/O or event wait, 6 I/O or event completion, 7 scheduler dispatch, 8 exit. The faint arrows are the unwalked transitions; the accent path is this one process’s biography.',
                svg: os21TraceWalkSvg(),
              },
            ],
          },
          {
            q: 'The degree census. (a) How many transitions leave the running state, and what are their names? (b) How many transitions enter the ready state, and what are their names? (c) Which state has no outgoing transition, and which state cannot be entered from any other state?',
            solution: [
              'Take the six-transition census and sort it by state. Leaving running: interrupt (running → ready), exit (running → terminated), and I/O or event wait (running → waiting).',
              'So that is 3 exits from running — against only 1 entrance, scheduler dispatch (ready → running).',
              'Now collect ready’s entrances: admitted (new → ready), interrupt (running → ready), and I/O or event completion (waiting → ready) — 3 entrances, against 1 exit, scheduler dispatch.',
              'Check the ends of the biography: terminated has no outgoing transition at all — it is a sink; and new has no incoming transition from another state — only creation enters it, so it is a birth.',
              'Hence the totals: running — 1 entrance, 3 exits; ready — 3 entrances, 1 exit; waiting — 1 in, 1 out; new — 1 out; terminated — 1 in. Six transitions in all.',
            ],
            answer:
              '(a) 3 exits from running — interrupt, exit, I/O or event wait. (b) 3 entrances to ready — admitted, interrupt, I/O or event completion. (c) Terminated is the sink with no outgoing transition; new cannot be entered from another state.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Compose the twice-waiting trace: a process is admitted, dispatched, and asks to open a file — an I/O or event wait; the open completes; it is dispatched again, runs, and reads from the disk — a second I/O or event wait; the read completes; it is dispatched a third time and exits. List the transitions in firing order and state how many times the waiting and ready states are entered.',
            solution: [
              'Take the birth: new → ready, named admitted.',
              'So the first core: ready → running, named scheduler dispatch.',
              'Now the open request: running → waiting, named I/O or event wait — the first visit to waiting.',
              'Take the completion: waiting → ready, named I/O or event completion — then the second grant: ready → running, scheduler dispatch.',
              'So the read request: running → waiting, named I/O or event wait — the second visit to waiting. The waiting state is not once-only.',
              'Now the read completes: waiting → ready, named I/O or event completion — the third entry to ready, after admitted and the first completion.',
              'Take the third grant: ready → running, scheduler dispatch.',
              'Hence the end: running → terminated, named exit.',
              'Check: 9 events, 9 fired transitions — waiting entered 2 times, ready 3 times, running 3 times.',
            ],
            answer:
              'In order: admitted, scheduler dispatch, I/O or event wait, I/O or event completion, scheduler dispatch, I/O or event wait, I/O or event completion, scheduler dispatch, exit — 9 events. Waiting is entered 2 times, ready 3, running 3.',
            figures: [
              {
                caption:
                  'The twice-waiting trace: nine events — 1 admitted, 2 dispatch, 3 I/O wait (open), 4 completion, 5 dispatch, 6 I/O wait (read), 7 completion, 8 dispatch, 9 exit. The waiting state is visited twice, at events 3 and 6; ready is entered three times; the interrupt transition never fires in this biography.',
                svg: os21TraceWalkSvg(true),
              },
            ],
          },
          {
            q: 'The PCB audit. At the instant the flagship process of Illustration 1 enters the waiting state — it has just requested a read — say what each of the eight PCB fields holds, and name the two fields the interrupt’s register save has just written.',
            solution: [
              'Take field 1, process state: waiting — the record and the diagram agree.',
              'So field 2, the process number: this process’s pid, the unique integer that names it.',
              'Now field 3, the program counter: the address of the instruction just after the read request — the resume point.',
              'Take field 4, the CPU registers: the full register image — accumulators, index registers, the stack pointer, the condition codes — saved as the core was taken away.',
              'So field 5, CPU-scheduling information: the priority, and the queue pointer that links this PCB into the disk’s device queue.',
              'Now field 6, memory-management information: the base and limit values and the page tables locating this process’s memory.',
              'Take field 7, accounting information: the CPU time and real time used so far.',
              'Hence field 8, I/O status: the devices allocated, and among the open files, the file being read.',
              'Check the save: the interrupt wrote exactly fields 3 and 4 — the program counter and the CPU registers.',
            ],
            answer:
              'The eight fields hold: state = waiting; the pid; the resume-point program counter; the saved register image; the priority plus the device-queue pointer; base and limit with the page tables; the time accounting; the devices and open files. The register save wrote fields 3 and 4.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The queue audit. A single-core machine holds 7 processes in memory: one is running, four are ready, and two are waiting on the disk. How many PCBs are linked in the ready queue, in the disk’s device queue, and in no queue at all? What is the degree of multiprogramming?',
            solution: [
              'Take the roster: 7 processes in memory on one core.',
              'So the ready queue links the PCBs of the 4 ready processes — the header points to the first, and each PCB points to the next.',
              'Now the disk’s device queue links the 2 waiting PCBs — parked until the disk reports completion.',
              'Take the running process: it owns the core and belongs to no queue at all — the core is not a waiting room.',
              'Check: 4 ready + 2 waiting + 1 running = 7 in memory, so the degree of multiprogramming is 7.',
              'Hence the audit: 4 in the ready queue, 2 in the device queue, 1 in no queue.',
            ],
            answer:
              'Ready queue: 4 PCBs. Device queue: 2 PCBs. In no queue: 1 — the running process. Degree of multiprogramming: 7.',
            figures: [
              {
                caption:
                  'The queue view of the audit: the ready queue as a linked list of four PCBs (tail P7 to head P2) feeding the CPU core, which runs P1 and therefore belongs to no queue; the disk’s device queue holds the two waiting PCBs P6 and P4. The legend names the three queue events: dispatch, I/O or event wait, I/O or event completion.',
                svg: os21QueueViewSvg(),
              },
            ],
          },
          {
            q: 'The Linux audit. On a banked Linux tree, the vim editor runs with pid 9204 as a child of the bash shell (pid 8416); bash is a child of logind (pid 8415); logind is a child of systemd (pid 1). (a) How many parent hops take you from vim to the root? (b) Which structure represents each of these processes? (c) What names each process’s directory in the /proc window?',
            solution: [
              'Take vim, pid 9204: its parent pointer leads to bash, pid 8416 — hop 1.',
              'So bash’s parent pointer leads to logind, pid 8415 — hop 2.',
              'Now logind’s parent pointer leads to systemd, pid 1 — hop 3, and the root: systemd is the system’s initial process, the first user process created at boot.',
              'Take the record: each of the four processes — vim, bash, logind, systemd — is represented by a task_struct, Linux’s process control block.',
              'So the window: each process appears in /proc as a directory named by its pid — 9204, 8416, 8415, 1 — and a read reports the command, the pid, and the current state.',
              'Check: 3 hops, 4 processes, one root — and every hop is a parent pointer inside a task_struct.',
            ],
            answer:
              '(a) 3 hops: vim → bash → logind → systemd. (b) Each is represented by a task_struct. (c) Each directory in /proc is named by the process’s pid.',
          },
        ],
      },
    ],
  },
]
